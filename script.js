const fields = {
  guest: document.getElementById('guestName'),
  type: document.getElementById('ticketType'),
  seat: document.getElementById('seatNumber'),
  code: document.getElementById('ticketCode')
};
const prices = { Gold: 2500, Platinum: 1800, Silver: 1200 };
const money = value => `₹${value.toLocaleString('en-IN')}`;
function updateTicket() {
  const guest = fields.guest.value.trim() || 'GUEST NAME';
  const type = fields.type.value;
  const seat = fields.seat.value.trim() || 'TBA';
  const code = fields.code.value.trim().toUpperCase() || 'SB26-GUEST';
  document.getElementById('mainGuest').textContent = guest.toUpperCase();
  document.getElementById('stubGuest').textContent = guest.toUpperCase();
  document.getElementById('mainPass').textContent = `${type.toUpperCase()} PASS`;
  document.getElementById('stubPass').textContent = type.toUpperCase();
  document.getElementById('mainSeat').textContent = seat.toUpperCase();
  document.getElementById('stubCode').textContent = code;
  document.getElementById('priceValue').textContent = money(prices[type]);
  document.getElementById('stubPrice').textContent = money(prices[type]);
}
Object.values(fields).forEach(field => field.addEventListener('input', updateTicket));
fields.type.addEventListener('change', updateTicket);
document.getElementById('printBtn').addEventListener('click', () => window.print());
document.getElementById('resetBtn').addEventListener('click', () => {
  fields.guest.value = 'ALEX MORGAN';
  fields.type.value = 'Platinum';
  fields.seat.value = 'P-014';
  fields.code.value = 'SB26-8K4P21';
  updateTicket();
});
updateTicket();
