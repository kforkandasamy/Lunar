import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { loadLunarTextures } from '../lib/lunarTextures.js';

const SECTION_RADIANS = (Math.PI * 2) / 6; // 60 deg rotation per horoscope section

function createStarSpriteTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255, 252, 246, 1)');
  grad.addColorStop(0.35, 'rgba(232, 236, 245, 0.55)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Full-screen WebGL lunar & deep-space scene.
 * Supports two modes:
 * - `showMoon = true` (Home): centered 3D moon with scroll-damped axial rotation
 * - `showMoon = false` (Secondary pages): retains the subtle deep-space texture & drifting stars
 */
export default function MoonCanvas({
  scrollTargetRef,
  reducedMotion,
  onReady,
  onMoonBoundsChange,
  isInteractive = true,
  showMoon = true,
}) {
  const canvasRef = useRef(null);
  const reducedMotionRef = useRef(reducedMotion);
  const interactiveRef = useRef(isInteractive);
  const showMoonRef = useRef(showMoon);
  const onMoonBoundsRef = useRef(onMoonBoundsChange);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    interactiveRef.current = isInteractive;
  }, [isInteractive]);

  useEffect(() => {
    showMoonRef.current = showMoon;
  }, [showMoon]);

  useEffect(() => {
    onMoonBoundsRef.current = onMoonBoundsChange;
  }, [onMoonBoundsChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let disposed = false;
    let frameId = 0;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 140);

    // Subtle deep-space procedural nebula / cosmic dust dome
    const spaceGeo = new THREE.SphereGeometry(60, 48, 32);
    const spaceMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vDir;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float noise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          );
        }

        float fbm(vec3 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = p * 2.04 + vec3(1.7, 9.2, 4.1);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 d = normalize(vDir);
          float drift = uTime * 0.008;
          vec3 q = d * 2.3 + vec3(drift, -drift * 0.6, drift * 0.4);

          float n1 = fbm(q);
          float n2 = fbm(q * 1.9 + vec3(n1 * 1.4));

          // Subtle diagonal cosmic dust band
          float band = exp(-pow((d.y * 0.72 + d.x * 0.42 + (n1 - 0.5) * 0.55) * 2.1, 2.0));
          float wisps = smoothstep(0.36, 0.85, n2) * (0.4 + 0.6 * band);

          // Ultra-quiet slate/charcoal/warm-silver space tones on pure black
          vec3 coldDust = vec3(0.035, 0.043, 0.065);
          vec3 warmDust = vec3(0.055, 0.050, 0.044);
          vec3 col = mix(coldDust, warmDust, smoothstep(0.4, 0.8, n1)) * wisps * 1.05;

          // Subtle micro cosmic grain
          float grain = (hash(d * 180.0) - 0.5) * 0.012;
          gl_FragColor = vec4(max(col + grain, 0.0), 1.0);
        }
      `,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const spaceDome = new THREE.Mesh(spaceGeo, spaceMat);
    scene.add(spaceDome);

    // Subtle lighting rig: warm-white key light for crater relief, cool fill, silvery rim
    const ambientLight = new THREE.AmbientLight(0x161b26, 0.42);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 2.35);
    keyLight.position.set(-3.8, 1.7, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd5deef, 1.45);
    rimLight.position.set(3.2, 1.1, -3.6);
    scene.add(rimLight);

    const underFill = new THREE.DirectionalLight(0x6e7891, 0.25);
    underFill.position.set(0.5, -3.5, 1.5);
    scene.add(underFill);

    // Moon assembly
    const moonGroup = new THREE.Group();
    scene.add(moonGroup);

    const moonGeo = new THREE.SphereGeometry(1, 96, 96);
    const moonMat = new THREE.MeshStandardMaterial({
      color: 0xe9e6df,
      roughness: 0.94,
      metalness: 0.03,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.rotation.z = THREE.MathUtils.degToRad(6.68);
    moonGroup.add(moonMesh);

    // Faint Fresnel atmospheric rim glow
    const glowGeo = new THREE.SphereGeometry(1.13, 64, 64);
    const glowMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0xd2d9e8) },
        uIntensity: { value: 0.22 },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec3 vNormal;
        void main() {
          float rim = clamp(1.0 + dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
          float glow = pow(rim, 3.4) * uIntensity;
          gl_FragColor = vec4(uColor, glow);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    moonGroup.add(glowMesh);

    // Two-layer starfield: crisp foreground stars + faint distant dust stars
    const createStarLayer = (count, minR, maxR, size, opacity) => {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        const r = minR + Math.random() * (maxR - minR);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi) - 6;

        const tint = 0.68 + Math.random() * 0.32;
        colors[i * 3] = tint;
        colors[i * 3 + 1] = tint;
        colors[i * 3 + 2] = Math.min(1, tint + (Math.random() > 0.5 ? 0.08 : -0.02));
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const tex = createStarSpriteTexture();
      const mat = new THREE.PointsMaterial({
        size,
        map: tex,
        vertexColors: true,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });
      return { points: new THREE.Points(geo, mat), geo, mat, tex };
    };

    const nearStars = createStarLayer(280, 18, 36, 0.14, 0.52);
    const farStars = createStarLayer(520, 34, 52, 0.085, 0.28);
    scene.add(nearStars.points);
    scene.add(farStars.points);

    // Occasional quiet 4-point sparkles in outer deep space (never bright behind text)
    const sparkleCount = 18;
    const sparklePos = new Float32Array(sparkleCount * 3);
    const sparklePhase = new Float32Array(sparkleCount);
    const sparkleSpeed = new Float32Array(sparkleCount);
    const sparkleSize = new Float32Array(sparkleCount);

    for (let i = 0; i < sparkleCount; i += 1) {
      // Bias slightly toward outer sky margins so text zones remain calm
      const angle = (i / sparkleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const dist = 3.2 + Math.random() * 4.5;
      sparklePos[i * 3] = Math.cos(angle) * dist * 1.35;
      sparklePos[i * 3 + 1] = Math.sin(angle) * dist * 0.82;
      sparklePos[i * 3 + 2] = -6 - Math.random() * 10;

      sparklePhase[i] = Math.random() * Math.PI * 2;
      sparkleSpeed[i] = 0.28 + Math.random() * 0.34;
      sparkleSize[i] = 16 + Math.random() * 14;
    }

    const sparkleGeo = new THREE.BufferGeometry();
    sparkleGeo.setAttribute('position', new THREE.BufferAttribute(sparklePos, 3));
    sparkleGeo.setAttribute('aPhase', new THREE.BufferAttribute(sparklePhase, 1));
    sparkleGeo.setAttribute('aSpeed', new THREE.BufferAttribute(sparkleSpeed, 1));
    sparkleGeo.setAttribute('aSize', new THREE.BufferAttribute(sparkleSize, 1));

    const sparkleMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uColorA: { value: new THREE.Color(0xf2efe9) },
        uColorB: { value: new THREE.Color(0xcbb994) },
      },
      vertexShader: `
        attribute float aPhase;
        attribute float aSpeed;
        attribute float aSize;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vTwinkle;
        varying float vMix;
        void main() {
          // Sparse pulse: spends most of its cycle dark, then glints gently
          float wave = max(0.0, sin(uTime * aSpeed + aPhase));
          vTwinkle = pow(wave, 16.0);
          vMix = fract(aPhase * 1.618);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (0.45 + 0.55 * vTwinkle);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying float vTwinkle;
        varying float vMix;
        void main() {
          if (vTwinkle < 0.01) discard;
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;

          // Delicate 4-point star flare + tiny soft core
          float core = exp(-d * 11.0);
          float rayX = exp(-abs(uv.y) * 34.0) * exp(-abs(uv.x) * 6.5);
          float rayY = exp(-abs(uv.x) * 34.0) * exp(-abs(uv.y) * 6.5);
          float flare = clamp(core + (rayX + rayY) * 0.65, 0.0, 1.0);

          vec3 col = mix(uColorA, uColorB, vMix);
          float alpha = flare * vTwinkle * 0.44;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sparkles = new THREE.Points(sparkleGeo, sparkleMat);
    scene.add(sparkles);

    // Responsive sizing & exact screen-space hit-zone bounds
    let targetMoonX = 0;
    let targetMoonY = 0;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(34 / 2));

    const updateSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
      sparkleMat.uniforms.uPixelRatio.value = pr;
      camera.aspect = w / h;

      let camZ;
      if (w < 900) {
        camZ = 7.8;
        targetMoonX = 0;
        targetMoonY = 1.05;
      } else {
        // Larger presence while staying bounded by viewport height and center editorial gap
        const maxDiameterPx = Math.min(h * 0.5, w * 0.28, 420);
        camZ = 2.14 / (2 * tanHalfFov * (maxDiameterPx / h));
        targetMoonX = -0.24;
        targetMoonY = 0;
      }
      camera.position.set(0, 0, camZ);
      camera.updateProjectionMatrix();

      // Project moon sphere screen diameter and center for the moon-only scroll target
      const halfScreenWorldH = camZ * tanHalfFov;
      const pxPerWorldUnit = h / (2 * halfScreenWorldH);
      const moonDiameterPx = 2.14 * pxPerWorldUnit;
      const centerX = w * 0.5 + targetMoonX * pxPerWorldUnit;
      const centerY = h * 0.5 - targetMoonY * pxPerWorldUnit;

      onMoonBoundsRef.current?.({
        x: Math.round(centerX),
        y: Math.round(centerY),
        diameter: Math.round(moonDiameterPx),
      });
    };
    updateSize();

    // Pointer parallax state
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      if (!interactiveRef.current || reducedMotionRef.current) return;
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    window.addEventListener('resize', updateSize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    let loadedColorMap = null;
    let loadedNormalMap = null;

    loadLunarTextures()
      .then(({ colorMap, normalMap }) => {
        if (disposed) {
          colorMap.dispose();
          normalMap.dispose();
          return;
        }
        loadedColorMap = colorMap;
        loadedNormalMap = normalMap;
        moonMat.map = colorMap;
        moonMat.normalMap = normalMap;
        moonMat.normalScale = new THREE.Vector2(0.85, 0.85);
        moonMat.needsUpdate = true;
        onReady?.();
      })
      .catch(() => {
        if (!disposed) onReady?.();
      });

    let currentProgress = scrollTargetRef.current || 0;
    let idleRotation = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      if (disposed) return;
      frameId = requestAnimationFrame(animate);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isReduced = reducedMotionRef.current;

      moonGroup.visible = showMoonRef.current;

      const lerpFactor = isReduced ? 1 : 1 - Math.pow(1 - 0.06, dt * 60);
      currentProgress += ((scrollTargetRef.current || 0) - currentProgress) * lerpFactor;

      if (!isReduced) {
        idleRotation += dt * 0.032;
        spaceMat.uniforms.uTime.value += dt;
        sparkleMat.uniforms.uTime.value += dt;
        nearStars.points.rotation.y += dt * 0.0045;
        nearStars.points.rotation.x += dt * 0.0012;
        farStars.points.rotation.y += dt * 0.002;
      }

      if (showMoonRef.current) {
        moonGroup.position.x += (targetMoonX - moonGroup.position.x) * 0.12;
        moonGroup.position.y += (targetMoonY - moonGroup.position.y) * 0.12;

        const pLerp = isReduced ? 1 : 1 - Math.pow(1 - 0.05, dt * 60);
        pointerCurrent.x += ((isReduced ? 0 : pointerTarget.x) - pointerCurrent.x) * pLerp;
        pointerCurrent.y += ((isReduced ? 0 : pointerTarget.y) - pointerCurrent.y) * pLerp;

        moonGroup.rotation.y = pointerCurrent.x * 0.075;
        moonGroup.rotation.x = pointerCurrent.y * 0.055;

        moonMesh.rotation.y = -0.35 + idleRotation + currentProgress * SECTION_RADIANS;
        moonMesh.rotation.x = Math.sin(currentProgress * 0.85) * 0.08;
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);

      spaceGeo.dispose();
      spaceMat.dispose();
      moonGeo.dispose();
      moonMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      nearStars.geo.dispose();
      nearStars.mat.dispose();
      nearStars.tex.dispose();
      farStars.geo.dispose();
      farStars.mat.dispose();
      farStars.tex.dispose();
      sparkleGeo.dispose();
      sparkleMat.dispose();
      loadedColorMap?.dispose();
      loadedNormalMap?.dispose();
      renderer.dispose();
    };
  }, [scrollTargetRef, onReady]);

  return <canvas ref={canvasRef} className="moon-canvas" aria-hidden="true" />;
}
