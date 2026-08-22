function EventList({ events, deleteEvent }) {

  if (events.length === 0) {

    return (
      <div className="no-events">

        <p>No events available.</p>

        <p>Add your first event above!</p>

      </div>
    );

  }

  return (

    <div className="event-grid">

      {events.map((event, index) => (

        <div className="event-card" key={index}>

          <h3>{event.eventName}</h3>

          <p>{event.description}</p>

          <p>
            📅 <strong>Date:</strong> {event.date}
          </p>

          <p>
            ⏰ <strong>Time:</strong> {event.time}
          </p>

          <p>
            📍 <strong>Location:</strong> {event.location}
          </p>

          <p>
            👤 <strong>Organizer:</strong> {event.organizer}
          </p>

          <button
            className="delete-button"
            onClick={() => deleteEvent(index)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );
}

export default EventList;