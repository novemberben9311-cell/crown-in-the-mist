const giftItemPainters = (() => {
  const ink = '#44262a';
  const berry = ['#e98273', '#ba4d53', '#8c3446', '#602738'];
  const brass = ['#fff3b4', '#e4bd69', '#ba803e', '#86552f'];
  const wool = ['#fff7df', '#eee3c7', '#c3a68f'];

  function gradient(ctx, stops, x1, y1, x2, y2) {
    const paint = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach((color, index) => paint.addColorStop(index / (stops.length - 1), color));
    return paint;
  }

  function finish(ctx, fill, edge = ink, weight = 1.45) {
    ctx.fillStyle = fill;
    ctx.fill();
    if (!edge) return;
    ctx.strokeStyle = edge;
    ctx.lineWidth = weight;
    ctx.stroke();
  }

  function polygon(ctx, points, fill, edge, weight) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    ctx.closePath();
    finish(ctx, fill, edge, weight);
  }

  function oval(ctx, x, y, rx, ry, fill, edge, weight) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
    finish(ctx, fill, edge, weight);
  }

  function line(ctx, points, color, weight) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.stroke();
  }

  function spark(ctx, x, y, radius, fill) {
    const inner = radius * 0.28;
    polygon(ctx, [[x, y - radius], [x + inner, y - inner], [x + radius, y],
      [x + inner, y + inner], [x, y + radius], [x - inner, y + inner],
      [x - radius, y], [x - inner, y - inner]], fill, null);
  }

  function santa(ctx) {
    ctx.beginPath();
    ctx.moveTo(18, 51);
    ctx.bezierCurveTo(10, 59, 13, 71, 20, 75);
    ctx.bezierCurveTo(18, 82, 27, 88, 34, 86);
    ctx.bezierCurveTo(36, 94, 43, 95, 49, 92);
    ctx.bezierCurveTo(58, 98, 65, 94, 67, 88);
    ctx.bezierCurveTo(77, 91, 83, 84, 81, 77);
    ctx.bezierCurveTo(88, 73, 88, 61, 80, 55);
    ctx.quadraticCurveTo(73, 35, 59, 39);
    ctx.lineTo(31, 40);
    ctx.closePath();
    finish(ctx, gradient(ctx, wool, 29, 54, 72, 96), ink, 2);

    const skin = gradient(ctx, ['#ffdbb1', '#e7a585', '#ba6d69'], 39, 37, 72, 72);
    oval(ctx, 22, 55, 8, 8.5, skin, '#8d5351', 1.2);
    oval(ctx, 76, 56, 7, 8, skin, '#8d5351', 1.2);
    ctx.beginPath();
    ctx.moveTo(26, 43);
    ctx.bezierCurveTo(38, 31, 63, 32, 73, 44);
    ctx.bezierCurveTo(78, 59, 72, 71, 61, 74);
    ctx.bezierCurveTo(49, 81, 28, 72, 24, 61);
    ctx.quadraticCurveTo(22, 50, 26, 43);
    ctx.closePath();
    finish(ctx, skin, '#915852', 1.4);
    oval(ctx, 36, 62, 6, 3.7, '#db877c', null);
    oval(ctx, 65, 62, 6, 3.7, '#d38476', null);
    line(ctx, [[32, 49], [36, 47], [42, 48]], '#fff4db', 3.3);
    line(ctx, [[58, 48], [63, 47], [68, 49]], '#fff4db', 3.3);
    oval(ctx, 38, 55, 2.3, 3.4, '#433030', null);
    oval(ctx, 63, 55, 2.3, 3.4, '#433030', null);
    oval(ctx, 37.5, 54, 0.8, 0.8, '#fff8e3', null);
    oval(ctx, 62.5, 54, 0.8, 0.8, '#fff8e3', null);
    oval(ctx, 50.9, 73.3, 7, 4, '#704239', '#8f5848', 1);
    line(ctx, [[47, 79], [50, 80], [54, 79]], '#e9c7a7', 1.2);

    ctx.beginPath();
    ctx.moveTo(50, 63);
    ctx.bezierCurveTo(39, 58, 36, 73, 26, 67);
    ctx.bezierCurveTo(29, 77, 44, 78, 51, 69);
    ctx.bezierCurveTo(59, 78, 72, 76, 77, 66);
    ctx.bezierCurveTo(66, 73, 61, 59, 50, 63);
    ctx.closePath();
    finish(ctx, gradient(ctx, ['#fff9e8', '#fff0d6', '#d5b7a0'], 37, 64, 60, 78), '#9c7965', 1.15);
    oval(ctx, 50.5, 62.1, 5.4, 4.4, gradient(ctx, ['#ffd5af', '#dd8d78'], 46, 60, 55, 64), '#98574e', 1);
    line(ctx, [[26, 77], [31, 81], [38, 82], [42, 86]], '#b89b83', 1.3);
    line(ctx, [[61, 86], [64, 82], [69, 81], [75, 77]], '#b89b83', 1.3);
    line(ctx, [[46, 87], [51, 88], [56, 86]], '#fff6df', 1.5);

    ctx.beginPath();
    ctx.moveTo(18, 40);
    ctx.bezierCurveTo(23, 27, 27, 10, 42, 8);
    ctx.bezierCurveTo(55, 6, 68, 16, 78, 22);
    ctx.bezierCurveTo(85, 27, 88, 34, 86, 42);
    ctx.lineTo(74, 42);
    ctx.quadraticCurveTo(69, 34, 64, 31);
    ctx.quadraticCurveTo(56, 44, 38, 46);
    ctx.closePath();
    finish(ctx, gradient(ctx, berry, 31, 9, 77, 46), ink, 2);
    line(ctx, [[26, 28], [32, 17], [42, 13], [51, 14]], '#f5a18a', 1.6);
    line(ctx, [[60, 22], [64, 28], [68, 34]], '#742f3d', 2.4);
    ctx.beginPath();
    ctx.moveTo(15, 42);
    ctx.bezierCurveTo(14, 37, 20, 34, 24, 35);
    ctx.bezierCurveTo(27, 31, 36, 30, 41, 32);
    ctx.bezierCurveTo(45, 29, 55, 29, 59, 32);
    ctx.bezierCurveTo(69, 30, 77, 35, 77, 41);
    ctx.bezierCurveTo(77, 47, 71, 49, 65, 46);
    ctx.quadraticCurveTo(45, 41, 22, 49);
    ctx.bezierCurveTo(17, 49, 13, 47, 15, 42);
    ctx.closePath();
    finish(ctx, gradient(ctx, wool, 36, 31, 50, 48), '#65424a', 1.55);
    line(ctx, [[19, 41], [28, 37], [39, 36], [47, 35], [58, 36], [69, 39]], '#fffbee', 1.35);
    oval(ctx, 86, 44, 7.4, 7.8, gradient(ctx, wool, 82, 38, 91, 52), '#65424a', 1.5);
    oval(ctx, 84, 42, 2.6, 3, '#fffbea', null);
  }

  function stocking(ctx) {
    ctx.beginPath();
    ctx.moveTo(56, 18);
    ctx.bezierCurveTo(53, 9, 58, 7, 62, 12);
    ctx.quadraticCurveTo(65, 16, 61, 23);
    ctx.strokeStyle = '#e3b564';
    ctx.lineWidth = 2.7;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(56, 22);
    ctx.lineTo(85, 32);
    ctx.bezierCurveTo(81, 45, 75, 56, 76, 62);
    ctx.bezierCurveTo(81, 77, 70, 87, 55, 87);
    ctx.bezierCurveTo(42, 90, 24, 96, 15, 85);
    ctx.bezierCurveTo(6, 72, 12, 59, 25, 59);
    ctx.bezierCurveTo(31, 56, 42, 63, 46, 57);
    ctx.bezierCurveTo(50, 51, 52, 36, 56, 22);
    ctx.closePath();
    finish(ctx, gradient(ctx, berry, 29, 34, 72, 91), ink, 1.65);
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(14, 58);
    ctx.bezierCurveTo(25, 56, 34, 63, 33, 72);
    ctx.bezierCurveTo(32, 86, 26, 93, 20, 94);
    ctx.lineTo(7, 91);
    ctx.closePath();
    finish(ctx, gradient(ctx, ['#f4d6a0', '#dfad6d', '#bd775a'], 13, 61, 29, 91), '#934f43', 1.05);
    ctx.beginPath();
    ctx.moveTo(73, 57);
    ctx.bezierCurveTo(68, 55, 65, 60, 64, 67);
    ctx.bezierCurveTo(62, 72, 64, 82, 69, 88);
    ctx.lineTo(82, 83);
    ctx.lineTo(86, 62);
    ctx.closePath();
    finish(ctx, gradient(ctx, ['#f7dbad', '#dfad6d', '#be805c'], 73, 62, 69, 88), '#934f43', 1.15);
    line(ctx, [[34, 77], [43, 74], [53, 72], [63, 74]], '#eccf8f', 1.1);
    line(ctx, [[34, 81], [43, 78], [53, 76], [62, 78]], '#8c3c47', 1.35);
    spark(ctx, 58, 52, 7, '#f2ce85');
    spark(ctx, 70, 50, 4.2, '#ebc482');
    spark(ctx, 49, 63, 4.7, '#e6b97c');
    spark(ctx, 46, 82, 3.3, '#d79470');
    for (const [x, y] of [[36, 70], [43, 68], [59, 62], [62, 45], [53, 45]]) oval(ctx, x, y, 0.7, 1, '#e8b87a', null);
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(54, 15);
    ctx.quadraticCurveTo(67, 12, 88, 26);
    ctx.quadraticCurveTo(88, 33, 84, 41);
    ctx.quadraticCurveTo(72, 34, 52, 31);
    ctx.quadraticCurveTo(51, 25, 54, 15);
    ctx.closePath();
    finish(ctx, gradient(ctx, wool, 65, 17, 70, 40), '#74474a', 1.5);
    for (const [x, y] of [[57, 20], [62, 21], [67, 23], [72, 25], [77, 28], [82, 31]]) {
      line(ctx, [[x, y], [x - 1.3, y + 9]], '#bfa58f', 0.8);
    }
    line(ctx, [[56, 18], [62, 18], [72, 22], [84, 28]], '#fffae8', 1.3);
  }

  function present(ctx) {
    const paper = gradient(ctx, ['#bb5963', '#923c52', '#6f2e47'], 20, 42, 57, 90);
    const shade = gradient(ctx, ['#ad525c', '#813e51', '#532d45'], 72, 38, 60, 90);
    polygon(ctx, [[12, 38], [51, 51], [51, 91], [14, 75]], paper);
    polygon(ctx, [[51, 51], [88, 37], [86, 74], [51, 91]], shade);
    polygon(ctx, [[10, 33], [50, 17], [90, 32], [51, 51]], gradient(ctx, berry, 26, 21, 75, 51));
    polygon(ctx, [[10, 33], [51, 51], [51, 59], [10, 41]], '#a14750');
    polygon(ctx, [[51, 51], [90, 32], [89, 41], [51, 59]], '#763748');
    const ribbon = gradient(ctx, brass, 26, 36, 74, 86);
    polygon(ctx, [[24, 27], [30, 24], [76, 40], [70, 43]], ribbon, '#75442d', 0.9);
    polygon(ctx, [[70, 43], [76, 40], [75, 80], [69, 83]], ribbon, '#75442d', 0.9);
    polygon(ctx, [[67, 23], [75, 26], [32, 43], [24, 40]], ribbon, '#75442d', 0.9);
    polygon(ctx, [[24, 40], [32, 43], [32, 83], [25, 80]], ribbon, '#75442d', 0.9);
    line(ctx, [[26, 43], [27, 78]], '#f5d783', 1.15);
    line(ctx, [[73, 45], [72, 78]], '#f5cb7b', 1.15);
    spark(ctx, 42, 67, 5.5, '#d98377');
    spark(ctx, 17, 57, 2.4, '#df9480');
    spark(ctx, 59, 73, 4.3, '#d98377');
    spark(ctx, 82, 57, 2.8, '#d98377');
    oval(ctx, 43, 78, 1.2, 1.2, '#da8477', null);
    oval(ctx, 61, 63, 1.2, 1.2, '#d98077', null);
    line(ctx, [[12, 35], [24, 40]], '#e9927d', 1.15);
    line(ctx, [[76, 38], [87, 33]], '#f39c83', 1.15);

    ctx.beginPath();
    ctx.moveTo(50, 31);
    ctx.bezierCurveTo(41, 19, 27, 31, 29, 17);
    ctx.bezierCurveTo(31, 5, 42, 9, 50, 22);
    ctx.bezierCurveTo(61, 7, 72, 7, 72, 20);
    ctx.bezierCurveTo(72, 31, 62, 23, 51, 32);
    ctx.closePath();
    finish(ctx, gradient(ctx, brass, 43, 9, 59, 31), '#6c432f', 1.25);
    ctx.beginPath();
    ctx.moveTo(48, 25);
    ctx.bezierCurveTo(36, 23, 31, 22, 34, 16);
    ctx.bezierCurveTo(38, 13, 44, 20, 48, 25);
    ctx.moveTo(54, 25);
    ctx.bezierCurveTo(61, 15, 66, 14, 67, 18);
    ctx.bezierCurveTo(68, 23, 61, 22, 54, 25);
    finish(ctx, '#a15d37', null);
    polygon(ctx, [[50, 29], [46, 34], [44, 44], [40, 41], [35, 42], [41, 34], [47, 28]], ribbon, '#865531', 0.8);
    polygon(ctx, [[51, 29], [57, 33], [65, 35], [61, 37], [62, 41], [54, 36], [49, 32]], ribbon, '#865531', 0.8);
    oval(ctx, 50.7, 28, 4.6, 4.1, gradient(ctx, brass, 47, 25, 55, 34), '#825234', 1);
  }

  function sleigh(ctx) {
    const runner = gradient(ctx, brass, 14, 75, 76, 96);
    for (const points of [
      [[22, 71], [26, 71], [24, 91], [20, 91]],
      [[65, 72], [69, 69], [74, 90], [69, 91]],
    ]) polygon(ctx, points, runner, '#644630', 1);
    ctx.beginPath();
    ctx.moveTo(6, 87);
    ctx.bezierCurveTo(10, 89, 19, 89, 28, 89);
    ctx.lineTo(74, 89);
    ctx.bezierCurveTo(82, 88, 89, 84, 92, 78);
    ctx.bezierCurveTo(96, 75, 98, 78, 97, 83);
    ctx.bezierCurveTo(94, 91, 86, 96, 76, 96);
    ctx.lineTo(20, 96);
    ctx.bezierCurveTo(15, 96, 9, 95, 6, 92);
    ctx.closePath();
    finish(ctx, runner, '#5c4230', 1.5);
    line(ctx, [[10, 91], [26, 92], [74, 92], [83, 90], [91, 85]], '#f6df99', 1.1);

    ctx.beginPath();
    ctx.moveTo(12, 31);
    ctx.quadraticCurveTo(13, 17, 22, 17);
    ctx.lineTo(58, 17);
    ctx.quadraticCurveTo(68, 18, 71, 32);
    ctx.lineTo(69, 61);
    ctx.lineTo(13, 61);
    ctx.closePath();
    const wood = gradient(ctx, ['#dda47c', '#aa6f57', '#784937', '#5d3840'], 23, 16, 61, 65);
    finish(ctx, wood, '#4f3029', 1.45);
    ctx.save();
    ctx.clip();
    line(ctx, [[13, 32], [35, 30], [57, 30], [72, 32]], '#693f35', 1.35);
    line(ctx, [[13, 34], [35, 32], [57, 32], [72, 34]], '#e6aa76', 1.1);
    line(ctx, [[12, 42], [72, 42]], '#4d2f2b', 1.5);
    line(ctx, [[14, 53], [70, 53]], '#663b36', 0.95);
    line(ctx, [[25, 25], [34, 24], [41, 25]], '#e9b187', 0.9);
    line(ctx, [[44, 48], [52, 48], [60, 47]], '#d69270', 0.85);
    for (const x of [20, 61]) {
      polygon(ctx, [[x - 2, 16], [x + 2, 16], [x + 3, 61], [x - 3, 61]], runner, '#72472f', 0.85);
      for (const y of [23, 36, 50]) oval(ctx, x, y, 0.95, 1.3, '#fff0b3', '#865632', 0.45);
    }
    ctx.restore();
    polygon(ctx, [[38, 39], [45, 39], [46, 46], [43, 51], [39, 50], [37, 46]], runner, '#5f3a30', 0.9);
    oval(ctx, 41.6, 45, 0.9, 1.4, '#59342e', null);

    ctx.beginPath();
    ctx.moveTo(7, 49);
    ctx.bezierCurveTo(11, 46, 18, 53, 23, 54);
    ctx.lineTo(65, 54);
    ctx.bezierCurveTo(75, 53, 81, 46, 85, 35);
    ctx.bezierCurveTo(88, 26, 94, 24, 96, 31);
    ctx.bezierCurveTo(98, 37, 94, 43, 93, 49);
    ctx.bezierCurveTo(91, 67, 82, 77, 72, 79);
    ctx.lineTo(26, 79);
    ctx.bezierCurveTo(13, 79, 7, 69, 7, 57);
    ctx.closePath();
    finish(ctx, gradient(ctx, berry, 27, 48, 77, 82), ink, 1.7);
    ctx.beginPath();
    ctx.moveTo(9, 52);
    ctx.quadraticCurveTo(17, 59, 25, 59);
    ctx.lineTo(65, 59);
    ctx.bezierCurveTo(79, 57, 85, 47, 89, 35);
    ctx.quadraticCurveTo(91, 30, 94, 32);
    ctx.strokeStyle = '#efc47b';
    ctx.lineWidth = 2.15;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(15, 66);
    ctx.quadraticCurveTo(20, 72, 29, 73);
    ctx.lineTo(69, 73);
    ctx.quadraticCurveTo(81, 71, 88, 54);
    ctx.strokeStyle = '#d48e60';
    ctx.lineWidth = 1.25;
    ctx.stroke();
    spark(ctx, 49, 66, 5.1, '#f5cf8b');
    spark(ctx, 39, 66, 2.6, '#dca775');
    spark(ctx, 59, 66, 2.6, '#dca775');
    oval(ctx, 23, 64, 1.2, 1.55, '#a56747', null);
    oval(ctx, 72, 65, 1.2, 1.55, '#a56747', null);
  }

  return { crown: santa, gem: stocking, die: present, chest: sleigh };
})();

function paintGiftItem(ctx, type) {
  const paint = giftItemPainters[type];
  if (!paint) return false;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  paint(ctx);
  ctx.restore();
  return true;
}

const paintDecoration = (() => {
  const ribbonEdge = '#542423';
  const evergreen = '#173f32';

  function gradient(ctx, x1, y1, x2, y2, colors) {
    const fill = ctx.createLinearGradient(x1, y1, x2, y2);
    for (const [index, color] of colors.entries()) fill.addColorStop(index / (colors.length - 1), color);
    return fill;
  }

  function finish(ctx, color, edge, width = 0.035) {
    ctx.fillStyle = color;
    ctx.fill();
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function oval(ctx, x, y, rx, ry, color, edge, width) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    finish(ctx, color, edge, width);
  }

  function stroke(ctx, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function candyCane(ctx) {
    ctx.save();
    ctx.scale(100 / 3, 100 / 2);
    ctx.beginPath();
    ctx.moveTo(0.39, 1.46);
    ctx.quadraticCurveTo(0.69, 1.46, 1.04, 1.41);
    ctx.lineTo(2.33, 1.41);
    ctx.bezierCurveTo(2.53, 1.41, 2.60, 1.29, 2.60, 1.11);
    ctx.lineTo(2.60, 0.54);
    ctx.bezierCurveTo(2.60, 0.41, 2.55, 0.35, 2.47, 0.35);
    ctx.bezierCurveTo(2.37, 0.35, 2.33, 0.43, 2.33, 0.56);
    ctx.lineTo(2.33, 0.65);
    ctx.bezierCurveTo(2.33, 0.84, 2.03, 0.85, 2.03, 0.65);
    ctx.lineTo(2.03, 0.55);
    ctx.bezierCurveTo(2.03, 0.22, 2.20, 0.07, 2.48, 0.07);
    ctx.bezierCurveTo(2.76, 0.07, 2.91, 0.25, 2.91, 0.55);
    ctx.lineTo(2.91, 1.14);
    ctx.bezierCurveTo(2.91, 1.53, 2.69, 1.73, 2.34, 1.73);
    ctx.lineTo(1.04, 1.73);
    ctx.quadraticCurveTo(0.69, 1.68, 0.39, 1.68);
    ctx.bezierCurveTo(0.22, 1.68, 0.22, 1.46, 0.39, 1.46);
    ctx.closePath();
    finish(ctx, gradient(ctx, 1.3, 1.41, 1.3, 1.74, ['#fff9e1', '#fff1d2', '#deb4a3']), ribbonEdge, 0.058);

    ctx.save();
    ctx.clip();
    const red = gradient(ctx, 1.7, 0.13, 2.38, 1.8, ['#f56c67', '#d32f42', '#9b2637']);
    for (let x = -1.04; x < 3.15; x += 0.46) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 0.22, 0);
      ctx.lineTo(x + 1.10, 2);
      ctx.lineTo(x + 0.88, 2);
      ctx.closePath();
      finish(ctx, red);
      ctx.beginPath();
      ctx.moveTo(x + 0.26, 0);
      ctx.lineTo(x + 1.14, 2);
      stroke(ctx, '#ed8b82', 0.025);
    }
    ctx.beginPath();
    ctx.moveTo(0.35, 1.52);
    ctx.quadraticCurveTo(0.65, 1.52, 1.04, 1.48);
    ctx.lineTo(2.31, 1.48);
    ctx.bezierCurveTo(2.55, 1.48, 2.67, 1.33, 2.67, 1.1);
    ctx.lineTo(2.67, 0.55);
    ctx.bezierCurveTo(2.67, 0.37, 2.59, 0.28, 2.49, 0.28);
    stroke(ctx, '#fff8e3a8', 0.045);
    ctx.beginPath();
    ctx.moveTo(0.39, 1.63);
    ctx.quadraticCurveTo(0.69, 1.63, 1.04, 1.68);
    ctx.lineTo(2.32, 1.68);
    ctx.bezierCurveTo(2.68, 1.68, 2.85, 1.48, 2.85, 1.13);
    ctx.lineTo(2.85, 0.56);
    stroke(ctx, '#84273355', 0.034);
    ctx.restore();
    ctx.restore();
  }

  function ribbonLoop(ctx, mirrored) {
    ctx.save();
    if (mirrored) {
      ctx.translate(3, 0);
      ctx.scale(-1, 1);
    }
    ctx.translate(0.40, 0.18);
    ctx.scale(0.73, 0.69);

    ctx.beginPath();
    ctx.moveTo(1.49, 0.53);
    ctx.bezierCurveTo(1.16, 0.61, 1.01, 0.77, 0.62, 0.86);
    ctx.lineTo(0.47, 0.91);
    ctx.lineTo(0.70, 0.92);
    ctx.lineTo(0.64, 0.98);
    ctx.bezierCurveTo(1.01, 0.96, 1.33, 0.86, 1.52, 0.65);
    ctx.closePath();
    finish(ctx, gradient(ctx, 0.62, 0.90, 1.4, 0.65, ['#d95057', '#aa253e', '#772138']), ribbonEdge, 0.026);

    ctx.beginPath();
    ctx.moveTo(1.49, 0.52);
    ctx.bezierCurveTo(1.11, 0.37, 0.64, 0.09, 0.30, 0.21);
    ctx.bezierCurveTo(0.12, 0.27, 0.11, 0.55, 0.30, 0.66);
    ctx.bezierCurveTo(0.56, 0.80, 1.08, 0.67, 1.49, 0.65);
    ctx.closePath();
    finish(ctx, gradient(ctx, 0.43, 0.19, 0.58, 0.69, ['#f27176', '#bb344d', '#7f1f37']), ribbonEdge);

    ctx.beginPath();
    ctx.moveTo(1.31, 0.56);
    ctx.bezierCurveTo(1.05, 0.47, 0.68, 0.34, 0.39, 0.39);
    ctx.bezierCurveTo(0.26, 0.40, 0.30, 0.52, 0.43, 0.55);
    ctx.bezierCurveTo(0.64, 0.61, 1.02, 0.56, 1.31, 0.56);
    ctx.closePath();
    finish(ctx, gradient(ctx, 0.42, 0.42, 1.18, 0.58, ['#7f2036', '#962540', '#561b31']));
    ctx.beginPath();
    ctx.moveTo(0.33, 0.28);
    ctx.bezierCurveTo(0.54, 0.20, 0.86, 0.30, 1.04, 0.40);
    stroke(ctx, '#f2958b', 0.024);
    ctx.restore();
  }

  function ribbonBell(ctx) {
    ctx.save();
    ctx.scale(100 / 3, 100 / 2);
    ctx.beginPath();
    ctx.moveTo(1.49, 0.57);
    ctx.lineTo(1.47, 0.91);
    stroke(ctx, '#946137', 0.084);
    ctx.beginPath();
    ctx.moveTo(1.48, 0.62);
    ctx.lineTo(1.47, 0.82);
    stroke(ctx, '#f6ce77', 0.026);

    oval(ctx, 1.50, 1.78, 0.10, 0.15, '#c1843c', '#745032');
    ctx.beginPath();
    ctx.moveTo(1.48, 0.79);
    ctx.bezierCurveTo(1.23, 0.80, 1.18, 1.02, 1.19, 1.26);
    ctx.bezierCurveTo(1.19, 1.44, 1.14, 1.55, 1.08, 1.62);
    ctx.bezierCurveTo(1.04, 1.68, 1.09, 1.75, 1.19, 1.77);
    ctx.bezierCurveTo(1.35, 1.82, 1.68, 1.82, 1.85, 1.75);
    ctx.bezierCurveTo(1.93, 1.72, 1.94, 1.67, 1.89, 1.62);
    ctx.bezierCurveTo(1.83, 1.54, 1.80, 1.43, 1.80, 1.26);
    ctx.bezierCurveTo(1.81, 1.01, 1.72, 0.81, 1.48, 0.79);
    ctx.closePath();
    finish(ctx, gradient(ctx, 1.16, 1.12, 1.87, 1.39, ['#b77938', '#ffdc7c', '#fff2a7', '#d4903c', '#a06432']), '#5e422d');
    oval(ctx, 1.50, 1.73, 0.43, 0.105, '#eab858', '#8b592e', 0.029);
    oval(ctx, 1.50, 1.75, 0.325, 0.056, '#805131');
    oval(ctx, 1.50, 1.823, 0.083, 0.082, '#eac068', '#6f482d', 0.025);
    oval(ctx, 1.474, 1.805, 0.022, 0.019, '#fff5bd');
    ctx.beginPath();
    ctx.moveTo(1.38, 0.97);
    ctx.bezierCurveTo(1.29, 1.07, 1.31, 1.24, 1.28, 1.39);
    stroke(ctx, '#fff5bc', 0.042);

    ribbonLoop(ctx, false);
    ribbonLoop(ctx, true);
    oval(ctx, 1.5, 0.564, 0.205, 0.175,
      gradient(ctx, 1.37, 0.45, 1.62, 0.72, ['#f47e80', '#bc344d', '#781d37']), ribbonEdge, 0.036);
    ctx.beginPath();
    ctx.moveTo(1.424, 0.45);
    ctx.quadraticCurveTo(1.39, 0.54, 1.43, 0.62);
    stroke(ctx, '#ec8b87', 0.027);
    ctx.restore();
  }

  function spruceSprig(ctx, x, y, tipX, tipY, width, light) {
    const length = Math.hypot(tipX - x, tipY - y);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(tipY - y, tipX - x));

    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let n = 0; n < 5; n++) {
      const base = 0.08 + n * 0.15;
      const height = width * (1.06 - n * 0.14);
      ctx.lineTo(length * base, -height * 0.44);
      ctx.lineTo(length * (base + 0.20), -height);
      ctx.lineTo(length * (base + 0.115), -height * 0.28);
    }
    ctx.lineTo(length, 0);
    for (let n = 4; n >= 0; n--) {
      const base = 0.08 + n * 0.15;
      const height = width * (0.97 - n * 0.125);
      ctx.lineTo(length * (base + 0.115), height * 0.29);
      ctx.lineTo(length * (base + 0.20), height);
      ctx.lineTo(length * base, height * 0.40);
    }
    ctx.closePath();
    const hues = light ? ['#407e4f', '#2d6848', '#1c493b'] : ['#37684b', '#276046', evergreen];
    finish(ctx, gradient(ctx, 0.3, -width, 0.3, width, hues), '#153c32', 0.025);

    ctx.beginPath();
    ctx.moveTo(0.03, 0.018);
    ctx.quadraticCurveTo(length * 0.46, -0.035, length * 0.95, 0);
    stroke(ctx, light ? '#88aa61' : '#567d51', 0.025);
    ctx.beginPath();
    for (let n = 0; n < 4; n++) {
      const base = 0.12 + n * 0.17;
      const height = width * (0.75 - n * 0.11);
      ctx.moveTo(length * base, 0);
      ctx.lineTo(length * (base + 0.15), -height);
      ctx.moveTo(length * base, 0.015);
      ctx.lineTo(length * (base + 0.12), height * 0.73);
    }
    stroke(ctx, light ? '#90ad66' : '#5b8e5d', 0.018);
    ctx.restore();
  }

  function bauble(ctx, x, y, radius, gold) {
    const colors = gold
      ? ['#fff4b0', '#efb650', '#9e5d30']
      : ['#ffd3a7', '#da4349', '#862b37'];
    const fill = ctx.createRadialGradient(x - radius * 0.28, y - radius * 0.36, 0, x, y, radius * 1.13);
    for (const [index, color] of colors.entries()) fill.addColorStop(index / (colors.length - 1), color);
    const cap = radius * 0.38;
    ctx.beginPath();
    ctx.moveTo(x, y - radius * 0.85);
    ctx.bezierCurveTo(x - cap, y - radius * 1.58, x + cap, y - radius * 1.58, x, y - radius * 0.85);
    stroke(ctx, '#dca950', 0.022);
    oval(ctx, x, y, radius, radius * 0.98, fill, gold ? '#6d4a29' : '#6b2934', 0.035);
    ctx.beginPath();
    ctx.rect(x - cap, y - radius * 1.17, cap * 2, radius * 0.28);
    finish(ctx, '#eac26d', '#855d3e', 0.016);
    oval(ctx, x - radius * 0.31, y - radius * 0.39, radius * 0.2, radius * 0.12, '#fff0cc');
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.73, 0.20, 1.23);
    stroke(ctx, gold ? '#ffd985' : '#ef7a6e', 0.018);
  }

  function pineBough(ctx) {
    ctx.save();
    ctx.scale(100 / 3, 100 / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(3, 0);
    ctx.lineTo(3, 3);
    ctx.lineTo(2, 3);
    ctx.lineTo(2, 2);
    ctx.lineTo(1, 2);
    ctx.lineTo(1, 1);
    ctx.lineTo(0, 1);
    ctx.closePath();
    ctx.clip();

    ctx.beginPath();
    ctx.moveTo(0.34, 0.56);
    ctx.bezierCurveTo(0.87, 0.43, 1.70, 0.39, 2.23, 0.74);
    ctx.bezierCurveTo(2.71, 1.10, 2.63, 2.10, 2.83, 2.88);
    stroke(ctx, '#483a29', 0.116);
    stroke(ctx, '#9c7960', 0.044);

    const branches = [
      [1.33, 0.60, 0.28, 0.50, 0.15, false],
      [1.44, 0.58, 0.67, 0.28, 0.17, true],
      [1.73, 0.68, 0.59, 0.77, 0.155, false],
      [1.95, 0.69, 1.18, 0.19, 0.22, true],
      [2.27, 0.76, 1.87, 0.12, 0.18, false],
      [2.43, 0.97, 2.70, 0.15, 0.18, true],
      [2.40, 1.06, 1.21, 1.02, 0.22, true],
      [2.61, 1.39, 1.19, 1.57, 0.25, false],
      [2.68, 1.60, 1.54, 1.89, 0.19, true],
      [2.61, 1.52, 2.87, 0.73, 0.14, true],
      [2.70, 1.97, 2.95, 1.32, 0.15, false],
      [2.76, 2.23, 2.10, 1.91, 0.17, true],
      [2.80, 2.43, 2.94, 1.91, 0.13, true],
      [2.82, 2.53, 2.09, 2.42, 0.17, false],
      [2.79, 2.61, 2.23, 2.86, 0.13, true],
      [2.77, 2.54, 2.86, 2.91, 0.11, false],
    ];
    for (const branch of branches) spruceSprig(ctx, ...branch);

    bauble(ctx, 0.79, 0.64, 0.145, false);
    bauble(ctx, 1.47, 1.32, 0.18, true);
    bauble(ctx, 2.54, 0.58, 0.205, true);
    bauble(ctx, 2.50, 1.78, 0.19, false);
    bauble(ctx, 2.65, 2.57, 0.19, true);
    for (const [x, y] of [[0.49, 0.51], [1.78, 0.45], [2.03, 1.40], [2.91, 1.37], [2.29, 2.42]]) {
      oval(ctx, x, y, 0.042, 0.042, '#f1c15f', '#8c603c', 0.018);
    }
    ctx.restore();
  }

  const decorations = { key: candyCane, anchor: ribbonBell, bow: pineBough };

  return function paintDecoration(ctx, type) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    decorations[type]?.(ctx);
    ctx.restore();
  };
})();

export function paintPiece(ctx, type) {
  if (!paintGiftItem(ctx, type)) paintDecoration(ctx, type);
}
