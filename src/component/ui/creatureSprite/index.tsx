import fs from 'node:fs';
import path from 'node:path';

const markup = fs.readFileSync(
  path.join(process.cwd(), 'public', 'illustration', 'creatures.svg'),
  'utf8',
);

export default function CreatureSprite() {
  return (
    <div
      aria-hidden="true"
      className="absolute h-0 w-0 overflow-hidden"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
