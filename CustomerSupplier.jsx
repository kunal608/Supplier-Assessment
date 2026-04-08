import YesNo from '../YesNo';
import FileUpload from '../FileUpload';

export default function CustomerSupplier({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">8</span> Fairness in Engaging with Customers and Suppliers</h2>
        <p>Report data security incidents and supplier payment practices.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#129309;</div>
        <div className="intro-text">
          <h3>Ethical Engagement</h3>
          <p>These metrics assess the organization's fairness in data handling and prompt payment practices toward suppliers.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">8.1</span>
          <div className="q-title">Data Breach Incidents as % of Total Cyber Security Events <span className="required">*</span></div>
          <span className="q-unit">%</span>
        </div>
        <div className="q-description">Percentage of total reported cyber incidents that resulted in the compromise of customer data.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>Data Breach % of Total Incidents</label>
            <input type="number" value={data.fair_databreach_pct || ''} onChange={e => onChange('fair_databreach_pct', e.target.value)} placeholder="e.g. 20" step="0.01" min="0" max="100" />
          </div>
          <div className="input-group">
            <label>Total Cyber Security Incidents</label>
            <input type="number" value={data.fair_cyber_total || ''} onChange={e => onChange('fair_cyber_total', e.target.value)} placeholder="Number" min="0" />
          </div>
          <div className="input-group">
            <label>Incidents Involving Customer Data Loss</label>
            <input type="number" value={data.fair_customer_breach || ''} onChange={e => onChange('fair_customer_breach', e.target.value)} placeholder="Number" min="0" />
          </div>
        </div>
        <div className="input-group" style={{ marginTop: 12 }}>
          <label>Details of corrective actions taken</label>
          <textarea value={data.fair_breach_actions || ''} onChange={e => onChange('fair_breach_actions', e.target.value)} placeholder="Describe corrective actions, improvements, or remediation steps" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <span className="q-number">8.2</span>
          <div className="q-title">Number of Days of Accounts Payable <span className="required">*</span></div>
          <span className="q-unit">Days</span>
        </div>
        <div className="q-description">Average number of days the company takes to settle payments to suppliers, reflecting payment efficiency.</div>
        <div className="input-group">
          <label>Days Payable Outstanding (DPO)</label>
          <input type="number" value={data.fair_dpo || ''} onChange={e => onChange('fair_dpo', e.target.value)} placeholder="e.g. 45" step="1" min="0" />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Governance &amp; Compliance</div></div>
        <YesNo label="Does the entity have a data privacy / cybersecurity policy in place?" field="fair_privacy_policy" value={data.fair_privacy_policy} onChange={onChange} />
        <YesNo label="Is the entity ISO 27001 certified?" field="fair_iso27001" value={data.fair_iso27001} onChange={onChange} />
        <FileUpload label="Upload cybersecurity policy, ISO 27001 certificate, or audit reports" field="fair_evidence" onToast={onToast} />
      </div>
    </div>
  );
}
