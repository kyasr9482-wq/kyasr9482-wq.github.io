/* Helix site assistant: answers from the site's own services, prices and delivery terms,
   and records an order by sending it to the Helix inbox. No external libraries. */
(function () {
  if (window.__helixBotLoaded) return;
  window.__helixBotLoaded = true;

  var WA_NUM = "201277324517";
  var ENDPOINT = "https://formsubmit.co/ajax/khaleddesigner02@gmail.com";
  var WEB3 = "https://api.web3forms.com/submit";
  var W3_KEY = "fa804c59-f2bb-4401-8844-aad5e87029ed";
  var SUBJECT = "طلب جديد من موقع هيليكس";

  var SERVICES = [
    { n: "عروض تقديمية", p: "من 50 إلى 100 جنيه", d: "سلايدات منظمة بألوان وخطوط متسقة، وجداول وأشكال توضح الفكرة، والملف النهائي جاهز للعرض." },
    { n: "فيديوهات شرح متحركة", p: "حسب الموضوع", d: "موشن جرافيك مبسّط يشرح فكرة أو منتج في دقيقة أو دقيقتين، بصوت أو بدونه." },
    { n: "أبحاث وملخصات", p: "من 50 إلى 150 جنيه", d: "بحث منسق مع المراجع، أو ملخص مرتب للموضوع." },
    { n: "تصميم مواقع وتطبيقات", p: "من 300 إلى 500 جنيه", d: "موقع تعريفي أو متجر أو تطبيق ويب، تصميم خاص يعمل بسرعة على الهاتف والكمبيوتر." },
    { n: "تصميم شعارات", p: "من 150 إلى 350 جنيه", d: "شعار بفكرة واضحة، بملفات جاهزة للنشر والطباعة." },
    { n: "مونتاج وتعديل الفيديو", p: "من 100 إلى 300 جنيه", d: "تقطيع وترتيب المشاهد، وإضافة النصوص والموسيقى، وتصدير الفيديو جاهزًا للنشر." },
    { n: "سيرة ذاتية (CV)", p: "من 50 إلى 150 جنيه", d: "سيرة مرتبة بمظهر احترافي، بصيغة PDF جاهزة للتقديم، بالعربية أو الإنجليزية." },
    { n: "منصة لمدرس أو شركة", p: "حسب المشروع", d: "منصة كورسات أو نظام خاص: لوحة تحكم للطلاب، اشتراكات، اختبارات ونتائج، ورفع فيديوهات ومذكرات." }
  ];

  var DELIVERY = "بنحدد الموعد معاك قبل ما نبدأ، ونسلّم فيه.";
  var AUDIENCE = "بنشتغل مع شركات ومدارس ومدرسين ومحلات وعيادات وأفراد.";

  var CSS = ""
    + ".hxbot,.hxbot *{box-sizing:border-box}"
    + ".hxbot{position:fixed;bottom:18px;left:18px;z-index:9999;font-family:Cairo,'Segoe UI',Tahoma,Arial,sans-serif;direction:rtl}"
    + ".hxbot-btn{display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,#ffb938,#f29a1a);color:#14161a;border:0;border-radius:999px;padding:12px 18px;font-family:inherit;font-size:15px;font-weight:800;cursor:pointer;box-shadow:0 14px 34px rgba(0,0,0,.45)}"
    + ".hxbot-btn:hover{transform:translateY(-1px)}"
    + ".hxbot-btn svg{width:20px;height:20px}"
    + ".hxbot-panel{position:absolute;bottom:60px;left:0;width:min(360px,calc(100vw - 32px));max-height:min(74vh,560px);display:none;flex-direction:column;background:#0e1428;border:1px solid rgba(255,185,56,.28);border-radius:20px;box-shadow:0 26px 60px rgba(0,0,0,.6);overflow:hidden}"
    + ".hxbot.open .hxbot-panel{display:flex}"
    + ".hxbot-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 15px;background:linear-gradient(135deg,rgba(255,185,56,.18),rgba(255,185,56,.04));border-bottom:1px solid rgba(255,185,56,.22)}"
    + ".hxbot-head b{color:#ffb938;font-size:15px}"
    + ".hxbot-head small{display:block;color:#9aa2bb;font-size:11.5px;font-weight:600}"
    + ".hxbot-x{background:none;border:0;color:#cfd4e4;font-size:20px;line-height:1;cursor:pointer;padding:2px 6px}"
    + ".hxbot-body{padding:14px;overflow-y:auto;display:flex;flex-direction:column;gap:9px;flex:1}"
    + ".hxbot-msg{max-width:86%;padding:10px 13px;border-radius:15px;font-size:14px;line-height:1.65;white-space:pre-wrap;word-wrap:break-word}"
    + ".hxbot-bot{background:rgba(255,255,255,.07);color:#f0eee7;border:1px solid rgba(255,255,255,.07);border-bottom-right-radius:5px;align-self:flex-start}"
    + ".hxbot-me{background:linear-gradient(135deg,#ffb938,#f29a1a);color:#14161a;font-weight:600;border-bottom-left-radius:5px;align-self:flex-end}"
    + ".hxbot-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}"
    + ".hxbot-chip{background:rgba(255,185,56,.1);border:1px solid rgba(255,185,56,.4);color:#ffd27a;border-radius:999px;padding:6px 12px;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer}"
    + ".hxbot-chip:hover{background:rgba(255,185,56,.2)}"
    + ".hxbot-foot{display:flex;gap:8px;padding:11px;border-top:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.02)}"
    + ".hxbot-foot input{flex:1;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:11px 13px;color:#f0eee7;font-family:inherit;font-size:14px}"
    + ".hxbot-foot input:focus{outline:none;border-color:rgba(255,185,56,.6)}"
    + ".hxbot-send{background:linear-gradient(135deg,#ffb938,#f29a1a);border:0;border-radius:12px;color:#14161a;font-family:inherit;font-weight:800;font-size:14px;padding:0 16px;cursor:pointer}"
    + ".hxbot-wa{display:inline-block;margin-top:6px;color:#ffd27a;font-weight:800;text-decoration:underline}"
    + "@media(max-width:420px){.hxbot{left:12px;bottom:12px}.hxbot-btn{padding:11px 15px;font-size:14px}}"
    // Host pages style bare <button> elements (the contact page sets width:100%). Keep the widget controls at their own size.
    + ".hxbot .hxbot-btn,.hxbot .hxbot-send,.hxbot .hxbot-x,.hxbot .hxbot-chip{width:auto;margin:0}"
    + ".hxbot .hxbot-foot input{min-width:0}"

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  var root = el("div", "hxbot");
  var btn = el("button", "hxbot-btn");
  btn.type = "button";
  btn.setAttribute("aria-label", "افتح مساعد هيليكس");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-4-.9L3 21l1.9-4.6A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4z"/></svg><span>عايز تعرف حاجة؟</span>';

  var panel = el("div", "hxbot-panel");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "مساعد هيليكس");

  var head = el("div", "hxbot-head");
  var headTxt = el("div");
  headTxt.appendChild(el("b", null, "مساعد هيليكس"));
  headTxt.appendChild(el("small", null, "بيجاوب على طول · اطلب خدمتك من هنا"));
  var x = el("button", "hxbot-x", "×");
  x.type = "button";
  x.setAttribute("aria-label", "اقفل المساعد");
  head.appendChild(headTxt);
  head.appendChild(x);

  var body = el("div", "hxbot-body");
  body.setAttribute("aria-live", "polite");

  var chips = el("div", "hxbot-chips");

  var foot = el("form", "hxbot-foot");
  var input = el("input");
  input.type = "text";
  input.placeholder = "اكتب سؤالك هنا...";
  input.setAttribute("aria-label", "اكتب رسالتك");
  var send = el("button", "hxbot-send", "ابعت");
  send.type = "submit";
  foot.appendChild(input);
  foot.appendChild(send);

  panel.appendChild(head);
  panel.appendChild(body);
  panel.appendChild(chips);
  panel.appendChild(foot);
  root.appendChild(panel);
  root.appendChild(btn);

  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  function mount() {
    document.body.appendChild(root);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();

  /* ---------- conversation ---------- */
  var state = { step: "idle", name: "", phone: "", service: "", details: "" };

  function add(text, who) {
    var m = el("div", "hxbot-msg " + (who === "me" ? "hxbot-me" : "hxbot-bot"));
    m.textContent = text;
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
    return m;
  }

  function setChips(list) {
    chips.innerHTML = "";
    (list || []).forEach(function (label) {
      var c = el("button", "hxbot-chip", label);
      c.type = "button";
      c.addEventListener("click", function () { handle(label); });
      chips.appendChild(c);
    });
  }

  function botSay(text, list, delay) {
    var m = add("...", "bot");
    setTimeout(function () {
      m.textContent = text;
      body.scrollTop = body.scrollHeight;
      setChips(list);
    }, delay == null ? 420 : delay);
  }

  var MAIN_CHIPS = ["الأسعار", "مدة التسليم", "عايز أطلب", "كلّموني على واتساب"];

  function priceList() {
    return SERVICES.map(function (s) { return "• " + s.n + ": " + s.p; }).join("\n");
  }

  function findService(text) {
    var t = text.toLowerCase();
    var keys = [
      ["عروض تقديمية", ["عرض", "عروض", "powerpoint", "بوربوينت", "سلايد", "presentation"]],
      ["فيديوهات شرح متحركة", ["موشن", "شرح متحرك", "انيميشن", "animation", "فيديو شرح"]],
      ["أبحاث وملخصات", ["بحث", "أبحاث", "ملخص", "ملخصات", "research", "summary"]],
      ["تصميم مواقع وتطبيقات", ["موقع", "مواقع", "متجر", "تطبيق", "ويب", "website", "app"]],
      ["تصميم شعارات", ["شعار", "لوجو", "logo", "هوية"]],
      ["مونتاج وتعديل الفيديو", ["مونتاج", "تعديل فيديو", "editing", "video edit"]],
      ["سيرة ذاتية (CV)", ["سيرة", "cv", "resume", "سيفي"]],
      ["منصة لمدرس أو شركة", ["منصة", "منصات", "كورس", "كورسات", "platform", "lms", "سيستم"]]
    ];
    for (var i = 0; i < keys.length; i++) {
      for (var j = 0; j < keys[i][1].length; j++) {
        if (t.indexOf(keys[i][1][j]) > -1) return keys[i][0];
      }
    }
    return null;
  }

  function serviceInfo(name) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].n === name) return SERVICES[i];
    return null;
  }

  function waLink(text) {
    return "https://wa.me/" + WA_NUM + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  function answer(text) {
    var t = text.toLowerCase();

    if (state.step === "name") {
      if (text.trim().length < 2) { botSay("اكتب اسمك الكامل لو سمحت."); return; }
      state.name = text.trim();
      state.step = "phone";
      botSay("تمام يا " + state.name + " 👍 اكتب رقم الواتساب بتاعك.", []);
      return;
    }
    if (state.step === "phone") {
      var digits = text.replace(/[^0-9]/g, "");
      if (digits.length < 9) { botSay("الرقم مش مكتمل. اكتب رقم الموبايل بالكامل، مثال: 01012345678"); return; }
      state.phone = digits;
      state.step = "service";
      botSay("محتاج خدمة إيه؟ اختار من القائمة أو اكتبها.",
        SERVICES.map(function (s) { return s.n; }));
      return;
    }
    if (state.step === "service") {
      var found = findService(text) || text.trim();
      state.service = found;
      state.step = "details";
      botSay("آخر حاجة: اكتب تفاصيل الشغل والموعد اللي يناسبك.", []);
      return;
    }
    if (state.step === "details") {
      if (text.trim().length < 3) { botSay("اكتب تفاصيل أكتر شوية عشان نقدر نساعدك صح."); return; }
      state.details = text.trim();
      submit();
      return;
    }

    // idle: general questions
    if (/^(السلام|سلام|هاي|هلا|ازيك|أهلا|اهلا|صباح|مساء)/.test(t) || t === "ابدأ") {
      botSay("أهلاً بيك في هيليكس 👋\nتحب تعرف إيه؟ الأسعار، مدة التسليم، أو تسجل طلبك على طول.", MAIN_CHIPS);
      return;
    }
    if (t.indexOf("السعر") > -1 || t.indexOf("أسعار") > -1 || t.indexOf("اسعار") > -1 || t.indexOf("بكام") > -1 || t.indexOf("كام") > -1 || t.indexOf("تكلفة") > -1 || t.indexOf("price") > -1) {
      var s0 = findService(t);
      if (s0) { showService(s0); return; }
      botSay("دي أسعار الخدمات:\n" + priceList() + "\n\nالسعر النهائي بيتحدد قبل البدء حسب حجم الشغل.", ["عايز أطلب"].concat(MAIN_CHIPS.slice(1)));
      return;
    }
    if (t.indexOf("تسليم") > -1 || t.indexOf("مدة") > -1 || t.indexOf("امتى") > -1 || t.indexOf("إمتى") > -1 || t.indexOf("وقت") > -1 || t.indexOf("متى") > -1) {
      botSay(DELIVERY + "\nابعتلنا التفاصيل والموعد اللي يناسبك وأحنا نأكد عليك.", ["عايز أطلب"]);
      return;
    }
    if (t.indexOf("مين") > -1 || t.indexOf("لمين") > -1 || t.indexOf("بتشتغلوا") > -1 || t.indexOf("شغل مع") > -1) {
      botSay(AUDIENCE, ["الأسعار", "عايز أطلب"]);
      return;
    }
    if (t.indexOf("واتساب") > -1 || t.indexOf("رقم") > -1 || t.indexOf("تواصل") > -1 || t.indexOf("اتصل") > -1) {
      botSay("تقدر تكلّمنا على واتساب على 01277324517، أو تسجل طلبك هنا وأنا أبعته.", ["عايز أطلب"]);
      return;
    }
    if (t.indexOf("مين انت") > -1 || t.indexOf("انت مين") > -1 || t.indexOf("بوت") > -1) {
      botSay("أنا المساعد الآلي لموقع هيليكس. بجاوب على أسئلتك من خدماتنا وأسعارنا، وبسجل طلبك.");
      return;
    }
    if (t.indexOf("طلب") > -1 || t.indexOf("عايز") > -1 || t.indexOf("محتاج") > -1 || t.indexOf("أطلب") > -1 || t.indexOf("اطلب") > -1 || t.indexOf("order") > -1) {
      startOrder();
      return;
    }
    var s = findService(t);
    if (s) { showService(s); return; }

    botSay("مش متأكد إني فهمت قصدك. ممكن تسألني عن الأسعار أو مدة التسليم، أو تقولي عايز تطلب إيه وأنا أسجله.", MAIN_CHIPS);
  }

  function showService(name) {
    var s = serviceInfo(name);
    if (!s) { startOrder(); return; }
    botSay(s.n + "\n" + s.d + "\nالسعر: " + s.p + "\n" + DELIVERY, ["عايز أطلب " + s.n, "الأسعار"]);
  }

  function startOrder() {
    state = { step: "name", name: "", phone: "", service: "", details: "" };
    botSay("تمام، هسجل طلبك في دقيقة.\nالاسم الكامل؟", []);
  }

  function submit() {
    var name = state.name, phone = state.phone, service = state.service, details = state.details;
    state.step = "idle";
    var fsPayload = {
      _subject: SUBJECT,
      _template: "table",
      _captcha: "false",
      "الاسم": name,
      "رقم الهاتف": phone,
      "الخدمة": service,
      "التفاصيل": details,
      "المصدر": "مساعد الموقع"
    };
    var w3Payload = {
      access_key: W3_KEY,
      subject: SUBJECT,
      from_name: "موقع هيليكس",
      botcheck: false,
      "الاسم": name,
      "رقم الهاتف": phone,
      "الخدمة": service,
      "التفاصيل": details,
      "المصدر": "مساعد الموقع"
    };
    var orderText = "طلب جديد من موقع هيليكس\nالاسم: " + name + "\nرقم الهاتف: " + phone +
      "\nالخدمة: " + service + "\nالتفاصيل: " + details;

    // Immediate, honest state: we are sending. Not a receipt yet.
    var pending = add("بنسجل طلبك دلوقتي...", "bot");
    body.scrollTop = body.scrollHeight;

    var settled = false;
    var note = setTimeout(function () {
      if (!settled) pending.textContent = "بنسجل طلبك دلوقتي... لسه بنأكد الإرسال، مش محتاج تستنى في الصفحة.";
    }, 3000);

    function success() {
      if (settled) return;
      settled = true;
      clearTimeout(note);
      clearTimeout(guard);
      pending.textContent = "تم استلام طلبك يا " + name + " ✅\nهنراجع الطلب ونرد عليك على واتساب على " + phone + " في أقرب وقت.";
      setChips(["كلّموني على واتساب", "عايز أطلب حاجة تانية"]);
      body.scrollTop = body.scrollHeight;
    }

    // The request is either still in flight or already accepted by a provider.
    // Never tell the visitor it failed: say we are still waiting, and keep WhatsApp as a second option.
    function waiting(kind) {
      if (settled) return;
      settled = true;
      clearTimeout(note);
      clearTimeout(guard);
      pending.textContent = kind === "slow"
        ? "لسه بنستنى تأكيد استلام الطلب. مش محتاج تعيد الإرسال، ولو عايز تطمن كلّمنا على واتساب:"
        : "التأكيد لسه مجاش، ومش معانا دليل إن الطلب وصل. مش محتاج تعيد الإرسال، ولو عايز تطمن كلّمنا على واتساب:";
      var a = el("a", "hxbot-wa", "كلّمنا على واتساب");
      a.href = waLink(orderText);
      a.target = "_blank";
      a.rel = "noopener";
      pending.appendChild(document.createElement("br"));
      pending.appendChild(a);
      setChips(["عايز أطلب حاجة تانية"]);
      body.scrollTop = body.scrollHeight;
    }

    var ctl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    var signal = ctl ? ctl.signal : undefined;

    // One attempt against one provider. Resolves only when that provider acknowledges the send.
    function post(url, payload, ms) {
      return new Promise(function (resolve, reject) {
        var done = false;
        var t = setTimeout(function () {
          if (done) return;
          done = true;
          reject(new Error("timeout"));
        }, ms);
        fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload),
          keepalive: true,
          signal: signal
        }).then(function (r) {
          return r.text().then(function (txt) {
            var ok = false;
            try { ok = String(JSON.parse(txt).success) === "true"; } catch (err) { ok = false; }
            if (done) return;
            done = true;
            clearTimeout(t);
            if (r.ok && ok) { resolve(true); } else { reject(new Error("not acknowledged")); }
          });
        }).catch(function (err) {
          if (done) return;
          done = true;
          clearTimeout(t);
          reject(err);
        });
      });
    }

    var guard = setTimeout(function () {
      if (settled) return;
      if (ctl) { try { ctl.abort(); } catch (e) {} }
      waiting("slow");
    }, 180000);

    try {
      // Web3Forms first, FormSubmit as the second try, never a false failure.
      post(WEB3, w3Payload, 45000)
        .then(success)
        .catch(function () { return post(ENDPOINT, fsPayload, 120000).then(success); })
        .catch(function () { waiting("error"); });
    } catch (e) {
      waiting("error");
    }
  }

  function handle(text) {
    var t = text.trim();
    if (!t) return;
    add(t, "me");
    input.value = "";
    setChips([]);

    if (t === "كلّموني على واتساب") {
      var link = waLink("مرحبًا، عايز أستفسر عن خدمة من موقع هيليكس");
      var m = el("div", "hxbot-msg hxbot-bot");
      m.textContent = "ده رابط واتساب: ";
      var a = el("a", "hxbot-wa", "اضغط هنا وكلّمنا");
      a.href = link;
      a.target = "_blank";
      a.rel = "noopener";
      m.appendChild(a);
      body.appendChild(m);
      body.scrollTop = body.scrollHeight;
      return;
    }
    if (t === "عايز أطلب حاجة تانية" || t === "عايز أطلب") { startOrder(); return; }
    if (t.indexOf("عايز أطلب ") === 0) {
      state = { step: "name", name: "", phone: "", service: t.replace("عايز أطلب ", ""), details: "" };
      botSay("تمام، " + state.service + ".\nالاسم الكامل؟", []);
      return;
    }
    answer(t);
  }

  foot.addEventListener("submit", function (e) {
    e.preventDefault();
    handle(input.value);
  });

  function openPanel() {
    root.classList.add("open");
    btn.querySelector("span").textContent = "اقفل";
    if (!body.childNodes.length) {
      botSay("أهلاً بيك في هيليكس 👋\nأنا مساعد الموقع. اسألني عن أي خدمة أو سعر، أو قولي \"عايز أطلب\" وأنا أسجل طلبك.", MAIN_CHIPS, 120);
    }
    setTimeout(function () { input.focus(); }, 60);
  }
  function closePanel() {
    root.classList.remove("open");
    btn.querySelector("span").textContent = "عايز تعرف حاجة؟";
  }

  btn.addEventListener("click", function () {
    if (root.classList.contains("open")) closePanel(); else openPanel();
  });
  x.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePanel();
  });
})();
