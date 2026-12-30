const container = document.querySelector('#container');

const button = document.createElement('button');
button.textContent = 'New Grid';
button.classList.add("grid-btn");
container.before(button);

function createGrid(size) {
    container.innerHTML = '';
    const squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        square.style.opacity = 0;
        square.classList.add('square');

        square.addEventListener('mouseover', () => {
            if (!square.dataset.colored) {
                square.style.backgroundColor = randomColor();
                square.dataset.colored = 'true';
            }

            const currentOpacity = parseFloat(square.style.opacity);
            if (currentOpacity < 1) {
                square.style.opacity = currentOpacity + 0.1;
            }
        });

        container.appendChild(square);
    }
}

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

button.addEventListener('click', () => {
    const input = prompt("Squares per side (max 100):");
    if (input === null) return;

    const size = parseInt(input);
    if (isNaN(size) || size < 1 || size > 100) {
        alert("Please enter a valid number between 1 and 100.");
        return;
    }

    createGrid(size);
});

createGrid(16);