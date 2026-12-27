import { request } from './api.js';
import { state } from './state.js';

export async function renameProduct(id, title) {
  // HINT 1: we change only ONE field. Which method: PUT or PATCH?
  await request(`/${id}`, '__PATCH____', { title });

  // HINT 2: which array method returns the first matching item?
  const product = state.products._find___((item) => item.id === id);

  // HINT 3: what should the old title be replaced with?
  product.title = __title____;
}
