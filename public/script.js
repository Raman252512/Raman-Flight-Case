const nav = document.querySelector('#site-nav');
const menu = document.querySelector('.menu-toggle');
if (nav && menu) {
  menu.hidden = false;
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
}
const photo = document.querySelector('.lightbox');
if (typeof photo?.showModal === 'function') {
  photo.querySelector('button').addEventListener('click', () => photo.close());
  photo.addEventListener('click', (event) => { if (event.target === photo) photo.close(); });
  for (const link of document.querySelectorAll('[data-gallery]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = photo.querySelector('img');
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      photo.showModal();
    });
  }
}
const form = document.querySelector('#quote');
if (form) {
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('button[type="submit"]');
  const category = new URLSearchParams(location.search).get('case');
  if ([...form.elements.caseType.options].some(({ value }) => value === category)) {
    form.elements.caseType.value = category;
  }
  // After the request is saved, offer the same details as a ready WhatsApp message. The customer presses send.
  const next = document.createElement('a');
  next.className = 'button form-whatsapp';
  next.target = '_blank';
  next.rel = 'noopener';
  next.hidden = true;
  next.textContent = 'Also send it on WhatsApp ↗';
  status.after(next);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const field = (name) => form.elements[name].value.trim();
    const details = `New quote request from the website\n\nName: ${field('name')}\nPhone: ${field('phone')}\nEmail: ${field('email')}\nCase: ${form.elements.caseType.selectedOptions[0].textContent}\nDetails: ${field('message').slice(0, 1200)}`;
    next.hidden = true;
    submit.disabled = true;
    status.hidden = false;
    status.dataset.state = '';
    status.textContent = 'Sending your request…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new URLSearchParams(new FormData(form))
      });
      const result = await response.json();
      status.textContent = result.message;
      status.dataset.state = response.ok ? 'success' : 'error';
      if (response.ok) {
        next.href = 'https://wa.me/918087909448?text=' + encodeURIComponent(details);
        next.hidden = false;
        form.reset();
      }
    } catch {
      status.textContent = 'We couldn’t confirm that your request was received. Please try again or contact us on WhatsApp.';
      status.dataset.state = 'error';
    } finally {
      submit.disabled = false;
      status.focus();
    }
  });
}


// AI requests stay on our backend; credentials never reach the browser.
const whatsappLauncher = document.querySelector('.whatsapp');
if (whatsappLauncher) {
  const social = document.createElement('aside');
  social.className = 'social-dock';
  social.setAttribute('aria-label', 'Connect with Raman Flight Case');
  social.innerHTML = `<div class="social-links" id="social-links" hidden><a class="social-option instagram" href="/social-coming-soon?platform=instagram"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><span>Instagram<small>Coming soon</small></span></a><a class="social-option facebook" href="/social-coming-soon?platform=facebook"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14 22v-9h3l.5-4H14V7c0-1.2.3-2 2-2h2V1.4A24 24 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v9z"/></svg><span>Facebook<small>Coming soon</small></span></a></div><button class="social-toggle" type="button" aria-expanded="false" aria-controls="social-links" aria-label="Open contact options"><span class="social-hint">Let’s connect</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></button>`;
  whatsappLauncher.before(social);
  const links = social.querySelector('.social-links');
  whatsappLauncher.className = 'social-option whatsapp-option';
  whatsappLauncher.setAttribute('aria-label', 'WhatsApp · Open AI case assistant');
  whatsappLauncher.setAttribute('aria-haspopup', 'dialog');
  const label = document.createElement('span'); label.textContent = 'WhatsApp';
  const sub = document.createElement('small'); sub.textContent = 'Ask our assistant'; label.append(sub);
  whatsappLauncher.append(label); links.prepend(whatsappLauncher);
  const toggle = social.querySelector('.social-toggle');
  function setSocial(open) { links.hidden = !open; toggle.setAttribute('aria-expanded',String(open)); toggle.setAttribute('aria-label',open ? 'Close contact options' : 'Open contact options'); social.classList.toggle('expanded',open); }
  toggle.addEventListener('click', () => setSocial(links.hidden));
  document.addEventListener('click', event => { if (!social.contains(event.target)) setSocial(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !links.hidden) { setSocial(false); toggle.focus(); } });
  const panel = document.createElement('dialog');
  panel.className = 'case-chat'; panel.setAttribute('aria-labelledby','case-chat-title');
  panel.innerHTML = `<header class="chat-header"><div><strong id="case-chat-title">Raman AI assistant</strong><small>Case advice · Human help on WhatsApp</small></div><button type="button" class="chat-language" hidden>भाषा / Language</button><button type="button" class="chat-close" aria-label="Close chat">×</button></header><div class="chat-start"><p>भाषा चुनें · Choose your language · भाषा निवडा</p><button type="button" lang="hi" data-lang="hi">हिंदी</button><button type="button" lang="en" data-lang="en">English</button><button type="button" lang="mr" data-lang="mr">मराठी</button></div><div class="chat-body" hidden><div class="chat-messages" role="log" aria-live="polite" aria-relevant="additions"></div><div class="chat-options"><button type="button"></button><button type="button"></button><button type="button"></button></div><form class="chat-compose"><label class="chat-label" for="chat-input">Your question or case requirements</label><div><input id="chat-input" maxlength="600" autocomplete="off" required><button type="submit">Send</button></div></form><a class="chat-whatsapp" href="https://wa.me/918087909448">Continue on WhatsApp ↗</a><p class="chat-note"></p></div>`;
  document.body.append(panel);
  const log = panel.querySelector('.chat-messages'), input = panel.querySelector('input'), transfer = panel.querySelector('.chat-whatsapp');
  const history = [], conversation = []; let busy = false;
  function say(message, from = 'assistant') {
    const bubble = document.createElement('p'); bubble.className = `chat-bubble ${from}`; bubble.textContent = message; log.append(bubble); log.scrollTop = log.scrollHeight; return bubble;
  }
  const languages = {
    hi: { hello: 'नमस्ते! आपको किस सामान के लिए फ्लाइट केस चाहिए? अभी वेबसाइट से ऑर्डर पर 20% छूट है।', label: 'अपना सवाल या केस की ज़रूरत लिखें', hint: 'जैसे: मिक्सर के लिए केस चाहिए', send: 'भेजें', options: ['कीमत', 'कस्टम केस', 'डिलीवरी'], more: 'WhatsApp पर बात करें ↗', wait: 'लिख रहा हूँ…', limit: 'अभी बहुत सारे मैसेज आ चुके हैं। कृपया WhatsApp पर हमसे बात करें।', fail: 'अभी जवाब नहीं मिल पाया। थोड़ी देर बाद कोशिश करें या WhatsApp पर बात करें।', note: 'जवाब AI देता है और Cloudflare पर प्रोसेस होता है। निजी जानकारी न लिखें। WhatsApp पर मैसेज आपके भेजने पर ही जाएगा।', start: 'नमस्ते Raman Flight Case! मेरी ज़रूरत / सवाल:' },
    en: { hello: 'Hello! What equipment do you need a flight case for? Orders from the website get 20% off now.', label: 'Your question or case requirements', hint: 'Example: I need a case for a mixer', send: 'Send', options: ['Price', 'Custom case', 'Delivery'], more: 'Continue on WhatsApp ↗', wait: 'Typing…', limit: 'There have been a lot of messages. Please talk to us on WhatsApp.', fail: 'I could not reply just now. Try again in a little while, or talk to us on WhatsApp.', note: 'Replies are written by AI and processed by Cloudflare. Don’t share private information. Your WhatsApp message goes only when you press send.', start: 'Hello Raman Flight Case! My requirements / questions:' },
    mr: { hello: 'नमस्कार! तुम्हाला कोणत्या सामानासाठी फ्लाइट केस हवी आहे? सध्या वेबसाइटवरून ऑर्डर केल्यास 20% सूट आहे.', label: 'तुमचा प्रश्न किंवा केसची गरज लिहा', hint: 'उदा. मिक्सरसाठी केस हवी आहे', send: 'पाठवा', options: ['किंमत', 'कस्टम केस', 'डिलिव्हरी'], more: 'WhatsApp वर बोला ↗', wait: 'लिहित आहे…', limit: 'सध्या खूप मेसेज आले आहेत. कृपया WhatsApp वर आमच्याशी बोला.', fail: 'आत्ता उत्तर देता आले नाही. थोड्या वेळाने प्रयत्न करा किंवा WhatsApp वर बोला.', note: 'उत्तरे AI देते आणि ती Cloudflare वर प्रोसेस होतात. खाजगी माहिती लिहू नका. तुम्ही पाठवल्यावरच WhatsApp मेसेज जाईल.', start: 'नमस्कार Raman Flight Case! माझी गरज / प्रश्न:' }
  };
  const start = panel.querySelector('.chat-start'), body = panel.querySelector('.chat-body'), change = panel.querySelector('.chat-language');
  let lang = '', t;
  function choose(code) {
    if (busy) return;
    const fresh = lang !== code;
    lang = code; t = languages[code];
    try { sessionStorage.setItem('chat-language', code); } catch {}
    body.lang = code; start.hidden = true; body.hidden = false; change.hidden = false;
    panel.querySelector('.chat-label').textContent = t.label; input.placeholder = t.hint;
    panel.querySelector('.chat-compose button').textContent = t.send;
    panel.querySelectorAll('.chat-options button').forEach((button, i) => { button.textContent = t.options[i]; });
    transfer.textContent = t.more; panel.querySelector('.chat-note').textContent = t.note;
    if (fresh) { log.replaceChildren(); history.length = conversation.length = 0; transfer.href = 'https://wa.me/918087909448'; say(t.hello); }
    if (panel.open) input.focus();
  }
  start.addEventListener('click', (event) => { const button = event.target.closest('[data-lang]'); if (button) choose(button.dataset.lang); });
  change.addEventListener('click', () => { if (busy) return; start.hidden = false; body.hidden = true; change.hidden = true; start.querySelector('button').focus(); });
  async function reply(value) {
    const message = value.trim().slice(0,600); if (!message || busy) return;
    busy = true; say(message,'visitor'); history.push(message); if (history.length > 8) history.shift();
    transfer.href = 'https://wa.me/918087909448?text=' + encodeURIComponent(t.start + '\n\n' + history.map((item,index) => `${index+1}. ${item}`).join('\n'));
    conversation.push({role:'user',content:message});
    panel.querySelectorAll('form button,.chat-options button').forEach(b => b.disabled = true);
    const pending = say(t.wait);
    try {
      const response = await fetch('/api/chat',{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams({lang,messages:JSON.stringify(conversation.slice(-11))}),signal:AbortSignal.timeout(25000)});
      const result = await response.json();
      const answer = response.ok && typeof result.message === 'string' ? result.message.slice(0,1200) : response.status === 429 ? t.limit : t.fail;
      pending.textContent = answer;
      if (response.ok) conversation.push({role:'assistant',content:answer});
      else conversation.pop();
    } catch {
      pending.textContent = t.fail;
      conversation.pop();
    } finally {
      busy = false; panel.querySelectorAll('form button,.chat-options button').forEach(b => b.disabled = false); log.scrollTop = log.scrollHeight;
    }
  }
  whatsappLauncher.addEventListener('click', event => { event.preventDefault(); setSocial(false); panel.showModal();
    let saved = ''; try { saved = sessionStorage.getItem('chat-language'); } catch {}
    if (!lang && Object.hasOwn(languages, saved ?? '')) choose(saved); else if (lang) input.focus();
  });
  panel.querySelector('.chat-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => { if (event.target === panel) panel.close(); });
  panel.querySelector('form').addEventListener('submit', event => { event.preventDefault(); const value = input.value; input.value = ''; reply(value); });
  panel.querySelectorAll('.chat-options button').forEach(button => button.addEventListener('click', () => reply(button.textContent)));
}
// New media is published only through the authenticated admin dashboard.
const gallery = document.querySelector('.gallery');
if (gallery) fetch('/api/media').then(r => r.ok ? r.json() : {items:[]}).then(({items}) => {
  for (const item of (Array.isArray(items) ? items : []).slice(0,200)) {
    if (!/^[a-f0-9-]{36}$/.test(item.id)) continue;
    const figure = document.createElement('figure');
    const video = item.type?.startsWith('video/');
    const media = document.createElement(video ? 'video' : 'img');
    media.src = '/media/' + item.id;
    if (video) { media.controls = true; media.preload = 'metadata'; media.playsInline = true; }
    else { media.alt = String(item.title); media.loading = 'lazy'; media.decoding = 'async'; }
    const caption = document.createElement('figcaption'); caption.textContent = String(item.title);
    figure.append(media,caption); gallery.append(figure);
  }
}).catch(() => {});
