// The Winter Letter — the painted room: Bram's attic study at dusk.
// Everything is drawn in code: layered washes, a snowy window, a rug, a desk
// with a locked drawer, a bookshelf, and the warm lamp that holds the scene.

const W = 1280;
const H = 720;

function wash(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

// A soft radial glow, for lamplight and the fireplace of the window moon.
function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}

function plankFloor(ctx) {
  wash(ctx, 0, 440, W, 280, '#5a3d26');
  for (let i = 0; i < 9; i++) {
    const y = 448 + i * 27;
    ctx.strokeStyle = 'rgba(30,16,8,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
    // grain: a few short darker strokes per plank
    ctx.strokeStyle = 'rgba(40,22,10,0.25)';
    ctx.lineWidth = 1;
    for (let s = 0; s < 6; s++) {
      const gx = ((i * 173 + s * 211) % 1200) + 20;
      ctx.beginPath();
      ctx.moveTo(gx, y + 8);
      ctx.lineTo(gx + 60, y + 8);
      ctx.stroke();
    }
  }
  // a rug in the middle of the floor, where the key hides
  ctx.fillStyle = '#7a2e2e';
  roundRect(ctx, 430, 480, 420, 110, 18);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  roundRect(ctx, 446, 494, 388, 82, 12);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(217,164,65,0.5)';
  ctx.lineWidth = 2;
  roundRect(ctx, 466, 508, 348, 54, 8);
  ctx.stroke();
  // rug fringe
  ctx.strokeStyle = '#e8ddc9';
  ctx.lineWidth = 2;
  for (let fx = 440; fx < 840; fx += 14) {
    ctx.beginPath(); ctx.moveTo(fx, 480); ctx.lineTo(fx, 468); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx, 590); ctx.lineTo(fx, 602); ctx.stroke();
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function snowyWindow(ctx, t) {
  // frame
  ctx.fillStyle = '#3a2417';
  roundRect(ctx, 96, 84, 220, 260, 8);
  ctx.fill();
  // night sky
  const sky = ctx.createLinearGradient(0, 96, 0, 332);
  sky.addColorStop(0, '#1c2b4a');
  sky.addColorStop(1, '#4a5f8a');
  ctx.fillStyle = sky;
  ctx.fillRect(110, 98, 192, 232);
  // moon
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath(); ctx.arc(258, 140, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(244,234,210,0.25)';
  ctx.beginPath(); ctx.arc(258, 140, 40, 0, Math.PI * 2); ctx.fill();
  // drifting snow, seeded by time so it never waits on the player
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 26; i++) {
    const sx = 112 + ((i * 47 + t * 12) % 188);
    const sy = 100 + ((i * 89 + t * 34) % 226);
    ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  // rooftops below
  ctx.fillStyle = '#232c42';
  ctx.beginPath();
  ctx.moveTo(110, 330); ctx.lineTo(180, 268); ctx.lineTo(250, 330); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(220, 330); ctx.lineTo(272, 286); ctx.lineTo(302, 330); ctx.closePath(); ctx.fill();
  // muntins
  ctx.fillStyle = '#3a2417';
  ctx.fillRect(202, 98, 8, 232);
  ctx.fillRect(110, 210, 192, 8);
  // sill
  ctx.fillStyle = '#2c1a10';
  ctx.fillRect(88, 340, 236, 14);
}

function bookshelf(ctx) {
  ctx.fillStyle = '#4a2f1d';
  roundRect(ctx, 980, 90, 220, 330, 6);
  ctx.fill();
  const colors = ['#8a4a3a', '#3a5a4a', '#a67c3a', '#5a4a7a', '#7a2e2e', '#2e5a7a', '#96683a'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const y = 118 + shelf * 104;
    for (let b = 0; b < 9; b++) {
      const bx = 994 + b * 22;
      const bh = 62 + ((b * 13 + shelf * 29) % 22);
      ctx.fillStyle = colors[(b + shelf * 3) % colors.length];
      ctx.fillRect(bx, y + 78 - bh, 18, bh);
      ctx.fillStyle = 'rgba(232,221,201,0.5)';
      ctx.fillRect(bx + 3, y + 78 - bh + 8, 12, 3);
    }
    ctx.fillStyle = '#33200f';
    ctx.fillRect(990, y + 78, 200, 8);
  }
  // a small clock on top of the shelf
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(1090, 76, 18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath(); ctx.arc(1090, 76, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c1a10';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(1090, 76); ctx.lineTo(1090, 66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1090, 76); ctx.lineTo(1098, 79); ctx.stroke();
}

function deskWithDrawer(ctx, state) {
  // desk body
  ctx.fillStyle = '#6b4423';
  roundRect(ctx, 470, 300, 300, 130, 6);
  ctx.fill();
  ctx.fillStyle = '#7d5230';
  ctx.fillRect(470, 300, 300, 10);
  // legs
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(482, 430, 16, 50);
  ctx.fillRect(742, 430, 16, 50);
  // the drawer front — the heart of the puzzle
  const open = state.drawerOpen;
  ctx.fillStyle = open ? '#8a5a34' : '#5a3a20';
  roundRect(ctx, 560, 330, 120, 70, 4);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  roundRect(ctx, 560, 330, 120, 70, 4);
  ctx.stroke();
  if (open) {
    // drawer slid out, letter glowing inside
    ctx.fillStyle = '#3a2417';
    ctx.fillRect(560, 400, 120, 34);
    ctx.fillStyle = '#f4ead2';
    ctx.save();
    ctx.translate(620, 416);
    ctx.rotate(-0.06);
    ctx.fillRect(-34, -12, 68, 24);
    ctx.fillStyle = '#3a5a9a';
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else {
    // brass keyhole
    ctx.fillStyle = '#d9a441';
    ctx.beginPath(); ctx.arc(620, 365, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c1a10';
    ctx.beginPath(); ctx.arc(620, 363, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(618, 365, 4, 8);
  }
  // inkwell, quill and a stack of paper on the desk
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath(); ctx.arc(500, 296, 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8ddc9';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(506, 292); ctx.quadraticCurveTo(526, 272, 544, 276); ctx.stroke();
  ctx.fillStyle = '#efe6cf';
  ctx.fillRect(690, 288, 52, 14);
  ctx.fillStyle = '#e2d5b5';
  ctx.fillRect(694, 276, 52, 14);
  // desk lamp, lit
  ctx.strokeStyle = '#2c1a10';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(736, 300); ctx.lineTo(736, 238); ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.moveTo(716, 242); ctx.lineTo(756, 242); ctx.lineTo(748, 216); ctx.lineTo(724, 216); ctx.closePath(); ctx.fill();
  glow(ctx, 736, 270, 120, 'rgba(255,200,110,0.55)', 0.5);
}

function sideTableWithTeapot(ctx, state) {
  ctx.fillStyle = '#4a2f1d';
  roundRect(ctx, 330, 370, 110, 16, 4);
  ctx.fill();
  ctx.fillStyle = '#3a2417';
  ctx.fillRect(340, 386, 10, 94);
  ctx.fillRect(420, 386, 10, 94);
  // teapot: round body, spout, handle, lid
  ctx.fillStyle = '#5a7a9a';
  ctx.beginPath(); ctx.ellipse(385, 352, 34, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(352, 348); ctx.quadraticCurveTo(330, 338, 336, 322); ctx.quadraticCurveTo(344, 336, 354, 338); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5a7a9a';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(420, 350, 12, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = '#4a6a8a';
  ctx.beginPath(); ctx.ellipse(385, 332, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(385, 326, 4, 0, Math.PI * 2); ctx.fill();
  if (state.pouredTea) {
    // steam curls when the tea is poured
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(385, 318); ctx.quadraticCurveTo(378, 300, 386, 286); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(394, 318); ctx.quadraticCurveTo(400, 302, 393, 288); ctx.stroke();
  }
  // two cups
  ctx.fillStyle = '#e8ddc9';
  roundRect(ctx, 342, 362, 18, 10, 3); ctx.fill();
  roundRect(ctx, 412, 362, 18, 10, 3); ctx.fill();
}

function portraitAndWall(ctx) {
  // wall wash
  const wall = ctx.createLinearGradient(0, 0, 0, 440);
  wall.addColorStop(0, '#8a6a4a');
  wall.addColorStop(1, '#6b4a2e');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 440);
  // wainscot
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(0, 420, W, 20);
  // framed portrait of a younger Bram with a letter
  ctx.fillStyle = '#d9a441';
  roundRect(ctx, 700, 96, 120, 150, 6);
  ctx.fill();
  ctx.fillStyle = '#2e4a5a';
  ctx.fillRect(710, 106, 100, 130);
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(760, 150, 20, 0, Math.PI * 2); ctx.fill();
  // shoulders and a letter in hand, so the portrait reads as a person
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.moveTo(730, 236); ctx.quadraticCurveTo(760, 176, 790, 236);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f4ead2';
  ctx.fillRect(738, 196, 44, 30);
  ctx.fillStyle = '#3a5a9a';
  ctx.beginPath(); ctx.arc(760, 211, 6, 0, Math.PI * 2); ctx.fill();
  // hanging lamp above the desk
  ctx.strokeStyle = '#2c1a10';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(620, 0); ctx.lineTo(620, 60); ctx.stroke();
  glow(ctx, 620, 92, 90, 'rgba(255,200,110,0.5)', 0.45);
}

// The key glints under the rug's lifted corner until Wren takes it.
function rugCornerKey(ctx, state, t) {
  if (state.foundKey) return;
  // lifted rug corner
  ctx.fillStyle = '#5e2222';
  ctx.beginPath();
  ctx.moveTo(430, 480); ctx.lineTo(470, 480); ctx.lineTo(452, 506); ctx.lineTo(430, 506);
  ctx.closePath(); ctx.fill();
  const glint = 0.6 + 0.4 * Math.sin(t * 3);
  ctx.globalAlpha = glint;
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(452, 492, 5, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(444, 492); ctx.lineTo(460, 492); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(452, 484); ctx.lineTo(452, 500); ctx.stroke();
}

export function paintRoom(ctx, state, t) {
  portraitAndWall(ctx);
  snowyWindow(ctx, t);
  bookshelf(ctx);
  plankFloor(ctx);
  rugCornerKey(ctx, state, t);
  sideTableWithTeapot(ctx, state);
  deskWithDrawer(ctx, state);
  // vignette: the room's edges fall into dusk
  const v = ctx.createRadialGradient(640, 360, 260, 640, 360, 760);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(10,6,3,0.5)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
