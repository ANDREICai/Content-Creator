export default function Footer() {
  // Helper function for smooth scroll
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer
      className="relative text-gray-300 py-16"
      style={{
        backgroundImage: "url('/bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/95 z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        
        {/* Left - Brand */}
        <div>
          <h3 className="text-2xl font-bold text-red-600">The Red Network</h3>
          <p className="mt-4 text-gray-400 text-sm leading-relaxed">
            A movement to help entrepreneurs, creators, and freedom-seekers escape the system,
            build sovereign businesses, and reclaim control of their future.
          </p>
        </div>

        {/* Middle - Links */}
        <div className="flex flex-col space-y-3">
          <h4 className="text-lg font-semibold text-white">Quick Links</h4>

          <button onClick={() => handleScroll("features")} className="text-left hover:text-red-500 transition">
            Features
          </button>
          <button onClick={() => handleScroll("testimonials")} className="text-left hover:text-red-500 transition">
            Success Stories
          </button>
          <button onClick={() => handleScroll("faq")} className="text-left hover:text-red-500 transition">
            FAQ
          </button>
          <button onClick={() => handleScroll("apply")} className="text-left hover:text-red-500 transition">
            Join The Network
          </button>
        </div>

        {/* Right - Social */}
        <div>
          <h4 className="text-lg font-semibold text-white">Stay Connected</h4>
          <p className="mt-3 text-gray-400 text-sm">
            Follow our mission 
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-red-500 transition">Twitter</a>
            <a href="#" className="hover:text-red-500 transition">Instagram</a>
            <a href="#" className="hover:text-red-500 transition">YouTube</a>
          </div>
        </div>
      </div>

      {/* Bottom disclaimer */}
      <div className="relative z-10 mt-12 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} The Red Network. All rights reserved.</p>
        <p className="mt-2">
          Disclaimer: Results shared are not typical. Your success depends on your commitment, effort, and ability to execute.
        </p>
      </div>
    </footer>
  );
}
