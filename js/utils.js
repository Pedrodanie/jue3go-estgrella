// js/utils.js
const rand = (min, max) => Math.random() * (max - min) + min;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const now = () => performance.now();

function loadAssets(manifest, onProgress, onComplete){
  const images = {};
  const sounds = {};
  const total = (manifest.images?.length || 0) + (manifest.sounds?.length || 0);
  if(total === 0){ onComplete({images,sounds}); return; }
  let loaded = 0;
  const check = () => {
    loaded++;
    if(onProgress) onProgress(loaded / total);
    if(loaded === total) onComplete({images,sounds});
  };
  (manifest.images||[]).forEach(i => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = check;
    img.onerror = check;
    img.src = i.src;
    images[i.name] = img;
  });
  (manifest.sounds||[]).forEach(s => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.oncanplaythrough = check;
    audio.onerror = check;
    audio.src = s.src;
    sounds[s.name] = audio;
  });
}
