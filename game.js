import { BOARD_COLUMNS as COLS, BOARD_ROWS as ROWS, SHAPES, makeBoard, selectOpeningClues } from './board.js?v=12';
import { paintPiece } from './art.js?v=10';

const SIZE = ROWS * COLS;
const TARGET = 8;
const SAVE_KEY = 'mist-crown-v4';
const LEGACY_SAVE_KEY = 'mist-crown-v3';

const NAMES = {
  crown: '圣诞老人头像',
  gem: '圣诞袜',
  die: '礼盒',
  key: '拐杖糖',
  anchor: '蝴蝶结铃铛',
  chest: '圣诞箱',
  bow: '圣诞树',
};

const $ = (id) => document.getElementById(id);
const boardNode = $('board');
const canvas = $('artwork');
const context = canvas.getContext('2d');
const cellNodes = [];
const modeButtons = [...document.querySelectorAll('[data-mode]')];
const sprites = new Map();
const coverageByFragment = new Map();

let board;
let revealed;
let marks;
let digs;
let crowns;
let mode = 'dig';
let focusCell = 0;
let lastHit = -1;
let win = false;

function numberedLabels(parent, count, text) {
  for (let index = 0; index < count; index++) {
    const label = document.createElement('span');
    label.textContent = text(index);
    parent.append(label);
  }
}

numberedLabels($('columns'), COLS, (index) => String.fromCharCode(65 + index));
numberedLabels($('rows'), ROWS, (index) => String(index + 1));
for (let index = 0; index < SIZE; index++) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'tile';
  tile.dataset.index = index;
  tile.addEventListener('click', () => act(index, mode));
  tile.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    act(index, 'mark');
  });
  tile.addEventListener('focus', () => setFocus(index));
  cellNodes.push(tile);
}
$('cells').append(...cellNodes);

const progress = $('progress');
for (let index = 0; index < TARGET; index++) {
  const segment = document.createElement('span');
  segment.className = 'progress-segment';
  progress.append(segment);
}

for (const [type, shape] of Object.entries(SHAPES)) {
  const card = document.createElement('div');
  card.className = 'pattern';
  const diagram = document.createElement('span');
  diagram.className = 'pattern-mask';
  diagram.style.setProperty('--shape-width', shape[0].length);
  diagram.style.setProperty('--shape-height', shape.length);
  diagram.setAttribute('aria-hidden', 'true');
  for (const char of shape.join('')) {
    const square = document.createElement('i');
    square.classList.toggle('filled', char === '#');
    diagram.append(square);
  }
  const sprite = spriteFor(type);
  const illustration = document.createElement('canvas');
  illustration.className = 'pattern-art';
  illustration.width = sprite.width;
  illustration.height = sprite.height;
  const painter = illustration.getContext('2d');
  const unit = sprite.width / shape[0].length;
  painter.beginPath();
  for (const [row, line] of shape.entries()) {
    for (let col = 0; col < line.length; col++) {
      if (line[col] === '#') painter.rect(col * unit, row * unit, unit, unit);
    }
  }
  painter.clip();
  painter.drawImage(sprite, 0, 0);
  diagram.append(illustration);

  const label = document.createElement('span');
  label.className = 'pattern-label';
  label.textContent = NAMES[type];
  const count = document.createElement('small');
  count.textContent = shape.join('').replaceAll('.', '').length + ' 格';
  if (['gem', 'key', 'anchor', 'bow'].includes(type)) count.textContent += ' · 横或竖';
  label.append(count);
  card.dataset.piece = type;
  card.append(diagram, label);
  $('patterns').append(card);
}

function itemAt(index) {
  return board.pieces[board.cells[index]]?.type;
}

function coordinate(index) {
  return String.fromCharCode(65 + index % COLS) + (Math.floor(index / COLS) + 1);
}

function isEligibleOpeningFragment(piece, cell) {
  const shape = SHAPES[piece.type];
  const width = shape[0].length;
  const height = shape.length;
  const x = cell % COLS - piece.col + 0.5 - piece.width / 2;
  const y = Math.floor(cell / COLS) - piece.row + 0.5 - piece.height / 2;
  // Map this rotated tile back to the sprite's unrotated tile.
  const [baseX, baseY] = [[x, y], [y, -x], [-x, -y], [-y, x]][piece.rotation / 90];
  const col = Math.floor(baseX + width / 2);
  const row = Math.floor(baseY + height / 2);
  const key = piece.type + ':' + (row * width + col);

  if (!coverageByFragment.has(key)) {
    const sprite = spriteFor(piece.type);
    const side = sprite.width / width;
    const { data } = sprite.getContext('2d').getImageData(col * side, row * side, side, side);
    let visible = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] > 40) visible++;
    }
    coverageByFragment.set(key, visible / (side * side));
  }
  const coverage = coverageByFragment.get(key);
  return coverage >= 0.12 && coverage <= 0.55;
}

function start(saved) {
  if (saved) {
    board = makeBoard(saved.seed, { verticalStockings: saved.verticalStockings ?? true });
    revealed = new Set(saved.revealed);
  } else {
    let clues;
    do {
      board = makeBoard(crypto.getRandomValues(new Uint32Array(1))[0]);
      clues = selectOpeningClues(board, isEligibleOpeningFragment);
    } while (!clues);
    revealed = new Set(clues);
  }
  marks = new Set(saved?.marks ?? []);
  digs = saved?.digs ?? 0;
  crowns = [...revealed].filter((index) => itemAt(index) === 'crown').length;
  win = crowns === TARGET;
  lastHit = -1;
  $('empty-count').textContent = board.cells.filter((cell) => cell === -1).length;
  setFocus(cellNodes.findIndex((_, index) => !revealed.has(index)));
  setMode('dig');
  $('map-id').textContent = '地块 ' + Number(board.seed).toString(36).toUpperCase().padStart(7, '0');
  render();
  if (win) announce('八个圣诞老人头像已经找齐。');
  else if (!saved) announce('中央已免费揭开 3 格。选一格迷雾开始挖掘。');
  else announce('选一格迷雾继续探索。');
  save();
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE_KEY) ?? localStorage.getItem(LEGACY_SAVE_KEY));
    const indices = (list) => Array.isArray(list) && list.every((i) => Number.isInteger(i) && i >= 0 && i < SIZE);
    if (data && Number.isInteger(data.seed) && data.seed >= 0 && data.seed <= 0xffffffff &&
      indices(data.revealed) && indices(data.marks) && Number.isInteger(data.digs) &&
      data.digs >= 0 && data.digs <= SIZE) return data;
  } catch {
    // Storage can be disabled in private or embedded browsers.
  }
  return null;
}

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      seed: board.seed, revealed: [...revealed], marks: [...marks], digs,
      verticalStockings: board.verticalStockings,
    }));
  } catch {
    // The current game works without storage.
  }
}

function announce(message) {
  $('activity').textContent = message;
}

function setMode(value) {
  mode = value;
  for (const button of modeButtons) {
    const active = button.dataset.mode === mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  }
  boardNode.dataset.mode = mode;
}

function setFocus(index) {
  if (index < 0 || index >= SIZE) return;
  cellNodes[focusCell].tabIndex = -1;
  focusCell = index;
  cellNodes[focusCell].tabIndex = 0;
}

function act(index, tool) {
  if (win || revealed.has(index)) return;
  if (tool === 'mark') {
    if (marks.delete(index)) announce(coordinate(index) + ' 的标记已移除。');
    else {
      marks.add(index);
      announce(coordinate(index) + ' 已标记。');
    }
  } else {
    if (marks.has(index)) {
      announce('请先取消 ' + coordinate(index) + ' 的标记，再挖掘。');
      return;
    }
    revealed.add(index);
    lastHit = index;
    digs++;
    const type = itemAt(index);
    if (type === 'crown') crowns++;
    win = crowns === TARGET;
    if (win) announce('找齐八个圣诞老人头像！本局共挖掘 ' + digs + ' 次。');
    else if (type === 'crown') announce(coordinate(index) + ' 找到圣诞老人头像，还差 ' + (TARGET - crowns) + ' 个。');
    else if (type) announce(coordinate(index) + ' 露出了' + NAMES[type] + '的一部分。');
    else announce(coordinate(index) + ' 是空地。');
  }
  render();
  save();
}

function render() {
  $('crowns').textContent = crowns;
  $('digs').textContent = digs;
  $('map-state').textContent = win ? '头像已找齐' : '头像 ' + crowns + ' / ' + TARGET;
  $('map-state').classList.toggle('is-complete', win);
  progress.setAttribute('aria-valuenow', crowns);
  for (const [index, segment] of [...progress.children].entries()) {
    segment.classList.toggle('filled', index < crowns);
  }
  for (const button of modeButtons) button.disabled = win;

  for (const [index, tile] of cellNodes.entries()) {
    const open = revealed.has(index);
    const marked = marks.has(index);
    const type = open ? itemAt(index) : null;
    tile.classList.toggle('is-open', open);
    tile.classList.toggle('is-marked', !open && marked);
    tile.classList.toggle('is-crown', type === 'crown');
    tile.classList.toggle('is-empty', open && !type);
    tile.classList.toggle('last-hit', index === lastHit);
    tile.setAttribute('aria-disabled', open || win ? 'true' : 'false');
    tile.setAttribute('aria-label', coordinate(index) + '，' +
      (open ? (type ? NAMES[type] : '空地') : (marked ? '已标记的迷雾' : '迷雾')));
    tile.textContent = !open && marked ? '⚑' : '';
  }
  draw();
}

function spriteFor(type) {
  if (sprites.has(type)) return sprites.get(type);
  const sprite = document.createElement('canvas');
  const shape = SHAPES[type];
  sprite.width = shape[0].length * 144;
  sprite.height = shape.length * 144;
  const painter = sprite.getContext('2d');
  painter.scale(sprite.width / 100, sprite.height / 100);
  paintPiece(painter, type);
  sprites.set(type, sprite);
  return sprite;
}

function draw() {
  const width = boardNode.clientWidth;
  const height = boardNode.clientHeight;
  if (!width || !height) return;
  const ratio = Math.min(devicePixelRatio || 1, 3);
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  context.clearRect(0, 0, width, height);
  const cellW = width / COLS;
  const cellH = height / ROWS;
  for (const piece of board.pieces) {
    const visible = piece.cells.filter((index) => revealed.has(index));
    if (!visible.length) continue;
    context.save();
    context.beginPath();
    for (const index of visible) {
      context.rect((index % COLS) * cellW, Math.floor(index / COLS) * cellH, cellW, cellH);
    }
    context.clip();
    context.translate((piece.col + piece.width / 2) * cellW, (piece.row + piece.height / 2) * cellH);
    context.scale(cellW, cellH);
    context.rotate(piece.rotation * Math.PI / 180);
    const shape = SHAPES[piece.type];
    const spriteW = shape[0].length;
    const spriteH = shape.length;
    context.drawImage(spriteFor(piece.type), -spriteW / 2, -spriteH / 2, spriteW, spriteH);
    context.restore();
  }
}

$('cells').addEventListener('keydown', (event) => {
  const index = Number(event.target.dataset.index);
  if (!Number.isInteger(index)) return;
  const row = Math.floor(index / COLS);
  const col = index % COLS;
  const offsets = { ArrowUp: row > 0 ? -COLS : 0, ArrowDown: row < ROWS - 1 ? COLS : 0,
    ArrowLeft: col > 0 ? -1 : 0, ArrowRight: col < COLS - 1 ? 1 : 0 };
  if (!Object.hasOwn(offsets, event.key)) return;
  event.preventDefault();
  cellNodes[index + offsets[event.key]].focus();
});
for (const tile of cellNodes) tile.tabIndex = -1;
for (const button of modeButtons) {
  button.addEventListener('click', () => {
    setMode(button.dataset.mode);
    announce(mode === 'mark' ? '点选迷雾可标记或取消标记。' : '点选迷雾可挖掘。');
  });
}
const rulesTrigger = $('rules');
const rulesDialog = $('how-to');
const closeRules = () => rulesDialog.close();
rulesTrigger.addEventListener('click', () => {
  rulesDialog.showModal();
  $('rules-body').scrollTop = 0;
});
$('rules-top-close').addEventListener('click', closeRules);
$('rules-return').addEventListener('click', closeRules);
rulesDialog.addEventListener('close', () => rulesTrigger.focus({ preventScroll: true }));
$('new-map').addEventListener('click', () => start(null));
start(load());
new ResizeObserver(draw).observe(boardNode);
