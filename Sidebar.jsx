const NAV = [
  { idx: 0,  icon: '&#9432;', label: 'Supplier Information', dot: false },
  { idx: 1,  icon: '1',       label: 'GHG Footprint',        dot: true  },
  { idx: 2,  icon: '2',       label: 'Water Footprint',      dot: true  },
  { idx: 3,  icon: '3',       label: 'Energy Footprint',     dot: true  },
  { idx: 4,  icon: '4',       label: 'Circularity / Waste',  dot: true  },
  { idx: 5,  icon: '5',       label: 'Employee Wellbeing',   dot: true  },
  { idx: 6,  icon: '6',       label: 'Gender Diversity',     dot: true  },
  { idx: 7,  icon: '7',       label: 'Inclusive Development',dot: true  },
  { idx: 8,  icon: '8',       label: 'Customers & Suppliers',dot: true  },
  { idx: 9,  icon: '9',       label: 'Open-ness of Business',dot: true  },
  { idx: 10, icon: '&#10003;',label: 'Review & Submit',      dot: false },
];

export default function Sidebar({ current, onNavigate, dots }) {
  return (
    <div className="sidebar">
      <div className="sidebar-title">Questionnaire Sections</div>
      {NAV.map(n => (
        <div
          key={n.idx}
          className={`nav-item${current === n.idx ? ' active' : ''}`}
          onClick={() => onNavigate(n.idx)}
        >
          <div className="nav-icon" dangerouslySetInnerHTML={{ __html: n.icon }} />
          <div className="nav-label">{n.label}</div>
          {n.dot && (
            <span className={`completion-dot${dots[n.idx] === 'complete' ? ' complete' : dots[n.idx] === 'partial' ? ' partial' : ''}`} />
          )}
        </div>
      ))}
    </div>
  );
}
