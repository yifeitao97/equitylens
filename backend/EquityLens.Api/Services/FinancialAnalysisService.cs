using EquityLens.Api.Models;

namespace EquityLens.Api.Services;

public sealed class FinancialAnalysisService
{
    public AnalysisResponse Analyse(string ticker)
    {
        var company = GetSampleCompany(ticker);

        var netMargin = SafeDivide(company.NetIncome, company.Revenue);
        var assetTurnover = SafeDivide(company.Revenue, company.AverageAssets);
        var equityMultiplier = SafeDivide(company.AverageAssets, company.AverageEquity);
        var roe = netMargin * assetTurnover * equityMultiplier;
        var pe = SafeDivide(company.MarketCap, company.NetIncome);
        var pb = SafeDivide(company.MarketCap, company.BookEquity);

        return new AnalysisResponse(
            company.Ticker,
            company.Name,
            company.Sector,
            company.Price,
            company.MarketCap,
            pe,
            pb,
            netMargin,
            assetTurnover,
            equityMultiplier,
            roe
        );
    }

    private static decimal SafeDivide(decimal numerator, decimal denominator) =>
        denominator == 0 ? 0 : numerator / denominator;

    private static CompanySnapshot GetSampleCompany(string ticker)
    {
        return ticker.Trim().ToUpperInvariant() switch
        {
            "MSFT" => new("MSFT", "Microsoft Corporation", "Technology", 510m, 3_790_000_000_000m, 281_700_000_000m, 101_800_000_000m, 590_000_000_000m, 300_000_000_000m, 300_000_000_000m),
            "NVDA" => new("NVDA", "NVIDIA Corporation", "Technology", 180m, 4_390_000_000_000m, 208_000_000_000m, 120_000_000_000m, 180_000_000_000m, 115_000_000_000m, 115_000_000_000m),
            "TSLA" => new("TSLA", "Tesla, Inc.", "Consumer Cyclical", 330m, 1_060_000_000_000m, 105_000_000_000m, 8_000_000_000m, 125_000_000_000m, 80_000_000_000m, 80_000_000_000m),
            _ => new("AAPL", "Apple Inc.", "Technology", 231.42m, 3_420_000_000_000m, 410_000_000_000m, 102_000_000_000m, 365_000_000_000m, 75_000_000_000m, 75_000_000_000m)
        };
    }

    private sealed record CompanySnapshot(
        string Ticker,
        string Name,
        string Sector,
        decimal Price,
        decimal MarketCap,
        decimal Revenue,
        decimal NetIncome,
        decimal AverageAssets,
        decimal AverageEquity,
        decimal BookEquity
    );
}
