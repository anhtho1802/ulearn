from flask import Flask, render_template, request, jsonify, redirect, url_for

app = Flask(__name__)

# --- 1. ROUTE HIỂN THỊ GIAO DIỆN (FRONTEND) ---

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/login')
def login_page():
    return render_template('login.html')

@app.route('/courses')
def courses_page():
    return render_template('courses.html')

@app.route('/dashboard')
def dashboard_page():
    return render_template('dashboard.html')

# --- 2. API XỬ LÝ DỮ LIỆU (BACKEND LOGIC) ---

# Giả lập Database (Thay vì kết nối SQL thật, ta dùng biến này test trước)
users_db = [
    {"email": "admin@gmail.com", "password": "123", "name": "Admin Vip", "role": "admin"},
    {"email": "gv@gmail.com",    "password": "123", "name": "Thầy Hùng", "role": "teacher"},
    {"email": "hs@gmail.com",    "password": "123", "name": "Em Học Sinh", "role": "student"}
]

@app.route('/api/login', methods=['POST'])
def handle_login():
    # Lấy dữ liệu từ Frontend gửi lên
    data = request.json
    email = data.get('email')
    password = data.get('password')

    # Tìm user trong "Database giả"
    user = next((u for u in users_db if u['email'] == email and u['password'] == password), None)

    if user:
        # Đăng nhập thành công -> Trả về Role và Info
        return jsonify({
            "success": True,
            "message": "Đăng nhập thành công!",
            "role": user['role'],
            "name": user['name']
        })
    else:
        # Đăng nhập thất bại
        return jsonify({
            "success": False,
            "message": "Sai email hoặc mật khẩu!"
        }), 401

# --- 3. CHẠY SERVER ---
if __name__ == '__main__':
    app.run(debug=True, port=5000)