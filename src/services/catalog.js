import { cacheLife } from "next/cache";
import { apiRequest, apiRequestAll, apiRequestOne } from "./api";

const MENU_SLUGS = [
  "electronics",
  "women's-fashion",
  "men's-fashion",
  "beauty-and-health",
];

export async function getCategories() {
  "use cache";
  cacheLife("hours");

  const { data } = await apiRequest("/api/v1/categories");
  return data;
}

export async function getCategory(id) {
  "use cache";
  cacheLife("hours");

  return apiRequestOne("/api/v1/categories", id);
}

export async function getSubcategories() {
  "use cache";
  cacheLife("hours");

  return apiRequestAll("/api/v1/subcategories");
}

export async function getSubcategory(id) {
  "use cache";
  cacheLife("hours");

  return apiRequestOne("/api/v1/subcategories", id);
}

export async function getBrands() {
  "use cache";
  cacheLife("hours");

  return apiRequestAll("/api/v1/brands");
}

export async function getBrand(id) {
  "use cache";
  cacheLife("hours");

  return apiRequestOne("/api/v1/brands", id);
}

export async function getMenuCategories() {
  "use cache";

  try {
    const categories = await getCategories();
    cacheLife("hours");
    return MENU_SLUGS.map((slug) =>
      categories.find((category) => category.slug === slug),
    )
      .filter(Boolean)
      .map(({ _id, name }) => ({ id: _id, name }));
  } catch {
    cacheLife("minutes");
    return [];
  }
}
