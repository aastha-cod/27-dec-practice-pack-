import { state } from './state.js';

export function searchProducts(word) {
  const search = word.trim().toLowerCase();

  // HINT 1: which array method keeps only the items that pass a test?
  return state.products.___filter___((product) => {

    // HINT 2: make the title lowercase too, so "BAG" matches "bag"
    const title = product.title.___toLower Case___();

    // HINT 3: which string method checks if a text contains another text?
    return title._includes_____(search);
  });
}
