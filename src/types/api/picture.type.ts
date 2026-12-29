export type Picture = {
  id: number;
  label: string | null;
  slug: string | null;
  path: string | null;
  url: string | null;
  alt: string | null;
  mimeType: string | null;
  bytesSize: number | null;
  width: number | null;
  height: number | null;
  sha256: string | null;
  createdAt: string;
};
