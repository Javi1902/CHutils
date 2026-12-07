const textArea = document.querySelector("#text-input");
const wordsDisplay = document.querySelector("#words");
const charDisplay = document.querySelector("#characters");
const noSpaceCharDisplay = document.querySelector("#characters-no-spaces");
const deleteBtn = document.querySelector("#delete-all");
const readingTimeDisplay = document.querySelector("#reading-time");
const wordsPerMin = 200;

function updateCounters() {
  const texto = textArea.value.trim();
  const characters = textArea.value.length;
  const noSpaceChar = textArea.value.replace(/\s/g, "").length;

  if (texto === "") {
    wordsDisplay.textContent = 0;
    charDisplay.textContent = 0;
    noSpaceCharDisplay.textContent = 0;
    readingTimeDisplay.textContent = "0 min";
    return;
  }

  const palabras = texto.split(/\s+/);
  const readingMins = palabras.length / wordsPerMin;

  if (readingMins < 1) {
    readingTimeDisplay.textContent = "Menos de 1";
  } else {
    const roundedMins = Math.ceil(readingMins);
    readingTimeDisplay.textContent = `${roundedMins}`;
  }

  wordsDisplay.textContent = palabras.length;
  charDisplay.textContent = characters;
  noSpaceCharDisplay.textContent = noSpaceChar;
}

textArea.addEventListener("input", updateCounters);

function deleteAll() {
  textArea.value = "";
  updateCounters();
}
deleteBtn.addEventListener("click", deleteAll);
