function initTaikhoanModule() {
    // Giả lập lấy thông tin user từ DB
    const user = { name: "Nguyễn Văn A", points: 2400 };
    
    // Render dữ liệu vào HTML
    document.getElementById('user-name').value = user.name;
    document.getElementById('user-points').value = `💎 Điểm tích lũy: ${user.points}`;
}