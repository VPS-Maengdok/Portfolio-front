import fs from 'node:fs';
import path from 'node:path';
import { headers } from 'next/headers';

const markup = fs.readFileSync(
  path.join(process.cwd(), 'public', 'illustration', 'creatures.svg'),
  'utf8',
);

export default async function CreatureSprite() {
  const nonce = (await headers()).get('x-nonce');
  const html = nonce
    ? markup.replaceAll('<style>', `<style nonce="${nonce}">`)
    : markup;

  return (
    <div
      aria-hidden="true"
      suppressHydrationWarning
      className="absolute h-0 w-0 overflow-hidden"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
