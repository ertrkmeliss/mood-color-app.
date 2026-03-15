const moods = {
  happy: {
    color: "#fef08a", // soft yellow
    message: "You radiate joy today. Share that light with someone around you."
  },
  calm: {
    color: "#e0f2fe", // light blue
    message: "Slow breaths, soft shoulders. You’re allowed to move at your own pace."
  },
  focused: {
    color: "#e9d5ff", // light purple
    message: "One small step at a time. Your consistency today is going to pay off."
  },
  tired: {
    color: "#e5e7eb", // soft gray
    message:
      "Rest is productive too. Give yourself permission to pause and recharge."
  }
};

function setMood(moodKey) {
  const mood = moods[moodKey];
  if (!mood) return;

  const messageEl = document.getElementById("mood-message");
  const buttons = document.querySelectorAll(".mood-button");

  // Update background color with smooth transition (handled by CSS on body)
  document.body.style.backgroundColor = mood.color;

  // Update message
  if (messageEl) {
    messageEl.textContent = mood.message;
  }

  // Update active button styling
  buttons.forEach((btn) => {
    if (btn.dataset.mood === moodKey) {
      btn.classList.add("mood-button--active");
    } else {
      btn.classList.remove("mood-button--active");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".mood-button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const moodKey = button.dataset.mood;
      setMood(moodKey);
    });
  });
});

