// All calls to the Spring Boot API live here.
// "/students" is forwarded to http://localhost:8080 by the proxy in vite.config.js.
const BASE_URL = "/students";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }

  // DELETE returns an empty body, so only parse JSON when there is some.
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export function getStudents() {
  return request(BASE_URL);
}

export function createStudent(student) {
  return request(BASE_URL, { method: "POST", body: JSON.stringify(student) });
}

export function updateStudent(id, student) {
  return request(`${BASE_URL}/${id}`, { method: "PUT", body: JSON.stringify(student) });
}

export function deleteStudent(id) {
  return request(`${BASE_URL}/${id}`, { method: "DELETE" });
}
