// import React, { useState } from 'react'

// const Navbar = () => {

//   const [active, setactive]= useState("Home");
//   const menu = [
//     "Home","News","Sport","Business","Technology","Health","Culture","Arts","Travel","Earth","Audio","Video","Live"
//   ]
//   return (
//       <div className="max-w-full mx-auto px-4 md:px-10">
//     <div className="flex overflow-x-auto whitespace-nowrap px-5 md:px-85 h-10 items-end border-b border-gray-200 text-sm [&::-webkit-scrollbar]:hidden">
//       {menu.map((item)=>(
//         <span
//         key={item}
//         onClick={()=> setactive(item)}
//         className={`cursor-pointer px-2 h-full flex items-end pb-2 font-medium transition-all duration-200
//         ${active === item ? "border-b-2 border-black" : "border-b-2 border-transparent"} hover:bg-gray-200`}
//         >
//           {item}
//         </span>
//       )
//     ) }
//     </div>
//     </div>
//   );
// };

// export default Navbar
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);

  const menu = [
    "Home",
    "News",
    "Sport",
    "Business",
    "Technology",
    "Health",
    "Culture",
    "Arts",
    "Travel",
    "Earth",
    "Audio",
    "Video",
    "Live",
  ];

  return (
    <div className="w-full border-b border-gray-200">
      <div className="md:hidden flex justify-start px-4 py-3">
        <button onClick={() => setIsOpen(!isOpen)} className="text-xl">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <div
        className="hidden md:flex justify-center items-end space-x-4 lg:space-x-4 xl:space-x-4 py-2 text-sm max-w-6xl mx-auto"
      >
        {menu.map((item) => (
          <span
            key={item}
            onClick={() => setActive(item)}
            className={`cursor-pointer pb-1 font-medium transition-all duration-200
        ${
          active === item
            ? "border-b-2 border-black"
            : "border-b-2 border-transparent"
        }`}
          >
            {item}
          </span>
        ))}
      </div>

      {isOpen && (
        <div className="md:hidden flex flex-col px-4 pb-3 space-y-2 text-sm">
          {menu.map((item) => (
            <span
              key={item}
              onClick={() => {
                setActive(item);
                setIsOpen(false);
              }}
              className={`cursor-pointer py-2 px-2 rounded
                ${
                  active === item
                    ? "bg-gray-200 font-bold"
                    : "hover:bg-gray-100"
                }`}
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
