function Navbar() {
  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-white/10 border-b border-white/20 text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold text-gray-200">
          TejServe
        </h1>

        <div className="space-x-6 text-gray-300">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Login</a>
          <a href="#">Register</a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;