// Navigation
document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.main-content section').forEach(sec => sec.style.display = 'none');
    document.querySelector(link.getAttribute('href')).style.display = 'block';
  });
});

// Tìm kiếm
function handleSearch(){
  const query = document.getElementById('searchInput').value;
  alert("Đang tìm kiếm: " + query);
}

// Chat
function sendMessage(){
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if(!msg) return;
  const win = document.getElementById('chatWindow');
  win.innerHTML += `<p><b>Bạn:</b> ${msg}</p>`;
  input.value = "";

  let response = "Tôi có thể giúp gì thêm?";
  if(msg.includes("hộ nghèo")){
    response = "Số liệu hộ nghèo 6 tháng đầu năm: 150 hộ.";
  }
  win.innerHTML += `<p><b>Trợ lý:</b> ${response}</p>`;
  win.scrollTop = win.scrollHeight;
}

// Voice API
let recognition;
function startVoice(){
  if(!('webkitSpeechRecognition' in window)) return alert("Trình duyệt không hỗ trợ");
  recognition = new webkitSpeechRecognition();
  recognition.lang = "vi-VN";
  recognition.onresult = e => {
    document.getElementById('chatInput').value = e.results[0][0].transcript;
    sendMessage();
  };
  recognition.start();
}