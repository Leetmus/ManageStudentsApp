import { useEffect, useState } from "react";
import { createStudent, deleteStudent, getStudents, updateStudent } from "./api";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      setError("");
      setStudents(await getStudents());
    } catch (err) {
      setError(`Could not load students. Is the Spring Boot app running on port 8080? (${err.message})`);
    } finally {
      setLoading(false);
    }
  }

  // Load the list once when the page opens.
  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSave(form) {
    try {
      setError("");
      if (editingStudent) {
        await updateStudent(editingStudent.id, form);
        setEditingStudent(null);
      } else {
        await createStudent(form);
      }
      await loadStudents();
    } catch (err) {
      setError(`Could not save the student. (${err.message})`);
    }
  }

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    try {
      setError("");
      await deleteStudent(student.id);
      if (editingStudent?.id === student.id) setEditingStudent(null);
      await loadStudents();
    } catch (err) {
      setError(`Could not delete the student. (${err.message})`);
    }
  }

  // Filter on the page; the API has no search endpoint yet.
  const query = search.trim().toLowerCase();
  const visibleStudents = students.filter((s) =>
    [s.name, s.email, s.course].some((value) => value?.toLowerCase().includes(query))
  );

  return (
    <div className="page">
      <header>
        <h1>Student Manager</h1>
        <p className="muted">
          {students.length} {students.length === 1 ? "student" : "students"}
        </p>
      </header>

      {error && <div className="error">{error}</div>}

      <div className="layout">
        <StudentForm
          editingStudent={editingStudent}
          onSave={handleSave}
          onCancel={() => setEditingStudent(null)}
        />

        <section className="card list">
          <div className="list-header">
            <h2>Students</h2>
            <input
              type="search"
              placeholder="Search name, email or course"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {loading ? (
            <p className="empty">Loading…</p>
          ) : (
            <StudentTable
              students={visibleStudents}
              editingId={editingStudent?.id}
              onEdit={setEditingStudent}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </div>
  );
}
