// Demo contact widget. No contact details are invented or transmitted.
(() => {
  const contact = { phone: '', address: '', messenger: '', zalo: '' };
  const icon = {
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4l2 5-2 2c1.5 2.8 3.2 4.5 6 6l2-2 5 2v4c0 1-.8 2-2 2C9 22 2 15 2 5c0-1.2 1-2 2-2z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18M8 14h3M13 14h3M8 18h3"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 1-8 8 9 9 0 0 1-4-.9L3 20l1.8-4.7A8 8 0 1 1 20 11z"/><path d="M8 11h8M8 14h5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6 7-13a7 7 0 1 0-14 0c0 7 7 13 7 13z"/><circle cx="12" cy="9" r="2"/></svg>'
  };
  const widget = document.createElement('div');
  widget.className = 'contact-widget';
  widget.innerHTML = `<button type="button" class="contact-fab" aria-label="Mở hỗ trợ trực tuyến" aria-expanded="false">${icon.chat}</button>
    <div class="contact-panel" id="contact-panel" hidden>
      <div class="contact-panel-head"><div><strong>Hỗ trợ Nha khoa Thái Minh</strong><small>Kênh liên hệ đang cập nhật · Bản demo</small></div><button type="button" class="contact-panel-close" aria-label="Đóng hỗ trợ">×</button></div>
      <div class="contact-actions">
        <button type="button" class="contact-action" data-contact="booking"><span class="contact-action-icon">${icon.calendar}</span><span>Đặt lịch hẹn</span></button>
        <button type="button" class="contact-action" data-contact="address"><span class="contact-action-icon">${icon.pin}</span><span>Địa chỉ<small>Chờ cập nhật</small></span></button>
        <button type="button" class="contact-action" data-contact="messenger"><span class="contact-action-icon chat-brand">M</span><span>Chat Messenger<small>Chờ liên kết chính thức</small></span></button>
        <button type="button" class="contact-action" data-contact="zalo"><span class="contact-action-icon chat-brand">Zalo</span><span>Chat Zalo<small>Chờ liên kết chính thức</small></span></button>
      </div><p class="contact-status" role="status" aria-live="polite"></p>
    </div>
    <div class="mobile-contact-bar" role="group" aria-label="Liên hệ nhanh">
      <button type="button" data-contact="phone">${icon.phone}<span>Gọi ngay</span></button>
      <button type="button" class="mobile-chat" aria-expanded="false"><span class="mobile-chat-icon">${icon.chat}</span><span class="mobile-chat-label">Chat ngay</span></button>
      <button type="button" data-contact="booking">${icon.calendar}<span>Đặt hẹn</span></button>
    </div>`;
  document.body.append(widget);
  const panel = widget.querySelector('.contact-panel');
  const toggles = [widget.querySelector('.contact-fab'), widget.querySelector('.mobile-chat')];
  const status = widget.querySelector('.contact-status');
  function setOpen(open) {
    panel.hidden = !open;
    toggles.forEach(button => button.setAttribute('aria-expanded', String(open)));
    if (open) status.textContent = '';
  }
  toggles.forEach(button => button.addEventListener('click', () => setOpen(panel.hidden)));
  widget.querySelector('.contact-panel-close').addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setOpen(false); });
  document.addEventListener('click', event => { if (!widget.contains(event.target)) setOpen(false); });
  function openBooking() {
    setOpen(false);
    if (document.getElementById('listing-booking-dialog')) {
      document.getElementById('listing-header-book').click();
      return;
    }
    const target = document.getElementById('booking');
    if (target) { target.scrollIntoView({behavior: 'smooth'}); history.replaceState(null, '', '#booking'); return; }
    location.href = 'index.html#booking';
  }
  widget.querySelectorAll('[data-contact]').forEach(button => button.addEventListener('click', () => {
    const kind = button.dataset.contact;
    if (kind === 'booking') { openBooking(); return; }
    if (kind === 'phone' && contact.phone) { location.href = `tel:${contact.phone}`; return; }
    if (kind === 'address' && contact.address) { window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`, '_blank', 'noopener'); return; }
    if (kind === 'messenger' && contact.messenger) { window.open(contact.messenger, '_blank', 'noopener'); return; }
    if (kind === 'zalo' && contact.zalo) { window.open(contact.zalo, '_blank', 'noopener'); return; }
    setOpen(true);
    status.textContent = kind === 'phone' ? 'Số hotline đang chờ cập nhật cho bản demo.' : kind === 'address' ? 'Địa chỉ phòng khám đang chờ cập nhật.' : `Liên kết ${kind === 'messenger' ? 'Messenger' : 'Zalo'} đang chờ cập nhật.`;
  }));
})();
