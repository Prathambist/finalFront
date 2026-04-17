import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// ✅ DATASET VALUES
const CROPS = ["Rice", "Wheat", "Maize", "Potato", "Cotton", "Sugarcane", "Tomato"];
const STAGES = ["Sowing", "Vegetative", "Flowering", "Harvest"];
const IRRIGATION = ["Canal", "Sprinkler", "Rainfed", "Drip"];
const SEASONS = ["Summer", "Winter", "Spring"];

const Recommend = () => {
  const [crop, setCrop] = useState("Rice");
  const [stage, setStage] = useState("Vegetative");
  const [irrigation, setIrrigation] = useState("Canal");
  const [season, setSeason] = useState("Summer");

  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");

  const [weather, setWeather] = useState(null);
  const [soil, setSoil] = useState(null);

  const [loading, setLoading] = useState(false);

  // 📍 LOCATION
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const latitude = pos.coords.latitude.toFixed(4);
      const longitude = pos.coords.longitude.toFixed(4);

      setLat(latitude);
      setLon(longitude);
    });
  }, []);

  // 🚀 MAIN FETCH (ONLY WHEN BUTTON CLICKED)
  const handleSubmit = async () => {
    setLoading(true);

    const url = `/data?lat=${lat}&lon=${lon}&crop=${crop}&season=${season}&stage=${stage}&irrigation=${irrigation}`;
    
    console.log("REQUEST:", url);

    try {
      const res = await API.get(url);

      console.log("RESPONSE:", res.data);

      setSoil(res.data);
      setWeather(res.data);

    } catch (err) {
      console.log("ERROR:", err.response?.data || err);
      alert(JSON.stringify(err.response?.data || "Error fetching data"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Get <span className="text-teal-600">Fertilizer Recommendations</span>
          </h1>
          <p className="text-lg text-gray-600">
            Analyze your soil and weather to receive personalized insights
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* INPUT FORM */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8 sticky top-24">
              
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Your Location & Crop
              </h2>

              {/* Location */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Location
                </label>
                <input
                  value={`${lat}, ${lon}`}
                  readOnly
                  className="w-full px-4 py-3 bg-teal-50 border-2 border-teal-200 rounded-lg"
                />
              </div>

              {/* Crop */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Crop Type
                </label>
                <select
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
                >
                  {CROPS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>

              {/* Stage */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Growth Stage
                </label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
                >
                  {STAGES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              {/* Irrigation */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Irrigation Type
                </label>
                <select
                  value={irrigation}
                  onChange={(e) => setIrrigation(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
                >
                  {IRRIGATION.map(i => <option key={i}>{i}</option>)}
                </select>
              </div>

              {/* Season */}
              <div className="mb-8">
                <label className="block text-sm font-semibold mb-2">
                  Season
                </label>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
                >
                  {SEASONS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              {/* Button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white py-3 rounded-lg"
              >
                {loading ? "⏳ Analyzing..." : "🔍 Get Recommendation"}
              </button>

            </div>
          </div>

          {/* OUTPUT */}
          <div className="lg:col-span-2 space-y-6">

            {weather && (
              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <h2 className="font-bold mb-3">🌦 Weather</h2>
                <p>Temperature: {Math.round(weather.Temperature)}°C</p>
                <p>Humidity: {Math.round(weather.Humidity)}%</p>
                <p>Rainfall: {Math.round(weather.Rainfall)} mm</p>
              </div>
            )}

            {soil && (
              <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="font-bold mb-4">🌍 Soil</h2>
                <p>pH: {soil.Soil_pH}</p>
                <p>N: {soil.Nitrogen_Level}</p>
                <p>P: {soil.Phosphorus_Level}</p>
                <p>K: {soil.Potassium_Level}</p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommend;