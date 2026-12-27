import { state } from './state.js';

export function sortByPrice() {
  // HINT 1: copy the array first. Three dots spread the items into a new array
  const copy = [__...____state.products];

  // HINT 2: which array method puts items in order?
  copy.__sort____((a, b) => {

    // HINT 3: for low to high, subtract b's price from which value?
    return _a.price_____ - b.price;
  });

  return copy;
}
