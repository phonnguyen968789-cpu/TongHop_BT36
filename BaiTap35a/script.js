
// Lấy form đăng ký
let form = document.getElementById("registerForm");

// Xử lý sự kiện khi nhấn nút đăng ký
form.addEventListener("submit", function(event) {

    // Ngăn form tải lại trang
    event.preventDefault();

    // Lấy dữ liệu người dùng nhập
    let ten = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let matKhau = document.getElementById("password").value;
    let dongY = document.getElementById("agree").checked;

    let error = document.getElementById("error");
    let success = document.getElementById("success");

    // Xóa thông báo cũ
    error.textContent = "";
    success.textContent = "";

    // Kiểm tra họ tên
    if (ten === "") {
        error.textContent = "Vui lòng nhập họ và tên!";
        return;
    }

    // Kiểm tra email hợp lệ
    let emailHopLe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailHopLe.test(email)) {
        error.textContent = "Email không hợp lệ!";
        return;
    }

    // Kiểm tra mật khẩu có ít nhất 8 ký tự,
    // có chữ hoa, chữ thường và chữ số
    let matKhauHopLe =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!matKhauHopLe.test(matKhau)) {
        error.textContent =
            "Mật khẩu phải có ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số!";
        return;
    }

    // Kiểm tra đồng ý điều khoản
    if (!dongY) {
        error.textContent = "Vui lòng đồng ý với điều khoản!";
        return;
    }

    // Tạo đối tượng lưu thông tin đăng ký
    let nguoiDung = {
        ten: ten,
        email: email
    };

    // Lưu thông tin vào LocalStorage
    localStorage.setItem("nguoiDung", JSON.stringify(nguoiDung));

    // Hiển thị thông báo thành công
    success.textContent = "Đăng ký thành công!";

    // Xóa mật khẩu sau khi đăng ký
    document.getElementById("password").value = "";

    // Xóa thông tin trên form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("agree").checked = false;

});
