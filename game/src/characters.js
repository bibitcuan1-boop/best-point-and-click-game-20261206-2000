// The Winter Letter — the characters: Wren the post-carrier and Bram the
// clockmaker, drawn in code so each reads by silhouette alone.

function shadow(ctx, x, y, w) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(x, y, w, 8, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Wren: small, quick, red scarf and satchel — the one who moves.
export function drawWren(ctx, x, y, t, walking) {
  const bob = walking ? Math.sin(t * 10) * 3 : Math.sin(t * 2) * 1.5;
  shadow(ctx, x, y + 2, 34);
  const top = y + bob;
  // legs
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const step = walking ? Math.sin(t * 10) * 8 : 0;
  ctx.beginPath(); ctx.moveTo(x - 6, top - 52); ctx.lineTo(x - 10 + step, top); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 6, top - 52); ctx.lineTo(x + 10 - step, top); ctx.stroke();
  // coat
  ctx.fillStyle = '#2e5a4a';
  ctx.beginPath();
  ctx.moveTo(x - 20, top - 96);
  ctx.quadraticCurveTo(x, top - 108, x + 20, top - 96);
  ctx.lineTo(x + 24, top - 48);
  ctx.lineTo(x - 24, top - 48);
  ctx.closePath();
  ctx.fill();
  // satchel
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(x + 16, top - 82, 16, 22);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(x + 16, top - 82, 16, 4);
  // scarf, fluttering
  ctx.fillStyle = '#a52e2e';
  ctx.fillRect(x - 12, top - 104, 24, 8);
  const flutter = Math.sin(t * 4) * 4;
  ctx.beginPath();
  ctx.moveTo(x - 10, top - 100);
  ctx.quadraticCurveTo(x - 30, top - 96 + flutter, x - 38, top - 88 + flutter);
  ctx.lineTo(x - 34, top - 82 + flutter);
  ctx.quadraticCurveTo(x - 18, top - 90, x - 8, top - 96);
  ctx.closePath();
  ctx.fill();
  // head + hair
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(x, top - 116, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a2f1d';
  ctx.beginPath(); ctx.arc(x, top - 120, 14, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 14, top - 122, 6, 16);
  ctx.fillRect(x + 8, top - 122, 6, 16);
  // eyes
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath(); ctx.arc(x - 5, top - 116, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 5, top - 116, 1.8, 0, Math.PI * 2); ctx.fill();
}

// Bram: tall and stooped in his armchair, grey beard, blue cardigan —
// the one who remembers. He sits by the desk, right of the room.
export function drawBram(ctx, x, y, t, state) {
  const breathe = Math.sin(t * 1.4) * 2;
  shadow(ctx, x, y + 2, 52);
  // armchair
  ctx.fillStyle = '#6b3a2e';
  ctx.beginPath(); ctx.roundRect(x - 62, y - 118, 124, 118, 14); ctx.fill();
  ctx.fillStyle = '#7d4636';
  ctx.beginPath(); ctx.roundRect(x - 56, y - 112, 112, 46, 10); ctx.fill();
  // body, leaning forward a little
  ctx.fillStyle = '#2e4a6b';
  ctx.beginPath();
  ctx.moveTo(x - 30, y - 96);
  ctx.quadraticCurveTo(x, y - 108 + breathe, x + 30, y - 96);
  ctx.lineTo(x + 34, y - 20);
  ctx.lineTo(x - 34, y - 20);
  ctx.closePath();
  ctx.fill();
  // beard
  ctx.fillStyle = '#d8d2c4';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 128);
  ctx.quadraticCurveTo(x, y - 92, x + 16, y - 128);
  ctx.quadraticCurveTo(x + 10, y - 104, x, y - 100);
  ctx.quadraticCurveTo(x - 10, y - 104, x - 16, y - 128);
  ctx.closePath();
  ctx.fill();
  // head
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(x, y - 140, 17, 0, Math.PI * 2); ctx.fill();
  // spectacles
  ctx.strokeStyle = '#2c1a10';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(x - 7, y - 142, 5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 7, y - 142, 5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 2, y - 142); ctx.lineTo(x + 2, y - 142); ctx.stroke();
  // hair, grey at the sides
  ctx.fillStyle = '#cfc8b8';
  ctx.beginPath(); ctx.arc(x, y - 146, 17, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
  // his hands: one holds a pocket watch chain when the letter arrives
  ctx.strokeStyle = '#2e4a6b';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 26, y - 84); ctx.lineTo(x - 44, y - 52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26, y - 84); ctx.lineTo(x + 44, y - 52); ctx.stroke();
  if (state.gaveLetter || state.ending) {
    // the letter, open in his lap
    ctx.fillStyle = '#f4ead2';
    ctx.save();
    ctx.translate(x, y - 34);
    ctx.rotate(0.08);
    ctx.fillRect(-26, -14, 52, 28);
    ctx.restore();
    ctx.fillStyle = '#3a5a9a';
    ctx.beginPath(); ctx.arc(x - 8, y - 34, 4, 0, Math.PI * 2); ctx.fill();
  }
}
