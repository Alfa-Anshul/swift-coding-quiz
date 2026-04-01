const questions = [
  {
    q: "What will this Swift code print?\n\nvar x = 5\nx += 3\nprint(x)",
    options: ["5", "3", "8", "53"],
    answer: 2,
    explanation: "x starts at 5, += 3 adds 3, so x becomes 8."
  },
  {
    q: "Which keyword declares a constant in Swift?",
    options: ["var", "let", "const", "final"],
    answer: 1,
    explanation: "`let` declares an immutable constant. `var` is for variables."
  },
  {
    q: "What is the output of this Swift snippet?\n\nlet fruits = [\"apple\", \"mango\", \"kiwi\"]\nprint(fruits[1])",
    options: ["apple", "mango", "kiwi", "Index out of range"],
    answer: 1,
    explanation: "Arrays in Swift are zero-indexed, so index 1 is \"mango\"."
  }
];

let current = 0, score = 0, results = [];

function loadQuestion() {
  const q = questions[current];
  document.getElementById('q-counter').textContent = `Question ${current + 1} of ${questions.length}`;
  document.getElementById('progress').style.width = `${(current / questions.length) * 100}%`;
  document.getElementById('question-text').textContent = q.q;
  const optDiv = document.getElementById('options');
  optDiv.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    optDiv.appendChild(btn);
  });
  document.getElementById('next-btn').style.display = 'none';
}

function selectAnswer(idx) {
  const q = questions[current];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);
  btns[q.answer].classList.add('correct');
  const passed = idx === q.answer;
  if (!passed) btns[idx].classList.add('wrong');
  else score++;
  results.push({ q: q.q.split('\n')[0], chosen: q.options[idx], correct: q.options[q.answer], passed });
  document.getElementById('next-btn').style.display = 'block';
}

document.getElementById('next-btn').onclick = () => {
  current++;
  if (current < questions.length) loadQuestion();
  else showResult();
};

function showResult() {
  document.getElementById('quiz-screen').style.display = 'none';
  const rs = document.getElementById('result-screen');
  rs.style.display = 'block';
  const pct = Math.round((score / questions.length) * 100);
  document.getElementById('score-val').textContent = `${score}/${questions.length}`;
  const trophy = score === questions.length ? '🏆' : score >= 2 ? '🎯' : '📖';
  const title = score === questions.length ? 'Perfect Score!' : score >= 2 ? 'Well Done!' : 'Keep Practicing';
  const msg = score === questions.length
    ? 'You nailed every Swift question!'
    : score >= 2 ? 'Solid Swift knowledge!'
    : 'Review the Swift basics and try again.';
  document.getElementById('trophy').textContent = trophy;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-msg').textContent = msg;
  const rev = document.getElementById('review');
  rev.innerHTML = results.map(r => `
    <div class="review-item ${r.passed ? 'pass' : 'fail'}">
      <div class="r-q">${r.q}</div>
      <div class="r-ans">${r.passed ? '✓' : '✗'} ${r.passed ? 'Correct: ' + r.correct : 'You chose: ' + r.chosen + ' — Correct: ' + r.correct}</div>
    </div>`).join('');
}

function restartQuiz() {
  current = 0; score = 0; results = [];
  document.getElementById('result-screen').style.display = 'none';
  document.getElementById('quiz-screen').style.display = 'block';
  loadQuestion();
}

loadQuestion();
