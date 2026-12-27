<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>خزانتي الذكية - اقتراح الأوتفيت</title>
  <style>
    :root {
      --bg: #0f172a;
      --card: #1e293b;
      --accent: #38bdf8;
      --accent-hover: #0ea5e9;
      --text: #f8fafc;
      --muted: #94a3b8;
      --danger: #ef4444;
      --success: #22c55e;
      --warning: #f59e0b;
    }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body {
      margin: 0;
      padding: 16px;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    .container { max-width: 600px; margin: 0 auto; }
    h1 { text-align: center; font-size: 1.5rem; margin-bottom: 6px; color: var(--accent); }
    .subtitle { text-align: center; color: var(--muted); font-size: 0.9rem; margin-bottom: 18px; }
    .card {
      background: var(--card);
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 16px;
      border: 1px solid #334155;
    }
    .card h2 { margin-top: 0; font-size: 1.1rem; margin-bottom: 12px; }
    label { display: block; font-size: 0.85rem; color: var(--muted); margin-bottom: 4px; }
    input, select, button {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid #334155;
      background: #0f172a;
      color: var(--text);
      font-size: 0.95rem;
      margin-bottom: 10px;
    }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    button {
      background: var(--accent);
      color: #0f172a;
      font-weight: bold;
      border: none;
      cursor: pointer;
      transition: 0.2s;
    }
    button:hover { background: var(--accent-hover); }
    button.secondary { background: #334155; color: var(--text); }
    button.success { background: var(--success); color: #052e16; }
    button.danger { background: var(--danger); color: white; padding: 6px 10px; width: auto; margin: 0; font-size: 0.8rem; }
    button.small { padding: 6px 10px; width: auto; margin: 0; font-size: 0.8rem; }
    .outfit-box {
      background: #0b1220;
      border: 1px dashed var(--accent);
      border-radius: 12px;
      padding: 14px;
      margin-top: 10px;
    }
    .outfit-item {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      border-bottom: 1px solid #1e293b;
      font-size: 0.95rem;
    }
    .outfit-item:last-child { border-bottom: none; }
    .badge {
      font-size: 0.75rem;
      padding: 2px 8px;
      border-radius: 999px;
      font-weight: bold;
    }
    .badge-ok { background: #14532d; color: #86efac; }
    .badge-laundry { background: #7c2d12; color: #fdba74; }
    .list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #0f172a;
      padding: 10px;
      border-radius: 10px;
      margin-bottom: 8px;
      border: 1px solid #1e293b;
    }
    .list-info { font-size: 0.9rem; }
    .list-meta { font-size: 0.78rem; color: var(--muted); }
    .actions { display: flex; gap: 6px; }
    .empty { color: var(--muted); text-align: center; font-size: 0.9rem; padding: 10px; }
  </style>
</head>
<body>
  <div class="container">
    <h1>خزانتي الذكية</h1>
    <div class="subtitle">نظام اقتراح الأوتفيت اليومي (شباب وبنات)</div>

    <!-- قسم اقتراح اللبس -->
    <div class="card">
      <h2>1. اقتراح أوتفيت اليوم</h2>
      <div class="grid-2">
        <div>
          <label>الوضع</label>
          <select id="filterGender">
            <option value="male">شباب</option>
            <option value="female">بنات</option>
            <option value="all">الكل</option>
          </select>
        </div>
        <div>
          <label>المناسبة</label>
          <select id="filterOccasion">
            <option value="all">أي مناسبة</option>
            <option value="casual">يومي / كاجوال</option>
            <option value="formal">رسمي</option>
            <option value="sport">رياضي</option>
            <option value="night_out">طلعة / سهرة</option>
          </select>
        </div>
      </div>
      <div class="grid-2">
        <div>
          <label>الفصل / الجو</label>
          <select id="filterSeason">
            <option value="all">كل الفصول</option>
            <option value="summer">صيفي (حار)</option>
            <option value="winter">شتوي (بارد)</option>
            <option value="spring_fall">ربيعي / خريفي</option>
          </select>
        </div>
        <div>
          <label>إشعار صباحي (تجريبي)</label>
          <button type="button" class="secondary" onclick="enableMorningAlert()">تفعيل تنبيه</button>
        </div>
      </div>

      <button type="button" onclick="generateOutfit()">✨ اقترح لي لبس اليوم</button>

      <div id="outfitResult" class="outfit-box" style="display:none;">
        <div id="outfitList"></div>
        <div class="grid-2" style="margin-top:12px;">
          <button type="button" class="success" onclick="wearCurrentOutfit()">✅ سألبسه (للغسيل)</button>
          <button type="button" class="secondary" onclick="generateOutfit()">🔄 غير الاقتراح</button>
        </div>
      </div>
    </div>

    <!-- قسم إضافة قطعة جديدة -->
    <div class="card">
      <h2>2. إضافة قطعة جديدة للخزانة</h2>
      <label>اسم القطعة (مثال: تيشيرت أسود، ساعة فضية، عطر صيفي)</label>
      <input type="text" id="itemName" placeholder="اكتب اسم القطعة..." />

      <div class="grid-2">
        <div>
          <label>التصنيف</label>
          <select id="itemCategory">
            <option value="top">قطعة علوية (تيشيرت/قميص)</option>
            <option value="bottom">بنطال / شورت / تنورة</option>
            <option value="shoes">حذاء</option>
            <option value="watch">ساعة</option>
            <option value="belt">حزام</option>
            <option value="perfume">عطر</option>
            <option value="accessory">إكسسوارات / حقيبة</option>
          </select>
        </div>
        <div>
          <label>اللون الأساسي</label>
          <select id="itemColor">
            <option value="أسود">أسود</option>
            <option value="أبيض">أبيض</option>
            <option value="رمادي">رمادي</option>
            <option value="كحلي">كحلي</option>
            <option value="بيج">بيج</option>
            <option value="أزرق">أزرق</option>
            <option value="أخضر">أخضر</option>
            <option value="بني">بني</option>
            <option value="أحمر">أحمر</option>
            <option value="فضي">فضي</option>
            <option value="ذهبي">ذهبي</option>
            <option value="شفاف/متنوع">شفاف / متنوع</option>
          </select>
        </div>
      </div>

      <div class="grid-2">
        <div>
          <label>الفئة</label>
          <select id="itemGender">
            <option value="unisex">للجنسين</option>
            <option value="male">شباب</option>
            <option value="female">بنات</option>
          </select>
        </div>
        <div>
          <label>المناسبة</label>
          <select id="itemOccasion">
            <option value="casual">يومي / كاجوال</option>
            <option value="formal">رسمي</option>
            <option value="sport">رياضي</option>
            <option value="night_out">طلعة / سهرة</option>
          </select>
        </div>
      </div>

      <label>الفصل</label>
      <select id="itemSeason">
        <option value="all">كل الفصول</option>
        <option value="summer">صيفي</option>
        <option value="winter">شتوي</option>
        <option value="spring_fall">ربيعي / خريفي</option>
      </select>

      <button type="button" onclick="addItem()">➕ إضافة للخزانة</button>
    </div>

    <!-- عرض جميع القطع -->
    <div class="card">
      <h2>3. محتويات الخزانة (<span id="itemCount">0</span>)</h2>
      <div id="wardrobeList"></div>
    </div>
  </div>

  <script>
    const CATEGORY_NAMES = {
      top: "علوي",
      bottom: "سفلي",
      shoes: "حذاء",
      watch: "ساعة",
      belt: "حزام",
      perfume: "عطر",
      accessory: "إكسسوار"
    };

    const OCCASION_NAMES = {
      casual: "كاجوال",
      formal: "رسمي",
      sport: "رياضي",
      night_out: "سهرة/طلعة"
    };

    const SEASON_NAMES = {
      all: "كل الفصول",
      summer: "صيفي",
      winter: "شتوي",
      spring_fall: "ربيعي/خريفي"
    };

    // بيانات تجريبية أولية
    const DEFAULT_ITEMS = [
      { id: 1, name: "تيشيرت قطن أبيض", category: "top", color: "أبيض", gender: "unisex", occasion: "casual", season: "summer", status: "available" },
      { id: 2, name: "تيشيرت أسود سادة", category: "top", color: "أسود", gender: "male", occasion: "casual", season: "all", status: "available" },
      { id: 3, name: "بنطال جينز كحلي", category: "bottom", color: "كحلي", gender: "unisex", occasion: "casual", season: "all", status: "available" },
      { id: 4, name: "بنطال كتان بيج", category: "bottom", color: "بيج", gender: "unisex", occasion: "casual", season: "summer", status: "available" },
      { id: 5, name: "حذاء رياضي أبيض", category: "shoes", color: "أبيض", gender: "unisex", occasion: "casual", season: "all", status: "available" },
      { id: 6, name: "ساعة كلاسيك فضية", category: "watch", color: "فضي", gender: "unisex", occasion: "casual", season: "all", status: "available" },
      { id: 7, name: "حزام جلد أسود", category: "belt", color: "أسود", gender: "male", occasion: "formal", season: "all", status: "available" },
      { id: 8, name: "عطر منعش يومي", category: "perfume", color: "شفاف/متنوع", gender: "unisex", occasion: "casual", season: "all", status: "available" }
    ];

    let items = JSON.parse(localStorage.getItem("wardrobe_items")) || DEFAULT_ITEMS;
    let currentOutfit = [];

    function saveData() {
      localStorage.setItem("wardrobe_items", JSON.stringify(items));
      renderList();
    }

    function addItem() {
      const name = document.getElementById("itemName").value.trim();
      if (!name) {
        alert("يرجى كتابة اسم القطعة أولاً.");
        return;
      }
      const newItem = {
        id: Date.now(),
        name,
        category: document.getElementById("itemCategory").value,
        color: document.getElementById("itemColor").value,
        gender: document.getElementById("itemGender").value,
        occasion: document.getElementById("itemOccasion").value,
        season: document.getElementById("itemSeason").value,
        status: "available"
      };
      items.unshift(newItem);
      document.getElementById("itemName").value = "";
      saveData();
    }

    function toggleStatus(id) {
      const item = items.find(i => i.id === id);
      if (item) {
        item.status = item.status === "available" ? "laundry" : "available";
        saveData();
      }
    }

    function deleteItem(id) {
      if (confirm("هل أنت متأكد من حذف هذه القطعة؟")) {
        items = items.filter(i => i.id !== id);
        saveData();
      }
    }

    function pickRandom(arr) {
      if (!arr.length) return null;
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function generateOutfit() {
      const g = document.getElementById("filterGender").value;
      const o = document.getElementById("filterOccasion").value;
      const s = document.getElementById("filterSeason").value;

      const available = items.filter(item => {
        const okStatus = item.status === "available";
        const okGender = g === "all" || item.gender === "unisex" || item.gender === g;
        const okOccasion = o === "all" || item.occasion === o;
        const okSeason = s === "all" || item.season === "all" || item.season === s;
        return okStatus && okGender && okOccasion && okSeason;
      });

      const categoriesOrder = ["top", "bottom", "shoes", "watch", "belt", "perfume", "accessory"];
      currentOutfit = [];

      categoriesOrder.forEach(cat => {
        const pool = available.filter(i => i.category === cat);
        const chosen = pickRandom(pool);
        if (chosen) currentOutfit.push(chosen);
      });

      const resultBox = document.getElementById("outfitResult");
      const listBox = document.getElementById("outfitList");
      resultBox.style.display = "block";

      if (!currentOutfit.length) {
        listBox.innerHTML = `<div class="empty">لا توجد قطع متاحة تطابق الفلتر الحالي (تحقق من حالة الغسيل أو أضف قطعاً جديدة).</div>`;
        return;
      }

      listBox.innerHTML = currentOutfit.map(i => `
        <div class="outfit-item">
          <span><strong>${CATEGORY_NAMES[i.category]}:</strong> ${i.name}</span>
          <span style="color:var(--accent)">${i.color}</span>
        </div>
      `).join("");
    }

    function wearCurrentOutfit() {
      if (!currentOutfit.length) return;
      currentOutfit.forEach(chosen => {
        // العطور والساعات والأحزمة لا تذهب للغسيل تلقائياً
        if (["top", "bottom", "shoes"].includes(chosen.category)) {
          const item = items.find(i => i.id === chosen.id);
          if (item) item.status = "laundry";
        }
      });
      saveData();
      alert("تم تسجيل اللبس ونقل الملابس (العلوي/السفلي/الحذاء) إلى قائمة الغسيل.");
      document.getElementById("outfitResult").style.display = "none";
    }

    function enableMorningAlert() {
      alert("هذا الإصدار يعمل داخل المتصفح. يمكنك ضبط منبّه صباحي في هاتفك، أو لاحقاً نربط هذا النظام بإشعارات حقيقية عبر بوت تليجرام أو تطبيق Flutter.");
    }

    function renderList() {
      const container = document.getElementById("wardrobeList");
      document.getElementById("itemCount").textContent = items.length;

      if (!items.length) {
        container.innerHTML = `<div class="empty">الخزانة فارغة، أضف أول قطعة من النموذج أعلاه.</div>`;
        return;
      }

      container.innerHTML = items.map(item => `
        <div class="list-item">
          <div class="list-info">
            <div>
              <strong>${item.name}</strong>
              <span class="badge ${item.status === 'available' ? 'badge-ok' : 'badge-laundry'}">
                ${item.status === 'available' ? 'متاح' : 'بالغسيل'}
              </span>
            </div>
            <div class="list-meta">
              ${CATEGORY_NAMES[item.category]} | ${item.color} | ${OCCASION_NAMES[item.occasion]} | ${SEASON_NAMES[item.season]}
            </div>
          </div>
          <div class="actions">
            <button type="button" class="secondary small" onclick="toggleStatus(${item.id})">
              ${item.status === 'available' ? 'غسيل' : 'متاح'}
            </button>
            <button type="button" class="danger" onclick="deleteItem(${item.id})">حذف</button>
          </div>
        </div>
      `).join("");
    }

    renderList();
  </script>
</body>
</html>
 