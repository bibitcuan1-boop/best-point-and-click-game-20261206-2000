// The Winter Letter — dialogue: a typewriter line at the foot of the room,
// with the speaker's name, a queue, and Bram's memory of what Wren did.

export const SPEAKERS = {
  wren: { name: 'Wren', color: '#ffd98a' },
  bram: { name: 'Bram', color: '#9ecfff' },
  room: { name: '', color: '#e8ddc9' },
};

// One dialogue line: who says it, and the words.
export function line(speaker, text) {
  return { speaker, text };
}

export class Dialogue {
  constructor() {
    this.queue = [];
    this.current = null; // { speaker, text, shown }
    this.charTimer = 0;
  }

  // Replace whatever is showing with these lines, in order.
  say(lines) {
    this.queue = [...lines];
    this.current = null;
    this.advance();
  }

  // Show the next queued line, or clear the box when the queue is empty.
  advance() {
    this.current = this.queue.shift() ?? null;
    if (this.current) this.current.shown = 0;
    this.charTimer = 0;
  }

  // A click on the box: finish the line, or move to the next one.
  tap() {
    if (!this.current) return false;
    if (this.current.shown < this.current.text.length) {
      this.current.shown = this.current.text.length;
      return true;
    }
    this.advance();
    return true;
  }

  update(dt) {
    if (!this.current) return;
    this.charTimer += dt;
    const speed = 55; // characters per second
    const target = Math.min(this.current.text.length, Math.floor(this.charTimer * speed));
    if (target > this.current.shown) this.current.shown = target;
  }

  get active() {
    return this.current !== null;
  }

  get text() {
    if (!this.current) return '';
    return this.current.text.slice(0, this.current.shown);
  }

  get speaker() {
    return this.current ? this.current.speaker : 'room';
  }
}

// Bram's greeting changes with what Wren has already done — he remembers.
export function bramGreeting(state) {
  if (state.gaveLetter) return [line('bram', 'You found it, Wren. Forty winters, and the letter was in my own drawer.')];
  if (state.foundLetter) return [line('bram', 'That seal... blue wax. Is that — is that the letter?')];
  if (state.drawerOpen) return [line('bram', 'The drawer opened? Then the letter is real. It was never lost, only waiting.')];
  if (state.foundKey) return [line('bram', 'A brass key, under my rug? I hid it there when I was young and foolish.')];
  if (state.pouredTea) return [line('bram', 'Chamomile. You remember how I take it. Sit a while, Wren.')];
  if (state.metBram) return [line('bram', 'Still here, Wren? The letter... ask me about the letter.')];
  return [
    line('bram', "A letter came for me years ago, and I never read it. It's somewhere in this room."),
    line('wren', "Then I'll find it, Bram. That's what post-carriers do."),
  ];
}
