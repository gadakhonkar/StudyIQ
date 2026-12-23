// StudyIQ interactions
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("courseSearch");
  const filter = document.getElementById("categoryFilter");
  const cards = [...document.querySelectorAll(".course-card")];
  const empty = document.getElementById("noCourses");

  function filterCourses() {
    if (!search || !filter) return;
    const term = search.value.toLowerCase().trim();
    const category = filter.value;
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.innerText.toLowerCase().includes(term);
      const matchesCategory = category === "all" || card.dataset.category === category;
      const show = matchesText && matchesCategory;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });
    if (empty) empty.classList.toggle("hidden", visible !== 0);
  }
  if (search) search.addEventListener("input", filterCourses);
  if (filter) filter.addEventListener("change", filterCourses);

  const quiz = document.getElementById("quizForm");
  if (quiz) {
    quiz.addEventListener("submit", event => {
      event.preventDefault();
      const answers = { q1: "a", q2: "b", q3: "c" };
      let score = 0;
      Object.entries(answers).forEach(([question, answer]) => {
        const chosen = quiz.querySelector(`input[name="${question}"]:checked`);
        if (chosen && chosen.value === answer) score++;
      });
      const result = document.getElementById("quizResult");
      result.textContent = `You scored ${score} out of 3. ${score === 3 ? "Excellent work!" : "Keep practising — you can do it!"}`;
      result.classList.add("show");
    });
  }
});