const quizForm = document.querySelector("#quiz-form");
const quizResult = document.querySelector("#quiz-result");
const answerKey = {
  q1: "c",
  q2: "b",
  q3: "c",
  q4: "d",
  q5: "b",
};

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(quizForm);
  const unanswered = Object.keys(answerKey).filter((question) => !answers.has(question));

  if (unanswered.length > 0) {
    quizResult.textContent = `Ještě vyberte odpověď u ${unanswered.length} ${unanswered.length === 1 ? "otázky" : "otázek"}.`;
    quizResult.classList.add("error");
    quizForm.querySelector(`input[name="${unanswered[0]}"]`).focus();
    return;
  }

  const score = Object.entries(answerKey).reduce(
    (total, [question, answer]) => total + Number(answers.get(question) === answer),
    0,
  );
  const message = score === 5
    ? "Skvělé! Máte všech 5 odpovědí správně."
    : `Máte ${score} z 5 správně. Projděte si odpovědi a zkuste to znovu.`;

  quizResult.textContent = message;
  quizResult.classList.remove("error");
});

quizForm.addEventListener("reset", () => {
  quizResult.textContent = "";
  quizResult.classList.remove("error");
});
