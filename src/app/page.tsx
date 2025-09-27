export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation Bar */}
      <header className="flex items-center justify-between p-4 bg-blue-700 text-white shadow-md">
        {/* Left side pic */}
        <img
          src="/iramlali.jpg" // 👈 apni pic "public/profile.jpg" me save karein
          alt="Iram"
          className="w-12 h-12 rounded-full border-2 border-white"
        />

        {/* Name in Center */}
        <div className="text-center flex-1">
          <h1 className="font-bold text-xl">Iram</h1>
          <p className="text-sm text-gray-200">AI Developer</p>
        </div>

        {/* Right side empty (for balance) */}
        <div className="w-12"></div>
      </header>

      {/* Home Page Content */}
      <main className="flex flex-col items-center justify-center h-[80vh] text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to My Website</h2>
        <p className="text-lg text-gray-700">
           I am Iram — an AI Developer passionate about creating intelligent
          and modern applications.
        </p>
      </main>
    </div>
  );
}