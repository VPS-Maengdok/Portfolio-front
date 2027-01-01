export type Origins = {
  script: string[];
  style: string[];
  img: string[];
  font: string[];
  connect: string[];
  frame: string[];
};
export type Header = { key: string; value: string };

export const CSP_ORIGINS: Origins;
export const STATIC_SECURITY_HEADERS: Header[];
export const HSTS_HEADER: Header;
export function securityHeaders(isProduction: boolean): Header[];
export function parseOrigins(raw: string | undefined): string[];
export function backendOrigin(raw: string | undefined): string | null;
export function buildContentSecurityPolicy(options: {
  nonce: string;
  isProduction: boolean;
  extraConnect?: string[];
  extraImg?: string[];
  backend?: string | null;
  origins?: Origins;
}): string;
