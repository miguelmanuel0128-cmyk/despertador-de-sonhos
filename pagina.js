{
  const $ = id => document.getElementById(id);
  const WHATS = '244952525716';

  // O preço de lançamento acaba mesmo a 7 de Janeiro de 2027 (hora de Luanda).
  const fim = Date.parse('2027-01-08T00:00:00+01:00');
  const lancamento = Date.now() < fim;
  const preco = lancamento ? '4.900 Kz' : '7.900 Kz';
  if (!lancamento) {
    document.querySelectorAll('[data-preco]').forEach(e => { e.textContent = preco; });
    document.querySelectorAll('[data-lancamento]').forEach(e => e.remove());
  }

  // Copiar o número do Express
  const copiar = $('copiar');
  const copiaAntiga = texto => {
    const t = document.createElement('textarea');
    t.value = texto; t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t); t.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { /* sem cópia */ }
    t.remove();
    return ok;
  };
  let volta;
  copiar.addEventListener('click', async () => {
    const n = copiar.dataset.copia;
    let ok = false;
    try { await navigator.clipboard.writeText(n); ok = true; } catch (e) { ok = copiaAntiga(n); }
    if (ok) {
      copiar.textContent = 'Número copiado';
    } else {
      const r = document.createRange(); r.selectNodeContents($('express'));
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      copiar.textContent = 'Carregue no número para copiar';
    }
    clearTimeout(volta);
    volta = setTimeout(() => { copiar.textContent = 'Copiar o número'; }, 3500);
  });

  // Nome no livro e mensagem de WhatsApp
  const nome = $('nome');
  const escrever = () => {
    const n = nome.value.trim().replace(/\s+/g, ' ');
    $('amostra-nome').textContent = n || nome.placeholder;
    const msg = `Olá! Paguei o livro Despertador de Sonhos (${preco}) e envio aqui o comprovativo.\nNome para pôr no livro: ${n}`;
    $('enviar').href = `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  };
  nome.addEventListener('input', escrever);
  escrever();

  // Páginas do livro
  const lista = $('paginas');
  const andar = d => lista.scrollBy({ left: d * lista.clientWidth * 0.7, behavior: 'smooth' });
  $('antes').addEventListener('click', () => andar(-1));
  $('depois').addEventListener('click', () => andar(1));
  const lente = $('lente');
  lista.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    $('lente-img').src = b.dataset.img;
    $('lente-img').alt = b.querySelector('img').alt;
    lente.showModal();
    lente.querySelector('div').scrollTo(0, 0);
  });
  $('fechar').addEventListener('click', () => lente.close());
  lente.addEventListener('click', e => { if (e.target.tagName === 'DIV') lente.close(); });

  // Barra fixa: aparece depois do início e esconde-se na zona de pagamento
  const barra = $('barra');
  const visivel = new Set();
  const olho = new IntersectionObserver(es => {
    es.forEach(x => x.isIntersecting ? visivel.add(x.target.id) : visivel.delete(x.target.id));
    barra.hidden = visivel.size > 0;
  });
  olho.observe($('topo'));
  olho.observe($('comprar'));
}
