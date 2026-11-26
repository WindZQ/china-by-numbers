// China by Numbers — router and page wiring.
// Hash routes: #/ (overview), #/economy, #/people, #/prices, #/trade,
// #/regions, #/sources. Unknown routes fall back to the overview.

(function () {
  "use strict";

  var ROUTES = ["", "economy", "people", "prices", "trade", "regions", "sources"];
  var TITLES = {
    "": "China by Numbers — China's official statistics, readable at a glance",
    economy: "Economy — China by Numbers",
    people: "People — China by Numbers",
    prices: "Prices & jobs — China by Numbers",
    trade: "Trade — China by Numbers",
    regions: "Regions — China by Numbers",
    sources: "Sources & methods — China by Numbers"
  };

  function route() {
    var hash = window.location.hash.replace(/^#\/?/, "").split("?")[0].split("/")[0];
    return ROUTES.indexOf(hash) === -1 ? "" : hash;
  }

  function render() {
    var r = route();
    var view = window.Views[r === "" ? "overview" : r];
    var mount = document.getElementById("view");
    mount.innerHTML = view.render();
    document.title = TITLES[r];
    document.querySelectorAll(".nav a").forEach(function (a) {
      var href = a.getAttribute("href").replace(/^#\/?/, "");
      a.classList.toggle("active", href === r);
      if (href === "") a.setAttribute("aria-current", r === "" ? "page" : "false");
    });
    view.after();
    window.scrollTo(0, 0);
  }

  // "Show as table" toggles: swap each chart for the data table behind it.
  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-chart-toggle]") : null;
    if (!btn) return;
    var id = btn.getAttribute("data-chart-toggle");
    var panel = document.getElementById("panel-" + id);
    if (!panel) return;
    var chart = panel.querySelector('[data-chart="' + id + '"]');
    var table = panel.querySelector('[data-table="' + id + '"]');
    var showingTable = table.hidden;
    table.hidden = !showingTable;
    chart.hidden = showingTable;
    btn.textContent = showingTable ? "Show as chart" : "Show as table";
    btn.setAttribute("aria-expanded", showingTable ? "true" : "false");
  });

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", render);
})();
