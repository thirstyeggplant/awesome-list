import { describe, expect, it } from 'vitest';
import type { ListRef } from '../src/model.js';
import { allOf, fileSource, parseMoreLists } from '../src/sources/more-lists.js';

const ref = (owner: string, repo: string, category: string | null = null): ListRef => ({
  owner, repo, category, subcategory: null, nameInIndex: null, sourceDescription: null,
});

describe('more lists', () => {
  it('reads the lists of the file and refuses one that is not valid', () => {
    expect(parseMoreLists(JSON.stringify([ref('example-owner', 'awesome-kettles', 'Miscellaneous')])))
      .toEqual([ref('example-owner', 'awesome-kettles', 'Miscellaneous')]);
    expect(() => parseMoreLists('not json', 'a.json')).toThrow(/a\.json is not JSON/);
    expect(() => parseMoreLists('[{"owner":""}]', 'a.json')).toThrow(/a\.json is not a valid file of lists/);
  });

  it('gives no lists for a file that is not there', async () => {
    expect(await fileSource('test/fixtures/no-such-file.json')()).toEqual([]);
  });

  it('the file in the repository is valid and names every list once', async () => {
    const lists = await fileSource()();
    expect(lists.length).toBeGreaterThan(0);
    const names = lists.map((l) => `${l.owner}/${l.repo}`.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
  });

  it('joins sources in order and reads a repository named twice as the first named it', async () => {
    const first = () => Promise.resolve([ref('example-owner', 'awesome-toast', 'Platforms')]);
    const second = () => Promise.resolve([ref('Example-Owner', 'Awesome-Toast', 'Miscellaneous'), ref('example-owner', 'awesome-jam')]);
    expect(await allOf(first, second)()).toEqual([ref('example-owner', 'awesome-toast', 'Platforms'), ref('example-owner', 'awesome-jam')]);
  });
});
