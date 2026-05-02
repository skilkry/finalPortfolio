let a11yOpen = false;

function openA11y() {
    document.getElementById('accessibility-menu').classList.add('open');
    a11yOpen = true;
}

function closeA11y() {
    document.getElementById('accessibility-menu').classList.remove('open');
    a11yOpen = false;
}

function toggleA11y() {
    if (a11yOpen) {
        closeA11y();
        return;
    }
    openA11y();
}

function initAccessibility() {
    document.getElementById('accessibility-trigger').addEventListener('click', toggleA11y);
}
