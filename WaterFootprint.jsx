import FileUpload from '../FileUpload';

export default function WaterFootprint({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">2</span> Water Footprint</h2>
        <p>Report water consumption, intensity metrics, and discharge details with treatment levels.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#128167;</div>
        <div className="intro-text">
          <h3>Water Stewardship</h3>
          <p>Water data is essential for assessing operational water risk and responsible water management practices across the supply chain.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">2.1</span>
          <div className="q-title">Total Water Consumption <span className="required">*</span></div>
          <span className="q-unit">KL</span>
        </div>
        <div className="q-description">Total water consumption within operations, including freshwater and other sources, excluding water that is treated, recycled, and returned to the original source.</div>
        <div className="q-example"><strong>Examples:</strong> Borewell extraction (kL), municipal water (kL), surface water withdrawal (kL)</div>
        <div className="input-group">
          <label>Total Water Consumed (KL)</label>
          <input type="number" value={data.water_total || ''} onChange={e => onChange('water_total', e.target.value)} placeholder="Enter value in kilolitres" step="0.01" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">2.2</span>
          <div className="q-title">Water Consumption Intensity - A <span className="required">*</span></div>
          <span className="q-unit">KL / INR (PPP adj.)</span>
        </div>
        <div className="q-description">Water consumption per unit of revenue, providing a measure of water use per unit of economic output.</div>
        <div className="input-group">
          <label>Intensity A: KL / INR Crore Revenue</label>
          <input type="number" value={data.water_intensity_a || ''} onChange={e => onChange('water_intensity_a', e.target.value)} placeholder="kL per Crore" step="0.0001" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">2.3</span>
          <div className="q-title">Water Consumption Intensity - B <span className="required">*</span></div>
          <span className="q-unit">KL / Product</span>
        </div>
        <div className="q-description">Water consumption per unit of production or output.</div>
        <div className="input-group">
          <label>Intensity B: KL / Unit of Output</label>
          <input type="number" value={data.water_intensity_b || ''} onChange={e => onChange('water_intensity_b', e.target.value)} placeholder="kL per unit of output" step="0.0001" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">2.4</span>
          <div className="q-title">Water Discharge by Destination and Level of Treatment <span className="required">*</span></div>
          <span className="q-unit">KL</span>
        </div>
        <div className="q-description">Total volume of water discharged to various destinations with the corresponding level of treatment (untreated, primary, secondary, tertiary).</div>
        <div className="q-example"><strong>Examples:</strong> 500 kL/day to CETP (secondary treated), 300 kL/day tertiary treated reused, 200 kL/day to surface water post-primary treatment</div>
        <div className="sub-section">
          <h4>&#128204; Discharge Details</h4>
          <div className="input-grid">
            <div className="input-group">
              <label>Surface Water Bodies (KL)</label>
              <input type="number" value={data.water_discharge_surface || ''} onChange={e => onChange('water_discharge_surface', e.target.value)} placeholder="KL" step="0.01" />
            </div>
            <div className="input-group">
              <label>Municipal Drainage (KL)</label>
              <input type="number" value={data.water_discharge_municipal || ''} onChange={e => onChange('water_discharge_municipal', e.target.value)} placeholder="KL" step="0.01" />
            </div>
            <div className="input-group">
              <label>Groundwater Recharge (KL)</label>
              <input type="number" value={data.water_discharge_groundwater || ''} onChange={e => onChange('water_discharge_groundwater', e.target.value)} placeholder="KL" step="0.01" />
            </div>
            <div className="input-group">
              <label>CETP / TSDF (KL)</label>
              <input type="number" value={data.water_discharge_cetp || ''} onChange={e => onChange('water_discharge_cetp', e.target.value)} placeholder="KL" step="0.01" />
            </div>
          </div>
          <div className="input-group" style={{ marginTop: 14 }}>
            <label>Treatment Level &amp; Details</label>
            <textarea value={data.water_discharge_details || ''} onChange={e => onChange('water_discharge_details', e.target.value)} placeholder="Describe treatment levels applied (untreated / primary / secondary / tertiary) and reuse practices" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Supporting Evidence for Water Data</div></div>
        <FileUpload label="Upload water meter readings, ZLD certificates, or consent orders" field="water_evidence" onToast={onToast} />
        <div className="input-group" style={{ marginTop: 14 }}>
          <label>Remarks</label>
          <textarea value={data.water_remarks || ''} onChange={e => onChange('water_remarks', e.target.value)} placeholder="Additional notes on water sources, recycling practices, ZLD status, etc." />
        </div>
      </div>
    </div>
  );
}
