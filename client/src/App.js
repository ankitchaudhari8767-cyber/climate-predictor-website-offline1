import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ForecastChart from "./components/ForecastChart";
import AlertsList from "./components/AlertsList";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function App() {
  const [forecast, setForecast] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [city, setCity] = useState("Mumbai");  // default city
  const [loading, setLoading] = useState(false);

  const fetchData = async (selectedCity) => {
    try {
      setLoading(true);
      const fRes = await fetch(`http://localhost:5000/api/forecast?city=${selectedCity}`);
      const fData = await fRes.json();
      setForecast(fData.forecast || []);

      const aRes = await fetch("http://localhost:5000/api/alerts");
      const aData = await aRes.json();
      setAlerts(aData);
    } catch (err) {
      console.error("Error loading data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(city);
  }, [city]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto">
        {/* City Selection */}
        <div className="mb-6 flex justify-center">
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="p-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-400"
          >
            <option value="Pune">Pune</option>
            <option value="Delhi">Delhi</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Chennai">Chennai</option>
          </select>
        </div>

        {loading ? (
          <p className="text-center text-lg">⏳ Loading forecast...</p>
        ) : (
          <>
            <ForecastChart forecast={forecast} />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {/* Map */}
              <div className="bg-white p-4 rounded-xl shadow-lg">
                <h2 className="text-xl font-semibold mb-2">🌍 Affected Areas</h2>
                <MapContainer
                  center={[20.5937, 78.9629]}
                  zoom={4}
                  style={{ height: "300px", borderRadius: "12px" }}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  {alerts.map((a, i) => (
                    <Marker key={i} position={a.location}>
                      <Popup>{a.message}</Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>

              {/* Alerts */}
              <AlertsList alerts={alerts} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;

// import React, { useEffect, useState } from "react";
// import Navbar from "./components/Navbar";
// import ForecastChart from "./components/ForecastChart";
// import AlertsList from "./components/AlertsList";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// function App() {
//   const [forecast, setForecast] = useState([]);
//   const [alerts, setAlerts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     async function loadData() {
//       try {
//         const fRes = await fetch("http://localhost:5000/api/forecast");
//         const fData = await fRes.json();
//         if (fData.forecast) {
//           setForecast(fData.forecast);
//         } else {
//           setError("No forecast data available");
//         }

//         const aRes = await fetch("http://localhost:5000/api/alerts");
//         const aData = await aRes.json();
//         setAlerts(aData);
//       } catch (err) {
//         setError("Failed to load data");
//       } finally {
//         setLoading(false);
//       }
//     }
//     loadData();
//   }, []);

//   if (loading) return <p className="p-4">⏳ Loading...</p>;
//   if (error) return <p className="p-4 text-red-600">❌ {error}</p>;

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <Navbar />
//       <div className="p-6">
//         <ForecastChart forecast={forecast} />
//         <div className="grid md:grid-cols-2 gap-6 mt-6">
//           <div className="bg-white p-4 rounded shadow">
//             <h2 className="text-xl font-semibold mb-2">🌍 Affected Areas</h2>
//             <MapContainer center={[20.5937, 78.9629]} zoom={4} style={{ height: "300px" }}>
//               <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//               {alerts.map((a, i) => (
//                 <Marker key={i} position={a.location}>
//                   <Popup>{a.message}</Popup>
//                 </Marker>
//               ))}
//             </MapContainer>
//           </div>
//           <AlertsList alerts={alerts} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;
