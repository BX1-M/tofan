// cards-dynamic.js

document.addEventListener('DOMContentLoaded', function() {
    // دالة لتحميل البيانات من localStorage أو استخدام القيم الافتراضية
    function loadCardsData() {
        const savedData = localStorage.getItem('mikrotikContentData');
        let data;
        
        if (savedData) {
            data = JSON.parse(savedData);
            // التأكد من أن البيانات لها الهيكل الصحيح
            if (data && data.cardsPage) {
                return data.cardsPage;
            }
        }
        
        // القيم الافتراضية إذا لم توجد بيانات محفوظة
        return {
            title: '✨ أسعار كروت الإنترنت ✨',
            subtitle: 'اختر الباقة التي تناسب احتياجاتك في شبكة طوفان',
            packages: [
                "اقتصادية - 100 ريال - 250 ميجا - 3 ساعات - 3 يوم",
                "شعبية - 200 ريال - 550 ميجا - 6 ساعات - 6 أيام",
                "مميزة - 500 ريال - 1400 ميجا - 15 ساعات - 15 أيام",
                "فضية - 1000 ريال - 3000 ميجا - 50 ساعات - 20 أيام",
                "ذهبية - 3000 ريال - 9000 ميجا - مفتوح - 30 أيام",
                "بريميوم - 3500 ريال - 12000 ميجا - مفتوح - 30 أيام"
            ],
            tableHeaders: [
                "الفئة",
                "السعر",
                "حجم التحميل",
                "المدة",
                "الانتهاء"
            ],
            backButton: "العودة للصفحة الرئيسية"
        };
    }

    // تطبيق البيانات على الصفحة
    function applyCardsData() {
        const data = loadCardsData();
        
        // تحديث عنوان الصفحة
        document.title = `أسعار الكروت - ${data.title || 'شبكة طوفان'}`;
        
        // تحديث عنوان صفحة الكروت
        const cardsTitleElement = document.querySelector('.cards-header h2');
        if (cardsTitleElement) {
            cardsTitleElement.textContent = data.title || '✨ أسعار كروت الإنترنت ✨';
        }
        
        // تحديث وصف صفحة الكروت
        const cardsDescriptionElement = document.querySelector('.cards-header p');
        if (cardsDescriptionElement) {
            cardsDescriptionElement.textContent = data.subtitle || 'اختر الباقة التي تناسب احتياجاتك في شبكة طوفان';
        }
        
        // تحديث جدول الباقات
        updatePackagesTable(data.packages);
        
        // تحديث عناوين الجدول
        updateTableHeaders(data.tableHeaders);
        
        // تحديث زر العودة
        const backButton = document.querySelector('.back-button');
        if (backButton && data.backButton) {
            backButton.textContent = data.backButton;
        }
    }

    // تحديث عناوين الجدول
    function updateTableHeaders(headers) {
        if (!headers || !Array.isArray(headers)) return;
        
        const tableHeaders = document.querySelectorAll('.pricing-table thead th');
        headers.forEach((header, index) => {
            if (tableHeaders[index]) {
                tableHeaders[index].textContent = header;
            }
        });
    }

    // تحديث جدول الباقات
    function updatePackagesTable(packages) {
        const tableBody = document.querySelector('.pricing-table tbody');
        if (!tableBody || !packages) return;
        
        // مسح المحتوى الحالي
        tableBody.innerHTML = '';
        
        // إضافة الصفوف الجديدة
        packages.forEach(pkg => {
            const row = document.createElement('tr');
            
            // تقسيم البيانات إذا كانت في صيغة سلسلة نصية
            let category, price, data, duration, expiry;
            if (typeof pkg === 'string') {
                const parts = pkg.split(' - ');
                category = parts[0] || '';
                price = parts[1] || '';
                data = parts[2] || '';
                duration = parts[3] || '';
                expiry = parts[4] || '';
            } else {
                // إذا كانت البيانات ككائن
                category = pkg.category || '';
                price = pkg.price || '';
                data = pkg.data || '';
                duration = pkg.duration || '';
                expiry = pkg.expiry || '';
            }
            
            // تحديد كلاس الفئة لألوان مختلفة
            let categoryClass = 'category-economy';
            if (category.includes('شعبية')) categoryClass = 'category-popular';
            if (category.includes('مميزة') || category.includes('فضية') || category.includes('ذهبية') || category.includes('بريميوم')) {
                categoryClass = 'category-premium';
            }
            
            row.innerHTML = `
                <td><span class="category-badge ${categoryClass}">${category}</span></td>
                <td class="price-cell">${price}</td>
                <td>${data}</td>
                <td>${duration}</td>
                <td>${expiry}</td>
            `;
            
            tableBody.appendChild(row);
        });
    }

    // تطبيق البيانات عند تحميل الصفحة
    applyCardsData();

    // الاستماع للتغييرات في localStorage
    window.addEventListener('storage', function(e) {
        if (e.key === 'mikrotikContentData') {
            applyCardsData();
        }
    });
    
    // أيضا الاستماع للتغييرات من نفس الصفحة
    setInterval(function() {
        applyCardsData();
    }, 1000);

    // إضافة console.log للتصحيح
    console.log('بيانات cards-dynamic:', localStorage.getItem('mikrotikContentData'));
});