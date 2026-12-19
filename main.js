const r = require("raylib");
const { initRenderer } = require("./src/renderer.js");
const { createApp } = require("./src/app.js");

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(900, 650, "Cryptography");
r.SetTargetFPS(60);

const font = r.LoadFont(
  "/Users/divyanshgoyal/workspace/projects/cryptography/resources/roboto.ttf",
);

initRenderer(font);

const app = createApp();

const main = () => {
  while (!r.WindowShouldClose()) {
    r.BeginDrawing();
    r.ClearBackground(r.Color(18, 22, 34, 255));

    app.update();
    app.draw();

    r.EndDrawing();
  }

  r.UnloadFont(font);
  r.CloseWindow();
};

main();
