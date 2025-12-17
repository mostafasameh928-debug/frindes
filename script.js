import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";

// 🔴 ضَع بيانات Firebase الخاصة بك هنا
const firebaseConfig = {
    apiKey: "AIzaSy...",
    authDomain: "your-app.firebaseapp.com",
    databaseURL: "https://friendshub-d64b4-default-rtdb.firebaseio.com/",
    projectId: "your-app",
    storageBucket: "your-app.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const messagesRef = ref(database, "chat");

const nameInput = document.getElementById('user-name');
const msgInput = document.getElementById('msg-text');
const sendBtn = document.getElementById('send-btn');
const msgList = document.getElementById('message-list');
const themeBtn = document.getElementById('theme-btn');

// إرسال الرسالة
sendBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const text = msgInput.value.trim();

    if (name && text) {
        push(messagesRef, {
            sender: name,
            content: text,
            timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
        });
        msgInput.value = "";
    } else {
        alert("اكتب اسمك ورسالتك أولاً!");
    }
});

// استقبال الرسائل وتحديث الشاشة تلقائياً
onValue(messagesRef, (snapshot) => {
    msgList.innerHTML = "";
    if (snapshot.exists()) {
        const data = snapshot.val();
        Object.values(data).forEach(msg => {
            const div = document.createElement('div');
            div.className = 'msg-item';
            div.innerHTML = `
                <div style="font-size: 0.8rem; color: var(--accent); font-weight: bold;">${msg.sender}</div>
                <div>${msg.content}</div>
                <div style="font-size: 0.7rem; text-align: left; opacity: 0.6;">${msg.timestamp}</div>
            `;
            msgList.appendChild(div);
        });
        msgList.scrollTop = msgList.scrollHeight;
    } else {
        msgList.innerHTML = "<p style='text-align:center;'>لا توجد رسائل بعد.. كن أول من يرسل!</p>";
    }
});

// زر النمط الليلي
themeBtn.onclick = () => document.body.classList.toggle('dark-mode');

// عرض التاريخ
document.getElementById('date-display').innerText = new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });