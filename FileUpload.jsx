import { useRef, useState } from 'react';

export default function FileUpload({ label, field, onToast }) {
  const inputRef = useRef();
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

  function addFiles(newFiles) {
    const valid = Array.from(newFiles).filter(f => {
      if (f.size > 10 * 1024 * 1024) { onToast?.('File exceeds 10MB: ' + f.name, true); return false; }
      return true;
    });
    setFiles(prev => [...prev, ...valid]);
  }

  function remove(i) { setFiles(prev => prev.filter((_, idx) => idx !== i)); }

  return (
    <div>
      {label && <div className="input-group" style={{ marginBottom: 8 }}>
        <label style={{ textTransform: 'none', fontSize: '0.85rem', letterSpacing: 0 }}>{label}</label>
      </div>}
      <div
        className={`file-upload${dragging ? ' dragging' : ''}`}
        onClick={() => inputRef.current.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
      >
        <input
          ref={inputRef}
          type="file"
          hidden
          multiple
          accept=".pdf,.xlsx,.docx,.doc,.xls,.csv,.jpg,.png"
          onChange={e => { addFiles(e.target.files); e.target.value = ''; }}
        />
        <div className="upload-icon">&#128206;</div>
        <p>Drag &amp; drop files here or <span className="browse-link">browse</span></p>
        <p style={{ fontSize: '0.72rem', color: '#aaa', marginTop: 4 }}>PDF, Excel, Word, Images (Max 10MB each)</p>
      </div>
      {files.length > 0 && (
        <div className="file-list">
          {files.map((f, i) => (
            <div key={i} className="file-item">
              <span style={{ fontSize: '1.1rem' }}>&#128196;</span>
              <span className="file-name">{f.name}</span>
              <span className="file-size">{(f.size / 1024).toFixed(1)} KB</span>
              <button className="remove-file" onClick={e => { e.stopPropagation(); remove(i); }}>&times;</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
