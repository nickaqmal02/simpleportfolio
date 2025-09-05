const aura = document.querySelector('.aura');
let x = 0, y = 0;

function animateAura() {
  x += 0.03;
  y += 0.01;
  aura.style.backgroundPosition = `${x*100}px ${y*50}px, ${-x*50}px ${-y*30}px, ${y*70}px ${x*40}px`;
  requestAnimationFrame(animateAura);
}

animateAura();

