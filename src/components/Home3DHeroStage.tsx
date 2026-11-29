import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Eye, Layers, Pause, Play, RotateCcw } from 'lucide-react';
import heroBackdropImg from '../assets/images/home_3d_hero_backdrop_1795612243897.webp';

type CameraPreset = 'overview' | 'core' | 'orbit';

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  overview: { pos: [0, 1.35, 6.4], target: [0, 0.15, 0], label: 'Overview' },
  core: { pos: [2.2, 0.85, 4.35], target: [0, 0.25, 0], label: 'Core Focus' },
  orbit: { pos: [-2.8, 2.35, 5.4], target: [0, 0.05, 0], label: 'Aerial Angle' },
};

// Pre-allocated math helpers (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _targetPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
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

export const Home3DHeroStage: React.FC<{ className?: string }> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [isPaused, setIsPaused] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const presetRef = useRef<CameraPreset>('overview');
  const pausedRef = useRef<boolean>(false);
  const dragOffsetRef = useRef<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0 });
  const pointerTiltRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      pausedRef.current = true;
      setIsPaused(true);
    }

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const initWidth = container.clientWidth || 520;
    const initHeight = container.clientHeight || 480;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(initWidth, initHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060b19, 0.045);

    const camera = new THREE.PerspectiveCamera(40, initWidth / initHeight, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.overview.pos);
    camera.lookAt(...CAMERA_PRESETS.overview.target);

    // Procedural studio environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0b1224, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
    keyLight.position.set(5.5, 7.5, 5.5);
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

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.9);
    rimLight.position.set(-5.5, 3.2, -4.5);
    scene.add(rimLight);

    const coreAccentLight = new THREE.PointLight(0x0866ff, 2.6, 9, 2);
    coreAccentLight.position.set(0, 0.45, 0.3);
    scene.add(coreAccentLight);

    // Shared PBR Materials (distinct roughness & metalness contrast >= 0.25)
    const brushedTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x16223d,
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2,
    });

    const matteObsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0b1224,
      metalness: 0.28,
      roughness: 0.72,
    });

    const sapphireGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      metalness: 0.12,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.82,
      transparent: true,
      opacity: isSoftwareGl ? 0.58 : 0.96,
      ior: 1.65,
      thickness: 1.2,
      attenuationColor: new THREE.Color(0x0866ff),
      attenuationDistance: 1.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      depthWrite: !isSoftwareGl,
    });

    const electricRimMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0866ff,
      emissiveIntensity: 1.65,
      metalness: 0.4,
      roughness: 0.2,
    });

    const silverChromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.6,
    });

    // Procedural contact shadow disc
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
      grad.addColorStop(0, 'rgba(3, 8, 22, 0.72)');
      grad.addColorStop(0.55, 'rgba(8, 30, 74, 0.28)');
      grad.addColorStop(1, 'rgba(3, 8, 22, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const contactShadowTex = new THREE.CanvasTexture(shadowCanvas);
    contactShadowTex.colorSpace = THREE.SRGBColorSpace;
    const contactShadowGeo = new THREE.PlaneGeometry(5.8, 5.8);
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    });
    const contactShadow = new THREE.Mesh(contactShadowGeo, contactShadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -1.72;
    scene.add(contactShadow);

    // Master Sculpture Group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Machined Architectural Base Plinth (3-part composite grounded at bottom)
    const plinthGroup = new THREE.Group();
    plinthGroup.position.y = -1.7;
    const baseDiscGeo = new THREE.CylinderGeometry(1.75, 2.05, 0.22, 48);
    const baseDisc = new THREE.Mesh(baseDiscGeo, matteObsidianMat);
    baseDisc.position.y = 0.11;
    baseDisc.receiveShadow = true;
    plinthGroup.add(baseDisc);

    const upperDeckGeo = new THREE.CylinderGeometry(1.38, 1.56, 0.14, 48);
    const upperDeck = new THREE.Mesh(upperDeckGeo, brushedTitaniumMat);
    upperDeck.position.y = 0.29;
    upperDeck.receiveShadow = true;
    plinthGroup.add(upperDeck);

    const plinthGlowRingGeo = new THREE.TorusGeometry(1.48, 0.024, 16, 72);
    const plinthGlowRing = new THREE.Mesh(plinthGlowRingGeo, electricRimMat);
    plinthGlowRing.rotation.x = Math.PI / 2;
    plinthGlowRing.position.y = 0.26;
    plinthGroup.add(plinthGlowRing);
    sculpture.add(plinthGroup);

    // 2. Floating Central Composite Digital Core (Sapphire Crystal + Inner Core + Edge Frame)
    const coreGroup = new THREE.Group();
    coreGroup.position.y = 0.28;
    sculpture.add(coreGroup);

    const outerCrystalGeo = new THREE.IcosahedronGeometry(0.92, 0);
    const outerCrystal = new THREE.Mesh(outerCrystalGeo, sapphireGlassMat);
    outerCrystal.castShadow = true;
    outerCrystal.renderOrder = 2;
    coreGroup.add(outerCrystal);

    const innerCoreGeo = new THREE.OctahedronGeometry(0.52, 0);
    const innerCore = new THREE.Mesh(innerCoreGeo, silverChromeMat);
    innerCore.castShadow = true;
    coreGroup.add(innerCore);

    const crystalWireGeo = new THREE.EdgesGeometry(outerCrystalGeo);
    const crystalWireMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.72,
    });
    const crystalWire = new THREE.LineSegments(crystalWireGeo, crystalWireMat);
    crystalWire.scale.setScalar(1.015);
    coreGroup.add(crystalWire);

    // 3. Interlocking Machined Gimbal Rings
    const ring1Geo = new THREE.TorusGeometry(1.42, 0.048, 20, 84);
    const ring1 = new THREE.Mesh(ring1Geo, brushedTitaniumMat);
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.12, 0);
    ring1.castShadow = true;
    coreGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.74, 0.032, 18, 84);
    const ring2 = new THREE.Mesh(ring2Geo, silverChromeMat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, Math.PI * 0.14);
    coreGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.04, 0.016, 14, 96);
    const ring3 = new THREE.Mesh(ring3Geo, electricRimMat);
    ring3.rotation.set(Math.PI * 0.48, -Math.PI * 0.18, 0);
    coreGroup.add(ring3);

    // 4. Six Orbiting Modular Service Monoliths (Beveled ExtrudeGeometry Slabs)
    const slabShape = new THREE.Shape();
    const sw = 0.26;
    const sh = 0.17;
    const sr = 0.045;
    slabShape.moveTo(-sw + sr, -sh);
    slabShape.lineTo(sw - sr, -sh);
    slabShape.quadraticCurveTo(sw, -sh, sw, -sh + sr);
    slabShape.lineTo(sw, sh - sr);
    slabShape.quadraticCurveTo(sw, sh, sw - sr, sh);
    slabShape.lineTo(-sw + sr, sh);
    slabShape.quadraticCurveTo(-sw, sh, -sw, sh - sr);
    slabShape.lineTo(-sw, -sh + sr);
    slabShape.quadraticCurveTo(-sw, -sh, -sw + sr, -sh);

    const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 2,
    });
    slabGeo.center();

    const accentBarGeo = new THREE.BoxGeometry(0.32, 0.025, 0.095);

    const orbitalModules: { group: THREE.Group; radius: number; speed: number; phase: number; tiltY: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const modGroup = new THREE.Group();
      const bodyMesh = new THREE.Mesh(
        slabGeo,
        i % 2 === 0 ? brushedTitaniumMat : matteObsidianMat
      );
      bodyMesh.castShadow = true;
      modGroup.add(bodyMesh);

      const accentBar = new THREE.Mesh(accentBarGeo, electricRimMat);
      accentBar.position.set(0, 0.085, 0);
      modGroup.add(accentBar);

      sculpture.add(modGroup);
      orbitalModules.push({
        group: modGroup,
        radius: 2.08 + (i % 2) * 0.34,
        speed: 0.26 + (i % 3) * 0.05,
        phase: (i / 6) * Math.PI * 2,
        tiltY: (i % 2 === 0 ? 1 : -1) * 0.42,
      });
    }

    // 5. Instanced Precision Orbital Nodes (48 glowing data nodes)
    const nodeCount = 48;
    const nodeGeo = new THREE.OctahedronGeometry(0.036, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.4,
      roughness: 0.2,
      metalness: 0.5,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    instancedNodes.frustumCulled = false;
    const nodeSeeds = Array.from({ length: nodeCount }, (_, idx) => {
      const angle = (idx / nodeCount) * Math.PI * 2;
      const radius = 2.45 + ((idx * 37) % 100) / 110;
      const yOffset = (((idx * 53) % 100) / 100 - 0.5) * 2.4;
      const speed = 0.08 + ((idx * 19) % 10) * 0.014;
      const scale = 0.72 + ((idx * 29) % 10) * 0.06;
      return { angle, radius, yOffset, speed, scale };
    });
    scene.add(instancedNodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interactive Pointer Drag & Subtle Hover Parallax
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTiltRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTiltRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragOffsetRef.current.yaw += dx * 0.008;
        dragOffsetRef.current.pitch = THREE.MathUtils.clamp(
          dragOffsetRef.current.pitch + dy * 0.005,
          -0.45,
          0.45
        );
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      pointerTiltRef.current.x = 0;
      pointerTiltRef.current.y = 0;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // ResizeObserver for crisp container fitting
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, Math.floor(entry.contentRect.width));
        const h = Math.max(1, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation loop with software WebGL fenceSync pacing
    let frameId = 0;
    let disposed = false;
    let elapsed = 0;
    let lastNow = performance.now();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastNow) / 1000, 0.08);
      lastNow = now;

      if (!pausedRef.current) {
        elapsed += dt;
      }

      // Smooth damped camera preset transitions
      const activeCfg = CAMERA_PRESETS[presetRef.current];
      _targetPos.set(
        activeCfg.pos[0] + pointerTiltRef.current.x * 0.45,
        activeCfg.pos[1] - pointerTiltRef.current.y * 0.25,
        activeCfg.pos[2]
      );
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 4.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 4.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 4.5, dt);

      _lookTarget.set(activeCfg.target[0], activeCfg.target[1], activeCfg.target[2]);
      camera.lookAt(_lookTarget);

      // Sculpture smooth orientation & gentle hover bob
      const targetYaw = elapsed * 0.22 + dragOffsetRef.current.yaw;
      const targetPitch = dragOffsetRef.current.pitch + pointerTiltRef.current.y * 0.08;
      sculpture.rotation.y = THREE.MathUtils.damp(sculpture.rotation.y, targetYaw, 5, dt);
      sculpture.rotation.x = THREE.MathUtils.damp(sculpture.rotation.x, targetPitch, 5, dt);

      coreGroup.position.y = 0.28 + Math.sin(elapsed * 1.4) * 0.1;
      outerCrystal.rotation.y = elapsed * 0.38;
      outerCrystal.rotation.x = Math.sin(elapsed * 0.5) * 0.22;
      innerCore.rotation.y = -elapsed * 0.65;
      innerCore.rotation.z = elapsed * 0.42;

      ring1.rotation.z = elapsed * 0.34;
      ring2.rotation.x = -Math.PI * 0.28 + elapsed * 0.26;
      ring3.rotation.y = -Math.PI * 0.18 - elapsed * 0.18;

      for (let i = 0; i < orbitalModules.length; i++) {
        const mod = orbitalModules[i];
        const a = elapsed * mod.speed + mod.phase;
        mod.group.position.set(
          Math.cos(a) * mod.radius,
          0.24 + Math.sin(a * 1.5) * 0.42 + mod.tiltY * 0.35,
          Math.sin(a) * mod.radius
        );
        mod.group.lookAt(0, 0.28, 0);
      }

      for (let i = 0; i < nodeCount; i++) {
        const s = nodeSeeds[i];
        const a = s.angle + elapsed * s.speed;
        _dummy.position.set(
          Math.cos(a) * s.radius,
          s.yOffset + Math.sin(elapsed * 0.8 + i) * 0.16,
          Math.sin(a) * s.radius
        );
        _dummy.rotation.set(elapsed * 0.4 + i, elapsed * 0.5, 0);
        _dummy.scale.setScalar(s.scale);
        _dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, _dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    setWebglReady(true);
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      baseDiscGeo.dispose();
      upperDeckGeo.dispose();
      plinthGlowRingGeo.dispose();
      outerCrystalGeo.dispose();
      innerCoreGeo.dispose();
      crystalWireGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring3Geo.dispose();
      slabGeo.dispose();
      accentBarGeo.dispose();
      nodeGeo.dispose();
      contactShadowGeo.dispose();

      brushedTitaniumMat.dispose();
      matteObsidianMat.dispose();
      sapphireGlassMat.dispose();
      electricRimMat.dispose();
      silverChromeMat.dispose();
      crystalWireMat.dispose();
      nodeMat.dispose();
      contactShadowMat.dispose();
      contactShadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  const handleResetView = () => {
    dragOffsetRef.current = { yaw: 0, pitch: 0 };
    setPreset('overview');
  };

  return (
    <div
      className={`sb-photo-band relative w-full h-[340px] sm:h-[430px] lg:h-[520px] rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#060B19] home-3d-depth-frame select-none ${className}`}
    >
      {/* Atmospheric 3D Architectural Backdrop (also graceful WebGL fallback) */}
      <img
        src={heroBackdropImg}
        alt="Chine Digital 3D Digital Architecture Backdrop"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          webglReady && !webglFailed ? 'opacity-45' : 'opacity-90'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050816]/40 via-transparent to-[#050816]/85"
      />

      {/* Dedicated Isolated WebGL Canvas Mount */}
      {!webglFailed && (
        <div
          ref={mountRef}
          className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D Chine Digital architecture centerpiece — drag to rotate"
        />
      )}

      {/* Subtle Top-Left Brand Lockup */}
      <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#060A17]/85 border border-white/10">
        <img
          src="/assets/aistudio/chine-digital-logo-transparent-dark.png"
          alt="Chine Digital"
          referrerPolicy="no-referrer"
          className="h-6 sm:h-7 w-auto object-contain"
        />
      </div>

      {/* Subtle Top-Right Drag Hint */}
      <div className="pointer-events-none absolute top-4 right-4 z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#060A17]/80 border border-white/10 text-[11px] font-medium text-[#CBD5E1]">
        <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
        <span>Drag to rotate 3D</span>
      </div>

      {/* Compact Unified Bottom Camera Control Dock (No backdrop-blur over WebGL) */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-24px)] max-w-[390px]">
        <div className="flex items-center justify-between gap-1 p-1.5 rounded-2xl bg-[#080F24]/92 border border-[#38BDF8]/25 shadow-xl">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {(['overview', 'core', 'orbit'] as CameraPreset[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPreset(key)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  preset === key
                    ? 'bg-[#0866FF] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {CAMERA_PRESETS[key].label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 shrink-0 pl-1 border-l border-white/10">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume 3D rotation' : 'Pause 3D rotation'}
              className="w-8 h-8 rounded-xl bg-[#0D162C] hover:bg-[#162447] border border-white/10 text-[#CBD5E1] hover:text-white flex items-center justify-center cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset 3D camera angle"
              className="w-8 h-8 rounded-xl bg-[#0D162C] hover:bg-[#162447] border border-white/10 text-[#CBD5E1] hover:text-white flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Non-Obstructive Fallback Label if WebGL fails */}
      {webglFailed && (
        <div className="absolute inset-0 z-10 flex items-center justify-center p-6 text-center">
          <div className="px-5 py-4 rounded-2xl bg-[#060A17]/85 border border-[#38BDF8]/30 space-y-1.5">
            <Eye className="w-5 h-5 text-[#38BDF8] mx-auto" />
            <div className="text-sm font-bold text-white font-['Outfit']">
              3D Digital Architecture Showcase
            </div>
            <div className="text-xs text-[#94A3B8]">
              Websites, AI Automation, Custom Software &amp; Growth Systems
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
