import YesNo from '../YesNo';
import FileUpload from '../FileUpload';

export default function GenderDiversity({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">6</span> Enabling Gender Diversity in Business</h2>
        <p>Report gender wage distribution and POSH (Prevention of Sexual Harassment) compliance data.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#9792;</div>
        <div className="intro-text">
          <h3>Gender Equity</h3>
          <p>These metrics assess the organization's commitment to gender pay equity and a safe workplace for all employees.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">6.1</span>
          <div className="q-title">Gross Wages Paid to Females as % of Total Wages <span className="required">*</span></div>
          <span className="q-unit">%</span>
        </div>
        <div className="q-description">Proportion of total wages paid to female workforce relative to the overall wage bill, reflecting gender pay distribution.</div>
        <div className="input-group">
          <label>Female Wages as % of Total Wages</label>
          <input type="number" value={data.gender_wage_pct || ''} onChange={e => onChange('gender_wage_pct', e.target.value)} placeholder="e.g. 18" step="0.01" min="0" max="100" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">6.2</span>
          <div className="q-title">Total POSH Complaints Reported <span className="required">*</span></div>
          <span className="q-unit">Number</span>
        </div>
        <div className="q-description">Total complaints received under the Prevention of Sexual Harassment (POSH) Act during the reporting period.</div>
        <div className="input-group">
          <label>Number of POSH Complaints Filed</label>
          <input type="number" value={data.posh_total || ''} onChange={e => onChange('posh_total', e.target.value)} placeholder="Number" min="0" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">6.3</span>
          <div className="q-title">POSH Complaints as % of Female Employees/Workers <span className="required">*</span></div>
          <span className="q-unit">%</span>
        </div>
        <div className="q-description">POSH complaint incidence rate: (total POSH complaints / total female workforce) x 100.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>Incidence Rate (%)</label>
            <input type="number" value={data.posh_incidence_pct || ''} onChange={e => onChange('posh_incidence_pct', e.target.value)} placeholder="e.g. 0.5" step="0.01" />
          </div>
          <div className="input-group">
            <label>Total Female Employees + Workers</label>
            <input type="number" value={data.female_workforce || ''} onChange={e => onChange('female_workforce', e.target.value)} placeholder="e.g. 400" min="0" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">6.4</span>
          <div className="q-title">POSH Complaints Upheld <span className="required">*</span></div>
          <span className="q-unit">Number / %</span>
        </div>
        <div className="q-description">Number of POSH complaints investigated and found valid by the Internal Complaints Committee (ICC).</div>
        <div className="input-group">
          <label>Complaints Upheld</label>
          <input type="number" value={data.posh_upheld || ''} onChange={e => onChange('posh_upheld', e.target.value)} placeholder="Number of upheld cases" min="0" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Gender Diversity Evidence</div></div>
        <YesNo label="Is there an ICC (Internal Complaints Committee) constituted as per POSH Act?" field="icc_constituted" value={data.icc_constituted} onChange={onChange} />
        <FileUpload label="Upload POSH annual report, ICC composition details, or diversity policy" field="gender_evidence" onToast={onToast} />
      </div>
    </div>
  );
}
