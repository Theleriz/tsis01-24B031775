/* Hero globe: a dotted Earth drawn on a <canvas> behind the intro, with one marker on Almaty (KBTU).
   Own work, no library. Land mask: coarse continent outlines drawn by hand for this site,
   rasterised to 2-degree cells and run-length encoded (rows from 89N to 89S, columns from 179W). */
(function () {
  'use strict';

  var canvas = document.getElementById('hero-globe');
  if (!canvas || !canvas.getContext) { return; }
  var ctx = canvas.getContext('2d');
  if (!ctx) { return; }

  var MASK = '180|180|180|180|42.36.102|36.44.100|30.24.2.24.100|30.23.8.19.55.10.35|30.21.11.18.50.24.26|35.18.9.18.42.43.15|8.48.7.16.18.10.13.55.5|7.52.4.14.19.84|6.53.5.10.4.5.12.85|7.53.5.7.21.86.1|8.52.8.2.23.83.4|10.5.4.42.33.80.6|9.2.11.39.26.1.7.64.4.9.8|8.1.15.38.25.2.5.63.8.5.10|25.37.25.3.3.65.8.3.11|26.36.25.72.21|27.33.29.71.20|28.31.29.71.21|28.29.32.16.4.4.4.40.23|28.28.29.6.5.8.6.3.4.39.5.1.18|28.27.30.6.6.17.3.38.5.1.19|28.26.31.5.7.2.1.14.3.37.5.2.19|29.24.32.4.12.1.2.50.4.3.19|30.22.35.8.13.46.2.3.21|31.20.35.11.10.46.2.2.23|33.16.36.21.1.45.28|33.11.5.1.35.21.1.7.2.35.29|34.7.8.1.34.23.1.7.3.33.29|34.7.42.24.1.8.1.33.30|35.6.41.26.1.10.5.24.32|37.5.39.27.1.10.6.9.1.11.34|39.4.2.2.34.28.1.7.9.7.3.9.35|41.7.33.28.1.6.11.4.6.8.5.1.29|43.5.33.29.1.3.13.3.7.7.6.2.28|45.4.33.30.15.3.8.6.6.2.28|47.3.3.6.23.33.13.1.9.2.1.2.8.1.28|48.13.22.32.13.1.10.1.11.2.27|50.12.22.30.25.1.11.2.27|50.14.21.28.27.1.6.2.31|51.15.29.18.33.3.31|51.16.28.17.32.5.31|50.19.26.16.34.4.31|50.21.24.15.30.1.4.3.9.3.20|49.23.24.13.49.4.18|50.22.24.14.33.2.14.4.17|51.21.24.14.50.4.16|51.20.26.13.70|52.19.26.13.4.1.39.7.19|53.17.26.14.3.2.37.10.18|54.16.26.13.3.3.36.11.18|54.15.27.13.3.2.36.13.17|54.14.29.11.4.2.34.16.16|54.13.30.10.5.2.33.18.15|54.12.31.10.5.1.34.19.14|54.12.31.9.41.19.14|54.11.33.7.42.19.14|54.10.34.6.43.19.14|53.10.36.4.44.6.3.9.15|53.9.95.8.15|53.8.98.5.12.2.2|53.7.116.2.2|53.5.118.1.3|53.4.123|53.4.123|53.4.123|53.4.123|54.2.124|180|180|180|180|180|180|180|180|180|0.180|0.180|0.180|0.180|0.180|0.180|0.180|0.180|0.180|0.180';
  var MARKER = { lat: 43.24, lon: 76.95 };   // Almaty
  var TILT = 24 * Math.PI / 180;             // view centred a little north
  var CENTRE_LON = 72;                       // Kazakhstan faces the viewer
  var SWAY = 28;                             // degrees each side
  var PERIOD = 26000;                        // ms for one slow sway

  var DOT = '#4f4a42';
  var ACCENT = '#0b5f5a';
  var LINE = '#dedad1';

  // Decode the land mask into a lookup of 90 rows x 180 columns.
  var land = [];
  var rows = MASK.split('|');
  for (var r = 0; r < rows.length; r++) {
    var runs = rows[r].split('.');
    var row = [];
    var value = 0;
    for (var k = 0; k < runs.length; k++) {
      for (var n = 0; n < +runs[k]; n++) { row.push(value); }
      value = 1 - value;
    }
    land.push(row);
  }

  function isLand(lat, lon) {
    var rr = Math.min(89, Math.max(0, Math.floor((90 - lat) / 2)));
    var cc = Math.min(179, Math.max(0, Math.floor((lon + 180) / 2)));
    return land[rr][cc] === 1;
  }

  // Evenly spread points on the sphere (Fibonacci lattice); keep the ones on land.
  var points = [];
  var total = 7000;
  var golden = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < total; i++) {
    var y = 1 - (i + 0.5) * 2 / total;
    var radius = Math.sqrt(1 - y * y);
    var theta = golden * i;
    var x = Math.cos(theta) * radius;
    var z = Math.sin(theta) * radius;
    var lat = Math.asin(y) * 180 / Math.PI;
    var lon = Math.atan2(x, z) * 180 / Math.PI;
    if (isLand(lat, lon)) { points.push([x, y, z]); }
  }

  function toVector(latDeg, lonDeg) {
    var la = latDeg * Math.PI / 180;
    var lo = lonDeg * Math.PI / 180;
    return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
  }
  var marker = toVector(MARKER.lat, MARKER.lon);

  var size = 0;
  var ratio = 1;

  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = Math.round(size * ratio);
    canvas.height = Math.round(size * ratio);
  }

  // Rotate a point so that longitude "lonDeg" faces the viewer, then tilt.
  function project(p, lonDeg, out) {
    var a = -lonDeg * Math.PI / 180;
    var x = p[0] * Math.cos(a) + p[2] * Math.sin(a);
    var z = -p[0] * Math.sin(a) + p[2] * Math.cos(a);
    var y = p[1] * Math.cos(TILT) - z * Math.sin(TILT);
    z = p[1] * Math.sin(TILT) + z * Math.cos(TILT);
    out[0] = x; out[1] = y; out[2] = z;
    return out;
  }

  var tmp = [0, 0, 0];

  function draw(lonDeg) {
    var w = canvas.width;
    var c = w / 2;
    var R = c * 0.94;
    ctx.clearRect(0, 0, w, w);

    // Sphere edge: a hairline only, so the globe reads as a background layer.
    ctx.beginPath();
    ctx.arc(c, c, R, 0, Math.PI * 2);
    ctx.lineWidth = ratio;
    ctx.strokeStyle = LINE;
    ctx.stroke();

    // Land dots on the near side, in five depth bands: fainter towards the edge.
    var dot = Math.max(1.5 * ratio, R / 72);
    var bands = [[], [], [], [], []];
    for (var j = 0; j < points.length; j++) {
      project(points[j], lonDeg, tmp);
      if (tmp[2] <= 0.04) { continue; }
      bands[Math.min(4, Math.floor(tmp[2] * 5))].push(c + tmp[0] * R, c - tmp[1] * R);
    }
    ctx.fillStyle = DOT;
    for (var b = 0; b < 5; b++) {
      var list = bands[b];
      ctx.globalAlpha = 0.3 + 0.16 * b;
      ctx.beginPath();
      for (var q = 0; q < list.length; q += 2) {
        ctx.moveTo(list[q] + dot / 2, list[q + 1]);
        ctx.arc(list[q], list[q + 1], dot / 2, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Marker: Almaty.
    project(marker, lonDeg, tmp);
    if (tmp[2] > 0) {
      var mx = c + tmp[0] * R;
      var my = c - tmp[1] * R;
      ctx.beginPath();
      ctx.arc(mx, my, dot * 4.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(11, 95, 90, 0.16)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(mx, my, dot * 1.8, 0, Math.PI * 2);
      ctx.fillStyle = ACCENT;
      ctx.fill();
      ctx.lineWidth = ratio * 1.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var running = false;
  var visible = true;
  var start = 0;

  function lonAt(time) {
    return CENTRE_LON + SWAY * Math.sin((time - start) / PERIOD * Math.PI * 2);
  }

  function frame(time) {
    if (!running) { return; }
    draw(lonAt(time));
    window.requestAnimationFrame(frame);
  }

  function play() {
    if (reduce || running || !visible || document.hidden || !window.requestAnimationFrame) { return; }
    running = true;
    window.requestAnimationFrame(frame);
  }

  function pause() { running = false; }

  resize();
  canvas.className += ' is-ready';
  document.documentElement.className += ' js-globe';   // reserves room for the globe in the intro
  resize();                       // size is known only once the canvas is displayed
  start = window.performance && window.performance.now ? window.performance.now() : 0;
  draw(CENTRE_LON);
  play();

  window.addEventListener('resize', function () {
    resize();
    draw(running ? lonAt(window.performance.now()) : CENTRE_LON);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { pause(); } else { play(); }
  });

  if ('IntersectionObserver' in window) {
    new window.IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) { play(); } else { pause(); }
    }).observe(canvas);
  }
}());
