function Navbar() {
  return (
    <div className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="text-xl font-bold">
          AI Resume Analyzer
        </h1>

        <span className="text-sm opacity-80">
          Powered by AI
        </span>
      </div>
    </div>
  );
}

export default Navbar;