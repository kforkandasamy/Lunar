/**
 * Loads the 2K lunar albedo map and generates a seamless tangent-space
 * normal map from luminance gradients on an offscreen canvas.
 */

import * as THREE from 'three';

function createNormalMapFromImage(image, strength = 2.4) {
  // Downscale to 1024x512 for fast (<25ms) startup normal synthesis
  const width = 1024;
  const height = 512;

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = width;
  srcCanvas.height = height;
  const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
  srcCtx.drawImage(image, 0, 0, width, height);

  const srcData = srcCtx.getImageData(0, 0, width, height).data;
  const dstCanvas = document.createElement('canvas');
  dstCanvas.width = width;
  dstCanvas.height = height;
  const dstCtx = dstCanvas.getContext('2d');
  const dstImage = dstCtx.createImageData(width, height);
  const dstData = dstImage.data;

  const sampleLum = (x, y) => {
    const wx = ((x % width) + width) % width; // Seamless horizontal wrap
    const cy = Math.max(0, Math.min(height - 1, y));
    const idx = (cy * width + wx) * 4;
    return (srcData[idx] * 0.299 + srcData[idx + 1] * 0.587 + srcData[idx + 2] * 0.114) / 255;
  };

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      // 3x3 Sobel filter for crisp crater edge normals
      const tl = sampleLum(x - 1, y - 1);
      const t = sampleLum(x, y - 1);
      const tr = sampleLum(x + 1, y - 1);
      const l = sampleLum(x - 1, y);
      const r = sampleLum(x + 1, y);
      const bl = sampleLum(x - 1, y + 1);
      const b = sampleLum(x, y + 1);
      const br = sampleLum(x + 1, y + 1);

      const dX = tr + 2 * r + br - (tl + 2 * l + bl);
      const dY = bl + 2 * b + br - (tl + 2 * t + tr);

      let nx = -dX * strength;
      let ny = -dY * strength;
      let nz = 1.0;

      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const outIdx = (y * width + x) * 4;
      dstData[outIdx] = Math.round((nx * 0.5 + 0.5) * 255);
      dstData[outIdx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      dstData[outIdx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      dstData[outIdx + 3] = 255;
    }
  }

  dstCtx.putImageData(dstImage, 0, 0);

  const normalMap = new THREE.CanvasTexture(dstCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.ClampToEdgeWrapping;
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.needsUpdate = true;

  return normalMap;
}

/**
 * Load lunar textures and resolve once GPU-ready textures are constructed.
 * @returns {Promise<{ colorMap: THREE.Texture, normalMap: THREE.Texture }>}
 */
export function loadLunarTextures() {
  return new Promise((resolve, reject) => {
    const loader = new THREE.TextureLoader();
    loader.load(
      '/textures/moon_2k.jpg',
      (colorMap) => {
        colorMap.colorSpace = THREE.SRGBColorSpace;
        colorMap.wrapS = THREE.RepeatWrapping;
        colorMap.wrapT = THREE.ClampToEdgeWrapping;
        colorMap.anisotropy = 4;

        const normalMap = createNormalMapFromImage(colorMap.image, 2.2);
        resolve({ colorMap, normalMap });
      },
      undefined,
      (error) => reject(error)
    );
  });
}
