export function tailwindColor(variableName: string): string {
  return variableName.startsWith('mm-red') ? '#e11d48' : '#7a1fd0';
}

export function rgba(variableName: string, alpha: number): string {
  const hex = tailwindColor(variableName);
  const h = hex.replace('#', '');
  const num = parseInt(h, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
