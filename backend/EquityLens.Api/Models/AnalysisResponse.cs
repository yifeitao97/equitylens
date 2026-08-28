namespace EquityLens.Api.Models;

public sealed record AnalysisResponse(
    string Ticker,
    string CompanyName,
    string Sector,
    decimal Price,
    decimal MarketCap,
    decimal PeRatio,
    decimal PbRatio,
    decimal NetMargin,
    decimal AssetTurnover,
    decimal EquityMultiplier,
    decimal Roe
);
