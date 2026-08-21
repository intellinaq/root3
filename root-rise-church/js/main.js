// Root & Rise Church — shared site behaviour

document.addEventListener('DOMContentLoaded', () => {

  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      document.body.classList.remove('menu-open');
    }));
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* Filter chips (client-side show/hide by data-category) */
  document.querySelectorAll('.filter-bar').forEach(bar => {
    const chips = bar.querySelectorAll('.filter-chip');
    const targetSelector = bar.getAttribute('data-target');
    if (!targetSelector) return;
    const items = document.querySelectorAll(targetSelector);
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.getAttribute('data-filter');
        items.forEach(el => {
          const match = cat === 'all' || el.getAttribute('data-category') === cat;
          el.style.display = match ? '' : 'none';
        });
      });
    });
  });

  /* Reveal on scroll */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Language switcher ---------- */
  const langSwitch = document.querySelector('.lang-switch');
  if (langSwitch) {
    const langBtn = langSwitch.querySelector('.lang-btn');
    const langLabel = langSwitch.querySelector('.lang-label');
    const langButtons = langSwitch.querySelectorAll('.lang-menu button');

    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langSwitch.classList.toggle('open');
    });
    document.addEventListener('click', () => langSwitch.classList.remove('open'));

    const translations = {
      en: {
        label: 'EN', home:'Home', about:'About', ministries:'Ministries', messages:'Messages', events:'Events', stories:'Stories', give:'Give', contact:'Contact', watch:'Watch Sermons', plan:'Plan Your Visit',
        heroTitle:'You belong here.', heroLede:"A church for real people, real questions and a life worth living with Jesus.",
        footerExplore:'Explore', footerConnect:'Connect', footerSundays:'Sundays', tagline:'Find your people. Find your purpose. Follow Jesus.',
        'about.heroTitle':"We're ordinary people following an extraordinary Jesus.",
        'about.heroLede':"Root & Rise Church is a contemporary Christian church for ordinary people at every stage of life — and we'd love for you to be part of the story.",
        'ministries.heroTitle':"There's a place for you here.",
        'ministries.heroLede':"Whatever your age or stage of life, there's a way to belong at Root & Rise.",
        'visit.heroTitle':'Your first Sunday starts here.',
        'visit.heroLede':'No surprises. Just everything you need to know before you walk through the doors.',
        'give.heroTitle':'Generosity makes a difference.',
        'give.heroLede':"Everything we have is ultimately God's. When we give, we become part of something bigger than ourselves.",
        'contact.heroTitle':"We'd love to hear from you.",
        'contact.heroLede':"Questions, prayer requests, or just want to say hi — reach out below.",
        'events.heroTitle':"There's always something happening.",
        'events.heroLede':'From worship nights to community serve days — here\'s what\'s coming up.',
        'messages.heroTitle':'Messages for Monday, not just Sunday.',
        'messages.heroLede':'Catch up on a message, or go back and revisit one that stuck with you.',
        'stories.heroTitle':'Real people. Real stories.',
        'stories.heroLede':'Encouragement, honesty and a few things we wish someone had told us sooner.'
      },
      zh: {
        label: '中文', home:'首页', about:'关于我们', ministries:'事工', messages:'信息', events:'活动', stories:'故事', give:'奉献', contact:'联系我们', watch:'观看讲道', plan:'计划访问',
        heroTitle:'你属于这里。', heroLede:'一间为真实的人、真实的问题、以及一段与耶稣同行的人生而存在的教会。',
        footerExplore:'探索', footerConnect:'联系', footerSundays:'主日聚会', tagline:'找到你的同行者，找到你的使命，跟随耶稣。',
        'about.heroTitle':'我们是跟随非凡耶稣的平凡人。',
        'about.heroLede':'Root & Rise 教会是一间为处于人生各个阶段的普通人而设的当代基督教会——我们很乐意你成为这个故事的一部分。',
        'ministries.heroTitle':'这里总有适合你的地方。',
        'ministries.heroLede':'无论你的年龄或人生阶段如何，在 Root & Rise 都能找到归属。',
        'visit.heroTitle':'你的第一个主日，从这里开始。',
        'visit.heroLede':'没有意外——只有你踏进门前需要知道的一切。',
        'give.heroTitle':'慷慨带来改变。',
        'give.heroLede':'我们所拥有的一切终究都属于神。当我们奉献时，我们就成为了一件更大的事的一部分。',
        'contact.heroTitle':'我们很乐意听到你的声音。',
        'contact.heroLede':'问题、代祷需求，或只是想打个招呼——请在下方联系我们。',
        'events.heroTitle':'这里总有新鲜事在发生。',
        'events.heroLede':'从敬拜之夜到社区服务日——这里是近期的活动安排。',
        'messages.heroTitle':'不只是主日的信息，更是生活的信息。',
        'messages.heroLede':'错过了信息？回来重温那篇触动你的信息。',
        'stories.heroTitle':'真实的人。真实的故事。',
        'stories.heroLede':'鼓励、坦诚，还有一些我们希望早点知道的事。'
      },
      es: {
        label: 'ES', home:'Inicio', about:'Nosotros', ministries:'Ministerios', messages:'Mensajes', events:'Eventos', stories:'Historias', give:'Ofrendar', contact:'Contacto', watch:'Ver Sermones', plan:'Planea tu Visita',
        heroTitle:'Aquí perteneces.', heroLede:'Una iglesia para personas reales, preguntas reales y una vida que vale la pena vivir con Jesús.',
        footerExplore:'Explorar', footerConnect:'Conectar', footerSundays:'Domingos', tagline:'Encuentra tu gente. Encuentra tu propósito. Sigue a Jesús.',
        'about.heroTitle':'Somos personas comunes que siguen a un Jesús extraordinario.',
        'about.heroLede':'Root & Rise es una iglesia cristiana contemporánea para personas comunes en cada etapa de la vida — y nos encantaría que formaras parte de esta historia.',
        'ministries.heroTitle':'Aquí hay un lugar para ti.',
        'ministries.heroLede':'Sin importar tu edad o etapa de vida, hay una forma de pertenecer en Root & Rise.',
        'visit.heroTitle':'Tu primer domingo comienza aquí.',
        'visit.heroLede':'Sin sorpresas. Solo todo lo que necesitas saber antes de cruzar la puerta.',
        'give.heroTitle':'La generosidad hace la diferencia.',
        'give.heroLede':'Todo lo que tenemos es, en última instancia, de Dios. Cuando damos, nos volvemos parte de algo más grande que nosotros mismos.',
        'contact.heroTitle':'Nos encantaría saber de ti.',
        'contact.heroLede':'Preguntas, peticiones de oración, o solo quieres saludar — contáctanos abajo.',
        'events.heroTitle':'Siempre hay algo sucediendo.',
        'events.heroLede':'Desde noches de adoración hasta días de servicio comunitario — esto es lo que se viene.',
        'messages.heroTitle':'Mensajes para el lunes, no solo para el domingo.',
        'messages.heroLede':'Ponte al día con un mensaje, o vuelve a ver uno que te marcó.',
        'stories.heroTitle':'Personas reales. Historias reales.',
        'stories.heroLede':'Ánimo, honestidad y algunas cosas que desearíamos que alguien nos hubiera dicho antes.'
      },
      pt: {
        label: 'PT', home:'Início', about:'Sobre', ministries:'Ministérios', messages:'Mensagens', events:'Eventos', stories:'Histórias', give:'Doar', contact:'Contato', watch:'Assistir Sermões', plan:'Planeje sua Visita',
        heroTitle:'Você pertence aqui.', heroLede:'Uma igreja para pessoas reais, perguntas reais e uma vida que vale a pena viver com Jesus.',
        footerExplore:'Explorar', footerConnect:'Conectar', footerSundays:'Domingos', tagline:'Encontre sua gente. Encontre seu propósito. Siga Jesus.',
        'about.heroTitle':'Somos pessoas comuns seguindo um Jesus extraordinário.',
        'about.heroLede':'A Root & Rise é uma igreja cristã contemporânea para pessoas comuns em cada fase da vida — e adoraríamos que você fizesse parte dessa história.',
        'ministries.heroTitle':'Aqui há um lugar para você.',
        'ministries.heroLede':'Seja qual for sua idade ou fase da vida, há uma forma de pertencer na Root & Rise.',
        'visit.heroTitle':'Seu primeiro domingo começa aqui.',
        'visit.heroLede':'Sem surpresas. Só tudo o que você precisa saber antes de entrar pela porta.',
        'give.heroTitle':'A generosidade faz a diferença.',
        'give.heroLede':'Tudo o que temos é, em última instância, de Deus. Quando damos, nos tornamos parte de algo maior do que nós mesmos.',
        'contact.heroTitle':'Adoraríamos ouvir você.',
        'contact.heroLede':'Perguntas, pedidos de oração, ou só quer dizer oi — fale conosco abaixo.',
        'events.heroTitle':'Sempre tem algo acontecendo.',
        'events.heroLede':'De noites de adoração a dias de serviço comunitário — veja o que vem por aí.',
        'messages.heroTitle':'Mensagens para a segunda-feira, não só para o domingo.',
        'messages.heroLede':'Coloque-se em dia com uma mensagem, ou reveja uma que tocou você.',
        'stories.heroTitle':'Pessoas reais. Histórias reais.',
        'stories.heroLede':'Encorajamento, honestidade e algumas coisas que gostaríamos que alguém nos tivesse contado antes.'
      }
    };

    const applyLang = (code) => {
      const dict = translations[code] || translations.en;
      if (langLabel) langLabel.textContent = dict.label;
      langButtons.forEach(b => b.classList.toggle('active', b.dataset.lang === code));
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });
      localStorage.setItem('rr-lang', code);
      document.documentElement.lang = code;
    };

    langButtons.forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    const saved = localStorage.getItem('rr-lang');
    if (saved) applyLang(saved);
  }

  /* ---------- Modal system ---------- */
  document.querySelectorAll('[data-modal-open]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const id = trigger.getAttribute('data-modal-open');
      const overlay = document.getElementById(id);
      if (overlay) overlay.classList.add('open');
      document.body.classList.add('menu-open');
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    const close = () => { overlay.classList.remove('open'); document.body.classList.remove('menu-open'); };
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelectorAll('[data-modal-close]').forEach(btn => btn.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  });

  /* Simple demo form handling (no backend wired up yet) */
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('.form-success');
      form.querySelectorAll('input, textarea, select').forEach(f => f.disabled = true);
      if (note) note.style.display = 'block';
      form.querySelector('button[type="submit"]')?.setAttribute('disabled', 'true');
    });
  });

});
