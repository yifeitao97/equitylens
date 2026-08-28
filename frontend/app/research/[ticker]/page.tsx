type Analysis = {
  ticker: string;
  companyName: string;
  sector: string;
  price: number;
  marketCap: number;
  peRatio: number;
  pbRatio: number;
  netMargin: number;
  assetTurnover: number;
  equityMultiplier: number;
  roe: number;
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
const pct = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 });

async function getAnalysis(ticker: string): Promise<Analysis> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000";
  const response = await fetch(`${baseUrl}/api/analysis/${encodeURIComponent(ticker)}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load analysis");
  return response.json();
}

export default async function ResearchPage({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = await params;
  const data = await getAnalysis(ticker.toUpperCase());

  return (
    <main className="shell">
      <nav className="nav"><a className="brand" href="/">EquityLens</a><span className="muted">MVP analysis</span></nav>

      <header className="report-head">
        <div>
          <span className="pill">{data.ticker}</span>
          <h1>{data.companyName}</h1>
          <div className="muted">{data.sector}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="metric">{money.format(data.price)}</div>
          <div className="muted">Market cap ${(data.marketCap / 1_000_000_000_000).toFixed(2)}T</div>
        </div>
      </header>

      <section className="grid">
        <Metric title="P/E" value={`${data.peRatio.toFixed(1)}x`} />
        <Metric title="P/B" value={`${data.pbRatio.toFixed(1)}x`} />
        <Metric title="Net margin" value={pct.format(data.netMargin)} />
        <Metric title="ROE" value={pct.format(data.roe)} />
      </section>

      <section className="section">
        <h2>DuPont Analysis</h2>
        <div className="dupont">
          <Metric title="Net Profit Margin" value={pct.format(data.netMargin)} />
          <Metric title="Asset Turnover" value={`${data.assetTurnover.toFixed(2)}x`} />
          <Metric title="Equity Multiplier" value={`${data.equityMultiplier.toFixed(2)}x`} />
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Formula</h3>
          <div className="metric" style={{ fontSize: 20 }}>
            ROE = Net Margin × Asset Turnover × Equity Multiplier = {pct.format(data.roe)}
          </div>
        </div>
      </section>

      <section className="section card">
        <h3>Current MVP</h3>
        <p style={{ marginBottom: 0 }}>
          The backend currently uses deterministic sample company data so the full Docker and API pipeline can be tested.
          Next we will connect a real financial-data provider and persist statements in PostgreSQL.
        </p>
      </section>
    </main>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return <div className="card"><h3>{title}</h3><div className="metric">{value}</div></div>;
}
