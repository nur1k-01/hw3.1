let input = prompt("Введите количество квадратов (от 1 до 15):");

if (isNaN(input) || input.trim() === "") {
  alert("Данные не корректны. Введите цифры.");
} else {
  let count = Number(input);

  if (count === 0) {
    alert("Введите число больше 0");
  } else {

    if (count > 15) {
      count = 15;
    }

    const container = document.createElement("div");
    container.style.display = "flex";
    container.style.flexWrap = "wrap";
    container.style.gap = "10px";
    container.style.marginTop = "20px";

    document.body.appendChild(container);

    function getRandomColor() {
      return "#" + Math.floor(Math.random() * 16777215).toString(16);
    }

    for (let i = 0; i < count; i++) {
      const square = document.createElement("div");
      square.style.width = "200px";
      square.style.height = "200px";
      square.style.backgroundColor = getRandomColor();
      square.style.border = "5px solid black";

      container.appendChild(square);
    }
  }
}
