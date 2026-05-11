// popup.js - عرض جميع المقالات من JSONPlaceholder API

document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('fetch-posts-btn');
    const container = document.getElementById('posts-container');

    button.addEventListener('click', () => {
        // تغيير حالة الزر أثناء التحميل
        button.textContent = '⏳ جاري التحميل...';
        button.disabled = true;
        container.innerHTML = '<div class="loading">⏳ جلب جميع البيانات، يرجى الانتظار...</div>';

        // إرسال طلب GET إلى الـ API
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(posts => {
                // عرض جميع المقالات المستلمة
                displayAllPosts(posts);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                container.innerHTML = `<div class="error">❌ حدث خطأ: ${error.message}<br>تأكد من اتصالك بالإنترنت.</div>`;
            })
            .finally(() => {
                // إعادة الزر إلى حالته الأصلية
                button.textContent = '📥 جلب جميع المقالات من API';
                button.disabled = false;
            });
    });

    /**
     * تعرض جميع المقالات المستلمة من الـ API
     * @param {Array} posts - قائمة المقالات (متوقع 100 مقال)
     */
    function displayAllPosts(posts) {
        if (!posts || posts.length === 0) {
            container.innerHTML = '<div class="error">⚠️ لا توجد مقالات لعرضها.</div>';
            return;
        }

        // عداد يظهر عدد المقالات التي تم جلبها
        let htmlContent = `<div class="counter">📊 تم جلب <strong>${posts.length}</strong> مقالة بنجاح</div>`;

        // حلقة لعرض كل مقالة على حدة
        posts.forEach(post => {
            htmlContent += `
                <div class="post-item">
                    <div class="post-title">📌 ${escapeHtml(post.title)}</div>
                    <div class="post-body">${escapeHtml(post.body)}</div>
                </div>
            `;
        });

        container.innerHTML = htmlContent;
    }

    /**
     * دالة لمنع هجمات XSS بتحويل الرموز الخاصة إلى كيانات HTML
     * @param {string} text - النص المراد تنظيفه
     * @returns {string} النص الآمن
     */
    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function(m) { return map[m]; });
    }
});