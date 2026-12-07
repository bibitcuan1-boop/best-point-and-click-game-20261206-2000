// The Winter Letter — game state: flags, inventory, and the story's memory.
// Bram remembers what Wren did; every flag below is something he can mention.

export const ITEMS = {
  watch: { id: 'watch', name: 'Pocket Watch', blurb: "Wren's own watch. It still ticks." },
  key: { id: 'key', name: 'Brass Key', blurb: 'Small, warm, and hidden under the rug.' },
  letter: { id: 'letter', name: 'Winter Letter', blurb: 'Sealed with blue wax. Addressed to Bram.' },
  tea: { id: 'tea', name: 'Cup of Tea', blurb: 'Chamomile, still steaming.' },
};

export function freshState() {
  return {
    // story flags — Bram's memory lives here
    metBram: false,
    foundKey: false,
    drawerOpen: false,
    foundLetter: false,
    pouredTea: false,
    gaveLetter: false,
    ending: false,
    // what Wren carries; the strip shows at most these two at once in the cover shot
    inventory: ['watch'],
    selectedItem: null,
    // where Wren stands in the room (x in room coordinates)
    wrenX: 300,
    wrenTargetX: null,
    // which hotspot the mouse is over, for the cursor and the glow
    hovered: null,
    // a short toast line shown above the inventory strip
    toast: '',
    toastUntil: 0,
    // dialogue currently on screen, or null
    dialogue: null,
  };
}

// Add an item once; returns true when it was new.
export function takeItem(state, id) {
  if (state.inventory.includes(id)) return false;
  state.inventory.push(id);
  return true;
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function removeItem(state, id) {
  const at = state.inventory.indexOf(id);
  if (at === -1) return false;
  state.inventory.splice(at, 1);
  if (state.selectedItem === id) state.selectedItem = null;
  return true;
}
