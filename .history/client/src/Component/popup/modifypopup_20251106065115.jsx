import { useState, useeffect  } from "react";
import React from 'react'

export default function modifypopup() {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");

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

     onUpdateEvent(updatedEvent);
    onClose(); // close popup after update
  };

  return (
    <div>
      
    </div>
  )
}
