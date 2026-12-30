// Tudo aqui é complemento: sem JavaScript, a página e os links de WhatsApp continuam funcionando.
const $ = seletor => document.querySelector(seletor);
const $$ = seletor => [...document.querySelectorAll(seletor)];
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Comparador: base de cálculo do IRPJ no Lucro Presumido e no Lucro Real */
const comparador = $('#comparador');
const lucro = $('#lucro');
function comparar() {
  const real = Number(lucro.value);
  const presumido = Number($('input[name="ramo"]:checked').value);
  const max = Number(lucro.max);
  $('#lucro-valor').textContent = $('#v-real').textContent = `R$ ${real}`;
  $('#v-presumido').textContent = `R$ ${presumido}`;
  $('#b-real').style.width = `${real / max * 100}%`;
  $('#b-presumido').style.width = `${presumido / max * 100}%`;
  lucro.style.setProperty('--preenchido', `${real / max * 100}%`);
  lucro.setAttribute('aria-valuetext', `${real} reais de lucro`);
  const frase = real === presumido
    ? 'Neste exemplo, os dois valores são iguais.'
    : `Neste exemplo, o valor é menor no Lucro ${real < presumido ? 'Real' : 'Presumido'}. Isso não basta para decidir: é preciso olhar a conta completa.`;
  // Só troca quando muda, para o leitor de tela não repetir a cada passo.
  if ($('#frase').textContent !== frase) $('#frase').textContent = frase;
}
comparador.addEventListener('input', comparar);
comparador.hidden = false;
comparar();

/* Montador da mensagem de WhatsApp */
const montador = $('#montador');
const MENSAGEM_PADRAO = 'Olá! Vim pelo site e gostaria de falar sobre a contabilidade da minha empresa.';
function montarMensagem() {
  const dados = new FormData(montador);
  const perfil = dados.get('perfil');
  const assuntos = dados.getAll('assunto');
  let mensagem = MENSAGEM_PADRAO;
  if (perfil || assuntos.length) {
    const lista = assuntos.length > 1
      ? `${assuntos.slice(0, -1).join(', ')} e ${assuntos.at(-1)}`
      : assuntos[0] || 'os serviços de contabilidade';
    mensagem = `Olá! Vim pelo site${perfil ? `. ${perfil}` : ''} e gostaria de falar sobre ${lista}.`;
  }
  $('#previa').textContent = mensagem;
  $$('[data-mensagem]').forEach(a => { a.href = `https://wa.me/5531992589473?text=${encodeURIComponent(mensagem)}`; });
}
montador.addEventListener('change', montarMensagem);
montador.addEventListener('submit', e => e.preventDefault());
montador.hidden = false;
montarMensagem();

/* No celular, o botão fixo sai de cena enquanto outro botão de WhatsApp está inteiro na tela. */
const visiveis = new Set();
const olharBotoes = new IntersectionObserver(itens => {
  itens.forEach(i => i.isIntersecting ? visiveis.add(i.target) : visiveis.delete(i.target));
  $('.zap-fixo').classList.toggle('escondido', visiveis.size > 0);
}, { threshold: 1 });
$$('[data-zap]').forEach(b => olharBotoes.observe(b));

/* Menu: marca a seção que está na tela */
const olharSecoes = new IntersectionObserver(itens => itens.forEach(i => {
  const link = $(`.topo nav a[href="#${i.target.id}"]`);
  if (i.isIntersecting) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -54% 0px' });
$$('.topo nav a').forEach(a => olharSecoes.observe($(a.getAttribute('href'))));

if (!semMovimento) {
  /* Blocos entram suavemente ao rolar. Só esconde o que ainda está abaixo da tela. */
  const olharBlocos = new IntersectionObserver(itens => itens.forEach(i => {
    if (!i.isIntersecting) return;
    i.target.classList.remove('esperando');
    olharBlocos.unobserve(i.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.regimes, .comparador, .passos li, .servicos li, .etapas li, .troca, .ficha, .historia, .contato-caixa').forEach(bloco => {
    if (bloco.getBoundingClientRect().top < innerHeight) return;
    bloco.classList.add('surge', 'esperando');
    olharBlocos.observe(bloco);
  });

  /* O símbolo da abertura acompanha o mouse de leve */
  const painel = $('.painel');
  if (matchMedia('(hover: hover)').matches) {
    painel.addEventListener('pointermove', e => {
      const r = painel.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      $('.painel-simbolo').style.transform = `translate(${x * -18}px, ${y * -18}px)`;
    });
    painel.addEventListener('pointerleave', () => { $('.painel-simbolo').style.transform = ''; });
  }
}
