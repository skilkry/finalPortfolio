let tutorialStep = -1;
let tutorialActive = false;

function getStepBtn(stepIndex) {
    return document.getElementById(BUTTON_IDS[TUTORIAL_STEPS[stepIndex]]);
}

function focusStep(stepIndex) {
    const btn = getStepBtn(stepIndex);
    btn.classList.add('tutorial-focused');
    btn.focus({ preventScroll: true });
}

function markDone(stepIndex) {
    const btn = getStepBtn(stepIndex);
    btn.classList.remove('tutorial-focused');
    btn.classList.add('tutorial-done');
}

function setStartLabel(label) {
    document.getElementById(BUTTON_IDS.start).textContent = label;
}

function syncProgressDots(step) {
    const dots = document.querySelectorAll('.progress-dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === step);
        dot.classList.toggle('done', i < step);
    });
}

function resetAllButtons() {
    TUTORIAL_STEPS.forEach(key => {
        const btn = document.getElementById(BUTTON_IDS[key]);
        btn.classList.remove('tutorial-focused', 'tutorial-done');
    });
}

function endTutorial() {
    const container = document.getElementById('buttons-container');
    container.classList.add('tutorial-complete');

    setTimeout(() => {
        container.classList.remove('tutorial-complete');
        resetAllButtons();
    }, 1200);

    tutorialActive = false;
    tutorialStep = -1;
    setStartLabel(TUTORIAL_LABELS.start);
    document.getElementById('tutorial-progress').style.display = 'none';
}

function startTutorial() {
    tutorialActive = true;
    tutorialStep = 0;
    document.getElementById('tutorial-progress').style.display = 'flex';
    focusStep(0);
    syncProgressDots(0);
    setStartLabel(TUTORIAL_LABELS.next);
}

function advanceTutorial() {
    markDone(tutorialStep);
    tutorialStep++;

    if (tutorialStep >= TUTORIAL_STEPS.length) {
        endTutorial();
        return;
    }

    focusStep(tutorialStep);
    syncProgressDots(tutorialStep);

    if (tutorialStep === TUTORIAL_STEPS.length - 1) {
        setStartLabel(TUTORIAL_LABELS.finish);
    }
}

function handleStartClick() {
    if (!tutorialActive) {
        startTutorial();
        return;
    }
    advanceTutorial();
}

function initTutorial() {
    document.getElementById(BUTTON_IDS.start).addEventListener('click', handleStartClick);
}
