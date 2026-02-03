const container = document.querySelector(".container");
const gridButton = document.querySelector(".createGrid");
gridButton.textContent = "Generate Grid";
const resetButton = document.querySelector(".resetGrid");
resetButton.textContent = "Reset Grid";
gridButton.addEventListener("click", (event) =>
  promptMultiplayer(promptValidation()),
);
resetButton.addEventListener("click", (event) => resetGrid());

let gridValue = 0;
const rgbArray = [1, 2, 3];

function createGrid(value) {
  for (let i = 0; i < value; i++) {
    const gridElement = document.createElement("div");
    gridElement.classList.add("gridElement");
    gridElement.classList.add("cell");
    container.appendChild(gridElement);
    gridElement.addEventListener(
      "mouseenter",
      (event) => (gridElement.style.backgroundColor = rgbRandomizer()),
    );
  }
}

function promptValidation(value) {
  value = parseInt(
    prompt(
      "How many grid do you want? Example: type 16 for 16x16 grid. 100 is a maximum value.",
      0,
    ),
    10,
  );
  while (true) {
    if (value <= 0 || value > 100) {
      value = parseInt(
        prompt("Please enter the value between 1 and 100!", 0),
        10,
      );
    } else if (Number.isNaN(value)) {
      value = parseInt(
        prompt(
          "Words is not accepted! Please enter the value between 1 and 100!",
          0,
        ),
        10,
      );
    } else break;
  }
  return value;
}

function promptMultiplayer(value) {
  container.style.setProperty("--cells-per-row", value);
  gridValue = value * value;
  deleteGrid();
  createGrid(gridValue);
}

function resetGrid() {
  const element = document.querySelectorAll(".gridElement");
  element.forEach((element) => {
    element.style.removeProperty("background-color");
  });
}

function deleteGrid() {
  const element = document.querySelectorAll(".gridElement");
  element.forEach((element) => {
    element.remove();
  });
}

function rgbRandomizer() {
  for (let i = 0; i < 3; i++) {
    rgbArray[i] = Math.floor(Math.random() * 100 + 156);
  }
  let r = rgbArray[0];
  let g = rgbArray[1];
  let b = rgbArray[2];
  return "rgb(" + r + ", " + g + ", " + b + ")";
}
