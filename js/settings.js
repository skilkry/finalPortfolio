let settingsOpen = false;

function getButtonsRect() {
    return document.getElementById('buttons-container').getBoundingClientRect();
}

function applyMenuSize(menu) {
    const rect = getButtonsRect();
    const m = CONFIG.SETTINGS_MARGIN;
    menu.style.width = `${rect.width + m * 2}px`;
    menu.style.minHeight = `${rect.height + m * 2}px`;
}

function openSettings() {
    const menu = document.getElementById('settings-menu');
    const trigger = document.getElementById('settings-trigger');
    applyMenuSize(menu);
    menu.classList.add('open');
    trigger.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
    settingsOpen = true;
}

function closeSettings() {
    const menu = document.getElementById('settings-menu');
    const trigger = document.getElementById('settings-trigger');
    menu.classList.remove('open');
    trigger.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
    settingsOpen = false;
}

function toggleSettings() {
    if (settingsOpen) {
        closeSettings();
        return;
    }
    openSettings();
}

function handleDocumentClick(e) {
    const menu = document.getElementById('settings-menu');
    const trigger = document.getElementById('settings-trigger');
    if (settingsOpen && !menu.contains(e.target) && !trigger.contains(e.target)) {
        closeSettings();
    }
}

function initSettings() {
    document.getElementById('settings-trigger').addEventListener('click', toggleSettings);
    document.addEventListener('click', handleDocumentClick);
}
