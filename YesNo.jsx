export default function YesNo({ label, field, value, onChange }) {
  return (
    <div className="input-group" style={{ marginBottom: 14 }}>
      <label>{label}</label>
      <div className="yesno-group" style={{ marginTop: 6 }}>
        <button
          type="button"
          className={`yesno-btn${value === 'yes' ? ' selected-yes' : ''}`}
          onClick={() => onChange(field, 'yes')}
        >Yes</button>
        <button
          type="button"
          className={`yesno-btn${value === 'no' ? ' selected-no' : ''}`}
          onClick={() => onChange(field, 'no')}
        >No</button>
      </div>
    </div>
  );
}
