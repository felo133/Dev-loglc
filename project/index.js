document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. ميزة تأثير القائمة (Sticky Navbar Effect)
    // ==========================================
    const navbar = document.querySelector(".navbar");
    
    window.addEventListener("scroll", () => {
        // إذا نزل المستخدم في الصفحة أكتر من 50 بكسل
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(26, 17, 45, 0.95)"; // خلفية بنفسجية داكنة متناسقة مع الموقع
            navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
            navbar.style.transition = "all 0.4s ease"; // حركة ناعمة وسلسة أثناء التغيير
        } else {
            // يرجع شفاف وطبيعي لما يطلع فوق خالص
            navbar.style.background = "transparent";
            navbar.style.boxShadow = "none";
        }
    });

    // ==========================================
    // 2. نظام البحث الذكي عن الألعاب (Search System)
    // ==========================================
    const searchInput = document.querySelector(".search-box input");
    const searchBtn = document.querySelector(".btn-search");
    
    // جلب جميع كروت الألعاب من السكاشن المختلفة (Trending & Most Played)
    const allGameCards = document.querySelectorAll(".card, .game-item");

    function filterGames() {
        const searchTerm = searchInput.value.toLowerCase().trim();

        allGameCards.forEach(card => {
            // البحث عن اسم اللعبة في عنوان الكارت أو في النص البديل (alt) للصورة
            const gameTitleElement = card.querySelector("h3");
            const gameImgElement = card.querySelector("img");
            
            let gameTitle = "";
            if (gameTitleElement) {
                gameTitle = gameTitleElement.textContent.toLowerCase();
            } else if (gameImgElement && gameImgElement.getAttribute("alt")) {
                gameTitle = gameImgElement.getAttribute("alt").toLowerCase();
            }

            // لو الاسم يحتوي على الكلمة المكتوبة في البحث بيظهر، غير كده بيختفي
            if (gameTitle.includes(searchTerm)) {
                card.style.display = "";
                card.style.opacity = "1";
                card.style.transform = "scale(1)";
                card.style.transition = "all 0.3s ease";
            } else {
                card.style.opacity = "0";
                card.style.transform = "scale(0.9)";
                card.style.transition = "all 0.3s ease";
                // تأخير الإخفاء الفعلي ثواني بسيطة حتى ينتهي أنيميشن الاختفاء
                setTimeout(() => {
                    const currentSearch = searchInput.value.toLowerCase().trim();
                    if (!gameTitle.includes(currentSearch)) {
                        card.style.display = "none";
                    }
                }, 300);
            }
        });
    }

    // تشغيل الفلترة عند الضغط على زر SEARCH NOW
    if (searchBtn && searchInput) {
        searchBtn.addEventListener("click", (e) => {
            e.preventDefault(); // منع إعادة تحميل الصفحة الافتراضي
            filterGames();
        });

        // تشغيل الفلترة بمجرد الضغط على زر Enter أثناء الكتابة
        searchInput.addEventListener("keyup", (e) => {
            if (e.key === "Enter") {
                filterGames();
            }
        });
    }

    // ==========================================
    // 3. تأثير تفاعلي وجمالي عند الضغط على كروت الألعاب
    // ==========================================
    allGameCards.forEach(card => {
        card.style.cursor = "pointer";
        card.addEventListener("click", () => {
            const gameImg = card.querySelector("img");
            const gameName = gameImg ? gameImg.getAttribute("alt") : "Game";
                 
            // أنيميشن ومضة سريعة (Click Effect) للكارت عند الضغط عليه
            card.style.transform = "scale(0.95)";
            setTimeout(() => {
                card.style.transform = "";
            }, 150);
        });
    });
});