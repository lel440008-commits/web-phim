function initDatveModule() {
    const seatMap = document.getElementById('seat-map');
    const rows = 5; 
    const cols = 8; 
    const rowNames = ['A', 'B', 'C', 'D', 'E'];

    for (let r = 0; r < rows; r++) {
        for (let c = 1; c <= cols; c++) {
            const seatId = rowNames[r] + c;
            const seatDiv = document.createElement('div');
            seatDiv.className = 'seat';
            seatDiv.innerText = seatId;
            
            let price = DB.MOVIE_PRICE;
            if (r >= 3) { // Ghế VIP
                seatDiv.classList.add('vip');
                price = DB.VIP_PRICE;
            } else {
                seatDiv.classList.add('standard');
            }

            if (DB.bookedSeats.includes(seatId)) {
                seatDiv.classList.add('booked');
            } else {
                seatDiv.onclick = () => toggleSeat(seatDiv, seatId, price);
            }
            seatMap.appendChild(seatDiv);
        }
    }
}

function toggleSeat(element, seatId, price) {
    const index = AppState.selectedSeats.findIndex(s => s.id === seatId);
    
    if (index !== -1) {
        // Nếu đã chọn -> Bỏ chọn
        AppState.selectedSeats.splice(index, 1);
        element.classList.remove('selected');
    } else {
        // Chưa chọn -> Thêm vào
        AppState.selectedSeats.push({ id: seatId, price: price });
        element.classList.add('selected');
    }
    
    // Báo cho module Thanh toán tính lại tiền
    notifyStateChange();
}