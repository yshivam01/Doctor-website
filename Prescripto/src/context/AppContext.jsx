
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = (props) => {

  const currencySymbol = "₹";

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [doctors, setDoctors] = useState([]);

  const [token, setToken] = useState(
    localStorage.getItem("token") || false
  );

  const [userData, setUserData] = useState(false);

  // Get Doctors List
  const getDoctorsData = async () => {
    try {
      if (!backendUrl) {
        console.error("Backend URL missing");
        return;
      }

      const { data } = await axios.get(
        backendUrl + "/api/doctor/list"
      );

      if (data.success) {
        setDoctors(data.doctors);
        console.log("Total Doctors:", data.doctors.length);
console.log("Doctors List:", data.doctors);
      } else {
        toast.error(data.message || "Unable to load doctors");
      }

    } catch (error) {
      console.log("Doctors API Error:", error);
    }
  };

  // Get User Profile
  const loadUserProfileData = async () => {
    try {
      if (!backendUrl || !token) return;

      const { data } = await axios.get(
        backendUrl + "/api/user/get-profile",
        {
          headers: {
            token: token
          }
        }
      );

      if (data.success) {
        setUserData(data.user);
      } else {
        toast.error(data.message || "Unable to load profile");
      }

    } catch (error) {
      console.log("Profile API Error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        setToken(false);
        setUserData(false);
      }
    }
  };

  // Context Values
  const value = {
    doctors,
    getDoctorsData,
    currencySymbol,
    token,
    setToken,
    backendUrl,
    userData,
    setUserData,
    loadUserProfileData
  };

  // Load Doctors
  useEffect(() => {
    getDoctorsData();
  }, []);

  // Load Profile
  useEffect(() => {
    if (token) {
      loadUserProfileData();
    } else {
      setUserData(false);
    }
  }, [token]);

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
