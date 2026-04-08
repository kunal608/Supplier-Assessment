import FileUpload from '../FileUpload';

export default function WasteManagement({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">4</span> Circularity / Waste Management</h2>
        <p>Report all waste streams (A-H), recovery, disposal, and intensity metrics.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#9851;</div>
        <div className="intro-text">
          <h3>Circular Economy</h3>
          <p>Waste data demonstrates material efficiency and progress towards zero-waste goals across operations.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <div className="q-title">Waste Streams by Category (A-H) <span className="required">*</span></div>
          <span className="q-unit">Tonnes</span>
        </div>
        <div className="q-description">Report the total waste generated under each category during the reporting period.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>4.1 Plastic Waste - A (tonnes)</label>
            <input type="number" value={data.waste_plastic || ''} onChange={e => onChange('waste_plastic', e.target.value)} placeholder="Plastic waste" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.2 E-Waste - B (tonnes)</label>
            <input type="number" value={data.waste_ewaste || ''} onChange={e => onChange('waste_ewaste', e.target.value)} placeholder="E-waste" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.3 Bio-medical Waste - C (tonnes)</label>
            <input type="number" value={data.waste_biomedical || ''} onChange={e => onChange('waste_biomedical', e.target.value)} placeholder="Bio-medical waste" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.4 C&amp;D Waste - D (tonnes)</label>
            <input type="number" value={data.waste_construction || ''} onChange={e => onChange('waste_construction', e.target.value)} placeholder="Construction &amp; demolition" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.5 Battery Waste - E (tonnes)</label>
            <input type="number" value={data.waste_battery || ''} onChange={e => onChange('waste_battery', e.target.value)} placeholder="Battery waste" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.6 Radioactive Waste - F (tonnes)</label>
            <input type="number" value={data.waste_radioactive || ''} onChange={e => onChange('waste_radioactive', e.target.value)} placeholder="Radioactive waste" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.7 Other Hazardous - G (tonnes)</label>
            <input type="number" value={data.waste_hazardous || ''} onChange={e => onChange('waste_hazardous', e.target.value)} placeholder="Other hazardous waste" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.8 Other Non-hazardous - H (tonnes)</label>
            <input type="number" value={data.waste_nonhazardous || ''} onChange={e => onChange('waste_nonhazardous', e.target.value)} placeholder="Non-hazardous waste" step="0.01" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">4.9</span>
          <div className="q-title">Total Waste Generated <span className="required">*</span></div>
          <span className="q-unit">Tonnes</span>
        </div>
        <div className="q-description">Aggregate of all waste types (A through H) generated during the reporting period.</div>
        <div className="input-group">
          <label>Total Waste (Tonnes) - Sum of A through H</label>
          <input type="number" value={data.waste_total || ''} onChange={e => onChange('waste_total', e.target.value)} placeholder="Total waste generated" step="0.01" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <div className="q-title">Waste Intensity Metrics <span className="required">*</span></div>
        </div>
        <div className="input-grid">
          <div className="input-group">
            <label>4.10 Waste Intensity A (MT / INR Crore)</label>
            <input type="number" value={data.waste_intensity_a || ''} onChange={e => onChange('waste_intensity_a', e.target.value)} placeholder="Tonnes per Crore" step="0.0001" />
          </div>
          <div className="input-group">
            <label>4.11 Waste Intensity B (MT / Unit Output)</label>
            <input type="number" value={data.waste_intensity_b || ''} onChange={e => onChange('waste_intensity_b', e.target.value)} placeholder="Tonnes per unit" step="0.0001" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <div className="q-title">Waste Recovery &amp; Disposal <span className="required">*</span></div>
          <span className="q-unit">Tonnes</span>
        </div>
        <div className="input-grid">
          <div className="input-group">
            <label>4.12 Waste Recovered (Tonnes)</label>
            <input type="number" value={data.waste_recovered || ''} onChange={e => onChange('waste_recovered', e.target.value)} placeholder="Reused/recycled/composted" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.13 Recovery Intensity (Recovered / Total)</label>
            <input type="number" value={data.waste_recovery_intensity || ''} onChange={e => onChange('waste_recovery_intensity', e.target.value)} placeholder="Ratio" step="0.0001" />
          </div>
          <div className="input-group">
            <label>4.14 Waste Disposed (Tonnes)</label>
            <input type="number" value={data.waste_disposed || ''} onChange={e => onChange('waste_disposed', e.target.value)} placeholder="Landfilled/incinerated" step="0.01" />
          </div>
          <div className="input-group">
            <label>4.15 Disposal Intensity (Disposed / Total)</label>
            <input type="number" value={data.waste_disposal_intensity || ''} onChange={e => onChange('waste_disposal_intensity', e.target.value)} placeholder="Ratio" step="0.0001" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Supporting Evidence for Waste Data</div></div>
        <FileUpload label="Upload waste manifests, recycler certificates, or SPCB returns" field="waste_evidence" onToast={onToast} />
        <div className="input-group" style={{ marginTop: 14 }}>
          <label>Remarks on waste management practices</label>
          <textarea value={data.waste_remarks || ''} onChange={e => onChange('waste_remarks', e.target.value)} placeholder="Describe waste segregation, authorized recycler details, zero-waste-to-landfill status, etc." />
        </div>
      </div>
    </div>
  );
}
