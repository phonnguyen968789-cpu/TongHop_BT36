
// Khởi tạo thời gian 10 phút
let thoiGian = 10 * 60;

// Biến lưu interval
let interval = null;

// Lấy phần tử hiển thị đồng hồ
let timer = document.getElementById("timer");

// Hàm hiển thị thời gian
function hienThiThoiGian() {

    let phut = Math.floor(thoiGian / 60);

    let giay = thoiGian % 60;

    // Định dạng MM:SS
    timer.textContent =
        String(phut).padStart(2, "0") + ":" +
        String(giay).padStart(2, "0");

    // Nếu còn dưới 1 phút thì thêm hiệu ứng
    if (thoiGian < 60) {
        timer.classList.add("warning");
    } else {
        timer.classList.remove("warning");
    }
}

// Hàm bắt đầu đếm ngược
function batDau() {

    // Tránh tạo nhiều interval cùng lúc
    if (interval !== null || thoiGian <= 0) {
        return;
    }

    document.getElementById("status").textContent =
        "Đồng hồ đang chạy...";

    interval = setInterval(function() {

        thoiGian--;

        hienThiThoiGian();

        // Kiểm tra khi hết thời gian
        if (thoiGian <= 0) {

            clearInterval(interval);

            interval = null;

            document.getElementById("status").textContent =
                "Đã hết thời gian!";

            document.getElementById("modal").style.display =
                "flex";
        }

    }, 1000);
}

// Hàm tạm dừng đồng hồ
function tamDung() {

    if (interval !== null) {

        clearInterval(interval);

        interval = null;

        document.getElementById("status").textContent =
            "Đồng hồ đã tạm dừng";
    }
}

// Hàm đặt lại đồng hồ
function datLai() {

    // Xóa interval đang chạy
    if (interval !== null) {

        clearInterval(interval);

        interval = null;
    }

    // Đưa thời gian về 10 phút
    thoiGian = 10 * 60;

    hienThiThoiGian();

    document.getElementById("status").textContent =
        "Đồng hồ đã được đặt lại";

    // Ẩn modal nếu đang hiển thị
    document.getElementById("modal").style.display =
        "none";
}

// Hàm đóng thông báo
function dongModal() {

    document.getElementById("modal").style.display =
        "none";
}

// Hiển thị thời gian ban đầu
hienThiThoiGian();
