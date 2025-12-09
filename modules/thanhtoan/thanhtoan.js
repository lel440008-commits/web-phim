// Hàm này được gọi mỗi khi State thay đổi (Chọn ghế hoặc chọn combo)
function updateThanhtoanUI() {
    // 1. Tính tiền vé
    let ticketTotal = AppState.selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
    
    // 2. Tính tiền Combo
    let comboTotal = 0;
    DB.combos.forEach(c => {
        comboTotal += c.price * (AppState.cartCombos[c.id] || 0);
    });

    const finalTotal = ticketTotal + comboTotal;

    // 3. Update HTML
    document.getElementById('display-seats').innerText = AppState.selectedSeats.map(s => s.id).join(', ') || '...';
    document.getElementById('price-ticket').innerText = ticketTotal.toLocaleString() + ' đ';
    document.getElementById('price-combo').innerText = comboTotal.toLocaleString() + ' đ';
    document.getElementById('total-amount').innerText = finalTotal.toLocaleString() + ' đ';
}

function processCheckout() {
    if (AppState.selectedSeats.length === 0) {
        alert("⚠️ Bạn chưa chọn ghế nào!");
        return;
    }
    const total = document.getElementById('total-amount').innerText;
    alert(`✅ THANH TOÁN THÀNH CÔNG!\nTổng tiền: ${total}\nVé đã được gửi vào tài khoản.`);
    location.reload();
}