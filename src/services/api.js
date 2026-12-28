const BASE_URL = process.env.API_BASE_URL ?? "https://ecommerce.routemisr.com";

const DEFAULT_MESSAGE = "Something went wrong. Please try again.";

class ApiError extends Error {
  constructor(status, message, field) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.field = field;
  }
}

function getErrorMessage(body) {
  return body?.errors?.msg?.trim() || body?.message || DEFAULT_MESSAGE;
}

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.token = token;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body && JSON.stringify(body),
    });
  } catch (cause) {
    console.error(`${method} ${path} failed`, cause);
    throw new ApiError(0, "Could not reach the store. Please try again.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, getErrorMessage(data), data?.errors?.param);
  }
  return data;
}

export async function apiRequestOne(path, id) {
  try {
    const { data } = await apiRequest(`${path}/${encodeURIComponent(id)}`);
    return data;
  } catch (error) {
    if (error.status === 400 || error.status === 404) return null;
    throw error;
  }
}

export async function apiRequestAll(path, filters) {
  const loadPage = (page) => {
    const query = new URLSearchParams(filters);
    query.set("limit", 40);
    query.set("page", page);
    return apiRequest(`${path}?${query}`);
  };

  const first = await loadPage(1);
  const otherPages = [];
  for (let page = 2; page <= first.metadata.numberOfPages; page++) {
    otherPages.push(loadPage(page));
  }
  const rest = await Promise.all(otherPages);

  return [first, ...rest].flatMap(({ data }) => data);
}
