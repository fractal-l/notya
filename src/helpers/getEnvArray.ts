export default function getEnvArray(name: string): string[] {
  return process.env[name]?.split(",") ?? [];
}
