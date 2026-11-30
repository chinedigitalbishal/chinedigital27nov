import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import fallbackCoreImg from '../assets/images/home-ai-automation-core.webp';

interface Solutions3DViewportProps {
  activeTabId: string;
  onSelectTab?: (tabId: string) => void;
}

type CameraPreset = 'iso' | 'top' | 'side';

interface TabLayerSpec {
  tierIndex: number;
  tintHex: number;
  accentCss: string;
  yaw: number;
  code: string;
}

const TAB_TO_LAYER: Record<string, TabLayerSpec> = {
  web: {
    tierIndex: 3,
    tintHex: 0x00d4ff,
    accentCss: '#00D4FF',
    yaw: 0.52,
    code: 'L4 · UI/UX',
  },
  seo: {
    tierIndex: 3,
    tintHex: 0x238bff,
    accentCss: '#238BFF',
    yaw: -0.48,
    code: 'L4 · GROWTH',
  },
  ecommerce: {
    tierIndex: 2,
    tintHex: 0xa855f7,
    accentCss: '#A855F7',
    yaw: 0.92,
    code: 'L3 · COMMERCE',
  },
  crm: {
    tierIndex: 1,
    tintHex: 0x6366f1,
    accentCss: '#6366F1',
    yaw: -0.82,
    code: 'L2 · CRM CORE',
  },
  ai: {
    tierIndex: 1,
    tintHex: 0xec4899,
    accentCss: '#EC4899',
    yaw: 0.28,
    code: 'L2 · AI ENGINE',
  },
  cloud: {
    tierIndex: 0,
    tintHex: 0x10b981,
    accentCss: '#10B981',
    yaw: 1.24,
    code: 'L1 · CLOUD',
  },
};

const TIER_DEFAULT_TAB = ['cloud', 'ai', 'ecommerce', 'web'] as const;

const TIER_LABELS = [
  'Cloud & Security Foundation',
  'AI Automation & CRM Core',
  'Commerce & API Engine',
  'Web & Experience Interface',
] as const;

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; targetY: number; label: string }
> = {
  iso: { pos: [4.65, 3.45, 5.65], targetY: 0.08, label: 'Iso' },
  top: { pos: [1.35, 7.15, 2.55], targetY: 0.0, label: 'Top' },
  side: { pos: [0.35, 1.35, 7.15], targetY: 0.06, label: 'Side' },
};

// Module-scope reusable scratch objects (zero per-frame GC)
const _accentColor = new THREE.Color();
const _idleEmissiveColor = new THREE.Color(0x164e8c);
const _packetTintColor = new THREE.Color();
const _camTargetPos = new THREE.Vector3();
const _camLookTarget = new THREE.Vector3(0, 0.08, 0);
const _dummy = new THREE.Object3D();
const _raycaster = new THREE.Raycaster();
const _pointerNdc = new THREE.Vector2();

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

/**
 * Chamfered octagonal-corner CNC machined plate geometry.
 * Produces sharper, more architectural bevels than soft rounded rectangles.
 */
function createChamferedPlateGeometry(
  size: number,
  chamfer: number,
  depth: number,
  bevelSize = 0.028,
  bevelThickness = 0.028
): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  const h = size / 2;
  const c = chamfer;
  s.moveTo(-h + c, -h);
  s.lineTo(h - c, -h);
  s.lineTo(h, -h + c);
  s.lineTo(h, h - c);
  s.lineTo(h - c, h);
  s.lineTo(-h + c, h);
  s.lineTo(-h, h - c);
  s.lineTo(-h, -h + c);
  s.closePath();

  const g = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize,
    bevelThickness,
  });
  g.center();
  g.rotateX(Math.PI / 2);
  return g;
}

/**
 * Subtle brushed anodized titanium bump/roughness procedural texture.
 */
function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const v = 116 + Math.floor(Math.sin(y * 1.9) * 10 + (Math.random() - 0.5) * 24);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 256, 1);
    }
    // Fine machined cross-grain sheen
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    for (let i = 0; i < 64; i++) {
      ctx.fillRect(0, Math.floor(Math.random() * 256), 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a unique, high-DPI architectural surface blueprint texture for each of the 4 tiers.
 */
function createTierSurfaceTexture(
  tierIndex: number,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const size = 1024;
  const texSize = 512;
  const canvas = document.createElement('canvas');
  canvas.width = texSize;
  canvas.height = texSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    return fallback;
  }
  ctx.scale(0.5, 0.5);

  // Deep machined silicon substrate base
  const bg = ctx.createRadialGradient(size / 2, size / 2, 60, size / 2, size / 2, size * 0.72);
  bg.addColorStop(0, '#0f1c34');
  bg.addColorStop(0.65, '#091224');
  bg.addColorStop(1, '#050a14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural micro-grid shared across all tiers
  ctx.strokeStyle = 'rgba(148, 197, 255, 0.06)';
  ctx.lineWidth = 1;
  const step = 32;
  for (let p = step; p < size; p += step) {
    ctx.beginPath();
    ctx.moveTo(p, 36);
    ctx.lineTo(p, size - 36);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(36, p);
    ctx.lineTo(size - 36, p);
    ctx.stroke();
  }

  // Perimeter precision registration border
  ctx.strokeStyle = 'rgba(148, 197, 255, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 44, size - 88, size - 88);

  // Corner fiducial brackets
  const drawBracket = (x: number, y: number, dx: number, dy: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y + dy * 28);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * 28, y);
    ctx.stroke();
  };

  if (tierIndex === 0) {
    // TIER 0: Cloud & Security Foundation (Vault Matrix & Zero-Trust Shield)
    const accent = '#10B981';
    const softAccent = 'rgba(16, 185, 129, 0.28)';
    drawBracket(64, 64, 1, 1, accent);
    drawBracket(size - 64, 64, -1, 1, accent);
    drawBracket(64, size - 64, 1, -1, accent);
    drawBracket(size - 64, size - 64, -1, -1, accent);

    // Concentric zero-trust perimeter rings
    [150, 235, 325, 395].forEach((r, idx) => {
      ctx.save();
      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(16, 185, 129, 0.34)' : 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = idx === 1 ? 3 : 1.5;
      if (idx === 2) ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Armored hexagonal vault grid cells
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.14)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(size / 2 + Math.cos(a) * 150, size / 2 + Math.sin(a) * 150);
      ctx.lineTo(size / 2 + Math.cos(a) * 395, size / 2 + Math.sin(a) * 395);
      ctx.stroke();
    }

    // Encrypted cluster rack blocks
    const blocks = [
      [110, 120, 175, 58],
      [739, 120, 175, 58],
      [110, 846, 175, 58],
      [739, 846, 175, 58],
    ];
    blocks.forEach(([bx, by, bw, bh]) => {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.strokeStyle = softAccent;
      ctx.lineWidth = 2;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);
      for (let k = 0; k < 5; k++) {
        ctx.fillStyle = k === 0 ? accent : 'rgba(148, 197, 255, 0.32)';
        ctx.fillRect(bx + 16 + k * 28, by + 22, 16, 12);
      }
    });

    ctx.fillStyle = 'rgba(16, 185, 129, 0.85)';
    ctx.font = '600 22px monospace';
    ctx.fillText('L1 // CLOUD & ZERO-TRUST INFRASTRUCTURE', 90, 96);
    ctx.fillStyle = 'rgba(148, 197, 255, 0.55)';
    ctx.font = '500 18px monospace';
    ctx.fillText('TLS 1.3 · EDGE WAF · AU-SYD-01', 90, size - 72);
  } else if (tierIndex === 1) {
    // TIER 1: AI Automation & CRM Core (Neural Silicon Matrix + Gold Traces)
    const accent = '#EC4899';
    const gold = '#D4AF37';
    drawBracket(64, 64, 1, 1, accent);
    drawBracket(size - 64, 64, -1, 1, accent);
    drawBracket(64, size - 64, 1, -1, accent);
    drawBracket(size - 64, size - 64, -1, -1, accent);

    // Radiating PCB neural bus traces from center die
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const r1 = 170;
      const r2 = 285 + (i % 3) * 45;
      const x1 = size / 2 + Math.cos(angle) * r1;
      const y1 = size / 2 + Math.sin(angle) * r1;
      const x2 = size / 2 + Math.cos(angle) * r2;
      const y2 = size / 2 + Math.sin(angle) * r2;

      ctx.strokeStyle = i % 3 === 0 ? 'rgba(212, 175, 55, 0.55)' : 'rgba(129, 85, 255, 0.42)';
      ctx.lineWidth = i % 3 === 0 ? 2.5 : 1.8;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Solder node pad
      ctx.fillStyle = i % 2 === 0 ? accent : gold;
      ctx.beginPath();
      ctx.arc(x2, y2, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Orthogonal gold bus channels
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.36)';
    ctx.lineWidth = 2;
    [-90, -54, -18, 18, 54, 90].forEach((offset) => {
      // Top & bottom channels
      ctx.beginPath();
      ctx.moveTo(size / 2 + offset, 120);
      ctx.lineTo(size / 2 + offset, 330);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(size / 2 + offset, size - 330);
      ctx.lineTo(size / 2 + offset, size - 120);
      ctx.stroke();

      // Left & right channels
      ctx.beginPath();
      ctx.moveTo(120, size / 2 + offset);
      ctx.lineTo(330, size / 2 + offset);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(size - 330, size / 2 + offset);
      ctx.lineTo(size - 120, size / 2 + offset);
      ctx.stroke();
    });

    // Central neural socket frame
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.65)';
    ctx.lineWidth = 3;
    ctx.strokeRect(size / 2 - 160, size / 2 - 160, 320, 320);

    ctx.fillStyle = 'rgba(236, 72, 153, 0.9)';
    ctx.font = '600 22px monospace';
    ctx.fillText('L2 // AI NEURAL & CRM AUTOMATION CORE', 90, 96);
    ctx.fillStyle = 'rgba(212, 175, 55, 0.72)';
    ctx.font = '500 18px monospace';
    ctx.fillText('AGENTS · PIPELINES · VECTOR SYNC', 90, size - 72);
  } else if (tierIndex === 2) {
    // TIER 2: Commerce & API Engine (Bi-directional API & Settlement Bus)
    const accent = '#A855F7';
    const cyan = '#38BDF8';
    drawBracket(64, 64, 1, 1, accent);
    drawBracket(size - 64, 64, -1, 1, accent);
    drawBracket(64, size - 64, 1, -1, accent);
    drawBracket(size - 64, size - 64, -1, -1, accent);

    // Parallel high-throughput commerce data rails
    for (let lane = 0; lane < 7; lane++) {
      const y = 210 + lane * 100;
      ctx.strokeStyle = lane === 3 ? 'rgba(168, 85, 247, 0.52)' : 'rgba(56, 189, 248, 0.24)';
      ctx.lineWidth = lane === 3 ? 3.5 : 2;
      ctx.beginPath();
      ctx.moveTo(105, y);
      ctx.lineTo(size - 105, y);
      ctx.stroke();

      // Transaction gateway waypoints
      [215, 365, 659, 809].forEach((wx, idx) => {
        ctx.fillStyle = (lane + idx) % 2 === 0 ? accent : cyan;
        ctx.beginPath();
        ctx.arc(wx, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // API Gateway module outlines
    const modules = [
      [130, 165, 260, 140, 'STRIPE / PAYPAL'],
      [634, 165, 260, 140, 'SHOPIFY / WOO API'],
      [130, 715, 260, 140, 'INVENTORY SYNC'],
      [634, 715, 260, 140, 'WEBHOOK ENGINE'],
    ] as const;

    modules.forEach(([mx, my, mw, mh, label]) => {
      ctx.fillStyle = 'rgba(168, 85, 247, 0.08)';
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.44)';
      ctx.lineWidth = 2;
      ctx.fillRect(mx, my, mw, mh);
      ctx.strokeRect(mx, my, mw, mh);

      ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
      ctx.font = '600 18px monospace';
      ctx.fillText(label, mx + 22, my + 40);

      // Signal bar rows
      for (let b = 0; b < 6; b++) {
        ctx.fillStyle = b < 4 ? 'rgba(56, 189, 248, 0.55)' : 'rgba(168, 85, 247, 0.65)';
        ctx.fillRect(mx + 22 + b * 36, my + 74, 24, 34 - b * 3);
      }
    });

    ctx.fillStyle = 'rgba(168, 85, 247, 0.92)';
    ctx.font = '600 22px monospace';
    ctx.fillText('L3 // COMMERCE & HIGH-SPEED API BUS', 90, 96);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.68)';
    ctx.font = '500 18px monospace';
    ctx.fillText('REST · GRAPHQL · REAL-TIME CHECKOUT', 90, size - 72);
  } else {
    // TIER 3: Web & Experience Interface (Precision Dark UI Architecture Grid)
    const accent = '#00D4FF';
    drawBracket(64, 64, 1, 1, accent);
    drawBracket(size - 64, 64, -1, 1, accent);
    drawBracket(64, size - 64, 1, -1, accent);
    drawBracket(size - 64, size - 64, -1, -1, accent);

    // Top browser chrome wireframe
    ctx.fillStyle = 'rgba(0, 212, 255, 0.08)';
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.42)';
    ctx.lineWidth = 2;
    ctx.fillRect(108, 136, size - 216, 56);
    ctx.strokeRect(108, 136, size - 216, 56);

    // Window controls
    ['#38BDF8', '#6366F1', '#00D4FF'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(142 + idx * 24, 164, 6.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // URL pill bar
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(250, 150, 524, 28);
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.25)';
    ctx.strokeRect(250, 150, 524, 28);

    // Hero wireframe block (left) & conversion analytics chart (right)
    ctx.fillStyle = 'rgba(14, 30, 58, 0.65)';
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.34)';
    ctx.fillRect(108, 224, 440, 240);
    ctx.strokeRect(108, 224, 440, 240);

    // Simulated headline & CTA bars inside hero wireframe
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.fillRect(140, 266, 260, 22);
    ctx.fillStyle = 'rgba(0, 212, 255, 0.78)';
    ctx.fillRect(140, 304, 310, 22);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.32)';
    ctx.fillRect(140, 348, 355, 12);
    ctx.fillRect(140, 372, 290, 12);
    ctx.fillStyle = 'rgba(0, 212, 255, 0.9)';
    ctx.fillRect(140, 408, 138, 30);

    // Right Core Web Vitals & SEO sparkline card
    ctx.fillStyle = 'rgba(14, 30, 58, 0.65)';
    ctx.strokeStyle = 'rgba(35, 139, 255, 0.42)';
    ctx.fillRect(576, 224, 340, 240);
    ctx.strokeRect(576, 224, 340, 240);

    ctx.strokeStyle = '#00D4FF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(604, 412);
    ctx.bezierCurveTo(660, 392, 690, 322, 745, 336);
    ctx.bezierCurveTo(800, 350, 835, 278, 888, 266);
    ctx.stroke();

    // Bottom 3 responsive component grid cards
    for (let col = 0; col < 3; col++) {
      const cx = 108 + col * 276;
      ctx.fillStyle = 'rgba(15, 28, 52, 0.62)';
      ctx.strokeStyle = 'rgba(148, 197, 255, 0.28)';
      ctx.lineWidth = 2;
      ctx.fillRect(cx, 568, 252, 286);
      ctx.strokeRect(cx, 568, 252, 286);

      ctx.fillStyle = col === 1 ? 'rgba(0, 212, 255, 0.22)' : 'rgba(35, 139, 255, 0.16)';
      ctx.fillRect(cx + 20, 590, 212, 118);

      ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
      ctx.fillRect(cx + 20, 734, 152, 14);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.fillRect(cx + 20, 764, 196, 10);
      ctx.fillRect(cx + 20, 786, 164, 10);
      ctx.fillRect(cx + 20, 808, 118, 10);
    }

    ctx.fillStyle = 'rgba(0, 212, 255, 0.92)';
    ctx.font = '600 22px monospace';
    ctx.fillText('L4 // EXPERIENCE & INTERFACE DECK', 90, 96);
    ctx.fillStyle = 'rgba(148, 197, 255, 0.65)';
    ctx.font = '500 18px monospace';
    ctx.fillText('REACT · WORDPRESS · CORE WEB VITALS 99', 90, size - 72);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Precision architectural studio plinth reticle & soft contact shadow disc.
 */
function createStudioFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const texSize = 512;
  const canvas = document.createElement('canvas');
  canvas.width = texSize;
  canvas.height = texSize;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.scale(0.5, 0.5);
    const cx = size / 2;
    const cy = size / 2;

    // Soft contact shadow directly beneath the hardware stack
    const shadow = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.48);
    shadow.addColorStop(0, 'rgba(0, 4, 12, 0.82)');
    shadow.addColorStop(0.42, 'rgba(2, 8, 22, 0.45)');
    shadow.addColorStop(0.72, 'rgba(8, 24, 54, 0.14)');
    shadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadow;
    ctx.fillRect(0, 0, size, size);

    // Subtle luminous blue studio pool
    const glow = ctx.createRadialGradient(cx, cy, 80, cx, cy, size * 0.44);
    glow.addColorStop(0, 'rgba(0, 212, 255, 0.13)');
    glow.addColorStop(0.5, 'rgba(22, 119, 255, 0.06)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    // Precision architectural calibration circles
    [220, 320, 415, 468].forEach((r, idx) => {
      ctx.save();
      ctx.strokeStyle =
        idx === 1 ? 'rgba(0, 212, 255, 0.24)' : 'rgba(148, 197, 255, 0.12)';
      ctx.lineWidth = idx === 1 ? 2 : 1.2;
      if (idx === 2) ctx.setLineDash([8, 14]);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Degree calibration ticks around outer ring
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const major = i % 6 === 0;
      const rInner = major ? 446 : 458;
      const rOuter = 468;
      ctx.strokeStyle = major
        ? 'rgba(0, 212, 255, 0.34)'
        : 'rgba(148, 197, 255, 0.14)';
      ctx.lineWidth = major ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rInner, cy + Math.sin(a) * rInner);
      ctx.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
      ctx.stroke();
    }

    // Subtle orthogonal crosshair hairlines
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 480, cy);
    ctx.lineTo(cx + 480, cy);
    ctx.moveTo(cx, cy - 480);
    ctx.lineTo(cx, cy + 480);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export const Solutions3DViewport: React.FC<Solutions3DViewportProps> = ({
  activeTabId,
  onSelectTab,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [explodeLevel, setExplodeLevel] = useState<number>(62);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('iso');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  const onSelectTabRef = useRef(onSelectTab);
  useEffect(() => {
    onSelectTabRef.current = onSelectTab;
  }, [onSelectTab]);

  const stateRef = useRef({
    activeTabId,
    explodeLevel: 62,
    cameraPreset: 'iso' as CameraPreset,
    autoRotate: true,
    pointerX: 0,
    pointerY: 0,
    userYawOffset: 0,
    userPitchOffset: 0,
    autoOrbitAngle: 0,
  });

  useEffect(() => {
    stateRef.current.activeTabId = activeTabId;
  }, [activeTabId]);

  useEffect(() => {
    stateRef.current.explodeLevel = explodeLevel;
  }, [explodeLevel]);

  useEffect(() => {
    stateRef.current.cameraPreset = cameraPreset;
  }, [cameraPreset]);

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  const activeSpec = TAB_TO_LAYER[activeTabId] || TAB_TO_LAYER.web;

  const handleResetView = () => {
    stateRef.current.userYawOffset = 0;
    stateRef.current.userPitchOffset = 0;
    setCameraPreset('iso');
    setExplodeLevel(62);
    setAutoRotate(true);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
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
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy() || 4, 8);

    const w = container.clientWidth || 620;
    const h = container.clientHeight || 440;
    renderer.setSize(w, h);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 60);
    camera.position.set(4.65, 3.45, 5.65);
    camera.lookAt(0, 0.08, 0);

    // Studio IBL environment (always enabled on every device)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Luxury 3-point + studio softbox lighting rig
    const hemi = new THREE.HemisphereLight(0xa5d8ff, 0x050914, 0.92);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.15);
    keyLight.position.set(5.5, 8.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x00d4ff, 7.5, 16, 1.7);
    rimLight.position.set(-3.4, 2.0, -2.8);
    scene.add(rimLight);

    const fillAccentLight = new THREE.PointLight(0x6366f1, 4.2, 15, 1.8);
    fillAccentLight.position.set(3.8, -1.6, -3.4);
    scene.add(fillAccentLight);

    // Architectural studio softboxes (disabled on software WebGL for smooth framerate)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const topSoftbox = new THREE.RectAreaLight(0xe0f2fe, 2.8, 5.2, 2.8);
      topSoftbox.position.set(0.6, 5.6, 1.2);
      topSoftbox.lookAt(0, 0, 0);
      scene.add(topSoftbox);

      const sideSoftbox = new THREE.RectAreaLight(0x38bdf8, 2.2, 3.2, 4.2);
      sideSoftbox.position.set(-4.8, 1.4, 2.4);
      sideSoftbox.lookAt(0, 0.2, 0);
      scene.add(sideSoftbox);
    }

    // Resource trackers for guaranteed zero-leak cleanup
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
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    const brushedTex = trackTex(createBrushedMetalTexture());

    // Shared luxury industrial materials
    const anodizedChassisMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x111c30,
        metalness: 0.9,
        roughness: 0.26,
        bumpMap: brushedTex,
        bumpScale: 0.004,
        clearcoat: 0.82,
        clearcoatRoughness: 0.18,
      })
    );

    const obsidianSiliconMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0a1120,
        metalness: 0.78,
        roughness: 0.34,
        clearcoat: 0.55,
      })
    );

    const satinTitaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xb8cae0,
        metalness: 0.96,
        roughness: 0.16,
        bumpMap: brushedTex,
        bumpScale: 0.002,
      })
    );

    const brushedGoldMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd4af37,
        metalness: 0.96,
        roughness: 0.18,
      })
    );

    const opticalGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xdbeafe,
        metalness: 0.04,
        roughness: 0.07,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        transmission: isSoftwareGl ? 0 : 0.72,
        transparent: true,
        opacity: isSoftwareGl ? 0.26 : 1.0,
        ior: 1.54,
        thickness: 0.32,
        attenuationColor: new THREE.Color(0x0ea5e9),
        attenuationDistance: 2.6,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    );

    const stackGroup = new THREE.Group();
    scene.add(stackGroup);

    // Studio floor grounding reticle disc
    const floorTex = trackTex(createStudioFloorTexture(maxAnisotropy));
    const floorMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: floorTex,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
      })
    );
    const floorDisc = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(6.6, 6.6)), floorMat);
    floorDisc.rotation.x = -Math.PI / 2;
    floorDisc.position.y = -1.78;
    stackGroup.add(floorDisc);

    // Shared machined micro-hardware geometries
    const standoffCollarGeo = trackGeo(new THREE.CylinderGeometry(0.105, 0.118, 0.17, 24));
    const hexBoltGeo = trackGeo(new THREE.CylinderGeometry(0.056, 0.056, 0.055, 6));
    const boltWasherGeo = trackGeo(new THREE.CylinderGeometry(0.076, 0.076, 0.025, 20));
    const conduitFlangeGeo = trackGeo(new THREE.CylinderGeometry(0.21, 0.24, 0.08, 28));
    const conduitRingGeo = trackGeo(new THREE.TorusGeometry(0.19, 0.014, 12, 32));
    const heatsinkFinGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.11, 0.14));
    const pinContactGeo = trackGeo(new THREE.BoxGeometry(0.075, 0.028, 0.028));
    const siliconBlockGeo = trackGeo(new THREE.BoxGeometry(0.34, 0.065, 0.22));
    const apiRailGeo = trackGeo(new THREE.BoxGeometry(1.78, 0.055, 0.11));

    const tierSizes = [2.84, 2.66, 2.54, 2.44];
    const tierDepths = [0.165, 0.14, 0.125, 0.105];
    const tierGroups: THREE.Group[] = [];
    const tierGlowMats: THREE.MeshStandardMaterial[] = [];
    const pickableMeshes: THREE.Mesh[] = [];
    const floatingUiCards: THREE.Mesh[] = [];

    for (let i = 0; i < 4; i++) {
      const tier = new THREE.Group();
      const size = tierSizes[i];
      const depth = tierDepths[i];
      const half = size / 2;

      const glowMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x00d4ff,
          emissive: 0x164e8c,
          emissiveIntensity: 0.65,
          roughness: 0.18,
          metalness: 0.25,
        })
      );
      tierGlowMats.push(glowMat);

      // 1. Primary CNC chamfered anodized titanium chassis
      const chassisGeo = trackGeo(createChamferedPlateGeometry(size, 0.26, depth));
      const chassisMesh = new THREE.Mesh(chassisGeo, anodizedChassisMat);
      chassisMesh.userData.tierIndex = i;
      pickableMeshes.push(chassisMesh);
      tier.add(chassisMesh);

      // 2. Underside satin-titanium chamfered trim collar (for depth from low angles)
      const underCollarGeo = trackGeo(
        createChamferedPlateGeometry(size - 0.18, 0.22, 0.032, 0.014, 0.014)
      );
      const underCollar = new THREE.Mesh(underCollarGeo, obsidianSiliconMat);
      underCollar.position.y = -depth / 2 - 0.026;
      tier.add(underCollar);

      // 3. Unique high-DPI procedural architectural blueprint deck plate
      const surfaceTex = trackTex(createTierSurfaceTexture(i, maxAnisotropy));
      const surfaceMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: surfaceTex,
          roughness: 0.34,
          metalness: 0.32,
          emissiveMap: surfaceTex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.28,
        })
      );
      const deckSize = size - 0.34;
      const surfaceDeck = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(deckSize, deckSize)),
        surfaceMat
      );
      surfaceDeck.rotation.x = -Math.PI / 2;
      surfaceDeck.position.y = depth / 2 + 0.032;
      surfaceDeck.userData.tierIndex = i;
      pickableMeshes.push(surfaceDeck);
      tier.add(surfaceDeck);

      // 4. Precision recessed 4-sided LED optical light-pipe rails
      const railLength = size - 0.64;
      const railGeo = trackGeo(new THREE.BoxGeometry(railLength, 0.026, 0.036));
      const railOffset = half + 0.022;

      const frontRail = new THREE.Mesh(railGeo, glowMat);
      frontRail.position.set(0, 0.008, railOffset);

      const backRail = new THREE.Mesh(railGeo, glowMat);
      backRail.position.set(0, 0.008, -railOffset);

      const rightRail = new THREE.Mesh(railGeo, glowMat);
      rightRail.rotation.y = Math.PI / 2;
      rightRail.position.set(railOffset, 0.008, 0);

      const leftRail = new THREE.Mesh(railGeo, glowMat);
      leftRail.rotation.y = Math.PI / 2;
      leftRail.position.set(-railOffset, 0.008, 0);

      tier.add(frontRail, backRail, rightRail, leftRail);

      // 5. Machined cylindrical titanium corner standoffs + hexagonal socket bolts
      const cornerPos = half - 0.21;
      const corners: Array<[number, number]> = [
        [-cornerPos, -cornerPos],
        [cornerPos, -cornerPos],
        [-cornerPos, cornerPos],
        [cornerPos, cornerPos],
      ];
      corners.forEach(([cx, cz]) => {
        const collar = new THREE.Mesh(standoffCollarGeo, satinTitaniumMat);
        collar.position.set(cx, 0.01, cz);

        const washer = new THREE.Mesh(boltWasherGeo, obsidianSiliconMat);
        washer.position.set(cx, depth / 2 + 0.048, cz);

        const bolt = new THREE.Mesh(hexBoltGeo, satinTitaniumMat);
        bolt.position.set(cx, depth / 2 + 0.072, cz);

        tier.add(collar, washer, bolt);
      });

      // 6. Central machined titanium grommet flange around optical data conduit
      const flange = new THREE.Mesh(conduitFlangeGeo, satinTitaniumMat);
      flange.position.y = depth / 2 + 0.04;
      const flangeRing = new THREE.Mesh(conduitRingGeo, glowMat);
      flangeRing.rotation.x = Math.PI / 2;
      flangeRing.position.y = depth / 2 + 0.082;
      tier.add(flange, flangeRing);

      // 7. Bespoke Tier-Specific 3D Hardware Micro-Architecture
      if (i === 0) {
        // TIER 0: Cloud & Security — CNC Side Heatsink Fins + Gold Server Blade Contacts
        for (let f = -3; f <= 3; f++) {
          const zPos = f * 0.24;
          const finLeft = new THREE.Mesh(heatsinkFinGeo, satinTitaniumMat);
          finLeft.position.set(-half - 0.055, -0.015, zPos);
          const finRight = new THREE.Mesh(heatsinkFinGeo, satinTitaniumMat);
          finRight.position.set(half + 0.055, -0.015, zPos);
          tier.add(finLeft, finRight);
        }
        for (let p = -3; p <= 3; p++) {
          const pinFront = new THREE.Mesh(pinContactGeo, brushedGoldMat);
          pinFront.position.set(p * 0.16, -0.032, half + 0.025);
          const pinBack = new THREE.Mesh(pinContactGeo, brushedGoldMat);
          pinBack.position.set(p * 0.16, -0.032, -half - 0.025);
          tier.add(pinFront, pinBack);
        }
      } else if (i === 1) {
        // TIER 1: AI & CRM Core — Raised Brushed-Gold Silicon AI Processor Die + HBM Banks
        const dieBezelGeo = trackGeo(createChamferedPlateGeometry(0.84, 0.1, 0.045, 0.012, 0.012));
        const dieBezel = new THREE.Mesh(dieBezelGeo, brushedGoldMat);
        dieBezel.position.y = depth / 2 + 0.056;
        tier.add(dieBezel);

        const dieCapGeo = trackGeo(createChamferedPlateGeometry(0.66, 0.08, 0.028, 0.008, 0.008));
        const dieCap = new THREE.Mesh(dieCapGeo, obsidianSiliconMat);
        dieCap.position.y = depth / 2 + 0.084;
        tier.add(dieCap);

        // 4 surrounding HBM memory / capacitor silicon modules
        const memOffsets: Array<[number, number, number]> = [
          [0, -0.74, 0],
          [0, 0.74, 0],
          [-0.74, 0, Math.PI / 2],
          [0.74, 0, Math.PI / 2],
        ];
        memOffsets.forEach(([mx, mz, rotY]) => {
          const mod = new THREE.Mesh(siliconBlockGeo, obsidianSiliconMat);
          mod.position.set(mx, depth / 2 + 0.06, mz);
          mod.rotation.y = rotY;
          tier.add(mod);
        });
      } else if (i === 2) {
        // TIER 2: Commerce & API Engine — Twin Machined API Bridge Rails + Gateway Modules
        const railTop = new THREE.Mesh(apiRailGeo, satinTitaniumMat);
        railTop.position.set(0, depth / 2 + 0.058, -0.58);
        const railBottom = new THREE.Mesh(apiRailGeo, satinTitaniumMat);
        railBottom.position.set(0, depth / 2 + 0.058, 0.58);
        tier.add(railTop, railBottom);

        // 6 micro API gateway chips with gold contact rims
        [-0.64, 0, 0.64].forEach((gx) => {
          [-0.58, 0.58].forEach((gz) => {
            const chip = new THREE.Mesh(
              trackGeo(new THREE.BoxGeometry(0.24, 0.04, 0.2)),
              obsidianSiliconMat
            );
            chip.position.set(gx, depth / 2 + 0.088, gz);
            const goldAccent = new THREE.Mesh(
              trackGeo(new THREE.BoxGeometry(0.18, 0.012, 0.03)),
              brushedGoldMat
            );
            goldAccent.position.set(gx, depth / 2 + 0.112, gz);
            tier.add(chip, goldAccent);
          });
        });

        // Optical sapphire glass cover over the API bus
        const glassGeo = trackGeo(
          createChamferedPlateGeometry(size - 0.36, 0.18, 0.028, 0.01, 0.01)
        );
        const glassTop = new THREE.Mesh(glassGeo, opticalGlassMat);
        glassTop.position.y = depth / 2 + 0.138;
        glassTop.renderOrder = i + 3;
        tier.add(glassTop);
      } else {
        // TIER 3: Web & Experience Interface — Edge-to-Edge Sapphire Glass + 3 Floating Micro-Glass UI Decks
        const glassGeo = trackGeo(
          createChamferedPlateGeometry(size - 0.24, 0.2, 0.034, 0.012, 0.012)
        );
        const glassTop = new THREE.Mesh(glassGeo, opticalGlassMat);
        glassTop.position.y = depth / 2 + 0.068;
        glassTop.renderOrder = i + 4;
        tier.add(glassTop);

        // 3 raised floating micro-glass UI viewport tiles (Hero, Analytics, Mobile)
        const cardSpecs: Array<{
          w: number;
          d: number;
          x: number;
          y: number;
          z: number;
        }> = [
          { w: 0.96, d: 0.62, x: -0.36, y: depth / 2 + 0.165, z: -0.34 },
          { w: 0.68, d: 0.54, x: 0.52, y: depth / 2 + 0.215, z: -0.28 },
          { w: 0.78, d: 0.44, x: 0.18, y: depth / 2 + 0.185, z: 0.48 },
        ];

        cardSpecs.forEach((spec, idx) => {
          const cardGeo = trackGeo(new THREE.BoxGeometry(spec.w, 0.018, spec.d));
          const card = new THREE.Mesh(cardGeo, opticalGlassMat);
          card.position.set(spec.x, spec.y, spec.z);
          card.userData.baseY = spec.y;
          card.userData.phase = idx * 1.4;
          card.renderOrder = 10 + idx;

          // Razor-thin emissive bezel edge on front of each floating UI tile
          const edgeStrip = new THREE.Mesh(
            trackGeo(new THREE.BoxGeometry(spec.w * 0.84, 0.01, 0.014)),
            glowMat
          );
          edgeStrip.position.set(0, 0.008, spec.d / 2 - 0.012);
          card.add(edgeStrip);

          floatingUiCards.push(card);
          tier.add(card);
        });
      }

      stackGroup.add(tier);
      tierGroups.push(tier);
    }

    // Multi-part photonic central fiber spine
    const spineGroup = new THREE.Group();
    stackGroup.add(spineGroup);

    const innerCoreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x00d4ff,
        emissiveIntensity: 2.4,
        roughness: 0.1,
      })
    );
    const innerCore = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 3.5, 20)),
      innerCoreMat
    );
    spineGroup.add(innerCore);

    const quartzSleeveMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        metalness: 0.05,
        roughness: 0.16,
        transparent: true,
        opacity: 0.28,
        clearcoat: 1.0,
      })
    );
    const quartzSleeve = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.115, 0.115, 3.45, 24)),
      quartzSleeveMat
    );
    spineGroup.add(quartzSleeve);

    // 4 vertical optical fiber bus guide tracks surrounding the central conduit
    const guideMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x475569,
        metalness: 0.9,
        roughness: 0.25,
      })
    );
    const guideGeo = trackGeo(new THREE.CylinderGeometry(0.009, 0.009, 3.35, 8));
    const busRadius = 0.24;
    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2 + Math.PI / 4;
      const guide = new THREE.Mesh(guideGeo, guideMat);
      guide.position.set(Math.cos(a) * busRadius, 0, Math.sin(a) * busRadius);
      spineGroup.add(guide);
    }

    // 28 InstancedMesh photonic data packets gliding vertically along the 4 fiber buses
    const packetCount = 28;
    const packetGeo = trackGeo(new THREE.CapsuleGeometry(0.022, 0.095, 4, 8));
    const packetMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x00d4ff,
        emissiveIntensity: 2.8,
        roughness: 0.12,
      })
    );
    const packetMesh = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
    packetMesh.frustumCulled = false;
    stackGroup.add(packetMesh);

    const packetSeeds = Array.from({ length: packetCount }, (_, idx) => ({
      lane: idx % 4,
      offset: (idx / packetCount) * 2.0,
      speed: 0.36 + (idx % 3) * 0.11,
      direction: idx % 2 === 0 ? 1 : -1,
    }));

    // Active-tier twin gyroscopic orbital telemetry rings
    const orbitalGroup = new THREE.Group();
    stackGroup.add(orbitalGroup);

    const outerRingMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x94a3b8,
        metalness: 0.96,
        roughness: 0.16,
      })
    );
    const innerRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x00d4ff,
        emissive: 0x00d4ff,
        emissiveIntensity: 2.1,
        roughness: 0.15,
      })
    );

    const outerOrbitalRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.14, 0.012, 12, 96)),
      outerRingMat
    );
    outerOrbitalRing.rotation.x = Math.PI / 2;

    const innerOrbitalRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.98, 0.008, 12, 96)),
      innerRingMat
    );
    innerOrbitalRing.rotation.x = Math.PI / 2;

    // 4 tiny machined calibration nodes mounted on the outer telemetry ring
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.09, 0.022, 0.026));
    for (let t = 0; t < 4; t++) {
      const a = (t / 4) * Math.PI * 2;
      const tickNode = new THREE.Mesh(tickGeo, innerRingMat);
      tickNode.position.set(Math.cos(a) * 2.14, Math.sin(a) * 2.14, 0);
      tickNode.rotation.z = a;
      outerOrbitalRing.add(tickNode);
    }

    orbitalGroup.add(outerOrbitalRing, innerOrbitalRing);

    // Interactive Pointer Drag-to-Orbit & Click-to-Select Tier
    let dragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastX = 0;
    let lastY = 0;
    let movedDistance = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      movedDistance = 0;
      setIsDragging(true);
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      stateRef.current.pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      stateRef.current.pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        movedDistance += Math.abs(dx) + Math.abs(dy);
        lastX = e.clientX;
        lastY = e.clientY;

        stateRef.current.userYawOffset += dx * 0.0085;
        stateRef.current.userPitchOffset = THREE.MathUtils.clamp(
          stateRef.current.userPitchOffset + dy * 0.005,
          -0.38,
          0.38
        );
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      setIsDragging(false);
      renderer.domElement.releasePointerCapture?.(e.pointerId);

      // Treat clean tap/click (< 7px drag) as direct 3D tier inspection click
      if (movedDistance < 7 && onSelectTabRef.current) {
        const rect = renderer.domElement.getBoundingClientRect();
        _pointerNdc.x = ((pointerDownX - rect.left) / rect.width) * 2 - 1;
        _pointerNdc.y = -((pointerDownY - rect.top) / rect.height) * 2 + 1;
        _raycaster.setFromCamera(_pointerNdc, camera);
        const hits = _raycaster.intersectObjects(pickableMeshes, false);
        if (hits.length > 0) {
          const hitTier = hits[0].object.userData.tierIndex;
          if (typeof hitTier === 'number' && TIER_DEFAULT_TAB[hitTier]) {
            onSelectTabRef.current(TIER_DEFAULT_TAB[hitTier]);
          }
        }
      }
    };

    const onPointerCancel = () => {
      dragging = false;
      setIsDragging(false);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerCancel);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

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

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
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
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;
      const spec = TAB_TO_LAYER[st.activeTabId] || TAB_TO_LAYER.web;
      const preset = CAMERA_PRESETS[st.cameraPreset] || CAMERA_PRESETS.iso;

      // Smooth camera preset transition
      _camTargetPos.set(preset.pos[0], preset.pos[1], preset.pos[2]);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _camTargetPos.x, 4.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _camTargetPos.y, 4.5, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _camTargetPos.z, 4.5, delta);
      _camLookTarget.set(0, preset.targetY, 0);
      camera.lookAt(_camLookTarget);

      // Gentle auto-orbit unless paused, dragging, or reduced motion
      if (!prefersReducedMotion && st.autoRotate && !dragging) {
        st.autoOrbitAngle += delta * 0.17;
      }

      const hoverYaw = dragging ? 0 : st.pointerX * 0.22;
      const hoverPitch = dragging ? 0 : st.pointerY * 0.1;
      const targetYaw = spec.yaw + st.userYawOffset + st.autoOrbitAngle + hoverYaw;
      const targetPitch = THREE.MathUtils.clamp(st.userPitchOffset + hoverPitch, -0.42, 0.42);

      stackGroup.rotation.y = THREE.MathUtils.damp(stackGroup.rotation.y, targetYaw, 4.2, delta);
      stackGroup.rotation.x = THREE.MathUtils.damp(stackGroup.rotation.x, targetPitch, 4.2, delta);

      const spacing = 0.44 + (st.explodeLevel / 100) * 0.62;
      const halfSpan = 1.5 * spacing;

      _accentColor.setHex(spec.tintHex);
      rimLight.color.lerp(_accentColor, Math.min(1, delta * 4.5));
      innerCoreMat.emissive.lerp(_accentColor, Math.min(1, delta * 4.5));
      innerRingMat.emissive.lerp(_accentColor, Math.min(1, delta * 5));
      innerRingMat.color.lerp(_accentColor, Math.min(1, delta * 5));
      _packetTintColor.copy(_accentColor);
      packetMat.emissive.lerp(_packetTintColor, Math.min(1, delta * 5));

      let activeTierTargetY = 0;

      for (let i = 0; i < 4; i++) {
        const isActive = i === spec.tierIndex;
        const baseY = (i - 1.5) * spacing;
        const hoverBob =
          !prefersReducedMotion && isActive ? Math.sin(elapsed * 2.1) * 0.025 : 0;
        const lift = isActive ? 0.11 + hoverBob : 0;
        const targetY = baseY + lift;
        if (isActive) activeTierTargetY = targetY;

        const targetScale = isActive ? 1.055 : 0.965;

        tierGroups[i].position.y = THREE.MathUtils.damp(
          tierGroups[i].position.y,
          targetY,
          5.5,
          delta
        );
        const s = THREE.MathUtils.damp(tierGroups[i].scale.x, targetScale, 5.5, delta);
        tierGroups[i].scale.set(s, 1, s);

        const targetEmissive = isActive ? 2.55 : 0.38;
        tierGlowMats[i].emissiveIntensity = THREE.MathUtils.damp(
          tierGlowMats[i].emissiveIntensity,
          targetEmissive,
          5.5,
          delta
        );
        tierGlowMats[i].emissive.lerp(
          isActive ? _accentColor : _idleEmissiveColor,
          Math.min(1, delta * 5)
        );
        tierGlowMats[i].color.lerp(
          isActive ? _accentColor : _idleEmissiveColor,
          Math.min(1, delta * 5)
        );
      }

      // Subtle floating levitation on Tier 3's micro-glass UI cards
      if (!prefersReducedMotion) {
        for (let c = 0; c < floatingUiCards.length; c++) {
          const card = floatingUiCards[c];
          const baseCardY = card.userData.baseY as number;
          const phase = card.userData.phase as number;
          card.position.y = baseCardY + Math.sin(elapsed * 1.9 + phase) * 0.018;
        }
      }

      // Track rim light altitude & orbital telemetry ring to active tier
      rimLight.position.y = THREE.MathUtils.damp(
        rimLight.position.y,
        activeTierTargetY + 0.8,
        4.5,
        delta
      );
      orbitalGroup.position.y = THREE.MathUtils.damp(
        orbitalGroup.position.y,
        activeTierTargetY + 0.02,
        6.0,
        delta
      );
      const targetRingScale = 0.96 + (spec.tierIndex === 0 ? 0.08 : 0);
      const ringScale = THREE.MathUtils.damp(orbitalGroup.scale.x, targetRingScale, 5, delta);
      orbitalGroup.scale.set(ringScale, 1, ringScale);

      if (!prefersReducedMotion) {
        outerOrbitalRing.rotation.z = elapsed * 0.26;
        innerOrbitalRing.rotation.z = -elapsed * 0.42;
      }

      // Scale central optical spine & ground plinth cleanly with stack explosion
      const spineTargetScale = Math.max(0.55, (halfSpan * 2 + 0.45) / 3.4);
      spineGroup.scale.y = THREE.MathUtils.damp(spineGroup.scale.y, spineTargetScale, 5.5, delta);
      floorDisc.position.y = THREE.MathUtils.damp(
        floorDisc.position.y,
        -halfSpan - 0.34,
        5.5,
        delta
      );

      // Update 28 instanced photonic data packets along the 4 fiber buses
      const travelSpan = halfSpan + 0.14;
      for (let p = 0; p < packetCount; p++) {
        const seed = packetSeeds[p];
        const a = (seed.lane / 4) * Math.PI * 2 + Math.PI / 4;
        const progress = ((elapsed * seed.speed + seed.offset) % 1 + 1) % 1;
        const normalized = seed.direction > 0 ? progress * 2 - 1 : 1 - progress * 2;
        const py = normalized * travelSpan;

        // Taper scale cleanly near top & bottom terminals
        const edgeFade = Math.max(0.25, 1 - Math.abs(normalized) * 0.72);
        _dummy.position.set(Math.cos(a) * busRadius, py, Math.sin(a) * busRadius);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.set(edgeFade, edgeFade, edgeFade);
        _dummy.updateMatrix();
        packetMesh.setMatrixAt(p, _dummy.matrix);
      }
      packetMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerCancel);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative rounded-2xl border border-white/12 bg-[#060B16] overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
      {/* Studio Viewport Canvas Container (deep obsidian radial studio vignette behind WebGL) */}
      <div
        className="h-[380px] sm:h-[445px] relative select-none"
        style={{
          background:
            'radial-gradient(ellipse 78% 72% at 50% 44%, #10203E 0%, #081022 56%, #04070F 100%)',
        }}
      >
        {/* Subtle architectural corner registration marks (non-obstructive, no backdrop-filter) */}
        <div
          className="pointer-events-none absolute top-3.5 left-4 z-10 flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase text-white/60"
          aria-hidden="true"
        >
          <span
            className="inline-block w-2 h-2 rounded-[2px]"
            style={{ backgroundColor: activeSpec.accentCss }}
          />
          <span>{activeSpec.code}</span>
        </div>

        <div
          className="pointer-events-none absolute top-3.5 right-4 z-10 text-[11px] font-mono tracking-wide text-white/40 hidden sm:block"
          aria-hidden="true"
        >
          DRAG TO ORBIT · CLICK LAYER
        </div>

        {!webglUnavailable ? (
          <div
            ref={mountRef}
            className={`w-full h-full ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            aria-label="Interactive 3D architectural stack visualization"
          />
        ) : (
          <img
            src={fallbackCoreImg}
            alt="Chine Digital 3D architecture stack"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        )}
      </div>

      {/* Bottom Interactive Studio Control Dock (outside canvas center, crisp hardware aesthetic) */}
      <div className="px-4 py-3.5 border-t border-white/10 bg-[#050912] flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Active Layer Readout */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-1 h-4 rounded-full shrink-0"
              style={{ backgroundColor: activeSpec.accentCss }}
              aria-hidden="true"
            />
            <div className="text-xs truncate">
              <span className="text-[#8FA0BA]">Active Layer: </span>
              <span className="font-semibold text-white">
                {TIER_LABELS[activeSpec.tierIndex]}
              </span>
            </div>
          </div>

          {/* Camera Angle Presets + Auto-Orbit + Reset */}
          <div className="flex items-center gap-1.5">
            <div
              className="inline-flex items-center rounded-lg border border-white/10 bg-[#0B1222] p-0.5"
              role="group"
              aria-label="3D camera angle presets"
            >
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((presetKey) => {
                const selected = cameraPreset === presetKey;
                return (
                  <button
                    key={presetKey}
                    type="button"
                    onClick={() => setCameraPreset(presetKey)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#1677FF] text-white'
                        : 'text-[#8FA0BA] hover:text-white'
                    }`}
                  >
                    {CAMERA_PRESETS[presetKey].label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              aria-label={autoRotate ? 'Pause 3D rotation' : 'Resume 3D rotation'}
              title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
              className={`h-7 px-2.5 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer ${
                autoRotate
                  ? 'border-[#00D4FF]/40 bg-[#0D1A30] text-[#00D4FF]'
                  : 'border-white/10 bg-[#0B1222] text-[#8FA0BA] hover:text-white'
              }`}
            >
              {autoRotate ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">Orbit</span>
            </button>

            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset 3D camera view"
              title="Reset view"
              className="h-7 w-7 rounded-lg border border-white/10 bg-[#0B1222] text-[#8FA0BA] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Exploded Stack Depth Control */}
        <label className="flex items-center justify-between gap-3 pt-2 border-t border-white/[0.06] text-xs text-[#8FA0BA]">
          <span className="whitespace-nowrap font-medium">3D Layer Separation</span>
          <div className="flex items-center gap-3 flex-1 max-w-[260px] justify-end">
            <input
              type="range"
              min={0}
              max={100}
              value={explodeLevel}
              onChange={(e) => setExplodeLevel(Number(e.target.value))}
              aria-label="Adjust 3D exploded layer depth"
              className="w-full accent-[#00D4FF] cursor-pointer"
            />
            <span className="font-mono tabular-nums text-white w-9 text-right">
              {explodeLevel}%
            </span>
          </div>
        </label>
      </div>
    </div>
  );
};
