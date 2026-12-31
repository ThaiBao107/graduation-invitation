/* Tính năng: hiện dần, đếm ngược, lịch, tự cuộn, nút nhạc, phúc đáp, lưu bút, xem ảnh */
(function () {
  const E = window.INVITE, $ = id => document.getElementById(id);
  const [y, m, d] = E.event.iso.slice(0, 10).split("-").map(Number);

  // Hiện dần
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(n => io.observe(n));

  // Đếm ngược
  const count = $("count"), target = Date.parse(E.event.iso);
  ["Ngày","Giờ","Phút","Giây"].forEach(l => { const c = document.createElement("div"); c.innerHTML = `<b>0</b><span>${l}</span>`; count.append(c); });
  (function tick() {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    [86400, 3600, 60, 1].forEach((u, i) => { count.children[i].firstChild.textContent = Math.floor(s / u); s %= u; });
    setTimeout(tick, 1000);
  })();

  // Lịch tháng (tuần bắt đầu từ T2)
  const cal = $("cal"), lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7, days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  cal.innerHTML = `<div class="cal__h"><span>Tháng ${m}</span><span>Năm ${y}</span></div><div class="cal__g">` +
    ["T2","T3","T4","T5","T6","T7","CN"].map(x => `<span class="dow">${x}</span>`).join("") + "<span></span>".repeat(lead) +
    Array.from({ length: days }, (_, i) => `<span>${i + 1 === d ? `<span class="on">${d}</span>` : i + 1}</span>`).join("") + "</div>";

  // Tự cuộn xuống khi đến từ trang bìa; chạm / lăn chuột / bấm phím là dừng
  const SPEED = 45; let on = false, pos = 0, last = 0;
  function step(t) {
    if (!on) return;
    pos += SPEED * (t - last) / 1000; last = t;
    scrollTo(0, pos);
    if (pos >= document.documentElement.scrollHeight - innerHeight - 2) on = false;
    else requestAnimationFrame(step);
  }
  ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, () => { on = false; }, { passive: true }));
  if (window.__AUTO || new URLSearchParams(location.search).has("auto"))
    setTimeout(() => { if (scrollY < 80) { on = true; pos = scrollY; last = performance.now(); requestAnimationFrame(step); } }, 1600);

  // Nút nhạc (góc phải): chấm đỏ = đang phát
  const fab = $("music");
  if (window.TNMusic) {
    const sync = p => fab.setAttribute("aria-pressed", p);
    sync(TNMusic.playing); TNMusic.onchange(sync); fab.onclick = () => TNMusic.toggle();
  } else fab.hidden = true;
  
  const mf = $("mapFrame"); let mw = 0, rt;
const loadMap = () => { mw = mf.clientWidth; mf.src = mf.dataset.src; };
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { loadMap(); o.disconnect(); } }, { rootMargin: "300px" }).observe(mf);
addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (mw && Math.abs(mf.clientWidth - mw) > 40) loadMap(); }, 500); });
  // Phúc đáp
  // const rsvp = $("rsvp"), choices = rsvp.querySelectorAll(".choices button");
  // choices.forEach(b => b.onclick = () => choices.forEach(o => o.setAttribute("aria-pressed", o === b)));
  // rsvp.onsubmit = async e => {
  //   e.preventDefault();
  //   const row = { type: "rsvp", name: rsvp.name.value.trim(), answer: rsvp.querySelector("[aria-pressed=true]").textContent, at: new Date().toISOString() };
  //   try {
  //     if (E.rsvp.endpoint) await fetch(E.rsvp.endpoint, { method: "POST", mode: "no-cors", body: JSON.stringify(row) });
  //     else localStorage.setItem("tn-rsvp", JSON.stringify(row));
  //   } catch (_) {}
  //   const ok = rsvp.querySelector(".ok"); ok.hidden = false; ok.textContent = `Cảm ơn ${row.name}, mình đã nhận được phúc đáp của bạn.`;
  // };
//Phúc đáp gửi email
    const rsvp = $("rsvp"), choices = rsvp.querySelectorAll(".choices button");
  choices.forEach(b => b.onclick = () => choices.forEach(o => o.setAttribute("aria-pressed", o === b)));
  rsvp.onsubmit = async e => {
  e.preventDefault();
  const btn = rsvp.querySelector("[type=submit]"), ok = rsvp.querySelector(".ok");
  const row = { name: rsvp.name.value.trim(), email: rsvp.email.value.trim(), answer: rsvp.querySelector("[aria-pressed=true]").textContent };
  const say = t => { ok.textContent = t; ok.hidden = false; };
  if (!E.rsvp.endpoint) return say("Chưa gửi được: thiệp chưa được nối với nơi nhận phúc đáp.");
  btn.disabled = true; say("Đang gửi…");
  try {
    const res = await fetch(E.rsvp.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(row) });
    const r = await res.json();
    if (r.error === "duplicate") { btn.disabled = false; return say("Email này đã phúc đáp rồi, mỗi email chỉ gửi được một lần."); }
    if (!r.ok) throw new Error(r.error);
    say(r.mailed ? `Cảm ơn ${row.name}. Thư xác nhận đã gửi tới ${row.email} (nhớ xem cả mục Spam).`
                 : `Cảm ơn ${row.name}, phúc đáp của bạn đã được ghi nhận.`);
  } catch (_) {
    say("Chưa xác nhận được việc gửi. Bạn thử lại sau ít phút nhé.");
  }
  btn.disabled = false;
};

  // Lưu bút (lưu trên trình duyệt; muốn dùng chung cho mọi khách cần backend)
  // const book = $("book"), list = $("entries"), KEY = "tn-guestbook";
  // const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) { return []; } };
  // const draw = () => { list.replaceChildren(...load().map(r => { const li = document.createElement("li"), b = document.createElement("b"), p = document.createElement("p"); b.textContent = r.name; p.textContent = r.msg; li.append(b, p); return li; })); };
  // book.onsubmit = e => {
  //   e.preventDefault();
  //   try { localStorage.setItem(KEY, JSON.stringify([{ name: book.name.value.trim(), msg: book.msg.value.trim() }, ...load()].slice(0, 50))); } catch (_) {}
  //   book.reset(); draw();
  // };
  // draw();

  // Xem ảnh lớn
  const lb = $("lb"), img = lb.querySelector("img"); let cur = 0;
  const show = i => { cur = (i + E.gallery.length) % E.gallery.length; img.src = E.gallery[cur]; };
  $("gallery").onclick = e => { const b = e.target.closest("button"); if (!b) return; show(+b.dataset.i); lb.showModal(); };
  lb.querySelector(".lb__x").onclick = () => lb.close();
  lb.querySelector(".lb__n--p").onclick = () => show(cur - 1);
  lb.querySelector(".lb__n:not(.lb__n--p)").onclick = () => show(cur + 1);
  lb.onclick = e => { if (e.target === lb) lb.close(); };
})();
