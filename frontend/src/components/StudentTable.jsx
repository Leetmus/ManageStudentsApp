export default function StudentTable({ students, editingId, onEdit, onDelete }) {
  if (students.length === 0) {
    return <p className="empty">No students yet. Add one with the form.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Course</th>
          <th aria-label="Actions"></th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id} className={student.id === editingId ? "editing" : ""}>
            <td className="muted">{student.id}</td>
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.phoneNumber || <span className="muted">—</span>}</td>
            <td>{student.course || <span className="muted">—</span>}</td>
            <td className="row-actions">
              <button onClick={() => onEdit(student)}>Edit</button>
              <button className="danger" onClick={() => onDelete(student)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
