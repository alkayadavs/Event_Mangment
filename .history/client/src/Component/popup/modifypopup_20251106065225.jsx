import { useState, useeffect  } from "react";
import React from 'react'

export default function modifypopup() {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");

      // Load the event data into inputs when popup opens
       useEffect(() => {
        if(eventData){
            setTitle(eventData.title);
            setDate(eventData.date);
            setLocation(eventData.location);    
        }
    }, [eventData]);

    const updateEvent = {
        ...eventData,
        title,
        date,
        location    
    }

     const handleUpdate = () => {
    if (!title || !date || !location) {
      alert("Please fill all fields before updating!");
      return;
    }

     onUpdateEvent(updatedEvent);
    onClose(); 
  };

  return (
    <div>
      
    </div>
  )
}
