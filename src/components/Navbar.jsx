import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  // 🔄 Always sync with localStorage
  useEffect(() => {
    const checkUser = () => {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const decoded = jwtDecode(token);
          setUser(decoded);
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkUser();

    // 🔥 listen for storage changes
    window.addEventListener("storage", checkUser);

    return () => window.removeEventListener("storage", checkUser);
  }, []);

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");

    setUser(null); // 🔥 force UI update
    navigate("/");
  };

  return (
    <nav className="flex justify-between p-4 bg-white shadow">
      <Link to="/" className="font-bold text-teal-600">
        AgriPulse
      </Link>

      {!user ? (
        <Link to="/auth" className="bg-teal-600 text-white px-4 py-2 rounded">
          Login
        </Link>
      ) : (
        <div className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="cursor-pointer flex gap-2 items-center"
          >
            <div className="bg-teal-600 text-white w-8 h-8 rounded-full flex items-center justify-center">
              {user.name?.[0]}
            </div>
            <span>{user.name}</span>
          </div>

          {open && (
            <div className="absolute right-0 top-10 bg-white shadow rounded p-2">
              <button
                onClick={() => navigate("/dashboard")}
                className="block px-3 py-2 w-full text-left hover:bg-gray-100"
              >
                Dashboard
              </button>

              <button
                onClick={() => navigate("/recommend")}
                className="block px-3 py-2 w-full text-left hover:bg-gray-100"
              >
                Recommend
              </button>

              <hr className="my-2" />

              <button
                onClick={handleLogout}
                className="block px-3 py-2 text-red-500 w-full text-left hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;