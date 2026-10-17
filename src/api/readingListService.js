const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4020/api";

async function request(url, options = {}) {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function getReadingList() {
  const result = await request("/reading-list");

  if (!Array.isArray(result?.data)) {
    throw new Error("Invalid reading-list response.");
  }

  return result.data;
}

export async function addBookToShelf(bookId) {
  return request("/reading-list", {
    method: "POST",
    body: JSON.stringify({
      bookId,
      progress: 0,
    }),
  });
}

export async function removeBookFromShelf(readingListId) {
  return request(`/reading-list/${readingListId}`, {
    method: "DELETE",
  });
}

export async function updateReadingProgress(readingListId, progress) {
  const allowedProgress = [0, 25, 50, 75, 100];

  if (!allowedProgress.includes(Number(progress))) {
    throw new Error("Invalid reading progress.");
  }

  return request(`/reading-list/${readingListId}`, {
    method: "PATCH",
    body: JSON.stringify({
      progress: Number(progress),
    }),
  });
}
