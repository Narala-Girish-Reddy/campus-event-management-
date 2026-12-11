import React from 'react'
import { useState } from 'react'
import api from '../api/axios';
import { useNavigate ,useParams} from 'react-router-dom';
import { useEffect } from 'react';

function CreateEvent() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [venue, setVenue] = useState("");
  const [date, setDate] = useState("");
  const [capacity, setCapacity] = useState("");

  const {eventId} = useParams();

  const navigate = useNavigate();

  useEffect(() => {

    if (!eventId) return;

      const fetchEvent = async () => {

          const response = await api.get(`/events/${eventId}`);

          setTitle(response.data.title);
          setDescription(response.data.description);
          setVenue(response.data.venue);
          setDate(response.data.date.split("T")[0]);
          setCapacity(response.data.capacity);
      };

      fetchEvent();

  }, [eventId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      if(eventId){
        await api.put(`/events/${eventId}`, {
          title,
          description,
          venue,
          date,
          capacity
        }, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }
        });
        alert("Event updated successfully");
        navigate("/my-events");
      }
      else{
        await api.post("/events/",{
          title,
          description,
          venue,
          date,
          capacity
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }
        )
        alert("Event created successfully");
        navigate("/my-events");
      }
    } catch (error) {
      console.error("Error creating/updating event:", error);
      alert(error.response?.data?.message);
    }
  }
  return (
    <div>
      <h1>Create Event</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label>Description:</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <label>Venue:</label>
          <input type="text" value={venue} onChange={(e) => setVenue(e.target.value)} />
        </div>
        <div>
          <label>Date:</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label>Capacity:</label>
          <input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
        </div>
        <button type="submit"> {eventId ? "Update" : "Create"} Event</button>
      </form>
    </div>
  )
}

export default CreateEvent