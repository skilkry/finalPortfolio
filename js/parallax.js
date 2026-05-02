let cx = 0;
let cy = 0;

function computeOffset(e) {
    const hw = window.innerWidth / 2;
    const hh = window.innerHeight / 2;
    return {
        x: (e.clientX - hw) * CONFIG.PARALLAX_STRENGTH,
        y: (e.clientY - hh) * CONFIG.PARALLAX_STRENGTH,
    };
}

function applyGridOffset(x, y) {
    const grid = document.getElementById('background-grid');
    grid.style.backgroundPosition = `${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px`;
}

function onParallaxMove(e) {
    const offset = computeOffset(e);
    cx = offset.x;
    cy = offset.y;
    applyGridOffset(cx, cy);
}

function initParallax() {
    document.addEventListener('mousemove', onParallaxMove);
}
