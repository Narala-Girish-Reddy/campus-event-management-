import React from 'react'
import {useState, useEffect} from 'react'
import { Link } from "react-router-dom";
import api from "../api/axios";

function MyEvents() {
    const [Events, setEvents] = useState([]);
    useEffect(()=> {
        const fetchMyEvents = async () => {
            try {
                const response = await api.get(`/events/my/`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    }
                });
                setEvents(response.data);
                console.log(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchMyEvents();
    }, []);

    const deleteEvent = async (eventId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this event?");
        if (!confirmDelete) {
            return;
        }
        try{
            await api.delete(`/events/${eventId}`, {    
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            }
        });
        alert("Event deleted successfully");
        setEvents(Events.filter((event) => event._id !== eventId));
        }catch (error) {
            console.error(error);
            alert(error.response.data.message || "Failed to delete event");
        }
    };

    return (
        <div>
            {
                Events.map((event) => (
                    <div key={event._id}>
                        <h2>{event.title}</h2>
                        <p>{event.description}</p>
                        <p>Venue: {event.venue}</p>
                        <p>
                            {new Date(event.date)
                                .toLocaleDateString()}
                        </p>
                        <Link to={`/events/${event._id}`}>
                            View
                        </Link>

                        <Link to={`/events/${event._id}/edit`}>
                            Edit
                        </Link>

                        <button onClick={() => deleteEvent(event._id)}>
                            Delete
                        </button>

                        <Link to={`/events/${event._id}/participants`}>
                            Participants
                        </Link>

                    </div>
                ))
            }
        </div>
    )
}

export default MyEvents