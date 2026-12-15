// Keep Spanish as the source. Translate text nodes without replacing form controls or links.
(() => {
  const copy = {
  "Shaos | Canales oficiales de ShaosMC, Shaoskrr y ShaosXD": "Shaos | Official channels of ShaosMC, Shaoskrr and ShaosXD",
  "Sobre mí": "About me",
  "Redes": "Socials",
  "Canales": "Channels",
  "¡Hola! Soy": "Hi! I’m",
  "Creo retos de Minecraft y pongo a prueba": "I create Minecraft challenges and test",
  "las ideas más absurdas que se me ocurren.": "the wildest ideas I can come up with.",
  "Ver mis canales": "Explore my channels",
  "¿Quién soy?": "Who am I?",
  "Soy": "I’m",
  ", un creador de contenido argentino. En 2024 empecé a hacer videos de Minecraft con mi novia. Con el tiempo me especialicé en videos cortos y aprendí a contar historias en pocos segundos para personas de distintos países. Hoy me dedico a YouTube a tiempo completo y tengo tres canales activos.": ", a content creator from Argentina. I started making Minecraft videos with my girlfriend in 2024. I found my niche in short videos, learning how to tell stories in just a few seconds for viewers around the world. Today, I make videos full-time across three YouTube channels.",
  "Más de 13,9 millones de": "Over 13.9 million",
  "Suscriptores acumulados": "Combined subscribers",
  "Más de mil millones de": "Over one billion",
  "Reproducciones totales": "Total views",
  "Tres": "Three",
  "Canales de YouTube": "YouTube channels",
  "Seguime en mis redes": "Follow me",
  "Trabajá conmigo": "Work with me",
  "¿Qué canal te interesa?": "Which channel interests you?",
  "de suscriptores": "subscribers",
  "Retos y entretenimiento familiar": "Family-friendly challenges and fun",
  "CONTACTO": "CONTACT",
  "Entretenimiento internacional": "Entertainment for a global audience",
  "Aventuras y humor en pareja": "Adventures and comedy as a couple",
  "© 2026 Shaos. Todos los derechos reservados.": "© 2026 Shaos. All rights reserved.",
  "Privacidad": "Privacy",
  "Contacto": "Contact",
  "Volver arriba ↑": "Back to top ↑",
  "Próximamente vas a poder contactar a este canal desde su propia página.": "You’ll soon be able to contact this channel directly from its page.",
  "Volver a los canales": "Back to channels",
  "Elegir otro canal": "Choose another channel",
  "CANAL OFICIAL": "OFFICIAL CHANNEL",
  "COLABORACIONES": "PARTNERSHIPS",
  "Audiencia internacional": "Global audience",
  "Minecraft sin fronteras: contenido que conecta países.": "Minecraft beyond borders. Stories that bring people together.",
  "Shorts de Minecraft con retos visuales, entretenimiento internacional y formatos pensados para una comunidad distribuida en distintos mercados.": "Minecraft Shorts with visual challenges and playful ideas that viewers around the world can enjoy.",
  "Enviar una propuesta": "Pitch an idea",
  "Visitar YouTube ↗": "Visit YouTube ↗",
  "RESULTADO HISTÓRICO DESTACADO": "PAST PERFORMANCE HIGHLIGHT",
  "visualizaciones en 90 días": "views in 90 days",
  "Del 12 de julio al 9 de octubre de 2026": "July 12 – October 9, 2026",
  "Datos históricos de YouTube Analytics. No representan una promesa de resultados futuros.": "Historical YouTube Analytics data. Past performance does not guarantee future results.",
  "EL PÚBLICO": "AUDIENCE",
  "Conocé nuestra audiencia": "Meet our viewers",
  "YouTube Studio · 90 días de referencia (octubre de 2026)": "YouTube Studio · 90-day snapshot (October 2026)",
  "Principales países": "Top countries",
  "Porcentaje de visualizaciones por ubicación.": "Share of views by location.",
  "Turquía": "Türkiye",
  "Brasil": "Brazil",
  "México": "Mexico",
  "Edad y género": "Age and gender",
  "Datos demográficos de la audiencia.": "Audience demographics.",
  "Audiencia de 25 a 44 años": "Viewers aged 25–44",
  "25 a 34 años": "Ages 25–34",
  "35 a 44 años": "Ages 35–44",
  "Distribución por género": "Gender breakdown",
  "Femenino": "Female",
  "Masculino": "Male",
  "Los porcentajes corresponden a las estimaciones de YouTube Studio; pueden existir otras categorías no destacadas aquí.": "YouTube Studio estimates may include additional categories that are not shown here.",
  "CONTENIDO": "CONTENT",
  "Shorts destacados": "Featured Shorts",
  "Una muestra de nuestro contenido en YouTube.": "A selection of our YouTube videos.",
  "¿PODRÁS ADIVINAR AL FUTBOLISTA? ⚽😂": "CAN YOU GUESS THE FOOTBALLER? ⚽😂",
  "Ver en YouTube ↗": "Watch on YouTube ↗",
  "AZUL o ROJO ¿CUAL PREFIERES? ☠️😂": "BLUE OR RED? WHICH DO YOU PREFER? ☠️😂",
  "No ENTRES al Audio!!! 💀💀": "DON’T Open the Audio!!! 💀💀",
  "Opciones comerciales": "Ways to work together",
  "Cada propuesta se evalúa de manera personalizada.": "We review each proposal individually.",
  "Integración en Shorts": "Shorts integrations",
  "Una mención o integración creativa dentro del contenido, cuando encaje naturalmente con la audiencia.": "A mention or creative placement that fits naturally with the video and its audience.",
  "Contenido dedicado": "Dedicated content",
  "Propuestas específicas alrededor de una marca, producto, juego o experiencia.": "A video built around your brand, product, game or experience.",
  "Campañas personalizadas": "Custom campaigns",
  "Colaboraciones de varios videos, lanzamientos o proyectos especiales, incluidos servidores de Minecraft.": "Multi-video collaborations, launches and special projects, including Minecraft servers.",
  "CONTACTO COMERCIAL": "BUSINESS INQUIRIES",
  "¿Tenés una propuesta?": "Have a proposal?",
  "¿Necesitás datos más recientes?": "Need more recent data?",
  "Las estadísticas actualizadas y la información adicional de audiencia están disponibles a pedido mediante este formulario.": "Use this form to request updated stats or more details about the audience.",
  "Empresa o proyecto": "Company or project",
  "Correo electrónico": "Email address",
  "Tipo de propuesta": "Proposal type",
  "Seleccioná una opción": "Select an option",
  "Marca o agencia": "Brand or agency",
  "Servidor de Minecraft": "Minecraft server",
  "Otra colaboración": "Other collaboration",
  "Presupuesto estimado del servidor (USD)": "Estimated server budget (USD)",
  "Solo se solicita para propuestas de servidores de Minecraft.": "Only required for Minecraft server proposals.",
  "Mensaje": "Message",
  "Enviar propuesta": "Send proposal",
  "Copiar propuesta": "Copy proposal",
  "Correo directo:": "Direct email:",
  "Sin registro previo. El envío puede requerir una comprobación antispam. Al enviar, aceptás el tratamiento de los datos para responder la propuesta.": "No sign-up required. An anti-spam check may be required. By submitting, you agree to the use of your data to respond to your proposal.",
  "Volver a los canales ↑": "Back to channels ↑",
  "Contenido acompañado": "Duo videos",
  "Humor, retos y Minecraft para disfrutar en compañía.": "Minecraft adventures, laughs and challenges for two.",
  "Contenido de Minecraft basado en situaciones entretenidas, retos e interacciones con acompañante, con una audiencia mayoritariamente latinoamericana.": "Minecraft challenges and funny moments with a partner, reaching an audience primarily in Latin America.",
  "Período de 90 días · datos de octubre de 2026": "90-day period · October 2026 data",
  "cuando no sabes perder #shorts": "when you’re a sore loser #shorts",
  "se dio cuenta #shorts": "she figured it out #shorts",
  "todo era mas hermoso #shorts": "everything was more beautiful #shorts",
  "Entretenimiento familiar": "Family entertainment",
  "Un universo de aventuras, retos y humor de Minecraft.": "A world of Minecraft adventures, challenges and comedy.",
  "Contenido de Minecraft con un estilo accesible, divertido y cercano. Las colaboraciones se evalúan según su afinidad con la comunidad y el tipo de contenido.": "Fun, approachable Minecraft videos for the whole family. We choose partners who fit our community and content.",
  "VAS A VER A VERITY EN TU SUELO ☠️😱": "YOU’LL SEE VERITY ON YOUR FLOOR ☠️😱",
  "VERITY ES MUY GORDO ☠️🤣": "VERITY IS HUGE ☠️🤣",
  "MINECRAFT NO TIENE LOGICA ☠️🤣": "MINECRAFT MAKES NO SENSE ☠️🤣",
  "Privacidad | SHAOS": "Privacy | SHAOS",
  "← Volver a SHAOS": "← Back to SHAOS",
  "Privacidad y contacto comercial": "Privacy and business inquiries",
  "Al enviar una propuesta, compartís con Shaos tu empresa o proyecto, correo, canal, tipo de colaboración, mensaje y, si corresponde, presupuesto. Usamos esos datos para evaluar y responder tu propuesta.": "When you submit a proposal, you share your company or project, email address, channel, collaboration type, message and, if applicable, budget with Shaos. We use this information to review and respond to your proposal.",
  "Formspree procesa el envío, puede guardar una copia en el panel de Shaos y gestiona las notificaciones por correo. Si preferís, podés escribir directamente a Shaos.": "Formspree processes submissions, may store a copy in the Shaos dashboard and handles email notifications. You can also email Shaos directly.",
  "Consultas sobre tus datos": "Questions about your data",
  "Podés escribir a": "Email",
  "para consultar sobre información enviada por este sitio o solicitar su eliminación cuando corresponda.": "to ask about information submitted through this site or request its deletion where applicable.",
  "Shaos · Diciembre de 2026": "Shaos · December 2026",
  "Perú": "Peru",
  "Estados Unidos": "United States",
  "Enviame un mensaje": "Send me a message",
  "Envío mediante Formspree con protección de Google reCAPTCHA.": "Sent via Formspree and protected by Google reCAPTCHA.",
  "¡Gracias por contactarme!": "Thanks for reaching out!",
  "Nombre de la empresa": "Company name",
  "Ej. 3000": "e.g. 3000",
  "Contanos brevemente qué te gustaría promocionar...": "Tell me a little about what you’d like to promote…",
  "Enviando…": "Sending…",
  "Principal": "Main navigation",
  "Shaos saluda al atardecer en Minecraft": "Shaos waving at sunset in Minecraft",
  "Redes oficiales de Shaos": "Official Shaos social accounts",
  "Pie de página": "Footer",
  "Cerrar": "Close",
  "Volver a SHAOS: elegir canal": "Back to SHAOS to choose a channel",
  "Alcance histórico del canal": "Past channel reach",
  "No pudimos verificar el envío con Google reCAPTCHA. Volvé a intentarlo.": "Google reCAPTCHA could not verify your submission. Please try again.",
  "Falta completar la verificación antispam.": "Please complete the spam check.",
  "Hay demasiados intentos. Probá más tarde.": "Too many attempts. Please try again later.",
  "Revisá los datos de la propuesta y el correo.": "Check your proposal and email address.",
  "Formspree no confirmó la recepción.": "Formspree did not confirm receipt.",
  "El envío tardó demasiado y no se pudo confirmar.": "The request timed out before we could confirm delivery.",
  "El navegador no pudo conectarse con Formspree.": "Your browser could not connect to Formspree.",
  "Conservamos tu mensaje. También podés escribir a contact@shaos.site.": "Your message is still here. You can also email contact@shaos.site.",
  "ShaosMC | Media Kit y contacto comercial · SHAOS": "ShaosMC | Media kit and business inquiries · SHAOS",
  "Contanos tu idea para ShaosMC. Responderemos a las propuestas que sean compatibles con el contenido y la audiencia del canal.": "Tell us about your idea for ShaosMC. We’ll reply to proposals that fit the channel and its audience.",
  "¿Tenés una idea para ShaosMC? Escribime a": "Have an idea for ShaosMC? Email me at",
  "Recibí tu propuesta para ShaosMC. Voy a revisarla y te voy a responder al correo que dejaste en el formulario.": "I received your proposal for ShaosMC. I’ll review it and get back to you at the email address you provided.",
  "ShaosXD | Media Kit y contacto comercial · SHAOS": "ShaosXD | Media kit and business inquiries · SHAOS",
  "Contanos tu idea para ShaosXD. Responderemos a las propuestas que sean compatibles con el contenido y la audiencia del canal.": "Tell us about your idea for ShaosXD. We’ll reply to proposals that fit the channel and its audience.",
  "¿Tenés una idea para ShaosXD? Escribime a": "Have an idea for ShaosXD? Email me at",
  "Recibí tu propuesta para ShaosXD. Voy a revisarla y te voy a responder al correo que dejaste en el formulario.": "I received your proposal for ShaosXD. I’ll review it and get back to you at the email address you provided.",
  "Shaoskrr | Media Kit y contacto comercial · SHAOS": "Shaoskrr | Media kit and business inquiries · SHAOS",
  "Contanos tu idea para Shaoskrr. Responderemos a las propuestas que sean compatibles con el contenido y la audiencia del canal.": "Tell us about your idea for Shaoskrr. We’ll reply to proposals that fit the channel and its audience.",
  "¿Tenés una idea para Shaoskrr? Escribime a": "Have an idea for Shaoskrr? Email me at",
  "Recibí tu propuesta para Shaoskrr. Voy a revisarla y te voy a responder al correo que dejaste en el formulario.": "I received your proposal for Shaoskrr. I’ll review it and get back to you at the email address you provided.",
  "Logo de ShaosMC": "ShaosMC logo",
  "Abrir ¿PODRÁS ADIVINAR AL FUTBOLISTA? ⚽😂 en YouTube, 47 M de vistas (nueva pestaña)": "Watch CAN YOU GUESS THE FOOTBALLER? ⚽😂 on YouTube, 47M views (new tab)",
  "Miniatura del Short 1 de ShaosMC": "ShaosMC Short 1 thumbnail",
  "Abrir AZUL o ROJO ¿CUAL PREFIERES? ☠️😂 en YouTube, 47 M de vistas (nueva pestaña)": "Watch BLUE OR RED? WHICH DO YOU PREFER? ☠️😂 on YouTube, 47M views (new tab)",
  "Miniatura del Short 2 de ShaosMC": "ShaosMC Short 2 thumbnail",
  "Abrir No ENTRES al Audio!!! 💀💀 en YouTube, 31 M de vistas (nueva pestaña)": "Watch DON’T Open the Audio!!! 💀💀 on YouTube, 31M views (new tab)",
  "Miniatura del Short 3 de ShaosMC": "ShaosMC Short 3 thumbnail",
  "Logo de ShaosXD": "ShaosXD logo",
  "Abrir cuando no sabes perder #shorts en YouTube, 38 M de vistas (nueva pestaña)": "Watch when you’re a sore loser #shorts on YouTube, 38M views (new tab)",
  "Miniatura del Short 1 de ShaosXD": "ShaosXD Short 1 thumbnail",
  "Abrir se dio cuenta #shorts en YouTube, 32 M de vistas (nueva pestaña)": "Watch she figured it out #shorts on YouTube, 32M views (new tab)",
  "Miniatura del Short 2 de ShaosXD": "ShaosXD Short 2 thumbnail",
  "Abrir todo era mas hermoso #shorts en YouTube, 21 M de vistas (nueva pestaña)": "Watch everything was more beautiful #shorts on YouTube, 21M views (new tab)",
  "Miniatura del Short 3 de ShaosXD": "ShaosXD Short 3 thumbnail",
  "Ver Shaoskrr en YouTube (nueva pestaña)": "Watch Shaoskrr on YouTube (new tab)",
  "Logo original de Shaoskrr": "Shaoskrr logo",
  "Ver contacto de Shaoskrr": "Contact Shaoskrr",
  "Ver ShaosMC en YouTube (nueva pestaña)": "Watch ShaosMC on YouTube (new tab)",
  "Logo original de ShaosMC": "ShaosMC logo",
  "Ver contacto de ShaosMC": "Contact ShaosMC",
  "Ver ShaosXD en YouTube (nueva pestaña)": "Watch ShaosXD on YouTube (new tab)",
  "Logo original de ShaosXD": "ShaosXD logo",
  "Ver contacto de ShaosXD": "Contact ShaosXD",
  "Logo de Shaoskrr": "Shaoskrr logo",
  "Abrir VAS A VER A VERITY EN TU SUELO ☠️😱 en YouTube, 25 M de vistas (nueva pestaña)": "Watch YOU’LL SEE VERITY ON YOUR FLOOR ☠️😱 on YouTube, 25M views (new tab)",
  "Miniatura del Short 1 de Shaoskrr": "Shaoskrr Short 1 thumbnail",
  "Abrir VERITY ES MUY GORDO ☠️🤣 en YouTube, 13 M de vistas (nueva pestaña)": "Watch VERITY IS HUGE ☠️🤣 on YouTube, 13M views (new tab)",
  "Miniatura del Short 2 de Shaoskrr": "Shaoskrr Short 2 thumbnail",
  "Abrir MINECRAFT NO TIENE LOGICA ☠️🤣 en YouTube, 8,5 M de vistas (nueva pestaña)": "Watch MINECRAFT MAKES NO SENSE ☠️🤣 on YouTube, 8.5M views (new tab)",
  "Miniatura del Short 3 de Shaoskrr": "Shaoskrr Short 3 thumbnail"
};
  const root = document.documentElement;
  const nav = document.querySelector('.toplinks, .channel-nav, .legal');
  if (!nav) return;
  const picker = document.createElement('div');
  picker.className = 'language-picker';
  picker.setAttribute('role','group');
  picker.setAttribute('aria-label','Idioma / Language');
  picker.innerHTML = '<button type="button" lang="es" aria-label="Español">ES</button><button type="button" lang="en" aria-label="English">EN</button>';
  if (nav.matches('.legal')) nav.prepend(picker);
  else nav.append(picker);
  const back = nav.querySelector('.back-link');
  if (back) back.setAttribute('aria-label','Elegir otro canal');
  const originals = new WeakMap();
  const attributes = [];
  for (const el of document.querySelectorAll('[placeholder],[aria-label],[alt]')) {
    for (const name of ['placeholder','aria-label','alt']) {
      const value = el.getAttribute(name);
      if (value && Object.hasOwn(copy,value)) attributes.push({el,name,value});
    }
  }
  function translate(s) {
    if (Object.hasOwn(copy,s)) return copy[s];
    if (/^\d/.test(s)) return s.replace(/(\d),(\d)/g,'$1.$2').replace(' millones',' million').replace(' M de vistas','M views');
    if (s.includes('Conservamos tu mensaje.')) {
      for (const key of Object.keys(copy)) if (s.startsWith(key) || key.startsWith('Conservamos tu mensaje.')) s = s.replace(key,copy[key]);
    }
    return s;
  }
  function render(el) {
    const walker = document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.data.trim() || node.parentElement.closest('script,style,svg,textarea,.language-picker')) continue;
      const raw = originals.get(node) ?? node.data;
      const key = raw.trim();
      const next = root.lang === 'en' ? raw.replace(key,()=>translate(key)) : raw;
      if (node.data !== next) {
        originals.set(node,raw);
        node.data = next;
      }
    }
  }
  function setLanguage(lang) {
    root.lang = lang;
    for (const button of picker.children) button.setAttribute('aria-pressed',String(button.lang === lang));
    for (const {el,name,value} of attributes) el.setAttribute(name,lang === 'en' ? copy[value] : value);
    for (const el of document.querySelectorAll('#brand,#message')) el.setCustomValidity('');
    render(document.querySelector('title'));
    render(document.body);
  }
  let initial = 'es';
  try { if (localStorage.getItem('shaos.lang') === 'en') initial = 'en'; } catch {}
  setLanguage(initial);
  for (const button of picker.children) button.addEventListener('click', () => {
    setLanguage(button.lang);
    try { localStorage.setItem('shaos.lang',button.lang); } catch {}
  });
  for (const el of document.querySelectorAll('.totals strong,.reach-number,.submit-btn,[data-status]')) {
    new MutationObserver(() => render(el)).observe(el,{childList:true});
  }
})();