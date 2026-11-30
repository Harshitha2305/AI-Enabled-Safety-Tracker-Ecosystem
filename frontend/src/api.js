
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || ""
).replace(/\/+$/, "");

export const apiFetch = (endpoint, options = {}) => {
  const path = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  return fetch(`${API_BASE_URL}${path}`, options);
};

export const resolveMediaUrl = (url) => {
  if (!url) return "";

  // Preserve absolute URLs and browser-generated URLs.
  if (
    /^(https?:)?\/\//i.test(url) ||
    url.startsWith("data:") ||
    url.startsWith("blob:")
  ) {
    return url;
  }

  const path = url.startsWith("/") ? url : `/${url}`;

  return `${API_BASE_URL}${path}`;
};
