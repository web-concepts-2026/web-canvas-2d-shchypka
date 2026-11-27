const canvas = document.getElementById('canvas');
const colorInput = document.getElementById('color');
const sizeInput = document.getElementById('size');
const ctx = canvas.getContext('2d');

let mode = 'draw';
let lastClicked = null;
const history = [];
ctx.lineWidth = 5;
ctx.lineCap = 'round';

function saveState() {
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
}
saveState();
function drawLine(from, to) {
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
}
function drawStamp(x, y) {
    const r = Number(sizeInput.value);
    ctx.fillStyle = colorInput.value;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
}
function drawCanvas() {
    mode = 'draw';
}
function eraseCanvas() {
    mode = 'erase';
}
function undoCanvas() {
    if (history.length > 1) {
        history.pop();
        ctx.putImageData(history[history.length - 1], 0, 0);
    }
}
function cleanCanvas() {
    saveState();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    mode = 'draw';
}
function stampMode() {
    mode = 'stamp';
}
canvas.addEventListener('mousedown', event => {
    const pos = { x: event.offsetX, y: event.offsetY };

    if (mode === 'stamp') {
        saveState();
        drawStamp(pos.x, pos.y);
        return;
    }

    saveState();
    lastClicked = pos;
    ctx.lineWidth = sizeInput.value;
    ctx.strokeStyle = mode === 'erase' ? '#ffffff' : colorInput.value;
});
canvas.addEventListener('mousemove', event => {
    if (!lastClicked) {
        return;
    }

    const curClicked = { x: event.offsetX, y: event.offsetY };
    ctx.lineWidth = sizeInput.value;
    ctx.strokeStyle = mode === 'erase' ? '#ffffff' : colorInput.value;
    drawLine(lastClicked, curClicked);
    lastClicked = curClicked;
});
canvas.addEventListener('mouseup', () => {
    lastClicked = null;
});
canvas.addEventListener('mouseleave', () => {
    lastClicked = null;
});