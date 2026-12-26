const pickerView = document.querySelector("#picker-view");
const teamView = document.querySelector("#team-view");
const selectMode = document.querySelector("#selectMode");

selectMode.addEventListener("change", () => {
  const teamMode = selectMode.value === "team";

  pickerView.hidden = teamMode;
  teamView.hidden = !teamMode;
});
