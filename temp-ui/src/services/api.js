const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export async function fetchHomeOverview(region = "Global") {
  const endpoint = `${API_BASE_URL}/api/public/home/?region=${encodeURIComponent(region)}`;

  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn("Backend API unreachable, using local fallback data:", error.message);
    return null;
  }
}