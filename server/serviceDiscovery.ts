const serviceRegistry: Record<string, string> = {
  recommendation: process.env.RECOMMENDATION_SERVICE_URL || "http://127.0.0.1:4001",
};

export function resolveServiceUrl(serviceName: string): string {
  const url = serviceRegistry[serviceName];
  if (!url) throw new Error(`Service '${serviceName}' is not registered.`);
  return url.replace(/\/$/, "");
}
