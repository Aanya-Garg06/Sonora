import test from "node:test";
import assert from "node:assert/strict";
import { rateLimit } from "../server/rateLimit.js";

test("rate limiter allows requests up to the configured maximum", () => {
  const middleware = rateLimit({ windowMs: 60_000, max: 1, keyPrefix: "test-allow" });
  let nextCalls = 0;
  const response = {
    headers: {} as Record<string, string>,
    statusCode: 200,
    body: undefined as unknown,
    setHeader(name: string, value: string) { this.headers[name] = value; return this; },
    status(code: number) { this.statusCode = code; return this; },
    json(body: unknown) { this.body = body; return this; },
  };
  const request = { ip: "127.0.0.101", socket: { remoteAddress: "127.0.0.101" } };

  middleware(request as never, response as never, () => { nextCalls += 1; });
  assert.equal(nextCalls, 1);
  assert.equal(response.statusCode, 200);

  middleware(request as never, response as never, () => { nextCalls += 1; });
  assert.equal(nextCalls, 1);
  assert.equal(response.statusCode, 429);
  assert.equal((response.body as { error: string }).error, "Too many requests. Please try again shortly.");
});
