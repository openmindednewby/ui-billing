import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

const PRODUCT_WORDS = /finreg|merchant|\blead(s)?\b|\bdeal(s)?\b|zygos/i;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

describe('uiBilling_NoBrandText', () => {
  it('with every package source file read, finds no product or client word', () => {
    const files = sourceFiles(__dirname);

    const offenders = files.filter((file) => PRODUCT_WORDS.test(readFileSync(file, 'utf8')));

    expect({ scanned: files.length > 10, offenders }).toEqual({ scanned: true, offenders: [] });
  });
});
