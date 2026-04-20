const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const fetchApi = async (path) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include'
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
};

export { API_BASE_URL };
