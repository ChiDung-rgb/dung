document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.querySelector("form");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            // Ngăn trang web bị tải lại
            event.preventDefault();

            // Lấy dữ liệu người dùng vừa gõ vào ô đăng nhập
            const emailInput = document.querySelector('input[type="email"]').value;
            const passwordInput = document.querySelector('input[type="password"]').value;

            // Lấy dữ liệu tài khoản đã được lưu ở bước Đăng ký từ localStorage ra
            const savedUserData = localStorage.getItem("registeredUser");

            // Kiểm tra xem trên máy đã có tài khoản nào được đăng ký chưa
            if (savedUserData) {
                // Chuyển chuỗi lưu trữ ngược lại thành đối tượng Javascript để kiểm tra
                const user = JSON.parse(savedUserData);

                // So sánh Email và Mật khẩu vừa nhập với tài khoản đã lưu
                if (emailInput === user.email && passwordInput === user.password) {
                    alert("🔓 Đăng nhập thành công! Chào mừng " + user.fullName + ".");
                    
                    // Nếu đúng, cho phép đi tiếp vào trang chủ thời tiết
                    window.location.href = "index.html";
                } else {
                    // Nếu sai email hoặc mật khẩu
                    alert("❌ Sai tài khoản hoặc mật khẩu rồi bạn ơi! Vui lòng thử lại.");
                }
            } else {
                // Nếu chưa có tài khoản nào đăng ký trong hệ thống bộ nhớ máy
                alert("⚠️ Tài khoản không tồn tại! Vui lòng đăng ký tài khoản mới trước.");
                window.location.href = "register.html";
            }
        });
    }
});