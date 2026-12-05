textArea.addEventListener("input", () => {
  const texto = textArea.value.trim();
  if (texto === "") {
    wordsDisplay.textContent = 0;
    return;
  }
  const palabras = texto.split(/\s+/);
  wordsDisplay.textContent = palabras.length;
});
