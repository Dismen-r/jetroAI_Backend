const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ========================================================
// DIRECT IMMUTABLE HARDCODED ASSETS DATA RECORD BASELINES
// ========================================================

const BASE_PORTFOLIO = {
  totalAssets: 342500,
  ytdReturn: 14.2,
  riskProfile: "Moderate-Aggressive",
  allocation: [
    { name: "Equities", value: 60, amount: 205500, color: "#6C5CE7" },
    { name: "Fixed Income", value: 20, amount: 68500, color: "#A29BFE" },
    { name: "Crypto", value: 15, amount: 51375, color: "#FF7675" },
    { name: "Cash", value: 5, amount: 17125, color: "#74B9FF" }
  ]
};

const TRANSACTION_LEDGER = {
  RELIANCE: [
    { id: "TXN-9021", date: "May 15, 2026", type: "BUY", shares: 50, price: 2600, amount: 130000, status: "Completed" },
    { id: "TXN-8841", date: "Apr 20, 2026", type: "BUY", shares: 50, price: 2700, amount: 135000, status: "Completed" },
    { id: "TXN-7110", date: "Mar 10, 2026", type: "DIVIDEND", shares: 0, price: 50, amount: 5000, status: "Completed" }
  ],
  INFY: [
    { id: "TXN-9432", date: "May 22, 2026", type: "BUY", shares: 100, price: 1420, amount: 142000, status: "Completed" },
    { id: "TXN-8102", date: "Apr 15, 2026", type: "BUY", shares: 50, price: 1400, amount: 70000, status: "Completed" }
  ],
  TCS: [
    { id: "TXN-9112", date: "May 10, 2026", type: "BUY", shares: 40, price: 3200, amount: 128000, status: "Completed" },
    { id: "TXN-7410", date: "Mar 22, 2026", type: "BUY", shares: 20, price: 3150, amount: 63000, status: "Completed" }
  ],
  BTC: [
    { id: "TXN-C882", date: "May 25, 2026", type: "BUY", shares: 0.5, price: 65000, amount: 325000, status: "Completed" },
    { id: "TXN-C551", date: "Apr 18, 2026", type: "BUY", shares: 0.25, price: 62000, amount: 155000, status: "Completed" }
  ],
  ETH: [
    { id: "TXN-E401", date: "May 20, 2026", type: "BUY", shares: 2.0, price: 3400, amount: 6800, status: "Completed" }
  ],
  GOVT_BOND_A: [
    { id: "TXN-B110", date: "Jan 05, 2026", type: "BUY", shares: 500, price: 100, amount: 50000, status: "Completed" }
  ]
};

// ==========================================
// CENTRALIZED REST API ENDPOINTS
// ==========================================

/**
 * 📊 GET: Fetch Base Portfolio Configuration Matrix
 */
app.get('/api/portfolio/summary', (req, res) => {
  res.json(BASE_PORTFOLIO);
});

// PRODUCTION PATH: backend/server.js (or index.js)
// Add this alongside your existing /api/portfolio/summary endpoints

const MOCK_SUB_ASSETS = {
  "Equities": [
    { symbol: 'RELIANCE', shares: 120, avgCost: 2450, currentPrice: 2840, value: 340800 },
    { symbol: 'TCS', shares: 45, avgCost: 3200, currentPrice: 3850, value: 173250 },
    { symbol: 'INFY', shares: 80, avgCost: 1420, currentPrice: 1610, value: 128800 }
  ],
  "Fixed Income": [
    { symbol: 'GOI_10Y_BOND', shares: 50, avgCost: 1000, currentPrice: 1020, value: 51000 },
    { symbol: 'HDFC_CORP_BOND', shares: 15, avgCost: 10000, currentPrice: 10150, value: 152250 }
  ],
  "Crypto": [
    { symbol: 'BTC', shares: 1.4, avgCost: 42000, currentPrice: 67200, value: 940800 },
    { symbol: 'ETH', shares: 12.5, avgCost: 2100, currentPrice: 3480, value: 43500 }
  ],
  "Cash": [
    { symbol: 'USD_HOLDING', shares: 17125, avgCost: 1, currentPrice: 1, value: 17125 }
  ]
};

// GET Route for sub-assets based on asset name parameter
app.get('/api/portfolio/assets/:assetName', (req, res) => {
  const assetName = req.params.assetName;
  
  // Find matching assets, default to empty array if category doesn't exist
  const holdings = MOCK_SUB_ASSETS[assetName];
  
  if (holdings) {
    res.json(holdings);
  } else {
    // Fallback logic if names are typed differently (e.g. lowercase checks)
    const key = Object.keys(MOCK_SUB_ASSETS).find(
      k => k.toLowerCase() === assetName.toLowerCase()
    );
    res.json(MOCK_SUB_ASSETS[key] || []);
  }
});

/**
 * 📜 GET: Query dynamic trade log array using parametric symbol filters
 */
app.get('/api/transactions/:symbol', (req, res) => {
  const symbol = req.params.symbol.toUpperCase();
  const targetHistory = TRANSACTION_LEDGER[symbol] || [];
  res.json(targetHistory);
});

/**
 * 🎛️ POST: Macro Stress-Testing Simulation Mathematical Logic Layer
 */
app.post('/api/portfolio/stress-test', (req, res) => {
  const { scenarios } = req.body;
  if (!scenarios) {
    return res.status(400).json({ error: "Missing active simulation context inputs" });
  }

  try {
    const { equitiesShock = 0, interestRateSpike = 0, cryptoVolatility = 0, marketDownturn = 0 } = scenarios;

    const simulatedAllocation = BASE_PORTFOLIO.allocation.map(asset => {
      let currentAmt = asset.amount;
      const systematicCrashFactor = (1 + (parseFloat(marketDownturn) / 100));

      if (asset.name === 'Equities') {
        currentAmt = asset.amount * (1 + (parseFloat(equitiesShock) / 100)) * systematicCrashFactor;
      } else if (asset.name === 'Fixed Income') {
        currentAmt = asset.amount * (1 - (parseFloat(interestRateSpike) * 0.2 / 100));
      } else if (asset.name === 'Crypto') {
        currentAmt = asset.amount * (1 + (parseFloat(cryptoVolatility) / 100)) * systematicCrashFactor;
      } else if (asset.name === 'Cash') {
        currentAmt = asset.amount * (1 + (parseFloat(interestRateSpike) * 0.1 / 100));
      }

      return {
        ...asset,
        amount: Math.max(0, Math.round(currentAmt))
      };
    });

    const totalSimulatedValue = simulatedAllocation.reduce((sum, item) => sum + item.amount, 0);
    const baselineTotal = BASE_PORTFOLIO.allocation.reduce((sum, item) => sum + item.amount, 0);
    const projectedYtdReturn = baselineTotal > 0 ? ((totalSimulatedValue - baselineTotal) / baselineTotal) * 100 : 0;

    const finalAllocationWithWeights = simulatedAllocation.map(item => ({
      ...item,
      value: totalSimulatedValue > 0 ? parseFloat(((item.amount / totalSimulatedValue) * 100).toFixed(1)) : 0
    }));

    res.json({
      totalAssets: totalSimulatedValue,
      ytdReturn: parseFloat(projectedYtdReturn.toFixed(2)),
      riskProfile: BASE_PORTFOLIO.riskProfile,
      allocation: finalAllocationWithWeights
    });
  } catch (error) {
    console.error("Simulation runtime calculation failure:", error);
    res.status(500).json({ error: "Simulation computing pipeline execution failure" });
  }
});

// Structural check for Vercel Serverless environment runtime binding compatibility
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Zero-dependency hardcoded engine online on port ${PORT}`);
  });
}

module.exports = app;