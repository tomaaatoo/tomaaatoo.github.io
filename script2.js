
const moreButton = document.getElementById("moreButton");
const message = document.getElementById("message");

moreButton.addEventListener("click", function() {
  message.classList.toggle("hidden");

  if (message.classList.contains("hidden")) {
    moreButton.textContent = "旅のメッセージを見る";
  } else {
    moreButton.textContent = "閉じる";
  }
});

