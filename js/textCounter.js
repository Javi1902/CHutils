const textArea = document.querySelector("#text-input");
const wordsDisplay = document.querySelector("#words");
const charDisplay = document.querySelector("#characters");

textArea.addEventListener("input", () => {
  const texto = textArea.value.trim();
  const characters = textArea.value.length;

  if (texto === "") {
    wordsDisplay.textContent = 0;
    charDisplay.textContent = 0;
    return;
  }

  const palabras = texto.split(/\s+/);

  wordsDisplay.textContent = palabras.length;
  charDisplay.textContent = characters;
});
