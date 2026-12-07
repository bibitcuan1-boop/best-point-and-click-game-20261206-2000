// The Winter Letter — hotspots: the things in the room that answer back.
// Each one has a shape, a label, a cursor, and what happens when clicked.
// A hotspot that is solved stops glowing; the room always shows three that work.

export function buildHotspots(state) {
  return [
    {
      id: 'rug',
      label: 'Rug',
      verb: 'Lift the rug',
      // the rug's lifted corner, where the key glints
      shape: { kind: 'circle', x: 452, y: 500, r: 30 },
      visible: () => !state.foundKey,
      enabled: () => true,
    },
    {
      id: 'drawer',
      label: 'Desk Drawer',
      verb: 'Open the drawer',
      shape: { kind: 'rect', x: 560, y: 330, w: 120, h: 70 },
      visible: () => true,
      enabled: () => true,
    },
    {
      id: 'teapot',
      label: 'Teapot',
      verb: 'Pour some tea',
      shape: { kind: 'circle', x: 385, y: 352, r: 40 },
      visible: () => true,
      enabled: () => !state.pouredTea,
    },
    {
      id: 'bram',
      label: 'Bram',
      verb: state.foundLetter && !state.gaveLetter ? 'Give him the letter' : 'Talk to Bram',
      shape: { kind: 'circle', x: 940, y: 430, r: 75 },
      visible: () => true,
      enabled: () => true,
    },
    {
      id: 'window',
      label: 'Window',
      verb: 'Look outside',
      shape: { kind: 'rect', x: 96, y: 84, w: 220, h: 260 },
      visible: () => true,
      enabled: () => true,
    },
    {
      id: 'bookshelf',
      label: 'Bookshelf',
      verb: 'Browse the books',
      shape: { kind: 'rect', x: 980, y: 90, w: 220, h: 330 },
      visible: () => true,
      enabled: () => true,
    },
  ];
}

export function hitTest(hotspots, x, y) {
  for (let i = hotspots.length - 1; i >= 0; i--) {
    const h = hotspots[i];
    if (!h.visible()) continue;
    const s = h.shape;
    if (s.kind === 'circle') {
      const dx = x - s.x;
      const dy = y - s.y;
      if (dx * dx + dy * dy <= s.r * s.r) return h;
    } else {
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return h;
    }
  }
  return null;
}

// Draw the glow ring and the little label chip for every visible hotspot.
// The hovered one gets a brighter ring and its verb as a tooltip.
export function drawHotspots(ctx, hotspots, hovered, t) {
  for (const h of hotspots) {
    if (!h.visible()) continue;
    const s = h.shape;
    const isHover = hovered === h;
    const pulse = 0.5 + 0.3 * Math.sin(t * 2.5);
    const cx = s.kind === 'circle' ? s.x : s.x + s.w / 2;
    const cy = s.kind === 'circle' ? s.y : s.y + s.h / 2;
    const r = s.kind === 'circle' ? s.r : Math.max(s.w, s.h) / 2;

    ctx.save();
    ctx.globalAlpha = isHover ? 0.95 : 0.45 + pulse * 0.25;
    ctx.strokeStyle = isHover ? '#ffd98a' : '#f4ead2';
    ctx.lineWidth = isHover ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, r + (isHover ? 6 : 2), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // label chip under the ring
    const label = isHover ? h.verb : h.label;
    ctx.font = '600 15px Georgia, serif';
    const tw = ctx.measureText(label).width;
    const lx = cx - tw / 2 - 10;
    const ly = cy + r + 10;
    ctx.fillStyle = 'rgba(20,12,6,0.78)';
    ctx.beginPath();
    ctx.roundRect(lx, ly, tw + 20, 24, 12);
    ctx.fill();
    ctx.strokeStyle = isHover ? '#ffd98a' : 'rgba(244,234,210,0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f4ead2';
    ctx.fillText(label, lx + 10, ly + 17);
  }
}
