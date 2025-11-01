import './index.css'
import React from "react";

const App = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-green-600">Zero2Hero</h1>
        </div>
        <nav className="mt-6">
          <ul>
            <li className="px-6 py-3 text-green-600 bg-green-100 rounded-md">
              <a href="#" className="flex items-center space-x-2">
                <span>🏠</span>
                <span>Home</span>
              </a>
            </li>
            <li className="px-6 py-3 hover:bg-gray-200 rounded-md">
              <a href="#" className="flex items-center space-x-2">
                <span>📍</span>
                <span>Report Waste</span>
              </a>
            </li>
            <li className="px-6 py-3 hover:bg-gray-200 rounded-md">
              <a href="#" className="flex items-center space-x-2">
                <span>🗑️</span>
                <span>Collect Waste</span>
              </a>
            </li>
            <li className="px-6 py-3 hover:bg-gray-200 rounded-md">
              <a href="#" className="flex items-center space-x-2">
                <span>🎁</span>
                <span>Rewards</span>
              </a>
            </li>
            <li className="px-6 py-3 hover:bg-gray-200 rounded-md">
              <a href="#" className="flex items-center space-x-2">
                <span>🏆</span>
                <span>Leaderboard</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="mt-auto p-6">
          <button className="w-full py-2 text-gray-700 bg-gray-100 rounded-md">
            ⚙️ Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex items-center justify-between mb-6">
          <input
            type="text"
            placeholder="Search..."
            className="px-4 py-2 w-1/2 border rounded-md"
          />
          <div className="flex items-center space-x-4">
            <span>🔔</span>
            <span>💲0.00</span>
            <button className="px-4 py-2 text-white bg-green-600 rounded-md">
              Login ➡️
            </button>
          </div>
        </header>
        <section className="text-center">
          <div className="inline-block p-4 rounded-full bg-green-100">
            <span className="text-4xl">🌱</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold">
            Zero-to-Hero <span className="text-green-600">Waste Management</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Join our community in making waste management more efficient and
            rewarding!
          </p>
          <button className="mt-6 px-6 py-3 text-white bg-green-600 rounded-md">
            Get Started ➡️
          </button>
        </section>
      </main>
    </div>
  );
};

export default App;
