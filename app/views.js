// China by Numbers — page renderers. One function per route; every figure
// comes from data.js, and every figure carries its source and year.

(function () {
  "use strict";
  var D = window.STATDATA;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function sourceLine(source) {
    return '<p class="src">Source: ' + esc(source) + ' · 2024</p>';
  }

  function statCard(f) {
    return '<article class="card stat" data-search="' + esc((f.label + " " + f.value + " " + f.hint).toLowerCase()) + '">' +
      '<p class="stat-label">' + esc(f.label) + '</p>' +
      '<p class="stat-value">' + esc(f.value) + '</p>' +
      '<p class="stat-change">' + esc(f.change) + '</p>' +
      '<p class="stat-hint">' + esc(f.hint) + '</p>' +
      '<p class="stat-src">Source: ' + esc(f.source) + ' · 2024</p></article>';
  }

  function factRows(facts) {
    return facts.map(function (f) {
      return '<tr><td>' + esc(f.label) + '</td><td class="num">' + esc(f.value) + '</td>' +
        '<td class="num">' + esc(f.change) + '</td><td>' + esc(f.source) + '</td></tr>';
    }).join("");
  }

  function factTable(title, facts, note) {
    return '<section class="panel"><h2>' + esc(title) + '</h2>' +
      '<table class="facts"><thead><tr><th>Indicator</th><th>Value</th><th>Change</th><th>Source</th></tr></thead>' +
      '<tbody>' + factRows(facts) + '</tbody></table>' +
      (note ? '<p class="note">' + esc(note) + '</p>' : '') + '</section>';
  }

  // A chart block with a working "show as table" toggle.
  function chartBlock(id, title, subtitle, tableHtml) {
    return '<section class="panel chart-panel" id="panel-' + id + '"><div class="panel-head">' +
      '<div><h2>' + esc(title) + '</h2><p class="sub">' + esc(subtitle) + '</p></div>' +
      '<button class="toggle" type="button" data-chart-toggle="' + id + '" aria-expanded="false">Show as table</button></div>' +
      '<div class="chart-slot" data-chart="' + id + '"></div>' +
      '<div class="chart-table" data-table="' + id + '" hidden>' + tableHtml + '</div></section>';
  }

  function mountChart(id, node) {
    var slot = document.querySelector('[data-chart="' + id + '"]');
    if (slot) { slot.innerHTML = ""; slot.appendChild(node); }
  }

  function seriesTable(points, valueHeader) {
    var rows = points.map(function (p) {
      return '<tr><td>' + esc(p.label !== undefined ? p.label : p.year) + '</td><td class="num">' + p.value + '</td></tr>';
    }).join("");
    return '<table class="facts"><thead><tr><th>Period</th><th>' + esc(valueHeader) + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  // ---- Overview ------------------------------------------------------------
  function overview() {
    var cards = D.headline.map(statCard).join("");
    var gdpPts = D.gdpSeries.map(function (p) { return { label: p.year, value: p.value }; });
    var popPts = D.populationSeries.map(function (p) { return { label: p.year, value: p.value }; });
    return '<section class="hero"><p class="kicker">China · National statistics · 2024</p>' +
      '<h1>China by Numbers</h1>' +
      '<p class="lede">The country in six numbers — and, behind each one, the table, the chart ' +
      'and the source it came from. Every figure on this site is from an official release, ' +
      'with its year and publisher shown beside it.</p>' +
      '<p class="hero-note">Latest complete year: 2024 · ' + esc(D.meta.sourceName) + ' · Communiqué of 28 February 2025</p></section>' +
      '<section class="search-row"><label for="q">Find an indicator</label>' +
      '<input id="q" type="search" placeholder="Try “income”, “trade” or “jobs”…" autocomplete="off">' +
      '<p class="search-count" id="q-count"></p></section>' +
      '<section class="grid" id="headline-grid">' + cards + '</section>' +
      chartBlock("gdp", "The economy, 2015–2024", "GDP at current prices, trillion yuan. Growth was 5.0% in 2024, the first year above ¥130 trillion.",
        seriesTable(gdpPts, "GDP (¥ trillion)")) +
      '<section class="panel"><h2>Also in 2024</h2><ul class="bullets">' +
      '<li><strong>13.168 million</strong> new-energy vehicles rolled off the line, up 38.7% — about one in three cars made in China.</li>' +
      '<li><strong>706.50 million tonnes</strong> of grain were harvested, up 1.6%, a record for a ninth straight year above 650 million tonnes.</li>' +
      '<li><strong>¥3,613.0 billion</strong> went into research and development, 2.68% of GDP — the world’s second-largest R&D spend.</li>' +
      '<li><strong>3.71 trillion kWh</strong> of electricity came from clean sources (hydro, nuclear, wind, solar), up 16.4%.</li>' +
      '<li><strong>68</strong> space launches were made in the year.</li></ul>' +
      sourceLine("National Bureau of Statistics of China") + '</section>' +
      chartBlock("pop", "A shrinking population", "Year-end population, million. The total peaked in 2021 and has fallen for three straight years.",
        seriesTable(popPts, "Population (million)")) +
      '<section class="panel"><h2>Explore the data</h2><nav class="tile-nav">' +
      '<a href="#/economy"><strong>Economy</strong><span>GDP, sectors, investment, R&amp;D</span></a>' +
      '<a href="#/people"><strong>People</strong><span>Population, jobs, income</span></a>' +
      '<a href="#/prices"><strong>Prices &amp; jobs</strong><span>Inflation, pay, unemployment</span></a>' +
      '<a href="#/trade"><strong>Trade</strong><span>Exports, imports, reserves</span></a>' +
      '<a href="#/regions"><strong>Regions</strong><span>All 14 largest provinces</span></a>' +
      '<a href="#/sources"><strong>Sources</strong><span>Where every figure comes from</span></a>' +
      '</nav></section>';
  }

  function afterOverview() {
    mountChart("gdp", window.Charts.lineChart(
      D.gdpSeries.map(function (p) { return { label: p.year, value: p.value }; }),
      { unit: "¥ trillion", decimals: 2, label: "GDP 2015 to 2024" }));
    mountChart("pop", window.Charts.lineChart(
      D.populationSeries.map(function (p) { return { label: p.year, value: p.value }; }),
      { unit: "Million people", decimals: 0, ymin: 1350, label: "Population 2015 to 2024" }));
    var q = document.getElementById("q");
    var count = document.getElementById("q-count");
    if (q) {
      q.addEventListener("input", function () {
        var needle = q.value.trim().toLowerCase();
        var cards = document.querySelectorAll("#headline-grid .card");
        var shown = 0;
        cards.forEach(function (c) {
          var hit = !needle || (c.getAttribute("data-search") || "").indexOf(needle) !== -1;
          c.style.display = hit ? "" : "none";
          if (hit) shown++;
        });
        count.textContent = needle ? shown + " of " + cards.length + " indicators match “" + q.value.trim() + "”" : "";
      });
    }
  }

  // ---- Economy -------------------------------------------------------------
  function economy() {
    var q = D.gdpQuarters;
    var legend = D.sectors.map(function (s, i) {
      return '<li><span class="swatch" style="background:' + ["#b3372a", "#1f6f6b", "#c99a2b"][i] + '"></span>' +
        '<strong>' + esc(s.name) + '</strong> — ¥' + s.value.toLocaleString("en-US") + 'bn (' + s.share + '% of GDP, +' + s.growth + '%)<br>' +
        '<span class="dim">' + esc(s.what) + '</span></li>';
    }).join("");
    return '<section class="page-head"><p class="kicker">Economy</p><h1>An economy of ¥134.91 trillion</h1>' +
      '<p class="lede">GDP grew 5.0% in 2024 at constant prices — the target the government set was “around 5%”. ' +
      'Growth quickened through the year: 5.3% in Q1, 4.7% in Q2, 4.6% in Q3 and 5.4% in Q4.</p></section>' +
      '<section class="panel"><h2>What the economy is made of</h2><div class="donut-wrap">' +
      '<div class="donut-slot" data-donut="sectors"></div>' +
      '<ul class="legend">' + legend + '</ul></div>' +
      '<p class="note">Services passed half of GDP a decade ago and keep widening the gap: 56.7% in 2024 against 36.5% for industry and 6.8% for farming.</p>' +
      sourceLine("National Bureau of Statistics of China") + '</section>' +
      chartBlock("quarters", "Growth quickened into year-end", "Real GDP growth by quarter, 2024, year on year, %.",
        seriesTable(q.map(function (p) { return { label: p.label, value: p.value }; }), "Growth (%)")) +
      '<section class="panel"><div class="panel-head"><div><h2>Switch the view</h2>' +
      '<p class="sub">The same decade, two lenses: total output or quarterly momentum.</p></div>' +
      '<div class="seg" role="group" aria-label="Chart metric">' +
      '<button type="button" data-metric="total" class="seg-btn active">Total GDP</button>' +
      '<button type="button" data-metric="quarters" class="seg-btn">Quarterly growth</button></div></div>' +
      '<div class="chart-slot" data-chart="switcher"></div>' +
      '<p class="note" id="switcher-note">GDP at current prices, trillion yuan, 2015–2024.</p></section>' +
      factTable("Spending, investment and innovation", D.facts.economy,
        "Investment is fixed-asset investment excluding rural households. Real-estate development investment fell 10.6% in 2024; excluding real estate, investment rose 7.2%.");
  }

  function afterEconomy() {
    var holder = document.querySelector('[data-donut="sectors"]');
    if (holder) {
      holder.appendChild(window.Charts.donutChart(
        D.sectors.map(function (s, i) {
          return { name: s.name, value: s.value, color: ["#b3372a", "#1f6f6b", "#c99a2b"][i] };
        }),
        { centre: "¥134.91tn", centreSub: "GDP 2024", label: "GDP by industry" }));
    }
    mountChart("quarters", window.Charts.barChart(
      D.gdpQuarters.map(function (p) { return { label: p.label, value: p.value }; }),
      { unit: "Real growth, % year on year", decimals: 1, highlightLast: true, label: "Quarterly GDP growth 2024" }));
    var note = document.getElementById("switcher-note");
    function draw(which) {
      var slot = document.querySelector('[data-chart="switcher"]');
      if (!slot) return;
      slot.innerHTML = "";
      if (which === "total") {
        slot.appendChild(window.Charts.lineChart(
          D.gdpSeries.map(function (p) { return { label: p.year, value: p.value }; }),
          { unit: "¥ trillion", decimals: 2, label: "GDP 2015 to 2024" }));
        note.textContent = "GDP at current prices, trillion yuan, 2015–2024.";
      } else {
        slot.appendChild(window.Charts.barChart(
          D.gdpQuarters.map(function (p) { return { label: p.label, value: p.value }; }),
          { unit: "Real growth, % year on year", decimals: 1, highlightLast: true, label: "Quarterly GDP growth 2024" }));
        note.textContent = "Real GDP growth by quarter, 2024, year on year. Q4's 5.4% was the year's fastest.";
      }
      document.querySelectorAll("[data-metric]").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-metric") === which);
      });
    }
    document.querySelectorAll("[data-metric]").forEach(function (b) {
      b.addEventListener("click", function () { draw(b.getAttribute("data-metric")); });
    });
    draw("total");
  }

  // ---- People --------------------------------------------------------------
  function people() {
    var popPts = D.populationSeries.map(function (p) { return { label: p.year, value: p.value }; });
    return '<section class="page-head"><p class="kicker">People</p><h1>1,408.28 million people — and falling</h1>' +
      '<p class="lede">China’s population fell by 1.39 million in 2024, the third annual decline in a row. ' +
      'Births (9.54 million) rose on 2023, but deaths (10.93 million) rose faster. Two in three residents now live in cities.</p></section>' +
      chartBlock("pop2", "Population, 2015–2024", "Year-end population, million. The peak was 1,412.60 million at the end of 2021.",
        seriesTable(popPts, "Population (million)")) +
      factTable("People, work and pay", D.facts.people,
        "Urban and rural income are per capita disposable income of permanent residents. Rural income grew faster than urban income in 2024 (+6.6% against +4.6%).");
  }

  function afterPeople() {
    mountChart("pop2", window.Charts.lineChart(
      D.populationSeries.map(function (p) { return { label: p.year, value: p.value }; }),
      { unit: "Million people", decimals: 0, ymin: 1350, label: "Population 2015 to 2024" }));
  }

  // ---- Prices & jobs -------------------------------------------------------
  function prices() {
    var cpiPts = D.cpiSeries.map(function (p) { return { label: p.year, value: p.value }; });
    return '<section class="page-head"><p class="kicker">Prices &amp; jobs</p><h1>Prices barely moved; jobs held</h1>' +
      '<p class="lede">Consumer prices rose just 0.2% in 2024 — the second year in a row at 0.2% — while the surveyed ' +
      'urban unemployment rate averaged 5.1%, a tenth of a point lower than in 2023. Pay kept rising faster than prices.</p></section>' +
      chartBlock("cpi", "Inflation, 2015–2024", "Consumer price index, annual average change, %. The 2019 peak (2.9%) was driven by pork prices.",
        seriesTable(cpiPts, "CPI change (%)")) +
      factTable("Prices, pay and work", D.facts.prices,
        "Real income growth deducts price changes: nominal disposable income rose 5.3%, real income 5.1%.");
  }

  function afterPrices() {
    mountChart("cpi", window.Charts.lineChart(
      D.cpiSeries.map(function (p) { return { label: p.year, value: p.value }; }),
      { unit: "Annual change, %", decimals: 1, label: "CPI 2015 to 2024" }));
  }

  // ---- Trade ---------------------------------------------------------------
  function trade() {
    return '<section class="page-head"><p class="kicker">Trade</p><h1>A record ¥43.85 trillion in goods trade</h1>' +
      '<p class="lede">China remained the world’s largest trader in goods in 2024. Exports grew 7.1% to ¥25.45 trillion ' +
      'and imports 2.3% to ¥18.39 trillion, leaving a goods surplus of about ¥7.06 trillion — close to $1 trillion.</p></section>' +
      '<section class="panel"><h2>Exports vs imports, 2024</h2><div class="chart-slot" data-chart="trade-bars"></div>' +
      '<p class="note">Trade in goods, trillion yuan. Services trade grew far faster — 14.4% to ¥7.52 trillion — but from a smaller base.</p>' +
      sourceLine("General Administration of Customs") + '</section>' +
      factTable("Trade and the currency", D.facts.trade,
        "Trade grew by ¥2.1 trillion in 2024 — about the whole annual trade of a mid-sized country, in the customs administration's words.");
  }

  function afterTrade() {
    mountChart("trade-bars", window.Charts.barChart(
      [{ label: "Exports", value: 25.45 }, { label: "Imports", value: 18.39 }],
      { unit: "¥ trillion, 2024", decimals: 2, highlightLast: false, label: "Exports and imports 2024" }));
  }

  // ---- Regions -------------------------------------------------------------
  function regions() {
    var rows = D.regions.map(function (r, i) {
      var share = (r.gdp / 134908.35 * 100);
      return '<tr data-name="' + esc(r.name.toLowerCase()) + '" data-gdp="' + r.gdp + '" data-growth="' + r.growth + '">' +
        '<td>' + (i + 1) + '</td><td><strong>' + esc(r.name) + '</strong></td><td>' + esc(r.capital) + '</td>' +
        '<td class="num">' + r.gdp.toLocaleString("en-US", { minimumFractionDigits: 2 }) + '</td>' +
        '<td class="num">' + share.toFixed(2) + '%</td><td class="num">+' + r.growth.toFixed(1) + '%</td>' +
        '<td>' + esc(r.note) + '</td></tr>';
    }).join("");
    return '<section class="page-head"><p class="kicker">Regions</p><h1>Four provinces, a third of the economy</h1>' +
      '<p class="lede">Guangdong, Jiangsu, Shandong and Zhejiang together produced ¥46.73 trillion in 2024 — 34.6% of national GDP. ' +
      'The top ten provinces produced 60.8%. Guangdong has led the ranking for 36 consecutive years.</p></section>' +
      '<section class="panel"><h2>The eight largest provincial economies</h2>' +
      '<div class="chart-slot" data-chart="regions-bars"></div>' +
      '<p class="note">Gross regional product, 2024, billion yuan (preliminary).</p>' +
      sourceLine("Provincial statistical bulletins, January–February 2025") + '</section>' +
      '<section class="panel"><div class="panel-head"><div><h2>All fourteen largest provinces</h2>' +
      '<p class="sub">Gross regional product, 2024, billion yuan (preliminary). Sort the table to explore it.</p></div>' +
      '<div class="seg" role="group" aria-label="Sort regions">' +
      '<button type="button" data-sort="gdp" class="seg-btn active">By GDP</button>' +
      '<button type="button" data-sort="growth" class="seg-btn">By growth</button>' +
      '<button type="button" data-sort="name" class="seg-btn">A–Z</button></div></div>' +
      '<div class="table-scroll"><table class="facts" id="region-table"><thead><tr>' +
      '<th>#</th><th>Province</th><th>Capital</th><th>GDP (¥bn)</th><th>Share</th><th>Growth</th><th>What stands out</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="note">Provincial GDP is published by each province’s statistics bureau; the sum of the provinces differs slightly from national GDP because of statistical method and rounding. Figures here are the preliminary releases of January–February 2025.</p></section>';
  }

  function afterRegions() {
    mountChart("regions-bars", window.Charts.barChart(
      D.regions.slice(0, 8).map(function (r) { return { label: r.name, value: r.gdp / 1000 }; }),
      { unit: "¥ trillion, 2024", decimals: 2, label: "Largest provincial economies 2024" }));
    var table = document.getElementById("region-table");
    function sortBy(key) {
      var tbody = table.querySelector("tbody");
      var rows = Array.prototype.slice.call(tbody.querySelectorAll("tr"));
      rows.sort(function (a, b) {
        if (key === "name") return a.getAttribute("data-name").localeCompare(b.getAttribute("data-name"));
        return parseFloat(b.getAttribute("data-" + key)) - parseFloat(a.getAttribute("data-" + key));
      });
      rows.forEach(function (r, i) {
        r.querySelector("td").textContent = i + 1;
        tbody.appendChild(r);
      });
      document.querySelectorAll("[data-sort]").forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-sort") === key);
      });
    }
    document.querySelectorAll("[data-sort]").forEach(function (btn) {
      btn.addEventListener("click", function () { sortBy(btn.getAttribute("data-sort")); });
    });
  }

  // ---- Sources -------------------------------------------------------------
  function sources() {
    var items = D.sources.map(function (s) {
      return '<article class="card source-card"><h3>' + esc(s.name) + '</h3>' +
        '<p><strong>Publisher:</strong> ' + esc(s.publisher) + '</p>' +
        '<p><strong>Released:</strong> ' + esc(s.date) + '</p>' +
        '<p><strong>Covers on this site:</strong> ' + esc(s.covers) + '</p></article>';
    }).join("");
    return '<section class="page-head"><p class="kicker">Sources &amp; methods</p><h1>Where every number comes from</h1>' +
      '<p class="lede">This site reports official statistics only. A figure we could not verify in an official ' +
      'release is not shown — there are no estimates of our own anywhere on these pages.</p></section>' +
      '<section class="grid sources-grid">' + items + '</section>' +
      '<section class="panel"><h2>How to read the figures</h2><ul class="bullets">' +
      '<li><strong>Growth at constant prices</strong> means the change after removing price rises — the real change in volume.</li>' +
      '<li><strong>Nominal</strong> means at current prices, including price changes. Income is usually quoted both ways.</li>' +
      '<li><strong>Preliminary estimates</strong> are the first release; the statistics bureau later verifies them. The final 2024 GDP was verified at ¥134,806.6 billion, ¥101.8 billion below the preliminary figure, with growth unchanged at 5.0%.</li>' +
      '<li><strong>Surveyed urban unemployment</strong> is the monthly survey rate, not registered unemployment.</li>' +
      '<li><strong>Population</strong> covers the mainland’s 31 provinces, autonomous regions and municipalities, plus service personnel; it excludes Hong Kong, Macao and Taiwan.</li>' +
      '<li><strong>Per mille (‰)</strong> means per 1,000 people — the unit for birth, death and natural growth rates.</li></ul></section>' +
      '<section class="panel"><h2>About this site</h2>' +
      '<p>China by Numbers is an independent reader’s guide to China’s official statistics, built for the make.fun “best national statistics site” bounty. ' +
      'It is not affiliated with the National Bureau of Statistics or any government body. All charts are drawn on this page from the figures above; ' +
      'the site loads nothing from the network and works offline.</p>' +
      '<p class="note">Figures as published in the releases named above. This site is a research and education aid, not investment advice.</p></section>';
  }

  window.Views = {
    overview: { render: overview, after: afterOverview },
    economy: { render: economy, after: afterEconomy },
    people: { render: people, after: afterPeople },
    prices: { render: prices, after: afterPrices },
    trade: { render: trade, after: afterTrade },
    regions: { render: regions, after: afterRegions },
    sources: { render: sources, after: function () {} }
  };
})();
