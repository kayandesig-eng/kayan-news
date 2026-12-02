(() => {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const status = document.getElementById("contactStatus");
  const button = document.getElementById("contactSubmitBtn");

  const setStatus = (text, state) => {
    status.textContent = text;
    status.dataset.state = state || "";
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      const name = firstInvalid && firstInvalid.name;
      const messages = {
        name: "يرجى كتابة اسمك.",
        email: "يرجى إدخال بريد إلكتروني صحيح.",
        message: "يرجى كتابة نص الرسالة."
      };
      setStatus(messages[name] || "يرجى استكمال الحقول المطلوبة.", "error");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    button.disabled = true;
    setStatus("جارٍ الإرسال...", "pending");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus("شكراً لك! تم استلام رسالتك وسيتواصل معك فريق كيان نيوز قريباً.", "success");
    } catch (error) {
      setStatus("تعذّر إرسال الرسالة حالياً. يرجى المحاولة مرة أخرى أو مراسلتنا عبر البريد الرسمي.", "error");
    } finally {
      button.disabled = false;
    }
  });
})();
