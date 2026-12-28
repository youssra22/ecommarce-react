import { cacheLife } from "next/cache";
import { filterByTitle } from "@/lib/products";
import { apiRequest, apiRequestAll, apiRequestOne } from "./api";

export const PRODUCTS_PER_PAGE = 20;

function getQuery(options) {
  const entries = Object.entries(options).filter(([, value]) => value);
  return new URLSearchParams(entries);
}

export async function getProducts({ page = 1, ...filters } = {}) {
  "use cache";
  cacheLife("minutes");

  const query = getQuery({ ...filters, page, limit: PRODUCTS_PER_PAGE });
  const { results, metadata, data } = await apiRequest(`/api/v1/products?${query}`);
  return { products: data, total: results, pageCount: metadata.numberOfPages };
}

async function getAllProducts(sort) {
  "use cache";
  cacheLife("minutes");

  return apiRequestAll("/api/v1/products", getQuery({ sort }));
}

export async function searchProducts({ text, page, sort }) {
  const found = filterByTitle(await getAllProducts(sort), text);
  const start = (page - 1) * PRODUCTS_PER_PAGE;

  return {
    products: found.slice(start, start + PRODUCTS_PER_PAGE),
    total: found.length,
    pageCount: Math.ceil(found.length / PRODUCTS_PER_PAGE),
  };
}

export async function getProduct(id) {
  "use cache";
  cacheLife("minutes");

  return apiRequestOne("/api/v1/products", id);
}

export async function getProductReviews(id) {
  "use cache";
  cacheLife("minutes");

  return apiRequestAll(`/api/v1/products/${encodeURIComponent(id)}/reviews`);
}
