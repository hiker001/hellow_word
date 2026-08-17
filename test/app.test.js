const test = require("node:test");
const assert = require("node:assert");
const { createApp } = require("../app");

function listen(app) {
  return new Promise((resolve) => {
    const server = app.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, base: `http://127.0.0.1:${port}` });
    });
  });
}

test("GET /api/health returns ok", async () => {
  const { server, base } = await listen(createApp());
  try {
    const res = await fetch(`${base}/api/health`);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.strictEqual(body.status, "ok");
  } finally {
    server.close();
  }
});

test("GET /api/hello defaults to World", async () => {
  const { server, base } = await listen(createApp());
  try {
    const res = await fetch(`${base}/api/hello`);
    const body = await res.json();
    assert.strictEqual(body.message, "Hello, World!");
  } finally {
    server.close();
  }
});

test("GET /api/hello honors name query", async () => {
  const { server, base } = await listen(createApp());
  try {
    const res = await fetch(`${base}/api/hello?name=Cursor`);
    const body = await res.json();
    assert.strictEqual(body.message, "Hello, Cursor!");
  } finally {
    server.close();
  }
});

test("GET / serves the HTML page", async () => {
  const { server, base } = await listen(createApp());
  try {
    const res = await fetch(`${base}/`);
    assert.strictEqual(res.status, 200);
    const html = await res.text();
    assert.match(html, /hellow_word/);
  } finally {
    server.close();
  }
});
