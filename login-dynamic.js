// login-dynamic.js

document.addEventListener('DOMContentLoaded', function() {
    // دالة لتحميل البيانات من localStorage أو استخدام القيم الافتراضية
    function loadLoginData() {
        const savedData = localStorage.getItem('mikrotikContentData');
        let data;
        
        if (savedData) {
            data = JSON.parse(savedData);
            // التأكد من أن البيانات لها الهيكل الصحيح
            if (data && data.loginPage) {
                return data.loginPage;
            }
        }
        
        // القيم الافتراضية إذا لم توجد بيانات محفوظة
        return {
            title: 'شبكة طوفان اللاسلكية',
            subtitle: 'اتصل بسهولة... مع شبكة طوفان',
            speedOptions: [
                "السرعة مفتوح للكرت",
                "سرعه بطيئة 512",
                "سرعة عادية 2 ميجا",
                "سرعة متوسطة 5 ميجا",
                "سرعة عالية 10 ميجا"
            ],
            supportNumber: '774021129',
            contactText: 'الدعم الفوري',
            usernameLabel: 'رمز الدخول',
            usernamePlaceholder: 'أدخل رمز الدخول',
            connectButton: 'الاتصال بالشبكة',
            cardsButton: 'أسعار الكروت'
        };
    }

    // تطبيق البيانات على الصفحة
    function applyLoginData() {
        const data = loadLoginData();
        
        // تحديث عنوان الصفحة
        document.title = data.title || 'شبكة طوفان اللاسلكية';
        
        // تحديث اسم الشبكة في الهيدر
        const networkNameElement = document.querySelector('.welcome-message h1');
        if (networkNameElement) {
            networkNameElement.textContent = data.title || 'شبكة طوفان اللاسلكية';
        }
        
        // تحديث رسالة الترحيب
        const welcomeMessageElement = document.querySelector('.welcome-message p');
        if (welcomeMessageElement) {
            welcomeMessageElement.textContent = data.subtitle || 'اتصل بسهولة... مع شبكة طوفان';
        }
        
        // تحديث رقم الدعم
        const supportNumberElement = document.querySelector('.contact-number');
        if (supportNumberElement) {
            supportNumberElement.textContent = data.supportNumber || '774021129';
            supportNumberElement.href = `tel:${data.supportNumber || '774021129'}`;
        }
        
        // تحديث نص الاتصال
        const contactTextElement = document.querySelector('.contact-info h3');
        if (contactTextElement && data.contactText) {
            contactTextElement.textContent = data.contactText;
        }
        
        // تحديث خيارات السرعة
        updateSpeedOptions(data.speedOptions);
        
        // تحديث تسمية حقل اسم المستخدم
        const usernameLabel = document.querySelector('.input-label');
        if (usernameLabel && data.usernameLabel) {
            usernameLabel.textContent = data.usernameLabel;
        }
        
        // تحديث placeholder لحقل اسم المستخدم
        const usernameInput = document.getElementById('username');
        if (usernameInput && data.usernamePlaceholder) {
            usernameInput.placeholder = data.usernamePlaceholder;
        }
        
        // تحديث نص زر الاتصال
        const connectButton = document.querySelector('.submit-btn');
        if (connectButton && data.connectButton) {
            connectButton.textContent = data.connectButton;
        }
        
        // تحديث نص زر الكروت
        const cardsButton = document.querySelector('.cards-btn');
        if (cardsButton && data.cardsButton) {
            cardsButton.textContent = data.cardsButton;
        }
    }

    // تحديث خيارات السرعة في القائمة المنسدلة
    function updateSpeedOptions(speedOptions) {
        const speedSelect = document.getElementById('speed');
        if (!speedSelect || !speedOptions) return;
        
        // مسح الخيارات الحالية
        speedSelect.innerHTML = '';
        
        // إضافة الخيارات الجديدة
        speedOptions.forEach(option => {
            const optionElement = document.createElement('option');
            
            // إذا كان الخيار ككائن
            if (typeof option === 'object') {
                optionElement.value = option.value || '';
                optionElement.textContent = option.text || '';
            } else {
                // إذا كان الخيار كنص
                optionElement.value = option;
                optionElement.textContent = option;
            }
            
            speedSelect.appendChild(optionElement);
        });
    }

    // تطبيق البيانات عند تحميل الصفحة
    applyLoginData();

    // الاستماع للتغييرات في localStorage
    window.addEventListener('storage', function(e) {
        if (e.key === 'mikrotikContentData') {
            applyLoginData();
        }
    });
    
    // أيضا الاستماع للتغييرات من نفس الصفحة
    setInterval(function() {
        applyLoginData();
    }, 1000);

    // إضافة console.log للتصحيح
    console.log('بيانات login-dynamic:', localStorage.getItem('mikrotikContentData'));
});