import YesNo from '../YesNo';

const SECTION_NAMES = [
  'Supplier Information', 'GHG Footprint', 'Water Footprint', 'Energy Footprint',
  'Circularity / Waste', 'Employee Wellbeing', 'Gender Diversity',
  'Inclusive Development', 'Customers & Suppliers', 'Open-ness of Business'
];

// Fields that belong to each section (for completeness check display)
const SECTION_FIELDS = [
  ['company_name', 'cin', 'industry', 'contact_name', 'contact_email', 'fy_start', 'fy_end', 'revenue'],
  ['ghg_scope1_total', 'ghg_co2', 'ghg_scope2_total', 'ghg_intensity_a', 'ghg_intensity_b'],
  ['water_total', 'water_intensity_a', 'water_intensity_b', 'water_discharge_surface'],
  ['energy_total', 'energy_electrical', 'energy_renewable_pct', 'energy_intensity_a', 'energy_intensity_b'],
  ['waste_plastic', 'waste_total', 'waste_intensity_a', 'waste_intensity_b', 'waste_recovered', 'waste_disposed'],
  ['emp_wellbeing_pct', 'emp_perm_disability_emp', 'emp_ltifr_emp', 'emp_fatalities_emp'],
  ['gender_wage_pct', 'posh_total', 'posh_incidence_pct', 'posh_upheld'],
  ['inclusive_msme_pct', 'inclusive_smalltown_pct'],
  ['fair_databreach_pct', 'fair_cyber_total', 'fair_dpo'],
  ['open_trading_pct', 'open_dealer_pct', 'open_rpt_purchases', 'open_rpt_sales'],
];

function getSectionStatus(fields, data) {
  const filled = fields.filter(f => data[f] !== undefined && data[f] !== '').length;
  if (filled === 0) return 'empty';
  if (filled === fields.length) return 'complete';
  return 'partial';
}

export default function ReviewSubmit({ data, onChange, onNavigate }) {
  return (
    <div>
      <div className="section-header">
        <h2>Review &amp; Submit</h2>
        <p>Review your submission summary before final submission.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#9989;</div>
        <div className="intro-text">
          <h3>Final Review</h3>
          <p>Please review the completion status of each section below. Sections marked incomplete should be revisited before submission. You can also save your progress as a draft.</p>
        </div>
      </div>

      {/* Review Summary */}
      <div style={{ marginBottom: 20 }}>
        {SECTION_NAMES.map((name, idx) => {
          const status = getSectionStatus(SECTION_FIELDS[idx], data);
          return (
            <div
              key={idx}
              className="question-card"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', marginBottom: 10 }}
              onClick={() => onNavigate(idx)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="nav-icon" style={{
                  background: status === 'complete' ? 'var(--success)' : status === 'partial' ? 'var(--warning)' : 'var(--bg)',
                  color: status !== 'empty' ? '#fff' : 'var(--text-light)',
                  width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.85rem', fontWeight: 600, flexShrink: 0
                }}>
                  {idx + 1}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>{name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: 2 }}>
                    {status === 'complete' ? '✓ Complete' : status === 'partial' ? '⚠ Partially filled' : '○ Not started'}
                  </div>
                </div>
              </div>
              <span style={{
                fontSize: '0.75rem', fontWeight: 600, padding: '4px 12px', borderRadius: 20,
                background: status === 'complete' ? 'rgba(46,204,113,0.1)' : status === 'partial' ? 'rgba(243,156,18,0.1)' : 'var(--bg)',
                color: status === 'complete' ? 'var(--success)' : status === 'partial' ? 'var(--warning)' : 'var(--text-light)',
              }}>
                {status === 'complete' ? 'Complete' : status === 'partial' ? 'Partial' : 'Empty'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Declaration */}
      <div className="question-card" style={{ marginTop: 20 }}>
        <div className="q-header"><div className="q-title">Declaration</div></div>
        <YesNo
          label="I hereby declare that the information provided above is true and accurate to the best of my knowledge."
          field="declaration"
          value={data.declaration}
          onChange={onChange}
        />
        {/* Override default Yes/No labels for the declaration */}
        <div className="input-grid">
          <div className="input-group">
            <label>Authorized Signatory Name</label>
            <input type="text" value={data.signatory_name || ''} onChange={e => onChange('signatory_name', e.target.value)} placeholder="Full name" />
          </div>
          <div className="input-group">
            <label>Date of Submission</label>
            <input type="date" value={data.submission_date || ''} onChange={e => onChange('submission_date', e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  );
}
