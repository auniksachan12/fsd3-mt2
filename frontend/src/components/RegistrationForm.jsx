import { useState } from "react";

function RegistrationForm({ events, onRegister }) {
  const [form, setForm] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    eventId: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await onRegister(form);

    setForm({
      studentName: "",
      rollNumber: "",
      email: "",
      department: "",
      eventId: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Student Registration</h2>

      <input name="studentName" placeholder="Student Name"
        value={form.studentName} onChange={handleChange} required />

      <input name="rollNumber" placeholder="Roll Number"
        value={form.rollNumber} onChange={handleChange} required />

      <input name="email" type="email" placeholder="Email"
        value={form.email} onChange={handleChange} required />

      <input name="department" placeholder="Department"
        value={form.department} onChange={handleChange} required />

      <select name="eventId" value={form.eventId}
        onChange={handleChange} required>
        <option value="">Select Event</option>

        {events.map((event) => (
          <option key={event._id} value={event._id}>
            {event.title}
          </option>
        ))}
      </select>

      <button type="submit" disabled={!events.length}>
        Register Student
      </button>
    </form>
  );
}

export default RegistrationForm;