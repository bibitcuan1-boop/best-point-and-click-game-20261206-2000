// The Winter Letter — the inventory strip: what Wren carries, drawn as
// little painted icons in two (or more) slots at the foot of the screen.
// Click a slot to select an item; click a hotspot to use it there.

import { ITEMS } from './state.js';

export const STRIP = { x: 24, y: 636, slot: 64, gap: 10, h: 64 };

export function drawInventory(ctx, state, t) {
  const { x, y, slot, gap, h } = STRIP;
  const count = Math.max(state.inventory.length, 2);
  const w = count * slot + (count - 1) * gap;

  // strip backing
  ctx.fillStyle = 'rgba(20,12,6,0.72)';
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 10, w + 20, h + 20, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217,164,65,0.6)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = '600 12px Georgia, serif';
  ctx.fillStyle = '#d9a441';
  ctx.fillText('SATCHEL', x, y - 16);

  for (let i = 0; i < count; i++) {
    const sx = x + i * (slot + gap);
    const id = state.inventory[i];
    const selected = id && state.selectedItem === id;
    ctx.fillStyle = selected ? 'rgba(217,164,65,0.35)' : 'rgba(244,234,210,0.08)';
    ctx.beginPath();
    ctx.roundRect(sx, y, slot, h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd98a' : 'rgba(244,234,210,0.35)';
    ctx.lineWidth = selected ? 2.5 : 1;
    ctx.stroke();
    if (id) {
      drawItemIcon(ctx, id, sx + slot / 2, y + h / 2 - 6, t);
      ctx.font = '11px Georgia, serif';
      ctx.fillStyle = '#f4ead2';
      ctx.textAlign = 'center';
      ctx.fillText(ITEMS[id].name, sx + slot / 2, y + h - 6);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = 'rgba(244,234,210,0.3)';
      ctx.font = '20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('·', sx + slot / 2, y + h / 2 + 7);
      ctx.textAlign = 'left';
    }
  }

  // the selected item's blurb, to the right of the strip
  if (state.selectedItem) {
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillStyle = '#e8ddc9';
    ctx.fillText(ITEMS[state.selectedItem].blurb, x + w + 24, y + h / 2 + 5);
  }
}

// Which slot, if any, holds this point.
export function inventoryHit(state, px, py) {
  const { x, y, slot, gap, h } = STRIP;
  if (py < y || py > y + h) return -1;
  const count = Math.max(state.inventory.length, 2);
  for (let i = 0; i < count; i++) {
    const sx = x + i * (slot + gap);
    if (px >= sx && px <= sx + slot) return i;
  }
  return -1;
}

// Each item's little painted portrait, drawn in code.
export function drawItemIcon(ctx, id, cx, cy, t) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'watch') {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4ead2';
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2c1a10';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(5, 2); ctx.stroke();
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -14, 4, Math.PI, 0); ctx.stroke();
  } else if (id === 'key') {
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(-6, 0, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(14, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(10, 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(14, 6); ctx.stroke();
  } else if (id === 'letter') {
    ctx.fillStyle = '#f4ead2';
    ctx.fillRect(-13, -9, 26, 18);
    ctx.strokeStyle = '#c9b896';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-13, -9); ctx.lineTo(0, 2); ctx.lineTo(13, -9); ctx.stroke();
    ctx.fillStyle = '#3a5a9a';
    ctx.beginPath(); ctx.arc(0, 2, 4.5, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'tea') {
    ctx.fillStyle = '#e8ddc9';
    ctx.beginPath(); ctx.roundRect(-11, -6, 22, 14, 3); ctx.fill();
    ctx.strokeStyle = '#e8ddc9';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(12, 1, 5, -1.2, 1.2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-4, -8); ctx.quadraticCurveTo(-7, -14, -4, -18); ctx.stroke();
  }
  ctx.restore();
}
