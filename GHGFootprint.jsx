import FileUpload from '../FileUpload';

export default function GHGFootprint({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">1</span> Green-house Gas (GHG) Footprint</h2>
        <p>Report your Scope 1 and Scope 2 GHG emissions with gas-wise breakdown and intensity metrics.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#127981;</div>
        <div className="intro-text">
          <h3>Why This Matters</h3>
          <p>GHG emissions data is critical for climate risk assessment and transition planning. Scope 1 covers direct emissions from owned sources; Scope 2 covers indirect emissions from purchased energy.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">1.1</span>
          <div className="q-title">Total Scope 1 Emissions <span className="required">*</span></div>
          <span className="q-unit">tCO2e</span>
        </div>
        <div className="q-description">Direct GHG emissions from sources owned or controlled by the entity: on-site fuel combustion, industrial processes, and fugitive emissions (refrigerants, valves, pipelines).</div>
        <div className="q-example"><strong>Examples:</strong> Diesel in generators, LPG/PNG in boilers, process emissions, fugitive HFC leaks</div>
        <div className="input-group">
          <label>Total Scope 1 Emissions (tCO2e)</label>
          <input type="number" value={data.ghg_scope1_total || ''} onChange={e => onChange('ghg_scope1_total', e.target.value)} placeholder="Enter value in tCO2e" step="0.001" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">1.2</span>
          <div className="q-title">Scope 1 Emissions Breakdown (Gas-wise) <span className="required">*</span></div>
          <span className="q-unit">tCO2e</span>
        </div>
        <div className="q-description">Provide the breakdown of Scope 1 emissions by individual greenhouse gases.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>CO2 (tCO2e)</label>
            <input type="number" value={data.ghg_co2 || ''} onChange={e => onChange('ghg_co2', e.target.value)} placeholder="Carbon dioxide" step="0.001" />
          </div>
          <div className="input-group">
            <label>CH4 (tCO2e)</label>
            <input type="number" value={data.ghg_ch4 || ''} onChange={e => onChange('ghg_ch4', e.target.value)} placeholder="Methane" step="0.001" />
          </div>
          <div className="input-group">
            <label>N2O (tCO2e)</label>
            <input type="number" value={data.ghg_n2o || ''} onChange={e => onChange('ghg_n2o', e.target.value)} placeholder="Nitrous oxide" step="0.001" />
          </div>
          <div className="input-group">
            <label>HFCs (tCO2e)</label>
            <input type="number" value={data.ghg_hfcs || ''} onChange={e => onChange('ghg_hfcs', e.target.value)} placeholder="Hydrofluorocarbons" step="0.001" />
          </div>
          <div className="input-group">
            <label>PFCs (tCO2e)</label>
            <input type="number" value={data.ghg_pfcs || ''} onChange={e => onChange('ghg_pfcs', e.target.value)} placeholder="Perfluorocarbons" step="0.001" />
          </div>
          <div className="input-group">
            <label>SF6 (tCO2e)</label>
            <input type="number" value={data.ghg_sf6 || ''} onChange={e => onChange('ghg_sf6', e.target.value)} placeholder="Sulphur hexafluoride" step="0.001" />
          </div>
          <div className="input-group">
            <label>NF3 (tCO2e)</label>
            <input type="number" value={data.ghg_nf3 || ''} onChange={e => onChange('ghg_nf3', e.target.value)} placeholder="Nitrogen trifluoride" step="0.001" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">1.3</span>
          <div className="q-title">Total Scope 2 Emissions <span className="required">*</span></div>
          <span className="q-unit">tCO2e</span>
        </div>
        <div className="q-description">Indirect GHG emissions from purchased electricity, steam, heating, and cooling. Quantified using location-based or market-based emission factors.</div>
        <div className="q-example"><strong>Examples:</strong> Grid electricity purchased (kWh to tCO2e), purchased steam/hot water</div>
        <div className="input-group">
          <label>Total Scope 2 Emissions (tCO2e)</label>
          <input type="number" value={data.ghg_scope2_total || ''} onChange={e => onChange('ghg_scope2_total', e.target.value)} placeholder="Enter value in tCO2e" step="0.001" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">1.4</span>
          <div className="q-title">GHG Emission Intensity (Scope 1+2) <span className="required">*</span></div>
        </div>
        <div className="q-description">Intensity metrics: (A) Total Scope 1+2 emissions per unit of revenue adjusted for PPP. (B) Total Scope 1+2 emissions per unit of output/product.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>Intensity A: tCO2e / INR Crore Revenue</label>
            <input type="number" value={data.ghg_intensity_a || ''} onChange={e => onChange('ghg_intensity_a', e.target.value)} placeholder="tCO2e per Crore" step="0.0001" />
          </div>
          <div className="input-group">
            <label>Intensity B: tCO2e / Unit of Output</label>
            <input type="number" value={data.ghg_intensity_b || ''} onChange={e => onChange('ghg_intensity_b', e.target.value)} placeholder="tCO2e per unit" step="0.0001" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Supporting Evidence for GHG Data</div></div>
        <div className="q-description">Upload emission calculation sheets, energy audit reports, or third-party verification certificates.</div>
        <FileUpload label="Upload GHG calculation evidence or browse files" field="ghg_evidence" onToast={onToast} />
        <div className="input-group" style={{ marginTop: 14 }}>
          <label>Additional remarks / methodology used</label>
          <textarea value={data.ghg_remarks || ''} onChange={e => onChange('ghg_remarks', e.target.value)} placeholder="Describe the methodology, emission factors, or standards used (e.g., GHG Protocol, IPCC AR5 factors)" />
        </div>
      </div>
    </div>
  );
}
