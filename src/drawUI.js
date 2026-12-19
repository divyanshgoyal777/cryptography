const r = require("raylib");
const { isInside } = require("./input");
const { drawText, measureText } = require("./renderer");

const fitText = (text, maxWidth, fontSize) => {
  if (measureText(text, fontSize) <= maxWidth) {
    return text;
  }

  const ellipsis = "...";
  let result = text;

  while (
    result.length > 0 &&
    measureText(ellipsis + result, fontSize) > maxWidth
  ) {
    result = result.slice(1);
  }

  return ellipsis + result;
};

const drawUI = function (user) {
  const input = (x, y, width, height, label, value, active) => {
    const fontSize = 18;
    const padding = 15;
    const display = fitText(value, width - padding * 2, fontSize);

    drawText(label, x, y - 25, 17, r.LIGHTGRAY);
    r.DrawRectangleRounded({ x, y, width, height }, 0.15, 8, r.DARKGRAY);
    r.DrawRectangleRoundedLines(
      { x, y, width, height },
      0.15,
      8,
      2,
      active ? r.SKYBLUE : r.GRAY,
    );
    drawText(
      display || "Click here to type...",
      x + 15,
      y + height / 2 - 10,
      18,
      value ? r.WHITE : r.GRAY,
    );
  };

  const button = (rect, label, color, mouse) => {
    const hovered = isInside(mouse, rect);

    r.DrawRectangleRounded(
      rect,
      0.2,
      10,
      hovered ? r.ColorBrightness(color, 0.25) : color,
    );
    if (hovered) r.DrawRectangleRoundedLines(rect, 0.2, 10, 2, r.WHITE);
    const textWidth = measureText(label, 19);
    drawText(
      label,
      rect.x + (rect.width - textWidth) / 2,
      rect.y + (rect.height - 19) / 2,
      19,
      r.WHITE,
    );
  };

  return {
    title: function () {
      drawText("CRYPTOGRAPHY", 80, 40, 34, r.SKYBLUE);
      drawText("Secure your messages with encryption", 80, 85, 18, r.LIGHTGRAY);
      r.DrawLine(80, 120, 820, 120, r.DARKGRAY);
    },

    inputs: function (user) {
      input(
        80,
        165,
        740,
        65,
        "YOUR MESSAGE",
        user.input,
        user.activeInput === "input",
      );

      input(
        80,
        270,
        740,
        60,
        "ENCRYPTION KEY",
        user.key,
        user.activeInput === "key",
      );
    },

    buttons: function (buttons, mouse) {
      button(buttons.encrypt, "ENCRYPT", r.GREEN, mouse);
      button(buttons.decrypt, "DECRYPT", r.BLUE, mouse);
      button(buttons.clear, "CLEAR", r.RED, mouse);
      button(buttons.copy, "COPY OUTPUT", r.SKYBLUE, mouse);
    },

    output: function () {
      drawText("OUTPUT", 80, 445, 19, r.SKYBLUE);
      r.DrawRectangleRounded(
        { x: 80, y: 480, width: 740, height: 90 },
        0.15,
        8,
        r.DARKGRAY,
      );
      r.DrawRectangleRoundedLines(
        { x: 80, y: 480, width: 740, height: 90 },
        0.15,
        8,
        1,
        r.GRAY,
      );

      const outputText = user.output
        ? fitText(user.output, 700, 17)
        : "Your result will appear here...";
      drawText(outputText, 100, 515, 17, user.output ? r.WHITE : r.LIGHTGRAY);
    },

    status: function () {
      r.DrawCircle(87, 610, 5, r.GREEN);
      drawText(user.status, 102, 600, 20, r.LIGHTGRAY);
    },
  };
};

module.exports = { drawUI };
