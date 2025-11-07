// js/boot.js - load assets and levels, connect UI buttons
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const muteBtn = document.getElementById('muteBtn');

const manifest = {
  images: [
    {name:'background', src:'https://i.ibb.co/99Qzq1s/space-bg.jpg'},
    {name:'ship', src:'https://i.ibb.co/jyFSt8c/ship.png'},
    {name:'enemy1', src:'https://i.ibb.co/0Y9Jg4c/enemy1.png'},
    {name:'enemy2', src:'https://i.ibb.co/3C7Yb0X/enemy2.png'},
    {name:'boss', src:'https://i.ibb.co/R9nG5V0/boss.png'}
  ],
  sounds: [
    {name:'shoot', src:'https://freesound.org/data/previews/66/66717_931655-lq.mp3'},
    {name:'explosion', src:'https://freesound.org/data/previews/341/341695_6241996-lq.mp3'},
    {name:'music', src:'https://freesound.org/data/previews/463/463178_8843466-lq.mp3'}
  ]
};

// Note: freesound links above are example previews; if a sound fails to load it's okay (loader continues).
startBtn.addEventListener('click', ()=>{
  startBtn.disabled = true;
  startBtn.textContent = "Cargando...";
  loadAssets(manifest, (p)=>{
    // could show progress
    startBtn.textContent = "Cargando... " + Math.round(p*100) + "%";
  }, (assets)=>{
    // load level JSON files (local level files)
    Promise.all([
      fetch('levels/level1.json').then(r=>r.json()),
      fetch('levels/level2.json').then(r=>r.json()),
      fetch('levels/level3.json').then(r=>r.json())
    ]).then(levels=>{
      startBtn.textContent = "Comenzar";
      // remove disabled
      startBtn.disabled = false;
      // start the game
      startGame(assets, levels);
    }).catch(err=>{
      console.error("Error cargando niveles:", err);
      alert("Error cargando niveles. Asegúrate de tener los archivos JSON en la carpeta levels/.");
    });
  });
});

pauseBtn.addEventListener('click', ()=>{
  running = !running;
  pauseBtn.textContent = running ? 'Pausa' : 'Reanudar';
});

muteBtn.addEventListener('click', ()=>{
  WORLD.muted = !WORLD.muted;
  muteBtn.textContent = WORLD.muted ? 'Sonido ON' : 'Silenciar';
});
