const welcomeBtn = document.getElementById("welcomeBtn");
const toast = document.getElementById("toast");

function showToast(text) {
  if (!toast) return;
  toast.textContent = text;
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 3200);
}

// Load voices with 2s timeout so we never hang
function loadVoices() {
  return new Promise((resolve) => {
    const v = speechSynthesis.getVoices();
    if (v.length) return resolve(v);
    const t = setTimeout(() => resolve([]), 2000);
    speechSynthesis.onvoiceschanged = () => {
      clearTimeout(t);
      resolve(speechSynthesis.getVoices());
    };
  });
}

let isSpeaking = false;

// Split text into short sentences so Chrome doesn't cut off long speech
function splitSentences(text) {
  return text
    .replace(/([.!؟،])\s+/g, "$1\n")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function speakArabic(text, onDone) {
  if (!window.speechSynthesis) {
    showToast("المتصفح لا يدعم الصوت.");
    return;
  }

  speechSynthesis.cancel();
  isSpeaking = true;

  const voices = await loadVoices();

  // أصوات المعلمة العربية المفضّلة (أنثوية)
  const femaleNames = ["hoda", "zeina", "laila", "maged", "fem", "female", "woman"];
  const arVoice =
    voices.find((v) => v.lang === "ar-SA" && femaleNames.some(n => v.name.toLowerCase().includes(n))) ||
    voices.find((v) => v.lang === "ar-EG" && femaleNames.some(n => v.name.toLowerCase().includes(n))) ||
    voices.find((v) => v.lang.startsWith("ar") && femaleNames.some(n => v.name.toLowerCase().includes(n))) ||
    voices.find((v) => v.name.toLowerCase().includes("hoda")) ||
    voices.find((v) => v.name.toLowerCase().includes("zeina")) ||
    voices.find((v) => v.lang === "ar-SA") ||
    voices.find((v) => v.lang.startsWith("ar")) ||
    null;

  const sentences = splitSentences(text);
  let i = 0;

  function next() {
    if (!isSpeaking || i >= sentences.length) {
      isSpeaking = false;
      if (onDone) onDone();
      return;
    }

    const utter = new SpeechSynthesisUtterance(sentences[i]);
    utter.lang = "ar-SA";
    utter.rate  = 0.82;
    utter.pitch = 1.25;   // أعلى قليلاً لصوت أنثوي
    if (arVoice) utter.voice = arVoice;

    utter.onend = () => { i++; next(); };
    utter.onerror = (e) => {
      if (e.error !== "interrupted") showToast("خطأ: " + e.error);
      isSpeaking = false;
      if (onDone) onDone();
    };

    speechSynthesis.speak(utter);
  }

  next();
}

function stopSpeaking() {
  isSpeaking = false;
  speechSynthesis.cancel();
}

// ── Welcome button ────────────────────────────────────────
if (welcomeBtn) {
  const originalLabel = welcomeBtn.textContent;

  welcomeBtn.addEventListener("click", () => {
    if (isSpeaking) {
      stopSpeaking();
      welcomeBtn.textContent = originalLabel;
      return;
    }

    const msg =
      "مرحباً! " +
      "أهلاً وسهلاً أبطال الصف الثاني! " +
      "اليوم سنبدأ معًا رحلة ممتعة في عالم العلوم. " +
      "حيث سنكتشف أشياء جديدة ومثيرة من حولنا. " +
      "هل أنتم مستعدون للملاحظة، والتفكير، وطرح الأسئلة، والتجربة؟ " +
      "في درس العلوم كل سؤال مهم، وكل اكتشاف يجعلنا نتعلم أكثر ونفهم العالم بشكل أفضل. " +
      "هيا نبدأ درسنا بحماس وفضول، ولنكن علماء صغارًا نستكشف ونتعلم معًا! " +
      "أتمنى لكم درسًا ممتعًا ومليئًا بالاكتشافات الرائعة.";

    welcomeBtn.textContent = "⏹ إيقاف الصوت";
    speakArabic(msg, () => {
      welcomeBtn.textContent = originalLabel;
    });
  });
}
