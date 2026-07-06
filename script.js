const questions = [
  {
    type: 'single',
    question: 'Which planet is known as the Red Planet?',
    choices: ['Earth', 'Mars', 'Venus', 'Jupiter'],
    answer: ['Mars'],
  },
  {
    type: 'multi',
    question: 'Select all prime numbers.',
    choices: ['4', '5', '6', '11'],
    answer: ['5', '11'],
  },
  {
    type: 'text',
    question: 'Fill in the blank: The largest ocean on Earth is the ______ Ocean.',
    answer: ['pacific', 'pacific ocean'],
  },
  {
    type: 'single',
    question: 'What is the capital city of France?',
    choices: ['Berlin', 'Paris', 'Madrid', 'Rome'],
    answer: ['Paris'],
  },
  {
    type: 'multi',
    question: 'Choose the colors that are part of the rainbow.',
    choices: ['Black', 'Blue', 'Green', 'Pink'],
    answer: ['Blue', 'Green'],
  },
];

const questionMeta = document.getElementById('questionMeta');
const questionText = document.getElementById('questionText');
const questionForm = document.getElementById('questionForm');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const resultPanel = document.getElementById('resultPanel');
const resultText = document.getElementById('resultText');
const playAgainBtn = document.getElementById('playAgainBtn');

let currentIndex = 0;
let score = 0;
let userAnswers = [];

function updateMeta() {
  questionMeta.innerHTML = `
    <span>Question ${currentIndex + 1} of ${questions.length}</span>
    <span>Type: ${questions[currentIndex].type === 'single' ? 'Single Choice' : questions[currentIndex].type === 'multi' ? 'Multi Select' : 'Fill in the Blank'}</span>
  `;
}

function renderQuestion() {
  const question = questions[currentIndex];
  updateMeta();
  questionText.textContent = question.question;
  questionForm.innerHTML = '';

  if (question.type === 'single' || question.type === 'multi') {
    question.choices.forEach((choice, index) => {
      const field = document.createElement('label');
      field.className = 'answer-option';
      const input = document.createElement('input');
      input.type = question.type === 'single' ? 'radio' : 'checkbox';
      input.name = 'answer';
      input.value = choice;
      input.id = `${question.type}-${index}`;
      const label = document.createElement('span');
      label.className = 'answer-label';
      label.textContent = choice;
      field.appendChild(input);
      field.appendChild(label);
      questionForm.appendChild(field);
    });
  } else if (question.type === 'text') {
    const input = document.createElement('input');
    input.type = 'text';
    input.name = 'answer';
    input.className = 'text-input';
    input.placeholder = 'Type your answer here...';
    questionForm.appendChild(input);
  }

  resultPanel.classList.add('hidden');
}

function normalizeAnswer(answer) {
  return answer.trim().toLowerCase();
}

function getSelectedAnswer() {
  const question = questions[currentIndex];
  if (question.type === 'text') {
    const input = questionForm.querySelector('input[name="answer"]');
    return input ? normalizeAnswer(input.value) : '';
  }

  const checkedInputs = Array.from(questionForm.querySelectorAll('input[name="answer"]:checked'));
  return checkedInputs.map(input => input.value);
}

function evaluateAnswer(answer) {
  const question = questions[currentIndex];

  if (question.type === 'text') {
    return question.answer.some(correct => normalizeAnswer(correct) === answer);
  }

  if (question.type === 'single') {
    return answer.length === 1 && question.answer.includes(answer[0]);
  }

  if (question.type === 'multi') {
    return (
      answer.length === question.answer.length &&
      question.answer.every(correct => answer.includes(correct))
    );
  }

  return false;
}

function showResult() {
  questionMeta.innerHTML = '';
  questionText.textContent = 'Quiz complete!';
  questionForm.innerHTML = '';
  nextBtn.disabled = true;
  resultText.textContent = `You scored ${score} out of ${questions.length}.`;
  resultPanel.classList.remove('hidden');
}

function goToNextQuestion() {
  const answer = getSelectedAnswer();
  userAnswers[currentIndex] = answer;

  if (evaluateAnswer(answer)) {
    score += 1;
  }

  currentIndex += 1;

  if (currentIndex >= questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function resetQuiz() {
  currentIndex = 0;
  score = 0;
  userAnswers = [];
  nextBtn.disabled = false;
  renderQuestion();
}

nextBtn.addEventListener('click', event => {
  event.preventDefault();
  goToNextQuestion();
});

restartBtn.addEventListener('click', event => {
  event.preventDefault();
  resetQuiz();
});

playAgainBtn.addEventListener('click', () => {
  resetQuiz();
});

renderQuestion();
