function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "&#10084;";
  document.body.appendChild(heart);

  const left = Math.random() * window.innerWidth;
  const size = Math.random() * 20 + 10;
  const duration = Math.random() * 3 + 3;

  heart.style.left = left + "px";
  heart.style.fontSize = size + "px";
  heart.style.animationDuration = duration + "s";

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

setInterval(createHeart, 300);
