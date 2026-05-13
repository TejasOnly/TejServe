import { useState } from "react";
import { FaBolt, FaWrench, FaSnowflake, FaBroom, FaPaintRoller } from "react-icons/fa";

function RadialMenu() {

  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-center h-[400px] relative">

      {/* Center Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-20 h-20 rounded-full bg-gray-700 text-white flex items-center justify-center hover:scale-110 transition duration-300 shadow-lg"
      >
        Services
      </button>

      {/* Icons */}
      <div className={`absolute transition-all duration-500 ${open ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}>

        <div className="absolute -top-32 left-0">
          <FaBolt size={30} />
        </div>

        <div className="absolute left-32 top-0">
          <FaWrench size={30} />
        </div>

        <div className="absolute top-32 left-0">
          <FaSnowflake size={30} />
        </div>

        <div className="absolute -left-32 top-0">
          <FaBroom size={30} />
        </div>

        <div className="absolute -top-20 left-24">
          <FaPaintRoller size={30} />
        </div>

      </div>

    </div>
  );
}

export default RadialMenu;