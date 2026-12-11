import { createClient, type RedisClientType } from "redis";

type CacheEntry = { value: string; expiresAt: number };
const memoryCache = new Map<string, CacheEntry>();
let redisClient: RedisClientType | null = null;
let redisReady = false;

export async function initCache(): Promise<void> {
  const url = (process.env.REDIS_URL || "").trim();
  if (!url) {
    console.log("[Sonora Cache] Redis not configured; using in-memory cache.");
    return;
  }
  try {
    const client = createClient({
      url,
      socket: { connectTimeout: 2000, reconnectStrategy: () => false },
    });
    client.on("ready", () => { redisReady = true; });
    client.on("error", (error) => {
      redisReady = false;
      console.warn("[Sonora Cache] Redis error:", error.message);
    });
    await client.connect();
    redisClient = client;
    redisReady = true;
    console.log("[Sonora Cache] Connected to Redis.");
  } catch (error) {
    redisReady = false;
    console.warn("[Sonora Cache] Redis unavailable; using in-memory cache:", error instanceof Error ? error.message : error);
  }
}

export async function getCache(key: string): Promise<string | null> {
  if (redisClient && redisReady) {
    try { return await redisClient.get(key); } catch { /* fall through to memory */ }
  }
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt < Date.now()) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value;
}

export async function setCache(key: string, value: string, ttlSeconds = 60): Promise<void> {
  if (redisClient && redisReady) {
    try {
      await redisClient.set(key, value, { EX: ttlSeconds });
      return;
    } catch { /* use memory fallback */ }
  }
  memoryCache.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
}

export async function clearCache(prefix = ""): Promise<void> {
  for (const key of memoryCache.keys()) {
    if (!prefix || key.startsWith(prefix)) memoryCache.delete(key);
  }
  if (redisClient && redisReady) {
    try {
      const keys = await redisClient.keys(prefix ? `${prefix}*` : "*");
      if (keys.length) await redisClient.del(keys);
    } catch { /* cache invalidation is best-effort */ }
  }
}
