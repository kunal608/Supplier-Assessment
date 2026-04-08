import YesNo from '../YesNo';
import FileUpload from '../FileUpload';

export default function SupplierInfo({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2>Supplier Information</h2>
        <p>Please provide your company details and the reporting period for this BRSR Core assessment.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#128196;</div>
        <div className="intro-text">
          <h3>About This Questionnaire</h3>
          <p>This form collects BRSR Core KPI data across 9 ESG topics for reasonable assurance purposes. All fields marked with <span className="required">*</span> are mandatory. You can save your progress as a draft and return later to complete it.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="info-grid">
          <div className="input-group">
            <label>Company / Supplier Name <span className="required">*</span></label>
            <input type="text" value={data.company_name || ''} onChange={e => onChange('company_name', e.target.value)} placeholder="Enter company name" />
          </div>
          <div className="input-group">
            <label>CIN / Registration Number <span className="required">*</span></label>
            <input type="text" value={data.cin || ''} onChange={e => onChange('cin', e.target.value)} placeholder="e.g. L12345MH2020PLC123456" />
          </div>
          <div className="input-group">
            <label>Industry / Sector <span className="required">*</span></label>
            <input type="text" value={data.industry || ''} onChange={e => onChange('industry', e.target.value)} placeholder="e.g. Manufacturing, IT Services" />
          </div>
          <div className="input-group">
            <label>Registered Address</label>
            <input type="text" value={data.address || ''} onChange={e => onChange('address', e.target.value)} placeholder="Full registered address" />
          </div>
          <div className="input-group">
            <label>Contact Person Name <span className="required">*</span></label>
            <input type="text" value={data.contact_name || ''} onChange={e => onChange('contact_name', e.target.value)} placeholder="Name of primary contact" />
          </div>
          <div className="input-group">
            <label>Contact Email <span className="required">*</span></label>
            <input type="email" value={data.contact_email || ''} onChange={e => onChange('contact_email', e.target.value)} placeholder="email@company.com" />
          </div>
          <div className="input-group">
            <label>Contact Phone</label>
            <input type="tel" value={data.contact_phone || ''} onChange={e => onChange('contact_phone', e.target.value)} placeholder="+91-XXXXX-XXXXX" />
          </div>
          <div className="input-group">
            <label>Designation</label>
            <input type="text" value={data.contact_designation || ''} onChange={e => onChange('contact_designation', e.target.value)} placeholder="e.g. Sustainability Head" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Reporting Period <span className="required">*</span></div></div>
        <div className="input-grid">
          <div className="input-group">
            <label>Financial Year Start</label>
            <input type="date" value={data.fy_start || ''} onChange={e => onChange('fy_start', e.target.value)} />
          </div>
          <div className="input-group">
            <label>Financial Year End</label>
            <input type="date" value={data.fy_end || ''} onChange={e => onChange('fy_end', e.target.value)} />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Assurance Readiness</div></div>
        <YesNo label="Has your company previously reported under BRSR framework?" field="prev_brsr" value={data.prev_brsr} onChange={onChange} />
        <YesNo label="Is your ESG data verified by a third-party assurance provider?" field="third_party" value={data.third_party} onChange={onChange} />
        <div className="input-group">
          <label>Upload previous BRSR report (if available)</label>
          <FileUpload field="prev_report" onToast={onToast} />
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Total Revenue from Operations (for intensity calculations) <span className="required">*</span></div></div>
        <div className="input-grid">
          <div className="input-group">
            <label>Revenue (INR Crore)</label>
            <input type="number" value={data.revenue || ''} onChange={e => onChange('revenue', e.target.value)} placeholder="e.g. 500" step="0.01" />
          </div>
          <div className="input-group">
            <label>Total Output (Units / Tonnes / MW etc.)</label>
            <input type="number" value={data.total_output || ''} onChange={e => onChange('total_output', e.target.value)} placeholder="e.g. 50000" step="0.01" />
          </div>
          <div className="input-group">
            <label>Unit of Output</label>
            <input type="text" value={data.output_unit || ''} onChange={e => onChange('output_unit', e.target.value)} placeholder="e.g. Tonnes, MW, Units" />
          </div>
          <div className="input-group">
            <label>Total number of employees and workers</label>
            <input type="number" value={data.total_employees || ''} onChange={e => onChange('total_employees', e.target.value)} placeholder="e.g. 2500" />
          </div>
        </div>
      </div>
    </div>
  );
}
