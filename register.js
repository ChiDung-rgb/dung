// Đợi cho đến khi giao diện trang web tải xong hoàn toàn
document.addEventListener("DOMContentLoaded", function () {
    // Tìm thẻ <form> trong trang register.html
    const registerForm = document.querySelector("form");

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            // Ngăn trang web bị tải lại khi bấm nút Đăng Ký
            event.preventDefault();

            // Lấy dữ liệu từ các ô nhập liệu (Input)
            const fullName = document.querySelector('input[placeholder="Nguyễn Văn A"]').value;
            const email = document.querySelector('input[type="email"]').value;
            const password = document.querySelector('input[type="password"]').value;

            // Tạo một đối tượng user để chứa thông tin này
            const user = {
                fullName: fullName,
                email: email,
                password: password
            };

            // Lưu thông tin user vào localStorage dưới dạng chuỗi (String)
            localStorage.setItem("registeredUser", JSON.stringify(user));

            // Hiển thị thông báo thành công cho người dùng biết
            alert("🎉 Đăng ký tài khoản thành công! Bấm OK để chuyển sang trang Đăng nhập.");

            // Tự động chuyển hướng sang trang đăng nhập
            window.location.href = "login.html";
        });
    }
});