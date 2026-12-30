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
        square.classList.add('square');

        square.addEventListener('mouseover', () => {
            square.style.backgroundColor = 'black';
        });

        container.appendChild(square);
    }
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