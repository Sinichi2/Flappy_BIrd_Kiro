export async function loadAssets() {
  const [sprite, jumpSound, gameOverSound] = await Promise.all([
    loadImage('../assets/ghosty.png'),
    loadAudio('../assets/jump.wav'),
    loadAudio('../assets/game_over.wav'),
  ]);
  return { sprite, jumpSound, gameOverSound };
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function loadAudio(src) {
  return new Promise((resolve, reject) => {
    const audio = new Audio(src);
    audio.oncanplaythrough = () => resolve(audio);
    audio.onerror = () => reject(new Error(`Failed to load audio: ${src}`));
    audio.load();
  });
}
