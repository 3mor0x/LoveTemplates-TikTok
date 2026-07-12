// بيانات العميل القابلة للتعديل بسهولة للتحكم في تخصيص الموقع
const CONFIG = {
    correctPassword: "22",                  // الباسورد المطلوب لفتح الموقع
    anniversaryDate: "2023-02-14T00:00:00"  // تاريخ بداية العلاقة (السنة-الشهر-اليوم)
};

// وظيفة التحقق من الباسورد والدخول للموقع
function checkPassword() {
    const input = document.getElementById('password-input').value;
    const lockScreen = document.getElementById('lock-screen');
    const mainContent = document.getElementById('main-content');
    const errorText = document.getElementById('error-text');
    const audio = document.getElementById('bg-music');
    const playBtn = document.getElementById('play-button');
    const disc = document.getElementById('music-disc');

    if (input === CONFIG.correctPassword) {
        // إخفاء شاشة القفل أنيميشن شيك
        lockScreen.style.opacity = '0';
        lockScreen.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            lockScreen.style.display = 'none';
            // إظهار محتوى الموقع المطور
            mainContent.style.display = 'flex';
            setTimeout(() => {
                mainContent.style.opacity = '1';
            }, 50);
            
            // تشغيل الموسيقى المصرية الرومانسية تلقائياً
            audio.play().then(() => {
                playBtn.innerText = "⏸";
                disc.style.animationPlayState = "running";
            }).catch(err => {
                console.log("المتصفح يتطلب ضغطة يدية لتشغيل الصوت أول مرة.");
            });
            
            // تشغيل محرك حساب الأيام وتأثير سقوط القلوب الرومانسية
            setInterval(updateCounter, 1000);
            setInterval(createHeart, 350);
        }, 500);
    } else {
        errorText.style.display = 'block';
        document.getElementById('password-input').value = "";
    }
}

// محرك حساب الوقت التصاعدي بدقة متناهية بالثواني
function updateCounter() {
    const startDate = new Date(CONFIG.anniversaryDate);
    const now = new Date();
    const difference = now - startDate;

    // حساب الفروق الزمنية
    const seconds = Math.floor((difference / 1000) % 60);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const days = Math.floor((difference / (1000 * 60 * 60 * 24)) % 365);
    const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365));

    // حقن الأرقام داخل الستراكشر الخاص بالعداد
    document.getElementById('years').innerText = years;
    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('seconds').innerText = seconds;
}

// زر التحكم المطور لتشغيل وإيقاف الأغنية يدوياً في أي وقت
function toggleMusic() {
    const audio = document.getElementById('bg-music');
    const playBtn = document.getElementById('play-button');
    const disc = document.getElementById('music-disc');

    if (audio.paused) {
        audio.play();
        playBtn.innerText = "⏸";
        disc.style.animationPlayState = "running";
    } else {
        audio.pause();
        playBtn.innerText = "▶";
        disc.style.animationPlayState = "paused";
    }
}

// توليد قلوب عشوائية ملونة وثلاثية الأبعاد تتساقط ببطء في الخلفية
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-fall');
    
    // قائمة الأشكال الرومانسية المتساقطة
    const heartTypes = ['❤️', '💖', '✨', '💕', '🌸', '👑'];
    heart.innerText = heartTypes[Math.floor(Math.random() * heartTypes.length)];
    
    // إحداثيات وتوقيت عشوائي تماماً لكل عنصر متساقط
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2.5 + "s";
    heart.style.fontSize = Math.random() * 18 + 14 + "px";
    
    document.body.appendChild(heart);

    // تدمير العنصر تلقائياً بعد خروجه من الشاشة لتوفير رام الموبايل
    setTimeout(() => {
        heart.remove();
    }, 5500);
}