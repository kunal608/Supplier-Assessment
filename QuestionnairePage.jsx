import { useState, useCallback, useRef, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import BottomBar from '../components/BottomBar';
import SupplierInfo from '../components/sections/SupplierInfo';
import GHGFootprint from '../components/sections/GHGFootprint';
import WaterFootprint from '../components/sections/WaterFootprint';
import EnergyFootprint from '../components/sections/EnergyFootprint';
import WasteManagement from '../components/sections/WasteManagement';
import EmployeeWellbeing from '../components/sections/EmployeeWellbeing';
import GenderDiversity from '../components/sections/GenderDiversity';
import InclusiveDevelopment from '../components/sections/InclusiveDevelopment';
import CustomerSupplier from '../components/sections/CustomerSupplier';
import OpennessOfBusiness from '../components/sections/OpennessOfBusiness';
import ReviewSubmit from '../components/sections/ReviewSubmit';

const TOTAL_SECTIONS = 11;

// Fields per section used for completion dot calculation
const SECTION_FIELDS = [
  ['company_name', 'cin', 'industry', 'contact_name', 'contact_email', 'fy_start', 'fy_end', 'revenue'],
  ['ghg_scope1_total', 'ghg_co2', 'ghg_ch4', 'ghg_n2o', 'ghg_hfcs', 'ghg_pfcs', 'ghg_sf6', 'ghg_nf3', 'ghg_scope2_total', 'ghg_intensity_a', 'ghg_intensity_b'],
  ['water_total', 'water_intensity_a', 'water_intensity_b', 'water_discharge_surface', 'water_discharge_municipal', 'water_discharge_groundwater', 'water_discharge_cetp'],
  ['energy_total', 'energy_electrical', 'energy_thermal', 'energy_renewable_pct', 'energy_intensity_a', 'energy_intensity_b'],
  ['waste_plastic', 'waste_ewaste', 'waste_biomedical', 'waste_construction', 'waste_battery', 'waste_radioactive', 'waste_hazardous', 'waste_nonhazardous', 'waste_total', 'waste_intensity_a', 'waste_intensity_b', 'waste_recovered', 'waste_disposed'],
  ['emp_wellbeing_pct', 'emp_wellbeing_amount', 'emp_perm_disability_emp', 'emp_perm_disability_worker', 'emp_ltifr_emp', 'emp_ltifr_worker', 'emp_fatalities_emp', 'emp_fatalities_worker'],
  ['gender_wage_pct', 'posh_total', 'posh_incidence_pct', 'female_workforce', 'posh_upheld'],
  ['inclusive_msme_pct', 'inclusive_msme_value', 'inclusive_smalltown_pct'],
  ['fair_databreach_pct', 'fair_cyber_total', 'fair_customer_breach', 'fair_dpo'],
  ['open_trading_pct', 'open_trading_count', 'open_trading_top10_pct', 'open_dealer_pct', 'open_dealer_count', 'open_dealer_top10_pct', 'open_rpt_purchases', 'open_rpt_sales', 'open_rpt_loans', 'open_rpt_investments'],
  // Section 10 (Review & Submit) has no tracked fields
];

function calcDots(formData) {
  // Returns object: { 1: 'complete'|'partial'|'', 2: ..., ..., 9: ... }
  const dots = {};
  for (let i = 1; i <= 9; i++) {
    const fields = SECTION_FIELDS[i];
    const filled = fields.filter(f => formData[f] !== undefined && formData[f] !== '').length;
    if (filled === 0) dots[i] = '';
    else if (filled === fields.length) dots[i] = 'complete';
    else dots[i] = 'partial';
  }
  return dots;
}

function calcProgress(formData) {
  // Count total filled fields across all sections 0-9
  let total = 0;
  let filled = 0;
  for (let i = 0; i <= 9; i++) {
    const fields = SECTION_FIELDS[i];
    total += fields.length;
    filled += fields.filter(f => formData[f] !== undefined && formData[f] !== '').length;
  }
  return total > 0 ? (filled / total) * 100 : 0;
}

function Toast({ message, isError, visible }) {
  return (
    <div className={`toast${visible ? ' show' : ''}${isError ? ' error' : ''}`}>
      {isError ? '⚠' : '✓'} {message}
    </div>
  );
}

export default function QuestionnairePage() {
  const [current, setCurrent] = useState(0);
  const [formData, setFormData] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', isError: false });
  const draftInputRef = useRef();
  const mainRef = useRef();

  // Scroll to top on section change
  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [current]);

  const showToast = useCallback((message, isError = false) => {
    setToast({ visible: true, message, isError });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 3000);
  }, []);

  const handleChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleNavigate = useCallback((idx) => {
    setCurrent(idx);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrent(c => Math.max(0, c - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrent(c => Math.min(TOTAL_SECTIONS - 1, c + 1));
  }, []);

  // ─────────────────────────────────────────────────────────────────────────────
  // SAVE DRAFT: Download JSON file to user's computer
  // BACKEND: Replace this with POST /api/draft { formData } → returns draftId
  // ─────────────────────────────────────────────────────────────────────────────
  const handleSave = useCallback(() => {
    const blob = new Blob([JSON.stringify({ version: 1, savedAt: new Date().toISOString(), formData }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brsr-draft-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Draft saved successfully!');
  }, [formData, showToast]);

  // ─────────────────────────────────────────────────────────────────────────────
  // LOAD DRAFT: Open JSON file and restore formData
  // BACKEND: Replace with GET /api/draft/:draftId → returns { formData }
  // ─────────────────────────────────────────────────────────────────────────────
  const handleLoad = useCallback(() => {
    draftInputRef.current.click();
  }, []);

  const handleDraftFile = useCallback((e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.formData) {
          setFormData(parsed.formData);
          showToast('Draft loaded successfully!');
        } else {
          showToast('Invalid draft file.', true);
        }
      } catch {
        showToast('Could not read draft file.', true);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }, [showToast]);

  // ─────────────────────────────────────────────────────────────────────────────
  // SUBMIT: Show confirmation modal
  // BACKEND: Replace modal logic with POST /api/submissions { formData }
  //   On success: show modal, clear draft, redirect to confirmation page
  // ─────────────────────────────────────────────────────────────────────────────
  const handleSubmit = useCallback(() => {
    if (!formData.declaration || formData.declaration !== 'yes') {
      showToast('Please agree to the declaration before submitting.', true);
      return;
    }
    setShowModal(true);
  }, [formData.declaration, showToast]);

  const handleDownloadSubmission = useCallback(() => {
    const blob = new Blob([JSON.stringify({ submittedAt: new Date().toISOString(), formData }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brsr-submission-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [formData]);

  const dots = calcDots(formData);
  const progress = calcProgress(formData);

  const sections = [
    <SupplierInfo data={formData} onChange={handleChange} onToast={showToast} />,
    <GHGFootprint data={formData} onChange={handleChange} onToast={showToast} />,
    <WaterFootprint data={formData} onChange={handleChange} onToast={showToast} />,
    <EnergyFootprint data={formData} onChange={handleChange} onToast={showToast} />,
    <WasteManagement data={formData} onChange={handleChange} onToast={showToast} />,
    <EmployeeWellbeing data={formData} onChange={handleChange} onToast={showToast} />,
    <GenderDiversity data={formData} onChange={handleChange} onToast={showToast} />,
    <InclusiveDevelopment data={formData} onChange={handleChange} onToast={showToast} />,
    <CustomerSupplier data={formData} onChange={handleChange} onToast={showToast} />,
    <OpennessOfBusiness data={formData} onChange={handleChange} onToast={showToast} />,
    <ReviewSubmit data={formData} onChange={handleChange} onNavigate={handleNavigate} />,
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header progress={progress} />

      {/* Mobile nav */}
      <div className="mobile-nav">
        <select value={current} onChange={e => setCurrent(Number(e.target.value))}>
          <option value={0}>Supplier Information</option>
          <option value={1}>1. GHG Footprint</option>
          <option value={2}>2. Water Footprint</option>
          <option value={3}>3. Energy Footprint</option>
          <option value={4}>4. Circularity / Waste</option>
          <option value={5}>5. Employee Wellbeing & Safety</option>
          <option value={6}>6. Gender Diversity</option>
          <option value={7}>7. Inclusive Development</option>
          <option value={8}>8. Customers & Suppliers</option>
          <option value={9}>9. Open-ness of Business</option>
          <option value={10}>Review & Submit</option>
        </select>
      </div>

      <div className="layout">
        <Sidebar current={current} onNavigate={handleNavigate} dots={dots} />
        <div className="main" ref={mainRef}>
          <div className="section active">
            {sections[current]}
          </div>
        </div>
      </div>

      <BottomBar
        current={current}
        total={TOTAL_SECTIONS}
        onPrev={handlePrev}
        onNext={handleNext}
        onSave={handleSave}
        onLoad={handleLoad}
        onSubmit={handleSubmit}
      />

      {/* Hidden input for draft loading */}
      <input ref={draftInputRef} type="file" hidden accept=".json" onChange={handleDraftFile} />

      {/* Toast notification */}
      <Toast message={toast.message} isError={toast.isError} visible={toast.visible} />

      {/* Submit Modal */}
      {showModal && (
        <div className="modal-overlay show" onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="modal">
            <div className="modal-icon">&#127881;</div>
            <h3>Assessment Submitted Successfully!</h3>
            <p>Your BRSR Core Supplier ESG Assessment has been submitted. A confirmation has been recorded with your data. You will receive a confirmation shortly.</p>
            {/* BACKEND: On submit success, call POST /api/submissions and handle response here */}
            <button className="btn btn-primary" onClick={() => setShowModal(false)}>Close</button>
            <button className="btn btn-secondary" onClick={handleDownloadSubmission} style={{ marginLeft: 8 }}>
              &#128229; Download Copy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
