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

export async function fetchCurriculumOverview(region = "Global") {
  const endpoint = `${API_BASE_URL}/api/curriculum/overview/?region=${encodeURIComponent(region)}`;

  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn("Curriculum overview API unreachable, using local fallback data:", error.message);
    return null;
  }
}

export async function fetchCurriculumCourses(region = "Global", level = "All") {
  const params = new URLSearchParams({ region, level });
  const endpoint = `${API_BASE_URL}/api/curriculum/courses/?${params.toString()}`;

  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn("Curriculum courses API unreachable, using local fallback data:", error.message);
    return null;
  }
}
export async function fetchCurriculumData(region = "Global", level = "All") {
  return fetchCurriculumCourses(region, level);
}