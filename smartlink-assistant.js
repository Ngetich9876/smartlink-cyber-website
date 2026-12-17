(() => {
  "use strict";

  const CONFIG = {
    apiBase: "https://YOUR-WORKER.workers.dev",
    businessName: "Smartlink Cyber & Photostudio",
    whatsapp: "254721930536",
    phoneDisplay: "0721 930 536",
    accent: "#1457a6"
  };

  if (document.getElementById("smartlink-ai-launcher")) return;

  const css = `
  #smartlink-ai-launcher{position:fixed;right:22px;bottom:22px;z-index:99998;border:0;border-radius:999px;background:${CONFIG.accent};color:#fff;padding:14px 19px;font:600 15px system-ui;box-shadow:0 8px 28px #0003;cursor:pointer}
  #smartlink-ai-panel{position:fixed;right:22px;bottom:84px;width:min(380px,calc(100vw - 28px));height:min(590px,calc(100vh - 115px));z-index:99999;background:#fff;border:1px solid #dbe3ed;border-radius:18px;box-shadow:0 18px 55px #10243b35;display:none;overflow:hidden;font:14px system-ui;color:#172235}
  #smartlink-ai-panel *{box-sizing:border-box}
  #smartlink-ai-head{background:${CONFIG.accent};color:white;padding:15px;display:flex;align-items:center;justify-content:space-between}
  #smartlink-ai-head strong{display:block;font-size:15px}
  #smartlink-ai-head small{opacity:.86}
  #smartlink-ai-close{border:0;background:transparent;color:white;font-size:24px;cursor:pointer}
  #smartlink-ai-body{height:calc(100% - 132px);overflow:auto;padding:14px;background:#f6f8fb}
  .sl-msg{max-width:88%;padding:10px 12px;border-radius:13px;margin:0 0 10px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
  .sl-bot{background:#fff;border:1px solid #e4eaf1;border-top-left-radius:4px}
  .sl-user{background:#dceaff;margin-left:auto;border-top-right-radius:4px}
  #smartlink-ai-form{display:flex;gap:7px;padding:10px;border-top:1px solid #e6ebf1;background:white}
  #smartlink-ai-input{min-width:0;flex:1;border:1px solid #cbd5e1;border-radius:10px;padding:11px;font:14px system-ui}
  #smartlink-ai-send{border:0;border-radius:10px;background:${CONFIG.accent};color:white;padding:0 15px;font-weight:600;cursor:pointer}
  #smartlink-ai-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}
  .sl-action{border:1px solid #b8cbe0;background:#fff;color:#174b80;border-radius:18px;padding:7px 10px;cursor:pointer;font-size:12px}
  #smartlink-ai-foot{font-size:10px;color:#64748b;text-align:center;padding:5px;background:white}
  .sl-form{display:grid;gap:8px;margin-top:9px}
  .sl-form input,.sl-form textarea,.sl-form select{width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:9px;font:13px system-ui;background:white}
  .sl-form textarea{min-height:65px;resize:vertical}
  .sl-submit{background:${CONFIG.accent};color:white;border:0;border-radius:9px;padding:10px;font-weight:600;cursor:pointer}
  @media(max-width:480px){#smartlink-ai-launcher{right:14px;bottom:14px}#smartlink-ai-panel{right:10px;bottom:75px}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const launcher = document.createElement("button");
  launcher.id = "smartlink-ai-launcher";
  launcher.type = "button";
  launcher.textContent = "💬 Chat with Smartlink AI";
  launcher.setAttribute("aria-label", "Open Smartlink AI Assistant");

  const panel = document.createElement("section");
  panel.id = "smartlink-ai-panel";
  panel.innerHTML = `
    <header id="smartlink-ai-head">
      <div><strong>Smartlink AI Assistant</strong><small>Digital service help • Njipiship</small></div>
      <button id="smartlink-ai-close" aria-label="Close chat">&times;</button>
    </header>
    <div id="smartlink-ai-body" aria-live="polite"></div>
    <form id="smartlink-ai-form">
      <input id="smartlink-ai-input" maxlength="1500" autocomplete="off" placeholder="Type your question..." aria-label="Your message">
      <button id="smartlink-ai-send" type="submit">Send</button>
    </form>
    <div id="smartlink-ai-foot">AI assistant for Smartlink. A person reviews and completes service requests.</div>
  `;
  document.body.append(launcher, panel);

  const body = panel.querySelector("#smartlink-ai-body");
  const form = panel.querySelector("#smartlink-ai-form");
  const input = panel.querySelector("#smartlink-ai-input");
  const send = panel.querySelector("#smartlink-ai-send");
  const history = [];

  function addMessage(text, who = "bot") {
    const item = document.createElement("div");
    item.className = `sl-msg ${who === "user" ? "sl-user" : "sl-bot"}`;
    item.textContent = text;
    body.appendChild(item);
    body.scrollTop = body.scrollHeight;
  }

  function addActions() {
    const wrap = document.createElement("div");
    wrap.id = "smartlink-ai-actions";
    [
      ["Our services", "What services does Smartlink offer?"],
      ["Request a service", "__request__"],
      ["WhatsApp", "__whatsapp__"]
    ].forEach(([label, value]) => {
      const b = document.createElement("button");
      b.className = "sl-action";
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", () => {
        if (value === "__request__") showRequestForm();
        else if (value === "__whatsapp__") window.open(`https://wa.me/${CONFIG.whatsapp}`, "_blank", "noopener");
        else sendMessage(value);
      });
      wrap.appendChild(b);
    });
    body.appendChild(wrap);
  }

  function showRequestForm() {
    const card = document.createElement("div");
    card.className = "sl-msg sl-bot";
    card.style.maxWidth = "100%";
    card.innerHTML = `
      <strong>Request a Smartlink service</strong>
      <form class="sl-form">
        <input name="name" placeholder="Your name" maxlength="100" required>
        <input name="phone" placeholder="Phone number" maxlength="30" required>
        <select name="service" required>
          <option value="">Choose a service</option>
          <option>Printing / photocopying</option><option>Scanning / lamination</option>
          <option>Typing / typesetting</option><option>Graphic design</option>
          <option>KRA / HELB / eCitizen / online assistance</option>
          <option>Photography / passport photos</option><option>Computer repair / support</option>
          <option>Other enquiry</option>
        </select>
        <textarea name="details" placeholder="Describe what you need. Do not include passwords, PINs, OTPs or sensitive ID details." maxlength="2000" required></textarea>
        <button class="sl-submit" type="submit">Send request to Smartlink</button>
      </form>`;
    const reqForm = card.querySelector("form");
    reqForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(reqForm).entries());
      const btn = reqForm.querySelector("button");
      btn.disabled = true;
      btn.textContent = "Sending…";
      try {
        const res = await fetch(`${CONFIG.apiBase}/api/requests`, {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(data)
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error || "Could not send request.");
        card.remove();
        addMessage(`Thank you, ${data.name}. Your request has been sent to Smartlink. Your reference is ${result.reference}. The team will contact you to confirm details and any charges.`);
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "Try again";
        addMessage(`Sorry, the request could not be sent: ${err.message}. Please contact us on WhatsApp ${CONFIG.phoneDisplay}.`);
      }
    });
    body.appendChild(card);
    body.scrollTop = body.scrollHeight;
  }

  async function sendMessage(message) {
    const clean = String(message || "").trim();
    if (!clean) return;
    addMessage(clean, "user");
    history.push({role: "user", content: clean});
    input.value = "";
    send.disabled = true;
    send.textContent = "…";
    try {
      const res = await fetch(`${CONFIG.apiBase}/api/chat`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({messages: history.slice(-12)})
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Assistant is temporarily unavailable.");
      const reply = data.reply || "Please contact Smartlink directly for assistance.";
      history.push({role: "assistant", content: reply});
      addMessage(reply);
    } catch (err) {
      addMessage(`I am temporarily unable to answer. Please contact Smartlink on WhatsApp ${CONFIG.phoneDisplay} or email ngejosphat@gmail.com.`);
    } finally {
      send.disabled = false;
      send.textContent = "Send";
      input.focus();
    }
  }

  launcher.addEventListener("click", () => {
    panel.style.display = "block";
    launcher.style.display = "none";
    if (!body.dataset.started) {
      addMessage("Hello and welcome to Smartlink Cyber & Photostudio Njipiship! I am Smartlink's AI assistant. I can explain our services, answer general questions and send your service request to our team. A Smartlink team member reviews and completes the actual work. How can I help you today?");
      addActions();
      body.dataset.started = "1";
    }
    input.focus();
  });
  panel.querySelector("#smartlink-ai-close").addEventListener("click", () => {
    panel.style.display = "none";
    launcher.style.display = "block";
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });
})();
