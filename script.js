// Mảng chứa các icon (hạt cà phê, hoa)
const items = ['🫘', '☕', '🌸', '🌺', '🍃'];

function createFallingItem() {
    const fallingEl = document.createElement('div');
    
    // Random icon từ mảng
    const randomItem = items[Math.floor(Math.random() * items.length)];
    fallingEl.innerText = randomItem;
    fallingEl.classList.add('falling-item');

    // Kích thước ngẫu nhiên (từ 15px đến 30px)
    const size = Math.random() * 15 + 15;
    fallingEl.style.fontSize = `${size}px`;

    // Vị trí ngang ngẫu nhiên
    fallingEl.style.left = `${Math.random() * 100}vw`;

    // Thời gian rơi ngẫu nhiên (từ 5s đến 12s để tạo độ tự nhiên, rơi nhẹ nhàng)
    const duration = Math.random() * 7 + 5;
    fallingEl.style.animation = `fallAndSway ${duration}s linear forwards`;

    // Thêm vào body
    document.body.appendChild(fallingEl);

    // Xóa element sau khi kết thúc animation để tối ưu bộ nhớ
    setTimeout(() => {
        fallingEl.remove();
    }, duration * 1000);
}

// Tạo vật thể rơi mỗi 600ms
setInterval(createFallingItem, 600);