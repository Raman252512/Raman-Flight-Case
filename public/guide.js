// Case guide on the home page: pick the equipment, read what suits it, in three languages.
const guide = document.querySelector('#guide');
if (guide) {
  const pages = ['mixer-flight-cases', 'amplifier-rack-cases', 'dj-audio-flight-cases', 'keyboard-flight-cases', 'guitar-flight-cases', 'led-lcd-tv-flight-cases', 'moving-head-light-flight-cases', 'camera-flight-cases', 'speaker-flight-cases', 'cable-trunk-cases'];
  const text = {
    en: {
      title: 'Which case do you need?', lead: 'Choose your equipment and see what suits it.', rows: ['Inside the case', 'Wheels', 'What to measure'], more: 'See details', ask: 'Ask the price on WhatsApp', message: 'Hello Raman Flight Case, I need a flight case for: ',
      items: [
        ['Mixer', 'Foam on all sides, with a gap above the faders so nothing presses on them.', 'Not needed for a small mixer. Useful for a large console.', 'Width, depth and height at the tallest knob.'],
        ['Amplifier', 'Rack rails that hold each amplifier by its front panel.', 'Yes. A full rack is heavy.', 'Number of units (U), depth with cables connected, and weight.'],
        ['DJ controller', 'Foam cut to the controller. A laptop shelf can be discussed.', 'Usually not needed. Handles are enough.', 'Length, width and height at the jog wheels.'],
        ['Keyboard', 'Foam under the body and at both ends. The lid stays off the keys.', 'Good for 76 and 88 keys.', 'Full length, depth, height and weight.'],
        ['Guitar', 'Neck support and a closed space for pedals and cables.', 'Only for a case with two or more guitars.', 'Total length, body width and body depth.'],
        ['TV / LED', 'A padded slot for each screen, so the glass never touches anything.', 'Yes. A TV case is tall and wide.', 'Outer size without the stand (not only the inches), and thickness.'],
        ['Stage light', 'A separate space for each light, with room for clamps.', 'Yes, for two or more lights.', 'Size with the head in its transport position, and weight.'],
        ['Camera', 'Cut foam for a fixed kit, or dividers if the kit changes.', 'Useful for a large kit.', 'Lay out everything and send a photo with a measuring tape.'],
        ['Speaker', 'Padding that holds the cabinet and stays off the grille.', 'Yes. Speakers are heavy.', 'Width, depth and height, including handles and feet.'],
        ['Cables', 'Large sections with dividers for each type of cable.', 'Yes, with brakes if you use ramps.', 'Size of the coiled pile on the floor, and total weight.']
      ],
      orderTitle: 'How to order', steps: [['Send a photo and size', 'On WhatsApp or through the form. Rough measurements are fine to start.'], ['Get your price', 'You get the case size, inside layout, price and delivery details.'], ['Say yes', 'The case is made in Vasai-Virar after you confirm everything.'], ['Get it delivered', 'Put your equipment in, check the fit and tell us if anything is not right.']],
      measureTitle: 'How to measure', sides: ['L: Length, the longest side', 'W: Width, front to back', 'H: Height, up to the tallest knob or handle'], tip: 'Send the real size in cm. We add the space for foam ourselves.'
    },
    hi: {
      title: 'आपको कौन सा केस चाहिए?', lead: 'अपना सामान चुनें और देखें कि उसके लिए क्या सही है।', rows: ['केस के अंदर', 'पहिए', 'क्या नापें'], more: 'पूरी जानकारी', ask: 'WhatsApp पर कीमत पूछें', message: 'नमस्ते Raman Flight Case, मुझे इसके लिए फ्लाइट केस चाहिए: ',
      items: [
        ['मिक्सर', 'चारों तरफ फोम, और बटन के ऊपर खाली जगह ताकि उन पर दबाव न पड़े।', 'छोटे मिक्सर में ज़रूरत नहीं। बड़े मिक्सर में काम आते हैं।', 'चौड़ाई, गहराई, और सबसे ऊँचे बटन तक की ऊँचाई।'],
        ['एम्प्लीफायर', 'रैक की पट्टी, जिस पर हर एम्प्लीफायर सामने से कसा जाता है।', 'हाँ। भरा हुआ रैक भारी होता है।', 'कितने यूनिट (U), तार लगाकर गहराई, और वज़न।'],
        ['DJ कंट्रोलर', 'कंट्रोलर के नाप का कटा हुआ फोम। लैपटॉप शेल्फ के लिए भी पूछ सकते हैं।', 'आम तौर पर ज़रूरत नहीं। हैंडल काफी हैं।', 'लंबाई, चौड़ाई, और जॉग व्हील तक की ऊँचाई।'],
        ['कीबोर्ड', 'नीचे और दोनों सिरों पर फोम। ढक्कन बटनों को नहीं छूता।', '76 और 88 की वाले कीबोर्ड के लिए अच्छे हैं।', 'पूरी लंबाई, गहराई, ऊँचाई और वज़न।'],
        ['गिटार', 'गर्दन के नीचे सहारा, और पैडल व तार के लिए अलग बंद खाना।', 'सिर्फ दो या ज़्यादा गिटार वाले केस में।', 'पूरी लंबाई, बॉडी की चौड़ाई और मोटाई।'],
        ['TV / LED', 'हर स्क्रीन के लिए अलग गद्देदार खाना, ताकि काँच किसी चीज़ से न लगे।', 'हाँ। TV केस ऊँचा और चौड़ा होता है।', 'स्टैंड के बिना बाहर का नाप (सिर्फ इंच नहीं), और मोटाई।'],
        ['स्टेज लाइट', 'हर लाइट के लिए अलग जगह, और क्लैंप रखने की जगह।', 'हाँ, अगर दो या ज़्यादा लाइट हों।', 'ले जाने वाली स्थिति में पूरा नाप, और वज़न।'],
        ['कैमरा', 'किट एक जैसी रहती है तो कटा हुआ फोम। बदलती रहती है तो खाने।', 'बड़ी किट के लिए काम आते हैं।', 'सब सामान ज़मीन पर रखें और नापने के फीते के साथ फोटो भेजें।'],
        ['स्पीकर', 'ऐसी गद्दी जो स्पीकर को पकड़े और जाली पर दबाव न डाले।', 'हाँ। स्पीकर भारी होते हैं।', 'हैंडल और पैर मिलाकर चौड़ाई, गहराई और ऊँचाई।'],
        ['तार / केबल', 'बड़े खाने, हर तरह के तार के लिए अलग।', 'हाँ। ढलान पर ले जाते हैं तो ब्रेक वाले।', 'लपेटे हुए तारों के ढेर का नाप, और कुल वज़न।']
      ],
      orderTitle: 'ऑर्डर कैसे करें', steps: [['फोटो और साइज़ भेजें', 'WhatsApp पर या फॉर्म भरकर। शुरू में अंदाज़े का नाप भी चलेगा।'], ['कीमत जानें', 'आपको केस का साइज़, अंदर की बनावट, कीमत और डिलीवरी की जानकारी मिलेगी।'], ['हाँ बोलें', 'सब कुछ पक्का होने के बाद केस वसई-विरार में बनता है।'], ['डिलीवरी लें', 'अपना सामान रखकर देखें। कुछ ठीक न लगे तो हमें बताएँ।']],
      measureTitle: 'नाप कैसे लें', sides: ['L: लंबाई, सबसे लंबी तरफ', 'W: चौड़ाई, आगे से पीछे तक', 'H: ऊँचाई, सबसे ऊँचे बटन या हैंडल तक'], tip: 'सामान का असली नाप cm में भेजें। फोम की जगह हम खुद जोड़ते हैं।'
    },
    mr: {
      title: 'तुम्हाला कोणती केस हवी आहे?', lead: 'तुमचे सामान निवडा आणि त्यासाठी काय योग्य आहे ते पहा.', rows: ['केसच्या आत', 'चाके', 'काय मोजायचे'], more: 'सविस्तर माहिती', ask: 'WhatsApp वर किंमत विचारा', message: 'नमस्कार Raman Flight Case, मला यासाठी फ्लाइट केस हवी आहे: ',
      items: [
        ['मिक्सर', 'चारही बाजूंना फोम, आणि बटणांवर दाब येऊ नये म्हणून वर मोकळी जागा.', 'लहान मिक्सरला गरज नाही. मोठ्या मिक्सरला उपयोगी.', 'रुंदी, खोली आणि सर्वात उंच बटणापर्यंतची उंची.'],
        ['अ‍ॅम्प्लिफायर', 'रॅकच्या पट्ट्या, ज्यावर प्रत्येक अ‍ॅम्प्लिफायर समोरून बसवला जातो.', 'हो. भरलेला रॅक जड असतो.', 'किती युनिट (U), वायर लावून खोली, आणि वजन.'],
        ['DJ कंट्रोलर', 'कंट्रोलरच्या मापाचा कापलेला फोम. लॅपटॉप शेल्फबद्दलही विचारू शकता.', 'सहसा गरज नसते. हँडल पुरेसे असतात.', 'लांबी, रुंदी आणि जॉग व्हीलपर्यंतची उंची.'],
        ['कीबोर्ड', 'खाली आणि दोन्ही टोकांना फोम. झाकण बटणांना लागत नाही.', '76 आणि 88 की असलेल्या कीबोर्डसाठी चांगली.', 'पूर्ण लांबी, खोली, उंची आणि वजन.'],
        ['गिटार', 'नेकला आधार, आणि पेडल व वायरसाठी वेगळा बंद कप्पा.', 'फक्त दोन किंवा जास्त गिटारच्या केससाठी.', 'पूर्ण लांबी, बॉडीची रुंदी आणि जाडी.'],
        ['TV / LED', 'प्रत्येक स्क्रीनसाठी वेगळा मऊ कप्पा, म्हणजे काच कशालाही लागत नाही.', 'हो. TV केस उंच आणि रुंद असते.', 'स्टँडशिवाय बाहेरचे माप (फक्त इंच नाही), आणि जाडी.'],
        ['स्टेज लाइट', 'प्रत्येक लाइटसाठी वेगळी जागा, आणि क्लॅम्प ठेवायला जागा.', 'हो, दोन किंवा जास्त लाइट असतील तर.', 'नेण्याच्या स्थितीत पूर्ण माप, आणि वजन.'],
        ['कॅमेरा', 'किट तीच राहते तर कापलेला फोम. बदलत असेल तर कप्पे.', 'मोठ्या किटसाठी उपयोगी.', 'सर्व सामान जमिनीवर ठेवा आणि मापपट्टीसह फोटो पाठवा.'],
        ['स्पीकर', 'स्पीकरला धरून ठेवणारे पॅडिंग, जे जाळीवर दाब देत नाही.', 'हो. स्पीकर जड असतात.', 'हँडल आणि पाय धरून रुंदी, खोली आणि उंची.'],
        ['केबल', 'मोठे कप्पे, प्रत्येक प्रकारच्या केबलसाठी वेगळे.', 'हो. उतारावर नेत असाल तर ब्रेक असलेली.', 'गुंडाळलेल्या केबलच्या ढिगाचे माप, आणि एकूण वजन.']
      ],
      orderTitle: 'ऑर्डर कशी करायची', steps: [['फोटो आणि साइज पाठवा', 'WhatsApp वर किंवा फॉर्म भरून. सुरुवातीला अंदाजे माप चालेल.'], ['किंमत जाणून घ्या', 'तुम्हाला केसचा साइज, आतील रचना, किंमत आणि डिलिव्हरीची माहिती मिळेल.'], ['हो म्हणा', 'सर्व काही नक्की झाल्यावर केस वसई-विरारमध्ये बनते.'], ['डिलिव्हरी घ्या', 'तुमचे सामान ठेवून पहा. काही ठीक नसेल तर आम्हाला सांगा.']],
      measureTitle: 'माप कसे घ्यायचे', sides: ['L: लांबी, सर्वात लांब बाजू', 'W: रुंदी, पुढून मागे', 'H: उंची, सर्वात उंच बटण किंवा हँडलपर्यंत'], tip: 'सामानाचे खरे माप cm मध्ये पाठवा. फोमची जागा आम्ही जोडतो.'
    }
  };
  const $ = (selector) => guide.querySelector(selector), all = (selector) => [...guide.querySelectorAll(selector)];
  let lang = 'en', item = 0;
  const picks = $('.guide-picks');
  const rows = all('.guide-card dt'), values = all('.guide-card dd');
  picks.replaceChildren(...text.en.items.map((_, i) => {
    const b = document.createElement('button'); b.type = 'button';
    b.addEventListener('click', () => { item = i; draw(); });
    return b;
  }));
  function draw() {
    const t = text[lang], chosen = t.items[item];
    guide.lang = lang === 'en' ? 'en-IN' : lang;
    $('#guide-title').textContent = t.title; $('.guide-lead').textContent = t.lead;
    [...picks.children].forEach((b, i) => { b.textContent = t.items[i][0]; b.setAttribute('aria-pressed', String(i === item)); });
    $('.guide-card h3').textContent = chosen[0];
    rows.forEach((row, i) => { row.textContent = t.rows[i]; values[i].textContent = chosen[i + 1]; });
    const more = $('.guide-more'); more.textContent = t.more; more.href = '/' + pages[item];
    const ask = $('.guide-ask'); ask.textContent = t.ask + ' ↗'; ask.href = 'https://wa.me/918087909448?text=' + encodeURIComponent(t.message + chosen[0]);
    $('.order-title').textContent = t.orderTitle;
    all('.order-steps li').forEach((step, i) => { step.querySelector('h4').textContent = t.steps[i][0]; step.querySelector('p').textContent = t.steps[i][1]; });
    $('.measure-title').textContent = t.measureTitle;
    all('.measure-sides li').forEach((side, i) => { side.textContent = t.sides[i]; });
    $('.measure-tip').textContent = t.tip;
    all('.guide-languages button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }
  const languages = $('.guide-languages'); languages.hidden = false;
  languages.addEventListener('click', (event) => {
    const b = event.target.closest('[data-lang]'); if (!b) return;
    lang = b.dataset.lang; try { sessionStorage.setItem('chat-language', lang); } catch {}
    draw();
  });
  try { const saved = sessionStorage.getItem('chat-language'); if (Object.hasOwn(text, saved ?? '')) lang = saved; } catch {}
  draw();
}
