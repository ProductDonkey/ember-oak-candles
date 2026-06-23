// S&P 500 top 100 companies by index weight.
// Source: https://www.slickcharts.com/sp500 (captured 2026-06-17).
// `ticker` is the slickcharts/display symbol; `yahoo` is normalized for the
// Yahoo Finance chart API (dots become dashes, e.g. BRK.B -> BRK-B).

export interface Company {
  rank: number;
  name: string;
  ticker: string;
  yahoo: string;
  weight: number;
}

export const COMPANIES: Company[] = [
  {
    "rank": 1,
    "name": "NVIDIA Corp",
    "ticker": "NVDA",
    "yahoo": "NVDA",
    "weight": 7.37
  },
  {
    "rank": 2,
    "name": "Apple Inc",
    "ticker": "AAPL",
    "yahoo": "AAPL",
    "weight": 6.44
  },
  {
    "rank": 3,
    "name": "Microsoft Corp",
    "ticker": "MSFT",
    "yahoo": "MSFT",
    "weight": 4.29
  },
  {
    "rank": 4,
    "name": "Amazon.com Inc",
    "ticker": "AMZN",
    "yahoo": "AMZN",
    "weight": 3.88
  },
  {
    "rank": 5,
    "name": "Alphabet Inc",
    "ticker": "GOOGL",
    "yahoo": "GOOGL",
    "weight": 3.45
  },
  {
    "rank": 6,
    "name": "Alphabet Inc",
    "ticker": "GOOG",
    "yahoo": "GOOG",
    "weight": 3.21
  },
  {
    "rank": 7,
    "name": "Broadcom Inc",
    "ticker": "AVGO",
    "yahoo": "AVGO",
    "weight": 2.63
  },
  {
    "rank": 8,
    "name": "Meta Platforms Inc",
    "ticker": "META",
    "yahoo": "META",
    "weight": 2.23
  },
  {
    "rank": 9,
    "name": "Tesla Inc",
    "ticker": "TSLA",
    "yahoo": "TSLA",
    "weight": 2.23
  },
  {
    "rank": 10,
    "name": "Micron Technology Inc",
    "ticker": "MU",
    "yahoo": "MU",
    "weight": 1.69
  },
  {
    "rank": 11,
    "name": "Berkshire Hathaway Inc",
    "ticker": "BRK.B",
    "yahoo": "BRK-B",
    "weight": 1.57
  },
  {
    "rank": 12,
    "name": "Eli Lilly & Co",
    "ticker": "LLY",
    "yahoo": "LLY",
    "weight": 1.47
  },
  {
    "rank": 13,
    "name": "Walmart Inc",
    "ticker": "WMT",
    "yahoo": "WMT",
    "weight": 1.41
  },
  {
    "rank": 14,
    "name": "JPMorgan Chase & Co",
    "ticker": "JPM",
    "yahoo": "JPM",
    "weight": 1.3
  },
  {
    "rank": 15,
    "name": "Advanced Micro Devices Inc",
    "ticker": "AMD",
    "yahoo": "AMD",
    "weight": 1.21
  },
  {
    "rank": 16,
    "name": "Visa Inc",
    "ticker": "V",
    "yahoo": "V",
    "weight": 0.93
  },
  {
    "rank": 17,
    "name": "Intel Corp",
    "ticker": "INTC",
    "yahoo": "INTC",
    "weight": 0.86
  },
  {
    "rank": 18,
    "name": "Exxon Mobil Corp",
    "ticker": "XOM",
    "yahoo": "XOM",
    "weight": 0.86
  },
  {
    "rank": 19,
    "name": "Johnson & Johnson",
    "ticker": "JNJ",
    "yahoo": "JNJ",
    "weight": 0.83
  },
  {
    "rank": 20,
    "name": "Oracle Corp",
    "ticker": "ORCL",
    "yahoo": "ORCL",
    "weight": 0.79
  },
  {
    "rank": 21,
    "name": "Cisco Systems Inc",
    "ticker": "CSCO",
    "yahoo": "CSCO",
    "weight": 0.69
  },
  {
    "rank": 22,
    "name": "Lam Research Corp",
    "ticker": "LRCX",
    "yahoo": "LRCX",
    "weight": 0.68
  },
  {
    "rank": 23,
    "name": "Applied Materials Inc",
    "ticker": "AMAT",
    "yahoo": "AMAT",
    "weight": 0.66
  },
  {
    "rank": 24,
    "name": "Mastercard Inc",
    "ticker": "MA",
    "yahoo": "MA",
    "weight": 0.65
  },
  {
    "rank": 25,
    "name": "Costco Wholesale Corp",
    "ticker": "COST",
    "yahoo": "COST",
    "weight": 0.64
  },
  {
    "rank": 26,
    "name": "Caterpillar Inc",
    "ticker": "CAT",
    "yahoo": "CAT",
    "weight": 0.64
  },
  {
    "rank": 27,
    "name": "Bank of America Corp",
    "ticker": "BAC",
    "yahoo": "BAC",
    "weight": 0.59
  },
  {
    "rank": 28,
    "name": "AbbVie Inc",
    "ticker": "ABBV",
    "yahoo": "ABBV",
    "weight": 0.58
  },
  {
    "rank": 29,
    "name": "UnitedHealth Group Inc",
    "ticker": "UNH",
    "yahoo": "UNH",
    "weight": 0.54
  },
  {
    "rank": 30,
    "name": "General Electric Co",
    "ticker": "GE",
    "yahoo": "GE",
    "weight": 0.54
  },
  {
    "rank": 31,
    "name": "Chevron Corp",
    "ticker": "CVX",
    "yahoo": "CVX",
    "weight": 0.53
  },
  {
    "rank": 32,
    "name": "Procter & Gamble Co/The",
    "ticker": "PG",
    "yahoo": "PG",
    "weight": 0.52
  },
  {
    "rank": 33,
    "name": "Morgan Stanley",
    "ticker": "MS",
    "yahoo": "MS",
    "weight": 0.51
  },
  {
    "rank": 34,
    "name": "Coca-Cola Co/The",
    "ticker": "KO",
    "yahoo": "KO",
    "weight": 0.51
  },
  {
    "rank": 35,
    "name": "Home Depot Inc/The",
    "ticker": "HD",
    "yahoo": "HD",
    "weight": 0.49
  },
  {
    "rank": 36,
    "name": "Netflix Inc",
    "ticker": "NFLX",
    "yahoo": "NFLX",
    "weight": 0.49
  },
  {
    "rank": 37,
    "name": "Goldman Sachs Group Inc/The",
    "ticker": "GS",
    "yahoo": "GS",
    "weight": 0.47
  },
  {
    "rank": 38,
    "name": "Palantir Technologies Inc",
    "ticker": "PLTR",
    "yahoo": "PLTR",
    "weight": 0.47
  },
  {
    "rank": 39,
    "name": "KLA Corp",
    "ticker": "KLAC",
    "yahoo": "KLAC",
    "weight": 0.45
  },
  {
    "rank": 40,
    "name": "Sandisk Corp/DE",
    "ticker": "SNDK",
    "yahoo": "SNDK",
    "weight": 0.43
  },
  {
    "rank": 41,
    "name": "Philip Morris International Inc",
    "ticker": "PM",
    "yahoo": "PM",
    "weight": 0.42
  },
  {
    "rank": 42,
    "name": "Merck & Co Inc",
    "ticker": "MRK",
    "yahoo": "MRK",
    "weight": 0.42
  },
  {
    "rank": 43,
    "name": "Texas Instruments Inc",
    "ticker": "TXN",
    "yahoo": "TXN",
    "weight": 0.41
  },
  {
    "rank": 44,
    "name": "GE Vernova Inc",
    "ticker": "GEV",
    "yahoo": "GEV",
    "weight": 0.39
  },
  {
    "rank": 45,
    "name": "Dell Technologies Inc",
    "ticker": "DELL",
    "yahoo": "DELL",
    "weight": 0.38
  },
  {
    "rank": 46,
    "name": "Wells Fargo & Co",
    "ticker": "WFC",
    "yahoo": "WFC",
    "weight": 0.38
  },
  {
    "rank": 47,
    "name": "International Business Machines Corp",
    "ticker": "IBM",
    "yahoo": "IBM",
    "weight": 0.37
  },
  {
    "rank": 48,
    "name": "RTX Corp",
    "ticker": "RTX",
    "yahoo": "RTX",
    "weight": 0.37
  },
  {
    "rank": 49,
    "name": "Citigroup Inc",
    "ticker": "C",
    "yahoo": "C",
    "weight": 0.36
  },
  {
    "rank": 50,
    "name": "Linde PLC",
    "ticker": "LIN",
    "yahoo": "LIN",
    "weight": 0.35
  },
  {
    "rank": 51,
    "name": "Western Digital Corp",
    "ticker": "WDC",
    "yahoo": "WDC",
    "weight": 0.34
  },
  {
    "rank": 52,
    "name": "Seagate Technology Holdings PLC",
    "ticker": "STX",
    "yahoo": "STX",
    "weight": 0.34
  },
  {
    "rank": 53,
    "name": "American Express Co",
    "ticker": "AXP",
    "yahoo": "AXP",
    "weight": 0.34
  },
  {
    "rank": 54,
    "name": "Palo Alto Networks Inc",
    "ticker": "PANW",
    "yahoo": "PANW",
    "weight": 0.33
  },
  {
    "rank": 55,
    "name": "QUALCOMM Inc",
    "ticker": "QCOM",
    "yahoo": "QCOM",
    "weight": 0.33
  },
  {
    "rank": 56,
    "name": "Arista Networks Inc",
    "ticker": "ANET",
    "yahoo": "ANET",
    "weight": 0.31
  },
  {
    "rank": 57,
    "name": "McDonald's Corp",
    "ticker": "MCD",
    "yahoo": "MCD",
    "weight": 0.3
  },
  {
    "rank": 58,
    "name": "Analog Devices Inc",
    "ticker": "ADI",
    "yahoo": "ADI",
    "weight": 0.3
  },
  {
    "rank": 59,
    "name": "PepsiCo Inc",
    "ticker": "PEP",
    "yahoo": "PEP",
    "weight": 0.29
  },
  {
    "rank": 60,
    "name": "T-Mobile US Inc",
    "ticker": "TMUS",
    "yahoo": "TMUS",
    "weight": 0.29
  },
  {
    "rank": 61,
    "name": "Amphenol Corp",
    "ticker": "APH",
    "yahoo": "APH",
    "weight": 0.29
  },
  {
    "rank": 62,
    "name": "Verizon Communications Inc",
    "ticker": "VZ",
    "yahoo": "VZ",
    "weight": 0.29
  },
  {
    "rank": 63,
    "name": "Amgen Inc",
    "ticker": "AMGN",
    "yahoo": "AMGN",
    "weight": 0.28
  },
  {
    "rank": 64,
    "name": "TJX Cos Inc/The",
    "ticker": "TJX",
    "yahoo": "TJX",
    "weight": 0.27
  },
  {
    "rank": 65,
    "name": "NextEra Energy Inc",
    "ticker": "NEE",
    "yahoo": "NEE",
    "weight": 0.26
  },
  {
    "rank": 66,
    "name": "Boeing Co/The",
    "ticker": "BA",
    "yahoo": "BA",
    "weight": 0.26
  },
  {
    "rank": 67,
    "name": "Walt Disney Co/The",
    "ticker": "DIS",
    "yahoo": "DIS",
    "weight": 0.26
  },
  {
    "rank": 68,
    "name": "Thermo Fisher Scientific Inc",
    "ticker": "TMO",
    "yahoo": "TMO",
    "weight": 0.26
  },
  {
    "rank": 69,
    "name": "AppLovin Corp",
    "ticker": "APP",
    "yahoo": "APP",
    "weight": 0.25
  },
  {
    "rank": 70,
    "name": "Crowdstrike Holdings Inc",
    "ticker": "CRWD",
    "yahoo": "CRWD",
    "weight": 0.25
  },
  {
    "rank": 71,
    "name": "Blackrock Inc",
    "ticker": "BLK",
    "yahoo": "BLK",
    "weight": 0.24
  },
  {
    "rank": 72,
    "name": "Charles Schwab Corp/The",
    "ticker": "SCHW",
    "yahoo": "SCHW",
    "weight": 0.24
  },
  {
    "rank": 73,
    "name": "AT&T Inc",
    "ticker": "T",
    "yahoo": "T",
    "weight": 0.24
  },
  {
    "rank": 74,
    "name": "Union Pacific Corp",
    "ticker": "UNP",
    "yahoo": "UNP",
    "weight": 0.23
  },
  {
    "rank": 75,
    "name": "Eaton Corp PLC",
    "ticker": "ETN",
    "yahoo": "ETN",
    "weight": 0.23
  },
  {
    "rank": 76,
    "name": "Deere & Co",
    "ticker": "DE",
    "yahoo": "DE",
    "weight": 0.23
  },
  {
    "rank": 77,
    "name": "Gilead Sciences Inc",
    "ticker": "GILD",
    "yahoo": "GILD",
    "weight": 0.23
  },
  {
    "rank": 78,
    "name": "Abbott Laboratories",
    "ticker": "ABT",
    "yahoo": "ABT",
    "weight": 0.23
  },
  {
    "rank": 79,
    "name": "Blackstone Inc",
    "ticker": "BX",
    "yahoo": "BX",
    "weight": 0.23
  },
  {
    "rank": 80,
    "name": "Corning Inc",
    "ticker": "GLW",
    "yahoo": "GLW",
    "weight": 0.22
  },
  {
    "rank": 81,
    "name": "Welltower Inc",
    "ticker": "WELL",
    "yahoo": "WELL",
    "weight": 0.22
  },
  {
    "rank": 82,
    "name": "Uber Technologies Inc",
    "ticker": "UBER",
    "yahoo": "UBER",
    "weight": 0.22
  },
  {
    "rank": 83,
    "name": "Pfizer Inc",
    "ticker": "PFE",
    "yahoo": "PFE",
    "weight": 0.22
  },
  {
    "rank": 84,
    "name": "Intuitive Surgical Inc",
    "ticker": "ISRG",
    "yahoo": "ISRG",
    "weight": 0.22
  },
  {
    "rank": 85,
    "name": "Honeywell International Inc",
    "ticker": "HON",
    "yahoo": "HON",
    "weight": 0.21
  },
  {
    "rank": 86,
    "name": "Prologis Inc",
    "ticker": "PLD",
    "yahoo": "PLD",
    "weight": 0.2
  },
  {
    "rank": 87,
    "name": "Booking Holdings Inc",
    "ticker": "BKNG",
    "yahoo": "BKNG",
    "weight": 0.2
  },
  {
    "rank": 88,
    "name": "ConocoPhillips",
    "ticker": "COP",
    "yahoo": "COP",
    "weight": 0.2
  },
  {
    "rank": 89,
    "name": "Salesforce Inc",
    "ticker": "CRM",
    "yahoo": "CRM",
    "weight": 0.19
  },
  {
    "rank": 90,
    "name": "CVS Health Corp",
    "ticker": "CVS",
    "yahoo": "CVS",
    "weight": 0.19
  },
  {
    "rank": 91,
    "name": "Danaher Corp",
    "ticker": "DHR",
    "yahoo": "DHR",
    "weight": 0.19
  },
  {
    "rank": 92,
    "name": "S&P Global Inc",
    "ticker": "SPGI",
    "yahoo": "SPGI",
    "weight": 0.19
  },
  {
    "rank": 93,
    "name": "Chubb Ltd",
    "ticker": "CB",
    "yahoo": "CB",
    "weight": 0.19
  },
  {
    "rank": 94,
    "name": "Lowe's Cos Inc",
    "ticker": "LOW",
    "yahoo": "LOW",
    "weight": 0.18
  },
  {
    "rank": 95,
    "name": "Capital One Financial Corp",
    "ticker": "COF",
    "yahoo": "COF",
    "weight": 0.18
  },
  {
    "rank": 96,
    "name": "Lockheed Martin Corp",
    "ticker": "LMT",
    "yahoo": "LMT",
    "weight": 0.18
  },
  {
    "rank": 97,
    "name": "Progressive Corp/The",
    "ticker": "PGR",
    "yahoo": "PGR",
    "weight": 0.18
  },
  {
    "rank": 98,
    "name": "Stryker Corp",
    "ticker": "SYK",
    "yahoo": "SYK",
    "weight": 0.17
  },
  {
    "rank": 99,
    "name": "Parker-Hannifin Corp",
    "ticker": "PH",
    "yahoo": "PH",
    "weight": 0.17
  },
  {
    "rank": 100,
    "name": "Altria Group Inc",
    "ticker": "MO",
    "yahoo": "MO",
    "weight": 0.17
  }
];
