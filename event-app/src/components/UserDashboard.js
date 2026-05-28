
import React, { useState } from "react";
import EventList from "./EventList"; 
import BookedTickets from "./BookedTickets"; 

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("events"); 

  return (
    <div className="user-dashboard-container">
      <nav>
        <button onClick={() => setActiveTab("events")}>Events</button>
        <button onClick={() => setActiveTab("myTickets")}>My Tickets</button>
      </nav>

      {activeTab === "events" && <EventList />}
      {activeTab === "myTickets" && <BookedTickets />}
    </div>
  );
};

export default UserDashboard;
