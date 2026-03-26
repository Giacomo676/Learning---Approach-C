const skills = {
  sameDenominator: {
    id: 'sameDenominator',
    title: 'Same denominator',
    description: 'Compare fractions with the same number on the bottom.',
    buddy: 'Euclid',
    buddyCopy: 'Helps you notice structure and compare step by step when the pieces are the same size.',
    reason: 'A clear place to begin because only the top number changes.',
    hintTitle: 'Look at how many equal parts are shaded',
    hintBody: 'When the denominators match, the pieces are the same size. The fraction with more pieces is greater.',
    visualCaption: 'Both fractions are split into the same number of parts, so the one with more shaded parts is greater.',
    template: 'same-denominator',
    questions: [
      { left: '7/10', right: '4/10', correct: 'left' },
      { left: '3/8', right: '5/8', correct: 'right' },
      { left: '6/9', right: '2/9', correct: 'left' },
      { left: '1/6', right: '4/6', correct: 'right' }
    ]
  },
  sameNumerator: {
    id: 'sameNumerator',
    title: 'Same numerator',
    description: 'Compare fractions with the same number on the top.',
    buddy: 'Hypatia',
    buddyCopy: 'Encourages clear thinking when the top number stays the same and the piece size changes.',
    reason: 'Useful when students compare top numbers correctly but miss the effect of denominator size.',
    hintTitle: 'The smaller denominator gives bigger pieces',
    hintBody: 'When the numerators match, the fraction with the smaller denominator is greater because each piece is larger.',
    visualCaption: 'Both fractions show the same number of pieces. The bigger fraction is the one made of larger pieces.',
    template: 'same-numerator',
    questions: [
      { left: '2/5', right: '2/7', correct: 'left' },
      { left: '3/8', right: '3/4', correct: 'right' },
      { left: '4/9', right: '4/6', correct: 'right' },
      { left: '1/3', right: '1/5', correct: 'left' }
    ]
  },
  benchmarkHalf: {
    id: 'benchmarkHalf',
    title: 'Compare with 1/2',
    description: 'Use one-half as a benchmark to compare quickly.',
    buddy: 'Fibonacci',
    buddyCopy: 'Helps you spot patterns and decide whether a fraction is less than or greater than one-half.',
    reason: 'A strong next step for building confidence with estimation and number sense.',
    hintTitle: 'Ask whether the fraction is less than or greater than one-half',
    hintBody: 'If the numerator is half of the denominator, the fraction is one-half. More than half means the fraction is greater than one-half, and less means it is smaller.',
    visualCaption: 'The middle line marks one-half. Fractions to the right of it are greater than one-half.',
    template: 'benchmark',
    questions: [
      { left: '5/8', right: '1/3', correct: 'left' },
      { left: '4/9', right: '3/5', correct: 'right' },
      { left: '2/7', right: '4/7', correct: 'right' },
      { left: '7/12', right: '5/11', correct: 'left' }
    ]
  },
  unlikeFractions: {
    id: 'unlikeFractions',
    title: 'Unlike fractions',
    description: 'Compare fractions when both numbers change.',
    buddy: 'Ada Lovelace',
    buddyCopy: 'Helps you choose a strategy when both the top and bottom numbers are different.',
    reason: 'Best after practising clearer patterns first, because this skill needs strategy choice.',
    hintTitle: 'Use a benchmark or think about common size',
    hintBody: 'When both numbers change, compare each fraction to one-half or imagine matching them to a common denominator.',
    visualCaption: 'These fractions are shown on a shared scale so it is easier to see which one is further to the right.',
    template: 'unlike',
    questions: [
      { left: '3/4', right: '5/8', correct: 'left' },
      { left: '2/3', right: '3/5', correct: 'left' },
      { left: '4/9', right: '5/12', correct: 'left' },
      { left: '7/10', right: '5/6', correct: 'right' }
    ]
  }
};

const state = {
  mastery: {
    sameDenominator: 0.18,
    sameNumerator: 0.12,
    benchmarkHalf: 0.08,
    unlikeFractions: 0.04
  },
  currentSkillId: null,
  questionIndex: 0,
  correctThisRound: 0,
  wrongThisRound: 0,
  lastRoundSkillId: null,
  awaitingContinue: false,
  recommendedOverride: 'benchmarkHalf'
};

const els = {
  dashboardPanel: document.getElementById('dashboardPanel'),
  practicePanel: document.getElementById('practicePanel'),
  summaryPanel: document.getElementById('summaryPanel'),
  skillsGrid: document.getElementById('skillsGrid'),
  skillsComplete: document.getElementById('skillsComplete'),
  recommendedSkillName: document.getElementById('recommendedSkillName'),
  recommendedSkillReason: document.getElementById('recommendedSkillReason'),
  practiceHeading: document.getElementById('practiceHeading'),
  roundCount: document.getElementById('roundCount'),
  correctCount: document.getElementById('correctCount'),
  masteryLevel: document.getElementById('masteryLevel'),
  roundProgress: document.getElementById('roundProgress'),
  skillChip: document.getElementById('skillChip'),
  problemCounter: document.getElementById('problemCounter'),
  promptText: document.getElementById('promptText'),
  promptSupport: document.getElementById('promptSupport'),
  leftChoice: document.getElementById('leftChoice'),
  rightChoice: document.getElementById('rightChoice'),
  leftChoiceText: document.getElementById('leftChoiceText'),
  rightChoiceText: document.getElementById('rightChoiceText'),
  feedbackCard: document.getElementById('feedbackCard'),
  feedbackLabel: document.getElementById('feedbackLabel'),
  feedbackTitle: document.getElementById('feedbackTitle'),
  feedbackBody: document.getElementById('feedbackBody'),
  visualBars: document.getElementById('visualBars'),
  visualCaption: document.getElementById('visualCaption'),
  continueBtn: document.getElementById('continueBtn'),
  buddyName: document.getElementById('buddyName'),
  buddyCopy: document.getElementById('buddyCopy'),
  summaryHeading: document.getElementById('summaryHeading'),
  summaryCopy: document.getElementById('summaryCopy'),
  summarySkillName: document.getElementById('summarySkillName'),
  summarySkillResult: document.getElementById('summarySkillResult'),
  summaryMastery: document.getElementById('summaryMastery'),
  summaryMasteryCopy: document.getElementById('summaryMasteryCopy'),
  nextSkillName: document.getElementById('nextSkillName'),
  nextSkillReason: document.getElementById('nextSkillReason'),
  backToMapBtn: document.getElementById('backToMapBtn'),
  startNextSkillBtn: document.getElementById('startNextSkillBtn'),
  restartAllBtn: document.getElementById('restartAllBtn')
};

function masteryLabel(value) {
  if (value >= 0.8) return 'Confident';
  if (value >= 0.55) return 'Developing';
  if (value >= 0.3) return 'Warm-up';
  return 'Starting';
}

function recommendedSkill() {
  const entries = Object.entries(state.mastery).sort((a, b) => a[1] - b[1]);
  return entries[0][0];
}

function completedSkillsCount() {
  return Object.values(state.mastery).filter((value) => value >= 0.55).length;
}

function renderDashboard() {
  els.skillsGrid.innerHTML = '';
  const template = document.getElementById('skillCardTemplate');
  const recommended = recommendedSkill();
  const skillOrder = [recommended, ...Object.keys(skills).filter((id) => id !== recommended)];

  skillOrder.forEach((skillId) => {
    const skill = skills[skillId];
    const node = template.content.firstElementChild.cloneNode(true);
    node.querySelector('.mastery-badge').textContent = masteryLabel(state.mastery[skillId]);
    node.querySelector('.skill-title').textContent = skill.title;
    node.querySelector('.skill-description').textContent = skill.description;
    node.querySelector('.meter-fill').style.width = `${Math.round(state.mastery[skillId] * 100)}%`;
    node.querySelector('.meter-text').textContent = `${Math.round(state.mastery[skillId] * 100)}%`;
    node.querySelector('.skill-reason').textContent = skillId === recommended ? `Recommended next · ${skill.reason}` : skill.reason;
    node.addEventListener('click', () => startSkill(skillId));
    els.skillsGrid.appendChild(node);
  });

  els.skillsComplete.textContent = completedSkillsCount();
  els.recommendedSkillName.textContent = skills[recommended].title;
  els.recommendedSkillReason.textContent = skills[recommended].reason;
}

function startSkill(skillId) {
  state.currentSkillId = skillId;
  state.questionIndex = 0;
  state.correctThisRound = 0;
  state.wrongThisRound = 0;
  state.awaitingContinue = false;

  els.dashboardPanel.classList.add('hidden');
  els.summaryPanel.classList.add('hidden');
  els.practicePanel.classList.remove('hidden');

  renderQuestion();
}

function currentSkill() {
  return skills[state.currentSkillId];
}

function currentQuestion() {
  return currentSkill().questions[state.questionIndex];
}

function renderQuestion() {
  const skill = currentSkill();
  const question = currentQuestion();

  els.practiceHeading.textContent = skill.title;
  els.skillChip.textContent = skill.title;
  els.problemCounter.textContent = `Problem ${state.questionIndex + 1}`;
  els.roundCount.textContent = `${state.questionIndex + 1} / ${skill.questions.length}`;
  els.correctCount.textContent = state.correctThisRound;
  els.masteryLevel.textContent = masteryLabel(state.mastery[state.currentSkillId]);
  els.roundProgress.style.width = `${((state.questionIndex) / skill.questions.length) * 100}%`;
  els.promptText.textContent = 'Which fraction is greater?';
  els.promptSupport.textContent = skill.description;
  els.leftChoiceText.textContent = question.left;
  els.rightChoiceText.textContent = question.right;
  els.buddyName.textContent = skill.buddy;
  els.buddyCopy.textContent = skill.buddyCopy;

  resetChoices();
  els.feedbackCard.classList.add('hidden');
}

function resetChoices() {
  [els.leftChoice, els.rightChoice].forEach((btn) => {
    btn.disabled = false;
    btn.classList.remove('is-correct', 'is-wrong');
  });
}

function handleChoice(side) {
  if (state.awaitingContinue) return;
  const question = currentQuestion();
  const skill = currentSkill();
  const correctSide = question.correct;
  const correctBtn = correctSide === 'left' ? els.leftChoice : els.rightChoice;
  const chosenBtn = side === 'left' ? els.leftChoice : els.rightChoice;

  [els.leftChoice, els.rightChoice].forEach((btn) => btn.disabled = true);

  if (side === correctSide) {
    chosenBtn.classList.add('is-correct');
    state.correctThisRound += 1;
    state.mastery[state.currentSkillId] = Math.min(1, state.mastery[state.currentSkillId] + 0.12);
    state.questionIndex += 1;

    setTimeout(() => {
      if (state.questionIndex >= skill.questions.length) {
        showSummary();
      } else {
        renderQuestion();
      }
    }, 450);
  } else {
    chosenBtn.classList.add('is-wrong');
    correctBtn.classList.add('is-correct');
    state.wrongThisRound += 1;
    state.mastery[state.currentSkillId] = Math.min(1, state.mastery[state.currentSkillId] + 0.05);
    state.awaitingContinue = true;
    showFeedback(skill, question);
  }
}

function parseFraction(text) {
  const [num, den] = text.split('/').map(Number);
  return { num, den };
}

function createSegments(type, fractionText) {
  const { num, den } = parseFraction(fractionText);
  const row = document.createElement('div');
  row.className = 'visual-strip ' + type;

  if (type === 'same-denominator') {
    const total = den;
    for (let i = 0; i < total; i += 1) {
      const seg = document.createElement('span');
      seg.className = 'segment' + (i < num ? ' filled' : '');
      row.appendChild(seg);
    }
  } else if (type === 'same-numerator') {
    for (let i = 0; i < den; i += 1) {
      const seg = document.createElement('span');
      seg.className = 'segment' + (i < num ? ' filled' : '');
      row.appendChild(seg);
    }
  } else if (type === 'benchmark') {
    for (let i = 0; i < 10; i += 1) {
      const seg = document.createElement('span');
      const threshold = Math.round((num / den) * 10);
      seg.className = 'segment' + (i < threshold ? ' filled' : '') + (i === 4 ? ' benchmark-line' : '');
      row.appendChild(seg);
    }
  } else {
    for (let i = 0; i < 12; i += 1) {
      const seg = document.createElement('span');
      const threshold = Math.round((num / den) * 12);
      seg.className = 'segment' + (i < threshold ? ' filled' : '');
      row.appendChild(seg);
    }
  }
  return row;
}

function showFeedback(skill, question) {
  els.feedbackLabel.textContent = 'Quick support';
  els.feedbackTitle.textContent = skill.hintTitle;
  els.feedbackBody.textContent = skill.hintBody;
  els.visualCaption.textContent = skill.visualCaption;
  els.visualBars.innerHTML = '';

  const templateMap = {
    'same-denominator': 'same-denominator',
    'same-numerator': 'same-numerator',
    benchmark: 'benchmark',
    unlike: 'unlike'
  };

  const visualType = templateMap[skill.template];
  [question.left, question.right].forEach((fractionText) => {
    const row = document.createElement('div');
    row.className = 'visual-row';

    const label = document.createElement('div');
    label.className = 'visual-label';
    label.textContent = fractionText;

    row.appendChild(label);
    row.appendChild(createSegments(visualType, fractionText));
    els.visualBars.appendChild(row);
  });

  els.feedbackCard.classList.remove('hidden');
}

function continueAfterFeedback() {
  state.awaitingContinue = false;
  state.questionIndex += 1;

  if (state.questionIndex >= currentSkill().questions.length) {
    showSummary();
  } else {
    renderQuestion();
  }
}

function showSummary() {
  const skill = currentSkill();
  state.lastRoundSkillId = state.currentSkillId;

  els.practicePanel.classList.add('hidden');
  els.summaryPanel.classList.remove('hidden');
  els.roundProgress.style.width = '100%';

  const score = `${state.correctThisRound} out of ${skill.questions.length}`;
  const mastery = masteryLabel(state.mastery[state.currentSkillId]);
  const nextId = recommendedSkill();

  els.summaryHeading.textContent = `You finished ${skill.title.toLowerCase()}`;
  els.summaryCopy.textContent = state.wrongThisRound === 0
    ? 'You moved through this round smoothly and kept your comparisons accurate.'
    : 'You worked through the round, used feedback when needed and kept moving forward.';
  els.summarySkillName.textContent = skill.title;
  els.summarySkillResult.textContent = `You answered ${score} correctly in this round.`;
  els.summaryMastery.textContent = mastery;
  els.summaryMasteryCopy.textContent = mastery === 'Confident'
    ? 'This skill is looking strong now. You can revisit it later for fluency.'
    : mastery === 'Developing'
      ? 'You are getting more consistent on this skill. Another short round could help lock it in.'
      : 'This skill is warming up. A little more practice will help the pattern feel easier.';
  els.nextSkillName.textContent = skills[nextId].title;
  els.nextSkillReason.textContent = skills[nextId].reason;
}

function backToMap() {
  els.summaryPanel.classList.add('hidden');
  els.dashboardPanel.classList.remove('hidden');
  renderDashboard();
}

function startRecommendedNext() {
  startSkill(recommendedSkill());
}

function restartAll() {
  state.mastery.sameDenominator = 0.18;
  state.mastery.sameNumerator = 0.12;
  state.mastery.benchmarkHalf = 0.08;
  state.mastery.unlikeFractions = 0.04;
  state.currentSkillId = null;
  state.questionIndex = 0;
  state.correctThisRound = 0;
  state.wrongThisRound = 0;
  state.awaitingContinue = false;
  els.practicePanel.classList.add('hidden');
  els.summaryPanel.classList.add('hidden');
  els.dashboardPanel.classList.remove('hidden');
  renderDashboard();
}

els.leftChoice.addEventListener('click', () => handleChoice('left'));
els.rightChoice.addEventListener('click', () => handleChoice('right'));
els.continueBtn.addEventListener('click', continueAfterFeedback);
els.backToMapBtn.addEventListener('click', backToMap);
els.startNextSkillBtn.addEventListener('click', startRecommendedNext);
els.restartAllBtn.addEventListener('click', restartAll);

renderDashboard();
