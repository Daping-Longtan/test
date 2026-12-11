/* =====================================================
   大平里 里民服務網：把 data.js 的資料顯示在首頁
   這個檔案是程式，一般不用改。要更新內容請改 data.js
   ===================================================== */
(function () {
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;   // 用純文字，不會因為符號弄壞版面
    return e;
  }

  function byId(id) { return document.getElementById(id); }

  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  // ----- 最新公告 -----
  function renderNotices() {
    var box = byId("news-list");
    if (!box) return;
    clear(box);
    if (!NOTICES.length) { box.appendChild(el("p", "", "目前沒有公告。")); return; }
    NOTICES.forEach(function (n) {
      var d = el("div", "notice");
      if (n.tag) d.appendChild(el("span", "tag", n.tag));
      d.appendChild(el("strong", "", n.title));
      d.appendChild(el("div", "date", n.date + " 發布"));
      d.appendChild(el("div", "", n.text));
      box.appendChild(d);
    });
  }

  // ----- 活動行事曆 -----
  function renderEvents() {
    var body = byId("events-body");
    if (!body) return;
    clear(body);
    EVENTS.forEach(function (ev) {
      var tr = el("tr");
      tr.appendChild(el("td", "", ev.when));
      tr.appendChild(el("td", "", ev.what));
      tr.appendChild(el("td", "", ev.where));
      body.appendChild(tr);
    });
  }

  // ----- 垃圾車 -----
  function renderTrash() {
    var days = byId("trash-days");
    if (days) {
      clear(days);
      days.appendChild(el("strong", "", "收運日："));
      days.appendChild(document.createTextNode(""));
      days.appendChild(el("strong", "", TRASH_DAYS.garbage));
      days.appendChild(document.createTextNode("收垃圾；"));
      days.appendChild(el("strong", "", TRASH_DAYS.recycle));
      days.appendChild(document.createTextNode("收資源回收。"));
    }
    var body = byId("trash-body");
    if (body) {
      clear(body);
      TRASH_STOPS.forEach(function (s) {
        var tr = el("tr");
        tr.appendChild(el("td", "", s.stop));
        tr.appendChild(el("td", "", "星期一：" + s.mon + "　星期二,四,五,六：" + s.other));
        body.appendChild(tr);
      });
    }
  }

  // ----- 頁尾日期 -----
  function renderUpdated() {
    var u = byId("last-updated");
    if (u) u.textContent = LAST_UPDATED;
  }

  // ----- 執行；任何一步出錯，就顯示提示而不是整頁空白 -----
  try {
    renderNotices();
    renderEvents();
    renderTrash();
    renderUpdated();
  } catch (err) {
    ["news-list", "events-body", "trash-body"].forEach(function (id) {
      var n = byId(id);
      if (!n) return;
      clear(n);
      var msg = "資料載入失敗，請聯絡里辦公室。";
      if (n.tagName === "TBODY") {
        var tr = el("tr");
        var td = el("td", "", msg);
        td.colSpan = 3;
        tr.appendChild(td);
        n.appendChild(tr);
      } else {
        n.appendChild(el("p", "", msg));
      }
    });
    if (window.console) console.error("data.js 可能有格式錯誤：", err);
  }
})();
