import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <div className="flex flex-col items-center gap-4 my-12 sm:my-16 text-gray-900 px-3 sm:px-5 md:mx-10">

      {/* HEADING */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-center">
        Top Doctors to Book
      </h1>

      <p className="w-full sm:max-w-lg text-center text-sm sm:text-base text-gray-600">
        Simply browse through our extensive list of trusted doctors.
      </p>

      {/* DOCTORS GRID */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5 pt-5">

        {doctors.slice(0, 10).map((item) => (
          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              window.scrollTo(0, 0);
            }}
            className="min-w-0 border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300 hover:shadow-lg"
            key={item._id}
          >

            {/* DOCTOR IMAGE */}
            <div className="w-full bg-blue-50">
              <img
                className="w-full aspect-4/3 object-cover object-top"
                src={item.image}
                alt={item.name}
                loading="lazy"
              />
            </div>

            {/* DOCTOR DETAILS */}
            <div className="p-2 sm:p-3 md:p-4">

              {/* AVAILABILITY */}
              <div
                className={`flex items-center gap-1.5 text-xs sm:text-sm mb-2 ${
                  item.available ? "text-green-500" : "text-gray-500"
                }`}
              >
                <span
                  className={`w-2 h-2 shrink-0 rounded-full ${
                    item.available ? "bg-green-500" : "bg-gray-500"
                  }`}
                ></span>

                <span className="truncate">
                  {item.available ? "Available" : "Not Available"}
                </span>
              </div>

              {/* NAME */}
              <p className="text-gray-900 text-sm sm:text-base md:text-lg font-medium wrap-break-word leading-snug">
                {item.name}
              </p>

              {/* SPECIALITY */}
              <p className="text-gray-600 text-xs sm:text-sm mt-1 wrap-break-word leading-snug">
                {item.speciality}
              </p>

            </div>
          </div>
        ))}

      </div>

      {/* MORE BUTTON */}
      <button
        onClick={() => {
          navigate("/doctors");
          window.scrollTo(0, 0);
        }}
        className="bg-blue-50 text-gray-700 px-10 sm:px-12 py-3 rounded-full mt-6 sm:mt-10 hover:bg-blue-100 transition-all"
      >
        More
      </button>

    </div>
  );
};

export default TopDoctors;