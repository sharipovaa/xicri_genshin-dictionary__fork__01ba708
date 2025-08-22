import { setActivePinia, createPinia } from "pinia";
import { useDictionaryStore } from "~/store/index.js";
import {
  base,
  variants,
  notes,
} from "~~/libs/search-algorithm-fixtures.mjs";

const dictionary = [...base, ...variants, ...notes];

let store;

function search(query) {
  store.updateSearchQuery(query);

  return store.searchResults;
}

beforeEach(() => {
  setActivePinia(createPinia());
  store = useDictionaryStore();
  store.dictionary = {
    "en-US": dictionary,
    "ja-JP": dictionary,
  };
  store.setLang("ja-JP");
});

test("search by pronunciation", () => {
  const results = search("shou");
  expect(results.map((r) => r.ja)).toEqual([
    // cspell:disable-next-line
    "魈",
    // cspell:disable-next-line
    "しょうがない",
  ]);
});
