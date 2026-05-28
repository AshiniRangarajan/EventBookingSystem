import React from "react";
import { Link } from "react-router-dom";


const Home = () => {
  return (
    <div className="home-container">
     
      <div className="welcome-text">
        <h1>Welcome to Event Booking</h1>
        <p>Discover exciting events happening near you and book your tickets easily!</p>
      </div>

      <div className="auth-buttons">
        <Link to="/login">
          <button className="auth-button">Login</button>
        </Link>
        <Link to="/register">
          <button className="auth-button">Register</button>
        </Link>
      </div>

      
      <div className="photos-container">
        <img className="event-photo" src="https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNvbmNlcnR8ZW58MHx8MHx8fDA%3D" alt="Event 1" />
        <img className="event-photo" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRRzvMenDg04cYuj__g8M4m-Yrojbh8w71QQ&s" alt="Event 2" />
        <img className="event-photo" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk9B1dobSYSpzSNSNIlBoHfJC2yynE2-kk2A&s" alt="Event 3" />
        <img className="event-photo" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnlxLoAxZrZOYTXy-TRKIUW1Ub8-mTYrHDJw&s" alt="Event 4" />
        <img className="event-photo" src="https://cdn.encoreglobal.com/wp-content/uploads/sites/2/2020/10/13122712/Encore_EventType_TheatreConcertandSpecialEvents_4.jpg" alt="Event 5" />
        <img className="event-photo" src="https://www.visionvivaah.com/blog/wp-content/uploads/2019/10/Best-Event-Management-Company-In-Mumbai.jpg" alt="Event 6" />
      </div>
    </div>
  );
};

export default Home;