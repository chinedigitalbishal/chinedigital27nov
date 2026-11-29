import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { Layers, RotateCcw } from 'lucide-react';
import heroFallbackBackdrop from '../assets/images/home_3d_hero_backdrop_1795612243897.webp';

export type Hero3DMode = 'ai' | 'web' | 'commerce' | 'cloud';

interface ModeConfig {
  id: Hero3DMode;
  label: string;
  accentHex: number;
  secondaryHex: number;
  ringSpeed: number;
  spread: number;
  camX: number;
  camY: number;
  camZ: number;
}

const HERO_MODES: ModeConfig[] = [
  {
    id: 'ai',
    label: 'AI Core',
    accentHex: 0x00d4ff,
    secondaryHex: 0x1677ff,
    ringSpeed: 1.0,
    spread: 1.0,
    camX: 0.3,
    camY: 0.8,
    camZ: 6.4,
  },
  {
    id: 'web',
    label: 'Web Systems',
    accentHex: 0x1677ff,
    secondaryHex: 0x38bdf8,
    ringSpeed: 0.72,
    spread: 1.32,
    camX: -0.9,
    camY: 1.25,
    camZ: 6.7,
  },
  {
    id: 'commerce',
    label: 'Commerce Engine',
    accentHex: 0x38bdf8,
    secondaryHex: 0x2563eb,
    ringSpeed: 1.25,
    spread: 1.18,
    camX: 1.05,
    camY: 0.65,
    camZ: 6.2,
  },
  {
    id: 'cloud',
    label: 'Cloud Mesh',
    accentHex: 0x0ea5e9,
    secondaryHex: 0x00d4ff,
    ringSpeed: 0.85,
    spread: 1.48,
    camX: 0.0,
    camY: 1.55,
    camZ: 7.0,
  },
];

// Reusable math helpers outside animation loop (zero per-frame GC)
const _tempColor = new THREE.Color();
const _tempObj = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(0, 212, 255, 0.24)');
    grad.addColorStop(0.38, 'rgba(22, 119, 255, 0.14)');
    grad.addColorStop(0.68, 'rgba(3, 6, 14, 0.55)');
    grad.addColorStop(1, 'rgba(3, 6, 14, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createArchitecturalGridTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.22)';
    ctx.lineWidth = 1.5;
    const step = 64;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(0, 212, 255, 0.5)';
    for (let x = 0; x <= size; x += step) {
      for (let y = 0; y <= size; y += step) {
        ctx.fillRect(x - 2, y - 2, 4, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBeveledRingGeometry(
  outerRadius: number,
  innerRadius: number,
  depth: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.035,
    bevelThickness: 0.035,
    curveSegments: 48,
  });
  geom.center();
  return geom;
}

function createRoundedSlabGeometry(
  w: number,
  h: number,
  r: number,
  depth: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  geom.center();
  return geom;
}

function createChineLogoMedallionTexture(
  maxAnisotropy: number
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const drawBaseMedallion = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, size, size);

    // Pure luminous studio porcelain white disc with subtle radial shading
    const bg = ctx.createRadialGradient(
      size * 0.44,
      size * 0.38,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.5
    );
    bg.addColorStop(0, '#FFFFFF');
    bg.addColorStop(0.76, '#F7FAFF');
    bg.addColorStop(0.94, '#DCEBFF');
    bg.addColorStop(1, '#B8D8FF');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.495, 0, Math.PI * 2);
    ctx.fill();

    // Subtle crisp inner metallic/cyan bezel ring
    ctx.strokeStyle = 'rgba(22, 119, 255, 0.28)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.475, 0, Math.PI * 2);
    ctx.stroke();
  };

  drawBaseMedallion();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;

  // Load official Chine Digital transparent logo and crop the left C/D circular emblem cleanly
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    if (!ctx) return;
    drawBaseMedallion();

    // Trim cleanly inside the outer grey outline of the 500x114 logo's left badge
    const sx = Math.round(img.height * 0.11);
    const sy = Math.round(img.height * 0.11);
    const sw = Math.round(img.height * 0.79);
    const sh = Math.round(img.height * 0.79);

    const drawSize = size * 0.68;
    const dx = (size - drawSize) / 2;
    const dy = (size - drawSize) / 2;

    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.44, 0, Math.PI * 2);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, drawSize, drawSize);
    ctx.restore();

    texture.needsUpdate = true;
  };
  img.src = '/assets/aistudio/chine-digital-logo-transparent.png';

  return texture;
}

function createCircuitDiscTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    // Deep royal cobalt circuit board core matching Chine Digital hero aesthetic
    const bg = ctx.createRadialGradient(cx, cy, size * 0.12, cx, cy, size * 0.5);
    bg.addColorStop(0, '#092B7A');
    bg.addColorStop(0.55, '#071B52');
    bg.addColorStop(1, '#040E2E');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.495, 0, Math.PI * 2);
    ctx.fill();

    // Clip to circular disc
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.485, 0, Math.PI * 2);
    ctx.clip();

    // Draw deterministic high-precision diagonal & orthogonal PCB circuit traces
    const traceCount = 44;
    for (let i = 0; i < traceCount; i++) {
      const angle = (i / traceCount) * Math.PI * 2;
      const rStart = size * (0.21 + ((i * 7) % 5) * 0.015);
      const rMid = size * (0.31 + ((i * 11) % 6) * 0.02);
      const rEnd = size * (0.43 + ((i * 13) % 4) * 0.014);
      const bend = angle + (i % 2 === 0 ? 0.18 : -0.18);

      const x1 = cx + Math.cos(angle) * rStart;
      const y1 = cy + Math.sin(angle) * rStart;
      const x2 = cx + Math.cos(angle) * rMid;
      const y2 = cy + Math.sin(angle) * rMid;
      const x3 = cx + Math.cos(bend) * rEnd;
      const y3 = cy + Math.sin(bend) * rEnd;

      ctx.strokeStyle =
        i % 3 === 0 ? 'rgba(0, 212, 255, 0.72)' : 'rgba(22, 119, 255, 0.65)';
      ctx.lineWidth = i % 4 === 0 ? 4 : 2.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.stroke();

      // Terminal PCB via pad
      ctx.fillStyle = i % 3 === 0 ? '#00D4FF' : '#38BDF8';
      ctx.beginPath();
      ctx.arc(x3, y3, i % 4 === 0 ? 6 : 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#040E2E';
      ctx.beginPath();
      ctx.arc(x3, y3, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Concentric subtle tech rings
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.47, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(22, 119, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.33, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export const Hero3DExperience: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeMode, setActiveMode] = useState<Hero3DMode>('ai');
  const [exploded, setExploded] = useState<boolean>(false);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  const stateRef = useRef({
    mode: 'ai' as Hero3DMode,
    exploded: false,
    pointerX: 0,
    pointerY: 0,
    dragRotY: 0,
    dragRotX: 0,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
  });

  useEffect(() => {
    stateRef.current.mode = activeMode;
  }, [activeMode]);

  useEffect(() => {
    stateRef.current.exploded = exploded;
  }, [exploded]);

  const handleResetView = () => {
    stateRef.current.dragRotX = 0;
    stateRef.current.dragRotY = 0;
    setExploded(false);
    setActiveMode('ai');
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    const isSoftwareGl = detectSoftwareGl();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initialW = container.clientWidth || 640;
    const initialH = container.clientHeight || 540;
    renderer.setSize(initialW, initialH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b14, 0.052);

    const camera = new THREE.PerspectiveCamera(40, initialW / initialH, 0.1, 60);
    camera.position.set(0.3, 0.8, 6.4);
    camera.lookAt(0, 0.05, 0);

    // Mandatory Studio Environment Reflections (IBL)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point Luxury Studio Lighting (Warm Champagne Key vs Cool Sapphire/Cyan Rim)
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x050811, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.65);
    keyLight.position.set(5.2, 7.4, 5.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const cyanRimLight = new THREE.PointLight(0x00d4ff, 7.8, 17, 1.75);
    cyanRimLight.position.set(-4.0, 2.0, -2.6);
    scene.add(cyanRimLight);

    const blueFillLight = new THREE.PointLight(0x1677ff, 6.2, 17, 1.75);
    blueFillLight.position.set(4.0, -1.1, 3.4);
    scene.add(blueFillLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const topSoftbox = new THREE.RectAreaLight(0xbae6fd, 3.4, 5, 2.5);
      topSoftbox.position.set(0, 4.8, 1.5);
      topSoftbox.lookAt(0, 0, 0);
      scene.add(topSoftbox);
    }

    // Track geometries, materials, textures for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // PBR Materials (varied roughness/metalness >= 0.25 contrast)
    const darkTitaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x162033,
        metalness: 0.94,
        roughness: 0.22,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
        anisotropy: 0.7,
      })
    );

    const brushedChromeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x7a96bd,
        metalness: 0.96,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        anisotropy: 0.8,
      })
    );

    const matteBasaltMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b1220,
        metalness: 0.22,
        roughness: 0.78,
      })
    );

    const sapphireGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        metalness: 0.05,
        roughness: 0.06,
        transmission: isSoftwareGl ? 0 : 0.9,
        transparent: true,
        opacity: isSoftwareGl ? 0.38 : 1.0,
        ior: 1.82,
        thickness: 1.5,
        attenuationColor: new THREE.Color(0x1677ff),
        attenuationDistance: 2.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        iridescence: 0.55,
        iridescenceIOR: 1.35,
        depthWrite: !isSoftwareGl,
      })
    );

    const cyanEmissiveMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x00d4ff,
        emissive: 0x00d4ff,
        emissiveIntensity: 1.85,
        roughness: 0.2,
        metalness: 0.1,
      })
    );

    const electricBlueEmissiveMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1677ff,
        emissive: 0x1677ff,
        emissiveIntensity: 1.5,
        roughness: 0.25,
        metalness: 0.2,
      })
    );

    // Master Sculptural Architecture Assembly
    const heroRig = new THREE.Group();
    heroRig.position.y = 0.2;
    scene.add(heroRig);

    // 1. Primary Center Core: Official Chine Digital 3D Emblem Medallion + Illuminated PCB Circuit Hub + 3D Segmented HUD Ring
    const coreGroup = new THREE.Group();
    heroRig.add(coreGroup);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const medallionTex = createChineLogoMedallionTexture(maxAniso);
    const circuitTex = createCircuitDiscTexture(maxAniso);
    textures.push(medallionTex, circuitTex);

    // 1A. Official Chine Digital Circular Medallion (double-sided 3D brushed titanium coin)
    const logoMedallionGroup = new THREE.Group();
    coreGroup.add(logoMedallionGroup);

    const coinBodyGeo = trackGeo(new THREE.CylinderGeometry(0.72, 0.72, 0.16, 64));
    coinBodyGeo.rotateX(Math.PI / 2);
    const coinBody = new THREE.Mesh(coinBodyGeo, brushedChromeMat);
    coinBody.castShadow = !isSoftwareGl;
    logoMedallionGroup.add(coinBody);

    const medallionFaceMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: medallionTex,
        emissive: 0xffffff,
        emissiveMap: medallionTex,
        emissiveIntensity: 0.42,
        roughness: 0.18,
        metalness: 0.05,
      })
    );

    const frontFace = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.68, 64)),
      medallionFaceMat
    );
    frontFace.position.z = 0.083;
    logoMedallionGroup.add(frontFace);

    const backFace = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.68, 64)),
      medallionFaceMat
    );
    backFace.rotation.y = Math.PI;
    backFace.position.z = -0.083;
    logoMedallionGroup.add(backFace);

    const medallionRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.725, 0.032, 18, 84)),
      cyanEmissiveMat
    );
    logoMedallionGroup.add(medallionRim);

    const medallionHaloRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.82, 0.012, 12, 84)),
      electricBlueEmissiveMat
    );
    medallionHaloRing.position.z = -0.02;
    logoMedallionGroup.add(medallionHaloRing);

    // 1B. Illuminated Blue PCB Circuit-Board Disc directly behind the medallion
    const circuitDiscGroup = new THREE.Group();
    circuitDiscGroup.position.z = -0.18;
    coreGroup.add(circuitDiscGroup);

    const circuitBaseGeo = trackGeo(new THREE.CylinderGeometry(1.26, 1.28, 0.07, 64));
    circuitBaseGeo.rotateX(Math.PI / 2);
    const circuitBase = new THREE.Mesh(circuitBaseGeo, darkTitaniumMat);
    circuitDiscGroup.add(circuitBase);

    const circuitFaceMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: circuitTex,
        emissive: 0x1677ff,
        emissiveMap: circuitTex,
        emissiveIntensity: 0.85,
        roughness: 0.28,
        metalness: 0.35,
      })
    );

    const circuitFront = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(1.22, 64)),
      circuitFaceMat
    );
    circuitFront.position.z = 0.038;
    circuitDiscGroup.add(circuitFront);

    const circuitBack = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(1.22, 64)),
      circuitFaceMat
    );
    circuitBack.rotation.y = Math.PI;
    circuitBack.position.z = -0.038;
    circuitDiscGroup.add(circuitBack);

    const circuitOuterTrim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.27, 0.024, 14, 96)),
      electricBlueEmissiveMat
    );
    circuitDiscGroup.add(circuitOuterTrim);

    // 1C. 3D Segmented Cyan & Electric-Blue Radial HUD Gauge Ring (InstancedMesh)
    const hudRingGroup = new THREE.Group();
    hudRingGroup.position.z = -0.08;
    coreGroup.add(hudRingGroup);

    const hudSegCount = 44;
    const hudSegGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.19, 0.055));
    const hudSegMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x00b4ff,
        emissiveIntensity: 0.95,
        roughness: 0.2,
        metalness: 0.3,
      })
    );
    const hudSegmentMesh = new THREE.InstancedMesh(
      hudSegGeo,
      hudSegMat,
      hudSegCount
    );
    hudSegmentMesh.frustumCulled = false;

    const hudRadius = 1.48;
    for (let i = 0; i < hudSegCount; i++) {
      const a = (i / hudSegCount) * Math.PI * 2;
      _tempObj.position.set(Math.cos(a) * hudRadius, Math.sin(a) * hudRadius, 0);
      _tempObj.rotation.set(0, 0, a - Math.PI / 2);
      // Match screenshot's glowing arc rhythm (brighter solid cyan ticks + subtle royal blue ticks)
      const isBrightArc = i % 11 < 6;
      _tempObj.scale.set(isBrightArc ? 1.05 : 0.72, isBrightArc ? 1.05 : 0.8, 1);
      _tempObj.updateMatrix();
      hudSegmentMesh.setMatrixAt(i, _tempObj.matrix);

      _tempColor.setHex(isBrightArc ? 0x00d4ff : 0x1677ff);
      hudSegmentMesh.setColorAt(i, _tempColor);
    }
    hudSegmentMesh.instanceMatrix.needsUpdate = true;
    if (hudSegmentMesh.instanceColor) hudSegmentMesh.instanceColor.needsUpdate = true;
    hudRingGroup.add(hudSegmentMesh);

    const hudOuterBlueRing = new THREE.Mesh(
      trackGeo(createBeveledRingGeometry(1.78, 1.68, 0.06)),
      electricBlueEmissiveMat
    );
    hudRingGroup.add(hudOuterBlueRing);

    // 2. Three Precision Chamfered Gyroscopic Rings (ExtrudeGeometry with bevels)
    const ring1Group = new THREE.Group();
    const ring1Mesh = new THREE.Mesh(
      trackGeo(createBeveledRingGeometry(2.02, 1.84, 0.11)),
      darkTitaniumMat
    );
    const ring1Trim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.93, 0.018, 12, 96)),
      cyanEmissiveMat
    );
    ring1Trim.position.z = 0.08;
    ring1Group.add(ring1Mesh, ring1Trim);
    ring1Group.rotation.set(Math.PI * 0.24, Math.PI * 0.16, 0);
    heroRig.add(ring1Group);

    const ring2Group = new THREE.Group();
    const ring2Mesh = new THREE.Mesh(
      trackGeo(createBeveledRingGeometry(2.14, 1.98, 0.09)),
      brushedChromeMat
    );
    const ring2Trim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.06, 0.014, 12, 96)),
      electricBlueEmissiveMat
    );
    ring2Trim.position.z = -0.07;
    ring2Group.add(ring2Mesh, ring2Trim);
    ring2Group.rotation.set(-Math.PI * 0.34, Math.PI * 0.42, 0.2);
    heroRig.add(ring2Group);

    const ring3Group = new THREE.Group();
    const ring3Mesh = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.48, 0.024, 16, 120)),
      brushedChromeMat
    );
    ring3Group.add(ring3Mesh);

    // Sculptural 3D luminous orbital energy ribbons (TubeGeometry)
    const arcCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.15, -0.5, 0.9),
      new THREE.Vector3(-0.9, 1.45, 1.65),
      new THREE.Vector3(1.1, 1.55, 0.75),
      new THREE.Vector3(2.2, 0.15, -0.85),
    ]);
    const arcMesh1 = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(arcCurve1, 48, 0.016, 8, false)),
      cyanEmissiveMat
    );
    const arcCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.05, -0.85, 0.95),
      new THREE.Vector3(0.55, -1.65, 1.4),
      new THREE.Vector3(-1.35, -1.1, 0.85),
      new THREE.Vector3(-2.1, 0.35, -0.9),
    ]);
    const arcMesh2 = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(arcCurve2, 48, 0.014, 8, false)),
      electricBlueEmissiveMat
    );
    ring3Group.add(arcMesh1, arcMesh2);
    ring3Group.rotation.set(Math.PI * 0.44, 0.12, 0);
    heroRig.add(ring3Group);

    // 3. Four Sculptural 3D Architectural Module Slabs (orbiting / exploding monoliths)
    interface SatelliteModule {
      group: THREE.Group;
      basePos: THREE.Vector3;
      explodeDir: THREE.Vector3;
      phase: number;
    }

    const slabGeo = trackGeo(createRoundedSlabGeometry(0.92, 0.58, 0.08, 0.08));
    const slabGlassGeo = trackGeo(createRoundedSlabGeometry(0.84, 0.5, 0.06, 0.04));
    const slabBarGeo = trackGeo(new THREE.BoxGeometry(0.56, 0.035, 0.04));
    const slabNodeGeo = trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 16));

    const satelliteSpecs: Array<{
      pos: [number, number, number];
      dir: [number, number, number];
      rot: [number, number, number];
      phase: number;
    }> = [
      { pos: [-1.85, 0.92, 0.85], dir: [-0.85, 0.55, 0.45], rot: [0.18, 0.42, -0.08], phase: 0 },
      { pos: [1.9, 0.72, 0.65], dir: [0.9, 0.45, 0.38], rot: [0.12, -0.46, 0.09], phase: 1.5 },
      { pos: [-1.72, -0.82, 0.95], dir: [-0.78, -0.45, 0.52], rot: [-0.15, 0.38, 0.06], phase: 3.1 },
      { pos: [1.75, -0.78, -0.55], dir: [0.82, -0.42, -0.36], rot: [-0.14, -0.35, -0.08], phase: 4.6 },
    ];

    const satellites: SatelliteModule[] = satelliteSpecs.map((spec, idx) => {
      const group = new THREE.Group();
      const baseSlab = new THREE.Mesh(slabGeo, darkTitaniumMat);
      const glassFace = new THREE.Mesh(slabGlassGeo, sapphireGlassMat);
      glassFace.position.z = 0.055;
      glassFace.renderOrder = 4;

      const glowBar = new THREE.Mesh(
        slabBarGeo,
        idx % 2 === 0 ? cyanEmissiveMat : electricBlueEmissiveMat
      );
      glowBar.position.set(0, 0.14, 0.08);

      const node1 = new THREE.Mesh(slabNodeGeo, brushedChromeMat);
      node1.rotation.x = Math.PI / 2;
      node1.position.set(-0.24, -0.1, 0.08);

      const node2 = new THREE.Mesh(slabNodeGeo, cyanEmissiveMat);
      node2.rotation.x = Math.PI / 2;
      node2.position.set(0.0, -0.1, 0.08);

      group.add(baseSlab, glassFace, glowBar, node1, node2);
      group.position.set(...spec.pos);
      group.rotation.set(...spec.rot);
      heroRig.add(group);

      return {
        group,
        basePos: new THREE.Vector3(...spec.pos),
        explodeDir: new THREE.Vector3(...spec.dir),
        phase: spec.phase,
      };
    });

    // 4. Instanced Geometric Data Shards (InstancedMesh with variation)
    const shardCount = 72;
    const shardGeo = trackGeo(new THREE.OctahedronGeometry(0.055, 0));
    const shardMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.75,
        roughness: 0.2,
        emissive: 0x0a2540,
        emissiveIntensity: 0.5,
      })
    );
    const shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    shardMesh.frustumCulled = false;

    const shardData: Array<{
      radius: number;
      angle: number;
      yOffset: number;
      speed: number;
      scale: number;
    }> = [];

    for (let i = 0; i < shardCount; i++) {
      const radius = 2.1 + Math.random() * 1.9;
      const angle = (i / shardCount) * Math.PI * 2 + Math.random() * 0.4;
      const yOffset = (Math.random() - 0.5) * 2.8;
      const speed = (0.14 + Math.random() * 0.25) * (i % 2 === 0 ? 1 : -1);
      const scale = 0.85 + Math.random() * 0.3; // ±15% scale variation
      shardData.push({ radius, angle, yOffset, speed, scale });

      _tempColor.setHex(
        i % 3 === 0 ? 0x00d4ff : i % 3 === 1 ? 0x1677ff : 0x93c5fd
      );
      shardMesh.setColorAt(i, _tempColor);
    }
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
    heroRig.add(shardMesh);

    // 5. Grounded Architectural Pedestal & Perspective Grid Floor (contact grounding)
    const floorGroup = new THREE.Group();
    floorGroup.position.y = -2.05;
    scene.add(floorGroup);

    const gridTex = createArchitecturalGridTexture();
    gridTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    textures.push(gridTex);

    const gridFloorMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: gridTex,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
      })
    );
    const gridFloor = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(24, 24)),
      gridFloorMat
    );
    gridFloor.rotation.x = -Math.PI / 2;
    floorGroup.add(gridFloor);

    const plinthBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.75, 1.95, 0.24, 48)),
      matteBasaltMat
    );
    plinthBase.position.y = 0.12;
    plinthBase.receiveShadow = !isSoftwareGl;
    floorGroup.add(plinthBase);

    const plinthAccentRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.78, 0.018, 12, 64)),
      cyanEmissiveMat
    );
    plinthAccentRing.rotation.x = Math.PI / 2;
    plinthAccentRing.position.y = 0.245;
    floorGroup.add(plinthAccentRing);

    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.4, 3.4)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
        })
      )
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.26;
    floorGroup.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer Interaction (Hover Parallax + Drag to Orbit)
    const domEl = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      stateRef.current.isDragging = true;
      stateRef.current.lastPointerX = e.clientX;
      stateRef.current.lastPointerY = e.clientY;
      domEl.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = domEl.getBoundingClientRect();
      stateRef.current.pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      stateRef.current.pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (stateRef.current.isDragging) {
        const dx = e.clientX - stateRef.current.lastPointerX;
        const dy = e.clientY - stateRef.current.lastPointerY;
        stateRef.current.dragRotY += dx * 0.008;
        stateRef.current.dragRotX = THREE.MathUtils.clamp(
          stateRef.current.dragRotX + dy * 0.006,
          -0.55,
          0.55
        );
        stateRef.current.lastPointerX = e.clientX;
        stateRef.current.lastPointerY = e.clientY;
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      stateRef.current.isDragging = false;
      if (domEl.hasPointerCapture(e.pointerId)) {
        domEl.releasePointerCapture(e.pointerId);
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointercancel', onPointerUp);
    domEl.addEventListener('webglcontextlost', onContextLost);
    domEl.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation loop with software WebGL fenceSync pacing
    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();
    let currentSpread = 1.0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;
      const modeCfg =
        HERO_MODES.find((m) => m.id === st.mode) || HERO_MODES[0];

      // Smoothly damp camera toward active mode + mouse parallax
      const targetCamX = modeCfg.camX + st.pointerX * 0.45;
      const targetCamY = modeCfg.camY - st.pointerY * 0.3;
      const targetCamZ = modeCfg.camZ + (st.exploded ? 0.55 : 0);

      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        targetCamX,
        3.5,
        delta
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        targetCamY,
        3.5,
        delta
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        targetCamZ,
        3.5,
        delta
      );
      camera.lookAt(0, 0.08, 0);

      // Smoothly transition accent lights
      _tempColor.setHex(modeCfg.accentHex);
      cyanRimLight.color.lerp(_tempColor, Math.min(1, delta * 4));
      _tempColor.setHex(modeCfg.secondaryHex);
      blueFillLight.color.lerp(_tempColor, Math.min(1, delta * 4));

      // Smoothly damp interactive rotation (gentle orbital sway so center Chine Digital logo stays proud & readable)
      const idleSway = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.42) * 0.24;
      heroRig.rotation.y = THREE.MathUtils.damp(
        heroRig.rotation.y,
        st.dragRotY + idleSway,
        4.5,
        delta
      );
      heroRig.rotation.x = THREE.MathUtils.damp(
        heroRig.rotation.x,
        st.dragRotX + (prefersReducedMotion ? 0 : Math.cos(elapsed * 0.35) * 0.06),
        4.5,
        delta
      );

      // Core Chine Digital Medallion, Circuit Hub & Segmented HUD Kinematics
      const motionScale = prefersReducedMotion ? 0.08 : modeCfg.ringSpeed;
      coreGroup.position.y = prefersReducedMotion
        ? 0
        : Math.sin(elapsed * 1.4) * 0.075;

      // Subtle holographic counter-tilt on logo medallion for razor-sharp 3D readability
      logoMedallionGroup.rotation.y = THREE.MathUtils.damp(
        logoMedallionGroup.rotation.y,
        st.pointerX * 0.18,
        5,
        delta
      );
      logoMedallionGroup.rotation.x = THREE.MathUtils.damp(
        logoMedallionGroup.rotation.x,
        -st.pointerY * 0.14,
        5,
        delta
      );
      medallionHaloRing.rotation.z += delta * 0.6 * motionScale;

      // Counter-rotating PCB circuit disc & segmented cyan HUD gauge ring
      circuitDiscGroup.rotation.z -= delta * 0.22 * motionScale;
      hudRingGroup.rotation.z += delta * 0.34 * motionScale;

      ring1Group.rotation.z += delta * 0.28 * motionScale;
      ring1Group.rotation.x += delta * 0.11 * motionScale;
      ring2Group.rotation.y -= delta * 0.26 * motionScale;
      ring2Group.rotation.z -= delta * 0.16 * motionScale;
      ring3Group.rotation.z += delta * 0.15 * motionScale;

      // Explode / Mode Spread Damping (separates logo medallion, circuit disc, HUD ring & outer rings in Z)
      const targetSpread = modeCfg.spread * (st.exploded ? 1.48 : 1.0);
      currentSpread = THREE.MathUtils.damp(
        currentSpread,
        targetSpread,
        4.2,
        delta
      );

      const explodeDepth = Math.max(0, currentSpread - 1.0);
      logoMedallionGroup.position.z = THREE.MathUtils.damp(
        logoMedallionGroup.position.z,
        0.14 + explodeDepth * 0.95,
        5,
        delta
      );
      hudRingGroup.position.z = THREE.MathUtils.damp(
        hudRingGroup.position.z,
        -0.08 - explodeDepth * 0.22,
        5,
        delta
      );
      circuitDiscGroup.position.z = THREE.MathUtils.damp(
        circuitDiscGroup.position.z,
        -0.2 - explodeDepth * 0.78,
        5,
        delta
      );

      const ringSpreadOffset = explodeDepth * 0.45;
      ring1Group.position.y = ringSpreadOffset * 0.5;
      ring2Group.position.y = -ringSpreadOffset * 0.5;

      for (let i = 0; i < satellites.length; i++) {
        const sat = satellites[i];
        const bob = prefersReducedMotion
          ? 0
          : Math.sin(elapsed * 1.5 + sat.phase) * 0.09;
        sat.group.position.set(
          sat.basePos.x + sat.explodeDir.x * (currentSpread - 0.85),
          sat.basePos.y + sat.explodeDir.y * (currentSpread - 0.85) + bob,
          sat.basePos.z + sat.explodeDir.z * (currentSpread - 0.85)
        );
      }

      // Instanced Data Shards Orbit
      for (let i = 0; i < shardCount; i++) {
        const d = shardData[i];
        const a = d.angle + (prefersReducedMotion ? 0 : elapsed * d.speed);
        const r = d.radius * (0.92 + (currentSpread - 1) * 0.22);
        _tempObj.position.set(
          Math.cos(a) * r,
          d.yOffset + Math.sin(elapsed + i) * 0.08,
          Math.sin(a) * r
        );
        _tempObj.rotation.set(a, a * 0.7, 0);
        _tempObj.scale.setScalar(d.scale);
        _tempObj.updateMatrix();
        shardMesh.setMatrixAt(i, _tempObj.matrix);
      }
      shardMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointercancel', onPointerUp);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[600px] select-none">
      {/* Subtle volumetric studio ambient backlight behind the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(22,119,255,0.22) 0%, rgba(0,212,255,0.10) 40%, transparent 72%)',
        }}
      />

      {/* Dedicated WebGL Mount Container (isolated from React HUD overlays) */}
      {!webglUnavailable ? (
        <div
          ref={mountRef}
          className="relative w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D Chine Digital architecture sculpture — drag to rotate"
        />
      ) : (
        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-[#0D1424]">
          <img
            src={heroFallbackBackdrop}
            alt="Chine Digital 3D architectural sculpture"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      {/* Sleek Unified Bottom Mode Dock (Zero center viewport occlusion, no backdrop-filter over WebGL) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-1.5rem)] max-w-[548px]">
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 px-2.5 py-2 rounded-2xl bg-[#090F1E]/95 border border-[#60B8FF]/25 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.92),inset_0_1px_0_0_rgba(186,230,253,0.18)]">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {HERO_MODES.map((m) => {
              const active = activeMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMode(m.id)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#1677FF] to-[#00B4FF] text-white shadow-[0_8px_20px_-6px_rgba(0,212,255,0.65)]'
                      : 'text-[#AAB5C8] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 shrink-0 pl-1.5 border-l border-white/10">
            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                exploded
                  ? 'bg-[#00D4FF]/20 text-[#00D4FF] border border-[#00D4FF]/45'
                  : 'text-[#AAB5C8] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
              title="Toggle exploded 3D layer view"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{exploded ? 'Assemble' : 'Explode'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset 3D camera view"
              title="Reset 3D view"
              className="p-1.5 rounded-xl text-[#AAB5C8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
