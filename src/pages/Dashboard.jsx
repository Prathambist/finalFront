import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [weather, setWeather] = useState(null);
  const [coords, setCoords] = useState({ lat: null, lon: null });

  // 🔐 Decode user
  const token = localStorage.getItem("token");
  const user = token ? jwtDecode(token) : null;

  // 📍 Get location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
      },
      (err) => console.error(err)
    );
  }, []);

  // 🌦 Fetch weather
  useEffect(() => {
    if (!coords.lat || !coords.lon) return;

    const fetchWeather = async () => {
      try {
        const res = await API.get(
          `/data?lat=${coords.lat}&lon=${coords.lon}&crop=rice&season=monsoon&stage=vegetative&irrigation=canal`
        );
        setWeather(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchWeather();
  }, [coords]);

  // 📊 Fetch history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await API.get("/history");
        setHistory(res.data || []);
      } catch (err) {
        console.log(err);
      }
    };

    if (token) fetchHistory();
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* HEADER + CTA */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome, <span className="text-teal-600">{user?.name}</span>
            </h1>
            <p className="text-gray-500 mt-1">
              Monitor your farm insights and get new recommendations
            </p>
          </div>

          {/* 🔥 MAIN CTA */}
          <button
            onClick={() => navigate("/recommend")}
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg shadow transition transform hover:scale-105"
          >
            + Get Recommendation
          </button>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* WEATHER CARD */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              🌦 Current Conditions
            </h2>

            {weather ? (
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-gray-500 text-sm">Temperature</p>
                  <p className="text-lg font-bold text-teal-600">
                    {Math.round(weather.Temperature)}°C
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Humidity</p>
                  <p className="text-lg font-bold text-teal-600">
                    {Math.round(weather.Humidity)}%
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Rainfall</p>
                  <p className="text-lg font-bold text-teal-600">
                    {Math.round(weather.Rainfall)} mm
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-gray-400">Loading weather...</p>
            )}
          </div>

          {/* QUICK ACTION CARD */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-xl shadow p-6 flex flex-col justify-center">
            <h2 className="text-xl font-semibold mb-2">
              Need a new recommendation?
            </h2>
            <p className="text-sm mb-4 text-teal-100">
              Analyze your soil and weather conditions to get accurate fertilizer suggestions.
            </p>

            <button
              onClick={() => navigate("/recommend")}
              className="bg-white text-teal-700 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition"
            >
              Start Now →
            </button>
          </div>

        </div>

        {/* HISTORY */}
        <div className="mt-10 bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            📊 Recommendation History
          </h2>

          {history.length === 0 ? (
            <p className="text-gray-500">No recommendations yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {history.map((item, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 hover:shadow transition"
                >
                  <p className="font-semibold text-gray-800">
                    {item.crop}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.lat}, {item.lon}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;