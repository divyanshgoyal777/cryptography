const r = require("raylib");

let font = null;

const initRenderer = (customFont) => {
  font = customFont;
};

const drawText = (text, x, y, size, color, spacing = 0) => {
  r.DrawTextEx(font, text, { x, y }, size, spacing, color);
};

const measureText = (text, size, spacing = 0) => {
  return r.MeasureTextEx(font, text, size, spacing).x;
};

module.exports = {
  initRenderer,
  drawText,
  measureText,
};
