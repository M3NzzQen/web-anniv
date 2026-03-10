const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.textContent = '⏸ Jeda Musik';
    } catch {
      musicToggle.textContent = 'Klik lagi untuk putar';
    }
  } else {
    music.pause();
    musicToggle.textContent = '▶ Putar Musik';
  }
});
