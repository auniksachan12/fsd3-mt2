import { useState } from "react";

function EventForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Workshop",
    venue: "",
    eventDate: "",
    maxParticipants: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await onAdd({
      ...form,
      maxParticipants: Number(form.maxParticipants),
    });

    setForm({
      title: "",
      description: "",
      category: "Workshop",
      venue: "",
      eventDate: "",
      maxParticipants: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Event</h2>

      <input name="title" placeholder="Event Title"
        value={form.title} onChange={handleChange} required />

      <textarea name="description" placeholder="Description"
        value={form.description} onChange={handleChange} required />

      <select name="category" value={form.category}
        onChange={handleChange}>
        <option>Workshop</option>
        <option>Seminar</option>
        <option>Hackathon</option>
        <option>Competition</option>
      </select>

      <input name="venue" placeholder="Venue"
        value={form.venue} onChange={handleChange} required />

      <input name="eventDate" type="date"
        value={form.eventDate} onChange={handleChange} required />

      <input name="maxParticipants" type="number"
        min="1" placeholder="Maximum Participants"
        value={form.maxParticipants} onChange={handleChange} required />

      <button type="submit">Add Event</button>
    </form>
  );
}

export default EventForm;