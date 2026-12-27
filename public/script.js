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
  social.innerHTML = `<div class="social-links" id="social-links" hidden><a class="social-option instagram" href="https://www.instagram.com/ramanflightcase/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><span>Instagram<small>@ramanflightcase</small></span></a><a class="social-option facebook" href="/social-coming-soon?platform=facebook"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14 22v-9h3l.5-4H14V7c0-1.2.3-2 2-2h2V1.4A24 24 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v9z"/></svg><span>Facebook<small>Coming soon</small></span></a></div><button class="social-toggle" type="button" aria-expanded="false" aria-controls="social-links" aria-label="Open contact options"><span class="social-hint">Let’s connect</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></button>`;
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
  panel.innerHTML = `<header class="chat-header"><div><strong id="case-chat-title">Raman AI assistant</strong><small>Case advice · Human help on WhatsApp</small></div><button type="button" class="chat-language" hidden>भाषा / Language</button><button type="button" class="chat-close" aria-label="Close chat">×</button></header><div class="chat-start"><p>भाषा चुनें · Choose your language · भाषा निवडा</p><button type="button" lang="hi" data-lang="hi">हिंदी</button><button type="button" lang="en" data-lang="en">English</button><button type="button" lang="mr" data-lang="mr">मराठी</button></div><div class="chat-body" hidden><div class="chat-messages" role="log" aria-live="polite" aria-relevant="additions"></div><div class="chat-options"></div><form class="chat-compose"><label class="chat-label" for="chat-input">Your question or case requirements</label><div><input id="chat-input" maxlength="600" autocomplete="off" required><button type="submit">Send</button></div></form><a class="chat-whatsapp" href="https://wa.me/918087909448" target="_blank" rel="noopener">Continue on WhatsApp ↗</a><p class="chat-note"></p></div>`;
  document.body.append(panel);
  const log = panel.querySelector('.chat-messages'), input = panel.querySelector('input'), transfer = panel.querySelector('.chat-whatsapp'), choices = panel.querySelector('.chat-options');
  // The questions are fixed, so every customer is asked the same things. AI only answers what a visitor types as a question.
  // Each step: [short label for WhatsApp, question, options, hint for typing].
  const languages = {
    hi: {
      hello: 'नमस्ते! 7 छोटे सवाल हैं, फिर कोटेशन WhatsApp पर मिलेगा। वेबसाइट से ऑर्डर पर अभी 20% छूट है।',
      steps: [
        ['सामान', 'किस सामान के लिए केस चाहिए?', ['मिक्सर', 'एम्प्लीफायर', 'DJ कंट्रोलर', 'कीबोर्ड', 'TV / LED', 'स्टेज लाइट', 'कैमरा'], 'या सामान का नाम लिखें'],
        ['मॉडल / साइज़', 'सामान का मॉडल या साइज़ क्या है? (लंबाई × चौड़ाई × ऊँचाई, cm)', ['साइज़ पता नहीं, फोटो भेजूँगा'], 'जैसे: Yamaha MG16XU या 45 × 50 × 13'],
        ['कितने केस', 'कितने केस चाहिए?', ['1', '2', '3 से 5', '5 से ज़्यादा'], 'या संख्या लिखें'],
        ['अंदर का हिस्सा', 'अंदर कैसा चाहिए?', ['सामान के नाप का फोम', 'खाने (divider)', 'आप सलाह दें'], 'या अपनी ज़रूरत लिखें'],
        ['पहिए', 'पहिए चाहिए?', ['हाँ', 'नहीं', 'आप सलाह दें'], 'या अपनी ज़रूरत लिखें'],
        ['शहर', 'डिलीवरी किस शहर में चाहिए?', ['मुंबई', 'ठाणे', 'नवी मुंबई', 'वसई-विरार'], 'या शहर का नाम लिखें'],
        ['कब तक', 'कब तक चाहिए?', ['1 हफ्ते में', '2 हफ्ते में', '1 महीने में', 'जल्दी नहीं है'], 'या तारीख लिखें']
      ],
      done: 'धन्यवाद! आपकी पूरी जानकारी नीचे है। हरा बटन दबाकर WhatsApp पर भेजें, हम कीमत बताएँगे।', edit: '← पिछला सवाल', ask: 'मुझे कुछ पूछना है', askNow: 'पूछिए, आपका सवाल क्या है?', again: 'फिर से शुरू करें', type: 'अपना सवाल लिखें',
      label: 'अपना जवाब लिखें या ऊपर से चुनें', send: 'भेजें', more: 'WhatsApp पर भेजें ↗', wait: 'लिख रहा हूँ…', limit: 'अभी इस सवाल का जवाब नहीं दे सकता। WhatsApp पर पूछें, हम जवाब देंगे।', fail: 'अभी जवाब नहीं मिल पाया। यह सवाल WhatsApp मैसेज में जोड़ दिया है।',
      note: 'सवालों के जवाब AI देता है (Cloudflare)। निजी जानकारी न लिखें। WhatsApp मैसेज आपके भेजने पर ही जाएगा।', start: 'नमस्ते Raman Flight Case! मुझे फ्लाइट केस चाहिए।', offer: 'वेबसाइट ऑफ़र: 20% छूट', asked: 'मेरे सवाल', reply: 'AI का जवाब', price: 'कृपया कीमत बताएँ।'
    },
    en: {
      hello: 'Hello! Answer 7 short questions and get your quotation on WhatsApp. Website orders get 20% off now.',
      steps: [
        ['Equipment', 'What equipment is the case for?', ['Mixer', 'Amplifier', 'DJ controller', 'Keyboard', 'TV / LED', 'Stage light', 'Camera'], 'Or type the equipment name'],
        ['Model / size', 'What is the model or size? (length × width × height, cm)', ['Not sure, I’ll send a photo'], 'Example: Yamaha MG16XU or 45 × 50 × 13'],
        ['Number of cases', 'How many cases do you need?', ['1', '2', '3 to 5', 'More than 5'], 'Or type a number'],
        ['Inside', 'What do you want inside?', ['Foam cut to fit', 'Dividers', 'Please suggest'], 'Or type what you need'],
        ['Wheels', 'Do you need wheels?', ['Yes', 'No', 'Please suggest'], 'Or type what you need'],
        ['City', 'Which city should we deliver to?', ['Mumbai', 'Thane', 'Navi Mumbai', 'Vasai-Virar'], 'Or type your city'],
        ['Needed by', 'When do you need it?', ['Within 1 week', 'Within 2 weeks', 'Within 1 month', 'No hurry'], 'Or type a date']
      ],
      done: 'Thank you! Your details are below. Press the green button to send them on WhatsApp and we’ll share the price.', edit: '← Previous question', ask: 'I have a question', askNow: 'Sure, what would you like to know?', again: 'Start again', type: 'Type your question',
      label: 'Type your answer or choose one above', send: 'Send', more: 'Send on WhatsApp ↗', wait: 'Typing…', limit: 'I can’t answer this one now. Ask us on WhatsApp and we’ll reply.', fail: 'I could not reply just now. Your question has been added to the WhatsApp message.',
      note: 'Questions are answered by AI (Cloudflare). Don’t share private information. Your WhatsApp message goes only when you press send.', start: 'Hello Raman Flight Case! I need a flight case.', offer: 'Website offer: 20% off', asked: 'My questions', reply: 'AI answered', price: 'Please share the price.'
    },
    mr: {
      hello: 'नमस्कार! 7 छोटे प्रश्न आहेत, मग कोटेशन WhatsApp वर मिळेल. वेबसाइटवरून ऑर्डर केल्यास सध्या 20% सूट आहे.',
      steps: [
        ['सामान', 'कोणत्या सामानासाठी केस हवी आहे?', ['मिक्सर', 'अ‍ॅम्प्लिफायर', 'DJ कंट्रोलर', 'कीबोर्ड', 'TV / LED', 'स्टेज लाइट', 'कॅमेरा'], 'किंवा सामानाचे नाव लिहा'],
        ['मॉडेल / साइज', 'सामानाचे मॉडेल किंवा साइज काय आहे? (लांबी × रुंदी × उंची, cm)', ['साइज माहीत नाही, फोटो पाठवतो'], 'उदा. Yamaha MG16XU किंवा 45 × 50 × 13'],
        ['किती केस', 'किती केस हव्या आहेत?', ['1', '2', '3 ते 5', '5 पेक्षा जास्त'], 'किंवा संख्या लिहा'],
        ['आतील भाग', 'आत काय हवे आहे?', ['सामानाच्या मापाचा फोम', 'कप्पे (divider)', 'तुम्ही सुचवा'], 'किंवा तुमची गरज लिहा'],
        ['चाके', 'चाके हवी आहेत का?', ['हो', 'नाही', 'तुम्ही सुचवा'], 'किंवा तुमची गरज लिहा'],
        ['शहर', 'डिलिव्हरी कोणत्या शहरात हवी आहे?', ['मुंबई', 'ठाणे', 'नवी मुंबई', 'वसई-विरार'], 'किंवा शहराचे नाव लिहा'],
        ['कधीपर्यंत', 'कधीपर्यंत हवी आहे?', ['1 आठवड्यात', '2 आठवड्यांत', '1 महिन्यात', 'घाई नाही'], 'किंवा तारीख लिहा']
      ],
      done: 'धन्यवाद! तुमची सर्व माहिती खाली आहे. हिरवे बटण दाबून WhatsApp वर पाठवा, आम्ही किंमत सांगू.', edit: '← मागील प्रश्न', ask: 'मला काही विचारायचे आहे', askNow: 'विचारा, तुमचा प्रश्न काय आहे?', again: 'पुन्हा सुरू करा', type: 'तुमचा प्रश्न लिहा',
      label: 'तुमचे उत्तर लिहा किंवा वरून निवडा', send: 'पाठवा', more: 'WhatsApp वर पाठवा ↗', wait: 'लिहित आहे…', limit: 'आत्ता या प्रश्नाचे उत्तर देता येत नाही. WhatsApp वर विचारा, आम्ही उत्तर देऊ.', fail: 'आत्ता उत्तर देता आले नाही. हा प्रश्न WhatsApp मेसेजमध्ये जोडला आहे.',
      note: 'प्रश्नांची उत्तरे AI देते (Cloudflare). खाजगी माहिती लिहू नका. तुम्ही पाठवल्यावरच WhatsApp मेसेज जाईल.', start: 'नमस्कार Raman Flight Case! मला फ्लाइट केस हवी आहे.', offer: 'वेबसाइट ऑफर: 20% सूट', asked: 'माझे प्रश्न', reply: 'AI चे उत्तर', price: 'कृपया किंमत सांगा.'
    }
  };
  const start = panel.querySelector('.chat-start'), body = panel.querySelector('.chat-body'), change = panel.querySelector('.chat-language');
  let lang = '', t, step = 0, answers = [], questions = [], asking = false, busy = false;
  function say(message, from = 'assistant') {
    const bubble = document.createElement('p'); bubble.className = `chat-bubble ${from}`; bubble.textContent = message; log.append(bubble); log.scrollTop = log.scrollHeight; return bubble;
  }
  const details = () => answers.map((answer, i) => `${t.steps[i][0]}: ${answer}`);
  function updateLink() {
    const asked = questions.slice(-5).flatMap(([question, answer], i) => [`${i + 1}. ${question}`, ...(answer ? [`   ${t.reply}: ${answer.slice(0, 220)}`] : [])]);
    transfer.href = 'https://wa.me/918087909448?text=' + encodeURIComponent([t.start, '', ...details(), ...(asked.length ? ['', `${t.asked}:`, ...asked] : []), '', t.offer, t.price].join('\n'));
  }
  function button(text, action, quiet) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = text; if (quiet) b.className = 'quiet';
    b.addEventListener('click', () => { if (!busy) action(); }); return b;
  }
  function show(ask = true) {
    asking = false;
    const current = t.steps[step];
    if (current) {
      if (ask) say(`${step + 1}/${t.steps.length}  ${current[1]}`);
      input.placeholder = current[3];
      choices.replaceChildren(...current[2].map((option) => button(option, () => answer(option))), ...(step ? [button(t.edit, () => { step -= 1; answers.length = step; updateLink(); show(); }, true)] : []), button(t.ask, () => { asking = true; say(t.askNow); input.placeholder = t.type; input.focus(); }, true));
    } else {
      if (ask) say(`${t.done}\n\n${details().join('\n')}`);
      input.placeholder = t.type;
      choices.replaceChildren(button(t.edit, () => { step -= 1; answers.length = step; updateLink(); show(); }, true), button(t.again, begin, true));
    }
    transfer.classList.toggle('ready', !current);
    updateLink(); log.scrollTop = log.scrollHeight;
  }
  function begin() { log.replaceChildren(); step = 0; answers = []; questions = []; say(t.hello); show(); }
  function answer(value) { say(value, 'visitor'); answers[step] = value; step += 1; show(); }
  // A typed line counts as a question when it ends in a question mark or starts or ends like one.
  const looksLikeQuestion = (text) => /[?？]\s*$/.test(text) || /^(what|how|when|where|why|which|who|can|do|does|is|are|will)\b/i.test(text) || /\b(kya|kitna|kitne|kitni|kab|kaise|kahan|kaha|kiti|kadhi|kasa|kashi|kuthe)\b/i.test(text) || /(क्या|कितना|कितने|कितनी|कब|कैसे|कहाँ|कहां|किती|कधी|कसे|कशी|कुठे)/.test(text);
  async function askAI(question) {
    busy = true; say(question, 'visitor');
    const entry = [question, '']; questions.push(entry); updateLink();
    panel.querySelectorAll('.chat-body button').forEach((b) => { b.disabled = true; });
    const pending = say(t.wait);
    try {
      const context = answers.length ? `Details already given: ${details().join('; ').slice(0, 450)}\n\nQuestion: ${question}` : question;
      const response = await fetch('/api/chat', { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams({ lang, messages: JSON.stringify([...questions.slice(-4, -1).filter((q) => q[1]).flatMap(([q, a]) => [{ role: 'user', content: q }, { role: 'assistant', content: a }]), { role: 'user', content: context }]) }), signal: AbortSignal.timeout(25000) });
      const result = await response.json();
      if (response.ok && typeof result.message === 'string') { entry[1] = result.message.slice(0, 1200); pending.textContent = entry[1]; }
      else pending.textContent = response.status === 429 ? t.limit : t.fail;
    } catch { pending.textContent = t.fail; }
    busy = false; panel.querySelectorAll('.chat-body button').forEach((b) => { b.disabled = false; });
    // Go back to the question that was waiting.
    show(step < t.steps.length);
  }
  function choose(code) {
    if (busy) return;
    const fresh = lang !== code;
    lang = code; t = languages[code];
    try { sessionStorage.setItem('chat-language', code); } catch {}
    body.lang = code; start.hidden = true; body.hidden = false; change.hidden = false;
    panel.querySelector('.chat-label').textContent = t.label; panel.querySelector('.chat-compose button').textContent = t.send;
    transfer.textContent = t.more; panel.querySelector('.chat-note').textContent = t.note;
    if (fresh) begin();
  }
  start.addEventListener('click', (event) => { const b = event.target.closest('[data-lang]'); if (b) choose(b.dataset.lang); });
  change.addEventListener('click', () => { if (busy) return; start.hidden = false; body.hidden = true; change.hidden = true; start.querySelector('button').focus(); });
  whatsappLauncher.addEventListener('click', (event) => {
    event.preventDefault(); setSocial(false); panel.showModal();
    let saved = ''; try { saved = sessionStorage.getItem('chat-language'); } catch {}
    if (!lang && Object.hasOwn(languages, saved ?? '')) choose(saved);
  });
  panel.querySelector('.chat-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', (event) => { if (event.target === panel) panel.close(); });
  panel.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim().slice(0, 600);
    if (!value || busy) return;
    input.value = '';
    if (asking || step >= t.steps.length || looksLikeQuestion(value)) askAI(value); else answer(value.slice(0, 200));
  });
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
