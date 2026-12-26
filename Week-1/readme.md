const button = document.querySelector("#greeting-button");
const output = document.querySelector("#greeting-output");

if (button && output) {
  button.addEventListener("click", () => {
    output.textContent = "Halo! Selamat datang di halaman pertama saya.";
  });
}