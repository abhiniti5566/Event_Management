import { useState } from "react";

function EventForm({ addEvent }) {

  const [formData, setFormData] = useState({
    eventName: "",
    description: "",
    date: "",
    time: "",
    location: "",
    organizer: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !formData.eventName ||
      !formData.date ||
      !formData.time ||
      !formData.location ||
      !formData.organizer
    ) {
      alert("Please fill all required fields");
      return;
    }

    addEvent(formData);

    alert("Event added successfully!");

    setFormData({
      eventName: "",
      description: "",
      date: "",
      time: "",
      location: "",
      organizer: ""
    });
  };

  return (

    <form className="event-form" onSubmit={handleSubmit}>

      <label>Event Name</label>

      <input
        type="text"
        name="eventName"
        placeholder="Enter event name"
        value={formData.eventName}
        onChange={handleChange}
      />


      <label>Description</label>

      <textarea
        name="description"
        placeholder="Enter event description"
        value={formData.description}
        onChange={handleChange}
      ></textarea>


      <label>Date</label>

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
      />


      <label>Time</label>

      <input
        type="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
      />


      <label>Location</label>

      <input
        type="text"
        name="location"
        placeholder="Enter event location"
        value={formData.location}
        onChange={handleChange}
      />


      <label>Organizer</label>

      <input
        type="text"
        name="organizer"
        placeholder="Enter organizer name"
        value={formData.organizer}
        onChange={handleChange}
      />


      <button type="submit">
        Add Event
      </button>

    </form>

  );
}

export default EventForm;