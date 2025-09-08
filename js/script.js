(function() {
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function() {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('is-active');
    });
  }

  // Smooth scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#' || href.startsWith('#!')) return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 70, behavior: 'smooth' });
        siteNav && siteNav.classList.remove('is-active');
        navToggle && navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
  
  // Reveal on scroll (IntersectionObserver)
  const reveals = document.querySelectorAll('.reveal, .feature, .pill, .support-card, .time, .price, .voice, .metric');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      })
    }, { threshold: 0.15 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Scrollspy (active nav)
  const nav = document.getElementById('site-nav');
  if (nav) {
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const map = new Map();
    links.forEach((a) => {
      const id = a.getAttribute('href');
      if (!id) return;
      const sec = document.querySelector(id);
      if (sec) map.set(sec, a);
    });

    const clear = () => links.forEach((a) => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            clear();
            const link = map.get(e.target);
            if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'true'); }
          }
        });
      }, { threshold: 0.5 });
      map.forEach((_, sec) => spy.observe(sec));
    }
  }

  // Simple AI-like chatbot (FAQ routing)
  (function() {
    const toggle = document.querySelector('.chatbot-toggle');
    const panel = document.getElementById('chatbot-panel');
    const form = document.getElementById('chatbot-form');
    const input = document.getElementById('chatbot-input');
    const messages = document.getElementById('chatbot-messages');
    if (!toggle || !panel || !form || !input || !messages) return;

    const open = () => { panel.hidden = false; toggle.setAttribute('aria-expanded', 'true'); };
    const close = () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => { panel.hidden ? open() : close(); });

    const qa = [
      { q: /何時.*(開講|開始|やってる)/, a: '平日 17:00〜21:00（最終コマ20:00開始）。土日は面談・補講を実施する場合があります。' },
      { q: /(料金|月額|値段)/, a: '月額20,000円（税込）。録画視聴・宿題サポート・面談を含み、追加費用はありません。' },
      { q: /(振替|欠席|休んだ)/, a: '授業開始24時間前までのご連絡で、月2回まで無料振替が可能です。' },
      { q: /(対象|学年|誰)/, a: '小学生・中学生・高校生・既卒・社会人の学び直しまで対応しています。' },
      { q: /(場所|オンライン|通塾)/, a: '完全オンラインです。全国どこからでも受講いただけます。' },
      { q: /(送り迎え|送迎|車|移動)/, a: '送り迎えは不要です。完全オンラインのため、ご自宅から安心して受講いただけます。' },
      { q: /(録画|録音|履歴)/, a: 'プライバシーを重視し、原則として録画・録音・チャット履歴は残しません。復習は個別資料や追加フォローでカバーします。' },
      { q: /(連絡|申込|体験|問い合わせ)/, a: '公式LINEから体験申込・ご質問を受け付けています。ページのボタンからどうぞ。' }
    ];

    const reply = (text) => {
      const lower = (text || '').toString();
      const hit = qa.find(item => item.q.test(lower));
      return hit ? hit.a : 'すみません、うまく理解できませんでした。よくある質問：「料金はいくら？」「振替できる？」「何時開講？」などをお試しください。詳細は公式LINEでもご案内できます。';
    };

    const push = (content, who) => {
      const div = document.createElement('div');
      div.className = `msg ${who}`;
      div.textContent = content;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      push(text, 'user');
      setTimeout(() => {
        push(reply(text), 'bot');
      }, 250);
      input.value = '';
      input.focus();
    });
  })();
})();
