// script.js

// 1. 設定資料庫 (多國語言 + 溫暖格言)
const resources = {
    en: {
        greeting: "Hello, World!",
        btnText: "Read Aloud",
        quotes: [
            "Keep your face always toward the sunshine.",
            "Every day may not be good, but there is something good in every day.",
            "You are capable of amazing things."
        ],
        locale: "en-US"
    },
    zh: {
        greeting: "你好，世界！",
        btnText: "大聲朗讀",
        quotes: [
            "心中有光，慢食三餐。",
            "溫柔是對這世界最大的反擊。",
            "你被安穩地愛著，請大膽地向前走。"
        ],
        locale: "zh-TW"
    },
    ja: {
        greeting: "こんにちは、世界！",
        btnText: "読み上げ",
        quotes: [
            "明日もまた、いい日になる。",
            "一期一会を大切に。",
            "雨降って地固まる。"
        ],
        locale: "ja-JP"
    },
    fr: {
        greeting: "Bonjour le monde!",
        btnText: "Lire à haute voix",
        quotes: [
            "La vie est une fleur dont l'amour est le miel.",
            "Petit à petit, l'oiseau fait son nid.",
            "C'est la vie."
        ],
        locale: "fr-FR"
    }
};

let currentLang = 'zh'; // 預設語言

// 2. 初始化與事件監聽
document.addEventListener('DOMContentLoaded', () => {
    updateContent();
    startClock();
    
    document.getElementById('speakBtn').addEventListener('click', () => {
        speakText();
    });
});

// 3. 切換語言功能
function setLanguage(lang) {
    currentLang = lang;
    
    // 增加淡出淡入效果
    const content = document.querySelector('.content');
    content.style.opacity = '0';
    
    setTimeout(() => {
        updateContent();
        content.style.opacity = '1';
    }, 300);
}

// 4. 更新畫面內容
function updateContent() {
    const data = resources[currentLang];
    const greetingEl = document.getElementById('greeting');
    const quoteEl = document.getElementById('quote');
    const btnTextEl = document.getElementById('btnText');

    greetingEl.textContent = data.greeting;
    btnTextEl.textContent = data.btnText;
    
    // 隨機選取一句格言
    const randomQuote = data.quotes[Math.floor(Math.random() * data.quotes.length)];
    quoteEl.textContent = randomQuote;
}

// 5. 實時時鐘功能
function startClock() {
    const updateTime = () => {
        const now = new Date();
        document.getElementById('clock').textContent = now.toLocaleTimeString();
    };
    setInterval(updateTime, 1000);
    updateTime();
}

// 6. 強大功能：語音合成 (Text-to-Speech)
function speakText() {
    const data = resources[currentLang];
    
    // 檢查瀏覽器支援
    if ('speechSynthesis' in window) {
        // 停止之前的發音
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance();
        // 朗讀問候語 + 格言
        utterance.text = `${data.greeting} ... ${document.getElementById('quote').textContent}`;
        utterance.lang = data.locale;
        utterance.rate = 0.9; // 語速稍微放慢，感覺較溫柔
        utterance.pitch = 1.1; // 音調稍微提高，較輕快

        window.speechSynthesis.speak(utterance);
    } else {
        alert("Sorry, your browser doesn't support text-to-speech.");
    }
}