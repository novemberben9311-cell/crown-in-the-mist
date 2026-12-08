export const BOARD_ROWS = 12;
export const BOARD_COLUMNS = 10;

const SIZE = BOARD_ROWS * BOARD_COLUMNS;
const CROWN_COUNT = 8;
const GEM_COUNT = 8;
const COPPER_COUNT = 9;
const SILVER_COUNT = 9;
const CLUE_MARGIN = 2;
const CLUE_TYPES = ['key', 'anchor', 'die', 'chest', 'bow'];

export const SHAPES = {
  crown: ['#'],
  gem: ['#', '#'],
  key: ['##', '.#', '.#'],
  anchor: ['###', '.#.'],
  die: ['##', '##'],
  chest: ['###', '###'],
  bow: ['###', '.##', '..#'],
};

function rotateClockwise(tiles) {
  return Array.from(tiles[0], (_, col) => tiles.map(row => row[col]).reverse().join(''));
}

function listPlacements(type) {
  const placements = [];
  const turns = { crown: 1, die: 1, gem: 2 }[type] ?? 4;
  let tiles = SHAPES[type];

  for (let turn = 0; turn < turns; turn++) {
    const height = tiles.length;
    const width = tiles[0].length;

    for (let row = 0; row <= BOARD_ROWS - height; row++) {
      for (let col = 0; col <= BOARD_COLUMNS - width; col++) {
        const cells = [];
        tiles.forEach((line, offsetRow) => {
          for (let offsetCol = 0; offsetCol < width; offsetCol++) {
            if (line[offsetCol] === '#') {
              cells.push((row + offsetRow) * BOARD_COLUMNS + col + offsetCol);
            }
          }
        });
        placements.push({ type, cells, rotation: turn * 90, row, col, width, height });
      }
    }
    tiles = rotateClockwise(tiles);
  }

  return placements;
}

const placementsByType = Object.fromEntries(
  Object.keys(SHAPES).map(type => [type, listPlacements(type)]),
);

const multiCellTypes = [...CLUE_TYPES, 'gem'];
const footprintsByType = Object.fromEntries(
  multiCellTypes.map(type => {
    const byCell = Array.from({ length: SIZE }, () => []);
    const footprints = new Set();
    for (const { cells } of placementsByType[type]) {
      const key = cells.join(',');
      if (footprints.has(key)) continue;
      footprints.add(key);
      for (const cell of cells) byCell[cell].push(cells);
    }
    return [type, byCell];
  }),
);

function separatedClues(a, b) {
  if (a.piece === b.piece) return false;
  const rowDistance = Math.abs(Math.floor(a.cell / BOARD_COLUMNS) - Math.floor(b.cell / BOARD_COLUMNS));
  const colDistance = Math.abs(a.cell % BOARD_COLUMNS - b.cell % BOARD_COLUMNS);
  return rowDistance + colDistance >= 3;
}

function hasAmbiguousFootprint(clue, otherA, otherB) {
  let plausible = 0;
  for (const cells of clue.placements) {
    if (cells.includes(otherA.cell) || cells.includes(otherB.cell)) continue;
    if (++plausible === 2) return true;
  }
  return false;
}

function keepsSingleCellsHidden(board, clues) {
  const revealedPieces = new Set(clues.map(({ piece }) => piece));
  const occupied = new Set(clues.flatMap(({ piece }) => piece.cells));
  const remainingTypes = [...new Set(board.pieces
    .filter(piece => piece.type !== 'crown' && !revealedPieces.has(piece))
    .map(piece => piece.type))];

  // Even if all three silhouettes are recognized, every other cell should
  // still fit in at least one plausible placement of a remaining item.
  return board.cells.every((_, cell) => occupied.has(cell) || remainingTypes.some(type => (
    footprintsByType[type][cell].some(cells => cells.every(index => !occupied.has(index)))
  )));
}

function findClueTrio(board, candidates) {
  for (let i = 0; i < candidates.length - 2; i++) {
    const a = candidates[i];
    for (let j = i + 1; j < candidates.length - 1; j++) {
      const b = candidates[j];
      if (!separatedClues(a, b)) continue;
      for (let k = j + 1; k < candidates.length; k++) {
        const c = candidates[k];
        if (separatedClues(a, c) && separatedClues(b, c) &&
            hasAmbiguousFootprint(a, b, c) && hasAmbiguousFootprint(b, a, c) &&
            hasAmbiguousFootprint(c, a, b) &&
            keepsSingleCellsHidden(board, [a, b, c])) return [a.cell, b.cell, c.cell];
      }
    }
  }
  return null;
}

export function selectOpeningClues(board, isEligibleFragment) {
  const candidates = [];
  for (const piece of board.pieces) {
    if (!CLUE_TYPES.includes(piece.type)) continue;
    for (const cell of piece.cells) {
      const row = Math.floor(cell / BOARD_COLUMNS);
      const col = cell % BOARD_COLUMNS;
      if (row < CLUE_MARGIN || row >= BOARD_ROWS - CLUE_MARGIN ||
          col < CLUE_MARGIN || col >= BOARD_COLUMNS - CLUE_MARGIN) continue;
      const placements = footprintsByType[piece.type][cell];
      if (placements.length >= 2) candidates.push({ piece, cell, placements });
    }
  }

  shuffle(candidates, Math.random);
  const visibleFragments = candidates.filter(({ piece, cell }) => isEligibleFragment(piece, cell));
  return findClueTrio(board, visibleFragments);
}

const neighborsByCell = Array.from({ length: SIZE }, (_, cell) => {
  const row = Math.floor(cell / BOARD_COLUMNS);
  const col = cell % BOARD_COLUMNS;
  const neighbors = [];
  if (row > 0) neighbors.push(cell - BOARD_COLUMNS);
  if (row + 1 < BOARD_ROWS) neighbors.push(cell + BOARD_COLUMNS);
  if (col > 0) neighbors.push(cell - 1);
  if (col + 1 < BOARD_COLUMNS) neighbors.push(cell + 1);
  return neighbors;
});

function randomFromSeed(seed) {
  let state = 2166136261;

  for (const character of String(seed)) {
    state = Math.imul(state ^ character.codePointAt(0), 16777619);
  }

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function randomIndex(length, random) {
  return Math.floor(random() * length);
}

function shuffle(items, random) {
  for (let index = items.length - 1; index > 0; index--) {
    const other = randomIndex(index + 1, random);
    [items[index], items[other]] = [items[other], items[index]];
  }
  return items;
}

function randomInventory(random) {
  const bowCount = 3 + randomIndex(4, random);
  const copper = [
    ...Array(bowCount).fill('bow'),
    ...Array(COPPER_COUNT - bowCount).fill('chest'),
  ];

  const silverTypes = ['key', 'anchor', 'die'];
  const silver = [...silverTypes];
  while (silver.length < SILVER_COUNT) {
    silver.push(silverTypes[randomIndex(silverTypes.length, random)]);
  }

  return { copper, silver };
}

function addPiece(board, placement) {
  const index = board.pieces.length;
  board.pieces.push({ ...placement, cells: [...placement.cells] });
  for (const cell of placement.cells) {
    board.cells[cell] = index;
  }
}

function verticalStockingPairs(cells, random) {
  const open = new Set(cells);
  const pairs = [];
  // Each column is a chain. Taking the first two free neighbors maximizes the pairs.
  for (let cell = 0; cell + BOARD_COLUMNS < SIZE; cell++) {
    const below = cell + BOARD_COLUMNS;
    if (!open.has(cell) || !open.has(below)) continue;
    pairs.push([cell, below]);
    open.delete(cell);
    open.delete(below);
  }
  return pairs.length >= GEM_COUNT ? shuffle(pairs, random).slice(0, GEM_COUNT) : null;
}

function findStockingPairs(open, random) {
  const openSet = new Set(open);
  const rightMatches = new Map();
  const left = open.filter(cell => (
    (Math.floor(cell / BOARD_COLUMNS) + cell % BOARD_COLUMNS) % 2 === 0
  ));

  const neighbors = new Map(left.map(cell => [
    cell,
    shuffle(neighborsByCell[cell].filter(next => openSet.has(next)), random),
  ]));

  // A checkerboard split turns adjacent free cells into a bipartite matching.
  function findMatch(cell, seen) {
    for (const next of neighbors.get(cell)) {
      if (seen.has(next)) continue;
      seen.add(next);
      if (!rightMatches.has(next) || findMatch(rightMatches.get(next), seen)) {
        rightMatches.set(next, cell);
        return true;
      }
    }
    return false;
  }

  for (const cell of left) {
    findMatch(cell, new Set());
    if (rightMatches.size === GEM_COUNT) break;
  }

  return rightMatches.size === GEM_COUNT ? [...rightMatches] : null;
}

function tryBoard(seed, inventory, random, verticalStockings) {
  const board = { seed, verticalStockings, cells: Array(SIZE).fill(-1), pieces: [] };
  const types = [
    ...shuffle([...inventory.copper], random),
    ...shuffle([...inventory.silver], random),
  ];

  for (const type of types) {
    const options = placementsByType[type].filter(placement => (
      placement.cells.every(cell => board.cells[cell] === -1)
    ));
    if (options.length === 0) return null;
    addPiece(board, options[randomIndex(options.length, random)]);
  }

  const open = shuffle(board.cells.flatMap((value, cell) => value === -1 ? [cell] : []), random);
  const stockingPairs = verticalStockings
    ? verticalStockingPairs(open, random)
    : findStockingPairs(open, random);
  if (!stockingPairs) return null;

  for (const pair of stockingPairs) {
    const [first, second] = pair.sort((a, b) => a - b);
    const horizontal = second - first === 1;
    const facing = verticalStockings ? 0 : randomIndex(2, random) * 180;
    addPiece(board, {
      type: 'gem',
      cells: pair,
      rotation: facing + (horizontal ? 90 : 0),
      row: Math.floor(first / BOARD_COLUMNS),
      col: first % BOARD_COLUMNS,
      width: horizontal ? 2 : 1,
      height: horizontal ? 1 : 2,
    });
  }

  const crownCells = open.filter(cell => board.cells[cell] === -1).slice(0, CROWN_COUNT);
  for (const cell of crownCells) {
    addPiece(board, placementsByType.crown[cell]);
  }

  return board;
}

export function makeBoard(seed = Math.floor(Math.random() * 0x100000000).toString(36), { verticalStockings = false } = {}) {
  const random = randomFromSeed(seed);
  const inventory = randomInventory(random);

  for (let attempt = 0; attempt < 64; attempt++) {
    const board = tryBoard(seed, inventory, random, verticalStockings);
    if (board) return board;
  }

  // Bound retries so even an unlucky seed has a playable board.
  const reserveRandom = randomFromSeed('reserve-board');
  const reserveInventory = randomInventory(reserveRandom);
  for (let attempt = 0; attempt < 256; attempt++) {
    const board = tryBoard(seed, reserveInventory, reserveRandom, verticalStockings);
    if (board) return board;
  }
  throw new Error('Could not generate a complete treasure board.');
}
