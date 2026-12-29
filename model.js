"use strict";
function makeChapters(notes, addIntro = true) {
  if (typeof notes !== "string") throw new TypeError("Expected text");
  const starts = new Map();
  for (const [i, raw] of notes.split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line) continue;
    const match = line.match(
      /^(?:\[(\d{1,4}:\d\d(?::\d\d)?)\]|(\d{1,4}:\d\d(?::\d\d)?))(?:\s+|[-–—]\s*)(.+)$/,
    );
    if (!match) throw new Error("Line " + (i + 1) + " needs a timestamp and title.");
    const parts = (match[1] || match[2]).split(":").map(Number);
    if (parts.slice(1).some((n) => n > 59))
      throw new Error("Check the time on line " + (i + 1) + ".");
    const seconds = parts.reduce((sum, n) => sum * 60 + n, 0);
    const title = match[3]
      .trim()
      .replace(/^[-–—]\s*/, "")
      .replace(/\s+/g, " ");
    if (!title) throw new Error("Add a title on line " + (i + 1) + ".");
    if (starts.has(seconds))
      throw new Error(
        "Duplicate timestamp on line " + (i + 1) + ". Choose one title for that moment.",
      );
    starts.set(seconds, title);
  }
  if (addIntro && starts.size && !starts.has(0)) starts.set(0, "Introduction");
  const pad = (n) => String(n).padStart(2, "0");
  return [...starts]
    .sort(([a], [b]) => a - b)
    .map(([time, title]) => {
      const hours = Math.floor(time / 3600);
      const minutes = Math.floor(time / 60) % 60;
      return (hours ? hours + ":" : "") + pad(minutes) + ":" + pad(time % 60) + " " + title;
    });
}
if (typeof module !== "undefined") module.exports = { makeChapters };
