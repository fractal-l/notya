export default function fillTemplate(template: string, values: any[]): string {
  let index = 0;

  return template.replace(/\{\}/g, () => values[index++] ?? "");
}
