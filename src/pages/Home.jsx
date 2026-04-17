import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import homeImage from "../assets/home.png";

const Home = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/auth");
    } else {
      navigate("/recommend");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 🔥 Navbar with proper stacking */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center text-center">
        {/* Background Image */}
        <img
          src={homeImage}
          alt="Farm"
          className="absolute w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 text-white px-4 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Smart Fertilizer{" "}
            <span className="text-teal-400">Recommendations</span>
          </h1>

          <p className="text-lg md:text-xl mb-8 text-gray-200">
            AI-powered insights combining soil analysis and weather data
            to maximize crop yield and reduce costs.
          </p>

          <button
            onClick={handleStart}
            className="bg-teal-600 hover:bg-teal-700 px-8 py-4 rounded-lg text-lg font-semibold shadow-lg transition transform hover:scale-105"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-900">
            Powerful Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🌱",
                title: "Soil Analysis",
                desc: "Understand nutrient levels and soil health instantly.",
              },
              {
                icon: "🌦️",
                title: "Weather Insights",
                desc: "Use real-time weather data for smarter decisions.",
              },
              {
                icon: "🤖",
                title: "AI Recommendations",
                desc: "Get precise fertilizer suggestions powered by AI.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-900">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              "Enter Location",
              "Select Crop",
              "Analyze Data",
              "Get Recommendation",
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold mb-3">
                  {i + 1}
                </div>
                <p className="text-gray-700 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-white">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          Ready to Improve Your Yield?
        </h2>

        <p className="text-gray-600 mb-8">
          Start using smart fertilizer recommendations today.
        </p>

        <button
          onClick={handleStart}
          className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg text-lg shadow transition"
        >
          Get Your Recommendation
        </button>
      </section>
    </div>
  );
};

export default Home;