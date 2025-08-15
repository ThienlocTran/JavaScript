// Auth Service - Xử lý đăng nhập/đăng ký
class AuthService {
    constructor() {
        console.log('🔧 AuthService constructor được gọi');
        this.isLoggedIn = false;
        this.currentUser = null;
        this.init();
    }

    init() {
        console.log('🔧 AuthService init() được gọi');
        // Kiểm tra trạng thái đăng nhập từ localStorage
        const savedUser = localStorage.getItem('milkcat_user');
        if (savedUser) {
            try {
                this.currentUser = JSON.parse(savedUser);
                this.isLoggedIn = true;
                console.log('✅ User đã đăng nhập:', this.currentUser);
            } catch (error) {
                console.error('❌ Lỗi khi parse user data:', error);
                this.logout();
            }
        } else {
            console.log('🔍 Không có user đã đăng nhập');
        }
    }

    // Đăng nhập
    login(email, password) {
        console.log('🔧 Login được gọi với email:', email);
        return new Promise((resolve, reject) => {
            // Simulate API call delay
            setTimeout(() => {
                // Demo users - trong thực tế sẽ gọi API
                const demoUsers = [
                    { email: 'admin@milkcat.com', password: 'admin123', name: 'Admin MilkCat' },
                    { email: 'user@milkcat.com', password: 'user123', name: 'User Demo' },
                    { email: 'test@milkcat.com', password: 'test123', name: 'Test User' }
                ];

                const user = demoUsers.find(u => u.email === email && u.password === password);

                if (user) {
                    // Tạo user object không bao gồm password
                    const userData = {
                        email: user.email,
                        name: user.name,
                        loginTime: new Date().toISOString()
                    };

                    this.currentUser = userData;
                    this.isLoggedIn = true;

                    // Lưu vào localStorage
                    localStorage.setItem('milkcat_user', JSON.stringify(userData));

                    console.log('✅ Đăng nhập thành công:', userData);
                    resolve(userData);
                } else {
                    console.log('❌ Đăng nhập thất bại: Email hoặc mật khẩu không đúng');
                    reject(new Error('Email hoặc mật khẩu không đúng'));
                }
            }, 1000); // Simulate network delay
        });
    }

    // Đăng ký
    register(email, password, name) {
        console.log('🔧 Register được gọi với email:', email, 'name:', name);
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Kiểm tra email đã tồn tại chưa
                const existingUsers = JSON.parse(localStorage.getItem('milkcat_users') || '[]');
                const existingUser = existingUsers.find(u => u.email === email);

                if (existingUser) {
                    reject(new Error('Email đã được sử dụng'));
                    return;
                }

                // Tạo user mới
                const newUser = {
                    email,
                    password, // Trong thực tế sẽ hash password
                    name,
                    createdAt: new Date().toISOString()
                };

                // Lưu vào danh sách users
                existingUsers.push(newUser);
                localStorage.setItem('milkcat_users', JSON.stringify(existingUsers));

                // Tự động đăng nhập sau khi đăng ký
                const userData = {
                    email: newUser.email,
                    name: newUser.name,
                    loginTime: new Date().toISOString()
                };

                this.currentUser = userData;
                this.isLoggedIn = true;
                localStorage.setItem('milkcat_user', JSON.stringify(userData));

                console.log('✅ Đăng ký thành công:', userData);
                resolve(userData);
            }, 1000);
        });
    }

    // Đăng xuất
    logout() {
        console.log('🔧 Logout được gọi');
        this.currentUser = null;
        this.isLoggedIn = false;
        localStorage.removeItem('milkcat_user');
        console.log('✅ Đã đăng xuất');
    }

    // Lấy thông tin user hiện tại
    getCurrentUser() {
        console.log('🔍 Lấy thông tin user hiện tại:', this.currentUser);
        return this.currentUser;
    }

    // Kiểm tra trạng thái đăng nhập
    isUserLoggedIn() {
        console.log('🔍 Kiểm tra user đã đăng nhập:', this.isLoggedIn);
        return this.isLoggedIn;
    }

    // Validation helpers
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailRegex.test(email);
        console.log('🔍 Validate email:', email, '->', isValid);
        return isValid;
    }

    validatePassword(password) {
        const isValid = password.length >= 6;
        console.log('🔍 Validate password:', password, '->', isValid);
        return isValid;
    }

    validateName(name) {
        const isValid = name.trim().length >= 2;
        console.log('🔍 Validate name:', name, '->', isValid);
        return isValid;
    }
}

// Export singleton instance
console.log('🔧 Tạo AuthService instance...');
const authService = new AuthService();
console.log('✅ AuthService instance đã được tạo:', authService);
export default authService; 