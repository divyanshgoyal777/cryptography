const r = require("raylib");
const { encrypt, decrypt } = require("./cryptography/program");

const isInside = (mouse, rect) => {
  return (
    mouse.x >= rect.x &&
    mouse.x <= rect.x + rect.width &&
    mouse.y >= rect.y &&
    mouse.y <= rect.y + rect.height
  );
};

const isValidCharacter = (key) => {
  return key >= 32 && key <= 126;
};

const handleCharacterInput = (user, field) => {
  let key = r.GetCharPressed();

  while (key > 0) {
    if (isValidCharacter(key)) {
      user[field] += String.fromCharCode(key);
    }

    key = r.GetCharPressed();
  }
};

const handleBackspace = (user, field) => {
  user.backspaceTimer = (user.backspaceTimer || 0) - r.GetFrameTime();

  if (r.IsKeyDown(r.KEY_BACKSPACE)) {
    if (user.backspaceTimer <= 0) {
      user[field] = user[field].slice(0, -1);
      user.backspaceTimer = 0.1;
    }
  } else {
    user.backspaceTimer = 0;
  }
};

const handleTextInput = (user) => {
  const field = user.activeInput;

  handleCharacterInput(user, field);
  handleBackspace(user, field);
};

const performEncryption = (mouse, buttons, user) => {
  if (isInside(mouse, buttons.encrypt)) {
    if (user.input && user.key) {
      user.output = encrypt(user.input, user.key);
      user.status = "Message encrypted successfully!";
    } else {
      user.status = "Enter message and encryption key!";
    }
  }
};

const performDecryption = (mouse, buttons, user) => {
  if (isInside(mouse, buttons.decrypt)) {
    if (user.input && user.key) {
      user.output = decrypt(user.input, user.key);
      user.status = "Message decrypted successfully!";
    } else {
      user.status = "Enter encrypted text and key!";
    }
  }
};

const performClear = (mouse, buttons, user) => {
  if (isInside(mouse, buttons.clear)) {
    user.input = "";
    user.key = "";
    user.output = "";
    user.status = "Fields cleared!";
  }
};

const setCursorToPointer = (mouse, buttons) => {
  const isHoveringButton =
    isInside(mouse, buttons.encrypt) ||
    isInside(mouse, buttons.decrypt) ||
    isInside(mouse, buttons.copy) ||
    isInside(mouse, buttons.clear);

  const isHoveringInput =
    isInside(mouse, { x: 80, y: 155, width: 740, height: 65 }) ||
    isInside(mouse, { x: 80, y: 265, width: 740, height: 55 });

  if (isHoveringButton || isHoveringInput) {
    r.SetMouseCursor(r.MOUSE_CURSOR_POINTING_HAND);
  } else {
    r.SetMouseCursor(r.MOUSE_CURSOR_DEFAULT);
  }
};

const handlePasteText = (user) => {
  const paste =
    (r.IsKeyDown(r.KEY_LEFT_SUPER) || r.IsKeyDown(r.KEY_RIGHT_SUPER)) &&
    r.IsKeyPressed(r.KEY_V);

  if (paste && user.activeInput) {
    const clipboard = r.GetClipboardText() || "";

    if (user.activeInput === "input") {
      user.input += clipboard;
    } else if (user.activeInput === "key") {
      user.key += clipboard;
    }
  }
};

const handleMouseInput = (mouse, user, buttons) => {
  setCursorToPointer(mouse, buttons);

  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    if (isInside(mouse, { x: 80, y: 155, width: 740, height: 65 })) {
      user.activeInput = "input";
    }

    if (isInside(mouse, { x: 80, y: 265, width: 740, height: 55 })) {
      user.activeInput = "key";
    }

    if (isInside(mouse, buttons.copy)) {
      r.SetClipboardText(user.output);
      user.status = "Output copied to clipboard!";
    }

    performEncryption(mouse, buttons, user);
    performDecryption(mouse, buttons, user);
    performClear(mouse, buttons, user);
  }

  handlePasteText(user);

  if (user.activeInput === "input" || user.activeInput === "key") {
    handleTextInput(user);
  }
};

module.exports = { isInside, handleTextInput, handleMouseInput };
