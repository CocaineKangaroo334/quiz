const TOTAL_SECONDS = 30 * 60;

const questions = [
  {
    topic: "מעבר חצייה",
    art: "crosswalk",
    question: "מה צריך נהג לעשות כאשר הולך רגל עומד ליד מעבר חצייה ומתכוון לחצות?",
    answers: ["להאט ולעצור כדי לאפשר לו לחצות בבטחה", "להאיץ כדי לעבור לפניו", "לצפור כדי שיזוז לאחור", "להמשיך כרגיל אם אין רמזור"],
    correct: 0
  },
  {
    topic: "חגורת בטיחות",
    art: "seatbelt",
    question: "מתי חובה לחגור חגורת בטיחות ברכב?",
    answers: ["בכל נסיעה, לכל נוסע, גם בעיר וגם מחוץ לעיר", "רק בכביש מהיר", "רק לנוסעים במושב הקדמי", "רק כשנוסעים מעל 80 קמ״ש"],
    correct: 0
  },
  {
    topic: "רמזור",
    art: "trafficLight",
    question: "מה משמעות אור צהוב ברמזור?",
    answers: ["להתכונן לעצירה ולעצור אם אפשר בבטחה", "להאיץ לפני שהאור מתחלף", "מותר לפנות ימינה תמיד", "אין לו משמעות לנהגים"],
    correct: 0
  },
  {
    topic: "טלפון נייד",
    art: "phone",
    question: "מהי ההתנהגות הבטוחה ביותר לגבי שימוש בטלפון בזמן נהיגה?",
    answers: ["להימנע משימוש ולהתעסק בו רק לאחר עצירה בטוחה", "לקרוא הודעות רק ברמזור אדום", "להחזיק את הטלפון נמוך כדי שלא יראו", "לכתוב הודעה קצרה אם הכביש פנוי"],
    correct: 0
  },
  {
    topic: "מרחק שמירה",
    art: "distance",
    question: "למה חשוב לשמור מרחק מהרכב שלפניך?",
    answers: ["כדי שיהיה מספיק זמן להגיב ולעצור", "כדי לחסוך בדלק", "כדי למנוע מהרכב מאחור לעקוף", "כדי לנסוע מהר יותר"],
    correct: 0
  },
  {
    topic: "קסדה",
    art: "helmet",
    question: "מה חובה לעשות ברכיבה על אופניים חשמליים או קורקינט חשמלי?",
    answers: ["לחבוש קסדה ולרכוב לפי כללי התנועה", "לרכוב רק על המדרכה בכל מצב", "להחזיק טלפון ביד כדי לנווט", "להרכיב נוסע נוסף תמיד"],
    correct: 0
  },
  {
    topic: "עצור",
    art: "stop",
    question: "מה צריך לעשות בתמרור עצור?",
    answers: ["לעצור עצירה מלאה ולתת זכות קדימה לפי הצורך", "להאט בלבד אם אין רכב", "לעצור רק אם יש שוטר", "להמשיך אם אתה בכביש ראשי"],
    correct: 0
  },
  {
    topic: "זכות קדימה",
    art: "junction",
    question: "בכניסה לצומת ללא רמזור, מה הדבר החשוב ביותר לעשות?",
    answers: ["להאט, לבדוק את כל הכיוונים ולתת זכות קדימה לפי התמרורים והחוק", "להיכנס במהירות כדי לא לעכב", "להסתכל רק שמאלה", "לסמוך על הנהגים האחרים שיעצרו"],
    correct: 0
  },
  {
    topic: "ראות בלילה",
    art: "night",
    question: "מה מומלץ לעשות בנהיגה בלילה?",
    answers: ["להאט, להדליק אורות מתאימים ולשמור מרחק גדול יותר", "לנהוג עם אורות גבוהים מול כל רכב", "לכבות אורות בעיר", "להתקרב לרכב שלפניך כדי לראות טוב יותר"],
    correct: 0
  },
  {
    topic: "ילדים בדרך",
    art: "school",
    question: "כיצד יש לנהוג ליד בית ספר או גן ילדים?",
    answers: ["להאט מאוד ולהיות מוכנים לעצירה פתאומית", "לצפור כדי שילדים יפנו את הדרך", "לנסוע מהר לפני שההפסקה מתחילה", "לעקוף רכבים שעוצרים ליד שער בית הספר"],
    correct: 0
  },
  {
    topic: "תחבורה ציבורית",
    art: "bus",
    question: "אוטובוס עוצר בתחנה וילדים יורדים ממנו. מה נכון לעשות?",
    answers: ["להאט ולצפות שילדים עלולים לחצות מאחורי או לפני האוטובוס", "לעקוף מיד כי האוטובוס עומד", "לנסוע בצמוד לאוטובוס", "לצפור כדי שהילדים יחכו"],
    correct: 0
  },
  {
    topic: "מהירות",
    art: "speed",
    question: "איך יש להתאים מהירות נסיעה?",
    answers: ["לפי החוק, תנאי הדרך, מזג האוויר, התנועה והראות", "לפי מצב הרוח של הנהג", "רק לפי הרכב שלפניך", "תמיד למהירות המקסימלית המותרת"],
    correct: 0
  },
  {
    topic: "גשם",
    art: "rain",
    question: "מה נכון לעשות בזמן גשם וכביש רטוב?",
    answers: ["להאט, להגדיל מרחק ולבלום בעדינות", "לבלום בחוזקה בכל האטה", "להאיץ כדי לעבור שלוליות", "לכבות אורות כדי לא לסנוור"],
    correct: 0
  },
  {
    topic: "עקיפה",
    art: "overtake",
    question: "מתי אסור לבצע עקיפה?",
    answers: ["כאשר אין שדה ראייה מספיק או שהעקיפה מסכנת משתמשי דרך", "כאשר הכביש יבש", "כאשר הרכב מלפנים איטי", "כאשר יש שני נתיבים באותו כיוון"],
    correct: 0
  },
  {
    topic: "נהיגה בעייפות",
    art: "fatigue",
    question: "מה צריך לעשות אם מרגישים עייפות בזמן נהיגה?",
    answers: ["לעצור במקום בטוח, לנוח ולהמשיך רק כשערניים", "לפתוח חלון ולהמשיך בכל מקרה", "להגביר מוזיקה כדי להתעורר", "לנסוע מהר כדי להגיע לפני שנרדמים"],
    correct: 0
  },
  {
    topic: "הולכי רגל",
    art: "pedestrian",
    question: "מה נכון להולך רגל לעשות לפני חציית כביש?",
    answers: ["לעצור, להסתכל לכל הכיוונים ולחצות רק כשבטוח", "לחצות אם הוא ממהר", "להסתכל רק לכיוון אחד", "לסמוך על הנהגים שיעצרו תמיד"],
    correct: 0
  },
  {
    topic: "אופניים",
    art: "bike",
    question: "איפה נכון לרכוב על אופניים כשיש שביל אופניים מסומן?",
    answers: ["בשביל האופניים", "במרכז הכביש", "על המדרכה בין הולכי הרגל", "בנתיב הנגדי כדי לראות רכבים"],
    correct: 0
  },
  {
    topic: "מעגל תנועה",
    art: "roundabout",
    question: "מי מקבל זכות קדימה בכניסה למעגל תנועה?",
    answers: ["הרכב שכבר נמצא במעגל, אלא אם סומן אחרת", "הרכב שנכנס במהירות גבוהה יותר", "הרכב הגדול יותר", "כל מי שמגיע מימין תמיד"],
    correct: 0
  },
  {
    topic: "אמבולנס",
    art: "emergency",
    question: "מה עושים כששומעים רכב חירום עם סירנה מתקרב?",
    answers: ["מפנים דרך בזהירות, בלי לסכן אחרים", "עוצרים באמצע הנתיב מיד", "נוסעים אחריו כדי להתקדם מהר", "מתעלמים אם לא רואים אותו"],
    correct: 0
  },
  {
    topic: "סימון כביש",
    art: "lane",
    question: "מה משמעות קו הפרדה רצוף בכביש?",
    answers: ["אסור לחצות אותו לצורך עקיפה או מעבר נתיב, אלא לפי החוק והסימון", "מותר לעקוף אם אין משטרה", "הוא מיועד רק למשאיות", "אין לו משמעות בלילה"],
    correct: 0
  },
  {
    topic: "מושב בטיחות",
    art: "childSeat",
    question: "כיצד יש להסיע ילד קטן ברכב?",
    answers: ["במושב בטיחות מתאים לגילו, למשקלו ולגובהו", "על ברכי מבוגר במושב האחורי", "עם חגורת מבוגר בלבד בכל גיל", "במושב הקדמי בלי הגבלה"],
    correct: 0
  },
  {
    topic: "שדה ראייה",
    art: "visibility",
    question: "לפני יציאה מחניה או מחצר, מה חשוב לעשות?",
    answers: ["להתקדם לאט ולוודא שאין הולכי רגל, רוכבים או כלי רכב", "לצאת מהר כדי להשתלב", "להסתכל רק במראה אחת", "להפעיל אורות גבוהים במקום לבדוק"],
    correct: 0
  },
  {
    topic: "אלכוהול",
    art: "alcohol",
    question: "מה נכון לגבי נהיגה לאחר שתיית אלכוהול?",
    answers: ["לא נוהגים לאחר שתיית אלכוהול", "מותר אם מרגישים בסדר", "מותר לאחר קפה חזק", "מותר אם נוסעים לאט"],
    correct: 0
  },
  {
    topic: "איתות",
    art: "signal",
    question: "מתי צריך לאותת?",
    answers: ["לפני פנייה, מעבר נתיב, יציאה מחניה או עצירה בצד", "רק כשיש רכב מאחור", "רק בכביש מהיר", "רק אם שוטר נמצא בסביבה"],
    correct: 0
  },
  {
    topic: "מדרכה",
    art: "sidewalk",
    question: "מה תפקיד המדרכה?",
    answers: ["מעבר בטוח להולכי רגל", "נתיב עקיפה לרכב פרטי", "מקום נסיעה קבוע לאופנועים", "חניה חופשית בכל זמן"],
    correct: 0
  },
  {
    topic: "חצייה בטוחה",
    art: "crosswalk",
    question: "מה על ילד לעשות כשכדור מתגלגל לכביש?",
    answers: ["לעצור ולא לרוץ לכביש; לבקש ממבוגר עזרה אם צריך", "לרוץ מהר להביא אותו", "לסמן לרכבים לעצור ולהיכנס לכביש", "לחצות בלי לבדוק אם הכדור קרוב"],
    correct: 0
  },
  {
    topic: "תחזוקת רכב",
    art: "carCheck",
    question: "מדוע חשוב לבדוק לחץ אוויר בצמיגים?",
    answers: ["כדי לשפר אחיזה, בלימה ובטיחות הנסיעה", "כדי שהרכב יהיה רועש יותר", "כדי לבטל צורך בחגורות בטיחות", "כדי לנסוע בכל מהירות"],
    correct: 0
  },
  {
    topic: "נתיב נסיעה",
    art: "lane",
    question: "מה נכון לעשות לפני מעבר נתיב?",
    answers: ["להסתכל במראות, לבדוק שטח מת, לאותת ולעבור רק כשבטוח", "לעבור מיד אם הנתיב נראה פנוי מלפנים", "לאותת אחרי המעבר", "להסתכל רק במראה הפנימית"],
    correct: 0
  },
  {
    topic: "רכבת קלה",
    art: "tram",
    question: "כיצד יש להתנהג ליד מסילת רכבת קלה או מעבר רכבת?",
    answers: ["להישמע לרמזורים ולמחסומים, לעצור כשצריך ולא לחצות באור אדום", "לחצות מהר לפני שהרכבת מגיעה", "לעמוד על המסילה אם יש פקק", "להתעלם מצלצול אזהרה אם לא רואים רכבת"],
    correct: 0
  },
  {
    topic: "אחריות אישית",
    art: "community",
    question: "מהי דוגמה להתנהגות אחראית בדרך?",
    answers: ["להיות סבלני, לציית לחוקים ולכבד את כל משתמשי הדרך", "להתחרות עם נהגים אחרים", "לצפור בכל עיכוב קטן", "להתעלם מהולכי רגל כי הם איטיים"],
    correct: 0
  }
];

const state = {
  current: 0,
  answers: Array(questions.length).fill(null),
  secondsLeft: TOTAL_SECONDS,
  timerId: null,
  startedAt: null,
  guideRead: false
};

const screens = {
  home: document.querySelector("#home-screen"),
  guide: document.querySelector("#guide-screen"),
  quiz: document.querySelector("#quiz-screen"),
  results: document.querySelector("#results-screen")
};

const startBtn = document.querySelector("#start-btn");
const guideBtn = document.querySelector("#guide-btn");
const acceptGuideBtn = document.querySelector("#accept-guide-btn");
const backHomeBtn = document.querySelector("#back-home-btn");
const lockedNote = document.querySelector("#locked-note");
const questionNumber = document.querySelector("#question-number");
const questionTopic = document.querySelector("#question-topic");
const questionText = document.querySelector("#question-text");
const answersEl = document.querySelector("#answers");
const questionDots = document.querySelector("#question-dots");
const answeredCount = document.querySelector("#answered-count");
const timerEl = document.querySelector("#timer");
const timerCard = document.querySelector(".timer-card");
const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");
const finishBtn = document.querySelector("#finish-btn");
const restartBtn = document.querySelector("#restart-btn");
const resultsHomeBtn = document.querySelector("#results-home-btn");

function shuffleAnswers(items, correctIndex) {
  const mapped = items.map((text, index) => ({ text, originalIndex: index }));
  for (let i = mapped.length - 1; i > 0; i -= 1) {
    const j = Math.floor(((i + 1) * 9301 + 49297 + items.join("").length) % (i + 1));
    [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
  }
  return {
    answers: mapped.map((item) => item.text),
    correct: mapped.findIndex((item) => item.originalIndex === correctIndex)
  };
}

const quiz = questions.map((question) => {
  const shuffled = shuffleAnswers(question.answers, question.correct);
  return { ...question, answers: shuffled.answers, correct: shuffled.correct };
});

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo(0, 0);
}

function updateGuideLock() {
  startBtn.disabled = !state.guideRead;
  lockedNote.textContent = state.guideRead
    ? "המדריך נקרא. אפשר להתחיל את המבחן כשמוכנים."
    : "כדי להתחיל צריך לקרוא את המדריך ולאשר שהכללים ברורים.";
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function createDots() {
  questionDots.innerHTML = "";
  quiz.forEach((_, index) => {
    const button = document.createElement("button");
    button.className = "question-dot";
    button.type = "button";
    button.textContent = index + 1;
    button.setAttribute("aria-label", `עבור לשאלה ${index + 1}`);
    button.addEventListener("click", () => {
      state.current = index;
      renderQuestion();
    });
    questionDots.append(button);
  });
}

function renderProgress() {
  const answered = state.answers.filter((answer) => answer !== null).length;
  answeredCount.textContent = answered;
  [...questionDots.children].forEach((dot, index) => {
    dot.classList.toggle("current", index === state.current);
    dot.classList.toggle("answered", state.answers[index] !== null);
  });
}

function renderQuestion() {
  const item = quiz[state.current];
  questionNumber.textContent = state.current + 1;
  questionTopic.textContent = item.topic;
  questionText.textContent = item.question;
  answersEl.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.textContent = answer;
    button.classList.toggle("selected", state.answers[state.current] === index);
    button.addEventListener("click", () => {
      state.answers[state.current] = index;
      renderQuestion();
      if (state.answers.every((answer) => answer !== null)) {
        setTimeout(finishQuiz, 350);
      }
    });
    answersEl.append(button);
  });
  prevBtn.disabled = state.current === 0;
  nextBtn.textContent = state.current === quiz.length - 1 ? "לשאלה הראשונה" : "הבא";
  renderProgress();
  drawQuestionArt(item.art, item.topic);
}

function startTimer() {
  clearInterval(state.timerId);
  state.startedAt = Date.now();
  state.secondsLeft = TOTAL_SECONDS;
  timerEl.textContent = formatTime(state.secondsLeft);
  timerCard.classList.remove("warning");
  state.timerId = setInterval(() => {
    state.secondsLeft -= 1;
    timerEl.textContent = formatTime(Math.max(0, state.secondsLeft));
    timerCard.classList.toggle("warning", state.secondsLeft <= 300);
    if (state.secondsLeft <= 0) {
      finishQuiz();
    }
  }, 1000);
}

function startQuiz() {
  state.current = 0;
  state.answers = Array(quiz.length).fill(null);
  createDots();
  showScreen("quiz");
  renderQuestion();
  startTimer();
}

function finishQuiz() {
  clearInterval(state.timerId);
  const correctCount = quiz.reduce((count, item, index) => {
    return count + (state.answers[index] === item.correct ? 1 : 0);
  }, 0);
  const usedSeconds = TOTAL_SECONDS - Math.max(0, state.secondsLeft);
  const percent = Math.round((correctCount / quiz.length) * 100);
  document.querySelector("#score-text").textContent = `${correctCount}/30`;
  document.querySelector("#percent-text").textContent = `${percent}%`;
  document.querySelector("#right-count").textContent = correctCount;
  document.querySelector("#wrong-count").textContent = quiz.length - correctCount;
  document.querySelector("#time-used").textContent = formatTime(usedSeconds);
  document.querySelector("#result-message").textContent =
    percent >= 85
      ? "עבודה מצוינת. הידע שלך בזהירות בדרכים חזק וברור."
      : percent >= 70
        ? "תוצאה טובה. כדאי לעבור על השאלות שסומנו כשגויות ולחזק נקודות קטנות."
        : "יש עוד מה לתרגל. הסיכום למטה יעזור להבין בדיוק איפה לשפר.";
  renderReview();
  showScreen("results");
}

function renderReview() {
  const reviewList = document.querySelector("#review-list");
  reviewList.innerHTML = "";
  quiz.forEach((item, index) => {
    const selected = state.answers[index];
    const isCorrect = selected === item.correct;
    const article = document.createElement("article");
    article.className = `review-item ${isCorrect ? "correct" : "wrong"}`;
    const userAnswer = selected === null ? "לא נענתה" : item.answers[selected];
    article.innerHTML = `
      <h3>${index + 1}. ${item.question}</h3>
      <p><strong>הבחירה שלך:</strong> ${userAnswer}</p>
      <p><strong>התשובה הנכונה:</strong> ${item.answers[item.correct]}</p>
    `;
    reviewList.append(article);
  });
}

function drawRoadBase(ctx, width, height, sky = "#bfe1f0") {
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#8ccf91";
  ctx.fillRect(0, height * 0.58, width, height * 0.42);
  ctx.fillStyle = "#2f3b4b";
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(width, height);
  ctx.lineTo(width * 0.64, height * 0.48);
  ctx.lineTo(width * 0.36, height * 0.48);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#f6d04d";
  ctx.lineWidth = 8;
  ctx.setLineDash([32, 24]);
  ctx.beginPath();
  ctx.moveTo(width * 0.5, height);
  ctx.lineTo(width * 0.5, height * 0.5);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawCar(ctx, x, y, scale, color = "#176b87") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.fillRect(-68, -28, 136, 45);
  ctx.beginPath();
  ctx.moveTo(-42, -28);
  ctx.lineTo(-20, -58);
  ctx.lineTo(34, -58);
  ctx.lineTo(60, -28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#d8f1fb";
  ctx.fillRect(-15, -51, 22, 20);
  ctx.fillRect(15, -51, 22, 20);
  ctx.fillStyle = "#111827";
  ctx.beginPath();
  ctx.arc(-42, 20, 18, 0, Math.PI * 2);
  ctx.arc(45, 20, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f9fafb";
  ctx.beginPath();
  ctx.arc(-42, 20, 7, 0, Math.PI * 2);
  ctx.arc(45, 20, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPerson(ctx, x, y, scale, color = "#1f2937") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#f1b983";
  ctx.beginPath();
  ctx.arc(0, -46, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(0, 18);
  ctx.moveTo(0, -8);
  ctx.lineTo(-24, 8);
  ctx.moveTo(0, -4);
  ctx.lineTo(25, -20);
  ctx.moveTo(0, 18);
  ctx.lineTo(-20, 55);
  ctx.moveTo(0, 18);
  ctx.lineTo(23, 55);
  ctx.stroke();
  ctx.restore();
}

function drawQuestionArt(kind, topic) {
  const canvas = document.querySelector("#question-canvas");
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  drawRoadBase(ctx, width, height);
  drawSceneByKind(ctx, width, height, kind);
  drawLabel(ctx, topic, width, height);
}

function drawHero() {
  const canvas = document.querySelector("#hero-canvas");
  const ctx = canvas.getContext("2d");
  drawRoadBase(ctx, canvas.width, canvas.height, "#c8e7f3");
  drawCar(ctx, 220, 360, 1.05, "#176b87");
  drawPerson(ctx, 510, 320, 1.15, "#0f5132");
  drawTrafficLight(ctx, 590, 145, 1.2);
  drawCrosswalk(ctx, 360, 410, 1.25);
  drawSign(ctx, 120, 145, "זהירות", "#e7a21a");
}

function drawSceneByKind(ctx, width, height, kind) {
  const centerX = width / 2;
  if (["crosswalk", "pedestrian", "school", "sidewalk"].includes(kind)) {
    drawCrosswalk(ctx, centerX, height * 0.78, 1);
    drawPerson(ctx, centerX - 120, height * 0.64, 1, "#0f5132");
    drawCar(ctx, centerX + 150, height * 0.73, 0.7, "#176b87");
  } else if (kind === "trafficLight") {
    drawTrafficLight(ctx, centerX, height * 0.36, 1.35);
    drawCar(ctx, centerX - 160, height * 0.75, 0.78, "#176b87");
  } else if (kind === "seatbelt" || kind === "childSeat") {
    drawCar(ctx, centerX, height * 0.72, 1.15, "#176b87");
    drawBelt(ctx, centerX, height * 0.38);
  } else if (kind === "phone") {
    drawCar(ctx, centerX - 110, height * 0.74, 0.86, "#176b87");
    drawPhone(ctx, centerX + 150, height * 0.44, 1);
  } else if (kind === "distance") {
    drawCar(ctx, centerX - 150, height * 0.74, 0.72, "#176b87");
    drawCar(ctx, centerX + 120, height * 0.69, 0.62, "#c43d3d");
    drawArrow(ctx, centerX - 35, height * 0.7, 110);
  } else if (kind === "helmet" || kind === "bike") {
    drawBike(ctx, centerX, height * 0.72, 1.15);
  } else if (kind === "stop") {
    drawSign(ctx, centerX, height * 0.38, "עצור", "#c43d3d");
    drawCar(ctx, centerX - 160, height * 0.74, 0.75, "#176b87");
  } else if (kind === "junction") {
    drawJunction(ctx, width, height);
  } else if (kind === "night") {
    drawRoadBase(ctx, width, height, "#172337");
    drawMoon(ctx, width * 0.2, height * 0.22);
    drawCar(ctx, centerX, height * 0.75, 0.86, "#176b87");
  } else if (kind === "bus") {
    drawBus(ctx, centerX, height * 0.7);
    drawPerson(ctx, centerX - 170, height * 0.66, 0.75, "#0f5132");
  } else if (kind === "speed") {
    drawSpeedometer(ctx, centerX, height * 0.45);
  } else if (kind === "rain") {
    drawRoadBase(ctx, width, height, "#9fb6c9");
    drawRain(ctx, width, height);
    drawCar(ctx, centerX, height * 0.75, 0.9, "#176b87");
  } else if (kind === "overtake" || kind === "lane" || kind === "signal") {
    drawCar(ctx, centerX - 120, height * 0.73, 0.72, "#176b87");
    drawCar(ctx, centerX + 130, height * 0.68, 0.62, "#c43d3d");
    drawTurnSignal(ctx, centerX - 210, height * 0.6);
  } else if (kind === "fatigue") {
    drawCar(ctx, centerX, height * 0.74, 0.95, "#176b87");
    drawSleep(ctx, centerX + 135, height * 0.28);
  } else if (kind === "roundabout") {
    drawRoundabout(ctx, centerX, height * 0.62);
  } else if (kind === "emergency") {
    drawAmbulance(ctx, centerX, height * 0.72);
  } else if (kind === "visibility" || kind === "carCheck") {
    drawCar(ctx, centerX, height * 0.72, 1, "#176b87");
    drawMagnifier(ctx, centerX + 150, height * 0.35);
  } else if (kind === "alcohol") {
    drawNoAlcohol(ctx, centerX, height * 0.48);
    drawCar(ctx, centerX - 170, height * 0.75, 0.72, "#176b87");
  } else if (kind === "tram") {
    drawTram(ctx, centerX, height * 0.66);
  } else {
    drawCommunity(ctx, centerX, height * 0.58);
  }
}

function drawLabel(ctx, text, width, height) {
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.fillRect(width - 240, 20, 210, 48);
  ctx.fillStyle = "#152033";
  ctx.font = "bold 25px Arial";
  ctx.textAlign = "right";
  ctx.fillText(text, width - 50, 52);
}

function drawCrosswalk(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#f8fafc";
  for (let i = -3; i <= 3; i += 1) {
    ctx.fillRect(i * 32 - 12, -78, 24, 156);
  }
  ctx.restore();
}

function drawTrafficLight(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(-28, -66, 56, 132);
  ["#c43d3d", "#e7a21a", "#17835b"].forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, -40 + index * 42, 15, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillRect(-5, 66, 10, 82);
  ctx.restore();
}

function drawSign(ctx, x, y, text, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#2f3b4b";
  ctx.fillRect(-5, 42, 10, 115);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = Math.PI / 8 + (i * Math.PI) / 4;
    const radius = 58;
    ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 25px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

function drawBelt(ctx, x, y) {
  ctx.strokeStyle = "#c43d3d";
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 80, y - 70);
  ctx.lineTo(x + 80, y + 80);
  ctx.stroke();
}

function drawPhone(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#111827";
  ctx.fillRect(-42, -70, 84, 140);
  ctx.fillStyle = "#d8f1fb";
  ctx.fillRect(-32, -52, 64, 98);
  ctx.strokeStyle = "#c43d3d";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(0, 0, 85, 0, Math.PI * 2);
  ctx.moveTo(-58, 58);
  ctx.lineTo(58, -58);
  ctx.stroke();
  ctx.restore();
}

function drawArrow(ctx, x, y, length) {
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - length / 2, y);
  ctx.lineTo(x + length / 2, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - length / 2 + 18, y - 12);
  ctx.lineTo(x - length / 2, y);
  ctx.lineTo(x - length / 2 + 18, y + 12);
  ctx.moveTo(x + length / 2 - 18, y - 12);
  ctx.lineTo(x + length / 2, y);
  ctx.lineTo(x + length / 2 - 18, y + 12);
  ctx.stroke();
}

function drawBike(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(-62, 32, 34, 0, Math.PI * 2);
  ctx.arc(62, 32, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-62, 32);
  ctx.lineTo(-10, -20);
  ctx.lineTo(30, 32);
  ctx.lineTo(-62, 32);
  ctx.moveTo(-10, -20);
  ctx.lineTo(62, 32);
  ctx.stroke();
  drawPerson(ctx, 0, -22, 0.65, "#0f5132");
  ctx.fillStyle = "#e7a21a";
  ctx.beginPath();
  ctx.arc(0, -78, 21, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawJunction(ctx, width, height) {
  ctx.fillStyle = "#2f3b4b";
  ctx.fillRect(0, height * 0.42, width, height * 0.22);
  ctx.fillRect(width * 0.39, 0, width * 0.22, height);
  drawCar(ctx, width * 0.28, height * 0.55, 0.62, "#176b87");
  drawCar(ctx, width * 0.58, height * 0.28, 0.62, "#c43d3d");
}

function drawMoon(ctx, x, y) {
  ctx.fillStyle = "#f7e8a1";
  ctx.beginPath();
  ctx.arc(x, y, 44, 0, Math.PI * 2);
  ctx.fill();
}

function drawBus(ctx, x, y) {
  ctx.fillStyle = "#e7a21a";
  ctx.fillRect(x - 150, y - 80, 300, 115);
  ctx.fillStyle = "#d8f1fb";
  for (let i = 0; i < 4; i += 1) ctx.fillRect(x - 118 + i * 58, y - 58, 44, 38);
  ctx.fillStyle = "#111827";
  ctx.beginPath();
  ctx.arc(x - 90, y + 40, 22, 0, Math.PI * 2);
  ctx.arc(x + 92, y + 40, 22, 0, Math.PI * 2);
  ctx.fill();
}

function drawSpeedometer(ctx, x, y) {
  ctx.strokeStyle = "#176b87";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(x, y, 95, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#c43d3d";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 70, y - 58);
  ctx.stroke();
}

function drawRain(ctx, width, height) {
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 4;
  for (let i = 0; i < 30; i += 1) {
    const x = (i * 83) % width;
    const y = (i * 47) % height;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 18, y + 34);
    ctx.stroke();
  }
}

function drawTurnSignal(ctx, x, y) {
  ctx.strokeStyle = "#e7a21a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 70, y);
  ctx.lineTo(x - 48, y - 20);
  ctx.moveTo(x - 70, y);
  ctx.lineTo(x - 48, y + 20);
  ctx.stroke();
}

function drawSleep(ctx, x, y) {
  ctx.fillStyle = "#152033";
  ctx.font = "bold 42px Arial";
  ctx.fillText("Z Z Z", x, y);
}

function drawRoundabout(ctx, x, y) {
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(x, y, 80, 0.2, Math.PI * 1.75);
  ctx.stroke();
  drawArrow(ctx, x, y - 80, 80);
  drawCar(ctx, x - 135, y + 60, 0.58, "#176b87");
}

function drawAmbulance(ctx, x, y) {
  drawCar(ctx, x, y, 1, "#fff");
  ctx.strokeStyle = "#c43d3d";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x - 14, y - 50);
  ctx.lineTo(x + 14, y - 50);
  ctx.moveTo(x, y - 64);
  ctx.lineTo(x, y - 36);
  ctx.stroke();
}

function drawMagnifier(ctx, x, y) {
  ctx.strokeStyle = "#152033";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(x, y, 42, 0, Math.PI * 2);
  ctx.moveTo(x + 32, y + 32);
  ctx.lineTo(x + 78, y + 78);
  ctx.stroke();
}

function drawNoAlcohol(ctx, x, y) {
  ctx.strokeStyle = "#c43d3d";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(x, y, 78, 0, Math.PI * 2);
  ctx.moveTo(x - 55, y + 55);
  ctx.lineTo(x + 55, y - 55);
  ctx.stroke();
  ctx.fillStyle = "#176b87";
  ctx.fillRect(x - 16, y - 54, 32, 96);
  ctx.fillStyle = "#d8f1fb";
  ctx.fillRect(x - 10, y - 45, 20, 60);
}

function drawTram(ctx, x, y) {
  ctx.fillStyle = "#176b87";
  ctx.fillRect(x - 140, y - 82, 280, 120);
  ctx.fillStyle = "#d8f1fb";
  ctx.fillRect(x - 112, y - 56, 224, 42);
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x - 170, y + 70);
  ctx.lineTo(x + 170, y + 70);
  ctx.moveTo(x - 170, y + 96);
  ctx.lineTo(x + 170, y + 96);
  ctx.stroke();
}

function drawCommunity(ctx, x, y) {
  drawPerson(ctx, x - 75, y, 0.9, "#0f5132");
  drawPerson(ctx, x + 8, y, 0.9, "#176b87");
  drawPerson(ctx, x + 90, y, 0.9, "#c43d3d");
}

guideBtn.addEventListener("click", () => showScreen("guide"));
backHomeBtn.addEventListener("click", () => showScreen("home"));
acceptGuideBtn.addEventListener("click", () => {
  state.guideRead = true;
  updateGuideLock();
  showScreen("home");
});
startBtn.addEventListener("click", startQuiz);
prevBtn.addEventListener("click", () => {
  if (state.current > 0) {
    state.current -= 1;
    renderQuestion();
  }
});
nextBtn.addEventListener("click", () => {
  state.current = (state.current + 1) % quiz.length;
  renderQuestion();
});
finishBtn.addEventListener("click", finishQuiz);
restartBtn.addEventListener("click", startQuiz);
resultsHomeBtn.addEventListener("click", () => showScreen("home"));

updateGuideLock();
drawHero();
