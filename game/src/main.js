// The Winter Letter — entry point: boot the canvas, run the loop, and wire
// mouse + keyboard input to the hotspots, the dialogue and the inventory.
// `?shot=` picks a staged moment for screenshots (cover, drawer, letter, end);
// without it the game starts at the title, waiting for the player's first click.

import { freshState } from './state.js';
import { paintRoom } from './scene.js';
import { drawWren, drawBram } from './characters.js';
import { buildHotspots, hitTest, drawHotspots } from './hotspots.js';
import { Dialogue, line } from './dialogue.js';
import { drawInventory, inventoryHit } from './inventory.js';
import { useHotspot, useItemOn, toast } from './puzzles.js';
import { sfx, unlockAudio } from './audio.js';
import {
  drawDialogueBox,
  drawTitleCard,
  drawEndingCard,
  drawToast,
  drawHintBar,
} from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const W = 1280;
const H = 720;

const state = freshState();
const dialogue = new Dialogue();
let hotspots = buildHotspots(state);
let started = false;
let last = performance.now();
let shotMode = null;

function say(lines) {
  dialogue.say(lines);
  announce(lines[0] ? lines[0].text : '');
}

function announce(text) {
  if (statusEl) statusEl.textContent = text;
}

// ---- staged moments for screenshots: the same game, caught mid-story ----
function stageShot(name) {
  shotMode = name;
  started = true;
  if (name === 'cover') {
    state.foundKey = true;
    state.inventory = ['watch', 'key'];
    state.wrenX = 560;
    say([
      line('bram', "A letter came for me years ago, and I never read it. It's somewhere in this room."),
    ]);
  } else if (name === 'drawer') {
    state.foundKey = true;
    state.drawerOpen = true;
    state.foundLetter = true;
    state.inventory = ['watch', 'key', 'letter'];
    state.wrenX = 520;
    say([line('room', 'The key turns. The drawer sighs open — and there it is, sealed in blue wax.')]);
  } else if (name === 'letter') {
    state.foundKey = true;
    state.drawerOpen = true;
    state.foundLetter = true;
    state.inventory = ['watch', 'key', 'letter'];
    state.wrenX = 820;
    say([line('bram', 'That seal... blue wax. Is that — is that the letter?')]);
  } else if (name === 'end') {
    state.foundKey = true;
    state.drawerOpen = true;
    state.foundLetter = true;
    state.gaveLetter = true;
    state.ending = true;
    state.pouredTea = true;
    state.inventory = ['watch', 'key'];
    state.wrenX = 820;
    say([line('bram', 'Thank you, Wren. You carry more than letters, you know. You carry people home.')]);
  }
  hotspots = buildHotspots(state);
  // Screenshots are stills: show the whole line at once, no typewriter.
  if (dialogue.current) dialogue.current.shown = dialogue.current.text.length;
}

// ---- input: mouse, touch, and keyboard ----
function toRoom(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * W,
    y: ((e.clientY - r.top) / r.height) * H,
  };
}

function dialogueBoxHit(x, y) {
  return dialogue.active && x >= 300 && x <= 1240 && y >= 600 && y <= 696;
}

canvas.addEventListener('pointermove', (e) => {
  const { x, y } = toRoom(e);
  const hit = hitTest(hotspots, x, y);
  if (hit !== state.hovered) {
    state.hovered = hit;
    canvas.style.cursor = hit ? 'pointer' : dialogueBoxHit(x, y) ? 'pointer' : 'default';
    if (hit) sfx.hover();
  }
});

canvas.addEventListener('pointerdown', (e) => {
  unlockAudio();
  const { x, y } = toRoom(e);
  if (!started) {
    started = true;
    say([
      line('wren', 'Bram’s attic, just as the letter said. One room, one old clockmaker, one lost letter.'),
      line('bram', 'Wren! Come in out of the snow. You carry the post — do you carry answers, too?'),
    ]);
    return;
  }
  if (dialogueBoxHit(x, y)) {
    dialogue.tap();
    return;
  }
  const slot = inventoryHit(state, x, y);
  if (slot >= 0) {
    const id = state.inventory[slot];
    if (id) {
      state.selectedItem = state.selectedItem === id ? null : id;
      sfx.click();
    }
    return;
  }
  const hit = hitTest(hotspots, x, y);
  if (hit) {
    if (state.selectedItem) {
      const used = useItemOn(state, dialogue, state.selectedItem, hit, say);
      if (!used) {
        say([line('wren', `That doesn't work here. The ${state.selectedItem} belongs somewhere else.`)]);
      }
      state.selectedItem = null;
      return;
    }
    useHotspot(state, dialogue, hit, say);
    hotspots = buildHotspots(state);
    return;
  }
  // an empty click: Wren walks to the spot instead of standing still
  if (y > 440 && y < 600) {
    state.wrenTargetX = Math.max(120, Math.min(1160, x));
    sfx.click();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const visible = hotspots.filter((h) => h.visible());
    if (!visible.length) return;
    const at = visible.indexOf(state.hovered);
    state.hovered = visible[(at + 1) % visible.length];
  } else if (e.key === 'Enter' && state.hovered) {
    useHotspot(state, dialogue, state.hovered, say);
    hotspots = buildHotspots(state);
  } else if (e.key === 'Escape') {
    state.selectedItem = null;
  } else if (e.key.toLowerCase() === 'm') {
    toast(state, 'Sound ' + (unlockAudio(), 'on'));
  }
});

// ---- the loop ----
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;

  // Wren walks toward her target, then stops
  if (state.wrenTargetX !== null) {
    const dx = state.wrenTargetX - state.wrenX;
    if (Math.abs(dx) < 4) {
      state.wrenX = state.wrenTargetX;
      state.wrenTargetX = null;
    } else {
      state.wrenX += Math.sign(dx) * 260 * dt;
    }
  }
  dialogue.update(dt);

  ctx.clearRect(0, 0, W, H);
  paintRoom(ctx, state, t);
  drawBram(ctx, 940, 540, t, state);
  const walking = state.wrenTargetX !== null;
  drawWren(ctx, state.wrenX, 540, t, walking);
  drawHotspots(ctx, hotspots, state.hovered, t);
  drawInventory(ctx, state, t);
  drawDialogueBox(ctx, dialogue);
  drawToast(ctx, state);
  drawHintBar(ctx, state);
  if (!started) drawTitleCard(ctx, t);
  drawEndingCard(ctx, state, t);

  requestAnimationFrame(frame);
}

// A staged screenshot starts the game at once; a player starts by clicking.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) stageShot(shot);
requestAnimationFrame(frame);
