const button = document.querySelector("#greeting-button");
const output = document.querySelector("#greeting-output");
button.addEventListener("click", () => {
    const pesan = "Halo! Selamat datang di halaman pertama saya.";
    output.textContent = pesan;
    alert(pesan);
});