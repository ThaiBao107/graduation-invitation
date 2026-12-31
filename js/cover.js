/* Trang bìa: đổ dữ liệu, bấm "Mở cuộn bằng" thì tháo lụa rồi sang thiep.html (tự cuộn) */
(function () {
  const E = window.INVITE, $ = id => document.getElementById(id);
  document.querySelectorAll("[data-bind]").forEach(n => {
    const v = n.dataset.bind.split(".").reduce((a, k) => (a == null ? a : a[k]), E);
    if (v != null) n.textContent = v;
  });

  const [y, m, d] = E.event.iso.slice(0, 10).split("-").map(Number);
  const wd = ["Chủ Nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"][new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  $("whenText").textContent = `${wd}, ngày ${d} tháng ${m} năm ${y} · ${E.event.iso.slice(11, 16)}`;

  const to = new URLSearchParams(location.search).get("to");   // ?to=Chị Lan
  $("guestName").textContent = (to || E.guest.name).slice(0, 60);
  $("guestNote").textContent = E.guest.note;

  const img = $("mainPhoto"); img.src = E.photo;
  img.onerror = () => img.parentElement.classList.add("is-empty");

  function open() {
    if (document.body.classList.contains("opening")) return;
    document.body.classList.add("opening");
    if (window.TNMusic) TNMusic.start();   // bấm là cử chỉ của người dùng nên trình duyệt cho phát nhạc
    const q = new URLSearchParams(location.search); q.set("auto", "1");
    const wait = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1400;
    setTimeout(() => (window.__goNext ? window.__goNext() : (location.href = "thiep.html?" + q)), wait);
  }
  $("open").onclick = open; $("roll").onclick = open;
})();
