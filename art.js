const outline = '#34251d';
const gold = ['#ffffbe', '#f8cd6c', '#b9732d', '#63341f'];
const steel = ['#f3ede0', '#b4b1a9', '#777978', '#464b4e'];
const wood = ['#d4975e', '#a0603c', '#69432e', '#452b23'];

function gradient(ctx, colors, x1, y1, x2, y2) {
  const fill = ctx.createLinearGradient(x1, y1, x2, y2);
  colors.forEach((color, index) => fill.addColorStop(index / (colors.length - 1), color));
  return fill;
}

function finish(ctx, fill, edge = outline, width = 1.2) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (edge) {
    ctx.strokeStyle = edge;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function polygon(ctx, points, fill, edge, width) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  points.slice(1).forEach(point => ctx.lineTo(...point));
  ctx.closePath();
  finish(ctx, fill, edge, width);
}

function ellipse(ctx, x, y, rx, ry, fill, edge, width) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  finish(ctx, fill, edge, width);
}

function stroke(ctx, points, color, width) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  points.slice(1).forEach(point => ctx.lineTo(...point));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function crown(ctx) {
  const band = gradient(ctx, gold, 18, 24, 77, 89);
  polygon(ctx, [[14, 42], [32, 57], [49, 23], [66, 56], [86, 42], [79, 78], [71, 84], [29, 84], [21, 78]], band, outline, 2);
  polygon(ctx, [[24, 53], [37, 62], [49, 40], [62, 62], [76, 52], [71, 71], [29, 71]], '#893d27', '#603126', 1.5);
  polygon(ctx, [[49, 30], [56, 58], [49, 68], [43, 58]], '#f9c658', '#7d492b', 1);
  polygon(ctx, [[18, 69], [82, 69], [79, 81], [74, 88], [26, 88], [21, 81]], gradient(ctx, gold, 40, 70, 40, 90), outline, 1.8);
  stroke(ctx, [[24, 75], [75, 75]], '#fff3a7', 1.5);
  stroke(ctx, [[29, 84], [71, 84]], '#9b5827', 1.3);
  polygon(ctx, [[49, 59], [56, 68], [49, 79], [42, 68]], '#ad4833', '#6c3821', 1.1);
  polygon(ctx, [[49, 59], [49, 69], [42, 68]], '#f98c56', null);
  ellipse(ctx, 49, 22, 5.5, 5.5, gradient(ctx, gold, 45, 17, 53, 28), outline, 1.3);
  ellipse(ctx, 14, 42, 4.5, 4.5, '#edb85a', outline, 1.3);
  ellipse(ctx, 86, 42, 4.5, 4.5, '#edb85a', outline, 1.3);
  ellipse(ctx, 31, 79, 2, 2, '#fff09a', null);
  ellipse(ctx, 67, 79, 2, 2, '#fff09a', null);
}

function gem(ctx) {
  const metal = gradient(ctx, gold, 28, 18, 52, 80);
  polygon(ctx, [[12, 50], [31, 18], [57, 33], [69, 42], [80, 40], [88, 50], [80, 60], [69, 58], [57, 67], [31, 82]], metal, outline, 1.5);
  polygon(ctx, [[19, 50], [32, 30], [53, 43], [61, 50], [53, 58], [32, 70]], '#8e532a', '#6a442b');
  polygon(ctx, [[21, 50], [32, 34], [44, 50], [32, 66]], '#e3a84f', null);
  polygon(ctx, [[40, 50], [48, 35], [58, 50], [48, 65]], '#2b6064', '#352e26', 1.3);
  polygon(ctx, [[40, 50], [48, 35], [51, 49], [48, 54]], '#80c6b2', null);
  polygon(ctx, [[48, 54], [51, 49], [58, 50], [48, 65]], '#39877e', null);
  stroke(ctx, [[65, 43], [65, 57]], '#f5d487', 2.2);
  stroke(ctx, [[73, 44], [73, 57]], '#c07e39', 1.8);
  stroke(ctx, [[15, 49], [32, 20], [56, 35]], '#f9db8e', 1.2);
}

function key(ctx) {
  const metal = gradient(ctx, steel, 42, 63, 47, 82);
  polygon(ctx, [[8, 80], [10, 69], [15, 68], [16, 73], [23, 71], [22, 63], [27, 62], [29, 69], [76, 51], [78, 61], [12, 87], [8, 86]], metal, outline, 1.5);
  stroke(ctx, [[12, 80], [75, 55]], '#ede7d4', 1.5);
  stroke(ctx, [[46, 65], [47, 72]], '#626162', 2.2);
  stroke(ctx, [[50, 64], [51, 71]], '#d7c9b6', 1.2);
  stroke(ctx, [[63, 59], [65, 66]], '#626162', 2.2);
  stroke(ctx, [[66, 58], [68, 65]], '#d7c9b6', 1.2);
  ctx.save();
  ctx.translate(1.8, 0);
  ctx.beginPath();
  ctx.moveTo(75, 60);
  ctx.bezierCurveTo(65, 51, 68, 38, 73, 34);
  ctx.bezierCurveTo(68, 21, 75, 13, 81, 22);
  ctx.bezierCurveTo(87, 12, 96, 21, 91, 34);
  ctx.bezierCurveTo(98, 42, 91, 62, 82, 62);
  ctx.closePath();
  const ring = gradient(ctx, steel, 70, 21, 93, 60);
  ctx.strokeStyle = outline;
  ctx.lineWidth = 6.5;
  ctx.stroke();
  ctx.strokeStyle = ring;
  ctx.lineWidth = 4.3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(73, 34);
  ctx.quadraticCurveTo(82, 31, 87, 38);
  ctx.moveTo(91, 34);
  ctx.quadraticCurveTo(87, 43, 78, 49);
  ctx.moveTo(81, 22);
  ctx.quadraticCurveTo(79, 29, 84, 37);
  ctx.strokeStyle = '#d1c7b3';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

function anchor(ctx) {
  const metal = gradient(ctx, steel, 33, 22, 70, 70);
  ctx.beginPath();
  ctx.moveTo(8, 43);
  ctx.lineTo(13, 28);
  ctx.lineTo(17, 35);
  ctx.bezierCurveTo(23, 24, 32, 19, 45, 18);
  ctx.lineTo(50, 10);
  ctx.lineTo(55, 18);
  ctx.bezierCurveTo(68, 19, 77, 24, 83, 35);
  ctx.lineTo(87, 28);
  ctx.lineTo(92, 43);
  ctx.lineTo(80, 47);
  ctx.lineTo(80, 41);
  ctx.bezierCurveTo(71, 34, 62, 30, 54, 30);
  ctx.lineTo(54, 76);
  ctx.lineTo(46, 76);
  ctx.lineTo(46, 30);
  ctx.bezierCurveTo(37, 30, 27, 34, 20, 41);
  ctx.lineTo(20, 47);
  ctx.closePath();
  finish(ctx, metal, outline, 1.5);
  stroke(ctx, [[14, 40], [24, 30], [36, 24], [45, 22], [50, 14], [54, 22], [65, 23], [76, 29], [86, 40]], '#ece7d6', 1.4);
  ellipse(ctx, 50, 79, 6, 10, '#685745', outline, 1.5);
  ellipse(ctx, 50, 79, 4.8, 8, '#d4b891', null);
  ellipse(ctx, 50, 79, 2.5, 4.5, '#3b3024', null);
  ctx.beginPath();
  ctx.moveTo(56, 67);
  ctx.bezierCurveTo(57, 58, 43, 52, 45, 43);
  ctx.bezierCurveTo(47, 38, 53, 46, 54, 45);
  ctx.strokeStyle = outline;
  ctx.lineWidth = 5.3;
  ctx.stroke();
  ctx.strokeStyle = '#c59054';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  stroke(ctx, [[54, 63], [51, 65]], '#e4ba78', 1.2);
  stroke(ctx, [[51, 58], [48, 60]], '#e4ba78', 1.2);
  stroke(ctx, [[48, 54], [45, 56]], '#e4ba78', 1.2);
  polygon(ctx, [[41, 67], [59, 67], [60, 72], [40, 72]], gradient(ctx, steel, 43, 66, 56, 76), outline, 1);
}

function die(ctx) {
  polygon(ctx, [[21, 19], [48, 9], [75, 17], [88, 39], [83, 71], [65, 88], [37, 90], [16, 72], [11, 40]], '#7e6650', outline, 2);
  polygon(ctx, [[21, 19], [48, 9], [75, 17], [78, 35], [51, 49], [20, 35]], gradient(ctx, ['#ead9b6', '#b6a383', '#8e7d62'], 30, 10, 65, 47), outline, 1.2);
  polygon(ctx, [[20, 35], [51, 49], [53, 77], [37, 90], [16, 72], [11, 40]], gradient(ctx, ['#b49c79', '#82735d', '#4c4941'], 16, 36, 53, 92), outline, 1.2);
  polygon(ctx, [[51, 49], [78, 35], [88, 39], [83, 71], [65, 88], [53, 77]], gradient(ctx, ['#b1aa8d', '#786d56', '#4c4339'], 55, 36, 81, 83), outline, 1.2);
  polygon(ctx, [[75, 17], [88, 39], [78, 35]], '#a48a69', outline, 1);
  polygon(ctx, [[53, 77], [65, 88], [37, 90]], '#655c4d', outline, 1);
  ellipse(ctx, 49, 27, 13, 8, '#766044', '#bda781');
  ellipse(ctx, 49, 26, 9, 5, '#bf8741', '#41382d');
  ellipse(ctx, 47, 24, 4.5, 2, '#f9d58e', null);
  ctx.save();
  ctx.translate(31, 60);
  ctx.rotate(-0.25);
  ellipse(ctx, 0, 0, 11, 15, '#5c5040', '#b5a084');
  ellipse(ctx, 0, 0, 7.1, 10.5, '#a5987b', '#3d382e');
  polygon(ctx, [[0, -7], [4.5, 0], [0, 7], [-4.5, 0]], '#5e5b4f', '#cfbdd5', 0.5);
  ctx.restore();
  ctx.save();
  ctx.translate(69, 61);
  ctx.rotate(0.27);
  ellipse(ctx, 0, 0, 10.5, 15, '#5c5040', '#b5a084');
  stroke(ctx, [[-4, 6], [2, -7], [5, 3]], '#d8c298', 2);
  stroke(ctx, [[-3, 2], [5, 2]], '#d8c298', 1.4);
  ctx.restore();
  stroke(ctx, [[22, 20], [48, 11], [74, 18]], '#f6e5be', 1.3);
}

function chest(ctx) {
  ctx.beginPath();
  ctx.moveTo(12, 20);
  ctx.quadraticCurveTo(14, 15, 25, 14);
  ctx.lineTo(75, 14);
  ctx.quadraticCurveTo(87, 15, 90, 22);
  ctx.lineTo(93, 49);
  ctx.lineTo(89, 84);
  ctx.quadraticCurveTo(87, 90, 80, 90);
  ctx.lineTo(20, 90);
  ctx.quadraticCurveTo(12, 90, 11, 84);
  ctx.lineTo(8, 49);
  ctx.closePath();
  finish(ctx, gradient(ctx, wood, 28, 13, 64, 86), outline, 1.7);
  ctx.save();
  ctx.clip();
  for (const y of [25, 37, 50, 64, 78]) {
    stroke(ctx, [[9, y], [39, y + 1], [63, y], [91, y + 0.7]], '#583626', 1.35);
    stroke(ctx, [[9, y + 1.3], [35, y + 2], [69, y + 1.2], [91, y + 2]], '#c68a55', 0.75);
  }
  for (const [x, y] of [[24, 20], [57, 32], [42, 43], [21, 57], [62, 72], [34, 85]]) {
    stroke(ctx, [[x - 5, y], [x, y - 0.5], [x + 5, y + 0.5], [x + 11, y]], '#7c4b35', 0.75);
  }
  for (const [x, tilt] of [[15, -2], [85, 2]]) {
    polygon(ctx, [[x - 3, 12], [x + 3, 12], [x + 4 + tilt, 50], [x + 3, 91], [x - 4, 91], [x - 3 + tilt, 50]], gradient(ctx, steel, x - 4, 13, x + 6, 89), outline, 1.1);
    for (const y of [20, 38, 63, 81]) {
      ellipse(ctx, x, y, 1.2, 1.8, '#e2c394', '#4c3b33', 0.6);
    }
  }
  polygon(ctx, [[8, 45], [92, 45], [93, 52], [8, 52]], gradient(ctx, ['#b5a38a', '#5c5146', '#493831'], 50, 44, 50, 55), outline, 0.9);
  ctx.restore();
  polygon(ctx, [[44, 52], [56, 52], [58, 65], [55, 71], [45, 71], [42, 65]], gradient(ctx, steel, 44, 53, 57, 71), outline, 1.2);
  ellipse(ctx, 50, 48, 5, 7, gradient(ctx, steel, 46, 44, 55, 54), outline, 1);
  ellipse(ctx, 50, 62, 1.45, 2.2, '#33251d', null);
  polygon(ctx, [[49.3, 63], [50.7, 63], [51.6, 67], [48.4, 67]], '#33251d', null);
}

function bow(ctx) {
  stroke(ctx, [[12, 13], [87, 83]], '#372719', 1.6);
  stroke(ctx, [[12, 13], [87, 83]], '#dfb77d', 0.65);

  const amber = gradient(ctx, ['#e6b275', '#b37342', '#71452d', '#553525'], 24, 9, 92, 71);
  ctx.beginPath();
  ctx.moveTo(13, 20);
  ctx.bezierCurveTo(7, 21, 6, 12, 11, 10);
  ctx.bezierCurveTo(15, 9, 19, 15, 15, 17);
  ctx.bezierCurveTo(25, 27, 46, 19, 62, 29);
  ctx.bezierCurveTo(78, 38, 79, 55, 84, 70);
  ctx.bezierCurveTo(86, 77, 92, 83, 91, 89);
  ctx.bezierCurveTo(89, 97, 82, 92, 82, 86);
  ctx.bezierCurveTo(82, 84, 84, 81, 86, 83);
  ctx.bezierCurveTo(80, 75, 78, 67, 76, 61);
  ctx.bezierCurveTo(71, 50, 70, 43, 58, 39);
  ctx.bezierCurveTo(42, 32, 21, 34, 13, 20);
  ctx.closePath();
  finish(ctx, amber, outline, 1.3);
  ctx.beginPath();
  ctx.moveTo(11, 14);
  ctx.bezierCurveTo(17, 31, 46, 25, 61, 34);
  ctx.bezierCurveTo(79, 43, 77, 73, 89, 88);
  ctx.strokeStyle = '#ecc08a';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.save();
  ctx.translate(68, 33.5);
  ctx.rotate(0.77);
  for (const [x, length] of [[-6, 5], [-2, 7], [2, 5], [6, 3]]) {
    stroke(ctx, [[x, 21], [x, 29 + length]], '#5c3c25', 1.4);
    polygon(ctx, [[x - 1.5, 28 + length], [x - 2, 35 + length], [x, 32 + length], [x + 1.5, 35 + length], [x + 1.5, 29 + length]], '#c6a17a', '#52382b', 0.5);
  }
  polygon(ctx, [[-8, -24], [8, -24], [10, 20], [8, 27], [-8, 27], [-10, 20]], gradient(ctx, wood, -9, 0, 12, 3), outline, 1.3);
  ellipse(ctx, 0, -24, 8.4, 3.8, '#9d683c', outline, 1.1);
  stroke(ctx, [[-5, -18], [-6, 22]], '#d6a267', 1.2);
  polygon(ctx, [[-9, -7], [9, -7], [10, 1], [-10, 1]], gradient(ctx, steel, -7, -8, 7, 2), outline, 0.8);
  polygon(ctx, [[-9, 18], [9, 18], [9, 23], [-9, 23]], gradient(ctx, gold, -8, 18, 6, 22), outline, 0.8);
  ctx.restore();
}

const artists = { crown, gem, key, anchor, die, chest, bow };

export function paintPiece(ctx, type) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  artists[type]?.(ctx);
  ctx.restore();
}
