"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface Cinematic3DCanvasProps {
  className?: string;
}

export function Cinematic3DCanvas({ className = "" }: Cinematic3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Accessibility guard: check prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Detect mobile viewport
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    // 2. Initialize Three.js Scene, Camera, Renderer
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (e) {
      // Fallback silently if WebGL is unavailable
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 3. Lighting Setup: Apple Restrained Lighting (Chiaroscuro & Metallic Reflection)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    // Primary directional rim/key light (crisp cool white)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    // Subtle fill light (cool slate blue)
    const fillLight = new THREE.DirectionalLight(0x7090b0, 1.4);
    fillLight.position.set(-5, -2, -3);
    scene.add(fillLight);

    // Rim specular light for lunar crescent highlight
    const rimLight = new THREE.PointLight(0x2997ff, 1.8, 12);
    rimLight.position.set(2.8, 2.4, 2.5);
    scene.add(rimLight);

    // Subtle counter bottom bounce light
    const bounceLight = new THREE.PointLight(0x1d1d1f, 1.0, 8);
    bounceLight.position.set(0, -3, 2);
    scene.add(bounceLight);

    // Root Group for interactive rotation & parallax
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 4. Centerpiece: Procedural Sculptural Deformed Metallic Sphere
    const sphereSegments = isMobile ? 48 : 72;
    const centerGeometry = new THREE.SphereGeometry(1.4, sphereSegments, sphereSegments);
    const pos = centerGeometry.attributes.position;
    const normal = centerGeometry.attributes.normal;

    // Mathematical organic surface displacement
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);

      const d1 = Math.sin(x * 2.2 + y * 1.6) * Math.cos(y * 2.4 + z * 1.8) * 0.16;
      const d2 = Math.sin(x * 4.5 + z * 4.0) * Math.sin(y * 4.2) * 0.05;
      const displacement = d1 + d2;

      const nx = normal.getX(i);
      const ny = normal.getY(i);
      const nz = normal.getZ(i);

      pos.setXYZ(i, x + nx * displacement, y + ny * displacement, z + nz * displacement);
    }
    centerGeometry.computeVertexNormals();

    const centerMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x14161d),
      emissive: new THREE.Color(0x06070a),
      emissiveIntensity: 0.35,
      roughness: 0.28,
      metalness: 0.88,
      clearcoat: 0.85,
      clearcoatRoughness: 0.22,
      reflectivity: 0.9,
    });

    const centerpieceMesh = new THREE.Mesh(centerGeometry, centerMaterial);
    worldGroup.add(centerpieceMesh);

    // 5. Orbital Elements: Thin Torus Rings & Satellite Spheres
    const ringGroup1 = new THREE.Group();
    ringGroup1.rotation.set(Math.PI / 3.2, Math.PI / 5, 0);
    const ringGeo1 = new THREE.TorusGeometry(2.1, 0.009, 16, 160);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0.45,
    });
    const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
    ringGroup1.add(ringMesh1);

    // Orbiting Satellite Sphere 1
    const satGeo1 = new THREE.SphereGeometry(0.065, 24, 24);
    const satMat1 = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.1,
      metalness: 0.95,
    });
    const satMesh1 = new THREE.Mesh(satGeo1, satMat1);
    satMesh1.position.set(2.1, 0, 0);
    ringGroup1.add(satMesh1);
    worldGroup.add(ringGroup1);

    // Orbital Ring 2 (Counter-tilted)
    const ringGroup2 = new THREE.Group();
    ringGroup2.rotation.set(-Math.PI / 4, -Math.PI / 4.2, 0);
    const ringGeo2 = new THREE.TorusGeometry(2.45, 0.008, 16, 160);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.8,
      roughness: 0.3,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringGroup2.add(ringMesh2);

    // Orbiting Satellite Sphere 2
    const satGeo2 = new THREE.SphereGeometry(0.05, 20, 20);
    const satMat2 = new THREE.MeshStandardMaterial({
      color: 0x2997ff,
      roughness: 0.2,
      metalness: 0.85,
    });
    const satMesh2 = new THREE.Mesh(satGeo2, satMat2);
    satMesh2.position.set(-2.45, 0, 0);
    ringGroup2.add(satMesh2);
    worldGroup.add(ringGroup2);

    // 6. Secondary Floating Objects (Apple Refinement: Glass Refraction & Sculptural Geometry)
    // On mobile / integrated GPUs (width < 768px), disable optical transmission to avoid the double render pass
    const glassMaterial = isMobile
      ? new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(0xf0f4f8),
          roughness: 0.12,
          metalness: 0.08,
          transmission: 0, // Disabled on mobile to avoid double render pass on integrated GPUs
          clearcoat: 1.0,
          clearcoatRoughness: 0.1,
          transparent: true,
          opacity: 0.38,
          reflectivity: 0.9,
        })
      : new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(0xf0f4f8),
          roughness: 0.08,
          metalness: 0.05,
          transmission: 0.94,
          ior: 1.5,
          thickness: 1.2,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          transparent: true,
          opacity: 0.85,
        });

    const floatingObjects: {
      mesh: THREE.Object3D;
      baseX: number;
      baseY: number;
      baseZ: number;
      speedY: number;
      speedX: number;
      rotSpeed: number;
      phase: number;
    }[] = [];

    // Floating glass sphere 1 (top-left)
    const fSphere1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 32), glassMaterial);
    fSphere1.position.set(-2.1, 1.8, 0.6);
    worldGroup.add(fSphere1);
    floatingObjects.push({
      mesh: fSphere1,
      baseX: -2.1,
      baseY: 1.8,
      baseZ: 0.6,
      speedY: 0.45,
      speedX: 0.3,
      rotSpeed: 0.15,
      phase: 0.2,
    });

    // Floating glass sphere 2 (bottom-right)
    const fSphere2 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 28, 28), glassMaterial);
    fSphere2.position.set(2.2, -1.7, 0.8);
    worldGroup.add(fSphere2);
    floatingObjects.push({
      mesh: fSphere2,
      baseX: 2.2,
      baseY: -1.7,
      baseZ: 0.8,
      speedY: 0.38,
      speedX: 0.25,
      rotSpeed: 0.12,
      phase: 1.8,
    });

    // Floating metallic faceted octahedron
    const octGeo = new THREE.OctahedronGeometry(0.35, 0);
    const octMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x272729),
      roughness: 0.2,
      metalness: 0.85,
      clearcoat: 0.9,
      reflectivity: 0.9,
      flatShading: true,
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    octMesh.position.set(2.4, 1.5, 0.3);
    worldGroup.add(octMesh);
    floatingObjects.push({
      mesh: octMesh,
      baseX: 2.4,
      baseY: 1.5,
      baseZ: 0.3,
      speedY: 0.4,
      speedX: 0.35,
      rotSpeed: 0.25,
      phase: 3.1,
    });

    // Floating frosted cube
    const cubeGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
    const cubeMesh = new THREE.Mesh(cubeGeo, glassMaterial);
    cubeMesh.position.set(-2.4, -1.4, 0.2);
    worldGroup.add(cubeMesh);
    floatingObjects.push({
      mesh: cubeMesh,
      baseX: -2.4,
      baseY: -1.4,
      baseZ: 0.2,
      speedY: 0.32,
      speedX: 0.28,
      rotSpeed: 0.2,
      phase: 4.6,
    });

    // 7. Subtle Ambient Constellation Particles
    const particleCount = isMobile ? 60 : 180;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 3.5 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: 0.035,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 8. Mouse Tracking & Parallax Interpolation
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.45;
      targetY = y * 0.35;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 9. Resize Observer
    const handleResize = () => {
      if (!container || !renderer) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // 10. Animation Loop
    let animationFrameId: number;
    const startTime = performance.now();
    let lastTime = startTime;
    let isVisible = true;

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const elapsedTime = (now - startTime) / 1000;

      if (!prefersReducedMotion) {
        // Smooth mouse parallax lerp
        currentX += (targetX - currentX) * 0.04;
        currentY += (targetY - currentY) * 0.04;

        camera.position.x = currentX;
        camera.position.y = currentY;
        camera.lookAt(0, 0, 0);

        // Slow organic rotation of centerpiece
        centerpieceMesh.rotation.y = elapsedTime * 0.12;
        centerpieceMesh.rotation.x = Math.sin(elapsedTime * 0.08) * 0.08;

        // Orbital ring rotations
        ringGroup1.rotation.z += delta * 0.04;
        ringGroup2.rotation.z -= delta * 0.035;

        // Secondary floating objects independent harmonic float
        floatingObjects.forEach((obj) => {
          const dy = Math.sin(elapsedTime * obj.speedY + obj.phase) * 0.14;
          const dx = Math.cos(elapsedTime * obj.speedX + obj.phase) * 0.08;
          obj.mesh.position.y = obj.baseY + dy;
          obj.mesh.position.x = obj.baseX + dx;
          obj.mesh.rotation.x += delta * obj.rotSpeed;
          obj.mesh.rotation.y += delta * (obj.rotSpeed * 0.8);
        });

        // Slow drift of particle constellation
        particles.rotation.y += delta * 0.015;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 11. Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      resizeObserver.disconnect();

      // Dispose geometries & materials
      centerGeometry.dispose();
      centerMaterial.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      satGeo1.dispose();
      satMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      satGeo2.dispose();
      satMat2.dispose();
      glassMaterial.dispose();
      octGeo.dispose();
      octMat.dispose();
      cubeGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement.parentNode);
        }
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-[380px] sm:h-[480px] lg:h-[580px] flex items-center justify-center pointer-events-none select-none ${className}`}
      aria-label="Interactive 3D cinematic centerpiece"
    />
  );
}
