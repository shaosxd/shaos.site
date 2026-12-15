// Preparación local. El visitante revisa y envía desde su correo.
const form = document.querySelector('.contact-form[data-channel]');
if (form) {
  const channel = {shaosmc:'ShaosMC',shaosxd:'ShaosXD',shaoskrr:'Shaoskrr'}[form.dataset.channel];
  const note = document.querySelector('.media-kit-note');
  note?.insertAdjacentHTML('afterend', `
    <aside class="media-kit-note contact-direct">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="m3 6 9 7 9-7"/></svg>
      <div><strong>Enviame un mensaje</strong>
        <p>¿Tenés una idea para ${channel}? Escribime a<br><a class="contact-email" href="mailto:shaoscontact@gmail.com?subject=Propuesta%20para%20${channel}">shaoscontact@gmail.com</a></p>
        <nav class="contact-social" aria-label="Redes oficiales de Shaos">
<a class="network" href="https://kick.com/shaosxd" target="_blank" rel="me noopener noreferrer" style="--glow:91,255,46"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path fill="#53fc18" d="M2 2h7v7h2V6h3V2h8v7h-3v2h-3v2h3v2h3v7h-8v-4h-3v-3H9v7H2z"/></svg><span>Kick</span></a>
<a class="network" href="https://www.instagram.com/shaosxd/" target="_blank" rel="me noopener noreferrer" style="--glow:255,75,162"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><defs><linearGradient id="ig" x1="0" y1="1" x2=".8" y2="0"><stop stop-color="#ffcf57"/><stop offset=".5" stop-color="#ff397a"/><stop offset="1" stop-color="#b066ff"/></linearGradient></defs><g fill="none" stroke="url(#ig)" stroke-width="2.3"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/></g><circle cx="18" cy="6" r="1.4" fill="#ef68bd"/></svg><span>Instagram</span></a>
<a class="network" href="https://www.tiktok.com/@shaosxd" target="_blank" rel="me noopener noreferrer" style="--glow:37,233,235"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path fill="#25f4ee" transform="translate(-1 -0.6)" d="M13 2h3.5A5.6 5.6 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9V16A6.6 6.6 0 1 1 10 9.4V13a3 3 0 1 0 3 3Z"/><path fill="#fe2c55" transform="translate(1 0.6)" d="M13 2h3.5A5.6 5.6 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9V16A6.6 6.6 0 1 1 10 9.4V13a3 3 0 1 0 3 3Z"/><path fill="white" transform="translate(0 0)" d="M13 2h3.5A5.6 5.6 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9V16A6.6 6.6 0 1 1 10 9.4V13a3 3 0 1 0 3 3Z"/></svg><span>TikTok</span></a>
</nav>
      </div>
    </aside>`);
  form.removeAttribute('action');
  form.setAttribute('method','dialog');
  form.querySelectorAll('input[type=hidden],.honeypot').forEach(node=>node.remove());
  const oldButton = form.querySelector('button[type=submit]');
  while(oldButton.nextSibling) oldButton.nextSibling.remove();
  oldButton.outerHTML = `<p class="draft-help">Elegí dónde abrir tu propuesta. Revisala y pulsá <strong>Enviar</strong> en tu correo.</p>
<div class="draft-options"><button disabled type="submit" value="gmail" class="submit-btn">Abrir en Gmail <span aria-hidden="true">↗</span></button>
              <button disabled type="submit" value="mail" class="submit-btn other-mail">Usar mi app de correo</button>
            </div>
            <div role="status" aria-live="polite" data-status></div>
            <textarea data-manual readonly hidden rows="5" aria-label="Texto de la propuesta para copiar"></textarea>
            <div class="draft-contact"><a href="mailto:shaoscontact@gmail.com?subject=Propuesta%20para%20${channel}">shaoscontact@gmail.com</a><button type="button" data-copy disabled>Copiar propuesta</button></div>
            <noscript>Escribime directamente al correo de arriba.</noscript>
            <p class="privacy-note">Tu propuesta se prepara en este dispositivo. <a href="/privacidad">Privacidad</a></p>
          `;

  const mail = 'shaoscontact@gmail.com';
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
  const manual = form.querySelector('[data-manual]');
  const subject = encodeURIComponent('Propuesta comercial para ' + channel + ' · shaos.site');
  function compose() {
    const text = id => form.querySelector('#' + id).value.trim();
    return ['Hola, Shaos:', '', text('message'), '',
      'Canal: ' + channel, 'Empresa o proyecto: ' + text('brand'),
      'Contacto: ' + text('email'), 'Propuesta: ' + proposalType.value,
      ...(budgetInput.disabled ? [] : ['Presupuesto: USD ' + budgetInput.value])
    ].join('\r\n');
  }
  function openDraft(gmail, body) {
    const base = gmail
      ? 'https://mail.google.com/mail/?view=cm&fs=1&to=' + mail + '&su=' + subject
      : 'mailto:' + mail + '?subject=' + subject;
    const link = document.createElement('a');
    link.href = base + (body ? '&body=' + encodeURIComponent(body) : '');
    if (gmail) link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  }
  const copy = form.querySelector('[data-copy]');
  function selectText(body) {
    manual.hidden = false;
    manual.value = body;
    manual.focus();
    manual.select();
    status.textContent = 'Copiá el texto seleccionado y pegalo en tu correo.';
  }
  copy.addEventListener('click', async () => {
    const body = compose();
    try {
      await navigator.clipboard.writeText(body);
      status.textContent = 'Propuesta copiada. Pegala en tu correo y enviala a ' + mail;
    } catch { selectText(body); }
  });
  form.addEventListener('input', () => {
    manual.hidden = true;
    status.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const gmail = event.submitter?.value !== 'mail';
    const body = compose();
    const long = encodeURIComponent(body).length > 1650;
    if (long && (manual.hidden || manual.value !== body)) {
      selectText(body);
      status.textContent = 'El mensaje es largo. Copiá el texto de abajo, volvé a elegir tu correo y pegalo en el borrador.';
      return;
    }
    status.textContent = (long ? 'Pegá el texto en el borrador. ' : '') +
      'Para terminar, pulsá Enviar en tu correo. Si no se abre, usá Copiar propuesta.';
    openDraft(gmail, long ? '' : body);
  });
  form.querySelectorAll('button').forEach(btn => btn.disabled = false);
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
