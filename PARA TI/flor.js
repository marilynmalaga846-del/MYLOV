// Genera corazones flotantes dinámicamente con posiciones, tamaños y velocidades aleatorias.
(function createFloatingHearts(){
    const layer = document.querySelector('.float-layer');
    const count = 20; // cuantos corazones
    for(let i=0;i<count;i++){
      const el = document.createElement('div');
      el.className='float-heart';
      const size = Math.floor(Math.random()*36)+12; // 12..48px
      const left = Math.random()*100; // porcentaje
      const delay = -(Math.random()*8); // arranca en distintos tiempos
      const dur = 8 + Math.random()*8; // 8..16s
      const rot = Math.floor(Math.random()*60) - 30; // -30..30deg
      const op = (Math.random()*0.45)+0.45; // 0.45..0.9
      el.style.setProperty('--size', size + 'px');
      el.style.setProperty('--dur', dur + 's');
      el.style.setProperty('--rot', rot + 'deg');
      el.style.setProperty('--op', op);
      el.style.left = left + 'vw';
      el.style.bottom = (-Math.random()*10 - 2) + 'vh';
      el.style.animationDelay = delay + 's';
      // Añadimos un SVG corazón dentro del div (azul suave con brillo)
      el.innerHTML = `
        <svg viewBox="0 0 24 24" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="grad-${i}" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stop-color="#bfe6ff"/>
              <stop offset="1" stop-color="#3f8ef5"/>
            </linearGradient>
            <filter id="g${i}" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="${Math.max(0, size/18)}" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <path d="M12 21s-7-4.35-9-7.13C1.09 11.9 2.1 7.9 5.6 6.1 8 4.7 10.4 6 12 8c1.6-2 4-3.3 6.4-1.9 3.5 1.8 4.5 5.8 2.6 7.8C19 16.65 12 21 12 21z"
            fill="url(#grad-${i})" opacity="${Math.min(0.98, op+0.05)}" filter="url(#g${i})"></path>
        </svg>`;
      layer.appendChild(el);
    }
  })();
  const audio = document.getElementById("loveAudio");
const musicBox = document.querySelector(".music-box");

audio.addEventListener("play", () => {
  // Intervalo que genera corazones mientras suena la música
  const heartInterval = setInterval(() => {
    if (audio.paused) {
      clearInterval(heartInterval);
      return;
    }
    createHeart();
  }, 300); // cada 300ms
});

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "&#10084;"; // corazón ♥
  
  // Posición aleatoria dentro del reproductor
  heart.style.left = Math.random() * (musicBox.offsetWidth - 20) + "px";
  heart.style.bottom = "10px";
  
  musicBox.appendChild(heart);
  
  // Quitar corazón después de la animación
  setTimeout(() => {
    heart.remove();
  }, 2000);
}

function findBouquet(){
    return document.querySelector('#ramoRosas')
        || document.querySelector('.center-rose')
        || document.querySelector('.center-rose img')
        || null;
  }

  // Mostrar el modal
const heartModal = document.getElementById('heartModal');
const heartClose = document.getElementById('heartClose');
const heartGrid = heartModal.querySelectorAll('.heart-grid img');

// Cerrar modal
heartClose.addEventListener('click', () => heartModal.classList.remove('show'));
heartModal.addEventListener('click', e => {
  if(e.target === heartModal) heartModal.classList.remove('show');
});

// Carrusel automático
let current = 0;
function showNextPhoto(){
  heartGrid.forEach((img, i) => img.style.opacity = i === current ? '1' : '0');
  current = (current + 1) % heartGrid.length;
}
setInterval(showNextPhoto, 2500); // cambia cada 2.5s

// Abrir modal al hacer clic en el ramo
document.getElementById("ramoRosas").addEventListener('click', () => {
  heartModal.classList.add('show');
  current = 0;
  showNextPhoto();
});
