import React, { useState, useEffect } from 'react';

const ZONES = {
    A: { label: 'Zona A', coef: 2.6 },
    B: { label: 'Zona B', coef: 2.5 },
    C: { label: 'Zona C', coef: 2.4 },
    D: { label: 'Zona D', coef: 2.3 },
};

// Calibrated Base Value to match HCL 2026 example: 55sqm in Zone A = ~515.32 RON
// Formula: Tax = Surface * BaseValue * ZoneCoef * TaxRate
// 515.32 = 55 * BaseValue * 2.6 * 0.001
// BaseValue = 515.32 / (55 * 2.6 * 0.001) = 3603.636
const BASE_VALUE_2026 = 3603.64;
const TAX_RATE = 0.001; // 0.1%

export default function Calculator() {
    const [surface, setSurface] = useState(55);
    const [zone, setZone] = useState('A');
    const [tax, setTax] = useState(0);

    useEffect(() => {
        // Basic calculation for residential building
        const taxableValue = surface * BASE_VALUE_2026 * ZONES[zone].coef;
        const estimatedTax = taxableValue * TAX_RATE;
        setTax(estimatedTax);
    }, [surface, zone]);

    return (
        <div className="calculator-card">
            <div className="input-group">
                <label>Suprafață (mp)</label>
                <input
                    type="number"
                    value={surface}
                    onChange={(e) => setSurface(Number(e.target.value))}
                    min="1"
                />
            </div>

            <div className="input-group">
                <label>Zona</label>
                <select value={zone} onChange={(e) => setZone(e.target.value)}>
                    {Object.entries(ZONES).map(([key, data]) => (
                        <option key={key} value={key}>{data.label}</option>
                    ))}
                </select>
            </div>

            <div className="result-display">
                <h3>Impozit Estimat 2026</h3>
                <div className="price-tag">
                    {tax.toFixed(2)} <span className="currency">RON</span>
                </div>
                <p className="note">
                    Calculat pentru clădire rezidențială, persoane fizice.
                    <br />Rata impozitare: 0.1% | Coeficient {ZONES[zone].coef}
                </p>
            </div>
        </div>
    );
}
