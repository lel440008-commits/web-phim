// Dữ liệu giả định (Database)
const DB = {
    MOVIE_PRICE: 90000,
    VIP_PRICE: 110000,
    bookedSeats: ['A2', 'A3', 'B5', 'C1', 'D8'],
    combos: [
        { id: 1, name: "🍿 Combo Solo", price: 79000 },
        { id: 2, name: "🥤 Combo Couple", price: 109000 },
        { id: 3, name: "🍟 Snack Khoai Tây", price: 35000 }
    ]
};

// Trạng thái ứng dụng (State) - Nơi lưu trữ dữ liệu đang thao tác
const AppState = {
    selectedSeats: [], // Các ghế đang chọn
    cartCombos: {},    // Số lượng combo đang chọn
};

// Hàm thông báo cập nhật tiền (Gọi module Payment cập nhật giao diện)
function notifyStateChange() {
    if (typeof updateThanhtoanUI === 'function') {
       updateThanhtoanUI();
    }
}