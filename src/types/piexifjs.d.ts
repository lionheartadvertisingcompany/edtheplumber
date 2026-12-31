declare module "piexifjs" {
  export const ImageIFD: Record<string, number>;
  export const ExifIFD: Record<string, number>;
  export const GPSIFD: Record<string, number>;
  export function dump(exifObj: Record<string, unknown>): string;
  export function insert(exifBytes: string, jpegBinary: string): string;
  export function load(jpegBinary: string): Record<string, Record<string, unknown>>;
}
