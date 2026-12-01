// Character skins for studio.html. The music and albums are the same for every skin.
// This studio has one character so far. With no clips in clips.js, the default skin shows its still
// with a slow "breathing" zoom; a Kling loop listed in clips.js replaces it.
//   still  = painted key art, shown when there are no clips
//   clips  = optional clips for a non-default skin (same format as clips.js)
//   fx     = default effect layout for a non-default skin (same format as effects.js)
// The Character switch only appears when there are two or more skins.
window.SKINS = {
  default: { name: "Ark Angel EV", still: "art/ev-sky-pavilion.jpg" },
};

(() => {
  const params = new URLSearchParams(location.search);
  const key = window.SKINS[params.get("skin")] && params.get("skin") !== "default" ? params.get("skin") : "default";
  const skin = window.SKINS[key];
  window.SKIN = key;
  if (key !== "default") {
    if (skin.clips && skin.clips.length) window.CLIPS = skin.clips;
    else { window.CLIPS = []; window.SKIN_STILL = skin.still; }
    if (skin.fx) window.DEFAULT_FX = skin.fx;
  } else if (!(window.CLIPS && window.CLIPS.length) && skin.still) window.SKIN_STILL = skin.still;
  const keys = Object.keys(window.SKINS);
  const panel = document.querySelector(".panel");
  if (!panel || keys.length < 2) return;
  const row = document.createElement("div");
  row.className = "row"; row.style.marginBottom = "8px";
  const label = document.createElement("span"); label.textContent = "Character"; row.append(label);
  for (const k of keys) {
    const b = document.createElement("button");
    b.textContent = window.SKINS[k].name;
    if (k === key) b.className = "on";
    b.onclick = () => {
      if (k === key) return;
      const p = new URLSearchParams(location.search);
      if (k === "default") p.delete("skin"); else p.set("skin", k);
      const q = p.toString();
      location.href = location.pathname + (q ? "?" + q : "") + location.hash;
    };
    row.append(b);
  }
  panel.prepend(row);
})();
