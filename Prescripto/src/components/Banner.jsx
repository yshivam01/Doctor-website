import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col md:flex-row items-center bg-blue-500 rounded-xl overflow-hidden my-12 sm:my-16 md:my-20 mx-3 sm:mx-5 md:mx-10">

      {/* LEFT CONTENT */}
      <div className="w-full md:w-1/2 flex flex-col items-start justify-center px-5 sm:px-8 md:px-10 lg:px-12 py-10 sm:py-12 md:py-14 lg:py-20">

        <div className="text-white font-semibold text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl leading-tight">
          <p>Book Appointment</p>

          <p className="mt-3 sm:mt-4">
            With 100+ Trusted Doctors
          </p>
        </div>

        <p className="text-blue-100 text-sm sm:text-base mt-4 max-w-md">
          Find the right doctor and book your appointment easily.
        </p>

        <button
          onClick={() => {
            navigate("/login");
            window.scrollTo(0, 0);
          }}
          className="bg-white text-gray-700 text-sm sm:text-base px-8 sm:px-10 py-3 rounded-full mt-6 hover:scale-105 hover:shadow-lg transition-all duration-300"
        >
          Create Account
        </button>

      </div>

      {/* RIGHT IMAGE */}
<div className="flex w-full md:w-1/2 h-48 sm:h-56 md:h-72 lg:h-80 items-end justify-center">
  <img
    className="w-auto h-full max-w-55 sm:max-w-65 md:max-w-75 lg:max-w-85 object-contain object-bottom"
    src={assets.appointment_img}
    alt="Doctor"
  />
</div>



    </div>
  );
};

export default Banner;