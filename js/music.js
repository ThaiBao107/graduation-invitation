/* Nhạc nền dùng chung cho 2 trang. Bấm "Mở cuộn bằng" ở trang bìa sẽ bật nhạc,
   sang trang thiệp nhạc chạy tiếp (nút tròn góc phải để tắt/bật). */
(function () {
  const src = window.INVITE && window.INVITE.music;
  if (!src) return;
  const KEY = "tn-music";
  const read = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (_) { return {}; } };
  const save = v => { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (_) {} };

  // Dùng lại cùng một đối tượng Audio nếu trang được thay nội dung tại chỗ (bản standalone)
  const a = window.__music || (window.__music = Object.assign(new Audio(src), { loop: true, volume: .7, preload: "auto" }));
  const subs = [], emit = () => subs.forEach(f => f(!a.paused));
  a.addEventListener("play", emit); a.addEventListener("pause", emit);

  const start = () => { save({ on: true, t: a.currentTime }); return a.play().catch(() => {}); };
  const stop = () => { save({ on: false, t: a.currentTime }); a.pause(); };
  window.TNMusic = { start, stop, toggle: () => (a.paused ? start() : stop()), onchange: f => subs.push(f), get playing() { return !a.paused; } };

  addEventListener("pagehide", () => save({ on: !a.paused, t: a.currentTime }));

  // Sang trang mới khi nhạc đang bật: chạy tiếp từ chỗ cũ; nếu trình duyệt chặn thì chờ lần chạm đầu tiên
  const s = read();
  if (a.paused && s.on) {
    if (s.t) a.currentTime = s.t;
    a.play().catch(() => {
      const evs = ["pointerdown", "keydown", "touchstart"];
      const unlock = e => {
        if (e.target.closest && e.target.closest(".fab")) return;   // để nút nhạc tự xử lý
        evs.forEach(ev => removeEventListener(ev, unlock)); a.play().catch(() => {});
      };
      evs.forEach(ev => addEventListener(ev, unlock, { passive: true }));
    });
  }
})();
