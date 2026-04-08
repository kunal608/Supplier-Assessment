export default function BottomBar({ current, total, onPrev, onNext, onSave, onLoad, onSubmit }) {
  const isLast = current === total - 1;
  return (
    <div className="bottom-bar">
      <div className="progress-text">Section {current + 1} of {total}</div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button className="btn btn-secondary" onClick={onPrev} disabled={current === 0}>
          &#8592; Previous
        </button>
        <button className="btn btn-warning" onClick={onSave}>
          &#128190; Save as Draft
        </button>
        <button className="btn btn-secondary" onClick={onLoad}>
          &#128194; Load Draft
        </button>
        {!isLast && (
          <button className="btn btn-primary" onClick={onNext}>
            Next &#8594;
          </button>
        )}
        {isLast && (
          <button className="btn btn-success" onClick={onSubmit}>
            &#10003; Submit Assessment
          </button>
        )}
      </div>
    </div>
  );
}
