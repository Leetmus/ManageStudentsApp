import { useEffect, useState } from "react";

const EMPTY_STUDENT = { name: "", email: "", phoneNumber: "", course: "" };

// One form for both "add" and "edit".
// When `editingStudent` is set, the form is filled in and saves with PUT.
export default function StudentForm({ editingStudent, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY_STUDENT);
  const [saving, setSaving] = useState(false);

  // Fill the form when Edit is clicked, clear it when editing ends.
  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name ?? "",
        email: editingStudent.email ?? "",
        phoneNumber: editingStudent.phoneNumber ?? "",
        course: editingStudent.course ?? "",
      });
    } else {
      setForm(EMPTY_STUDENT);
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      if (!editingStudent) setForm(EMPTY_STUDENT);
    } finally {
      setSaving(false);
    }
  }

  const isEditing = Boolean(editingStudent);

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{isEditing ? `Edit student #${editingStudent.id}` : "Add a student"}</h2>

      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required placeholder="Jane Doe" />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="jane@example.com"
        />
      </label>

      <label>
        Phone number
        <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="555-0100" />
      </label>

      <label>
        Course
        <input name="course" value={form.course} onChange={handleChange} placeholder="Java" />
      </label>

      <div className="form-actions">
        <button type="submit" className="primary" disabled={saving}>
          {saving ? "Saving…" : isEditing ? "Save changes" : "Add student"}
        </button>
        {isEditing && (
          <button type="button" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
