/* Project data — edit text here. Images live in assets/img/. */

const PROJECTS = [
  {
    id: 1,
    title: "AI漫畫行銷 Manhwa AI",
    subtitle: "AI Comic Generator",
    role: "獨立開發 · 網頁、自動化流程與資料庫",
    shortDesc: "輸入商品資訊，AI 自動寫分鏡、畫四格並加上對話框，輸出可直接發佈的 2×2 行銷漫畫。",
    tech: ["n8n", "Gemini", "Cloudflare Workers AI", "FLUX.1-schnell", "Supabase", "PostgreSQL", "HTML/CSS/JS"],
    problem: "小店家想做行銷漫畫，得自己編劇、找人繪圖、再排版，花時間也花錢，很難持續產出內容。",
    solution: "使用者只要填一份簡短表單，系統就會用 Gemini 寫出四格腳本與對白，再由 Cloudflare Workers AI 的 FLUX.1-schnell 畫出四張連貫的圖，結果存進 Supabase，最後在網頁上疊加對話框並匯出 2×2 漫畫。",
    contributions: [
      "一個人完成整個專案：網頁介面、n8n 自動化流程與資料庫設計",
      "用 n8n 串接 Gemini（撰寫分鏡與對白）和 Cloudflare Workers AI（繪製四張圖）",
      "用 Supabase 儲存圖片與生成結果，並設定 Row Level Security，限制訪客只能建立待處理的任務",
      "網頁以任務 ID 查詢生成進度（pending、processing、completed、failed）",
      "結果頁用 Canvas 疊上對話框，並匯出 2×2 的 PNG 圖片",
      "介面支援英文、繁體中文與印尼文三種語言，另有作品集頁展示已生成的漫畫"
    ],
    deckLabel: "網站畫面與成果",
    localNote: "生成流程跑在我自己架設的 n8n 上，公開網站無法讓外部訪客產生新漫畫，所以這裡用畫面與原始碼呈現。",
    links: { youtube: null, canva: null, github: "https://github.com/LivioCH/AI-Manwha-2.0" },
    slides: [
      { label: "首頁・填寫簡短表單即可生成四格漫畫", img: "assets/img/manhwa-1.jpg" },
      { label: "設計問卷・支援英文、繁體中文、印尼文", img: "assets/img/manhwa-2.jpg" },
      { label: "n8n 自動化流程・Webhook → Gemini → Cloudflare → Supabase", img: "assets/img/manhwa-3.jpg" },
      { label: "成品・StrideCraft 球鞋 Black Friday 漫畫（網頁自動疊上對話框）", img: "assets/img/manhwa-4.jpg" },
      { label: "成品・Liberty Roast 咖啡 7 月 4 日漫畫", img: "assets/img/manhwa-5.jpg" }
    ]
  },
  {
    id: 2,
    title: "PIZZA.ID 線上點餐網站",
    subtitle: "Online Pizza Ordering System",
    role: "後端與網站開發 · Backend & Web Development",
    shortDesc: "以 Tomcat 與 MySQL 打造的點餐網站，商品、庫存、會員與留言板全由後端驅動。",
    tech: ["Java Servlet", "JSP", "Tomcat 10.1", "MySQL", "JDBC", "Gson", "HTML/CSS/JS"],
    problem: "只有靜態頁面的店家網站無法即時反映庫存，也沒有會員與管理機制；訂單和商品資料靠人工更新，容易出錯又費時。",
    solution: "用 Java Servlet 與 JSP 架在 Tomcat 10.1 上，資料存放在 MySQL。菜單由資料庫即時產生並可依分類篩選，購物時會扣減庫存；會員登入以 SHA-256 雜湊密碼，並用 session 區分一般會員與管理員。",
    contributions: [
      "設計 MySQL 資料表（users、products、messages），商品含分類、價格與庫存數量",
      "撰寫 5 支 Servlet：登入註冊、商品、後台管理、個人資料、留言板",
      "商品列表由資料庫產生並支援分類篩選，單一商品另以 JSON 格式提供",
      "購物車與結帳流程，購物時自動扣減資料庫中的庫存數量",
      "密碼以 SHA-256 雜湊儲存；後台（刪除商品、調整庫存）僅限 admin 角色使用",
      "留言板可新增、編輯、刪除，並正確顯示中文內容",
      "加入訪客計數器、修改密碼與刪除帳號功能"
    ],
    deckLabel: "實際執行畫面",
    localNote: "本專案在本機以 Tomcat 與 MySQL 執行，沒有公開連結，以上為實際執行時的畫面。",
    links: { youtube: null, canva: null, github: null },
    slides: [
      { label: "首頁・Pizza.id 主視覺", img: "assets/img/pizza-1.jpg" },
      { label: "菜單・由 MySQL 即時讀取商品、價格與庫存", img: "assets/img/pizza-2.jpg" },
      { label: "菜單・點選分類即可篩選（DRINKS）", img: "assets/img/pizza-3.jpg" },
      { label: "菜單・漢堡、飲料、義大利麵與庫存顯示", img: "assets/img/pizza-4.jpg" },
      { label: "優惠套餐頁面・New Year Package", img: "assets/img/pizza-5.jpg" },
      { label: "會員登入／註冊頁面", img: "assets/img/pizza-6.jpg" }
    ]
  },
  {
    id: 3, title: "Prism.AI", subtitle: "AI 詐騙／惡意連結防護 Android App（小組專案）", role: "全端開發・Android App + 後端 API + 機器學習模型",
    shortDesc: "整合 Google Web Risk 與手機端 AI 模型，即時偵測釣魚網址、詐騙電話與訊息，並可監控 LINE／WhatsApp／瀏覽器畫面上的連結。",
    tech: ["Kotlin", "Jetpack Compose", "Node.js", "Express", "SQLite", "JWT", "Google Web Risk API", "Logistic Regression", "AccessibilityService"],
    problem: "詐騙連結常透過 LINE、WhatsApp 與簡訊散播，一般使用者難以分辨網址真偽，也不會每次都手動查證。",
    solution: "Prism 提供手動掃描（網址／電話／訊息）與自動防護：點開或複製連結時先由 Google Web Risk 與手機端 AI 模型雙重檢查，並透過無障礙服務監控畫面上的連結，發現危險時立即以浮動視窗警示。",
    contributions: [
      "以 Kotlin + Jetpack Compose 開發 Android App：掃描頁、歷史紀錄、信任/封鎖名單、設定、隱私健康與帳號頁",
      "AI 畫面監控：以 AccessibilityService 讀取 LINE／WhatsApp／瀏覽器上的連結，偵測到風險即顯示警示浮層",
      "Node.js（Express + SQLite + JWT）後端：登入驗證、掃描 API、FREE／PLUS 方案額度控管、管理員後台（帳號與方案管理）",
      "串接 Google Web Risk Lookup API，並訓練手機端邏輯迴歸網址模型（15 項網址特徵，PhiUSIIL 資料集），可離線快速判斷",
      "社群回報機制：同一網址累積 3 位不同使用者回報後自動加入封鎖名單"
    ],
    links: { youtube: null, canva: null, github: "https://github.com/LivioCH/Prism" },
    deckLabel: "App 畫面預覽",
    slides: [
      { label: "Prism.AI・掃描結果：安全 vs 危險網址與掃描紀錄", img: "assets/img/prism-1.jpg" },
      { label: "Prism.AI・自動防護：在 Chrome 開啟前即時攔截釣魚網址（Phishing Shield）", img: "assets/img/prism-2.jpg" },
      { label: "Prism.AI・手動掃描（網址／電話）與掃描紀錄", img: "assets/img/prism-3.jpg" },
      { label: "Prism.AI・信任/封鎖名單、側邊選單與防護設定", img: "assets/img/prism-4.jpg" },
      { label: "Prism.AI・隱私健康、帳號方案與管理後台", img: "assets/img/prism-5.jpg" }
    ]
  },
  {
    id: 4, title: "DailyCek", subtitle: "手遊每日任務簽到提醒 Android App（獨立開發）", role: "獨立開發・設計 + Android 開發",
    shortDesc: "自動偵測已安裝的手遊，離開遊戲後詢問「今日每日做了嗎？」，並以連續天數、月曆與晚間通知協助不漏簽到。",
    tech: ["Java", "Android SDK", "UsageStatsManager", "Foreground Service", "JobScheduler", "Notification", "Overlay Pop-up"],
    problem: "手遊玩家同時玩多款有每日簽到／每日任務的遊戲，常常忘記哪一款今天已經做過，錯過獎勵與連續簽到。",
    solution: "DailyCek 透過使用情況存取權讀取遊玩紀錄，離開遊戲後立即以浮動視窗詢問是否完成每日；未完成的遊戲會在晚間收到提醒，並以連續天數與月曆呈現完成狀況。所有資料只存在手機上，不需網路、帳號或廣告。",
    contributions: [
      "從零設計並獨立開發完整 Android App（UI、邏輯、通知與背景服務）",
      "自動偵測已安裝遊戲（含新安裝），可手動新增或關閉；以遊玩時間判斷並忽略過短的工作階段（如閃退、登入失敗）",
      "離開遊戲後彈出「Done / Not yet」視窗，錯點可由通知一鍵復原；無浮動視窗權限時自動改用一般通知",
      "每日重置時間、晚間提醒時間、最短遊玩時間皆可自訂；開機後自動恢復背景追蹤",
      "月曆（綠／黃／紅標示完成度）、整體與單一遊戲連續天數及 3～365 天里程碑、疑難排解頁面"
    ],
    links: { youtube: null, canva: null, github: "https://github.com/LivioCH/dailycheck" },
    deckLabel: "App 畫面預覽",
    slides: [
      
      { label: "DailyCek・今日進度、連續天數火焰與月曆", img: "assets/img/dailycek-1.jpg" },
      { label: "DailyCek・兩種詢問方式：遊戲中驗證／離開遊戲後驗證", img: "assets/img/dailycek-2.jpg" },
      { label: "DailyCek・遊戲管理與設定（重置時間、最短遊玩時間、晚間提醒）", img: "assets/img/dailycek-3.jpg" },
      { label: "DailyCek・晚間提醒通知（概念預覽）：連續天數即將中斷", img: "assets/img/dailycek-4.jpg" },
      { label: "DailyCek・通知：標記完成並可一鍵復原", img: "assets/img/dailycek-5.jpg" },
      { label: "DailyCek・離開遊戲後彈出「今日每日任務完成了嗎？」", img: "assets/img/dailycek-6.jpg" }
    ]
  }
];

/* English text for each project (keyed by id) */
const P_EN = {"1": {"title": "Manhwa AI | AI Comic Marketing", "subtitle": "AI Comic Generator", "role": "Solo developer · Web, automation workflow & database", "shortDesc": "Enter product info and the AI writes the storyboard, draws four panels and adds speech bubbles, producing a ready-to-post 2×2 marketing comic.", "problem": "Small shop owners who want marketing comics have to write the script, hire an artist and lay everything out themselves. It costs time and money and makes it hard to keep producing content.", "solution": "Users fill in a short form. Gemini writes a four-panel script and dialogue, Cloudflare Workers AI (FLUX.1-schnell) draws four consistent images, the results are saved in Supabase, and the web page overlays speech bubbles and exports a 2×2 comic.", "contributions": ["Built the whole project alone: web interface, n8n automation workflow and database design", "Connected Gemini (storyboard and dialogue) and Cloudflare Workers AI (four images) through n8n", "Stored images and results in Supabase with Row Level Security, so visitors can only create pending jobs", "The web page checks generation progress by job ID (pending, processing, completed, failed)", "The result page draws speech bubbles on a Canvas and exports a 2×2 PNG", "The interface supports English, Traditional Chinese and Indonesian, plus a gallery page of generated comics"], "deckLabel": "Website screens & results", "localNote": "The generation pipeline runs on my own self-hosted n8n, so outside visitors can't create new comics on the public site. Screens and source code are shown here instead.", "slides": ["Home: fill in a short form to generate a four-panel comic", "Design questionnaire: English, Traditional Chinese and Indonesian", "n8n workflow: Webhook → Gemini → Cloudflare → Supabase", "Result: StrideCraft sneakers Black Friday comic (speech bubbles added automatically)", "Result: Liberty Roast coffee July 4th comic"]}, "2": {"title": "PIZZA.ID Online Ordering Website", "subtitle": "Online Pizza Ordering System", "role": "Backend & Web Development", "shortDesc": "An ordering website built with Tomcat and MySQL. Products, stock, members and a message board are all driven by the backend.", "problem": "A static shop website can't reflect stock in real time and has no member or admin system. Orders and product data are updated by hand, which is slow and error-prone.", "solution": "Built with Java Servlet and JSP on Tomcat 10.1, with data in MySQL. The menu is generated from the database and can be filtered by category, stock is deducted when customers order, and members log in with SHA-256 hashed passwords, with sessions separating regular members from admins.", "contributions": ["Designed the MySQL tables (users, products, messages); products have category, price and stock", "Wrote 5 Servlets: login/register, products, admin, profile and message board", "Product list is generated from the database with category filtering; single products are also served as JSON", "Shopping cart and checkout flow that deducts stock in the database", "Passwords stored as SHA-256 hashes; the admin area (delete products, adjust stock) is limited to the admin role", "Message board with add, edit and delete, displaying Chinese text correctly", "Added a visitor counter, change-password and delete-account features"], "deckLabel": "Running screens", "localNote": "This project runs locally on Tomcat and MySQL and has no public link. These are screenshots of it running.", "slides": ["Home: Pizza.id main visual", "Menu: products, prices and stock read live from MySQL", "Menu: click a category to filter (DRINKS)", "Menu: burgers, drinks, pasta and stock display", "Package page: New Year Package", "Member login / register page"]}, "3": {"title": "Prism.AI", "subtitle": "AI Scam / Malicious Link Protection Android App (Team Project)", "role": "Full-stack · Android app + backend API + ML model", "shortDesc": "Combines Google Web Risk with an on-device AI model to detect phishing links, scam calls and messages in real time, and can watch links on screen in LINE, WhatsApp and browsers.", "problem": "Scam links spread through LINE, WhatsApp and text messages. Ordinary users can hardly tell whether a link is genuine, and they don't check every time.", "solution": "Prism offers manual scans (URL / phone / message) and automatic protection: links you open or copy are checked by both Google Web Risk and the on-device AI model, and an accessibility service watches links on screen and shows a pop-up warning when something is dangerous.", "contributions": ["Built the Android app with Kotlin and Jetpack Compose: scan page, history, trusted/blocked lists, settings, privacy health and account pages", "AI screen monitoring: an AccessibilityService reads links in LINE, WhatsApp and browsers and shows a warning overlay when a risk is found", "Node.js backend (Express + SQLite + JWT): login, scan API, FREE / PLUS plan quotas and an admin console for accounts and plans", "Integrated the Google Web Risk Lookup API and trained an on-device logistic regression URL model (15 URL features, PhiUSIIL dataset) for fast offline checks", "Community reporting: a URL is blocked automatically after 3 different users report it"], "deckLabel": "App screens", "slides": ["Prism.AI: scan results, safe vs dangerous URL and scan history", "Prism.AI: Auto-Protection blocks a phishing link before it opens in Chrome (Phishing Shield)", "Prism.AI: manual scan (URL / phone) and scan history", "Prism.AI: trusted/blocked lists, side menu and protection settings", "Prism.AI: privacy health, account plan and admin console"]}, "4": {"title": "DailyCek", "subtitle": "Mobile Game Daily Check-in Reminder Android App (Solo Project)", "role": "Solo developer · Design + Android development", "shortDesc": "Detects installed mobile games, asks \"Did you finish your daily?\" after you leave a game, and uses streaks, a calendar and evening notifications so you never miss a check-in.", "problem": "Players of several mobile games with daily check-ins or daily quests often forget which ones they've already done today, and miss rewards and streaks.", "solution": "DailyCek reads play history through Usage Access and shows a pop-up right after you leave a game asking whether you finished your daily. Unfinished games get an evening reminder, and progress is shown as streaks and a calendar. All data stays on the phone: no internet, account or ads.", "contributions": ["Designed and built the complete Android app alone (UI, logic, notifications and background service)", "Detects installed games (including newly installed ones) that can be added or turned off manually; ignores very short sessions such as crashes or failed logins", "After leaving a game, a Done / Not yet pop-up appears; a mis-tap can be undone from the notification; falls back to a normal notification without the overlay permission", "Daily reset time, evening reminder time and minimum session length are all adjustable; background tracking resumes after reboot", "Calendar (green / yellow / red for completion), overall and per-game streaks with 3 to 365-day milestones, and a troubleshooting screen"], "deckLabel": "App screens", "slides": ["DailyCek: today's progress, streak flame and calendar", "DailyCek: two ways of asking, in-game and after leaving the game", "DailyCek: manage games and settings (reset time, minimum session, evening reminder)", "DailyCek: evening reminder notification (concept preview): streak about to break", "DailyCek: notification to mark done with one-tap undo", "DailyCek: pop-up after leaving the game: \"Did you finish your daily?\""]}};
