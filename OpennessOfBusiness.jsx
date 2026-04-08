import FileUpload from '../FileUpload';

export default function OpennessOfBusiness({ data, onChange, onToast }) {
  return (
    <div>
      <div className="section-header">
        <h2><span className="s-num">9</span> Open-ness of Business</h2>
        <p>Report trading house procurement, dealer/distributor network, and related party transactions.</p>
      </div>

      <div className="intro-card">
        <div className="intro-icon">&#128200;</div>
        <div className="intro-text">
          <h3>Business Transparency</h3>
          <p>Openness metrics assess the concentration of procurement and sales channels, and the extent of related party transactions.</p>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <div className="q-title">Trading House Procurement <span className="required">*</span></div>
        </div>
        <div className="input-grid three">
          <div className="input-group">
            <label>9.1 Purchases from Trading Houses (% of Total)</label>
            <input type="number" value={data.open_trading_pct || ''} onChange={e => onChange('open_trading_pct', e.target.value)} placeholder="%" step="0.01" min="0" max="100" />
          </div>
          <div className="input-group">
            <label>9.2 Number of Trading Houses</label>
            <input type="number" value={data.open_trading_count || ''} onChange={e => onChange('open_trading_count', e.target.value)} placeholder="Number" min="0" />
          </div>
          <div className="input-group">
            <label>9.3 Top 10 Trading Houses (% of Trading Purchases)</label>
            <input type="number" value={data.open_trading_top10_pct || ''} onChange={e => onChange('open_trading_top10_pct', e.target.value)} placeholder="%" step="0.01" min="0" max="100" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <div className="q-title">Dealer / Distributor Network <span className="required">*</span></div>
        </div>
        <div className="input-grid three">
          <div className="input-group">
            <label>9.4 Sales to Dealers/Distributors (% of Total Sales)</label>
            <input type="number" value={data.open_dealer_pct || ''} onChange={e => onChange('open_dealer_pct', e.target.value)} placeholder="%" step="0.01" min="0" max="100" />
          </div>
          <div className="input-group">
            <label>9.5 Number of Dealers/Distributors</label>
            <input type="number" value={data.open_dealer_count || ''} onChange={e => onChange('open_dealer_count', e.target.value)} placeholder="Number" min="0" />
          </div>
          <div className="input-group">
            <label>9.6 Top 10 Dealers (% of Dealer Sales)</label>
            <input type="number" value={data.open_dealer_top10_pct || ''} onChange={e => onChange('open_dealer_top10_pct', e.target.value)} placeholder="%" step="0.01" min="0" max="100" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header">
          <div className="q-title">Related Party Transactions (RPTs) <span className="required">*</span></div>
          <span className="q-unit">%</span>
        </div>
        <div className="q-description">Share of related party transactions across key financial categories.</div>
        <div className="input-grid">
          <div className="input-group">
            <label>9.7 RPTs in Purchases (%)</label>
            <input type="number" value={data.open_rpt_purchases || ''} onChange={e => onChange('open_rpt_purchases', e.target.value)} placeholder="%" step="0.01" min="0" max="100" />
          </div>
          <div className="input-group">
            <label>9.8 RPTs in Sales (%)</label>
            <input type="number" value={data.open_rpt_sales || ''} onChange={e => onChange('open_rpt_sales', e.target.value)} placeholder="%" step="0.01" min="0" max="100" />
          </div>
          <div className="input-group">
            <label>9.9 RPTs in Loans &amp; Advances (%)</label>
            <input type="number" value={data.open_rpt_loans || ''} onChange={e => onChange('open_rpt_loans', e.target.value)} placeholder="%" step="0.01" min="0" max="100" />
          </div>
          <div className="input-group">
            <label>9.10 RPTs in Investments (%)</label>
            <input type="number" value={data.open_rpt_investments || ''} onChange={e => onChange('open_rpt_investments', e.target.value)} placeholder="%" step="0.01" min="0" max="100" />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div className="q-header"><div className="q-title">Supporting Evidence</div></div>
        <FileUpload label="Upload RPT disclosures, trading house lists, or dealer network data" field="open_evidence" onToast={onToast} />
      </div>
    </div>
  );
}
