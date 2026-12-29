export const CSP_ORIGINS = {
  script: [],
  style: [],
  img: ['https://back.maengdok.fr'],
  font: [],
  connect: ['https://back.maengdok.fr'],
  frame: [],
};

export const STATIC_SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value:
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

export const HSTS_HEADER = {
  key: 'Strict-Transport-Security',
  value: 'max-age=31536000',
};

export function securityHeaders(isProduction) {
  return isProduction
    ? [...STATIC_SECURITY_HEADERS, HSTS_HEADER]
    : STATIC_SECURITY_HEADERS;
}

export function parseOrigins(raw) {
  return (raw || '')
    .split(',')
    .map((value) => value.trim())
    .filter((value) => /^(https?|wss?):\/\/[^\s;,'*]+$/.test(value));
}

export function buildContentSecurityPolicy({
  nonce,
  isProduction,
  extraConnect = [],
  extraImg = [],
  origins = CSP_ORIGINS,
}) {
  const imgExtras = isProduction
    ? extraImg.filter((origin) => origin.startsWith('https://'))
    : extraImg;
  const scriptDev = isProduction ? [] : ["'unsafe-eval'"];
  const styleElem = isProduction
    ? ["'self'", `'nonce-${nonce}'`, ...origins.style]
    : ["'self'", "'unsafe-inline'", ...origins.style];
  const directives = {
    'default-src': ["'self'"],
    'script-src': [
      "'self'",
      `'nonce-${nonce}'`,
      "'strict-dynamic'",
      ...scriptDev,
      ...origins.script,
    ],
    'style-src': ["'self'", ...origins.style],
    'style-src-elem': styleElem,
    'style-src-attr': ["'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'blob:', ...origins.img, ...imgExtras],
    'font-src': ["'self'", ...origins.font],
    'connect-src': ["'self'", ...origins.connect, ...extraConnect],
    'frame-src': origins.frame.length > 0 ? origins.frame : ["'none'"],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
    'manifest-src': ["'self'"],
    'worker-src': ["'self'", 'blob:'],
  };

  const parts = Object.entries(directives).map(
    ([name, values]) => `${name} ${values.join(' ')}`,
  );
  if (isProduction) parts.push('upgrade-insecure-requests');
  return parts.join('; ');
}
