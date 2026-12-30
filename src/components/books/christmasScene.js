// Christmas snow fight. start(box) draws inside box and returns a cleanup function.
export function startChristmas(box) {
  const CONFIG = {
    area: [0.36, 0.82],       // where characters walk (share of banner width)
    flakes: 60,
    size: 1,
    names: { kid: "", boss: "", calm: "" }
  };
  const cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = `position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1`;
  box.appendChild(cv);
  const g = cv.getContext("2d");
  let W, H, S, top, bottom, minX, maxX;
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = box.clientWidth; H = box.clientHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    S = CONFIG.size * H / 240;
    top = H - 22; bottom = H - 8;
    const narrow = W < 700;
    minX = narrow ? 30 : W * CONFIG.area[0]; maxX = narrow ? W - 30 : W * CONFIG.area[1];
  }
  const observer = new ResizeObserver(resize); observer.observe(box); resize();

  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const flakes = Array.from({ length: CONFIG.flakes }, () => ({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(1, 3.5), s: rnd(20, 60), p: rnd(0, 7) }));
  let balls = [], puffs = [];

  const make = (role, x, o) => Object.assign({ role, x: minX + (maxX - minX) * x, y: rnd(top, bottom), tx: minX + (maxX - minX) * x, ty: bottom, state: "walk", t: 2, dir: 1, say: "", sayT: 0, step: 0, moving: false }, o);
  const kid  = make("kid",  0.2, { h: 0.78, speed: 110 });
  const boss = make("boss", 0.55, { h: 1.0, speed: 60 });
  const calm = make("calm", 0.82, { h: 1.05, speed: 45 });
  const all = [kid, boss, calm];

  const say = (c, text, t = 2) => { c.say = text; c.sayT = t; };
  const set = (c, state, t) => { c.state = state; c.t = t; };
  const newTarget = c => { c.tx = rnd(minX, maxX); c.ty = rnd(top, bottom); };
  const throwBall = (from, to) => {
    const sx = from.x, sy = from.y - 60 * S * from.h;
    balls.push({ sx, sy, x: sx, y: sy, to, t: 0, d: 0.8 });
  };

  function decide(c) {
    if (c.state !== "walk") { set(c, "walk", rnd(2, 4)); newTarget(c); return; }
    const r = Math.random();
    if (c.role === "kid") {
      if (r < 0.4) { const v = Math.random() < 0.75 ? boss : calm; c.dir = v.x > c.x ? 1 : -1; set(c, "throw", 0.7); throwBall(c, v); say(c, pick(["Catch! 😝", "Hehehe!", "Surprise!"])); }
      else if (r < 0.55) { set(c, "angel", 3); say(c, "Snow angel! ✨"); }
      else if (r < 0.7) { set(c, "jump", 2); say(c, pick(["Yayyy!", "I want cake!", "Look at meee!"])); }
      else if (r < 0.8) { set(c, "slip", 2.2); say(c, "Waaah!"); }
      else { set(c, "walk", rnd(2, 4)); newTarget(c); }
    } else if (c.role === "boss") {
      if (r < 0.25) { set(c, "scold", 2.2); c.dir = kid.x > c.x ? 1 : -1; say(c, pick(["Behave yourself!", "This is not in the plan!", "Who approved this snow?"])); }
      else if (r < 0.35) { set(c, "throw", 0.7); c.dir = kid.x > c.x ? 1 : -1; throwBall(c, kid); say(c, "Official warning! ❄️"); }
      else { set(c, "walk", rnd(2, 4)); newTarget(c); }
    } else {
      if (r < 0.25) { set(c, "build", 4); say(c, pick(["Building a snowman ⛄", "Some peace, finally"])); }
      else if (r < 0.4) { set(c, "cocoa", 3); say(c, "Cocoa break ☕"); }
      else if (r < 0.5) { set(c, "facepalm", 2); say(c, pick(["Not again...", "I don't know them."])); }
      else { set(c, "walk", rnd(2, 4)); newTarget(c); }
    }
  }

  function hit(c) {
    for (let i = 0; i < 14; i++) puffs.push({ x: c.x, y: c.y - 55 * S, vx: rnd(-90, 90), vy: rnd(-120, 30), life: 0.7 });
    if (c === boss) { set(boss, "frozen", 2.8); say(boss, "Oh, it is ON! 😤", 2.8); set(kid, "flee", 3.5); say(kid, "Run!! 🏃‍♀️"); newTarget(kid); }
    else if (c === calm) { set(calm, "facepalm", 2); say(calm, "Why me? 🙄"); }
    else { set(kid, "slip", 2.2); say(kid, "No fair! 😭"); }
  }

  function update(c, dt) {
    c.t -= dt; c.sayT -= dt; c.moving = false;
    if (c.state === "frozen" && c.t <= 0) { set(c, "chase", 3.5); say(c, "Come back here!"); }
    else if (c.t <= 0) decide(c);
    let speed = 0;
    if (c.state === "walk") speed = c.speed;
    if (c.state === "flee") { speed = 210; if (Math.hypot(c.tx - c.x, c.ty - c.y) < 10) newTarget(c); }
    if (c.state === "chase") { speed = 165; c.tx = kid.x - 40 * S * kid.dir; c.ty = kid.y; }
    const dx = c.tx - c.x, dy = c.ty - c.y, d = Math.hypot(dx, dy);
    if (speed && d > 4) {
      const m = Math.min(d, speed * S * dt);
      c.x += dx / d * m; c.y += dy / d * m; c.step += dt * speed / 9; c.moving = true;
      if (Math.abs(dx) > 2) c.dir = dx > 0 ? 1 : -1;
    }
    c.x = Math.max(minX, Math.min(maxX, c.x)); c.y = Math.max(top, Math.min(bottom, c.y));
  }

  const circle = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const line = (pts, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); };
  const shape = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fill(); };
  const snowman = (x, y, k) => {
    if (k <= 0) return;
    circle(x, y - 16 * k, 18 * k, "#fff"); circle(x, y - 42 * k, 13 * k, "#fff"); circle(x, y - 62 * k, 9 * k, "#fff");
    circle(x - 3 * k, y - 64 * k, 1.5 * k, "#222"); circle(x + 3 * k, y - 64 * k, 1.5 * k, "#222");
    shape([[x, y - 62 * k], [x + 13 * k, y - 60 * k], [x, y - 58 * k]], "#f28c28");
  };

  function draw(c, time) {
    const skin = c.role === "boss" ? "#b9784f" : "#c98a5e", hair = "#1d1210";
    g.save(); g.translate(c.x, c.y);
    g.fillStyle = "rgba(40,70,120,.18)"; g.beginPath(); g.ellipse(0, 0, 24 * S, 6 * S, 0, 0, 7); g.fill();
    g.scale(S * c.h, S * c.h);
    if (c.state === "jump") g.translate(0, -Math.abs(Math.sin(time * 7)) * 28);
    if (c.state === "slip") { g.translate(0, -14); g.rotate(-c.dir * 1.45); }
    if (c.state === "angel") {
      const a = Math.sin(time * 8) * 12;
      g.fillStyle = "rgba(150,190,240,.45)";
      [-1, 1].forEach(s => { g.beginPath(); g.ellipse(s * 28, -52 + a, 24, 13, s * a / 30, 0, 7); g.fill(); });
    }
    g.save(); g.scale(c.dir, 1);
    const sw = c.moving ? Math.sin(c.step) * 9 : 0;

    // legs and clothes
    if (c.role === "kid") {
      line([[-5, -36], [-6 + sw, -2]], skin, 6); line([[5, -36], [6 - sw, -2]], skin, 6);
      shape([[-11, -68], [11, -68], [14, -30], [-14, -30]], "#4a2350");
    } else if (c.role === "boss") {
      line([[-6, -40], [-8 + sw, -4]], "#f7f7f4", 12); line([[6, -40], [8 - sw, -4]], "#f7f7f4", 12);
      shape([[-13, -46], [13, -46], [11, -34], [-11, -34]], "#f7f7f4");
      shape([[-12, -70], [12, -70], [13, -44], [-13, -44]], "#f4e3d3");
      [[-6, -62], [5, -55], [-3, -49], [7, -65]].forEach(p => circle(p[0], p[1], 2.5, "#d9604a"));
      line([[-13, -44], [13, -44]], "#ddd", 3);
    } else {
      line([[-5, -8], [-6 + sw, -2]], skin, 5); line([[5, -8], [6 - sw, -2]], skin, 5);
      shape([[-11, -46], [11, -46], [18 + sw / 2, -4], [-18 + sw / 2, -4]], "#e9e4d2");
      shape([[-12, -70], [12, -70], [11, -45], [-11, -45]], "#e0142f");
      line([[-11, -46], [11, -46]], "#a68a52", 3);
    }

    // arms
    let L = [[-11, -65], [-18, -52 - sw / 2], [-19, -40 - sw / 2]], R = [[11, -65], [18, -52 + sw / 2], [19, -40 + sw / 2]];
    const wave = Math.sin(time * 14) * 5;
    if (c.state === "throw") R = [[11, -65], [24, -76], [30, -86]];
    if (c.state === "jump" || c.state === "flee" || c.state === "slip") { L = [[-11, -65], [-22, -76], [-26, -92 + wave]]; R = [[11, -65], [22, -76], [26, -92 - wave]]; }
    if (c.state === "angel") { L = [[-11, -65], [-28, -62 + wave * 3]]; R = [[11, -65], [28, -62 + wave * 3]]; }
    if (c.state === "scold") { L = [[-11, -65], [-22, -54], [-11, -46]]; R = [[11, -65], [23, -68], [27, -82 + wave]]; }
    if (c.state === "facepalm") R = [[11, -65], [21, -66], [5, -83]];
    if (c.state === "cocoa") R = [[11, -65], [19, -58], [10, -68]];
    if (c.state === "build") R = [[11, -65], [24, -52], [33, -42 + wave]];
    const sleeve = c.role === "kid" ? "#4a2350" : c.role === "boss" ? "#f4e3d3" : skin;
    [L, R].forEach(a => { line(a, skin, 5); line(a.slice(0, 2), sleeve, c.role === "calm" ? 5 : 7); circle(...a[a.length - 1], 3.5, skin); });
    if (c.state === "cocoa") { g.fillStyle = "#c62828"; g.fillRect(8, -75, 9, 10); line([[12, -79], [14 + wave / 3, -86]], "#bbb", 1.5); }

    // hair, head, face
    if (c.role === "calm") shape([[-15, -92], [15, -92], [17, -52], [-17, -52]], hair);
    if (c.role === "kid") [[-14, -88], [-18, -79], [-15, -70], [-19, -63]].forEach(p => circle(p[0], p[1], 7, hair));
    if (c.role === "boss") circle(-13, -91, 7, hair);
    circle(0, -85, 17, hair); circle(1, -83, 14, skin);
    const happy = c.role === "kid" || c.state === "cocoa";
    if (c.state === "scold" || c.state === "chase" || c.state === "frozen") {
      line([[-8, -90], [-2, -87]], hair, 2); line([[11, -90], [5, -87]], hair, 2);
    }
    if (c.state === "facepalm" || c.state === "cocoa") { line([[-7, -84], [-2, -84]], hair, 2); line([[5, -84], [10, -84]], hair, 2); }
    else { circle(-4, -84, 2, hair); circle(8, -84, 2, hair); }
    circle(-8, -78, 3, "rgba(230,80,90,.35)"); circle(11, -78, 3, "rgba(230,80,90,.35)");
    g.strokeStyle = "#6b1f1f"; g.lineWidth = 1.8; g.beginPath();
    if (happy) g.arc(2, -78, 5, 0.1, Math.PI - 0.1);
    else if (c.state === "walk") g.arc(2, -79, 4, 0.3, Math.PI - 0.3);
    else g.arc(2, -73, 4, Math.PI + 0.4, -0.4);
    g.stroke();
    // Santa hat
    shape([[-14, -94], [14, -94], [-4, -113], [-21, -103]], "#d32f2f");
    line([[-14, -94], [14, -94]], "#fff", 6); circle(-21, -103, 5, "#fff");

    if (c.state === "frozen") {            // turned into a snow lump
      circle(0, -28, 30, "#fff"); circle(-12, -52, 17, "#fff"); circle(13, -50, 16, "#fff"); circle(0, -105, 9, "#fff");
    }
    g.restore(); g.restore();

    if (c.state === "build") snowman(c.x + c.dir * 46 * S, c.y, S * Math.min(1, (4 - c.t) / 3));

    const head = c.y - 125 * S * c.h;
    g.textAlign = "center"; g.textBaseline = "middle";
    if (CONFIG.names[c.role]) { g.font = "bold 12px system-ui"; g.fillStyle = "#1b2a49"; g.fillText(CONFIG.names[c.role], c.x, c.y + 10); }
    if (c.sayT > 0) {
      g.font = "bold 13px system-ui";
      const w = g.measureText(c.say).width + 18, x = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, c.x));
      g.fillStyle = "#fff"; g.strokeStyle = "#c62828"; g.lineWidth = 1.5;
      g.beginPath(); g.rect(x - w / 2, head - 24, w, 24); g.fill(); g.stroke();
      g.fillStyle = "#222"; g.fillText(c.say, x, head - 12);
    }
  }

  function scene() {
    g.clearRect(0, 0, W, H);
    g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, H - 14 + Math.sin(x / 70) * 4);
    g.lineTo(W, H); g.fill();
  }

  function snow(time, dt) {
    flakes.forEach(f => {
      f.y += f.s * dt / H; if (f.y > 1) { f.y = 0; f.x = Math.random(); }
      g.shadowColor = "rgba(60,90,150,.6)"; g.shadowBlur = 3;
      circle(f.x * W + Math.sin(time + f.p) * 14, f.y * H, f.r, "rgba(255,255,255,.95)");
      g.shadowBlur = 0;
    });
  }

  let last = 0, raf = 0;
  function frame(now) {
    const time = now / 1000, dt = Math.min(0.05, time - last || 0.016); last = time;
    all.forEach(c => update(c, dt));
    scene();
    [...all].sort((a, b) => a.y - b.y).forEach(c => draw(c, time));
    balls = balls.filter(b => {
      b.t += dt; const p = Math.min(1, b.t / b.d), ex = b.to.x, ey = b.to.y - 55 * S;
      b.x = b.sx + (ex - b.sx) * p; b.y = b.sy + (ey - b.sy) * p - Math.sin(p * Math.PI) * 90;
      circle(b.x, b.y, 7 * S, "#fff");
      if (p < 1) return true;
      hit(b.to); return false;
    });
    puffs = puffs.filter(p => { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 220 * dt; circle(p.x, p.y, 3, "#fff"); return p.life > 0; });
    snow(time, dt);
    if (!still) raf = requestAnimationFrame(frame);
  }
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  raf = requestAnimationFrame(frame);
  return () => { cancelAnimationFrame(raf); observer.disconnect(); cv.remove(); };
}
