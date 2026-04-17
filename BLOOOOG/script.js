// 1. نظام النطق الصوتي
function speak(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(text);
        msg.lang = 'en-US';
        msg.rate = 0.85;
        window.speechSynthesis.speak(msg);
    }
}

// 2. التنقل بين المقدمة والمدونة
function enterBlog() {
    document.getElementById('welcomePage').classList.add('hide-welcome');
}

function showWelcome() {
    document.getElementById('welcomePage').classList.remove('hide-welcome');
}

// 3. نظام البحث الذكي
document.getElementById('blogSearch').addEventListener('keyup', function(e) {
    const term = e.target.value.toLowerCase();
    const articles = document.querySelectorAll('.blog-post');
    articles.forEach(article => {
        article.style.display = article.innerText.toLowerCase().includes(term) ? 'block' : 'none';
    });
});

// 4. أزرار الإعجاب وزر العودة للأعلى
window.onload = function() {
    // أزرار الإعجاب
    document.querySelectorAll('.share-section').forEach(section => {
        const btn = document.createElement('button');
        btn.innerHTML = '<i class="far fa-heart"></i> أعجبني';
        btn.style.cssText = "background:none; border:none; color:#ff6b35; cursor:pointer; padding:10px 0;";
        btn.onclick = function() {
            this.innerHTML = this.innerHTML.includes('far') ? '<i class="fas fa-heart"></i> تم الإعجاب' : '<i class="far fa-heart"></i> أعجبني';
        };
        section.appendChild(btn);
    });

    // زر العودة للأعلى (بشكل تلقائي)
    const topBtn = document.createElement('button');
    topBtn.innerHTML = '↑';
    topBtn.style.cssText = "position:fixed; bottom:20px; left:20px; width:45px; height:45px; background:#ff6b35; color:white; border:none; border-radius:50%; cursor:pointer; display:none; z-index:1000;";
    document.body.appendChild(topBtn);

    window.onscroll = () => { topBtn.style.display = window.scrollY > 400 ? 'block' : 'none'; };
    topBtn.onclick = () => window.scrollTo({top: 0, behavior: 'smooth'});
};