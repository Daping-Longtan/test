/* =====================================================
   大平里 里民服務網：分層選單
   想改選單的分類或項目，只要改下面這份清單。

   每個分類格式：
     { id: "唯一代號", label: "按鈕上的文字",
       links: [ ["項目文字", "連結"], ... ] }

   連結怎麼寫：
     "#news"            → 跳到首頁的某個區塊
     "transport.html"   → 開啟另一個分頁
   ===================================================== */

var NAV_GROUPS = [
  {
    id: "g-news", label: "📢 最新消息",
    links: [
      ["最新公告", "#news"],
      ["活動行事曆", "#events"],
    ],
  },
  {
    id: "g-life", label: "🏡 生活資訊",
    links: [
      ["垃圾車時間", "#trash"],
      ["大平公車資訊", "transport.html"],
      ["餐廳介紹", "restaurants.html"],
    ],
  },
  {
    id: "g-service", label: "🤝 社區服務",
    links: [
      ["里長簡介", "#chief"],
      ["志工隊", "volunteers.html"],
      ["學習與關懷", "activities.html"],
    ],
  },
  {
    id: "g-help", label: "🚨 緊急與回報",
    links: [
      ["緊急電話", "#emergency"],
      ["意見回報", "#feedback"],
    ],
  },
];


/* ---------- 以下是程式，一般不用改 ---------- */
(function () {
  var nav = document.getElementById("topnav");
  if (!nav) return;

  // 在子分頁使用時，"#news" 這類連結要先回到首頁
  var onHome = /(^|\/)(index\.html)?$/.test(location.pathname);
  function fix(href) {
    return (href.charAt(0) === "#" && !onHome) ? "index.html" + href : href;
  }

  var tabsBox = document.createElement("div");
  tabsBox.className = "topnav-tabs";
  nav.appendChild(tabsBox);

  var tabs = [];
  var panels = [];

  NAV_GROUPS.forEach(function (g) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = g.label;
    btn.setAttribute("data-target", g.id);
    btn.setAttribute("aria-expanded", "false");
    tabsBox.appendChild(btn);
    tabs.push(btn);

    var panel = document.createElement("div");
    panel.className = "topnav-panel";
    panel.id = g.id;
    panel.hidden = true;
    g.links.forEach(function (l) {
      var a = document.createElement("a");
      a.textContent = l[0];
      a.href = fix(l[1]);
      a.addEventListener("click", closeAll);   // 點選項目後自動收起
      panel.appendChild(a);
    });
    nav.appendChild(panel);
    panels.push(panel);
  });

  function closeAll() {
    tabs.forEach(function (t) {
      t.classList.remove("active");
      t.setAttribute("aria-expanded", "false");
    });
    panels.forEach(function (p) { p.hidden = true; });
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      var panel = document.getElementById(t.getAttribute("data-target"));
      var wasOpen = !panel.hidden;
      closeAll();
      if (!wasOpen) {
        panel.hidden = false;
        t.classList.add("active");
        t.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 點選單以外的地方也收起
  document.addEventListener("click", function (e) {
    if (!nav.contains(e.target)) closeAll();
  });
})();
