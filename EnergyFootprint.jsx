import FileUpload from '../FileUpload';

export default function EnergyFootprint({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">3</span> Energy Footprint</h2>
        <p>Report total energy consumption, renewable energy share, and intensity metrics.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#9889;</div>
        <div className="intro-text">
          <h3>Energy Transition</h3>
          <p>Energy data captures the organization's reliance on various energy sources and progress toward renewable energy adoption.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">3.1</span>
          <div className="q-title">Total Energy Consumed <span className="required">*</span></div>
          <span className="q-unit">GJ (Gigajoules)</span>
        </div>
        <div className="q-description">Total energy consumption comprising electrical and thermal energy from all sources, both renewable and non-renewable.</div>
        <div className="q-example"><strong>Examples:</strong> Grid electricity (kWh), diesel (litres to MJ), PNG/LPG (SCM/kg to MJ)</div>
        <div className="input-grid">
          <div className="input-group">
            <label>Total Energy Consumed (GJ)</label>
            <input type="number" value={data.energy_total || ''} onChange={e => onChange('energy_total', e.target.value)} placeholder="Enter value in GJ" step="0.01" />
          </div>
          <div className="input-group">
            <label>Electrical Energy (GJ)</label>
            <input type="number" value={data.energy_electrical || ''} onChange={e => onChange('energy_electrical', e.target.value)} placeholder="GJ from electricity" step="0.01" />
          </div>
          <div className="input-group">
            <label>Thermal / Fuel Energy (GJ)</label>
            <input type="number" value={data.energy_thermal || ''} onChange={e => onChange('energy_thermal', e.target.value)} placeholder="GJ from fuel" step="0.01" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">3.2</span>
          <div className="q-title">% of Energy from Renewable Sources <span className="required">*</span></div>
          <span className="q-unit">%</span>
        </div>
        <div className="q-description">Proportion of total energy sourced from renewables: solar, wind, biomass, green power procurement.</div>
        <div className="input-group">
          <label>Renewable Energy Share (%)</label>
          <input type="number" value={data.energy_renewable_pct || ''} onChange={e => onChange('energy_renewable_pct', e.target.value)} placeholder="e.g. 25" step="0.01" min="0" max="100" />
        </div>
        <div className="input-group" style={{ marginTop: 12 }}>
          <label>Renewable energy sources used</label>
          <textarea value={data.energy_renewable_details || ''} onChange={e => onChange('energy_renewable_details', e.target.value)} placeholder="e.g. Rooftop solar (500 kW), wind PPAs, biomass briquettes, green power certificates" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">3.3</span>
          <div className="q-title">Energy Intensity - A <span className="required">*</span></div>
          <span className="q-unit">GJ / INR Crore</span>
        </div>
        <div className="q-description">Energy consumed per unit of revenue.</div>
        <div className="input-group">
          <label>Intensity A: GJ / INR Crore Revenue</label>
          <input type="number" value={data.energy_intensity_a || ''} onChange={e => onChange('energy_intensity_a', e.target.value)} placeholder="GJ per Crore" step="0.0001" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">3.4</span>
          <div className="q-title">Energy Intensity - B <span className="required">*</span></div>
          <span className="q-unit">GJ / Unit Output</span>
        </div>
        <div className="q-description">Energy consumed per unit of production or output.</div>
        <div className="input-group">
          <label>Intensity B: GJ / Unit of Output</label>
          <input type="number" value={data.energy_intensity_b || ''} onChange={e => onChange('energy_intensity_b', e.target.value)} placeholder="GJ per unit" step="0.0001" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Supporting Evidence for Energy Data</div></div>
        <FileUpload label="Upload energy bills, audit reports, or renewable certificates" field="energy_evidence" onToast={onToast} />
      </div>
    </div>
  );
}
