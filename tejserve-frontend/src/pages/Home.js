import ServiceCard from "../components/ServiceCard";

import { FaBolt } from "react-icons/fa";
import { FaWrench } from "react-icons/fa";
import { FaSnowflake } from "react-icons/fa";
import { FaBroom } from "react-icons/fa";
import { FaPaintRoller } from "react-icons/fa";
import { FaHammer } from "react-icons/fa";

import RadialMenu from "../components/RadialMenu";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-28 text-white relative overflow-hidden">

      {/* Background Glow Effects */}

<div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 opacity-20 blur-3xl rounded-full"></div>

<div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full"></div><div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-200 mb-4">
          TejServe
        </h1>
        <p className="text-gray-400">
          Find trusted local services instantly
        </p>
      </div>

      {/* Radial Circular Menu */}
      <RadialMenu />

      {/* Horizontal Service Cards */}
      <div className="overflow-x-auto px-10 mt-16">
        <div className="flex space-x-6">

          <ServiceCard title="Electrician" Icon={FaBolt} />
          <ServiceCard title="Plumbing" Icon={FaWrench} />
          <ServiceCard title="AC Repair" Icon={FaSnowflake} />
          <ServiceCard title="Cleaning" Icon={FaBroom} />
          <ServiceCard title="Painting" Icon={FaPaintRoller} />
          <ServiceCard title="Carpentry" Icon={FaHammer} />

        </div>
      </div>

    </div>
  );
}

export default Home;