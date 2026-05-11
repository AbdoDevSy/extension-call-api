// popup.js - Get all posts (GET) and Add new post (POST)

document.addEventListener('DOMContentLoaded', function() {
    // === عناصر واجهة المستخدم ===
    const fetchButton = document.getElementById('fetch-posts-btn');
    const postsContainer = document.getElementById('posts-container');
    
    const addButton = document.getElementById('add-post-btn');
    const titleInput = document.getElementById('new-title');
    const bodyInput = document.getElementById('new-body');
    const messageDiv = document.getElementById('add-message');

    // === 1. وظيفة جلب جميع المقالات (GET) ===
    function fetchAllPosts() {
        fetchButton.textContent = '⏳ جاري التحميل...';
        fetchButton.disabled = true;
        postsContainer.innerHTML = '<div class="loading">⏳ جلب البيانات...</div>';

        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then(posts => {
                displayPosts(posts);
            })
            .catch(error => {
                console.error('GET error:', error);
                postsContainer.innerHTML = `<div class="error">❌ فشل الجلب: ${error.message}</div>`;
            })
            .finally(() => {
                fetchButton.textContent = '📥 جلب المقالات (GET)';
                fetchButton.disabled = false;
            });
    }

    // عرض المقالات في الحاوية
    function displayPosts(posts) {
        if (!posts || posts.length === 0) {
            postsContainer.innerHTML = '<div class="error">⚠️ لا توجد مقالات</div>';
            return;
        }
        let html = `<div class="counter">📊 تم جلب <strong>${posts.length}</strong> مقالة</div>`;
        posts.forEach(post => {
            html += `
                <div class="post-item">
                    <div class="post-title">📌 ${escapeHtml(post.title)}</div>
                    <div class="post-body">${escapeHtml(post.body)}</div>
                </div>
            `;
        });
        postsContainer.innerHTML = html;
    }

    // === 2. وظيفة إضافة مقال جديد (POST) ===
    function addNewPost() {
        const title = titleInput.value.trim();
        const body = bodyInput.value.trim();

        if (!title || !body) {
            showMessage('الرجاء ملء الحقول (العنوان والمحتوى)', 'error');
            return;
        }

        addButton.disabled = true;
        addButton.textContent = '⏳ جاري الإرسال...';
        showMessage('', ''); // مسح الرسائل السابقة

        const newPost = {
            title: title,
            body: body,
            userId: 1  // قيمة افتراضية مطلوبة من الـ API
        };

        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newPost)
        })
        .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.json();
        })
        .then(data => {
            // data هو الكائن الذي أعادته الـ API (مع id جديد)
            showMessage(`✅ تمت الإضافة بنجاح! ID: ${data.id}`, 'success');
            // تنظيف الحقول
            titleInput.value = '';
            bodyInput.value = '';
            // (اختياري) تحديث قائمة المقالات تلقائياً لرؤية المقال الجديد
            fetchAllPosts(); // يعيد جلب جميع المقالات (لاحظ أن JSONPlaceholder لا يحتفظ بالبيانات، لكنه يحاكي النجاح)
        })
        .catch(error => {
            console.error('POST error:', error);
            showMessage(`❌ فشل الإضافة: ${error.message}`, 'error');
        })
        .finally(() => {
            addButton.disabled = false;
            addButton.textContent = '➕ إرسال POST';
        });
    }

    // عرض رسالة مؤقتة أو دائمة أسفل نموذج الإضافة
    function showMessage(msg, type) {
        messageDiv.innerHTML = msg ? `<div class="message ${type}">${msg}</div>` : '';
        if (msg && type === 'success') {
            // إخفاء الرسالة بعد 3 ثوانٍ
            setTimeout(() => {
                if (messageDiv.innerHTML.includes(msg)) messageDiv.innerHTML = '';
            }, 3000);
        }
    }

    // === 3. دالة حماية XSS ===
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

    // === 4. ربط الأحداث ===
    fetchButton.addEventListener('click', fetchAllPosts);
    addButton.addEventListener('click', addNewPost);
});