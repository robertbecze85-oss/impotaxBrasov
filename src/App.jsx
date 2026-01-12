import React, { useState } from 'react';
import Calculator from './components/Calculator';
import VehicleCalculator from './components/VehicleCalculator';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('property');

  return (
    <div className="app-container">
      <header>
        <h1>Impozit Brașov 2026</h1>
        <p>Simulator costuri impozite locale</p>
      </header>

      <main>
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'property' ? 'active' : ''}`}
            onClick={() => setActiveTab('property')}
          >
            🏠 Clădiri
          </button>
          <button
            className={`tab-btn ${activeTab === 'vehicle' ? 'active' : ''}`}
            onClick={() => setActiveTab('vehicle')}
          >
            🚗 Autovehicule
          </button>
        </div>

        {activeTab === 'property' ? <Calculator /> : <VehicleCalculator />}
      </main>

      <footer>
        <p>
          *Valori estimate conform proiectelor HCL pentru anul 2026.
          Rezultatele au caracter informativ.
        </p>
      </footer>
    </div>
  );
}

export default App;
