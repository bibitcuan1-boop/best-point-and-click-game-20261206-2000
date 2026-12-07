// The Winter Letter — the render loop: paint the room, the characters, the
// hotspots, the dialogue box and the inventory strip, in that order.
// Also draws the title card, the ending card, and the toast line.

import { drawInventory, STRIP } from './inventory.js';
import { drawHotspots } from './hotspots.js';

const W = 1280;
const H = 720;

export function drawDialogueBox(ctx, dialogue) {
  if (!dialogue.active) return;
  const box = { x: 300, y: 600, w: 940, h: 96 };
  ctx.fillStyle = 'rgba(16,10,5,0.86)';
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const speaker = dialogue.speaker;
  const name = speaker === 'wren' ? 'Wren' : speaker === 'bram' ? 'Bram' : '';
  const color = speaker === 'wren' ? '#ffd98a' : speaker === 'bram' ? '#9ecfff' : '#e8ddc9';
  if (name) {
    ctx.font = '700 15px Georgia, serif';
    ctx.fillStyle = color;
    ctx.fillText(name, box.x + 22, box.y + 26);
  }
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#f4ead2';
  wrapText(ctx, dialogue.text, box.x + 22, box.y + (name ? 52 : 40), box.w - 44, 24);
  // "click to continue" hint
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = 'rgba(244,234,210,0.55)';
  ctx.fillText('click to continue ▸', box.x + box.w - 130, box.y + box.h - 12);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

export function drawTitleCard(ctx, t) {
  ctx.fillStyle = 'rgba(12,8,4,0.55)';
  ctx.fillRect(0, 0, W, 220);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd98a';
  ctx.font = '700 54px Georgia, serif';
  ctx.fillText('The Winter Letter', W / 2, 92);
  ctx.fillStyle = '#f4ead2';
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('A cozy point-and-click mystery in one room', W / 2, 130);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = 'rgba(244,234,210,0.8)';
  ctx.fillText('Click the room to explore · Talk to Bram · Find the key, open the drawer, deliver the letter', W / 2, 168);
  ctx.textAlign = 'left';
}

export function drawEndingCard(ctx, state, t) {
  if (!state.ending) return;
  const alpha = 0.25 + 0.1 * Math.sin(t * 1.5);
  ctx.fillStyle = `rgba(20,14,6,${0.72})`;
  ctx.fillRect(0, 0, W, 150);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd98a';
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText('The letter is delivered.', W / 2, 62);
  ctx.fillStyle = '#f4ead2';
  ctx.font = 'italic 18px Georgia, serif';
  const extra = state.pouredTea
    ? 'Bram reads by lamplight, tea in hand. Some winters end warm.'
    : 'Bram reads by lamplight. Some winters end warm.';
  ctx.fillText(extra, W / 2, 100);
  ctx.font = '14px Georgia, serif';
  ctx.fillStyle = 'rgba(244,234,210,0.75)';
  ctx.fillText('Thank you for playing — The Winter Letter', W / 2, 130);
  ctx.textAlign = 'left';
}

export function drawToast(ctx, state) {
  if (!state.toast || performance.now() > state.toastUntil) return;
  ctx.font = '600 15px Georgia, serif';
  const tw = ctx.measureText(state.toast).width;
  const x = W / 2 - tw / 2 - 14;
  const y = STRIP.y - 44;
  ctx.fillStyle = 'rgba(20,12,6,0.8)';
  ctx.beginPath();
  ctx.roundRect(x, y, tw + 28, 30, 15);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.fillText(state.toast, x + 14, y + 20);
}

export function drawHintBar(ctx, state) {
  if (state.ending) return; // the ending card speaks for itself
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = 'rgba(244,234,210,0.55)';
  const hint = state.foundLetter
      ? 'The letter is yours. Give it to Bram.'
      : state.foundKey
        ? 'The brass key fits something in this room...'
        : 'Something in this room opens with a brass key.';
  ctx.fillText(hint, 24, 30);
}
