// Login Modal Module
import authService from './authService.js';
console.log('📦 AuthService imported in loginModal:', authService);

class LoginModal {
    constructor() {
        console.log('🔧 LoginModal constructor được gọi');
        this.modal = null;
        this.isOpen = false;
        this.currentForm = 'login'; // 'login' hoặc 'register'
        this.init();
    }

    init() {
        console.log('🔧 LoginModal init() được gọi');
        this.createModal();
        this.bindEvents();
        this.updateUI();
        console.log('✅ LoginModal đã được khởi tạo thành công');
    }

    createModal() {
        console.log('🔧 Tạo modal HTML...');
        // Tạo modal HTML
        const modalHTML = `
            <div class="login-modal-overlay" id="loginModalOverlay">
                <div class="login-modal">
                    <button class="login-modal-close" id="loginModalClose">&times;</button>
                    
                    <!-- Login Form -->
                    <div class="login-form-container" id="loginFormContainer">
                        <div class="login-modal-header">
                            <h2 class="login-modal-title">Đăng nhập</h2>
                            <p class="login-modal-subtitle">Chào mừng bạn trở lại MilkCat Shop</p>
                        </div>
                        
                        <form class="login-form" id="loginForm">
                            <div class="form-group">
                                <label for="loginEmail">Email</label>
                                <input type="email" id="loginEmail" name="email" placeholder="Nhập email của bạn" required>
                                <div class="error-message" id="loginEmailError"></div>
                            </div>
                            
                            <div class="form-group">
                                <label for="loginPassword">Mật khẩu</label>
                                <input type="password" id="loginPassword" name="password" placeholder="Nhập mật khẩu" required>
                                <div class="error-message" id="loginPasswordError"></div>
                            </div>
                            
                            <button type="submit" class="login-btn" id="loginSubmitBtn">
                                <span class="btn-text">Đăng nhập</span>
                                <span class="btn-loading" style="display: none;">Đang xử lý...</span>
                            </button>
                        </form>
                        
                        <div class="form-switch">
                            <button type="button" class="form-switch-btn" id="switchToRegister">
                                Chưa có tài khoản? Đăng ký ngay
                            </button>
                        </div>
                    </div>
                    
                    <!-- Register Form -->
                    <div class="login-form-container" id="registerFormContainer" style="display: none;">
                        <div class="login-modal-header">
                            <h2 class="login-modal-title">Đăng ký</h2>
                            <p class="login-modal-subtitle">Tạo tài khoản mới tại MilkCat Shop</p>
                        </div>
                        
                        <form class="login-form" id="registerForm">
                            <div class="form-group">
                                <label for="registerName">Họ tên</label>
                                <input type="text" id="registerName" name="name" placeholder="Nhập họ tên của bạn" required>
                                <div class="error-message" id="registerNameError"></div>
                            </div>
                            
                            <div class="form-group">
                                <label for="registerEmail">Email</label>
                                <input type="email" id="registerEmail" name="email" placeholder="Nhập email của bạn" required>
                                <div class="error-message" id="registerEmailError"></div>
                            </div>
                            
                            <div class="form-group">
                                <label for="registerPassword">Mật khẩu</label>
                                <input type="password" id="registerPassword" name="password" placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)" required>
                                <div class="error-message" id="registerPasswordError"></div>
                            </div>
                            
                            <div class="form-group">
                                <label for="registerConfirmPassword">Xác nhận mật khẩu</label>
                                <input type="password" id="registerConfirmPassword" name="confirmPassword" placeholder="Nhập lại mật khẩu" required>
                                <div class="error-message" id="registerConfirmPasswordError"></div>
                            </div>
                            
                            <button type="submit" class="login-btn" id="registerSubmitBtn">
                                <span class="btn-text">Đăng ký</span>
                                <span class="btn-loading" style="display: none;">Đang xử lý...</span>
                            </button>
                        </form>
                        
                        <div class="form-switch">
                            <button type="button" class="form-switch-btn" id="switchToLogin">
                                Đã có tài khoản? Đăng nhập ngay
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Thêm modal vào body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.modal = document.getElementById('loginModalOverlay');
        console.log('✅ Modal HTML đã được thêm vào body');
    }

    bindEvents() {
        console.log('🔧 Bind events cho modal...');
        
        // Close modal events
        const closeBtn = document.getElementById('loginModalClose');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
            console.log('✅ Bind close button');
        } else {
            console.log('❌ Không tìm thấy close button');
        }

        // Click outside to close
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.close();
                }
            });
            console.log('✅ Bind modal overlay click');
        }

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });

        // Form switch events
        const switchToRegister = document.getElementById('switchToRegister');
        const switchToLogin = document.getElementById('switchToLogin');
        
        if (switchToRegister) {
            switchToRegister.addEventListener('click', () => {
                this.switchForm('register');
            });
            console.log('✅ Bind switch to register');
        }
        
        if (switchToLogin) {
            switchToLogin.addEventListener('click', () => {
                this.switchForm('login');
            });
            console.log('✅ Bind switch to login');
        }

        // Form submit events
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
            console.log('✅ Bind login form submit');
        }
        
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });
            console.log('✅ Bind register form submit');
        }

        // Real-time validation
        this.setupValidation();
        console.log('✅ Bind events hoàn thành');
    }

    setupValidation() {
        console.log('🔧 Setup validation...');
        
        // Login form validation
        const loginEmail = document.getElementById('loginEmail');
        const loginPassword = document.getElementById('loginPassword');

        if (loginEmail) {
            loginEmail.addEventListener('blur', () => {
                this.validateField(loginEmail, 'loginEmailError', authService.validateEmail, 'Email không hợp lệ');
            });
        }

        if (loginPassword) {
            loginPassword.addEventListener('blur', () => {
                this.validateField(loginPassword, 'loginPasswordError', authService.validatePassword, 'Mật khẩu phải có ít nhất 6 ký tự');
            });
        }

        // Register form validation
        const registerName = document.getElementById('registerName');
        const registerEmail = document.getElementById('registerEmail');
        const registerPassword = document.getElementById('registerPassword');
        const registerConfirmPassword = document.getElementById('registerConfirmPassword');

        if (registerName) {
            registerName.addEventListener('blur', () => {
                this.validateField(registerName, 'registerNameError', authService.validateName, 'Họ tên phải có ít nhất 2 ký tự');
            });
        }

        if (registerEmail) {
            registerEmail.addEventListener('blur', () => {
                this.validateField(registerEmail, 'registerEmailError', authService.validateEmail, 'Email không hợp lệ');
            });
        }

        if (registerPassword) {
            registerPassword.addEventListener('blur', () => {
                this.validateField(registerPassword, 'registerPasswordError', authService.validatePassword, 'Mật khẩu phải có ít nhất 6 ký tự');
            });
        }

        if (registerConfirmPassword) {
            registerConfirmPassword.addEventListener('blur', () => {
                const password = registerPassword.value;
                const confirmPassword = registerConfirmPassword.value;
                
                if (confirmPassword !== password) {
                    this.showFieldError(registerConfirmPassword, 'registerConfirmPasswordError', 'Mật khẩu xác nhận không khớp');
                } else {
                    this.clearFieldError(registerConfirmPassword, 'registerConfirmPasswordError');
                }
            });
        }
        
        console.log('✅ Setup validation hoàn thành');
    }

    validateField(field, errorId, validator, errorMessage) {
        console.log('🔧 Validate field:', errorId, field.value);
        if (!validator(field.value)) {
            this.showFieldError(field, errorId, errorMessage);
        } else {
            this.clearFieldError(field, errorId);
        }
        console.log('✅ Field validation hoàn thành');
    }

    showFieldError(field, errorId, message) {
        console.log('🔧 Show field error:', errorId, message);
        field.parentElement.classList.add('error');
        document.getElementById(errorId).textContent = message;
        document.getElementById(errorId).style.display = 'block';
        console.log('✅ Field error đã được hiển thị');
    }

    clearFieldError(field, errorId) {
        console.log('🔧 Clear field error:', errorId);
        field.parentElement.classList.remove('error');
        document.getElementById(errorId).style.display = 'none';
        console.log('✅ Field error đã được xóa');
    }

    async handleLogin() {
        console.log('🔧 Handle login được gọi');
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        console.log('🔍 Email:', email);
        console.log('🔍 Password:', password);

        // Clear previous errors
        this.clearAllErrors();

        // Validate
        if (!authService.validateEmail(email)) {
            this.showFieldError(document.getElementById('loginEmail'), 'loginEmailError', 'Email không hợp lệ');
            return;
        }

        if (!authService.validatePassword(password)) {
            this.showFieldError(document.getElementById('loginPassword'), 'loginPasswordError', 'Mật khẩu phải có ít nhất 6 ký tự');
            return;
        }

        // Show loading
        this.setLoadingState('loginSubmitBtn', true);

        try {
            await authService.login(email, password);
            this.close();
            this.updateUI();
            this.showSuccessMessage('Đăng nhập thành công!');
        } catch (error) {
            console.log('❌ Lỗi đăng nhập:', error.message);
            this.showFieldError(document.getElementById('loginEmail'), 'loginEmailError', error.message);
        } finally {
            this.setLoadingState('loginSubmitBtn', false);
        }
    }

    async handleRegister() {
        console.log('🔧 Handle register được gọi');
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;

        console.log('🔍 Name:', name);
        console.log('🔍 Email:', email);
        console.log('🔍 Password:', password);
        console.log('🔍 Confirm Password:', confirmPassword);

        // Clear previous errors
        this.clearAllErrors();

        // Validate
        if (!authService.validateName(name)) {
            this.showFieldError(document.getElementById('registerName'), 'registerNameError', 'Họ tên phải có ít nhất 2 ký tự');
            return;
        }

        if (!authService.validateEmail(email)) {
            this.showFieldError(document.getElementById('registerEmail'), 'registerEmailError', 'Email không hợp lệ');
            return;
        }

        if (!authService.validatePassword(password)) {
            this.showFieldError(document.getElementById('registerPassword'), 'registerPasswordError', 'Mật khẩu phải có ít nhất 6 ký tự');
            return;
        }

        if (password !== confirmPassword) {
            this.showFieldError(document.getElementById('registerConfirmPassword'), 'registerConfirmPasswordError', 'Mật khẩu xác nhận không khớp');
            return;
        }

        // Show loading
        this.setLoadingState('registerSubmitBtn', true);

        try {
            await authService.register(email, password, name);
            this.close();
            this.updateUI();
            this.showSuccessMessage('Đăng ký thành công!');
        } catch (error) {
            console.log('❌ Lỗi đăng ký:', error.message);
            this.showFieldError(document.getElementById('registerEmail'), 'registerEmailError', error.message);
        } finally {
            this.setLoadingState('registerSubmitBtn', false);
        }
    }

    clearAllErrors() {
        console.log('🔧 Clear all errors');
        const errorElements = document.querySelectorAll('.error-message');
        const errorFields = document.querySelectorAll('.form-group.error');
        
        errorElements.forEach(el => el.style.display = 'none');
        errorFields.forEach(field => field.classList.remove('error'));
        console.log('✅ Cleared all errors');
    }

    setLoadingState(btnId, isLoading) {
        console.log('🔧 Set loading state:', btnId, isLoading);
        const btn = document.getElementById(btnId);
        const btnText = btn.querySelector('.btn-text');
        const btnLoading = btn.querySelector('.btn-loading');

        if (isLoading) {
            btn.disabled = true;
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';
        } else {
            btn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
        console.log('✅ Loading state đã được cập nhật');
    }

    switchForm(formType) {
        console.log('🔄 Chuyển form sang:', formType);
        this.currentForm = formType;
        
        const loginContainer = document.getElementById('loginFormContainer');
        const registerContainer = document.getElementById('registerFormContainer');
        
        console.log('🔍 Login container:', loginContainer);
        console.log('🔍 Register container:', registerContainer);
        
        if (formType === 'register') {
            loginContainer.style.display = 'none';
            registerContainer.style.display = 'block';
        } else {
            registerContainer.style.display = 'none';
            loginContainer.style.display = 'block';
        }
        
        // Clear all errors when switching
        this.clearAllErrors();
        console.log('✅ Đã chuyển form thành công');
    }

    open(formType = 'login') {
        console.log('🖱️ Mở modal với formType:', formType);
        if (this.isOpen) return;
        
        this.isOpen = true;
        this.switchForm(formType);
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus on first input
        setTimeout(() => {
            const firstInput = this.modal.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 300);
        
        console.log('✅ Modal đã được mở thành công');
    }

    close() {
        console.log('🔧 Close modal được gọi');
        if (!this.isOpen) return;
        
        this.isOpen = false;
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset forms
        this.clearAllErrors();
        document.getElementById('loginForm').reset();
        document.getElementById('registerForm').reset();
        
        // Switch back to login form
        this.switchForm('login');
        console.log('✅ Modal đã được đóng thành công');
    }

    updateUI() {
        console.log('🔄 Cập nhật UI...');
        const loginBtn = document.querySelector('.btn-login');
        const registerBtn = document.querySelector('.btn-register');
        
        console.log('🔍 Login button:', loginBtn);
        console.log('🔍 Register button:', registerBtn);
        console.log('🔍 User logged in:', authService.isUserLoggedIn());
        
        // Tạm thời luôn hiển thị nút để test
        if (loginBtn && registerBtn) {
            loginBtn.style.display = 'inline-block';
            registerBtn.style.display = 'inline-block';
            console.log('✅ Hiển thị nút đăng nhập/đăng ký (test mode)');
        } else {
            console.log('❌ Không tìm thấy nút đăng nhập/đăng ký');
        }
        
        // Tạm thời bỏ qua việc kiểm tra user đã đăng nhập hay chưa
        if (false) { // authService.isUserLoggedIn()) {
            const user = authService.getCurrentUser();
            console.log('🔍 User đã đăng nhập:', user);
            
            // Thay thế nút đăng nhập/đăng ký bằng thông tin user
            if (loginBtn && registerBtn) {
                loginBtn.style.display = 'none';
                registerBtn.style.display = 'none';
                console.log('❌ Ẩn nút đăng nhập/đăng ký vì user đã đăng nhập');
                
                // Tạo user info element nếu chưa có
                let userInfo = document.querySelector('.user-info');
                if (!userInfo) {
                    userInfo = document.createElement('div');
                    userInfo.className = 'user-info';
                    userInfo.innerHTML = `
                        <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
                        <div class="user-name">${user.name}</div>
                        <button class="logout-btn" id="logoutBtn">Đăng xuất</button>
                    `;
                    
                    // Insert vào header-right
                    const headerRight = document.querySelector('.header-right');
                    headerRight.appendChild(userInfo);
                    
                    // Bind logout event
                    document.getElementById('logoutBtn').addEventListener('click', () => {
                        authService.logout();
                        this.updateUI();
                        this.showSuccessMessage('Đã đăng xuất!');
                    });
                } else {
                    // Update existing user info
                    userInfo.querySelector('.user-avatar').textContent = user.name.charAt(0).toUpperCase();
                    userInfo.querySelector('.user-name').textContent = user.name;
                }
            }
        } else {
            // Hiển thị lại nút đăng nhập/đăng ký
            if (loginBtn && registerBtn) {
                loginBtn.style.display = 'inline-block';
                registerBtn.style.display = 'inline-block';
                console.log('✅ Hiển thị nút đăng nhập/đăng ký (else)');
            } else {
                console.log('❌ Không tìm thấy nút đăng nhập/đăng ký (else)');
            }
            
            // Ẩn user info
            const userInfo = document.querySelector('.user-info');
            if (userInfo) {
                userInfo.remove();
            }
        }
        
        // Debug: Kiểm tra xem nút có tồn tại không
        setTimeout(() => {
            const debugLoginBtn = document.querySelector('.btn-login');
            const debugRegisterBtn = document.querySelector('.btn-register');
            console.log('🔍 Debug - Login button:', debugLoginBtn);
            console.log('🔍 Debug - Register button:', debugRegisterBtn);
            if (debugLoginBtn) {
                console.log('🔍 Debug - Login button style:', window.getComputedStyle(debugLoginBtn));
            }
            if (debugRegisterBtn) {
                console.log('🔍 Debug - Register button style:', window.getComputedStyle(debugRegisterBtn));
            }
        }, 1000);
    }

    showSuccessMessage(message) {
        console.log('🔧 Show success message:', message);
        // Tạo notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 3000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
        
        console.log('✅ Success message đã được hiển thị');
    }
}

// Export singleton instance
console.log('🔧 Tạo LoginModal instance...');
const loginModal = new LoginModal();
console.log('✅ LoginModal instance đã được tạo:', loginModal);
export default loginModal; 