const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");

// Protected Resource Endpoint
// GET /api/data
router.get("/", authenticateToken, (req, res) => {
  // Premium Subscriber Trading Signals
  const premiumSignals = {
    analystName: "Trade Aura Research Team",
    sebiReg: "INH000010292",
    lastUpdated: new Date().toISOString(),
    indicesBriefing: {
      niftyView: "Bullish above 24,250 with immediate targets of 24,450/24,500. Maintain strict trailing stop-losses.",
      bankNiftyView: "Consolidating. Breakout expected above 52,800. Strong support lies at 52,200."
    },
    activeRecommendations: [
      {
        id: "rec_1",
        segment: "Stock Options",
        symbol: "RELIANCE 3150 CE (JULY)",
        action: "BUY",
        entryRange: "₹45.00 - ₹48.00",
        target: "₹72.00 / ₹85.00",
        stopLoss: "₹28.00",
        status: "ACTIVE",
        note: "Triggered on descending triangle breakout on 15m charts with high volume support."
      },
      {
        id: "rec_2",
        segment: "Index Options",
        symbol: "NIFTY 24300 PE (10-JUL)",
        action: "BUY",
        entryRange: "₹95.00 - ₹98.00",
        target: "₹140.00 / ₹170.00",
        stopLoss: "₹70.00",
        status: "ACTIVE",
        note: "Hedge position against equity long holdings. Protects downside risk near resistance levels."
      },
      {
        id: "rec_3",
        segment: "Stock Cash",
        symbol: "TATASTEEL (Equity)",
        action: "BUY",
        entryRange: "₹168.00 - ₹170.00",
        target: "₹182.00 / ₹195.00",
        stopLoss: "₹159.50",
        status: "ACTIVE",
        note: "Positional swing buy. Clear rounding bottom pattern formation on daily timeframe."
      }
    ],
    closedRecommendations: [
      {
        id: "rec_closed_1",
        segment: "Stock Futures",
        symbol: "INFY FUT",
        action: "BUY",
        entry: "₹1,620.00",
        exit: "₹1,675.00",
        profitPct: "+3.40%",
        netResult: "PROFIT (₹22,000 per lot)",
        closedOn: "2026-07-04"
      },
      {
        id: "rec_closed_2",
        segment: "Index Options",
        symbol: "BANKNIFTY 52500 CE",
        action: "BUY",
        entry: "₹240.00",
        exit: "₹380.00",
        profitPct: "+58.33%",
        netResult: "PROFIT (₹2,100 per lot)",
        closedOn: "2026-07-02"
      }
    ]
  };

  res.json({
    success: true,
    message: "Premium subscriber research data loaded successfully.",
    user: req.user, // verify who is viewing
    data: premiumSignals
  });
});

module.exports = router;
