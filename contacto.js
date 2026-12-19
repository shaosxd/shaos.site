// Formulario de propuestas comerciales
const form = document.querySelector('.contact-form[data-channel]');
if (form) {
  const channel = {shaosmc:'ShaosMC',shaosxd:'ShaosXD',shaoskrr:'Shaoskrr'}[form.dataset.channel];
  const note = document.querySelector('.media-kit-note');
  note?.insertAdjacentHTML('afterend', `
    <aside class="media-kit-note contact-direct">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="m3 6 9 7 9-7"/></svg>
      <div><strong>Enviame un mensaje</strong>
        <p>¿Tenés una idea para ${channel}? Escribime a<br><a class="contact-email" href="mailto:contact@shaos.site?subject=Propuesta%20para%20${channel}">contact@shaos.site</a></p>
        <nav class="contact-social" aria-label="Redes oficiales de Shaos">
<a class="network" href="https://kick.com/shaosxd" target="_blank" rel="me noopener noreferrer" style="--glow:91,255,46"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path fill="#53fc18" d="M2 2h7v7h2V6h3V2h8v7h-3v2h-3v2h3v2h3v7h-8v-4h-3v-3H9v7H2z"/></svg><span>Kick</span></a>
<a class="network" href="https://www.instagram.com/shaosxd/" target="_blank" rel="me noopener noreferrer" style="--glow:255,75,162"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><defs><linearGradient id="ig" x1="0" y1="1" x2=".8" y2="0"><stop stop-color="#ffcf57"/><stop offset=".5" stop-color="#ff397a"/><stop offset="1" stop-color="#b066ff"/></linearGradient></defs><g fill="none" stroke="url(#ig)" stroke-width="2.3"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/></g><circle cx="18" cy="6" r="1.4" fill="#ef68bd"/></svg><span>Instagram</span></a>
<a class="network" href="https://www.tiktok.com/@shaosxd" target="_blank" rel="me noopener noreferrer" style="--glow:37,233,235"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path fill="#25f4ee" transform="translate(-1 -0.6)" d="M13 2h3.5A5.6 5.6 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9V16A6.6 6.6 0 1 1 10 9.4V13a3 3 0 1 0 3 3Z"/><path fill="#fe2c55" transform="translate(1 0.6)" d="M13 2h3.5A5.6 5.6 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9V16A6.6 6.6 0 1 1 10 9.4V13a3 3 0 1 0 3 3Z"/><path fill="white" transform="translate(0 0)" d="M13 2h3.5A5.6 5.6 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9V16A6.6 6.6 0 1 1 10 9.4V13a3 3 0 1 0 3 3Z"/></svg><span>TikTok</span></a>
<a class="network" href="https://x.com/ShaosMC" target="_blank" rel="me noopener noreferrer" aria-label="X (@ShaosMC)" style="--glow:240,245,255"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.2 8.24L23.27 22h-6.63l-5.19-6.79L5.5 22H2.4l7.6-8.69L1.87 2h6.8l4.7 6.21L18.9 2Zm-1.16 17.93h1.84L7.67 3.96H5.69Z" fill-rule="evenodd"/></svg><span>X</span></a>
</nav>
      </div>
    </aside>`);

  const submit = form.querySelector('button[type=submit]');
  while (submit.nextSibling) submit.nextSibling.remove();
  submit.insertAdjacentHTML('afterend', `
    <div role="status" aria-live="polite" data-status hidden></div>
    <p class="privacy-note">Envío mediante Formspree con protección de Google reCAPTCHA.  <a href="/privacidad">Privacidad</a></p>`);
  form.insertAdjacentHTML('afterend', `
    <section class="proposal-success" hidden tabindex="-1" aria-labelledby="thanks">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="32" cy="32" r="29" stroke-opacity=".45" stroke-width="2"/><path d="m19 32 9 9 17-18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h3 id="thanks">¡Gracias por contactarme!</h3>
      <p>Recibí tu propuesta para ${channel}. Voy a revisarla y te voy a responder al correo que dejaste en el formulario.</p>
    </section>`);
  const thanks = form.nextElementSibling;
  const siteKey = '6LdIrEguAAAAAE01RTLcPJ8r4wwz2erBRaDWC3iB';
  let api;
  async function verifyProposal() {
    let timer;
    try {
      if (!api) {
        api = new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://www.google.com/recaptcha/api.js?render=' + siteKey;
          script.onerror = () => { api = null; script.remove(); reject(); };
          script.onload = () => {
            if (window.grecaptcha) window.grecaptcha.ready(() => resolve(window.grecaptcha));
            else { api = null; reject(); }
          };
          document.head.appendChild(script);
        });
      }
      const token = await Promise.race([
        api.then(client => client.execute(siteKey, {action:'submit'})),
        new Promise((_,reject) => { timer = setTimeout(reject, 15000); })
      ]);
      if (!token) throw new Error();
      return token;
    } catch {
      throw new Error('No pudimos verificar el envío con Google reCAPTCHA. Volvé a intentarlo.');
    } finally { clearTimeout(timer); }
  }
  const proposalType = form.querySelector('#proposal-type');
  const serverBudget = form.querySelector('#server-budget');
  const budgetInput = form.querySelector('#budget');
  function updateProposalFields() {
    if (!proposalType || !serverBudget || !budgetInput) return;
    const isServer = proposalType.value === 'Servidor de Minecraft';
    serverBudget.hidden = !isServer;
    budgetInput.required = isServer;
    budgetInput.disabled = !isServer;
    if (!isServer) budgetInput.value = '';
  }
  proposalType?.addEventListener('change', updateProposalFields);
  updateProposalFields();


  const status = form.querySelector('[data-status]');

  const label = submit.innerHTML;
  const brand = form.querySelector('#brand');
  const message = form.querySelector('#message');
  brand.name = 'Empresa';
  message.name = 'message';
  for (const input of [brand, message]) {
    input.addEventListener('input', () => input.setCustomValidity(''));
  }
  form.addEventListener('input', () => { status.hidden = true; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    for (const input of [brand, message]) {
      if (!input.value.trim()) {
        input.setCustomValidity(document.documentElement.lang === 'en' ? 'Please fill out this field.' : 'Completá este campo.');
        input.reportValidity();
        return;
      }
    }
    const data = new URLSearchParams(new FormData(form));
    if (!data.get('_gotcha')) data.delete('_gotcha');
    const controls = Array.from(form.elements).filter(el => !el.disabled);
    controls.forEach(el => el.disabled = true);
    submit.textContent = 'Enviando…';
    form.setAttribute('aria-busy','true');
    status.hidden = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      data.set("g-recaptcha-response", await verifyProposal());
      const response = await fetch(form.action, {method:'POST', body:data,
        headers:{Accept:'application/json'}, credentials:'omit',signal:controller.signal});
      const result = await response.json().catch(() => null);
      if (!response.ok || response.redirected || result?.ok !== true || result.error || result.errors?.length) {
        const detail = JSON.stringify(result || {});
        const reason = /captcha|challenge/i.test(detail) ? 'Falta completar la verificación antispam.'
          : response.status === 429 ? 'Hay demasiados intentos. Probá más tarde.'
          : response.status === 422 ? 'Revisá los datos de la propuesta y el correo.'
          : 'Formspree no confirmó la recepción.';
        throw new Error(reason + ' (HTTP ' + response.status + ')');
      }
      form.reset();
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus({preventScroll:true});
      thanks.scrollIntoView({block:'nearest'});
    } catch (error) {
      const reason = error.name === 'AbortError' ? 'El envío tardó demasiado y no se pudo confirmar.'
        : error instanceof TypeError ? 'El navegador no pudo conectarse con Formspree.' : error.message;
      status.textContent = reason + ' Conservamos tu mensaje. También podés escribir a contact@shaos.site.';
      status.style.color = '#ffd5aa';
      status.hidden = false;
    } finally {
      clearTimeout(timeout);
      controls.forEach(el => el.disabled = false);
      updateProposalFields();
      submit.innerHTML = label;
      form.removeAttribute('aria-busy');

    }
  });
}

const yearLabel = document.querySelector("[data-current-year]");
if (yearLabel) yearLabel.textContent = String(new Date().getFullYear());

/* ==========================================================
   ANIMACIONES DE ENTRADA Y SCROLL · no altera formularios.
   ========================================================== */
(() => {
  if (!document.body.classList.contains('channel-page')) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  document.body.classList.add('motion-enabled');

  // Cifra de alcance: animación de 0 a su valor histórico, solo al abrir.
  // Se conserva exactamente el texto original al finalizar.
  const reachNumber = document.querySelector('.reach-number');
  if (reachNumber) {
    const original = reachNumber.textContent.trim();
    const match = original.match(/^(\d+(?:[,.]\d+)?)\s*(M)$/i);
    if (match) {
      const value = Number(match[1].replace(',', '.'));
      const decimal = match[1].includes(',') || match[1].includes('.');
      if (Number.isFinite(value)) {
        const started = performance.now() + 490;
        const duration = 1700;
        const formatter = new Intl.NumberFormat('es-AR', {
          minimumFractionDigits: decimal ? 1 : 0,
          maximumFractionDigits: decimal ? 1 : 0
        });
        function countFrame(now) {
          if (!reachNumber.isConnected) return;
          const progress = Math.max(0, Math.min(1, (now - started) / duration));
          // Desaceleración hacia el valor final.
          const ease = 1 - Math.pow(1 - progress, 3);
          reachNumber.textContent = progress >= 1 ? original : `${formatter.format(value * ease)} M`;
          if (progress < 1) window.requestAnimationFrame(countFrame);
        }
        window.requestAnimationFrame(countFrame);
      }
    }
  }

  // Los bloques fuera de pantalla se revelan gradualmente al desplazarse.
  // No se oculta nada que ya está visible al cargar la página.
  if (!('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll([
    '.audience-section .section-heading',
    '.audience-section .glass-panel',
    '.videos-section .section-heading',
    '.videos-section .video-card',
    '.collab-section .section-heading',
    '.collab-section .collab-item',
    '.contact-section-new'
  ].join(','));

  const observer = new IntersectionObserver((entries, ob) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      element.classList.add('motion-visible');
      ob.unobserve(element);
    });
  }, { rootMargin: '0px 0px 85px 0px', threshold: 0.05 });

  targets.forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight - 55) return;
    el.style.setProperty('--reveal-delay', `${(i % 3) * 75}ms`);
    el.classList.add('motion-reveal');
    observer.observe(el);
  });

  // Relleno de barras porcentuales una sola vez al entrar en pantalla.
  const barPanels = document.querySelectorAll('.glass-panel:has(.bar-track)');
  const barObserver = new IntersectionObserver((entries, ob) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('bars-visible');
      ob.unobserve(entry.target);
    });
  }, {rootMargin:'0px 0px 25px 0px',threshold:0.1});
  barPanels.forEach(panel => barObserver.observe(panel));
})();
