document.addEventListener("DOMContentLoaded", function () {
    
    // =========================================================
    // 1. XỬ LÝ XÁC THỰC NGƯỜI DÙNG & ĐỔI TÊN CHÀO MỪNG
    // =========================================================
    const welcomeUser = document.getElementById("welcome-user");
    const logoutBtn = document.querySelector(".btn-outline-light");

    // Lấy thông tin tài khoản đã đăng ký từ bộ nhớ máy (localStorage)
    const savedUserData = localStorage.getItem("registeredUser");

    if (savedUserData) {
        const user = JSON.parse(savedUserData);
        // SỬA: Đã chuyển đổi sang dấu backtick   để chạy được template string
        if (welcomeUser) {
            welcomeUser.textContent = `Xin chào, ${user.fullName}!`;
        }
    } else {
        // Nếu người dùng chưa đăng ký/đăng nhập mà cố tình vào thẳng trang chủ
        alert("⚠️ Bạn cần đăng nhập để truy cập hệ thống thời tiết!");
        window.location.href = "login.html";
        return; // Dừng toàn bộ các logic phía dưới để bảo mật
    }

    // Xử lý thông báo khi người dùng nhấn nút Đăng xuất
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            alert("🔒 Bạn đã đăng xuất thành công.");
        });
    }

    // =========================================================
    // 2. ĐỒNG HỒ HIỂN THỊ THỜI GIAN THỰC (CẬP NHẬT MỖI GIÂY)
    // =========================================================
    const currentTimeElem = document.getElementById("current-time");
    
    function updateClock() {
        const now = new Date();
        if (currentTimeElem) {
            // SỬA: Đã chuyển đổi sang dấu backtick   cho đúng cú pháp
            currentTimeElem.textContent = `Cập nhật lúc: ${now.toLocaleTimeString('vi-VN')} - ${now.toLocaleDateString('vi-VN')}`
        }
    }
    // Chạy đồng hồ ngay lập tức khi tải trang và lặp lại sau mỗi 1000ms (1 giây)
    updateClock();
    setInterval(updateClock, 1000);


    // =========================================================
    // 3. XỬ LÝ CHỨC NĂNG TÌM KIẾM TỈNH THÀNH (BỘ LỌC CARD)
    // =========================================================
    const searchInput = document.getElementById("search-input");
    const searchBtn = document.getElementById("search-btn");
    
    // Lấy tất cả các class cột chứa thẻ thời tiết (col-md-4) trong vùng chứa
    const weatherCards = document.querySelectorAll("#weather-container > .col-md-4");

    function handleSearch() {
        // Lấy từ khóa người dùng nhập, chuyển về chữ thường và xóa khoảng trắng ở 2 đầu
        const keyword = searchInput.value.trim().toLowerCase();

        weatherCards.forEach(function (card) {
            // Tìm tiêu đề tên thành phố nằm trong thẻ <h4> của từng card
            const cityName = card.querySelector("h4").textContent.toLowerCase();

            // So khớp: Nếu tên thành phố chứa từ khóa gõ vào (hoặc từ khóa rỗng)
            if (cityName.includes(keyword)) {
                card.style.display = ""; // SỬA: Để trống "" để trả về thuộc tính hiển thị mặc định của Bootstrap
            } else {
                card.style.display = "none";  // Ẩn thẻ thời tiết đi
            }
        });
    }

    // Bắt sự kiện khi click chuột vào nút "Tìm kiếm"
    if (searchBtn) {
        searchBtn.addEventListener("click", handleSearch);
    }

    // Bắt sự kiện tìm kiếm trực tiếp ngay khi người dùng đang gõ phím (Real-time)
    if (searchInput) {
        searchInput.addEventListener("input", handleSearch);
        
        // Hoặc tìm kiếm khi người dùng nhấn nút Enter ngay trong ô nhập liệu
        searchInput.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                handleSearch();
            }
        });
    }
});