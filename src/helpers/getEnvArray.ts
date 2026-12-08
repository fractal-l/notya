export default function getEnvArray(name: string): string[] {
  return process.env[name]?.split(",").map((value) => value.trim()).filter(Boolean) ?? [];
}
