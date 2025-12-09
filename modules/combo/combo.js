function initComboModule() {
    const list = document.getElementById('combo-list');
    
    DB.combos.forEach(combo => {
        AppState.cartCombos[combo.id] = 0; // Khởi tạo số lượng 0
        
        const item = document.createElement('div');
        item.className = 'combo-item';
        item.innerHTML = `
            <div>
                <strong>${combo.name}</strong><br>
                <small style="color:#0056b3">${combo.price.toLocaleString()} đ</small>
            </div>
            <div class="combo-controls">
                <button onclick="changeCombo(${combo.id}, -1)">-</button>
                <span id="qty-${combo.id}" style="width:20px; text-align:center">0</span>
                <button onclick="changeCombo(${combo.id}, 1)">+</button>
            </div>
        `;
        list.appendChild(item);
    });
}

function changeCombo(id, delta) {
    if (AppState.cartCombos[id] + delta >= 0) {
        AppState.cartCombos[id] += delta;
        document.getElementById(`qty-${id}`).innerText = AppState.cartCombos[id];
        
        // Báo cho module Thanh toán tính lại tiền
        notifyStateChange();
    }
}