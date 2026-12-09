import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import HolographicFallback from './HolographicFallback';

function createGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.8)');
  grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.18)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function supportsWebGL() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function HolographicNeuralScene({
  theme = 'dark',
  activeMode = 1,
  coreLabel = 'AI'
}) {
  const mountRef = useRef(null);
  const modeRef = useRef(activeMode);
  const [webglAvailable] = useState(supportsWebGL);

  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    if (!webglAvailable) return undefined;
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return undefined;
    }

    const isLight = theme === 'light';
    const isMobile = window.innerWidth < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isLight ? 1.1 : 1.25;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 340;
    renderer.setSize(width, height, false);
    renderer.domElement.className = 'holo-webgl-canvas';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    // Lighting for glass orb reflections & neon illumination
    const ambient = new THREE.AmbientLight(0xffffff, isLight ? 0.9 : 0.55);
    scene.add(ambient);

    const burgundyLight = new THREE.PointLight(0xa52a4a, 20, 14);
    burgundyLight.position.set(-2.6, 2.2, 2.8);
    scene.add(burgundyLight);

    const deepBurgundyLight = new THREE.PointLight(0x800020, 18, 14);
    deepBurgundyLight.position.set(2.6, -1.8, 2.6);
    scene.add(deepBurgundyLight);

    const rimLight = new THREE.DirectionalLight(0xe6e8e6, isLight ? 1.4 : 1.15);
    rimLight.position.set(1.5, 3, 2);
    scene.add(rimLight);

    // Master floating root group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables = [];
    const glowTex = createGlowTexture();
    if (glowTex) disposables.push(glowTex);

    // 1. 3D Holographic Neural Brain Nodes (dual-hemisphere ellipsoid)
    const nodeCount = isMobile ? 42 : 72;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);
    const nodesVec = [];

    const cBurgundy = new THREE.Color(isLight ? '#800020' : '#a52a4a');
    const cDeepBurgundy = new THREE.Color(isLight ? '#5c0017' : '#d96b86');
    const cMauve = new THREE.Color(isLight ? '#8f7184' : '#b6a0ae');

    for (let i = 0; i < nodeCount; i += 1) {
      const hemisphere = i % 2 === 0 ? 1 : -1;
      const u = Math.random();
      const v = Math.random();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 0.42 + Math.cbrt(Math.random()) * 0.72;

      const x =
        hemisphere * (0.14 + Math.abs(Math.sin(phi) * Math.cos(theta)) * r * 0.98);
      const y = Math.cos(phi) * r * 0.88;
      const z = Math.sin(phi) * Math.sin(theta) * r * 1.05;

      nodesVec.push(new THREE.Vector3(x, y, z));
      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;

      const col = i % 5 === 0 ? cMauve : i % 2 === 0 ? cBurgundy : cDeepBurgundy;
      nodeColors[i * 3] = col.r;
      nodeColors[i * 3 + 1] = col.g;
      nodeColors[i * 3 + 2] = col.b;
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const nodeMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTex || undefined,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.92 : 0.95,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    const brainPoints = new THREE.Points(nodeGeo, nodeMat);
    rootGroup.add(brainPoints);
    disposables.push(nodeGeo, nodeMat);

    // 2. Interconnected Synaptic Connections
    const linePos = [];
    const lineCol = [];
    const threshold = 0.74;

    for (let i = 0; i < nodesVec.length; i += 1) {
      for (let j = i + 1; j < nodesVec.length; j += 1) {
        if (nodesVec[i].distanceTo(nodesVec[j]) < threshold) {
          linePos.push(
            nodesVec[i].x,
            nodesVec[i].y,
            nodesVec[i].z,
            nodesVec[j].x,
            nodesVec[j].y,
            nodesVec[j].z
          );
          const colA = i % 5 === 0 ? cMauve : cBurgundy;
          const colB = j % 5 === 0 ? cMauve : cDeepBurgundy;
          lineCol.push(colA.r, colA.g, colA.b, colB.r, colB.g, colB.b);
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePos, 3)
    );
    lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineCol, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.42 : 0.52,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    const brainLines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(brainLines);
    disposables.push(lineGeo, lineMat);

    // 3. Floating Transparent Glass Orb & Geodesic Hologram Cage
    const glassGeo = new THREE.SphereGeometry(1.44, 36, 36);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0xe6e8e6 : 0x171b25,
      transparent: true,
      opacity: isLight ? 0.16 : 0.15,
      roughness: 0.08,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.92,
      depthWrite: false
    });
    const glassOrb = new THREE.Mesh(glassGeo, glassMat);
    rootGroup.add(glassOrb);
    disposables.push(glassGeo, glassMat);

    const cageGeo = new THREE.IcosahedronGeometry(1.48, 2);
    const cageMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x800020 : 0xa52a4a,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.14 : 0.16
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);
    disposables.push(cageGeo, cageMat);

    // 4. Orbital Neon Holographic Rings
    const ringGeoA = new THREE.TorusGeometry(1.78, 0.012, 12, 96);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: isLight ? 0x800020 : 0xa52a4a,
      transparent: true,
      opacity: isLight ? 0.48 : 0.58
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.38;
    ringA.rotation.y = Math.PI * 0.16;
    rootGroup.add(ringA);
    disposables.push(ringGeoA, ringMatA);

    const ringGeoB = new THREE.TorusGeometry(1.96, 0.01, 12, 96);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: isLight ? 0x8f7184 : 0xb6a0ae,
      transparent: true,
      opacity: isLight ? 0.42 : 0.5
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = -Math.PI * 0.34;
    ringB.rotation.y = -Math.PI * 0.22;
    rootGroup.add(ringB);
    disposables.push(ringGeoB, ringMatB);

    // 5. Floating Ambient Particles around the 3D AI Core
    const dustCount = isMobile ? 44 : 96;
    const dustPos = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);

    for (let i = 0; i < dustCount; i += 1) {
      const r = 1.65 + Math.random() * 1.15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.cos(phi);
      dustPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = i % 3 === 0 ? cMauve : cBurgundy;
      dustCol[i * 3] = c.r;
      dustCol[i * 3 + 1] = c.g;
      dustCol[i * 3 + 2] = c.b;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 0.09,
      map: glowTex || undefined,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.55 : 0.78,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    rootGroup.add(dustPoints);
    disposables.push(dustGeo, dustMat);

    // Interaction, Intersection & Reduced Motion handling
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let rafId = 0;

    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    const handlePointerMove = (event) => {
      if (isMobile || event.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      pointer.targetX = nx * 0.55;
      pointer.targetY = ny * 0.45;
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isTabActive && !reducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isVisible && isTabActive && !reducedMotion && !rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const timer = new THREE.Timer();
    timer.connect(document);

    function renderStatic() {
      rootGroup.rotation.set(0.18, 0.42, 0);
      renderer.render(scene, camera);
    }

    function animate(timestamp) {
      if (!isVisible || !isTabActive || reducedMotion) {
        rafId = 0;
        return;
      }

      timer.update(timestamp);
      const t = timer.getElapsed();
      const modeBoost = modeRef.current === 0 ? 1.15 : modeRef.current === 2 ? 0.9 : 1;

      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;

      // Gentle floating and continuous rotation
      rootGroup.position.y = Math.sin(t * 1.15) * 0.09;
      rootGroup.rotation.y = t * 0.22 * modeBoost + pointer.currentX;
      rootGroup.rotation.x = Math.sin(t * 0.45) * 0.08 + pointer.currentY;

      cageMesh.rotation.y = -t * 0.12;
      ringA.rotation.z = t * 0.35 * modeBoost;
      ringB.rotation.z = -t * 0.28 * modeBoost;
      dustPoints.rotation.y = -t * 0.08;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    }

    const handleMotionChange = (event) => {
      reducedMotion = event.matches;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (reducedMotion) {
        renderStatic();
      } else if (isVisible && isTabActive) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    if (reducedMotion) {
      renderStatic();
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);

      disposables.forEach((item) => item.dispose?.());
      timer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme, webglAvailable]);

  if (!webglAvailable) {
    return <HolographicFallback coreLabel={coreLabel} />;
  }

  return <div ref={mountRef} className="holo-scene-mount" />;
}
