import YesNo from '../YesNo';
import FileUpload from '../FileUpload';

export default function EmployeeWellbeing({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">5</span> Enhancing Employee Wellbeing and Safety</h2>
        <p>Report spending on employee welfare, workplace injury statistics, and fatalities.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#128106;</div>
        <div className="intro-text">
          <h3>People First</h3>
          <p>Employee wellbeing and safety metrics reflect the organization's commitment to its workforce and occupational health standards.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">5.1</span>
          <div className="q-title">Spending on Employee Wellbeing Measures <span className="required">*</span></div>
          <span className="q-unit">% of Revenue</span>
        </div>
        <div className="q-description">Total annual expenditure on employee well-being initiatives including welfare, health &amp; safety, training, mental well-being, insurance, and support programs.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>Wellbeing Spend (% of Total Revenue)</label>
            <input type="number" value={data.emp_wellbeing_pct || ''} onChange={e => onChange('emp_wellbeing_pct', e.target.value)} placeholder="e.g. 2.5" step="0.01" />
          </div>
          <div className="input-group">
            <label>Absolute Amount (INR Lakhs)</label>
            <input type="number" value={data.emp_wellbeing_amount || ''} onChange={e => onChange('emp_wellbeing_amount', e.target.value)} placeholder="e.g. 150" step="0.01" />
          </div>
        </div>
        <div className="input-group" style={{ marginTop: 12 }}>
          <label>Key wellbeing initiatives undertaken</label>
          <textarea value={data.emp_wellbeing_details || ''} onChange={e => onChange('emp_wellbeing_details', e.target.value)} placeholder="e.g. Health camps, insurance premiums, safety training, mental health programs, EAP" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">5.2</span>
          <div className="q-title">Number of Permanent Disabilities <span className="required">*</span></div>
          <span className="q-unit">Number</span>
        </div>
        <div className="q-description">Total workplace incidents resulting in permanent disability to employees or workers.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>Employees</label>
            <input type="number" value={data.emp_perm_disability_emp || ''} onChange={e => onChange('emp_perm_disability_emp', e.target.value)} placeholder="Number" min="0" />
          </div>
          <div className="input-group">
            <label>Workers (contractual)</label>
            <input type="number" value={data.emp_perm_disability_worker || ''} onChange={e => onChange('emp_perm_disability_worker', e.target.value)} placeholder="Number" min="0" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">5.3</span>
          <div className="q-title">Lost Time Injury Frequency Rate (LTIFR) <span className="required">*</span></div>
          <span className="q-unit">Value</span>
        </div>
        <div className="q-description">Number of work-related injuries resulting in lost workdays per million hours worked. A key indicator of workplace safety performance.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>LTIFR - Employees</label>
            <input type="number" value={data.emp_ltifr_emp || ''} onChange={e => onChange('emp_ltifr_emp', e.target.value)} placeholder="e.g. 0.35" step="0.01" />
          </div>
          <div className="input-group">
            <label>LTIFR - Workers</label>
            <input type="number" value={data.emp_ltifr_worker || ''} onChange={e => onChange('emp_ltifr_worker', e.target.value)} placeholder="e.g. 0.52" step="0.01" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">5.4</span>
          <div className="q-title">Number of Fatalities <span className="required">*</span></div>
          <span className="q-unit">Number</span>
        </div>
        <div className="q-description">Total work-related fatalities among employees and workers during the reporting period.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>Fatalities - Employees</label>
            <input type="number" value={data.emp_fatalities_emp || ''} onChange={e => onChange('emp_fatalities_emp', e.target.value)} placeholder="Number" min="0" />
          </div>
          <div className="input-group">
            <label>Fatalities - Workers</label>
            <input type="number" value={data.emp_fatalities_worker || ''} onChange={e => onChange('emp_fatalities_worker', e.target.value)} placeholder="Number" min="0" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Safety Policy &amp; Certifications</div></div>
        <YesNo label="Does the entity have ISO 45001 or equivalent OHS certification?" field="emp_iso45001" value={data.emp_iso45001} onChange={onChange} />
        <FileUpload label="Upload safety policy, ISO certificate, or incident reports" field="safety_evidence" onToast={onToast} />
      </div>
    </div>
  );
}
