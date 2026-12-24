import EventForm from "../components/EventForm";
import EventList from "../components/EventList";

function Events({ events, onAdd, onDelete }) {
  return (
    <div className="container">
      <EventForm onAdd={onAdd} />
      <EventList events={events} onDelete={onDelete} />
    </div>
  );
}

export default Events;