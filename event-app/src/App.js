
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import EventList from "./components/EventList";
import BookTicket from "./components/BookTicket";
import BookedTickets from "./components/BookedTickets";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
 
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        
        <Route path="/user/*" element={<ProtectedRoute element={<UserDashboard />} roleRequired="user" />} />
        <Route path="/events" element={<ProtectedRoute element={<EventList />} roleRequired="user" />} />
        <Route path="/book/:id" element={<ProtectedRoute element={<BookTicket />} roleRequired="user" />} />
        <Route path="/booked-tickets" element={<ProtectedRoute element={<BookedTickets />} roleRequired="user" />} />

        <Route path="/admin" element={<ProtectedRoute element={<AdminDashboard />} roleRequired="admin" />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
