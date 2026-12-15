/* SHAOS.SITE — Formulario comercial compartido.
 * Cambiá solo estos correos cuando estén listos los contactos individuales.
 * Envío AJAX con alternativa de contacto directo.
 */
const CHANNEL_EMAILS = Object.freeze({
  shaoskrr: 'shaoscontact@gmail.com',
  shaosmc: 'shaoscontact@gmail.com',
  shaosxd: 'shaoscontact@gmail.com'
});

const form = document.querySelector('.contact-form[data-channel]');
if (form) {
  const channel = form.getAttribute('data-channel');
  const mail = CHANNEL_EMAILS[channel];
  if (mail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
    form.action = 'https://formsubmit.co/' + mail;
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

  const submit = form.querySelector('[type=submit]');
  const status = form.querySelector('[data-status]');
  const backup = form.querySelector('[data-backup]');
  const copy = form.querySelector('[data-copy]');
  const address = form.querySelector('[data-direct]');
  const details = () => Array.from(new FormData(form))
    .filter(([key,value]) => !key.startsWith('_') && value)
    .map(([key,value]) => key + ': ' + value).join('\n');
  function prepareEmail() {
    const text = details();
    address.href = 'mailto:' + mail + '?subject=' + encodeURIComponent(form.elements._subject.value)
      + (encodeURIComponent(text).length < 1600 ? '&body=' + encodeURIComponent(text) : '');
  }
  address.addEventListener('click', prepareEmail);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(details());
      status.textContent = 'Propuesta copiada. Pegala en tu correo y enviala a ' + mail;
    } catch {
      const area = document.createElement('textarea');
      area.value = details();
      area.readOnly = true;
      backup.append(area);
      area.select();
      status.textContent = 'Copiá el texto seleccionado y pegalo en tu correo.';
    }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || form.elements._honey.value) return;
    const payload = new FormData(form);
    payload.delete('_next');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    submit.disabled = true;
    status.textContent = 'Enviando propuesta…';
    backup.hidden = true;
    const fields = Array.from(form.elements).filter(el => !el.disabled && el !== copy);
    fields.forEach(el => el.disabled = true);
    try {
      const response = await fetch('https://formsubmit.co/ajax/' + mail, {
        method: 'POST', headers: {Accept:'application/json'}, body: payload, signal: controller.signal
      });
      if (!response.ok) throw Error();
      const result = await response.json();
      if (result.success !== true && result.success !== 'true') throw Error();
      form.reset();
      status.textContent = 'El servicio aceptó tu propuesta. ¡Gracias por escribir!';
    } catch {
      status.textContent = 'No pudimos confirmar el envío. Tu propuesta sigue acá. Podés copiarla y enviarla por correo.';
      backup.hidden = false;
    } finally {
      clearTimeout(timer);
      fields.forEach(el => el.disabled = false);
      submit.disabled = false;
      updateProposalFields();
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
