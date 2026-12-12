
/* =====================================
   LINGUALEARN - COMPLETE JAVASCRIPT
===================================== */

/* LANGUAGE CATALOGUE */
const languages = [
  ["English","🇬🇧","en","en-US"],
  ["Tamil","🇮🇳","ta","ta-IN"],
  ["Hindi","🇮🇳","hi","hi-IN"],
  ["Sanskrit","🇮🇳","sa","sa-IN"],
  ["Telugu","🇮🇳","te","te-IN"],
  ["Kannada","🇮🇳","kn","kn-IN"],
  ["Malayalam","🇮🇳","ml","ml-IN"],
  ["Marathi","🇮🇳","mr","mr-IN"],
  ["Gujarati","🇮🇳","gu","gu-IN"],
  ["Bengali","🇧🇩","bn","bn-IN"],
  ["Punjabi","🇮🇳","pa","pa-IN"],
  ["Urdu","🇵🇰","ur","ur-PK"],
  ["Nepali","🇳🇵","ne","ne-NP"],
  ["Odia","🇮🇳","or","or-IN"],
  ["Assamese","🇮🇳","as","as-IN"],
  ["Arabic","🇸🇦","ar","ar-SA"],
  ["Chinese (Simplified)","🇨🇳","zh-CN","zh-CN"],
  ["Chinese (Traditional)","🇹🇼","zh-TW","zh-TW"],
  ["Japanese","🇯🇵","ja","ja-JP"],
  ["Korean","🇰🇷","ko","ko-KR"],
  ["Spanish","🇪🇸","es","es-ES"],
  ["French","🇫🇷","fr","fr-FR"],
  ["German","🇩🇪","de","de-DE"],
  ["Italian","🇮🇹","it","it-IT"],
  ["Portuguese","🇵🇹","pt","pt-PT"],
  ["Brazilian Portuguese","🇧🇷","pt-BR","pt-BR"],
  ["Russian","🇷🇺","ru","ru-RU"],
  ["Ukrainian","🇺🇦","uk","uk-UA"],
  ["Dutch","🇳🇱","nl","nl-NL"],
  ["Swedish","🇸🇪","sv","sv-SE"],
  ["Norwegian","🇳🇴","no","nb-NO"],
  ["Danish","🇩🇰","da","da-DK"],
  ["Finnish","🇫🇮","fi","fi-FI"],
  ["Greek","🇬🇷","el","el-GR"],
  ["Turkish","🇹🇷","tr","tr-TR"],
  ["Persian","🇮🇷","fa","fa-IR"],
  ["Hebrew","🇮🇱","he","he-IL"],
  ["Thai","🇹🇭","th","th-TH"],
  ["Vietnamese","🇻🇳","vi","vi-VN"],
  ["Indonesian","🇮🇩","id","id-ID"],
  ["Malay","🇲🇾","ms","ms-MY"],
  ["Filipino","🇵🇭","tl","fil-PH"],
  ["Swahili","🇰🇪","sw","sw-KE"],
  ["Afrikaans","🇿🇦","af","af-ZA"],
  ["Zulu","🇿🇦","zu","zu-ZA"],
  ["Xhosa","🇿🇦","xh","xh-ZA"],
  ["Irish","🇮🇪","ga","ga-IE"],
  ["Welsh","🏴","cy","cy-GB"],
  ["Icelandic","🇮🇸","is","is-IS"],
  ["Polish","🇵🇱","pl","pl-PL"],
  ["Czech","🇨🇿","cs","cs-CZ"],
  ["Slovak","🇸🇰","sk","sk-SK"],
  ["Hungarian","🇭🇺","hu","hu-HU"],
  ["Romanian","🇷🇴","ro","ro-RO"],
  ["Bulgarian","🇧🇬","bg","bg-BG"],
  ["Serbian","🇷🇸","sr","sr-RS"],
  ["Croatian","🇭🇷","hr","hr-HR"],
  ["Slovenian","🇸🇮","sl","sl-SI"],
  ["Albanian","🇦🇱","sq","sq-AL"],
  ["Armenian","🇦🇲","hy","hy-AM"],
  ["Georgian","🇬🇪","ka","ka-GE"],
  ["Azerbaijani","🇦🇿","az","az-AZ"],
  ["Kazakh","🇰🇿","kk","kk-KZ"],
  ["Uzbek","🇺🇿","uz","uz-UZ"],
  ["Mongolian","🇲🇳","mn","mn-MN"],
  ["Burmese","🇲🇲","my","my-MM"],
  ["Khmer","🇰🇭","km","km-KH"],
  ["Lao","🇱🇦","lo","lo-LA"],
  ["Amharic","🇪🇹","am","am-ET"],
  ["Yoruba","🇳🇬","yo","yo-NG"],
  ["Igbo","🇳🇬","ig","ig-NG"],
  ["Hausa","🇳🇬","ha","ha-NG"],
  ["Somali","🇸🇴","so","so-SO"],
  ["Maori","🇳🇿","mi","mi-NZ"],
  ["Latin","🏛️","la","la"],
  ["Esperanto","🌍","eo","eo"],
  ["Maltese","🇲🇹","mt","mt-MT"],
  ["Yiddish","🌍","yi","yi"],
  ["Tibetan","🏔️","bo","bo"],
  ["Pashto","🌍","ps","ps"],
  ["Kurdish","🌍","ku","ku"],
  ["Tajik","🇹🇯","tg","tg"],
  ["Turkmen","🇹🇲","tk","tk"],
  ["Kyrgyz","🇰🇬","ky","ky"],
  ["Javanese","🇮🇩","jv","jv"],
  ["Sundanese","🇮🇩","su","su"],
  ["Cebuano","🇵🇭","ceb","ceb"],
  ["Haitian Creole","🇭🇹","ht","ht"],
  ["Galician","🇪🇸","gl","gl-ES"],
  ["Basque","🇪🇸","eu","eu-ES"],
  ["Catalan","🇪🇸","ca","ca-ES"],
  ["Luxembourgish","🇱🇺","lb","lb-LU"],
  ["Hawaiian","🇺🇸","haw","haw"]
].map(([name,flag,code,voice]) => ({name,flag,code,voice}));

/* STARTER LESSONS */
const lessons = {
  Tamil: {
    words: [
      ["வணக்கம்","Vanakkam","Hello"],
      ["நன்றி","Nandri","Thank you"],
      ["அன்பு","Anbu","Love"],
      ["தண்ணீர்","Thanneer","Water"],
      ["நண்பர்","Nanbar","Friend"],
      ["வீடு","Veedu","House"]
    ],
    sentences: [
      ["எப்படி இருக்கிறீர்கள்?","How are you?"],
      ["என் பெயர் ...","My name is ..."],
      ["நான் நன்றாக இருக்கிறேன்.","I am fine."]
    ]
  },
  Hindi: {
    words: [
      ["नमस्ते","Namaste","Hello"],
      ["धन्यवाद","Dhanyavaad","Thank you"],
      ["पानी","Paani","Water"],
      ["प्यार","Pyaar","Love"],
      ["दोस्त","Dost","Friend"]
    ],
    sentences: [
      ["आप कैसे हैं?","How are you?"],
      ["मेरा नाम ... है।","My name is ..."]
    ]
  },
  Sanskrit: {
    words: [
      ["नमस्ते","Namaste","Hello"],
      ["धन्यवादः","Dhanyavaadah","Thank you"],
      ["जलम्","Jalam","Water"],
      ["मित्रम्","Mitram","Friend"],
      ["प्रेम","Prema","Love"]
    ],
    sentences: [
      ["भवान् कथम् अस्ति?","How are you?"],
      ["मम नाम ... अस्ति।","My name is ..."]
    ]
  },
  Gujarati: {
    words: [
      ["નમસ્તે","Namaste","Hello"],
      ["આભાર","Aabhar","Thank you"],
      ["પાણી","Paani","Water"],
      ["મિત્ર","Mitra","Friend"],
      ["પ્રેમ","Prem","Love"]
    ],
    sentences: [
      ["તમે કેમ છો?","How are you?"],
      ["મારું નામ ... છે.","My name is ..."]
    ]
  },
  Kannada: {
    words: [
      ["ನಮಸ್ಕಾರ","Namaskara","Hello"],
      ["ಧನ್ಯವಾದಗಳು","Dhanyavadagalu","Thank you"],
      ["ನೀರು","Neeru","Water"],
      ["ಸ್ನೇಹಿತ","Snehita","Friend"],
      ["ಪ್ರೀತಿ","Preethi","Love"]
    ],
    sentences: [
      ["ನೀವು ಹೇಗಿದ್ದೀರಿ?","How are you?"],
      ["ನನ್ನ ಹೆಸರು ...","My name is ..."]
    ]
  },
  Marathi: {
    words: [
      ["नमस्कार","Namaskar","Hello"],
      ["धन्यवाद","Dhanyavaad","Thank you"],
      ["पाणी","Paani","Water"],
      ["मित्र","Mitra","Friend"],
      ["प्रेम","Prem","Love"]
    ],
    sentences: [
      ["तुम्ही कसे आहात?","How are you?"],
      ["माझे नाव ... आहे.","My name is ..."]
    ]
  },
  English: {
    words: [
      ["Hello","Hello","வணக்கம் / नमस्ते"],
      ["Thank you","Thank you","நன்றி"],
      ["Water","Water","தண்ணீர்"],
      ["Friend","Friend","நண்பர்"],
      ["Love","Love","அன்பு"]
    ],
    sentences: [
      ["How are you?","A friendly greeting."],
      ["My name is ...","Introducing yourself."]
    ]
  },
  French: {
    words: [
      ["Bonjour","Bon-zhoor","Hello"],
      ["Merci","Mehr-see","Thank you"],
      ["Eau","Oh","Water"],
      ["Ami","Ah-mee","Friend"],
      ["Amour","Ah-moor","Love"]
    ],
    sentences: [
      ["Comment allez-vous?","How are you?"],
      ["Je m'appelle ...","My name is ..."]
    ]
  },
  Spanish: {
    words: [
      ["Hola","Oh-la","Hello"],
      ["Gracias","Grah-see-as","Thank you"],
      ["Agua","Ah-gwa","Water"],
      ["Amigo","Ah-mee-go","Friend"],
      ["Amor","Ah-mor","Love"]
    ],
    sentences: [
      ["¿Cómo estás?","How are you?"],
      ["Me llamo ...","My name is ..."]
    ]
  },
  Japanese: {
    words: [
      ["こんにちは","Konnichiwa","Hello"],
      ["ありがとう","Arigatou","Thank you"],
      ["水","Mizu","Water"],
      ["友達","Tomodachi","Friend"],
      ["愛","Ai","Love"]
    ],
    sentences: [
      ["お元気ですか？","How are you?"],
      ["私の名前は...です。","My name is ..."]
    ]
  },
  Korean: {
    words: [
      ["안녕하세요","Annyeonghaseyo","Hello"],
      ["감사합니다","Gamsahamnida","Thank you"],
      ["물","Mul","Water"],
      ["친구","Chingu","Friend"],
      ["사랑","Sarang","Love"]
    ],
    sentences: [
      ["어떻게 지내세요?","How are you?"],
      ["제 이름은 ...입니다.","My name is ..."]
    ]
  },
  German: {
    words: [
      ["Hallo","Ha-lo","Hello"],
      ["Danke","Dan-keh","Thank you"],
      ["Wasser","Vas-ser","Water"],
      ["Freund","Froynt","Friend"],
      ["Liebe","Lee-beh","Love"]
    ],
    sentences: [
      ["Wie geht es dir?","How are you?"],
      ["Ich heiße ...","My name is ..."]
    ]
  },
  Arabic: {
    words: [
      ["مرحبا","Marhaba","Hello"],
      ["شكرا","Shukran","Thank you"],
      ["ماء","Maa","Water"],
      ["صديق","Sadeeq","Friend"],
      ["حب","Hubb","Love"]
    ],
    sentences: [
      ["كيف حالك؟","How are you?"],
      ["اسمي ...","My name is ..."]
    ]
  },
  "Chinese (Simplified)": {
    words: [
      ["你好","Nǐ hǎo","Hello"],
      ["谢谢","Xièxie","Thank you"],
      ["水","Shuǐ","Water"],
      ["朋友","Péngyou","Friend"],
      ["爱","Ài","Love"]
    ],
    sentences: [
      ["你好吗？","How are you?"],
      ["我的名字是...","My name is ..."]
    ]
  }
};

/* ACCOUNT + APP DATA */
let currentAccount = null;
let xp = 0;
let quizCount = 0;
let learned = [];
let quizQuestions = [];
let questionIndex = 0;
let score = 0;
let answered = false;
let audioContext;

/* ACCOUNT STORAGE */
function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem("linguaAccounts") || "{}");
  } catch {
    return {};
  }
}

function saveAccounts(accounts) {
  localStorage.setItem("linguaAccounts", JSON.stringify(accounts));
}

/* PASSWORD HASH FOR THIS LOCAL DEMO */
async function hashPassword(password) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error(
      "Password hashing needs a secure browser context. Open this project using VS Code Live Server or localhost."
    );
  }

  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);

  return Array.from(new Uint8Array(digest))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

/* STARTUP: SPLASH THEN LOGIN OR APP */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash").classList.add("hide");

    const signedInEmail = sessionStorage.getItem("linguaSignedIn");

    if (signedInEmail && getAccounts()[signedInEmail]) {
      enterApp(signedInEmail);
    } else {
      sessionStorage.removeItem("linguaSignedIn");
      showAuth();
    }
  }, 2600);
});

/* SHOW AUTH PAGE */
function showAuth() {
  document.getElementById("authPage").classList.remove("hidden");
  document.getElementById("app").classList.add("hidden");
  switchAuth("register");
}

/* SWITCH REGISTER / LOGIN */
function switchAuth(mode) {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  const registerTab = document.getElementById("registerTab");
  const loginTab = document.getElementById("loginTab");

  registerForm.classList.toggle("hidden", mode !== "register");
  loginForm.classList.toggle("hidden", mode !== "login");

  registerTab.classList.toggle("active", mode === "register");
  loginTab.classList.toggle("active", mode === "login");

  document.getElementById("registerMessage").textContent = "";
  document.getElementById("loginMessage").textContent = "";
}

/* REGISTER ACCOUNT */
async function registerAccount(event) {
  event.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim().toLowerCase();
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("confirmPassword").value;
  const message = document.getElementById("registerMessage");

  message.className = "auth-message";

  if (name.length < 2) {
    message.textContent = "Please enter a valid name.";
    message.classList.add("error");
    return;
  }

  if (password.length < 8) {
    message.textContent = "Your password must have at least 8 characters.";
    message.classList.add("error");
    return;
  }

  if (password !== confirm) {
    message.textContent = "Passwords do not match. Please try again.";
    message.classList.add("error");
    return;
  }

  const accounts = getAccounts();

  if (accounts[email]) {
    message.textContent = "This email already has an account. Please log in.";
    message.classList.add("error");
    return;
  }

  try {
    const passwordHash = await hashPassword(password);

    accounts[email] = {
      name,
      email,
      passwordHash,
      avatar: "🌟",
      xp: 0,
      quizCount: 0,
      learned: []
    };

    saveAccounts(accounts);
    sessionStorage.setItem("linguaSignedIn", email);

    message.textContent = "Account created! Opening your learning space...";
    message.classList.add("success");

    setTimeout(() => enterApp(email), 700);

  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
  }
}

/* LOGIN ACCOUNT */
async function loginAccount(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const message = document.getElementById("loginMessage");

  message.className = "auth-message";

  const accounts = getAccounts();
  const account = accounts[email];

  if (!account) {
    message.textContent = "Account not found. Please create an account first.";
    message.classList.add("error");
    return;
  }

  try {
    const passwordHash = await hashPassword(password);

    if (passwordHash !== account.passwordHash) {
      message.textContent = "Incorrect password. Please try again.";
      message.classList.add("error");
      return;
    }

    sessionStorage.setItem("linguaSignedIn", email);
    message.textContent = "Login successful! Welcome back.";
    message.classList.add("success");

    setTimeout(() => enterApp(email), 500);

  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
  }
}

/* LOAD ACCOUNT AND OPEN WEBSITE */
function enterApp(email) {
  const account = getAccounts()[email];

  if (!account) {
    sessionStorage.removeItem("linguaSignedIn");
    showAuth();
    return;
  }

  currentAccount = email;

  xp = Number(account.xp) || 0;
  quizCount = Number(account.quizCount) || 0;
  learned = Array.isArray(account.learned) ? account.learned : [];

  document.getElementById("authPage").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  populateSearchLanguages();
  renderLanguages();
  renderHomeLanguages();
  updateStats();
  updateDailyChallenge();
  showPage("homePage");
}

/* SAVE CURRENT ACCOUNT DATA */
function saveAccountData() {
  if (!currentAccount) return;

  const accounts = getAccounts();
  if (!accounts[currentAccount]) return;

  accounts[currentAccount].xp = xp;
  accounts[currentAccount].quizCount = quizCount;
  accounts[currentAccount].learned = learned;

  saveAccounts(accounts);
}

/* LOG OUT */
function logoutAccount() {
  const confirmLogout = confirm("Do you want to log out of LinguaLearn?");
  if (!confirmLogout) return;

  saveAccountData();
  sessionStorage.removeItem("linguaSignedIn");
  currentAccount = null;

  document.getElementById("app").classList.add("hidden");
  document.getElementById("authPage").classList.remove("hidden");

  document.getElementById("loginForm").reset();
  document.getElementById("registerForm").reset();

  switchAuth("login");
}

/* NAVIGATION */
function showPage(pageId, navButton) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const page = document.getElementById(pageId);
  if (page) page.classList.add("active");

  if (navButton) {
    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.remove("active");
    });
    navButton.classList.add("active");
  } else {
    const matchingNav = {
      homePage: 0,
      explorePage: 1,
      searchPage: 2,
      profilePage: 3
    };

    document.querySelectorAll(".nav-item").forEach((button, index) => {
      button.classList.toggle("active", matchingNav[pageId] === index);
    });
  }

  window.scrollTo({top: 0, behavior: "smooth"});
}

/* LANGUAGE CARDS */
function languageCardHTML(language) {
  return `
    <button class="language-card"
      onclick="openLesson('${escapeForJS(language.name)}')">
      <span class="language-flag">${language.flag}</span>
      <strong>${escapeHTML(language.name)}</strong>
      <small>Explore language →</small>
    </button>
  `;
}

function renderLanguages() {
  const grid = document.getElementById("languageGrid");
  const filter = document.getElementById("languageFilter");
  if (!grid) return;

  const search = filter ? filter.value.toLowerCase().trim() : "";

  const filtered = languages.filter(language =>
    language.name.toLowerCase().includes(search)
  );

  grid.innerHTML = filtered.map(languageCardHTML).join("");

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No language found. Try another name.</p>";
  }
}

function renderHomeLanguages() {
  const grid = document.getElementById("homeLanguages");
  if (!grid) return;

  const popular = [
    "Tamil", "English", "Hindi", "Spanish",
    "French", "Japanese", "Korean", "German"
  ];

  grid.innerHTML = languages
    .filter(language => popular.includes(language.name))
    .map(languageCardHTML)
    .join("");
}

/* OPEN LESSON */
function openLesson(languageName) {
  const language = languages.find(item => item.name === languageName);
  if (!language) return;

  if (!learned.includes(languageName)) {
    learned.push(languageName);
    saveAccountData();
  }

  const lesson = lessons[languageName];

  let wordsHTML = "";
  let sentencesHTML = "";

  if (lesson) {
    wordsHTML = lesson.words.map(word => `
      <div class="word-card">
        <div>
          <strong>${escapeHTML(word[0])}</strong>
          <small>${escapeHTML(word[1])} • Meaning: ${escapeHTML(word[2])}</small>
        </div>
        <button class="sound-btn"
          onclick="speakText('${escapeForJS(word[0])}', '${language.voice}')">🔊</button>
      </div>
    `).join("");

    sentencesHTML = lesson.sentences.map(sentence => `
      <div class="word-card">
        <div>
          <strong>${escapeHTML(sentence[0])}</strong>
          <small>${escapeHTML(sentence[1])}</small>
        </div>
        <button class="sound-btn"
          onclick="speakText('${escapeForJS(sentence[0])}', '${language.voice}')">🔊</button>
      </div>
    `).join("");
  } else {
    wordsHTML = `
      <div class="translation-result">
        Starter lessons for this language are not included yet.
        Use Search to try finding translations.
      </div>
    `;

    sentencesHTML = `
      <div class="translation-result">
        More verified words and sentences can be added to this lesson.
      </div>
    `;
  }

  document.getElementById("lessonContent").innerHTML = `
    <div class="lesson-header">
      <p class="eyebrow">YOUR LANGUAGE LESSON</p>
      <h1>${language.flag} ${escapeHTML(language.name)}</h1>
      <p>Learn new words and practise speaking.</p>
    </div>

    <div class="lesson-section">
      <h2>📚 Basic words</h2>
      ${wordsHTML}
    </div>

    <div class="lesson-section">
      <h2>💬 Useful sentences</h2>
      ${sentencesHTML}
    </div>

    <div class="tip-card">
      <span>🎧</span>
      <div>
        <h3>Pronunciation practice</h3>
        <p>Tap the speaker button to hear the word. Available voices depend on your browser.</p>
      </div>
    </div>
  `;

  updateStats();
  showPage("lessonPage");
}

/* SPEECH */
function speakText(text, voiceCode) {
  if (!("speechSynthesis" in window)) {
    alert("Speech audio is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voiceCode || "en-US";
  utterance.volume = 1;
  utterance.rate = 0.82;
  utterance.pitch = 1.12;

  const voices = window.speechSynthesis.getVoices();
  const matchingVoice = voices.find(voice =>
    voice.lang.toLowerCase() === utterance.lang.toLowerCase()
  );

  if (matchingVoice) utterance.voice = matchingVoice;

  window.speechSynthesis.speak(utterance);
}

/* SEARCH DROPDOWN */
function populateSearchLanguages() {
  const select = document.getElementById("searchLanguage");
  if (!select) return;

  select.innerHTML = languages.map(language => `
    <option value="${language.code}">
      ${language.flag} ${escapeHTML(language.name)}
    </option>
  `).join("");

  select.value = "ta";
}

/* TRANSLATION SEARCH */
async function translateWord() {
  const word = document.getElementById("wordSearch").value.trim();
  const target = document.getElementById("searchLanguage").value;
  const result = document.getElementById("translationResult");

  if (!word) {
    result.textContent = "Please enter a word first.";
    return;
  }

  if (target === "en") {
    result.innerHTML = `<strong>${escapeHTML(word)}</strong><p>English word entered.</p>`;
    speakText(word, "en-US");
    return;
  }

  result.textContent = "Finding your translation...";

  try {
    const url =
      "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(word) +
      "&langpair=en|" +
      encodeURIComponent(target);

    const response = await fetch(url);
    if (!response.ok) throw new Error("Translation service unavailable");

    const data = await response.json();
    const translated = data?.responseData?.translatedText;

    if (!translated) throw new Error("No translation returned");

    const language = languages.find(item => item.code === target);

    result.innerHTML = `
      <p class="eyebrow">TRANSLATION RESULT</p>
      <h2>${escapeHTML(translated)}</h2>
      <p>English: ${escapeHTML(word)}</p>
      <p>${language ? escapeHTML(language.name) : "Selected language"}</p>
      <button class="sound-btn" id="translationSpeak">🔊</button>
    `;

    document.getElementById("translationSpeak").addEventListener("click", () => {
      speakText(translated, language ? language.voice : target);
    });

  } catch (error) {
    result.textContent =
      "Sorry! Translation is unavailable right now. Check your internet connection or try another language.";
  }
}

/* SAFE TEXT HELPERS */
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function escapeForJS(value) {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/\n/g, " ");
}

/* PROFILE */
function saveName() {
  const name = document.getElementById("nameInput").value.trim();
  if (!name || !currentAccount) return;

  const accounts = getAccounts();
  accounts[currentAccount].name = name;
  saveAccounts(accounts);

  document.getElementById("profileName").textContent = name;
}

function chooseAvatar(avatar) {
  if (!currentAccount) return;

  const accounts = getAccounts();
  accounts[currentAccount].avatar = avatar;
  saveAccounts(accounts);

  document.getElementById("profileAvatar").textContent = avatar;
}

function updateStats() {
  if (!currentAccount) return;

  const account = getAccounts()[currentAccount];
  if (!account) return;

  document.getElementById("xp").textContent = xp;
  document.getElementById("profileXP").textContent = xp;
  document.getElementById("learnedCount").textContent = learned.length;
  document.getElementById("quizCount").textContent = quizCount;

  document.getElementById("profileName").textContent =
    account.name || "Language Learner";

  document.getElementById("profileEmail").textContent = account.email;
  document.getElementById("nameInput").value = account.name || "";

  document.getElementById("profileAvatar").textContent =
    account.avatar || "🌟";
}

/* QUIZ FEEDBACK SOUNDS */
function playFeedbackSound(correct) {
  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;
    if (!audioContext) audioContext = new AudioContextClass();

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const now = audioContext.currentTime;
    const notes = correct ? [660, 880, 1046] : [330, 220];

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = correct ? "triangle" : "sawtooth";
      oscillator.frequency.setValueAtTime(
        frequency, now + index * 0.13
      );

      gain.gain.setValueAtTime(0.0001, now + index * 0.13);
      gain.gain.exponentialRampToValueAtTime(
        0.22, now + index * 0.13 + 0.02
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001, now + index * 0.13 + 0.20
      );

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start(now + index * 0.13);
      oscillator.stop(now + index * 0.13 + 0.22);
    });
  } catch (error) {
    console.log("Audio feedback is unavailable.");
  }
}

/* DAILY QUIZ */
const quizBank = [
  {
    question: "What does 'வணக்கம்' mean?",
    options: ["Goodbye", "Hello", "Water", "Friend"],
    answer: "Hello"
  },
  {
    question: "What does 'Gracias' mean in Spanish?",
    options: ["Thank you", "Hello", "Love", "Friend"],
    answer: "Thank you"
  },
  {
    question: "What does '안녕하세요' mean in Korean?",
    options: ["Water", "Goodbye", "Hello", "Friend"],
    answer: "Hello"
  },
  {
    question: "What does 'Merci' mean in French?",
    options: ["Love", "Thank you", "House", "Friend"],
    answer: "Thank you"
  },
  {
    question: "What does 'पानी' mean in Hindi?",
    options: ["Water", "Friend", "Hello", "Love"],
    answer: "Water"
  },
  {
    question: "What does 'ありがとう' mean in Japanese?",
    options: ["Hello", "Thank you", "Water", "Friend"],
    answer: "Thank you"
  },
  {
    question: "What does 'Hola' mean in Spanish?",
    options: ["Hello", "Water", "Love", "Goodbye"],
    answer: "Hello"
  },
  {
    question: "What does 'நன்றி' mean in Tamil?",
    options: ["Friend", "Water", "Thank you", "House"],
    answer: "Thank you"
  },
  {
    question: "What does 'Danke' mean in German?",
    options: ["Hello", "Thank you", "Love", "Water"],
    answer: "Thank you"
  },
  {
    question: "What does '水' mean in Japanese?",
    options: ["Friend", "Love", "Water", "Hello"],
    answer: "Water"
  }
];

function startQuiz() {
  quizQuestions = [...quizBank]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  questionIndex = 0;
  score = 0;

  showPage("quizPage");
  displayQuestion();
}

function displayQuestion() {
  answered = false;

  const question = quizQuestions[questionIndex];

  document.getElementById("quizProgress").textContent =
    `Question ${questionIndex + 1} of ${quizQuestions.length}`;

  document.getElementById("progressBar").style.width =
    `${(questionIndex / quizQuestions.length) * 100}%`;

  document.getElementById("quizQuestion").textContent = question.question;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("nextQuestionBtn").classList.add("hidden");

  const options = [...question.options]
    .sort(() => Math.random() - 0.5);

  document.getElementById("quizOptions").innerHTML = options.map(option => `
    <button class="quiz-option"
      onclick="checkAnswer(this, '${escapeForJS(option)}')">
      ${escapeHTML(option)}
    </button>
  `).join("");
}

function checkAnswer(button, selected) {
  if (answered) return;
  answered = true;

  const question = quizQuestions[questionIndex];
  const buttons = document.querySelectorAll(".quiz-option");

  buttons.forEach(optionButton => {
    optionButton.disabled = true;

    if (optionButton.textContent.trim() === question.answer) {
      optionButton.classList.add("correct");
    }
  });

  const feedback = document.getElementById("quizFeedback");

  if (selected === question.answer) {
    score++;
    xp += 10;

    button.classList.add("correct");
    feedback.textContent = "🎉 Excellent! Correct answer! +10 XP";
    feedback.style.color = "#159b72";

    playFeedbackSound(true);
  } else {
    button.classList.add("wrong");
    feedback.textContent =
      `Not quite! The correct answer is: ${question.answer}`;
    feedback.style.color = "#ed4e70";

    playFeedbackSound(false);
  }

  saveAccountData();
  updateStats();

  document.getElementById("nextQuestionBtn").classList.remove("hidden");
}

function nextQuestion() {
  questionIndex++;

  if (questionIndex < quizQuestions.length) {
    displayQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  quizCount++;

  const total = quizQuestions.length;
  const accuracy = Math.round((score / total) * 100);
  const earnedXP = score * 10;

  let emoji = "💪";
  let message = "Keep practising! You are making progress.";

  if (score === total) {
    emoji = "🏆";
    message = "Perfect score! You did an amazing job!";
  } else if (score >= 3) {
    emoji = "🌟";
    message = "Great work! Keep learning every day!";
  }

  document.getElementById("progressBar").style.width = "100%";

  document.getElementById("quizResult").innerHTML = `
    <div class="result-emoji">${emoji}</div>
    <p class="eyebrow">DAILY QUIZ COMPLETED</p>
    <h1>${score === total ? "Perfect!" : "Well done!"}</h1>
    <p>${message}</p>

    <div class="score-circle">${score}/${total}</div>

    <div class="result-stats">
      <div><strong>${score}</strong><small>Correct answers</small></div>
      <div><strong>${total - score}</strong><small>Incorrect answers</small></div>
      <div><strong>${accuracy}%</strong><small>Accuracy</small></div>
    </div>

    <h2>⭐ You earned ${earnedXP} XP!</h2>
    <button class="primary-btn full-btn" onclick="showPage('homePage')">
      Back to home →
    </button>
    <button class="secondary-btn full-btn" onclick="startQuiz()">
      Try another quiz
    </button>
  `;

  quizCount++;
  quizCount = Math.max(1, quizCount);
  localStorage.setItem("linguaQuizDate", new Date().toDateString());

  saveAccountData();
  updateDailyChallenge();
  updateStats();
  showPage("quizResultPage");
}

/* DAILY CHALLENGE */
function updateDailyChallenge() {
  const completedDate = localStorage.getItem("linguaQuizDate");
  const today = new Date().toDateString();

  const title = document.getElementById("challengeTitle");
  const status = document.getElementById("challengeStatus");

  if (!title || !status) return;

  if (completedDate === today) {
    title.textContent = "Challenge completed! 🎉";
    status.textContent =
      "Amazing work! Come back tomorrow for another challenge.";
  } else {
    title.textContent = "Today's language challenge";
    status.textContent =
      "😤 Your daily challenge is waiting. Complete the quiz to earn XP!";
  }
}
