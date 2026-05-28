
import axios from "axios";

export const fetchUserTickets = async () => {
  try {
    const token = localStorage.getItem("token"); 
    const response = await axios.get("http://localhost:5000/api/users/bookings", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    console.error("Error fetching user tickets:", err);
    return [];
  }
};
