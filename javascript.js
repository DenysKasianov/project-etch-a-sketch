const container = document.querySelector("div");
const gridButton = document.querySelector(".createGrid");
gridButton.textContent = "Generate Grid";
const resetButton = document.querySelector(".resetGrid");
resetButton.textContent = "Reset Grid";
gridButton.addEventListener("click", (event) =>
  promptMultiplayer(
    prompt(
      "How many grid do you want? Example: type 16 for 16x16 grid. 100 is a maximum value.",
      0,
    ),
  ),
);

let gridValue = 0;

function createGrid(value) {
  for (i = 0; i < value; i++) {
    const gridElement = document.createElement("div");
    gridElement.classList.add("gridElement");
    gridElement.classList.add("cell");
    // gridElement.style.border = "1px";
    // gridElement.style.borderColor = "black";
    // gridElement.style.borderStyle = "solid";
    // gridElement.style.width = "35.5px";
    // gridElement.style.height = "35.5px";
    container.appendChild(gridElement);
    gridElement.addEventListener(
      "mouseover",
      (event) => (gridElement.style.backgroundColor = "red"),
    );
  }
}

function promptMultiplayer(value) {
  container.style.setProperty("--cells-per-row", value);
  gridValue = value * value;
  createGrid(gridValue);
}
