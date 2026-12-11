import React from 'react'
import {useState, useEffect} from 'react'
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useParams } from 'react-router-dom';

function Participants() {
  const { eventId } = useParams();

  const [participants, setParticipants] = useState([]);
  const [eventName, setEventName] = useState('');

  useEffect(() => {
    const fetchParticipants = async () => {
      try {
        const res = await api.get(`/registrations/event/${eventId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }
        });
        setParticipants(res.data.participants);
        setEventName(res.data.event_name);
        console.log(res.data.participants);
      } catch (error) {
        console.error(error);
      }
    };

    fetchParticipants();
  }, [eventId]);

  return (
    <div>
      <h1>Participants for Event name : {eventName}</h1>
      {
        participants.map((participant) => (
          <div key={participant.student._id}>
            <h2>{participant.student.name}</h2>
            <p>Email: {participant.student.email}</p>
          </div>
        ))
      }
    </div>
  )
}

export default Participants