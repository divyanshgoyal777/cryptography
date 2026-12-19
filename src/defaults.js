const createDefaults = function () {
  return {
    user: function () {
      return {
        input: "",
        key: "",
        output: "",
        activeInput: "input",
        status: "Enter your message",
      };
    },

    buttons: function () {
      return {
        encrypt: { x: 80, y: 365, width: 170, height: 50 },
        decrypt: { x: 270, y: 365, width: 170, height: 50 },
        clear: { x: 460, y: 365, width: 120, height: 50 },
        copy: { x: 650, y: 590, width: 170, height: 40 },
      };
    },
  };
};

module.exports = { createDefaults };
