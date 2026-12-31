/* Đổ nội dung từ config.js ra trang */
(function () {
  const E = window.INVITE, $ = id => document.getElementById(id);
  const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
  const el = (tag, text, cls) => { const n = document.createElement(tag); if (text != null) n.textContent = text; if (cls) n.className = cls; return n; };

  // Ngày giờ lấy thẳng từ chuỗi ISO để không lệch múi giờ
  const [y, m, d] = E.event.iso.slice(0, 10).split("-").map(Number);
  const hhmm = E.event.iso.slice(11, 16);
  const wd = ["Chủ Nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"][new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  E.ceremonyUpper = E.ceremony;
  document.querySelectorAll("[data-bind]").forEach(n => { const v = get(E, n.dataset.bind); if (v != null) n.textContent = v; });

  $("whenText").textContent = `${hhmm}, ${wd}, ngày ${d} tháng ${m} năm ${y}`;
  $("evDay").textContent = d; $("evMonth").textContent = `Tháng ${m} · ${y}`; $("evWeek").textContent = wd; $("evTime").textContent = hhmm;
  $("thanksMeta").textContent = `${String(d).padStart(2,"0")}.${String(m).padStart(2,"0")}.${y} · ${hhmm} · ${E.event.venue}`;
  $("progSub").textContent = `${E.program.length} mục · ${E.program[0][1]} – ${E.program.at(-1)[1]}`;
  $("rsvpNote").textContent = `Xin bạn phúc đáp trước ngày ${E.rsvp.deadline} để mình xếp chỗ ngồi.`;

  // Khách mời riêng: ?to=Chị Lan
  const to = new URLSearchParams(location.search).get("to");
  $("guestName").textContent = (to || E.guest.name).slice(0, 60); $("guestNote").textContent = E.guest.note;

  // Ảnh: thiếu file thì hiện khung nền thay vì icon ảnh lỗi
  const miss = i => { i.onerror = () => i.parentElement.classList.add("is-empty"); if (i.complete && !i.naturalWidth && i.src) i.onerror(); };
  const main = $("mainPhoto"); main.src = E.photo; miss(main);

  E.info.forEach(([k, v]) => { const r = el("div", null, "kv"); r.append(el("dt", k), el("i"), el("dd", v)); $("info").append(r); });

  // Lời ngỏ: mặc định lấy từ config, có ?id= thì lấy lời riêng từ Google Sheet
  const veLoiNgo = ds => {
    const from = el("p", null, "from"); from.append(el("em", "Trân trọng,"), el("b", E.fullName));
    $("letter").replaceChildren(...ds.map(t => el("p", t)), from);
  };
  veLoiNgo(E.letter);

  const id = new URLSearchParams(location.search).get("id");
  if (id && E.rsvp.endpoint)
    fetch(E.rsvp.endpoint + "?id=" + encodeURIComponent(id))
      .then(r => r.json())
      .then(r => { if (r.letter.trim()) veLoiNgo(r.letter.split(/\n+/)); })
      .catch(() => {});

  const q = $("quote"); E.quote.lines.forEach(t => q.append(el("p", t))); q.append(el("p", `${E.name} · ${y}`, "cap"));
  E.thanks.forEach(t => $("thanks").append(el("p", t)));

  const shown = E.gallery.length > 4 ? 4 : E.gallery.length;
  E.gallery.slice(0, shown).forEach((src, i) => {
    const b = el("button"); b.type = "button"; b.dataset.i = i; b.setAttribute("aria-label", `Xem ảnh ${i + 1}`);
    const im = el("img"); im.src = src; im.alt = ""; im.loading = "lazy"; miss(im); b.append(im);
    if (i === 3 && E.gallery.length > 4) { b.classList.add("more"); b.append(el("b", "+" + (E.gallery.length - 3))); }
    $("gallery").append(b);
  });

  E.program.forEach(([t, h]) => { const li = el("li"); li.append(el("span", t), el("i"), el("time", h)); $("program").append(li); });
  E.faq.forEach(([a, b], i) => { const dt = el("details"); if (i === 0) dt.open = true; dt.name = "faq"; const s = el("summary", a); dt.append(s, el("p", b)); $("faq").append(dt); });

  const addr = encodeURIComponent(E.event.venue + ", " + E.event.address);
  $("mapFrame").dataset.src = `https://www.google.com/maps?q=${addr}&output=embed`;
  $("dirBtn").href = `https://www.google.com/maps/dir/?api=1&destination=${addr}`;

  // Giữ xe
  // Lấy vị trí chính xác của bãi xe: 
  // mở Google Maps, nhấp chuột phải đúng cổng bãi xe, bấm vào dãy số tọa độ để sao chép, 
  // rồi dán vào map, ví dụ "10.12345,106.12345" (số minh họa). 
  // Hiện mình đang để địa chỉ trường, nên bản đồ chưa chỉ đúng bãi xe.
  // const park = encodeURIComponent(E.parking.map);
  // $("parkFrame").src = `https://www.google.com/maps?q=${park}&output=embed`;
  // $("parkBtn").href = `https://www.google.com/maps/dir/?api=1&destination=${park}`;

    E.parking.forEach(p => {
    const card = el("div", null, "card map"), q = encodeURIComponent(p.map);
    const map = el("iframe"); map.title = "Bản đồ " + p.name; map.dataset.src = `https://www.google.com/maps?q=${q}&output=embed`;
    const go = el("a", "Chỉ đường", "btn btn--line"); go.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`; go.target = "_blank"; go.rel = "noopener";
    card.append(el("h3", p.name, "card__t"), el("p", p.note, "sub"), map, go);
    $("parking").append(card);
  });

  // mở mục giữ xe mới tải bản đồ
  const park = document.querySelector(".park");
  park.addEventListener("toggle", () => {
    if (park.open) park.querySelectorAll("iframe:not([src])").forEach(f => f.src = f.dataset.src);
  });
  })();
