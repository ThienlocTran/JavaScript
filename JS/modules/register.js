document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const registerBtn = document.getElementById('registerBtn');
    const switchToLogin = document.getElementById('switchToLogin');

    // Xử lý đăng ký
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const password = document.getElementById('password').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();
        
        // Reset errors
        clearErrors();
        
        // Thu thập lỗi như login rồi hiển thị đồng loạt
        let isValid = true;
        const errors = {};
        
        if (!firstName) {
            errors.firstName = 'Vui lòng nhập họ';
            isValid = false;
        }
        if (!lastName) {
            errors.lastName = 'Vui lòng nhập tên';
            isValid = false;
        }
        if (!email) {
            errors.email = 'Vui lòng nhập email';
            isValid = false;
        } else if (!isValidEmail(email)) {
            errors.email = 'Email không hợp lệ';
            isValid = false;
        }
        if (!phone) {
            errors.phone = 'Vui lòng nhập số điện thoại';
            isValid = false;
        } else if (!isValidPhone(phone)) {
            errors.phone = 'Số điện thoại không hợp lệ';
            isValid = false;
        }
        if (!password) {
            errors.password = 'Vui lòng nhập mật khẩu';
            isValid = false;
        } else if (password.length < 6) {
            errors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
            isValid = false;
        }
        if (!confirmPassword) {
            errors.confirmPassword = 'Vui lòng nhập lại mật khẩu';
            isValid = false;
        } else if (password !== confirmPassword) {
            errors.confirmPassword = 'Mật khẩu xác nhận không khớp';
            isValid = false;
        }

        // Hiển thị tất cả lỗi cùng lúc
        Object.keys(errors).forEach(field => {
            showError(field, errors[field]);
        });
        
        if (isValid) {
            registerBtn.disabled = true;
            registerBtn.textContent = 'Đang đăng ký...';
            
            setTimeout(() => {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', firstName + ' ' + lastName);
                window.location.href = '../menu/index.html';
            }, 1500);
        }
    });

    // Switch to login
    switchToLogin.addEventListener('click', function() {
        window.location.href = '../tinhnang/login.html';
    });

    // Terms and Privacy links
    document.getElementById('termsLink').addEventListener('click', function(e) {
        e.preventDefault();
        alert('Điều khoản sử dụng sẽ được hiển thị sau!');
    });

    document.getElementById('privacyLink').addEventListener('click', function(e) {
        e.preventDefault();
        alert('Chính sách bảo mật sẽ được hiển thị sau!');
    });

    function showError(field, message) {
        const errorElement = document.getElementById(field + 'Error');
        const formGroup = errorElement.parentElement;
        formGroup.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        const formGroups = document.querySelectorAll('.form-group');
        errorElements.forEach(element => {
            element.style.display = 'none';
            element.textContent = '';
        });
        formGroups.forEach(group => {
            group.classList.remove('error');
        });
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidPhone(phone) {
        const phoneRegex = /^[0-9]{10,11}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }
});
