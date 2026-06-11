/* İLKE FREIGHT — hero globe (globe.gl)
   Adapted from uploads/RouteGlobe.tsx / ilke-globe-preview.html */
(function () {
  var HUB = { name: "ISTANBUL", lat: 41.01, lng: 28.97, dLat: 2.6, dLng: 0 };
  var COLORS = { eu: "#C8893A", cis: "#E5326E", gcc: "#8FA0BC" };

  // dLat / dLng nudge each label away from its dot so nothing overlaps.
  var CITIES = [
    // Corridor 01 — European Union (gold)
    { name: "PARIS", lat: 48.85, lng: 2.35, c: "eu", dLat: -0.8, dLng: -1.0 },
    { name: "ROTTERDAM", lat: 51.92, lng: 4.48, c: "eu", dLat: 0.2, dLng: -5.2 },
    { name: "DUISBURG", lat: 51.43, lng: 6.76, c: "eu", dLat: -1.2, dLng: 2.6 },
    { name: "HAMBURG", lat: 53.55, lng: 9.99, c: "eu", dLat: 2.1, dLng: 0.0 },
    { name: "WARSAW", lat: 52.23, lng: 21.01, c: "eu", dLat: 2.1, dLng: 0.5 },
    { name: "MILAN", lat: 45.46, lng: 9.19, c: "eu", dLat: -0.8, dLng: 0.0 },
    // Corridor 02 — CIS & Central Asia (magenta)
    { name: "MOSCOW", lat: 55.75, lng: 37.62, c: "cis", dLat: 2.1, dLng: 0.0 },
    { name: "MINSK", lat: 53.9, lng: 27.56, c: "cis", dLat: -0.9, dLng: -1.0 },
    { name: "TBILISI", lat: 41.72, lng: 44.78, c: "cis", dLat: 2.0, dLng: 0.5 },
    { name: "BAKU", lat: 40.41, lng: 49.87, c: "cis", dLat: -0.9, dLng: 1.0 },
    { name: "TASHKENT", lat: 41.3, lng: 69.24, c: "cis", dLat: -1.0, dLng: -1.0 },
    { name: "BISHKEK", lat: 42.87, lng: 74.59, c: "cis", dLat: 2.0, dLng: -1.5 },
    { name: "ALMATY", lat: 43.24, lng: 76.89, c: "cis", dLat: -1.0, dLng: 2.2 },
    // Corridor 03 — GCC & Middle East (slate)
    { name: "AMMAN", lat: 31.95, lng: 35.93, c: "gcc", dLat: -0.6, dLng: -3.0 },
    { name: "BAGHDAD", lat: 33.31, lng: 44.36, c: "gcc", dLat: 1.9, dLng: 0.8 },
    { name: "RIYADH", lat: 24.71, lng: 46.68, c: "gcc", dLat: -0.9, dLng: -1.0 },
    { name: "DUBAI", lat: 25.2, lng: 55.27, c: "gcc", dLat: -0.7, dLng: 2.0 },
  ];

  var arcs = CITIES.map(function (d, i) {
    return { startLat: HUB.lat, startLng: HUB.lng, endLat: d.lat, endLng: d.lng, color: COLORS[d.c], order: i };
  });

  var points = [HUB].concat(CITIES).map(function (d) {
    return Object.assign({}, d, {
      color: d.c ? COLORS[d.c] : "#FFFFFF",
      size: d.name === "ISTANBUL" ? 0.5 : 0.22,
      labelLat: d.lat + d.dLat,
      labelLng: d.lng + d.dLng,
    });
  });

  var el = document.getElementById("hero-globe");
  if (!el || typeof Globe === "undefined") return;

  function dims() {
    var w = el.clientWidth || 560;
    return { w: w, h: Math.max(380, Math.min(620, Math.round(w * 0.92))) };
  }

  var d0 = dims();
  var globe = Globe()(el)
    .width(d0.w)
    .height(d0.h)
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-night.jpg")
    .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    .backgroundColor("rgba(0,0,0,0)")
    .atmosphereColor("#3B5C9E")
    .atmosphereAltitude(0.18)

    // swiping animated arcs
    .arcsData(arcs)
    .arcColor("color")
    .arcStroke(0.55)
    .arcAltitudeAutoScale(0.45)
    .arcDashLength(0.45)
    .arcDashGap(0.7)
    .arcDashInitialGap(function (d) { return d.order * 0.25; })
    .arcDashAnimateTime(2600)

    // glowing city dots
    .pointsData(points)
    .pointColor("color")
    .pointAltitude(0.012)
    .pointRadius("size")

    // city labels (per-city offsets so they don't collide)
    .labelsData(points)
    .labelLat("labelLat")
    .labelLng("labelLng")
    .labelText("name")
    .labelColor(function () { return "rgba(220, 230, 245, 0.95)"; })
    .labelSize(function (d) { return d.name === "ISTANBUL" ? 1.4 : 0.95; })
    .labelDotRadius(0)
    .labelAltitude(0.018)
    .labelResolution(2)

    // pulsing rings at the hub
    .ringsData([{ lat: HUB.lat, lng: HUB.lng }])
    .ringColor(function () { return function (t) { return "rgba(229, 50, 110, " + (1 - t) + ")"; }; })
    .ringMaxRadius(5)
    .ringPropagationSpeed(2.2)
    .ringRepeatPeriod(900);

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  globe.controls().autoRotate = !reduced;
  globe.controls().autoRotateSpeed = 0.55;
  globe.controls().enableZoom = false; // keep page scroll usable over the hero
  globe.pointOfView({ lat: 38, lng: 42, altitude: 1.9 }, 0);

  var ro = new ResizeObserver(function () {
    var d = dims();
    globe.width(d.w).height(d.h);
  });
  ro.observe(el);
})();
