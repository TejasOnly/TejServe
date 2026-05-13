function ServiceCard({ title, Icon }) {
  return (
    <div className="group relative min-w-[240px] h-[170px] rounded-xl p-[1px] bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700 hover:scale-105 transition duration-300">

      <div className="relative h-full w-full backdrop-blur-xl bg-black/80 border border-white/10 rounded-xl p-6 flex flex-col justify-center items-start text-gray-200 overflow-hidden">

        {/* light reflection */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 bg-gradient-to-r from-transparent via-white to-transparent rotate-45"></div>

        <Icon size={32} className="mb-4 text-gray-300 group-hover:text-white transition"/>

        <h2 className="text-xl font-semibold mb-1">{title}</h2>

        <p className="text-gray-400 text-sm">
          Professional service near you
        </p>

      </div>
    </div>
  );
}

export default ServiceCard;