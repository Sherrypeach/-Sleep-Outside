const button = document.createElement("button");

button.textContent = "🌙 Dark Mode";
button.style.position = "fixed";
button.style.top = "10px";
button.style.right = "10px";
button.style.padding = "10px";
button.style.zIndex = "1000";

document.body.appendChild(button);

button.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});