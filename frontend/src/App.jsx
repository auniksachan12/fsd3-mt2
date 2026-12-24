import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Registrations from "./pages/Registrations";

import RegistrationForm from "./components/RegistrationForm";

import {
  getEvents,
  addEvent,
  deleteEvent,
} from "./services/event.service";

import {
  getRegistrations,
  addRegistration,
} from "./services/registration.service";

function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  const loadData = async () => {
    const [eventData, registrationData] = await Promise.all([
      getEvents(),
      getRegistrations(),
    ]);

    setEvents(eventData);
    setRegistrations(registrationData);
  };

  useEffect(() => {
    loadData().catch((error) => alert(error.message));
  }, []);

  const handleAddEvent = async (event) => {
    try {
      await addEvent(event);
      await loadData();
      alert("Event added successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (!window.confirm("Delete this event?")) return;

      await deleteEvent(id);
      await loadData();
      alert("Event deleted successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleRegister = async (student) => {
    try {
      await addRegistration(student);
      await loadData();
      alert("Student registered successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              events={events}
              registrations={registrations}
            />
          }
        />

        <Route
          path="/events"
          element={
            <Events
              events={events}
              onAdd={handleAddEvent}
              onDelete={handleDelete}
            />
          }
        />

        <Route
          path="/register"
          element={
            <div className="container">
              <RegistrationForm
                events={events}
                onRegister={handleRegister}
              />
            </div>
          }
        />

        <Route
          path="/registrations"
          element={
            <Registrations registrations={registrations} />
          }
        />
      </Routes>

      <footer>
        <p>Campus Event Registration System</p>
        <p>Roll No: YOUR_ROLL_NUMBER | Name: YOUR_NAME</p>
      </footer>
    </>
  );
}

export default App;