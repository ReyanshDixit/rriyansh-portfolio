export const BASE: { present: number; originalColors: boolean; background: string; finalScale: number };
export function loadLogo(url: string): Promise<{ canvas: HTMLCanvasElement; sdf: Float32Array }>;
export function frameAt(seconds: number, settings: typeof BASE): Record<string, number | number[]>;
export function createRenderer(canvas: HTMLCanvasElement): {
  setLogo(logo: Awaited<ReturnType<typeof loadLogo>>): void;
  render(frame: ReturnType<typeof frameAt>, width: number, height: number, tile: number): void;
  dispose(): void;
} | null;
