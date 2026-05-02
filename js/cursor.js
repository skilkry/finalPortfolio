const trail = [];
let mouseX = 0;
let mouseY = 0;

function createDot(isMain) {
    const dot = document.createElement('div');
    dot.classList.add('cursor-trail-dot');
    if (isMain) dot.classList.add('cursor-dot-main');
    document.body.appendChild(dot);
    return dot;
}

function buildTrail() {
    for (let i = 0; i < CONFIG.CURSOR_TRAIL_LENGTH; i++) {
        trail.push({ el: createDot(i === 0), x: 0, y: 0 });
    }
}

function trackMouse(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
}

function lerpDot(dot, targetX, targetY, factor) {
    dot.x += (targetX - dot.x) * factor;
    dot.y += (targetY - dot.y) * factor;
}

function renderTrail() {
    lerpDot(trail[0], mouseX, mouseY, 0.35);

    for (let i = 1; i < trail.length; i++) {
        lerpDot(trail[i], trail[i - 1].x, trail[i - 1].y, 0.3);
    }

    trail.forEach((dot, i) => {
        const ratio = 1 - i / trail.length;
        dot.el.style.left = `${dot.x}px`;
        dot.el.style.top = `${dot.y}px`;
        dot.el.style.opacity = i === 0 ? 1 : ratio * 0.75;
        dot.el.style.transform = `translate(-50%,-50%) scale(${ratio * 0.7 + 0.3})`;
    });

    requestAnimationFrame(renderTrail);
}

function initCursor() {
    buildTrail();
    document.addEventListener('mousemove', trackMouse);
    requestAnimationFrame(renderTrail);
}
