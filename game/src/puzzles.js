// The Winter Letter — the puzzle chain, solved from the story, not by
// combining everything with everything:
//   rug -> brass key -> desk drawer -> winter letter -> Bram -> ending.
// Tea is optional kindness; Bram remembers it in the ending.

import { hasItem, removeItem, takeItem } from './state.js';
import { line, bramGreeting } from './dialogue.js';
import { sfx } from './audio.js';

export function toast(state, text) {
  state.toast = text;
  state.toastUntil = performance.now() + 2600;
}

// What happens when Wren clicks a hotspot. `say` shows dialogue lines.
export function useHotspot(state, dialogue, hotspot, say) {
  const id = hotspot.id;
  if (id === 'rug') {
    if (!state.foundKey) {
      state.foundKey = true;
      takeItem(state, 'key');
      sfx.pickup();
      say([
        line('wren', 'Under the rug — a brass key! It fits the desk drawer, I bet.'),
        line('room', 'Wren pockets the brass key. The rug settles back into place.'),
      ]);
      toast(state, 'Picked up: Brass Key');
      state.wrenTargetX = 452;
    }
    return;
  }

  if (id === 'drawer') {
    if (state.drawerOpen) {
      say([line('wren', 'The drawer stands open. The letter is gone — it is with Bram now, where it belongs.')]);
      return;
    }
    if (!state.foundKey) {
      sfx.locked();
      say([
        line('wren', 'Locked. The keyhole is brass, old as the house.'),
        line('bram', 'That drawer has not opened in forty winters. The key is in this room, mind you.'),
      ]);
      return;
    }
    if (state.selectedItem === 'key' || hasItem(state, 'key')) {
      state.drawerOpen = true;
      state.foundLetter = true;
      takeItem(state, 'letter');
      sfx.unlock();
      setTimeout(() => sfx.paper(), 250);
      say([
        line('room', 'The key turns. The drawer sighs open — and there it is, sealed in blue wax.'),
        line('wren', 'The Winter Letter. Addressed to Bram, in a hand I almost recognise.'),
      ]);
      toast(state, 'Picked up: Winter Letter');
      state.wrenTargetX = 620;
      return;
    }
    return;
  }

  if (id === 'teapot') {
    if (state.pouredTea) {
      say([line('bram', 'The tea is poured, the cups are warm. Some puzzles solve themselves by waiting.')]);
      return;
    }
    state.pouredTea = true;
    takeItem(state, 'tea');
    sfx.pour();
    say([
      line('wren', 'Chamomile, the way Bram likes it. Two sugars, no fuss.'),
      line('bram', 'Ah — you remembered. Sit a while after the letter, Wren. The snow can wait.'),
    ]);
    toast(state, 'Poured a cup of tea');
    state.wrenTargetX = 385;
    return;
  }

  if (id === 'bram') {
    if (state.gaveLetter) {
      say([
        line('bram', 'Forty winters I carried that unopened letter. Thank you, Wren.'),
        line('wren', 'Any letter deserves to be read, Bram. Even the late ones.'),
      ]);
      return;
    }
    if (state.foundLetter) {
      state.gaveLetter = true;
      state.ending = true;
      removeItem(state, 'letter');
      sfx.ending();
      say([
        line('wren', 'Bram — this is yours. It was in your desk drawer all along.'),
        line('bram', 'My sister’s hand... She wrote me the winter she left. I thought I had lost her words forever.'),
        line('bram', 'Thank you, Wren. You carry more than letters, you know. You carry people home.'),
      ]);
      toast(state, 'The letter is delivered');
      state.wrenTargetX = 880;
      return;
    }
    state.metBram = true;
    sfx.click();
    say(bramGreeting(state));
    state.wrenTargetX = 880;
    return;
  }

  if (id === 'window') {
    say([
      line('wren', 'Snow over the rooftops, and the moon doing its best. No post tonight — the roads are white.'),
      line('room', 'Somewhere below, a lantern swings in the wind. The town is asleep; the room is awake.'),
    ]);
    return;
  }

  if (id === 'bookshelf') {
    say([
      line('bram', 'Those books? Clock manuals, mostly. And one very good atlas with a terrible map of the moon.'),
      line('wren', 'No letters hiding in the atlas, then. Pity — it would have been poetic.'),
    ]);
    return;
  }
}

// Using an inventory item on a hotspot (click item, then click hotspot).
export function useItemOn(state, dialogue, itemId, hotspot, say) {
  if (itemId === 'key' && hotspot.id === 'drawer' && !state.drawerOpen) {
    useHotspot(state, dialogue, hotspot, say);
    return true;
  }
  if (itemId === 'letter' && hotspot.id === 'bram' && !state.gaveLetter) {
    useHotspot(state, dialogue, hotspot, say);
    return true;
  }
  if (itemId === 'tea' && hotspot.id === 'bram') {
    if (!state.pouredTea) {
      state.pouredTea = true;
      removeItem(state, 'tea');
      say([line('bram', 'Chamomile, still warm. You are a good post-carrier, Wren.')]);
      return true;
    }
    say([line('bram', 'I have my cup already, thank you. Keep yours warm.')]);
    return true;
  }
  if (itemId === 'watch' && hotspot.id === 'bram') {
    say([
      line('wren', 'My watch says half past seven. The post never waits, but tonight it can.'),
      line('bram', 'A fine watch. It ticks the way my old clocks used to, before they learned to be tired.'),
    ]);
    return true;
  }
  return false;
}
