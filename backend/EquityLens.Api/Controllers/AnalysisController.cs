using EquityLens.Api.Models;
using EquityLens.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace EquityLens.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class AnalysisController(FinancialAnalysisService service) : ControllerBase
{
    [HttpGet("{ticker}")]
    [ProducesResponseType<AnalysisResponse>(StatusCodes.Status200OK)]
    public ActionResult<AnalysisResponse> Get(string ticker)
    {
        return Ok(service.Analyse(ticker));
    }
}
