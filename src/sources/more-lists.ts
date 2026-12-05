// A second source of lists: the file sources/more.json, kept by hand. It names
// lists that the index at sindresorhus/awesome does not, each with the category
// it is shown under. `allOf` joins sources into one; a list named by two of
// them is read once, as the first named it.
import { readFile } from 'node:fs/promises';
import { z } from 'zod';
import { ListRef } from '../model.js';
import type { Source } from './index-list.js';

export const MORE_LISTS_FILE = 'sources/more.json';

const MoreLists = z.array(ListRef);

/** Reads the lists from text; throws, naming the file, when they are not valid. */
export function parseMoreLists(text: string, path = MORE_LISTS_FILE): ListRef[] {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch (error) {
    throw new Error(`${path} is not JSON: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
  }
  const parsed = MoreLists.safeParse(json);
  if (!parsed.success) throw new Error(`${path} is not a valid file of lists: ${parsed.error.message}`);
  return parsed.data;
}

/** The lists of a file; a missing file means there are none. */
export function fileSource(path = MORE_LISTS_FILE): Source {
  return async () => {
    let text: string;
    try {
      text = await readFile(path, 'utf8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
      throw error;
    }
    return parseMoreLists(text, path);
  };
}

/** Several sources as one, in order; a repository named again is left out. */
export function allOf(...sources: Source[]): Source {
  return async () => {
    const seen = new Set<string>();
    const lists: ListRef[] = [];
    for (const source of sources) {
      for (const ref of await source()) {
        const key = `${ref.owner}/${ref.repo}`.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        lists.push(ref);
      }
    }
    return lists;
  };
}
