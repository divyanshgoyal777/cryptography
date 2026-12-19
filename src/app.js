const r = require("raylib");
const { drawUI } = require("./drawUI");
const { createDefaults } = require("./defaults");
const { handleMouseInput } = require("./input");

const defaults = createDefaults();
const user = defaults.user();
const buttons = defaults.buttons();
const draw = drawUI(user);

const createApp = function () {
  return {
    draw: function (font) {
      draw.title(font);
      draw.inputs(user, font);
      draw.buttons(buttons, r.GetMousePosition(), font);
      draw.output(user, font);
      draw.status(user, font);
    },

    update: function () {
      handleMouseInput(r.GetMousePosition(), user, buttons);
    },
  };
};

module.exports = { createApp };
