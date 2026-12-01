// Background clip sequence for studio.html. It plays top to bottom, then starts over.
// "repeat" = how many times that clip plays before moving on (each loop is 5 s).
// Clips that don't exist yet are skipped. You can also drop several clips on the page at once.
// Seconds of crossfade between clips, to hide small mismatches at the joins (0 = hard cut).
// Check the joins with:  python check-clips.py
window.CLIP_XFADE = 0.4;
// No Kling loop yet (credits run low until the Pro plan renews around 2026-12-20).
// While this list is empty, skins.js shows the still art/ev-sky-pavilion.jpg with a slow breathing zoom.
// When a loop exists, list it here and the still stops showing:
//   { src: "art/ev-sky-pavilion-loop.mp4", repeat: 1 },
window.CLIPS = [];
