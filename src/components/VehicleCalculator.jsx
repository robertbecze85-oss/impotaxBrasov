import React, { useState, useEffect } from 'react';

const POLLUTION_NORMS = {
    electric: { label: 'Electric', multiplier: 0 },
    hybrid: { label: 'Hibrid', multiplier: 1.05 }, // +5%
    euro6: { label: 'Euro 6', multiplier: 1.35 },  // +35%
    euro5: { label: 'Euro 5', multiplier: 1.75 },  // +75%
    euro4: { label: 'Euro 4', multiplier: 2.0 },   // +100%
    euro3: { label: 'Euro 3', multiplier: 2.0 },   // +100%
    euro2: { label: 'Euro 2', multiplier: 2.0 },   // +100%
    euro1: { label: 'Euro 1', multiplier: 2.0 },   // +100%
    non: { label: 'Non-Euro', multiplier: 2.0 }    // +100%
};

// Estimated Base Rates per 200cc group for Brasov 2026
// Calibrated from ~2.5x increase over standard tax code
const getBaseRate = (capacity) => {
    if (capacity <= 1600) return 19.5; // Calibrated from 1.6L Euro3 = 312 RON
    if (capacity <= 2000) return 45.0; // Est ~2.3x step up
    if (capacity <= 2600) return 180.0; // Est ~4x step up
    if (capacity <= 3000) return 360.0; // Est ~2x step up
    return 700.0; // >3.0L Luxury tax
};

export default function VehicleCalculator() {
    const [capacity, setCapacity] = useState(1598);
    const [pollution, setPollution] = useState('euro6');
    const [tax, setTax] = useState(0);

    useEffect(() => {
        if (pollution === 'electric') {
            setTax(0);
            return;
        }

        // Formula: (Capacity / 200) * BaseRate * PollutionMultiplier
        // Note: Capacity/200 is usually ceil or fixed in 200cc chunks per law, 
        // but often computed fractionally in simple simulators. 
        // Romanian law usually sums full 200cc chunks. We will use proper chunks.
        const chunks = Math.ceil(capacity / 200);
        const baseRate = getBaseRate(capacity);
        const multiplier = POLLUTION_NORMS[pollution].multiplier;

        const estimatedTax = chunks * baseRate * multiplier;
        setTax(estimatedTax);
    }, [capacity, pollution]);

    return (
        <div className="calculator-card">
            <div className="input-group">
                <label>Capacitate Cilindrică (cmc)</label>
                <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    min="1"
                    step="1"
                />
                <small style={{ color: 'var(--text-secondary)', fontSize: '0.8em' }}>
                    Ex: 1400, 1968, 2993
                </small>
            </div>

            <div className="input-group">
                <label>Normă Poluare / Tip Motor</label>
                <select value={pollution} onChange={(e) => setPollution(e.target.value)}>
                    {Object.entries(POLLUTION_NORMS).map(([key, data]) => (
                        <option key={key} value={key}>{data.label}</option>
                    ))}
                </select>
            </div>

            <div className="result-display">
                <h3>Impozit Auto Estimat 2026</h3>
                <div className="price-tag">
                    {Math.floor(tax)} <span className="currency">RON</span>
                </div>
                <p className="note">
                    Calcul bazat pe cota de {getBaseRate(capacity)} RON / 200cmc
                    <br />Majorare poluare: {POLLUTION_NORMS[pollution].label} (x{POLLUTION_NORMS[pollution].multiplier})
                </p>
            </div>
        </div>
    );
}
