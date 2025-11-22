import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Navbar from "./components/Navbar";

// 💖 Pink & Red Modern App Wrapper
function App() {
  return (
    // Global background and font setup
    <div className="min-h-screen bg-[#ffe6ec] text-[#8b1c2e] font-['Lora'] selection:bg-[#ffb3c1] selection:text-[#8b1c2e]">
      
      {/* 🧭 Global Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="pt-6 sm:pt-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>

      {/* Cute pink footer */}
      <footer className="text-center text-sm text-[#a64b5a] py-8">
        <p className="font-['Playfair_Display'] tracking-wide">
          © {new Date().getFullYear()} PinkVerse ✦ Made with ❤️ & Rainbow 🌈
        </p>
      </footer>
    </div>
  );
}

export default App;

