export default function getEnvironmentArray(name: string): string[] {
  return process.env[name]?.split(",").map(value => value.trim())
    .filter(Boolean) ?? [];
}
