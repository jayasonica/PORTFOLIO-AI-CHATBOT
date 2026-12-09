import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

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

export default function FloatingSphere({ theme = 'dark' }) {
  const mountRef = useRef(null);
  const [webglAvailable] = useState(supportsWebGL);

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

    const width = container.clientWidth || 260;
    const height = container.clientHeight || 260;
    renderer.setSize(width, height, false);
    renderer.domElement.className = 'floating-sphere-canvas';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.6);

    const ambient = new THREE.AmbientLight(0xffffff, isLight ? 0.95 : 0.6);
    scene.add(ambient);

    const burgundyLight = new THREE.PointLight(0xa52a4a, 18, 12);
    burgundyLight.position.set(-2.2, 2.0, 2.5);
    scene.add(burgundyLight);

    const deepLight = new THREE.PointLight(0x800020, 14, 12);
    deepLight.position.set(2.2, -1.6, 2.4);
    scene.add(deepLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables = [];

    // Core translucent Burgundy communication orb
    const orbGeo = new THREE.SphereGeometry(0.95, 32, 32);
    const orbMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0x800020 : 0x171b25,
      emissive: isLight ? 0x5c0017 : 0x800020,
      emissiveIntensity: isLight ? 0.25 : 0.45,
      transparent: true,
      opacity: isLight ? 0.34 : 0.48,
      roughness: 0.1,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.08
    });
    const orbMesh = new THREE.Mesh(orbGeo, orbMat);
    rootGroup.add(orbMesh);
    disposables.push(orbGeo, orbMat);

    // Outer holographic wireframe icosahedron
    const cageGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x800020 : 0xa52a4a,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.24 : 0.28
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);
    disposables.push(cageGeo, cageMat);

    // Two tilted communication signal rings
    const ringGeoA = new THREE.TorusGeometry(1.42, 0.012, 10, 72);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: isLight ? 0x800020 : 0xa52a4a,
      transparent: true,
      opacity: isLight ? 0.55 : 0.65
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.36;
    ringA.rotation.y = Math.PI * 0.18;
    rootGroup.add(ringA);
    disposables.push(ringGeoA, ringMatA);

    const ringGeoB = new THREE.TorusGeometry(1.56, 0.009, 10, 72);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: isLight ? 0x5c0017 : 0xa52a4a,
      transparent: true,
      opacity: isLight ? 0.42 : 0.48
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = -Math.PI * 0.34;
    ringB.rotation.y = -Math.PI * 0.22;
    rootGroup.add(ringB);
    disposables.push(ringGeoB, ringMatB);

    // Animated connection nodes orbiting the communication sphere
    const nodeCount = isMobile ? 8 : 14;
    const nodeGeo = new THREE.SphereGeometry(0.052, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x800020 : 0xa52a4a
    });
    disposables.push(nodeGeo, nodeMat);

    const satelliteNodes = [];
    const spokePositions = [];
    for (let i = 0; i < nodeCount; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.48;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(x, y, z);
      rootGroup.add(nodeMesh);
      satelliteNodes.push(nodeMesh);

      spokePositions.push(0, 0, 0, x, y, z);
    }

    const spokeGeo = new THREE.BufferGeometry();
    spokeGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(spokePositions, 3)
    );
    const spokeMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x5c0017 : 0xa52a4a,
      transparent: true,
      opacity: isLight ? 0.35 : 0.42
    });
    const spokeLines = new THREE.LineSegments(spokeGeo, spokeMat);
    rootGroup.add(spokeLines);
    disposables.push(spokeGeo, spokeMat);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let rafId = 0;

    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    const handlePointerMove = (event) => {
      if (isMobile || event.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      pointer.targetX =
        ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.6;
      pointer.targetY =
        ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.45;
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 260;
      const h = container.clientHeight || 260;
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

    const clock = new THREE.Clock();

    function renderStatic() {
      rootGroup.rotation.set(0.2, 0.45, 0);
      renderer.render(scene, camera);
    }

    function animate() {
      if (!isVisible || !isTabActive || reducedMotion) {
        rafId = 0;
        return;
      }

      const t = clock.getElapsedTime();
      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;

      rootGroup.position.y = Math.sin(t * 1.3) * 0.08;
      rootGroup.rotation.y = t * 0.26 + pointer.currentX;
      rootGroup.rotation.x = Math.sin(t * 0.5) * 0.1 + pointer.currentY;

      cageMesh.rotation.y = -t * 0.18;
      ringA.rotation.z = t * 0.42;
      ringB.rotation.z = -t * 0.34;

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
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme, webglAvailable]);

  if (!webglAvailable) {
    return (
      <div className="holo-fallback">
        <div className="holo-fallback-orb">
          <span className="holo-fallback-ring ring-1" />
          <span className="holo-fallback-ring ring-2" />
          <span className="holo-fallback-core">SYNC</span>
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="floating-sphere-mount" />;
}
