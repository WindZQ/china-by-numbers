// China by Numbers — small SVG chart builders, no libraries, no network.
// Every chart is drawn from the figures in data.js and ships as inline SVG,
// so it renders offline and prints cleanly. All text is real data labels.

(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, text) {
    var node = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    }
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function fmt(value, decimals) {
    return Number(value).toFixed(decimals === undefined ? 1 : decimals);
  }

  // Line chart with dots, value labels and a baseline grid.
  // points: [{label, value}], opts: {height, color, unit, decimals, ymin}
  function lineChart(points, opts) {
    var o = opts || {};
    var w = 760, h = o.height || 260, padL = 46, padR = 14, padT = 26, padB = 30;
    var values = points.map(function (p) { return p.value; });
    var min = (o.ymin !== undefined) ? o.ymin : Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    if (max === min) max = min + 1;
    var span = max - min;
    min -= span * 0.08; max += span * 0.12;
    var iw = w - padL - padR, ih = h - padT - padB;
    function x(i) { return padL + (points.length === 1 ? iw / 2 : (iw * i) / (points.length - 1)); }
    function y(v) { return padT + ih - ((v - min) / (max - min)) * ih; }

    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, role: "img", "aria-label": o.label || "Line chart" });
    svg.setAttribute("class", "chart-svg");
    // Gridlines: 4 rows.
    for (var g = 0; g <= 4; g++) {
      var gv = min + ((max - min) * g) / 4;
      var gy = y(gv);
      svg.appendChild(el("line", { x1: padL, y1: gy, x2: w - padR, y2: gy, "class": "grid" }));
      svg.appendChild(el("text", { x: padL - 8, y: gy + 4, "class": "axis", "text-anchor": "end" }, fmt(gv, o.decimals)));
    }
    // Area fill under the line.
    var area = "M" + x(0) + "," + y(points[0].value);
    points.forEach(function (p, i) { area += " L" + x(i) + "," + y(p.value); });
    area += " L" + x(points.length - 1) + "," + (padT + ih) + " L" + x(0) + "," + (padT + ih) + " Z";
    svg.appendChild(el("path", { d: area, "class": "area" }));
    // Line path.
    var d = "M" + x(0) + "," + y(points[0].value);
    points.forEach(function (p, i) { if (i) d += " L" + x(i) + "," + y(p.value); });
    svg.appendChild(el("path", { d: d, "class": "line", fill: "none" }));
    // Points + labels.
    points.forEach(function (p, i) {
      svg.appendChild(el("circle", { cx: x(i), cy: y(p.value), r: 4.5, "class": "dot" }));
      var show = (i === 0 || i === points.length - 1 || i % 2 === 0);
      if (show) {
        svg.appendChild(el("text", { x: x(i), y: y(p.value) - 10, "class": "vlabel", "text-anchor": "middle" }, fmt(p.value, o.decimals)));
      }
      svg.appendChild(el("text", { x: x(i), y: h - 8, "class": "axis", "text-anchor": "middle" }, String(p.label)));
    });
    if (o.unit) {
      // Top right, so it never collides with the first point's value label.
      svg.appendChild(el("text", { x: w - padR, y: 14, "class": "unit", "text-anchor": "end" }, o.unit));
    }
    return svg;
  }

  // Vertical bar chart with value labels.
  // bars: [{label, value}], opts: {height, unit, decimals, highlightLast}
  function barChart(bars, opts) {
    var o = opts || {};
    var w = 760, h = o.height || 260, padL = 46, padR = 14, padT = 26, padB = 30;
    var max = Math.max.apply(null, bars.map(function (b) { return b.value; }));
    if (max <= 0) max = 1;
    var iw = w - padL - padR, ih = h - padT - padB;
    var slot = iw / bars.length;
    var bw = Math.min(56, slot * 0.62);
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, role: "img", "aria-label": o.label || "Bar chart" });
    svg.setAttribute("class", "chart-svg");
    for (var g = 0; g <= 4; g++) {
      var gy = padT + ih - (ih * g) / 4;
      svg.appendChild(el("line", { x1: padL, y1: gy, x2: w - padR, y2: gy, "class": "grid" }));
      svg.appendChild(el("text", { x: padL - 8, y: gy + 4, "class": "axis", "text-anchor": "end" }, fmt((max * g) / 4, o.decimals)));
    }
    bars.forEach(function (b, i) {
      var bh = (b.value / max) * ih;
      var bx = padL + slot * i + (slot - bw) / 2;
      var by = padT + ih - bh;
      var cls = (o.highlightLast && i === bars.length - 1) ? "bar bar-hot" : "bar";
      svg.appendChild(el("rect", { x: bx, y: by, width: bw, height: bh, rx: 3, "class": cls }));
      svg.appendChild(el("text", { x: bx + bw / 2, y: by - 7, "class": "vlabel", "text-anchor": "middle" }, fmt(b.value, o.decimals)));
      svg.appendChild(el("text", { x: bx + bw / 2, y: h - 8, "class": "axis", "text-anchor": "middle" }, String(b.label)));
    });
    if (o.unit) {
      // Top right, so it never collides with the tallest bar's value label.
      svg.appendChild(el("text", { x: w - padR, y: 14, "class": "unit", "text-anchor": "end" }, o.unit));
    }
    return svg;
  }

  // Donut chart with a centre total and a legend list beside it.
  // slices: [{name, value, share, color}]
  function donutChart(slices, opts) {
    var o = opts || {};
    var size = 220, r = 88, cx = 110, cy = 110, thick = 34;
    var total = slices.reduce(function (s, p) { return s + p.value; }, 0);
    var svg = el("svg", { viewBox: "0 0 " + size + " " + size, role: "img", "aria-label": o.label || "Donut chart" });
    svg.setAttribute("class", "donut-svg");
    var start = -Math.PI / 2;
    slices.forEach(function (s) {
      var frac = s.value / total;
      var end = start + frac * Math.PI * 2;
      var large = (end - start) > Math.PI ? 1 : 0;
      var x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
      var x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
      var path = "M" + x1.toFixed(2) + " " + y1.toFixed(2) +
        " A" + r + " " + r + " 0 " + large + " 1 " + x2.toFixed(2) + " " + y2.toFixed(2);
      svg.appendChild(el("path", { d: path, fill: "none", stroke: s.color, "stroke-width": thick }));
      start = end;
    });
    var centre = el("text", { x: cx, y: cy - 4, "class": "donut-centre", "text-anchor": "middle" }, o.centre || "");
    svg.appendChild(centre);
    svg.appendChild(el("text", { x: cx, y: cy + 18, "class": "donut-sub", "text-anchor": "middle" }, o.centreSub || ""));
    return svg;
  }

  window.Charts = { lineChart: lineChart, barChart: barChart, donutChart: donutChart };
})();
