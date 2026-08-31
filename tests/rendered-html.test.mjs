import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the workflow scope builder", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Workflow Scope Builder \| Allure Labs<\/title>/i);
  assert.match(html, /Turn a messy workflow idea into a clear first build\./);
  assert.match(html, /Nothing you enter is sent or saved\./);
  assert.match(html, /Five questions\. No technical terms\./);
  assert.match(html, /Start a scope conversation/);
  assert.match(html, /Planning estimate, not a quote\./);
  assert.match(html, /workflow-scope-builder\/issues\/new/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("keeps the initial form safe and bounded", async () => {
  const response = await render();
  const html = await response.text();
  assert.match(html, /Made-up test information/);
  assert.match(html, /The owner reviews every result/);
  assert.match(html, /It is not an order or payment\./);
  assert.doesNotMatch(html, /customer name|email address/i);
});
