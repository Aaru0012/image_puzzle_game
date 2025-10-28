const puzzle = document.getElementById('puzzle');
const imgFile = document.getElementById('imgFile');
const shuffleBtn = document.getElementById('shuffleBtn');
const resetBtn = document.getElementById('resetBtn');
const checkBtn = document.getElementById('checkBtn');
const message = document.getElementById('message');

const COLS = 3, ROWS = 2;
let tiles = [];
let currentOrder = [];
let originalOrder = [];
let selectedIndex = null;
let imgSrc = 'puzzle.jpg';

window.addEventListener('load', init);
imgFile.addEventListener('change', handleImageUpload);
shuffleBtn.addEventListener('click', shuffle);
resetBtn.addEventListener('click', reset);
checkBtn.addEventListener('click', checkSolution);

function init() {
  loadImage(imgSrc);
}

function handleImageUpload(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => loadImage(reader.result);
    reader.readAsDataURL(file);
  }
}

function loadImage(src) {
  imgSrc = src;
  tiles = [];
  puzzle.innerHTML = '';
  currentOrder = [];
  originalOrder = [];

  // Use the actual rendered size of the puzzle to slice the image precisely
  const puzzleWidth = puzzle.clientWidth;
  const puzzleHeight = puzzle.clientHeight;
  const sliceWidth = puzzleWidth / COLS;
  const sliceHeight = puzzleHeight / ROWS;

  for (let i = 0; i < ROWS * COLS; i++) {
    const tile = document.createElement('div');
    tile.classList.add('tile');
    const x = i % COLS;
    const y = Math.floor(i / COLS);
    tile.style.backgroundImage = `url(${imgSrc})`;
    // Scale the image to the board size, then offset by exact pixel slices
    tile.style.backgroundSize = `${puzzleWidth}px ${puzzleHeight}px`;
    tile.style.backgroundPosition = `-${x * sliceWidth}px -${y * sliceHeight}px`;

    tile.dataset.index = i;
    tile.dataset.pos = i;
    tile.tabIndex = 0;

    tile.addEventListener('click', onTileClick);
    tile.addEventListener('keydown', onTileKeyDown);
    tile.addEventListener('dragstart', onDragStart);
    tile.addEventListener('dragover', e => e.preventDefault());
    tile.addEventListener('drop', onDrop);
    tile.draggable = true;

    puzzle.appendChild(tile);
    tiles.push(tile);
    currentOrder.push(i);
    originalOrder.push(i);
  }
}

function shuffle() {
  message.textContent = '';
  for (let i = currentOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentOrder[i], currentOrder[j]] = [currentOrder[j], currentOrder[i]];
  }
  render();
}

function reset() {
  message.textContent = '';
  currentOrder = [...originalOrder];
  render();
}

function checkSolution() {
  const solved = currentOrder.every((v, i) => v === i);
  message.textContent = solved ? '✅ Puzzle Solved!' : '❌ Not yet!';
}

function onTileClick(e) {
  const index = e.currentTarget.dataset.pos;
  if (selectedIndex === null) {
    selectedIndex = index;
    e.currentTarget.style.outline = '3px solid #89b4ff';
  } else if (selectedIndex === index) {
    e.currentTarget.style.outline = '';
    selectedIndex = null;
  } else {
    swapPositions(selectedIndex, index);
    tiles[selectedIndex].style.outline = '';
    selectedIndex = null;
  }
}

function onTileKeyDown(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onTileClick(e);
  }
}

function onDragStart(e) {
  e.dataTransfer.setData('text/plain', e.currentTarget.dataset.pos);
}

function onDrop(e) {
  const from = e.dataTransfer.getData('text/plain');
  const to = e.currentTarget.dataset.pos;
  swapPositions(from, to);
}

function swapPositions(a, b) {
  [currentOrder[a], currentOrder[b]] = [currentOrder[b], currentOrder[a]];
  render();
}

function render() {
  currentOrder.forEach((tileIndex, pos) => {
    const tile = tiles[tileIndex];
    tile.dataset.pos = pos;
    puzzle.appendChild(tile);
  });
}
