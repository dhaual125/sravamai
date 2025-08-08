const words = ["resonate", "inspire", "connect", "perform"];
let i = 0;

setInterval(() => {
  const el = document.getElementById("animated-word");
  el.style.opacity = 0;
  setTimeout(() => {
    el.textContent = words[i % words.length];
    el.style.opacity = 1;
    i++;
  }, 300);
}, 2500);
