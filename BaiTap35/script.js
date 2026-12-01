
// Tạo mảng chứa danh sách sản phẩm
let sanPham = [
    { ten: "iPhone 16", gia: "22.000.000 VNĐ" },
    { ten: "Samsung Galaxy S25", gia: "20.000.000 VNĐ" },
    { ten: "OPPO Reno 13", gia: "12.000.000 VNĐ" },
    { ten: "Xiaomi Redmi Note 14", gia: "6.000.000 VNĐ" },
    { ten: "Vivo V40", gia: "10.000.000 VNĐ" },
    { ten: "iPhone 15", gia: "18.000.000 VNĐ" }
];

// Hàm hiển thị danh sách sản phẩm
function hienThiSanPham(danhSach = sanPham) {

    let productList = document.getElementById("productList");

    let thongBao = document.getElementById("thongBao");

    productList.replaceChildren();

    thongBao.textContent = "";

    danhSach.forEach(function(sp) {

        let div = document.createElement("div");
        div.className = "product";

        let ten = document.createElement("h3");
        ten.textContent = sp.ten;

        let gia = document.createElement("p");
        gia.textContent = "Giá: " + sp.gia;
        gia.className = "price";

        div.appendChild(ten);
        div.appendChild(gia);

        productList.appendChild(div);

    });
}

// Hàm tìm kiếm sản phẩm
function timKiem() {

    let tuKhoa = document.getElementById("searchInput").value;

    // Chuyển về chữ thường và loại bỏ khoảng trắng thừa
    tuKhoa = tuKhoa.trim().toLowerCase();

    let ketQua = sanPham.filter(function(sp) {

        return sp.ten.toLowerCase().includes(tuKhoa);

    });

    if (ketQua.length > 0) {

        hienThiSanPham(ketQua);

    } else {

        document.getElementById("productList").replaceChildren();

        document.getElementById("thongBao").textContent =
            "Không tìm thấy sản phẩm phù hợp!";

    }
}

// Hiển thị sản phẩm khi mở trang web
hienThiSanPham();
