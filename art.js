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
    ctx.moveTo(36, 19);
    ctx.quadraticCurveTo(58, 17, 84, 14);
    ctx.bezierCurveTo(79, 32, 76, 44, 81, 62);
    ctx.bezierCurveTo(85, 74, 73, 81, 59, 87);
    ctx.bezierCurveTo(46, 92, 26, 97, 15, 89);
    ctx.bezierCurveTo(6, 82, 12, 72, 27, 70);
    ctx.quadraticCurveTo(45, 67, 42, 57);
    ctx.lineTo(36, 19);
    ctx.closePath();
    finish(ctx, gradient(ctx, ['#f37b72', '#c63848', '#9b223c', '#731b34'], 29, 28, 80, 89), ink, 1.5);
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(11, 74);
    ctx.quadraticCurveTo(33, 78, 37, 94);
    ctx.lineTo(10, 93);
    ctx.closePath();
    finish(ctx, '#b82740', '#f5ac93', 1.35);
    ctx.beginPath();
    ctx.moveTo(79, 55);
    ctx.quadraticCurveTo(62, 59, 66, 82);
    ctx.lineTo(86, 79);
    ctx.closePath();
    finish(ctx, '#a0233d', '#e98b87', 1.25);
    line(ctx, [[45, 32], [50, 54], [48, 66]], '#f68a84', 1.6);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(30, 12);
    ctx.quadraticCurveTo(48, 10, 83, 7);
    ctx.quadraticCurveTo(88, 7, 86, 23);
    ctx.quadraticCurveTo(64, 29, 36, 28);
    ctx.quadraticCurveTo(30, 26, 30, 12);
    ctx.closePath();
    finish(ctx, gradient(ctx, wool, 44, 9, 50, 30), '#674349', 1.3);
    polygon(ctx, [[72, 14], [63, 10], [62, 5], [71, 7], [75, 12]], '#2b7952', '#224d3b', .85);
    polygon(ctx, [[76, 14], [78, 6], [88, 5], [85, 10], [80, 14]], '#438657', '#224d3b', .85);
    oval(ctx, 75, 14, 4.1, 2.05, '#c82b43', '#6a2637', .8);
    oval(ctx, 81, 15, 3.3, 1.85, '#e45755', '#6a2637', .75);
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

  function santaChest(ctx) {
    const metal = gradient(ctx, brass, 13, 22, 85, 91);
    ctx.beginPath();
    ctx.moveTo(7, 43);
    ctx.quadraticCurveTo(7, 13, 21, 13);
    ctx.lineTo(79, 13);
    ctx.quadraticCurveTo(93, 13, 93, 43);
    ctx.lineTo(93, 82);
    ctx.quadraticCurveTo(93, 89, 88, 89);
    ctx.lineTo(12, 89);
    ctx.quadraticCurveTo(7, 89, 7, 82);
    ctx.closePath();
    finish(ctx, gradient(ctx, ['#d78c6d', '#9f523b', '#794537', '#553034'], 19, 13, 63, 88), ink, 1.6);
    ctx.save();
    ctx.clip();
    line(ctx, [[8, 26], [91, 26]], '#efb78b', 1.2);
    for (const y of [33, 61, 76]) {
      line(ctx, [[8, y], [93, y]], '#60382d', 1.4);
      line(ctx, [[8, y + 2], [93, y + 2]], '#d39271', 1);
    }
    polygon(ctx, [[15, 11], [22, 11], [21, 90], [14, 90]], metal, '#73422d', .85);
    polygon(ctx, [[77, 11], [84, 11], [86, 90], [79, 90]], metal, '#73422d', .85);
    line(ctx, [[8, 46], [92, 46]], ink, 3);
    line(ctx, [[8, 49], [92, 49]], '#d8a368', 1.7);
    ctx.restore();
    for (const x of [18, 82]) {
      for (const y of [24, 39, 63, 81]) oval(ctx, x, y, 1.1, 1.45, '#fae2a1', '#7c5034', .5);
    }
    polygon(ctx, [[45, 43], [55, 43], [56, 53], [51, 59], [45, 56]], metal, '#59312b', 1.1);
    oval(ctx, 50, 50, 1.15, 2.25, '#62352b', null);
    // A cranberry leather tag hangs from the lid by its twine.
    line(ctx, [[65, 18], [59, 28], [62, 45]], '#f0d3a0', 1.7);
    polygon(ctx, [[58, 32], [63, 28], [73, 34], [71, 54], [60, 52]], '#9d3043', '#5d2635', 1.1);
    oval(ctx, 63, 33, 1, 1.45, '#efcc91', null);
    spark(ctx, 66, 44, 4.4, '#ffe6ae');
    // Holly, berries, and a cream snowflake identify Santa’s cargo.
    polygon(ctx, [[41, 19], [33, 20], [34, 15], [30, 14], [35, 9], [41, 11], [45, 17]], '#377354', '#204b39', .8);
    polygon(ctx, [[42, 19], [47, 12], [54, 10], [53, 15], [57, 16], [53, 20], [49, 23]], '#518755', '#204b39', .8);
    oval(ctx, 43, 19, 2.5, 3.8, '#dc4c50', '#762139', .7);
    oval(ctx, 47, 20, 2.1, 3.05, '#b82e44', '#762139', .65);
    for (const [dx, dy] of [[0, 6], [3.7, 3.5], [3.7, -3.5]]) {
      line(ctx, [[34 - dx, 68 - dy], [34 + dx, 68 + dy]], '#f0ce9e', 1.05);
    }
  }

  return { crown: santa, gem: stocking, die: present, chest: santaChest };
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
    ctx.scale(50, 100 / 3);
    ctx.beginPath();
    ctx.moveTo(1.1, 2.72);
    ctx.lineTo(1.47, .78);
    ctx.bezierCurveTo(1.56, .29, .91, .18, .77, .64);
    ctx.quadraticCurveTo(.66, .91, .49, .78);
    ctx.quadraticCurveTo(.34, .69, .4, .49);
    ctx.bezierCurveTo(.62, -.14, 1.96, -.045, 1.86, .81);
    ctx.lineTo(1.49, 2.79);
    ctx.quadraticCurveTo(1.44, 3, 1.25, 2.96);
    ctx.quadraticCurveTo(1.07, 2.92, 1.1, 2.72);
    ctx.closePath();
    finish(ctx, gradient(ctx, .5, .9, 1.92, 1.13, ['#fff6e0', '#fffdf1', '#e4c7a8']), ribbonEdge, .045);
    ctx.save();
    ctx.clip();
    const red = gradient(ctx, .45, 0, 1.88, .9, ['#e8545c', '#c2263f', '#a51d38']);
    for (let y = -.8; y < 3.5; y += .43) {
      ctx.beginPath();
      ctx.moveTo(.25, y + .67);
      ctx.lineTo(1.99, y - .24);
      ctx.lineTo(1.99, y - .04);
      ctx.lineTo(.25, y + .87);
      ctx.closePath();
      finish(ctx, red);
    }
    ctx.beginPath();
    ctx.moveTo(1.2, 2.69);
    ctx.lineTo(1.53, .75);
    ctx.quadraticCurveTo(1.63, .22, 1.09, .22);
    stroke(ctx, '#fff8e3b5', .043);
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

  function bauble(ctx, x, y, radius, tone) {
    const palettes = {
      gold: ['#fff4b0', '#efb650', '#9e5d30'],
      red: ['#ffd3a7', '#da4349', '#862b37'],
      blue: ['#c4f8ff', '#45a5c7', '#235472'],
    };
    const colors = palettes[tone];
    const fill = ctx.createRadialGradient(x - radius * 0.28, y - radius * 0.36, 0, x, y, radius * 1.13);
    for (const [index, color] of colors.entries()) fill.addColorStop(index / (colors.length - 1), color);
    const cap = radius * 0.38;
    ctx.beginPath();
    ctx.moveTo(x, y - radius * 0.85);
    ctx.bezierCurveTo(x - cap, y - radius * 1.58, x + cap, y - radius * 1.58, x, y - radius * 0.85);
    stroke(ctx, '#dca950', 0.022);
    oval(ctx, x, y, radius, radius * 0.98, fill, '#332c29', 0.035);
    ctx.beginPath();
    ctx.rect(x - cap, y - radius * 1.17, cap * 2, radius * 0.28);
    finish(ctx, '#eac26d', '#855d3e', 0.016);
    oval(ctx, x - radius * 0.31, y - radius * 0.39, radius * 0.2, radius * 0.12, '#fff0cc');
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.73, 0.20, 1.23);
    stroke(ctx, colors[1], 0.018);
  }

  function christmasTree(ctx) {
    ctx.save();
    ctx.scale(100 / 3, 100 / 3);

    // The short trunk stays in the original quiver's upper-right cell.
    ctx.beginPath();
    ctx.moveTo(2.19, .78);
    ctx.lineTo(2.10, .18);
    ctx.quadraticCurveTo(2.09, .09, 2.21, .08);
    ctx.lineTo(2.54, .08);
    ctx.quadraticCurveTo(2.66, .08, 2.64, .19);
    ctx.lineTo(2.52, .77);
    ctx.closePath();
    finish(ctx, gradient(ctx, 2.1, .23, 2.65, .42, ['#593b29', '#9e7145', '#674332']), '#342d24', .051);
    ctx.beginPath();
    ctx.moveTo(2.25, .18);
    ctx.quadraticCurveTo(2.24, .35, 2.31, .57);
    stroke(ctx, '#c09864', .047);

    // Three tapered boughs shift right as they descend along the tile mask.
    ctx.beginPath();
    ctx.moveTo(2.59, 1.90);
    ctx.bezierCurveTo(2.02, 1.75, 1.69, 1.19, 1.15, .97);
    ctx.bezierCurveTo(.77, .91, .35, 1.00, .12, .84);
    ctx.quadraticCurveTo(.06, .78, .17, .73);
    ctx.quadraticCurveTo(.40, .61, .69, .73);
    ctx.quadraticCurveTo(.60, .53, .86, .56);
    ctx.quadraticCurveTo(1.08, .59, 1.31, .71);
    ctx.quadraticCurveTo(1.16, .48, 1.44, .52);
    ctx.quadraticCurveTo(1.67, .55, 1.84, .68);
    ctx.quadraticCurveTo(1.77, .43, 2.10, .55);
    ctx.quadraticCurveTo(2.23, .47, 2.43, .59);
    ctx.quadraticCurveTo(2.65, .48, 2.73, .67);
    ctx.quadraticCurveTo(2.86, .58, 2.90, .73);
    ctx.bezierCurveTo(2.83, 1.13, 2.69, 1.64, 2.59, 1.90);
    ctx.closePath();
    finish(ctx, gradient(ctx, .45, .61, 2.73, 1.79, ['#4d9860', '#27754a', '#1d523e']), '#253c2c', .048);

    ctx.beginPath();
    ctx.moveTo(2.63, 2.47);
    ctx.bezierCurveTo(2.21, 2.27, 2.03, 1.85, 1.72, 1.64);
    ctx.quadraticCurveTo(1.31, 1.60, 1.08, 1.41);
    ctx.quadraticCurveTo(1.04, 1.30, 1.32, 1.27);
    ctx.quadraticCurveTo(1.51, 1.24, 1.69, 1.37);
    ctx.quadraticCurveTo(1.54, 1.16, 1.82, 1.17);
    ctx.quadraticCurveTo(2.00, 1.17, 2.17, 1.30);
    ctx.quadraticCurveTo(2.13, 1.09, 2.39, 1.20);
    ctx.quadraticCurveTo(2.49, 1.11, 2.65, 1.27);
    ctx.quadraticCurveTo(2.86, 1.15, 2.90, 1.33);
    ctx.bezierCurveTo(2.69, 1.78, 2.81, 2.15, 2.63, 2.47);
    ctx.closePath();
    finish(ctx, gradient(ctx, 1.28, 1.26, 2.71, 2.41, ['#4b935b', '#2e784c', '#1d543e']), '#253c2c', .047);

    ctx.beginPath();
    ctx.moveTo(2.59, 2.73);
    ctx.quadraticCurveTo(2.48, 2.49, 2.28, 2.37);
    ctx.quadraticCurveTo(2.08, 2.27, 2.07, 2.14);
    ctx.quadraticCurveTo(2.18, 2.00, 2.42, 2.14);
    ctx.quadraticCurveTo(2.38, 1.94, 2.60, 2.07);
    ctx.quadraticCurveTo(2.74, 1.96, 2.91, 2.11);
    ctx.quadraticCurveTo(2.71, 2.36, 2.59, 2.73);
    ctx.closePath();
    finish(ctx, gradient(ctx, 2.18, 2.02, 2.82, 2.62, ['#529e60', '#317f4f', '#246447']), '#253c2c', .044);

    for (const [x, y, cx, cy, ex, ey] of [
      [.42, .81, 1.33, .66, 2.73, .92],
      [1.48, 1.43, 2.04, 1.39, 2.71, 1.75],
    ]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(cx, cy, ex, ey);
      stroke(ctx, '#7f3033', .087);
      stroke(ctx, '#dc4b46', .057);
      for (const t of [.19, .46, .73]) {
        const u = 1 - t;
        oval(ctx, u*u*x + 2*u*t*cx + t*t*ex, u*u*y + 2*u*t*cy + t*t*ey,
          .021, .021, '#ffeac3');
      }
    }
    for (const [x, y, r, tone] of [
      [.81, .75, .102, 'red'], [1.40, .86, .104, 'blue'], [1.90, .79, .095, 'gold'],
      [1.67, 1.45, .099, 'red'], [2.45, 1.72, .123, 'blue'],
      [2.46, 2.25, .102, 'gold'], [2.69, 2.30, .092, 'red'],
    ]) bauble(ctx, x, y, r, tone);

    // The golden star is at the lowest point of the upside-down silhouette.
    ctx.beginPath();
    for (let n = 0; n < 10; n++) {
      const angle = n * Math.PI / 5 + Math.PI / 2;
      const radius = n % 2 === 0 ? .185 : .087;
      ctx.lineTo(2.59 + Math.cos(angle) * radius, 2.75 + Math.sin(angle) * radius);
    }
    ctx.closePath();
    finish(ctx, gradient(ctx, 2.44, 2.67, 2.73, 2.85, ['#fff1a5', '#efbd56', '#ba783b']), '#614a2c', .034);
    ctx.restore();
  }

  const decorations = { key: candyCane, anchor: ribbonBell, bow: christmasTree };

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
