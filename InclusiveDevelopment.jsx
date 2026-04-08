import FileUpload from '../FileUpload';

export default function InclusiveDevelopment({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">7</span> Enabling Inclusive Development</h2>
        <p>Report MSME sourcing and geographic wage distribution to smaller towns.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#127758;</div>
        <div className="intro-text">
          <h3>Inclusive Growth</h3>
          <p>These KPIs measure how the organization supports MSMEs, local suppliers, and equitable distribution of economic benefits across geographies.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">7.1</span>
          <div className="q-title">Input Material from MSMEs / Small Producers / Within India as % of Total Purchases <span className="required">*</span></div>
          <span className="q-unit">%</span>
        </div>
        <div className="q-description">Proportion of total procurement value sourced from MSMEs, local suppliers, or domestic vendors.</div>
        <div className="q-example"><strong>Examples:</strong> % of annual procurement from Indian MSMEs, spend on local raw material suppliers</div>
        <div className="input-grid">
          <div className="input-group">
            <label>MSME/Local Procurement (%)</label>
            <input type="number" value={data.inclusive_msme_pct || ''} onChange={e => onChange('inclusive_msme_pct', e.target.value)} placeholder="e.g. 35" step="0.01" min="0" max="100" />
          </div>
          <div className="input-group">
            <label>Absolute Procurement Value (INR Lakhs)</label>
            <input type="number" value={data.inclusive_msme_value || ''} onChange={e => onChange('inclusive_msme_value', e.target.value)} placeholder="e.g. 5000" step="0.01" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">7.2</span>
          <div className="q-title">Wages Paid in Smaller Towns as % of Total Wage Cost <span className="required">*</span></div>
          <span className="q-unit">%</span>
        </div>
        <div className="q-description">Share of total wage bill allocated to employees in non-metro (non-Tier-1) locations, reflecting geographic wage distribution.</div>
        <div className="input-group">
          <label>Small Town Wages (%)</label>
          <input type="number" value={data.inclusive_smalltown_pct || ''} onChange={e => onChange('inclusive_smalltown_pct', e.target.value)} placeholder="e.g. 42" step="0.01" min="0" max="100" />
        </div>
        <div className="input-group" style={{ marginTop: 12 }}>
          <label>Locations / towns covered</label>
          <textarea value={data.inclusive_locations || ''} onChange={e => onChange('inclusive_locations', e.target.value)} placeholder="List Tier-2/Tier-3 locations where workforce is based" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Supporting Evidence</div></div>
        <FileUpload label="Upload MSME vendor list, GeM procurement data, or payroll breakdown" field="inclusive_evidence" onToast={onToast} />
      </div>
    </div>
  );
}
