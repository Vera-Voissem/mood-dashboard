function setMood(mood) {
    const message = document.getElementById("message");
    const body = document.body;
  
    if (mood === "happy") {
      message.textContent = "Yay! Keep smiling today 😄";
      body.style.backgroundColor = "#fff8b3";
    } else if (mood === "calm") {
      message.textContent = "Peaceful and centered 🌿";
      body.style.backgroundColor = "#b3e6cc";
    } else if (mood === "tired") {
      message.textContent = "Rest and recharge 💤";
      body.style.backgroundColor = "#d9d9d9";
    } else if (mood === "sad") {
      message.textContent = "It’s okay to feel this way 💙";
      body.style.backgroundColor = "#b3c6ff";
    }
  }