export default function fillTemplate(template: string, values: readonly (string | number)[]): string {
  let index = 0;

  return template.replace(/\{\}/g, () => {
    const value = values[index++];

    if (value === undefined) {
      throw new Error(`Not enough values for template: ${template}`);
    }

    return String(value);
  });
}
