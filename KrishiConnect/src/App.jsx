/* -----------------------------------------------------------------
   AgriGrow - App.js (UPDATED: Market Prices added, Old Suggestions removed)
   ----------------------------------------------------------------- */
import React, { useState } from "react";
import { chatWithGemini } from "./utils/AIconfig";

// --- ICONS (Install: npm install lucide-react) ---
import {
  Menu,
  X,
  Sprout,
  Droplet,
  Thermometer,
  FlaskConical,
  CloudSun,
  DollarSign,
  Mountain,
  Check,
  AudioLines,
  WifiOff,
  HeartPulse,
  Bot,
  MapPin,
  Leaf,
  Phone,
  TrendingUp, // For graphs/trends
  TrendingDown, // For price drops
  Calendar,
  Coins,
  AlertCircle,
  Store, // For Mandi
  ExternalLink, // For source link
} from "lucide-react";

// --- Header Component ---
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/50 border-b border-black/10">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#" className="flex-shrink-0 flex items-center gap-2">
            <Sprout className="h-7 w-7 text-green-600" />
            <span className="text-2xl font-bold text-gradient">AgriGrow</span>
          </a>

          <div className="hidden md:flex md:items-center md:space-x-8">
            <a
              href="#dashboard"
              className="text-neutral-700 hover:text-black transition-colors"
            >
              Dashboard
            </a>
            <a
              href="#how-it-works"
              className="text-neutral-700 hover:text-black transition-colors"
            >
              How it Works
            </a>
            <a
              href="#for-uttarakhand"
              className="text-neutral-700 hover:text-black transition-colors"
            >
              For Uttarakhand
            </a>
            <a
              href="#features"
              className="text-neutral-700 hover:text-black transition-colors"
            >
              Features
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#"
              className="bg-green-600 text-white font-semibold px-4 py-2 text-sm rounded-lg hover:bg-green-700 transition-colors"
            >
              Farmer Login
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-neutral-700 hover:text-black focus:outline-none"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`${
          isMenuOpen ? "block" : "hidden"
        } md:hidden absolute top-16 left-0 w-full bg-white/90 backdrop-blur-lg p-6 space-y-4 border-b border-t border-black/10`}
      >
        <a
          href="#dashboard"
          className="block text-neutral-700 hover:text-black transition-colors"
        >
          Dashboard
        </a>
        <a
          href="#how-it-works"
          className="block text-neutral-700 hover:text-black transition-colors"
        >
          How it Works
        </a>
        <a
          href="#for-uttarakhand"
          className="block text-neutral-700 hover:text-black transition-colors"
        >
          For Uttarakhand
        </a>
        <a
          href="#features"
          className="block text-neutral-700 hover:text-black transition-colors"
        >
          Features
        </a>
      </div>
    </header>
  );
}

// --- Hero Component ---
function Hero() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 md:pt-32 md:pb-28 text-center relative z-10">
      <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 leading-tight">
        Smart Soil, Smarter Farming
        <br />
        <span className="text-gradient">AI For Your Terrace</span>
      </h1>
      <p className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto mt-6">
        AI-guided high-value crop advisory for every terrace of Uttarakhand. Get
        real-time soil data and AI advice in Hindi & English to grow high-profit
        crops.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
        <a
          href="#dashboard"
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity shadow-lg shadow-green-500/30"
        >
          See Your Dashboard
        </a>
        <a
          href="#how-it-works"
          className="bg-white/50 border border-black/10 text-neutral-800 font-semibold px-6 py-3 rounded-lg hover:bg-white/80 transition-colors"
        >
          Learn More
        </a>
      </div>
    </section>
  );
}

// --- SupportedBy Component ---
function SupportedBy() {
  const logos = [
    "ICAR",
    "Uttarakhand Agri Dept.",
    "Local NGOs",
    "KVK",
    "UDBHAV 2025",
  ];
  const extendedLogos = [...logos, ...logos];

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <p className="text-center text-sm font-semibold text-neutral-500 uppercase tracking-wider">
        Supported by leading agricultural bodies
      </p>
      <div className="logo-ticker-container mt-8">
        <div className="logo-ticker-track">
          {extendedLogos.map((logo, index) => (
            <span key={index} className="logo-ticker-item">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- NEW PRO DASHBOARD Component ---
function FarmerDashboard() {
  // Mock data representing Agmarknet API response
  const marketData = [
    { crop: "Tomato (Hybrid)", mandi: "Haldwani", price: "2,400", trend: "up" },
    {
      crop: "Potato (Pahari)",
      mandi: "Dehradun",
      price: "1,850",
      trend: "stable",
    },
    { crop: "Ginger (Green)", mandi: "Roorkee", price: "5,200", trend: "up" },
    { crop: "Wheat", mandi: "Haridwar", price: "2,275", trend: "down" },
    { crop: "Cauliflower", mandi: "Rishikesh", price: "1,600", trend: "up" },
  ];

  return (
    <section
      id="dashboard"
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28"
    >
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-neutral-900 mb-4">
          Your Personal Farm Dashboard
        </h2>
        <p className="text-lg text-neutral-600 mb-12">
          Real-time data from <strong>Field #1 (Terrace A)</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* --- Left Column (Main Data) --- */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. AI Advisory Card */}
          <div className="dashboard-card advisory-card relative overflow-hidden">
            {/* Background Pattern for texture */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-20 blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <Bot className="w-8 h-8 text-white flex-shrink-0" />
                  <h3 className="text-2xl font-semibold text-white">
                    AI Advisory
                  </h3>
                </div>
                <span className="flex items-center gap-1 text-sm font-bold bg-white text-green-700 px-3 py-1 rounded-full shadow-sm">
                  <AlertCircle className="w-4 h-4" /> Action Required
                </span>
              </div>
              <p className="text-4xl font-bold text-white mt-4 mb-3">
                Irrigate Immediately 💧
              </p>
              <p className="text-lg text-emerald-50 font-medium">
                Moisture has dropped to{" "}
                <span className="font-bold text-white underline">22%</span>. To
                save the current saplings, water for 20 minutes before the sun
                peaks (10 AM).
              </p>
            </div>
          </div>
          [Image of digital soil moisture sensor probe in agricultural field]
          {/* 2. Water Graph (7-Day History) */}
          <div className="dashboard-card">
            <div className="flex justify-between items-end mb-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-800">
                    Moisture History (7 Days)
                  </h3>
                  <p className="text-sm text-neutral-500">
                    Field #1 Sensor Data
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-red-500 bg-red-50 px-2 py-1 rounded">
                  Current: Critical (22%)
                </span>
              </div>
            </div>

            {/* Advanced SVG Chart */}
            <div className="w-full h-64 relative bg-gradient-to-b from-white to-blue-50/50 rounded-lg border border-blue-100 p-4">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 600 200"
                preserveAspectRatio="none"
                className="overflow-visible"
              >
                {/* Zones */}
                <rect
                  x="0"
                  y="0"
                  width="600"
                  height="100"
                  fill="rgba(34, 197, 94, 0.1)"
                />{" "}
                {/* Green Zone */}
                <rect
                  x="0"
                  y="120"
                  width="600"
                  height="80"
                  fill="rgba(239, 68, 68, 0.1)"
                />{" "}
                {/* Red Zone */}
                {/* Grid Lines */}
                <line
                  x1="0"
                  y1="50"
                  x2="600"
                  y2="50"
                  stroke="#e5e7eb"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                />
                <line
                  x1="0"
                  y1="100"
                  x2="600"
                  y2="100"
                  stroke="#9ca3af"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="150"
                  x2="600"
                  y2="150"
                  stroke="#e5e7eb"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                />
                {/* Labels */}
                <text
                  x="-10"
                  y="105"
                  fontSize="12"
                  fill="#6b7280"
                  textAnchor="end"
                >
                  40% (Good)
                </text>
                <text
                  x="-10"
                  y="195"
                  fontSize="12"
                  fill="#ef4444"
                  textAnchor="end"
                >
                  10% (Danger)
                </text>
                {/* Data Line */}
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                  points="0,40 100,45 200,55 300,85 400,100 500,130 600,160"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Data Points */}
                <circle cx="0" cy="40" r="4" fill="#2563eb" />
                <circle cx="100" cy="45" r="4" fill="#2563eb" />
                <circle cx="200" cy="55" r="4" fill="#2563eb" />
                <circle cx="300" cy="85" r="4" fill="#2563eb" />
                <circle cx="400" cy="100" r="4" fill="#f59e0b" />
                <circle cx="500" cy="130" r="4" fill="#ef4444" />
                <circle
                  cx="600"
                  cy="160"
                  r="6"
                  fill="#ef4444"
                  stroke="white"
                  strokeWidth="2"
                />
              </svg>

              {/* X-Axis Labels */}
              <div className="flex justify-between mt-2 text-xs font-medium text-neutral-500">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span className="text-red-600 font-bold">Today</span>
              </div>
            </div>
          </div>
          {/* 3. NEW: Live Mandi Prices (Replacing Crop Suggestions) */}
          <div className="dashboard-card crop-suggestion-card">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Store className="w-8 h-8 text-orange-600" />
                <div>
                  <h3 className="text-2xl font-semibold text-neutral-800">
                    Live Mandi Prices
                  </h3>
                  <p className="text-sm text-neutral-500 flex items-center gap-1">
                    Source:{" "}
                    <span className="font-bold text-blue-600">AGMARKNET</span>
                    <ExternalLink className="w-3 h-3" />
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded-full animate-pulse flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span> Live
                Updates
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-sm text-neutral-500 border-b border-neutral-200">
                    <th className="font-medium py-3 pl-2">Crop</th>
                    <th className="font-medium py-3">Mandi (Market)</th>
                    <th className="font-medium py-3">Price (₹/Qt)</th>
                    <th className="font-medium py-3 text-right pr-2">Trend</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {marketData.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50 transition-colors"
                    >
                      <td className="py-3 pl-2 font-medium text-neutral-800">
                        {item.crop}
                      </td>
                      <td className="py-3 text-neutral-600">{item.mandi}</td>
                      <td className="py-3 font-bold text-neutral-900">
                        ₹{item.price}
                      </td>
                      <td className="py-3 text-right pr-2">
                        {item.trend === "up" && (
                          <span className="inline-flex items-center text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs font-medium">
                            <TrendingUp className="w-3 h-3 mr-1" /> +2.5%
                          </span>
                        )}
                        {item.trend === "down" && (
                          <span className="inline-flex items-center text-red-600 bg-red-50 px-2 py-0.5 rounded text-xs font-medium">
                            <TrendingDown className="w-3 h-3 mr-1" /> -1.2%
                          </span>
                        )}
                        {item.trend === "stable" && (
                          <span className="inline-flex items-center text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded text-xs font-medium">
                            Stable
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              <button className="text-sm text-green-700 font-semibold hover:underline">
                View All Markets →
              </button>
            </div>
          </div>
        </div>

        {/* --- Right Column (Environment) --- */}
        <div className="lg:col-span-1 space-y-6">
          {/* Weather Widget */}
          <div className="dashboard-card bg-gradient-to-b from-blue-400 to-blue-600 text-white border-none shadow-blue-200">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold opacity-90">Local Weather</h3>
              <CloudSun className="w-8 h-8 text-yellow-300" />
            </div>
            <div className="mt-4 mb-6 text-center">
              <span className="text-6xl font-bold">26°</span>
              <p className="text-blue-100 mt-1">Sunny & Clear</p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm bg-white/10 rounded-lg p-3">
              <div className="text-center">
                <span className="block opacity-70 text-xs">Humidity</span>
                <span className="font-bold">55%</span>
              </div>
              <div className="text-center border-l border-white/20">
                <span className="block opacity-70 text-xs">Rain Chance</span>
                <span className="font-bold">0%</span>
              </div>
            </div>
          </div>

          {/* Soil Vitality */}
          <div className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <HeartPulse className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold text-neutral-800">Soil Vitality</h3>
            </div>

            <div className="space-y-4">
              {/* Nitrogen */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-600">Nitrogen (N)</span>
                  <span className="text-red-500 font-bold">Low</span>
                </div>
                <div className="w-full bg-neutral-100 h-2 rounded-full">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: "30%" }}
                  ></div>
                </div>
              </div>
              {/* Phosphorus */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-600">Phosphorus (P)</span>
                  <span className="text-green-500 font-bold">Optimal</span>
                </div>
                <div className="w-full bg-neutral-100 h-2 rounded-full">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: "75%" }}
                  ></div>
                </div>
              </div>
              {/* Potassium */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-600">Potassium (K)</span>
                  <span className="text-yellow-600 font-bold">Medium</span>
                </div>
                <div className="w-full bg-neutral-100 h-2 rounded-full">
                  <div
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: "50%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Field Details */}
          <div className="dashboard-card">
            <h3 className="font-semibold text-neutral-800 mb-3">
              Field Details
            </h3>
            <ul className="text-sm space-y-3 text-neutral-600">
              <li className="flex justify-between border-b border-neutral-100 pb-2">
                <span>Location</span>
                <span className="font-medium text-neutral-900">Tehri, UK</span>
              </li>
              <li className="flex justify-between border-b border-neutral-100 pb-2">
                <span>Soil Type</span>
                <span className="font-medium text-neutral-900">Loamy</span>
              </li>
              <li className="flex justify-between border-b border-neutral-100 pb-2">
                <span>pH Level</span>
                <span className="font-medium text-yellow-700">
                  5.8 (Acidic)
                </span>
              </li>
              <li className="flex justify-between">
                <span>Area</span>
                <span className="font-medium text-neutral-900">0.5 Acre</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function InputOutputSection() {
  const [inputs, setInputs] = React.useState({
    phvalue: "",
    moisture: "",
    rainfall: "",
    temp: "",
    n: "",
    k: "",
    P: "",
  });
  const [loading, setloading] = useState(false);

  const [output, setOutput] = React.useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    if (
      !inputs.phvalue ||
      !inputs.moisture ||
      !inputs.rainfall ||
      !inputs.temp ||
      !inputs.n ||
      !inputs.k ||
      !inputs.P
    ) {
      alert("Please fill all inputs before submitting.");
      return;
    }
    e.preventDefault();
    setloading(true);
    try {
      const response = await chatWithGemini(inputs);
      setOutput(JSON.parse(response));
      setloading(false);
    } catch (error) {
      console.log("Error", error);
    } finally {
      setloading(false);
    }
  };

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Input Section */}
        <div className="flex-1 bg-white rounded-lg shadow p-6 border border-gray-200">
          <h3 className="text-xl font-semibold mb-6 text-green-700">
            Input Section
          </h3>
          <form
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            onSubmit={handleSubmit}
          >
            {[
              { label: "pH Value", name: "phvalue" },
              { label: "Moisture (%)", name: "moisture" },
              { label: "Rainfall (mm)", name: "rainfall" },
              { label: "Temperature (°C)", name: "temp" },
              { label: "Nitrogen (N)", name: "n" },
              { label: "Potassium (K)", name: "k" },
              { label: "Phosphorus (P)", name: "P" },
            ].map(({ label, name }) => (
              <div key={name} className="flex flex-col">
                <label
                  htmlFor={name}
                  className="mb-1 font-medium text-gray-700"
                >
                  {label}
                </label>
                <input
                  type="number"
                  step="any"
                  id={name}
                  name={name}
                  value={inputs[name]}
                  onChange={handleChange}
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder={`Enter ${label}`}
                />
              </div>
            ))}
            {loading ? (
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500"></div>
            ) : (
              <button
                disabled={loading}
                type="submit"
                className="bg-blue-500 text-white px-4 py-1 rounded-lg mt-6"
              >
                Submit
              </button>
            )}
          </form>
        </div>

        {/* Output Section */}
        <div className="flex-1 bg-white rounded-lg shadow p-6 border border-gray-200 overflow-auto max-h-[450px]">
          <h3 className="text-xl font-semibold mb-6 text-green-700">
            Output Section
          </h3>
          {output &&
          output.crop_recommendations &&
          output.crop_recommendations.length > 0 ? (
            <div className="space-y-4">
              <div>
                <strong>Predicted Soil Type: </strong>
                <span className="text-green-700">
                  {output.predicted_soil_type}
                </span>
              </div>
              <div>
                <strong>Crop Recommendations:</strong>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  {output.crop_recommendations.map(
                    ({ crop, success_rate }, index) => (
                      <li
                        key={index}
                        className="p-3 bg-green-50 rounded border border-green-200"
                      >
                        <span className="font-semibold">{crop}</span> - Success
                        Rate:{" "}
                        <span className="text-green-700">{success_rate}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">No response available.</p>
          )}
        </div>
      </div>
    </section>
  );
}

// --- HowItWorks Component ---
function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 bg-green-50/50 rounded-3xl"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="pr-0 md:pr-12">
          <span className="text-sm font-semibold text-green-600 uppercase">
            How It Works
          </span>
          <h2 className="text-4xl font-bold text-neutral-900 mt-3 mb-6">
            Simple 3-Step Process
          </h2>
          <p className="text-lg text-neutral-600 mb-6">
            We use simple technology to give you powerful advice. Our system is
            designed to be easy for anyone to use, even with low connectivity.
          </p>
          <ul className="space-y-4 text-neutral-800">
            <li className="flex items-center gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span>
                <strong>1. IoT Soil Probe:</strong> Place the probe in your
                field to get live soil moisture, pH, and temperature.
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span>
                <strong>2. AI Engine:</strong> Our AI analyzes soil data,
                weather, and crop prices to find your best options.
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span>
                <strong>3. Web App:</strong> Get simple, visual advice in Hindi
                or English.
              </span>
            </li>
          </ul>
        </div>

        <div className="code-block relative overflow-hidden">
          {/* Visual representation of the flow */}
          <div className="flex flex-col md:flex-row justify-around items-center h-full text-center">
            <div className="flex flex-col items-center p-4">
              <MapPin className="w-12 h-12 text-green-700 mb-2" />
              <span className="font-semibold text-green-900">
                IoT Soil Probe
              </span>
              <span className="text-sm text-green-700">(Field 1)</span>
            </div>
            <div className="text-4xl font-thin text-green-500 m-4">→</div>
            <div className="flex flex-col items-center p-4">
              <Bot className="w-12 h-12 text-green-700 mb-2" />
              <span className="font-semibold text-green-900">AI Engine</span>
              <span className="text-sm text-green-700">(Cloud)</span>
            </div>
            <div className="text-4xl font-thin text-green-500 m-4">→</div>
            <div className="flex flex-col items-center p-4">
              <Phone className="w-12 h-12 text-green-700 mb-2" />
              <span className="font-semibold text-green-900">Web App</span>
              <span className="text-sm text-green-700">(Hindi/English)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- WhyUttarakhand Component ---
function WhyUttarakhand() {
  return (
    <section
      id="for-uttarakhand"
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative w-full h-80 bg-white border border-black/10 rounded-xl flex items-center justify-center p-8">
          <Mountain className="w-24 h-24 text-neutral-300" />
          <div className="absolute top-8 left-8 text-left">
            <h4 className="font-semibold text-neutral-800">
              Problem: Rough Terrain
            </h4>
            <p className="text-neutral-600 text-sm">
              Soil changes every few meters.
            </p>
          </div>
          <div className="absolute bottom-8 right-8 text-right">
            <h4 className="font-semibold text-green-800">
              Solution: High-Value Crops
            </h4>
            <p className="text-green-600 text-sm">
              More income from less land.
            </p>
          </div>
          <div className="absolute inset-0 bg-green-500/10 rounded-2xl opacity-50 filter blur-3xl z-[-1]"></div>
        </div>

        <div className="pl-0 md:pl-12">
          <span className="text-sm font-semibold text-green-600 uppercase">
            Why High-Value Crops?
          </span>
          <h2 className="text-4xl font-bold text-neutral-900 mt-3 mb-6">
            A Solution for Uttarakhand
          </h2>
          <p className="text-lg text-neutral-600 mb-6">
            Terraced land is small, so high-value crops give more income per
            square meter. Our AI finds the perfect medicinal herbs, fruits, or
            off-season vegetables for your specific plot.
          </p>
          <div className="space-y-5">
            <div>
              <h4 className="text-xl font-semibold text-neutral-900 mb-2">
                Medicinal & Aromatic Plants
              </h4>
              <p className="text-neutral-600">
                Suggests crops like Tulsi, Lemongrass, and Ashwagandha that
                thrive in low-moisture soil and have high demand.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-neutral-900 mb-2">
                Off-Season Vegetables
              </h4>
              <p className="text-neutral-600">
                Identifies opportunities to grow tomatoes, capsicum, or
                mushrooms when market prices are highest.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-neutral-900 mb-2">
                High-Profit Fruits
              </h4>
              <p className="text-neutral-600">
                Recommends fruits like Strawberry or Kiwi that match your soil's
                pH and micro-climate for 2-4x more income.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- AppFeatures Component ---
function AppFeatures() {
  return (
    <section
      id="features"
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28"
    >
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-sm font-semibold text-green-600 uppercase">
          App Features
        </span>
        <h2 className="text-4xl font-bold text-neutral-900 mt-3 mb-4">
          Simple, Visual & Built For You
        </h2>
        <p className="text-lg text-neutral-600 mb-12">
          No complex charts. Just clear, actionable advice. Our app is designed
          for all farmers, regardless of digital literacy.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="relative feature-card">
          <div className="p-3 bg-green-500/20 rounded-lg w-max mb-4">
            <AudioLines className="w-6 h-6 text-green-700" />
          </div>
          <h3 className="text-xl font-semibold text-neutral-900 mb-3">
            Audio Advisory
          </h3>
          <p className="text-neutral-600">
            Get all advice as small messages, No need to read a research paper.
            (Kumaoni/Garhwali phrases coming soon).
          </p>
        </div>

        <div className="relative feature-card">
          <div className="p-3 bg-green-500/20 rounded-lg w-max mb-4">
            <Leaf className="w-6 h-6 text-green-700" />
          </div>
          <h3 className="text-xl font-semibold text-neutral-900 mb-3">
            Crop Disease Alerts
          </h3>
          <p className="text-neutral-600">
            Our AI analyzes weather data to warn you about potential disease
            risks and suggests simple preventive actions.
          </p>
        </div>

        <div className="relative feature-card">
          <div className="p-3 bg-green-500/20 rounded-lg w-max mb-4">
            <WifiOff className="w-6 h-6 text-green-700" />
          </div>
          <h3 className="text-xl font-semibold text-neutral-900 mb-3">
            Works in Low Network Area
          </h3>
          <p className="text-neutral-600">
            The app works even in low-connectivity areas. Your data and advice
            sync automatically when you're back online.
          </p>
        </div>
      </div>
    </section>
  );
}

// --- Footer Component ---
function Footer() {
  return (
    <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-black/10">
      <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <p className="text-sm text-neutral-500">
          &copy; 2025 AgriGrow. All rights reserved.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a
            href="#"
            className="text-sm text-neutral-500 hover:text-black transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-sm text-neutral-500 hover:text-black transition-colors"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}

// --- Main App Component ---
export default function App() {
  return (
    <div className="bg-white text-neutral-800 antialiased">
      {/* Background Glow Effect */}
      <div className="fixed inset-0 z-[-10] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] max-w-[1000px] max-h-[800px] bg-green-500/10 blur-[120px] rounded-full opacity-60"></div>
        <div className="absolute bottom-0 right-0 w-[50vw] h-[40vh] max-w-[600px] max-h-[500px] bg-emerald-500/10 blur-[100px] rounded-full opacity-50"></div>
      </div>

      {/* Main Wrapper */}
      <div className="relative min-h-screen">
        <Header />
        <main>
          <Hero />
          <SupportedBy />
          <FarmerDashboard />
          <InputOutputSection />
          <HowItWorks />
          <WhyUttarakhand />
          <AppFeatures />
        </main>
        <Footer />
      </div>
    </div>
  );
}
