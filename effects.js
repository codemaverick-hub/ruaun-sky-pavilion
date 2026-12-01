// Default effect layout for studio.html. It loads for the Ark Angel EV art (any image or clip whose
// name matches "match") until you place your own effects with E; your saved per-image layout always wins.
// "Clear" in the panel goes back to an empty layout, and deleting the saved layout
// (localStorage key "ev-fx:<name>") brings these defaults back.
//
// Positions are fractions of art/ev-sky-pavilion.png (1672x941).
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal). Glows are drawn cool (crystal / moon).
// No rain: a clear night above the clouds. "Embers" are drawn as pale cyan crystal motes.
window.DEFAULT_FX = {
  match: /ev-sky/i,
  aspect: 1672 / 941,
  fx: {
    emit: [
      { t: "steam", x: .574, y: .368, s: .7, a: .8 },   // tea cup (the still has no steam motion of its own)
      { t: "glow",  x: .078, y: .128, s: .7, a: .55 },  // wall crystal, left
      { t: "glow",  x: .890, y: .043, s: .6, a: .5 },   // wall crystal, right
      { t: "glow",  x: .075, y: .648, s: .8, a: .6 },   // crystal lamp on the books
      { t: "glow",  x: .227, y: .680, s: .55, a: .5 },  // crystal harp music box
      { t: "glow",  x: .280, y: .136, s: .7, a: .4 },   // moon
    ],
    rain: [],
  },
  settings: { dust: 26, embers: 18, snow: 0 },
  // Tu'Lia Nocturnes albums: the studio adds 80 more motes and a soft moonlight wash from above.
  metal: { settings: { dust: 30, embers: 10 }, glow: 1.15 },
};
