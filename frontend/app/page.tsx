import TickerSearch from "@/components/TickerSearch";

export default function Home() {
  return (
    <main className="shell">
      <nav className="nav">
        <div className="brand">EquityLens</div>
        <div className="muted">Financial analysis + AI</div>
      </nav>
      <section className="hero">
        <span className="pill">Portfolio Project v0.1</span>
        <h1>Research a company in seconds.</h1>
        <p>
          Enter a stock ticker to generate deterministic valuation and DuPont metrics,
          with AI-assisted interpretation coming next.
        </p>
        <TickerSearch />
      </section>
    </main>
  );
}
