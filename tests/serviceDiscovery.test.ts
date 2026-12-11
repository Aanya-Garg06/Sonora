import test from "node:test";
import assert from "node:assert/strict";
import { resolveServiceUrl } from "../server/serviceDiscovery.js";

test("recommendation service resolves to the local development endpoint by default", () => {
  assert.equal(resolveServiceUrl("recommendation"), "http://127.0.0.1:4001");
});

test("unknown service names fail clearly", () => {
  assert.throws(() => resolveServiceUrl("missing-service"), /not registered/);
});
