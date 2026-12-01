
// Lấy các phần tử HTML
let game = document.getElementById("game-container");
let apple = document.getElementById("apple");
let basket = document.getElementById("basket");

let scoreText = document.getElementById("score");
let livesText = document.getElementById("lives");

let gameOver = document.getElementById("game-over");
let finalScore = document.getElementById("finalScore");

// Khởi tạo các biến
let score = 0;
let lives = 3;

let appleX = 100;
let appleY = 0;

let basketX = 205;

let tocDoRoi = 150;
let tocDoGio = 350;

let running = false;
let animationId = null;
let lastTime = 0;

// Trạng thái phím điều khiển
let phimTrai = false;
let phimPhai = false;

// Lấy kích thước game
function chieuRongGame() {
    return game.clientWidth;
}

function chieuCaoGame() {
    return game.clientHeight;
}

// Đặt táo về vị trí ngẫu nhiên trên đầu
function taoMoi() {

    appleX = Math.random() * (chieuRongGame() - 36);

    appleY = -36;

    apple.style.left = appleX + "px";
    apple.style.top = appleY + "px";
}

// Hiển thị vị trí giỏ
function hienThiGio() {

    basket.style.left = basketX + "px";

}

// Điều khiển bàn phím
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowLeft") {
        phimTrai = true;
        event.preventDefault();
    }

    if (event.key === "ArrowRight") {
        phimPhai = true;
        event.preventDefault();
    }

});

document.addEventListener("keyup", function(event) {

    if (event.key === "ArrowLeft") {
        phimTrai = false;
    }

    if (event.key === "ArrowRight") {
        phimPhai = false;
    }

});

// Hàm bắt đầu trò chơi
function batDau() {

    // Tránh chạy nhiều vòng lặp cùng lúc
    if (running) {
        return;
    }

    score = 0;
    lives = 3;

    tocDoRoi = 150;

    basketX = (chieuRongGame() - 90) / 2;

    scoreText.textContent = score;
    livesText.textContent = lives;

    gameOver.style.display = "none";

    hienThiGio();
    taoMoi();

    phimTrai = false;
    phimPhai = false;

    running = true;

    lastTime = 0;

    animationId = requestAnimationFrame(vongLapGame);
}

// Vòng lặp chính của game
function vongLapGame(timestamp) {

    if (!running) {
        return;
    }

    // Tính thời gian giữa hai khung hình
    let deltaTime = lastTime === 0
        ? 0
        : Math.min((timestamp - lastTime) / 1000, 0.05);

    lastTime = timestamp;

    // Di chuyển giỏ sang trái
    if (phimTrai) {
        basketX -= tocDoGio * deltaTime;
    }

    // Di chuyển giỏ sang phải
    if (phimPhai) {
        basketX += tocDoGio * deltaTime;
    }

    // Không cho giỏ chạy ra ngoài khung game
    basketX = Math.max(
        0,
        Math.min(basketX, chieuRongGame() - 90)
    );

    hienThiGio();

    // Cho táo rơi xuống
    appleY += tocDoRoi * deltaTime;

    apple.style.top = appleY + "px";

    // Kiểm tra va chạm giữa táo và giỏ
    let appleBottom = appleY + 36;
    let basketTop = chieuCaoGame() - 27;

    let appleLeft = appleX;
    let appleRight = appleX + 36;

    let basketLeft = basketX;
    let basketRight = basketX + 90;

    if (
        appleBottom >= basketTop &&
        appleY <= basketTop + 22 &&
        appleRight >= basketLeft &&
        appleLeft <= basketRight
    ) {

        // Hứng được táo
        score++;

        scoreText.textContent = score;

        // Tăng nhẹ tốc độ rơi
        tocDoRoi += 15;

        // Tạo quả táo mới
        taoMoi();

    }

    // Kiểm tra táo rơi xuống đáy
    else if (appleY > chieuCaoGame()) {

        lives--;

        livesText.textContent = lives;

        if (lives <= 0) {

            ketThucGame();

            return;

        } else {

            taoMoi();

        }

    }

    // Tiếp tục vòng lặp
    animationId = requestAnimationFrame(vongLapGame);

}

// Hàm kết thúc game
function ketThucGame() {

    running = false;

    // Dừng vòng lặp game
    if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }

    // Hiển thị kết quả
    finalScore.textContent = score;

    gameOver.style.display = "flex";

}

// Hiển thị ban đầu
hienThiGio();
