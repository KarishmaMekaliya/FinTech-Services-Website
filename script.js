// Quiz Functionality
document.getElementById("playBtn").addEventListener("click", function() {
  document.getElementById("quizContainer").style.display = "block";
  this.style.display = "none";
});

function checkAnswer(isSafe) {
  let result = document.getElementById("result");
  if (isSafe) {
    result.innerHTML = "✅ Correct! That was safe.";
    result.style.color = "green";
  } else {
    result.innerHTML = "❌ Wrong! That was unsafe.";
    result.style.color = "red";
  }
}

// Popup Form
let popupForm = document.getElementById("popupForm");
let openFormBtn = document.getElementById("openFormBtn");
let closeBtn = document.querySelector(".closeBtn");

openFormBtn.onclick = function() {
  popupForm.style.display = "flex";
}

closeBtn.onclick = function() {
  popupForm.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == popupForm) {
    popupForm.style.display = "none";
  }
}
