/* ============================================================
   script.js – الأكواد التفاعلية للموقع
   ============================================================ */

/* (1) إظهار/إخفاء قائمة التنقل على شاشات الموبايل */
const navToggle = document.getElementById('navToggle');
const mainNav   = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

/* (2) التحقق من صحة نموذج التواصل */
const form = document.getElementById('contactForm');

if (form) {

  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const statusBox    = document.getElementById('formStatus');

  function setError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  form.addEventListener('submit', function (event) {

    event.preventDefault();

    let isValid = true;

    const nameValue = nameInput.value.trim();
    if (nameValue.length < 3) {
      setError(nameInput, 'nameError', 'الرجاء إدخال الاسم (3 أحرف على الأقل).');
      isValid = false;
    } else {
      setError(nameInput, 'nameError', '');
    }

    const emailValue   = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {
      setError(emailInput, 'emailError', 'الرجاء إدخال بريد إلكتروني صحيح مثل name@example.com');
      isValid = false;
    } else {
      setError(emailInput, 'emailError', '');
    }

    const messageValue = messageInput.value.trim();
    if (messageValue.length < 10) {
      setError(messageInput, 'messageError', 'الرسالة قصيرة جداً (10 أحرف على الأقل).');
      isValid = false;
    } else {
      setError(messageInput, 'messageError', '');
    }

    if (isValid) {
      statusBox.style.display = 'block';
      statusBox.textContent   = 'تم إرسال رسالتك بنجاح، سنتواصل معك قريباً.';
      form.reset();
    }
  });
}