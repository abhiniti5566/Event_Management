import { useState } from "react";
import EventForm from "./components/EventForm";
import EventList from "./components/EventList";
import "./App.css";

function App() {

  // Store events temporarily
  const [events, setEvents] = useState([]);

  // Add new event
  const addEvent = (newEvent) => {
    setEvents([...events, newEvent]);
  };

  // Delete event
  const deleteEvent = (index) => {
    const updatedEvents = events.filter(
      (_, i) => i !== index
    );

    setEvents(updatedEvents);
  };

  return (
    <div>

      {/* Navigation Bar */}
      <nav className="navbar">

        <h2>Event Manager</h2>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#add-event">
            Add Event
          </a>

          <a href="#events">
            Events
          </a>

        </div>

      </nav>


      {/* Home Section */}
      <section id="home" className="hero">

        <div className="hero-content">

          <h1>
            Event Management System
          </h1>

          <p>
            Plan, organize and manage your
            events easily.
          </p>

          <a
            href="#add-event"
            className="hero-button"
          >
            Create Event
          </a>

        </div>

      </section>


      {/* Add Event Section */}
      <section
        id="add-event"
        className="section"
      >

        <h2>Add New Event</h2>

        <EventForm
          addEvent={addEvent}
        />

      </section>


      {/* Events Section */}
      <section
        id="events"
        className="section"
      >

        <h2>Upcoming Events</h2>

        <EventList
          events={events}
          deleteEvent={deleteEvent}
        />

      </section>


      {/* Footer */}
      <footer>

        <p>
          © 2026 Event Management System
        </p>

      </footer>

    </div>
  );
}

export default App;