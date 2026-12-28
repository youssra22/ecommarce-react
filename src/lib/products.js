export const SORT_OPTIONS = [
  { value: "", label: "Featured" },
  { value: "-createdAt", label: "Newest" },
  { value: "price", label: "Price: Low to High" },
  { value: "-price", label: "Price: High to Low" },
  { value: "-ratingsAverage", label: "Top Rated" },
];

export function parsePage(value) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function filterByTitle(products, text) {
  const word = text.trim().toLowerCase();
  return products.filter(({ title }) => title.toLowerCase().includes(word));
}

export function getProductsHref(params, changes = {}, path = "/products") {
  const query = new URLSearchParams();
  const next = { ...params, page: undefined, ...changes };
  for (const key of ["q", "category", "subcategory", "sort", "page"]) {
    if (next[key]) query.set(key, next[key]);
  }
  return query.size ? `${path}?${query}` : path;
}
