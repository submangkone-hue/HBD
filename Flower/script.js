const bubbles = document.querySelectorAll('.bubble');

bubbles.forEach((b, i) => {
  b.style.left = Math.random() * 100 + "%";
  b.style.animationDuration = (3 + Math.random() * 3) + "s";
});