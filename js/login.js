/**
 * FILE: assets/js/auth.js
 * Chức năng: Xử lý Đăng nhập, Đăng ký, Phân quyền và Chuyển tab
 */

// ==========================================
// 1. CHUYỂN ĐỔI TAB (LOGIN <-> REGISTER)
// ==========================================
function switchTab(tabName) {
    const tabs = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.auth-form');

    // Reset trạng thái active cũ
    tabs.forEach(tab => tab.classList.remove('active'));
    forms.forEach(form => form.classList.remove('active'));

    // Kích hoạt tab mới
    if (tabName === 'login') {
        if(tabs[0]) tabs[0].classList.add('active');
        const loginForm = document.getElementById('login-form');
        if(loginForm) loginForm.classList.add('active');
    } else {
        if(tabs[1]) tabs[1].classList.add('active');
        const registerForm = document.getElementById('register-form');
        if(registerForm) registerForm.classList.add('active');
    }
}

// ==========================================
// 2. XỬ LÝ SỰ KIỆN ĐĂNG NHẬP
// ==========================================
async function handleLoginEvent(event) {
    event.preventDefault(); // Ngăn trình duyệt load lại trang

    // Lấy dữ liệu từ ô nhập
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');

    if (!emailInput || !passwordInput) {
        console.error("Lỗi: Không tìm thấy ô nhập liệu (Kiểm tra lại ID trong file HTML)");
        return;
    }

    const username = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // ---------------------------------------------------------
    // PHẦN A: ĐĂNG NHẬP GIẢ LẬP (Test nhanh không cần Backend)
    // ---------------------------------------------------------
    
    // 1. Tài khoản HỌC VIÊN
    if (username === 'hocvien1' && password === '12345') {
        loginSuccess({
            role: 'student',
            name: 'Nguyễn Văn Anh',
            avatar: 'https://i.pravatar.cc/150?img=12'
        });
        return; // Dừng lại, không chạy xuống phần API
    }

    // 2. Tài khoản ADMIN
    if (username === 'admin' && password === '12345') {
        loginSuccess({
            role: 'admin',
            name: 'Admin Quản Trị',
            avatar: 'https://i.pravatar.cc/150?img=3'
        });
        return;
    }

    // 3. Tài khoản GIÁO VIÊN
    if (username === 'giaovien1' && password === '12345') {
        loginSuccess({
            role: 'teacher',
            name: 'Thầy Giáo Đỗ Tuấn Anh',
            avatar: 'https://i.pravatar.cc/150?img=11'
        });
        return;
    }

    // ---------------------------------------------------------
    // PHẦN B: GỌI API THỰC TẾ (Dành cho khi đã có Backend Python/NodeJS)
    // ---------------------------------------------------------
    try {
        // Gửi request lên Server
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: username, password: password })
        });

        // Kiểm tra nếu Server trả về lỗi HTTP
        if (!response.ok) {
            throw new Error('Server error');
        }

        const result = await response.json();

        if (result.success) {
            // API trả về thành công
            loginSuccess({
                role: result.role, // Server phải trả về role: 'admin', 'teacher' hoặc 'student'
                name: result.name,
                avatar: result.avatar || 'https://i.pravatar.cc/150?img=5'
            });
        } else {
            // API trả về thất bại (sai pass...)
            alert(result.message || "Tên đăng nhập hoặc mật khẩu không đúng!");
        }

    } catch (error) {
        console.warn('Chưa có Backend hoặc lỗi kết nối:', error);
    }
}

// ==========================================
// 3. HÀM HỖ TRỢ: XỬ LÝ THÀNH CÔNG & CHUYỂN HƯỚNG
// ==========================================
function loginSuccess(user) {
    // 1. Lưu thông tin vào LocalStorage (Bộ nhớ trình duyệt)
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userRole', user.role);
    localStorage.setItem('userName', user.name);
    localStorage.setItem('userAvatar', user.avatar);

    // Thông báo nhẹ
    // alert(`Đăng nhập thành công! Xin chào ${user.name}`);

    // 2. Phân quyền chuyển hướng (Redirect)
    if (user.role === 'admin') {
        window.location.href = 'admin-users.html'; // Trang Admin
    } 
    else if (user.role === 'teacher') {
        window.location.href = 'teacher-create-course.html'; // Trang Giáo viên
    } 
    else {
        window.location.href = 'index.html'; // Trang Học viên (Trang chủ)
    }
}

// ==========================================
// 4. (Tùy chọn) XỬ LÝ LOGOUT
// ==========================================
function logout() {
    localStorage.clear(); // Xóa sạch dữ liệu phiên đăng nhập
    window.location.href = 'index.html'; // Quay về trang chủ
}


