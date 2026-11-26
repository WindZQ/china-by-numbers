// China by Numbers — the figures behind the site.
//
// Every number below comes from the National Bureau of Statistics of China
// (NBS) "Statistical Communiqué on the 2024 National Economic and Social
// Development" (28 February 2025), unless a different source is named on the
// figure itself. Amounts are preliminary estimates as published in that
// communiqué; growth rates are at constant prices unless marked nominal.
// Trade figures are from the General Administration of Customs (13 Jan 2025).
// Nothing here is estimated by this site: a figure we could not verify from
// an official release is not shown.

window.STATDATA = {
  meta: {
    country: "China",
    year: 2024,
    updated: "28 February 2025",
    sourceName: "National Bureau of Statistics of China",
    sourceShort: "NBS Statistical Communiqué 2024",
    note: "Preliminary estimates as published in the communiqué; growth at constant prices unless marked nominal."
  },

  headline: [
    { id: "gdp", label: "Gross domestic product", value: "¥134.91 trillion", change: "+5.0% on 2023", hint: "First year above ¥130 trillion", source: "NBS" },
    { id: "population", label: "Population (year-end)", value: "1,408.28 million", change: "−1.39 million on 2023", hint: "Third straight annual fall", source: "NBS" },
    { id: "income", label: "Disposable income per person", value: "¥41,314", change: "+5.3% nominal · +5.1% real", hint: "Median ¥34,707", source: "NBS" },
    { id: "unemployment", label: "Surveyed urban unemployment", value: "5.1%", change: "−0.1 pp on 2023", hint: "12.56m new urban jobs", source: "NBS" },
    { id: "cpi", label: "Consumer prices (CPI)", value: "+0.2%", change: "Core CPI +0.5%", hint: "Near-flat prices all year", source: "NBS" },
    { id: "trade", label: "Trade in goods", value: "¥43.85 trillion", change: "+5.0% · record high", hint: "Exports ¥25.45tn · Imports ¥18.39tn", source: "General Administration of Customs" }
  ],

  // GDP at current prices, trillion yuan, as published year by year.
  gdpSeries: [
    { year: 2015, value: 68.89 }, { year: 2016, value: 74.64 },
    { year: 2017, value: 83.20 }, { year: 2018, value: 91.93 },
    { year: 2019, value: 98.65 }, { year: 2020, value: 101.36 },
    { year: 2021, value: 114.92 }, { year: 2022, value: 120.47 },
    { year: 2023, value: 129.43 }, { year: 2024, value: 134.91 }
  ],

  // Real GDP growth by quarter, 2024.
  gdpQuarters: [
    { label: "Q1", value: 5.3 }, { label: "Q2", value: 4.7 },
    { label: "Q3", value: 4.6 }, { label: "Q4", value: 5.4 }
  ],

  // Value added by industry, 2024, billion yuan.
  sectors: [
    { name: "Primary industry", value: 9141.4, share: 6.8, growth: 3.5, what: "Agriculture, forestry, fishing, mining of raw materials" },
    { name: "Secondary industry", value: 49208.7, share: 36.5, growth: 5.3, what: "Manufacturing, construction, utilities" },
    { name: "Tertiary industry", value: 76558.3, share: 56.7, growth: 5.0, what: "Services — retail, finance, transport, IT and more" }
  ],

  // Year-end population, million.
  populationSeries: [
    { year: 2015, value: 1374.62 }, { year: 2016, value: 1382.71 },
    { year: 2017, value: 1390.08 }, { year: 2018, value: 1395.38 },
    { year: 2019, value: 1400.05 }, { year: 2020, value: 1411.78 },
    { year: 2021, value: 1412.60 }, { year: 2022, value: 1411.75 },
    { year: 2023, value: 1409.67 }, { year: 2024, value: 1408.28 }
  ],

  // CPI, annual average change, %.
  cpiSeries: [
    { year: 2015, value: 1.4 }, { year: 2016, value: 2.0 },
    { year: 2017, value: 1.6 }, { year: 2018, value: 2.1 },
    { year: 2019, value: 2.9 }, { year: 2020, value: 2.5 },
    { year: 2021, value: 0.9 }, { year: 2022, value: 2.0 },
    { year: 2023, value: 0.2 }, { year: 2024, value: 0.2 }
  ],

  // Provincial GDP, 2024, preliminary, billion yuan; real growth %.
  // Source: provincial statistical bulletins, Jan–Feb 2025.
  regions: [
    { name: "Guangdong", gdp: 14163.38, growth: 3.5, capital: "Guangzhou", note: "Largest provincial economy, 36th year running" },
    { name: "Jiangsu", gdp: 13700.80, growth: 5.8, capital: "Nanjing", note: "Largest absolute gain of any province" },
    { name: "Shandong", gdp: 9856.58, growth: 5.7, capital: "Jinan", note: "China's industrial powerhouse" },
    { name: "Zhejiang", gdp: 9013.06, growth: 5.5, capital: "Hangzhou", note: "First year above ¥9 trillion" },
    { name: "Sichuan", gdp: 6469.70, growth: 5.7, capital: "Chengdu", note: "Economic engine of the west" },
    { name: "Henan", gdp: 6359.00, growth: 5.1, capital: "Zhengzhou", note: "A major grain-producing province" },
    { name: "Hubei", gdp: 6001.30, growth: 5.8, capital: "Wuhan", note: "First year above ¥6 trillion" },
    { name: "Fujian", gdp: 5776.10, growth: 5.5, capital: "Fuzhou", note: "Export-oriented coastal economy" },
    { name: "Shanghai", gdp: 5392.67, growth: 5.0, capital: "Shanghai", note: "First city above ¥5 trillion" },
    { name: "Hunan", gdp: 5323.10, growth: 4.8, capital: "Changsha", note: "Central China's rising economy" },
    { name: "Anhui", gdp: 5062.52, growth: 5.8, capital: "Hefei", note: "First year above ¥5 trillion" },
    { name: "Beijing", gdp: 4984.31, growth: 5.2, capital: "Beijing", note: "National capital" },
    { name: "Hebei", gdp: 4752.69, growth: 5.4, capital: "Shijiazhuang", note: "Heavy industry and agriculture" },
    { name: "Shaanxi", gdp: 3553.88, growth: 5.3, capital: "Xi'an", note: "Gateway to the northwest" }
  ],

  // Everything else, grouped for the section pages.
  facts: {
    economy: [
      { label: "GDP per person", value: "¥95,749", change: "+5.1%", source: "NBS" },
      { label: "Gross national income", value: "¥133,967.2 billion", change: "+5.1%", source: "NBS" },
      { label: "Labour productivity", value: "¥173,898 per person", change: "+4.9%", source: "NBS" },
      { label: "Retail sales of consumer goods", value: "¥48,789.5 billion", change: "+3.5%", source: "NBS" },
      { label: "Online retail sales", value: "¥15,522.5 billion", change: "+7.2%", source: "NBS" },
      { label: "Fixed-asset investment", value: "¥51,437.4 billion", change: "+3.2%", source: "NBS" },
      { label: "Manufacturing investment", value: "—", change: "+9.2%", source: "NBS" },
      { label: "Infrastructure investment", value: "—", change: "+4.4%", source: "NBS" },
      { label: "R&D spending", value: "¥3,613.0 billion", change: "+8.3% · 2.68% of GDP", source: "NBS" },
      { label: "New-energy vehicle output", value: "13.168 million", change: "+38.7%", source: "NBS" },
      { label: "Grain output", value: "706.50 million tonnes", change: "+1.6%", source: "NBS" },
      { label: "Clean-energy electricity", value: "3.71 trillion kWh", change: "+16.4%", source: "NBS" }
    ],
    people: [
      { label: "Urban permanent residents", value: "943.50 million", change: "67.0% of population", source: "NBS" },
      { label: "Rural permanent residents", value: "464.78 million", change: "33.0% of population", source: "NBS" },
      { label: "Births", value: "9.54 million", change: "6.77 per 1,000 people", source: "NBS" },
      { label: "Deaths", value: "10.93 million", change: "7.76 per 1,000 people", source: "NBS" },
      { label: "Natural growth rate", value: "−0.99 per 1,000", change: "Births minus deaths", source: "NBS" },
      { label: "Employed people", value: "734.39 million", change: "Urban 473.45m · 64.5%", source: "NBS" },
      { label: "New urban jobs created", value: "12.56 million", change: "+120,000 on 2023", source: "NBS" },
      { label: "Urban disposable income", value: "¥54,188", change: "+4.6% nominal", source: "NBS" },
      { label: "Rural disposable income", value: "—", change: "+6.6% nominal", source: "NBS" },
      { label: "Spending per person", value: "¥28,227", change: "+5.3% nominal", source: "NBS" }
    ],
    prices: [
      { label: "CPI, annual average", value: "+0.2%", change: "Core CPI +0.5%", source: "NBS" },
      { label: "Surveyed urban unemployment", value: "5.1%", change: "Annual average · −0.1 pp", source: "NBS" },
      { label: "Per capita disposable income", value: "¥41,314", change: "+5.3% nominal · +5.1% real", source: "NBS" },
      { label: "Median disposable income", value: "¥34,707", change: "+5.1% nominal", source: "NBS" },
      { label: "Services share of spending", value: "46.1%", change: "Of per-person consumption", source: "NBS" }
    ],
    trade: [
      { label: "Goods exports", value: "¥25.45 trillion", change: "+7.1%", source: "General Administration of Customs" },
      { label: "Goods imports", value: "¥18.39 trillion", change: "+2.3%", source: "General Administration of Customs" },
      { label: "Goods trade surplus", value: "¥7.06 trillion", change: "About $0.99 trillion", source: "General Administration of Customs" },
      { label: "Trade in services", value: "¥7.52 trillion", change: "+14.4%", source: "NBS" },
      { label: "Foreign-exchange reserves", value: "$3,202.4 billion", change: "−$35.6bn on 2023", source: "NBS" },
      { label: "Average exchange rate", value: "¥7.1217 per $1", change: "Depreciated 1.1%", source: "NBS" },
      { label: "Firms trading abroad", value: "≈700,000", change: "Record high", source: "General Administration of Customs" }
    ]
  },

  sources: [
    { name: "Statistical Communiqué on the 2024 National Economic and Social Development", publisher: "National Bureau of Statistics of China", date: "28 February 2025", covers: "GDP, population, prices, jobs, income, investment, retail, R&D, energy, grain" },
    { name: "China's foreign trade hits new high in 2024", publisher: "General Administration of Customs", date: "13 January 2025", covers: "Goods trade total, exports, imports, trading firms" },
    { name: "China's R&D expenditure exceeded ¥3.6 trillion in 2024", publisher: "National Bureau of Statistics of China", date: "23 January 2025", covers: "R&D spending, R&D intensity, basic research" },
    { name: "Provincial statistical bulletins, January–February 2025", publisher: "Provincial statistics bureaus (31 regions)", date: "January–February 2025", covers: "Provincial GDP and growth for the Regions page" }
  ]
};
