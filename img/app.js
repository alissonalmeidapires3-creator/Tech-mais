(() => {
  const L = window.LOJA, P = L.produtos, C = L.categorias;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const motion = () => document.documentElement.classList.contains('motion');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- ícones ---------- */
  const I = {
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    tablet: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M11 18h2"/>',
    watch: '<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l.7-3h4.6l.7 3M9 18l.7 3h4.6l.7-3"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    speaker: '<rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="14.5" r="3"/><circle cx="12" cy="7.5" r="1"/>',
    plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    cmp: '<path d="M4 7h12M12 3l4 4-4 4M20 17H8M12 13l-4 4 4 4"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>'
  };
  const ico = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

  /* ---------- ilustrações (usadas quando não há foto real) ---------- */
  const art = p => {
    const id = p.id.replace(/[^a-z0-9]/g, ''), c = p.cor || '#3b82f6';
    const defs = `<defs><linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a505b"/><stop offset="1" stop-color="#0c0e12"/></linearGradient><linearGradient id="w${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#0a1226"/></linearGradient><linearGradient id="k${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#1b2230"/></linearGradient><linearGradient id="l${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cdd4df"/></linearGradient></defs>`;
    const sh = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="7" fill="#0b1a33" opacity=".16"/>`;
    const lens = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0b0d11" stroke="#8d96a5" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${r / 2.4}" fill="#2a3b66"/>`;
    let g = '';
    if (p.tipo === 'phone') {
      const mod = p.cam === 'tri' ? `<rect x="38" y="36" width="44" height="44" rx="11" fill="#00000030" stroke="#ffffff30"/>${lens(52, 50)}${lens(70, 50)}${lens(61, 67)}`
        : `<rect x="38" y="36" width="30" height="46" rx="10" fill="#00000030" stroke="#ffffff30"/>${lens(53, 50)}${lens(53, 68)}`;
      g = `${sh(120, 244, 84)}<g transform="rotate(-9 80 130)"><rect x="30" y="25" width="104" height="204" rx="19" fill="url(#k${id})" stroke="#ffffff40"/>${mod}<circle cx="104" cy="205" r="7" fill="#ffffff22"/></g>
      <g transform="rotate(7 152 135)"><rect x="100" y="30" width="108" height="212" rx="20" fill="url(#b${id})" stroke="#6b7280"/><rect x="104" y="34" width="100" height="204" rx="16" fill="url(#w${id})"/><rect x="141" y="40" width="26" height="7" rx="3.5" fill="#05070b"/><text x="154" y="95" text-anchor="middle" font-family="Inter,sans-serif" font-size="26" font-weight="700" fill="#fff" opacity=".92">9:41</text><rect x="114" y="150" width="38" height="38" rx="9" fill="#fff" opacity=".16"/><rect x="156" y="150" width="38" height="38" rx="9" fill="#fff" opacity=".16"/><rect x="114" y="194" width="80" height="32" rx="9" fill="#fff" opacity=".12"/></g>`;
    } else if (p.tipo === 'tablet') {
      g = `${sh(120, 214, 98)}<rect x="22" y="60" width="196" height="146" rx="16" fill="url(#b${id})" stroke="#6b7280"/><rect x="29" y="67" width="182" height="132" rx="10" fill="url(#w${id})"/><circle cx="120" cy="63.500" r="1.800" fill="#000"/><text x="120" y="122" text-anchor="middle" font-family="Inter,sans-serif" font-size="30" font-weight="700" fill="#fff" opacity=".92">9:41</text><rect x="52" y="146" width="30" height="30" rx="8" fill="#fff" opacity=".18"/><rect x="90" y="146" width="30" height="30" rx="8" fill="#fff" opacity=".18"/><rect x="128" y="146" width="30" height="30" rx="8" fill="#fff" opacity=".18"/><rect x="166" y="146" width="30" height="30" rx="8" fill="#fff" opacity=".18"/>`;
    } else if (p.tipo === 'watch' || p.tipo === 'band') {
      const b = p.tipo === 'band', w = b ? 56 : 82, h = b ? 96 : 100, x = 120 - w / 2, y = 130 - h / 2;
      g = `${sh(120, 246, 52)}<rect x="${120 - 24}" y="10" width="48" height="90" rx="14" fill="url(#k${id})"/><rect x="${120 - 24}" y="160" width="48" height="80" rx="14" fill="url(#k${id})"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b ? 18 : 28}" fill="url(#b${id})" stroke="#6b7280"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="${b ? 14 : 23}" fill="#05070b"/><text x="120" y="${b ? 124 : 128}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${b ? 19 : 24}" font-weight="700" fill="#fff">10:09</text><rect x="${x + 12}" y="${y + h - 32}" width="${w - 24}" height="7" rx="3.5" fill="${c}"/>${b ? '' : `<rect x="${x + w - 1}" y="118" width="6" height="20" rx="3" fill="#6b7280"/>`}`;
    } else if (p.tipo === 'headphones') {
      g = `${sh(120, 238, 84)}<path d="M56 150a64 78 0 0 1 128 0" fill="none" stroke="url(#b${id})" stroke-width="15" stroke-linecap="round"/><path d="M56 150a64 78 0 0 1 128 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity=".9"/><rect x="38" y="138" width="36" height="84" rx="17" fill="url(#b${id})" stroke="#6b7280"/><rect x="166" y="138" width="36" height="84" rx="17" fill="url(#b${id})" stroke="#6b7280"/><rect x="46" y="150" width="20" height="60" rx="10" fill="${c}" opacity=".85"/><rect x="174" y="150" width="20" height="60" rx="10" fill="${c}" opacity=".85"/>`;
    } else if (p.tipo === 'speaker') {
      const dots = Array.from({ length: 6 }, (_, r) => Array.from({ length: 14 }, (_, q) => `<circle cx="${52 + q * 10.500}" cy="${112 + r * 11}" r="2" fill="#000" opacity=".45"/>`).join('')).join('');
      g = `${sh(120, 214, 98)}<rect x="30" y="96" width="180" height="104" rx="52" fill="url(#k${id})" stroke="#ffffff40"/>${dots}<rect x="36" y="100" width="22" height="96" rx="11" fill="#0b0d11" opacity=".5"/><rect x="182" y="100" width="22" height="96" rx="11" fill="#0b0d11" opacity=".5"/><rect x="98" y="182" width="44" height="7" rx="3.5" fill="#fff" opacity=".9"/>`;
    } else if (p.tipo === 'charger') {
      g = `${sh(120, 238, 70)}<path d="M120 160c0 40 -40 30 -40 56s40 22 52 14" fill="none" stroke="url(#l${id})" stroke-width="6" stroke-linecap="round"/><rect x="108" y="226" width="28" height="12" rx="4" fill="#dfe4ec" stroke="#b6bdca"/><rect x="72" y="36" width="96" height="120" rx="16" fill="url(#l${id})" stroke="#b6bdca" stroke-width="1.500"/><rect x="104" y="126" width="32" height="12" rx="6" fill="#0b0d11"/><rect x="110" y="130" width="20" height="4" rx="2" fill="#6b7280"/><circle cx="120" cy="78" r="14" fill="none" stroke="#b6bdca" stroke-width="2"/>`;
    } else if (p.tipo === 'powerbank') {
      g = `${sh(120, 236, 54)}<rect x="76" y="36" width="88" height="198" rx="18" fill="url(#k${id})" stroke="#ffffff40"/><rect x="86" y="50" width="68" height="56" rx="10" fill="#0b0d11" opacity=".35"/>${[0, 1, 2, 3].map(i => `<circle cx="${96 + i * 16}" cy="128" r="4" fill="#fff" opacity="${i < 3 ? '.95' : '.3'}"/>`).join('')}<rect x="100" y="196" width="40" height="12" rx="6" fill="#0b0d11"/><rect x="110" y="200" width="20" height="4" rx="2" fill="#6b7280"/>`;
    } else {
      g = `${sh(120, 244, 74)}<rect x="62" y="22" width="116" height="216" rx="26" fill="${c}" opacity=".28" stroke="${c}" stroke-width="3"/><rect x="72" y="32" width="96" height="196" rx="17" fill="url(#b${id})"/><rect x="76" y="36" width="88" height="188" rx="14" fill="url(#w${id})"/><rect x="108" y="42" width="24" height="6" rx="3" fill="#05070b"/><path d="M96 232 178 120l0 40-60 72z" fill="#fff" opacity=".22"/><path d="M120 150l-18-8v-18l18-8 18 8v18z" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`;
    }
    return `<svg viewBox="0 0 240 260" role="img" aria-label="Ilustração de ${esc(p.nome)}">${defs}${g}</svg>`;
  };
  const media = p => p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy" decoding="async">` : art(p);

  /* ---------- peças reutilizáveis ---------- */
  const catName = id => (C.find(c => c.id === id) || {}).nome || id;
  const cardHTML = (p, i = 0) => `<article class="pcard" data-r style="--d:${(i % 4) * 70}ms">
    <a class="pmedia" href="#/produto/${p.id}" aria-label="Ver ${esc(p.nome)}">${media(p)}${p.foto ? '' : '<span class="tag">Ilustrativa</span>'}</a>
    <div class="pbody"><p class="brand">${esc(p.marca)}</p><h3><a href="#/produto/${p.id}">${esc(p.nome)}</a></h3><p class="pdesc">${esc(p.desc)}</p>
    <div class="pact"><button class="btn sm" type="button" data-consult="${p.id}">Consultar disponibilidade</button>
    <label class="cmp"><input type="checkbox" data-cmp="${p.id}"${cmp.includes(p.id) ? ' checked' : ''}><span>Comparar</span></label></div></div></article>`;
  const head = (eyebrow, title, extra = '') => `<header class="shead"><div><p class="eyebrow" data-r>${eyebrow}</p><h2 data-r>${title}</h2></div>${extra}</header>`;
  const contactLinks = (cls = 'btn ghost') => `<a class="${cls}" href="${L.whatsapp}" target="_blank" rel="noopener noreferrer">${ico('chat')}WhatsApp</a><a class="${cls}" href="${L.instagram}" target="_blank" rel="noopener noreferrer">${ico('ig')}Instagram</a><a class="${cls}" href="${L.mapa}" target="_blank" rel="noopener noreferrer">${ico('pin')}Localização</a>`;

  /* ---------- estado ---------- */
  let cmp = [];
  const toast = msg => { const t = $('.toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3600); };
  const consultar = (assunto) => {
    const msg = `Olá! Vi o catálogo digital da ${L.nome} e gostaria de consultar a disponibilidade: ${assunto}.`;
    let copiou = false;
    try { navigator.clipboard.writeText(msg); copiou = true; } catch (e) { /* sem permissão */ }
    window.open(L.whatsapp, '_blank', 'noopener');
    toast(copiou ? 'Mensagem copiada. Cole na conversa do WhatsApp.' : 'Abrindo o WhatsApp da loja.');
  };

  /* ---------- páginas ---------- */
  const home = () => {
    const dest = P.filter(p => p.destaque), acc = P.filter(p => p.acessorio), marcas = [...new Set(P.map(p => p.marca).filter(m => m !== 'Linha de acessórios'))];
    return `<section class="hero"><div class="hero-text">
      <p class="eyebrow">${esc(L.slogan)}</p>
      <h1>Seu próximo aparelho começa aqui.</h1>
      <p class="lead">Explore celulares, acessórios e serviços da ${esc(L.nome)} e consulte a disponibilidade direto com a loja.</p>
      <form class="search" role="search" data-go="search"><label class="sr" for="hq">Pesquisar produtos</label>${ico('search')}<input id="hq" type="search" placeholder="Pesquise por nome ou marca" autocomplete="off"><button class="btn" type="submit">Buscar</button></form>
      <div class="chips">${['iphone', 'samsung', 'xiaomi', 'smartwatches'].map(id => `<a class="chip" href="#/catalogo?cat=${id}">${esc(catName(id))}</a>`).join('')}<a class="chip solid" href="#/catalogo">Explorar catálogo ${ico('arrow')}</a></div></div>
      <div class="scene" aria-hidden="true"><div class="orb"></div><div class="plate main">${art(P[0])}</div><div class="plate a">${art(P.find(p => p.id === 'apple-watch-9'))}</div><div class="plate b">${art(P.find(p => p.id === 'jbl-flip-6'))}</div></div></section>
    <section class="sec"><div class="wrap">${head('Categorias', 'Encontre pelo que você procura.')}
      <div class="cats">${C.map((c, i) => `<a class="cat" data-r style="--d:${(i % 6) * 60}ms" href="#/catalogo?cat=${c.id}">${ico(c.icone)}<span>${esc(c.nome)}</span><small>${P.filter(p => p.cats.includes(c.id)).length} produtos</small></a>`).join('')}</div></div></section>
    <section class="sec alt"><div class="wrap">${head('Em destaque', 'Produtos em evidência.', `<a class="more" href="#/catalogo">Ver tudo ${ico('arrow')}</a>`)}
      <p class="aviso" data-r>Produtos ilustrativos, apenas para demonstrar o catálogo. Sem preços, estoque ou promoções.</p>
      <div class="grid">${dest.map(cardHTML).join('')}</div></div></section>
    <section class="sec"><div class="wrap">${head('Marcas', 'Marcas no catálogo.')}<div class="brands">${marcas.map(m => `<a data-r href="#/catalogo?marca=${encodeURIComponent(m)}">${esc(m)}</a>`).join('')}</div></div></section>
    <section class="sec alt"><div class="wrap">${head('Acessórios', 'Complete o seu aparelho.', `<a class="more" href="#/catalogo?cat=acessorios">Ver acessórios ${ico('arrow')}</a>`)}<div class="grid">${acc.map(cardHTML).join('')}</div></div></section>
    <section class="sec"><div class="wrap band-tec"><div><p class="eyebrow" data-r>Assistência técnica</p><h2 data-r>Cuidado também depois da compra.</h2><p class="lead" data-r>Área de assistência técnica com serviços de exemplo, que serão ajustados com a loja.</p></div><div class="band-act" data-r><a class="btn" href="#/servicos">Ver serviços ${ico('arrow')}</a><button class="btn ghost" type="button" data-consult-serv>Consultar serviços disponíveis</button></div></div></section>
    <section class="sec cta" id="contato"><div class="wrap"><p class="eyebrow" data-r>Contato</p><h2 data-r>Fale com a ${esc(L.nome)}.</h2><p class="lead" data-r>Consulte a disponibilidade de um produto pelos canais oficiais da loja.</p><div class="cta-act" data-r>${contactLinks()}</div></div></section>`;
  };

  const catalogo = (q) => {
    const marcas = [...new Set(P.map(p => p.marca))];
    return `<section class="sec page"><div class="wrap">${head('Catálogo', 'Todos os produtos.')}
      <form class="search wide" role="search" data-go="filter"><label class="sr" for="cq">Pesquisar por nome</label>${ico('search')}<input id="cq" type="search" placeholder="Pesquise por nome, marca ou descrição" autocomplete="off" value="${esc(q.q || '')}"></form>
      <div class="filters"><div class="scrollx" role="group" aria-label="Categorias"><button class="chip" data-cat="">Todas</button>${C.map(c => `<button class="chip" data-cat="${c.id}">${esc(c.nome)}</button>`).join('')}</div>
        <div class="row2"><label>Marca<select id="fm"><option value="">Todas as marcas</option>${marcas.map(m => `<option>${esc(m)}</option>`).join('')}</select></label><label>Ordenar<select id="fo"><option value="">Destaques primeiro</option><option value="az">Nome (A a Z)</option></select></label></div></div>
      <p id="count" class="count" role="status" aria-live="polite"></p><div id="res" class="grid"></div></div></section>`;
  };
  const bindCatalogo = (q) => {
    const st = { q: q.q || '', cat: q.cat || '', marca: q.marca || '', ord: '' };
    const apply = () => {
      const t = norm(st.q.trim());
      let list = P.filter(p => (!st.cat || p.cats.includes(st.cat)) && (!st.marca || p.marca === st.marca) && (!t || norm(`${p.nome} ${p.marca} ${p.desc}`).includes(t)));
      list = st.ord === 'az' ? list.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')) : list.sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
      $('#res').innerHTML = list.length ? list.map(cardHTML).join('') : `<div class="empty"><h3>Nenhum produto encontrado</h3><p>Tente outro nome ou limpe os filtros. A lista desta demonstração é pequena.</p><button class="btn" type="button" id="clear">Limpar filtros</button></div>`;
      $('#count').textContent = `${list.length} ${list.length === 1 ? 'produto encontrado' : 'produtos encontrados'}${st.cat ? ' em ' + catName(st.cat) : ''}`;
      $$('[data-cat]').forEach(b => { const on = b.dataset.cat === st.cat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      $('#fm').value = st.marca; $('#fo').value = st.ord; $('#cq').value = st.q;
      const qs = new URLSearchParams(); if (st.q) qs.set('q', st.q); if (st.cat) qs.set('cat', st.cat); if (st.marca) qs.set('marca', st.marca);
      history.replaceState(null, '', '#/catalogo' + (qs.toString() ? '?' + qs : ''));
      reveal($('#res'));
      const cl = $('#clear'); if (cl) cl.onclick = () => { st.q = st.cat = st.marca = st.ord = ''; apply(); };
    };
    $('#cq').addEventListener('input', e => { st.q = e.target.value; apply(); });
    $$('[data-cat]').forEach(b => b.addEventListener('click', () => { st.cat = b.dataset.cat; apply(); }));
    $('#fm').addEventListener('change', e => { st.marca = e.target.value; apply(); });
    $('#fo').addEventListener('change', e => { st.ord = e.target.value; apply(); });
    apply();
  };

  const produto = (id) => {
    const p = P.find(x => x.id === id);
    if (!p) return `<section class="sec page"><div class="wrap empty"><h3>Produto não encontrado</h3><a class="btn" href="#/catalogo">Voltar ao catálogo</a></div></section>`;
    const rel = P.filter(x => x.id !== p.id && x.cats.some(c => p.cats.includes(c))).slice(0, 4);
    return `<section class="sec page"><div class="wrap"><a class="back" href="#/catalogo">${ico('back')}Voltar ao catálogo</a>
      <div class="pdp"><div class="pdp-media" data-r>${media(p)}${p.foto ? '' : '<span class="tag">Imagem ilustrativa</span>'}</div>
      <div class="pdp-info" data-r><p class="brand">${esc(p.marca)}</p><h1>${esc(p.nome)}</h1><p class="lead">${esc(p.desc)}</p>
        <div class="pcats">${p.cats.map(c => `<a class="chip" href="#/catalogo?cat=${c}">${esc(catName(c))}</a>`).join('')}</div>
        <h2 class="sub">Especificações</h2><dl class="specs">${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <p class="aviso">Informações de referência, sem preço, estoque ou condições. Confirme tudo com a loja.</p>
        <div class="pdp-act"><button class="btn" type="button" data-consult="${p.id}">Consultar disponibilidade</button><label class="cmp"><input type="checkbox" data-cmp="${p.id}"${cmp.includes(p.id) ? ' checked' : ''}><span>Comparar</span></label></div></div></div>
      ${rel.length ? `<h2 class="sub rel">Veja também</h2><div class="grid">${rel.map(cardHTML).join('')}</div>` : ''}</div></section>`;
  };

  const servicos = () => `<section class="sec page"><div class="wrap">${head('Assistência técnica', 'Serviços e atendimento.')}
    <p class="aviso" data-r>Serviços de exemplo e editáveis. A lista oficial será definida com a ${esc(L.nome)}; nada aqui confirma que um serviço específico é realizado.</p>
    <div class="svc">${L.servicos.map((s, i) => `<article class="scard" data-r style="--d:${(i % 3) * 80}ms">${ico(s.icone)}<h3>${esc(s.nome)}</h3><p>${esc(s.texto)}</p></article>`).join('')}</div>
    <div class="cta-act left" data-r><button class="btn" type="button" data-consult-serv>Consultar serviços disponíveis</button><a class="btn ghost" href="${L.mapa}" target="_blank" rel="noopener noreferrer">${ico('pin')}Localização</a></div></div></section>`;

  /* ---------- cabeçalho, rodapé e comparação ---------- */
  const navItems = [['#/', 'Início'], ['#/catalogo', 'Catálogo'], ['#/servicos', 'Serviços'], ['contato', 'Contato']];
  $('.top').innerHTML = `<a class="brand" href="#/" aria-label="${esc(L.nome)} — início"><img src="${L.logo.pequena}" width="300" height="115" alt="Logo ${esc(L.nome)}"></a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu"><i></i><i></i></button>
    <nav id="menu" aria-label="Principal">${navItems.map(([h, t]) => h === 'contato' ? `<a href="#/" data-contato>${t}</a>` : `<a href="${h}">${t}</a>`).join('')}</nav>`;
  $('#rodape').innerHTML = `<div class="wrap"><img src="${L.logo.pequena}" width="300" height="115" alt="Logo ${esc(L.nome)}" loading="lazy"><p class="fl">${esc(L.nome)} · ${esc(L.slogan)} · ${esc(L.cidade)}</p>
    <nav aria-label="Rodapé">${navItems.map(([h, t]) => h === 'contato' ? `<a href="#/" data-contato>${t}</a>` : `<a href="${h}">${t}</a>`).join('')}</nav><div class="fsoc">${contactLinks('flink')}</div>
    <p class="demo-note">Esta é uma demonstração: produtos, textos e informações são ilustrativos e não representam ofertas da ${esc(L.nome)}.</p>
    <p class="sign"><a href="${L.assinaturaLink}" target="_blank" rel="noopener noreferrer">${esc(L.assinatura)}</a></p></div>`;
  if (L.demo) {
    $('.demo-band').innerHTML = `<span>Demonstração criada por <b>Studio Almeida</b> · produtos e dados ilustrativos</span>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="240"><text x="190" y="120" text-anchor="middle" transform="rotate(-24 190 120)" fill="#fff" fill-opacity=".05" font-family="Arial,sans-serif" font-size="22" font-weight="700" letter-spacing="7">DEMONSTRAÇÃO</text></svg>`;
    $('.wm').style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  } else { $('.demo-band').remove(); $('.wm').remove(); document.body.classList.add('final'); }

  const updCmp = () => {
    const b = $('#cmpbar'); b.hidden = !cmp.length;
    b.innerHTML = cmp.length ? `<div class="cmpin"><span>${cmp.length} ${cmp.length === 1 ? 'selecionado' : 'selecionados'} (máx. 3)</span><div><button class="btn sm" type="button" id="cmpgo"${cmp.length < 2 ? ' disabled' : ''}>Comparar ${ico('cmp')}</button><button class="btn sm ghost" type="button" id="cmpclr">Limpar</button></div></div>` : '';
    $$('[data-cmp]').forEach(i => { i.checked = cmp.includes(i.dataset.cmp); });
  };
  const openCmp = () => {
    const items = cmp.map(id => P.find(p => p.id === id)), labels = [...new Set(items.flatMap(p => p.specs.map(s => s[0])))];
    const d = $('#dlg');
    d.innerHTML = `<div class="dbox"><button class="dx" type="button" aria-label="Fechar">${ico('x')}</button><h2>Comparar produtos</h2><div class="tw"><table><thead><tr><th></th>${items.map(p => `<th><div class="cm">${media(p)}</div>${esc(p.nome)}</th>`).join('')}</tr></thead><tbody><tr><th>Marca</th>${items.map(p => `<td>${esc(p.marca)}</td>`).join('')}</tr>${labels.map(l => `<tr><th>${esc(l)}</th>${items.map(p => `<td>${esc((p.specs.find(s => s[0] === l) || [0, '—'])[1])}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="aviso">Dados de referência. Confirme com a loja.</p></div>`;
    d.showModal(); $('.dx', d).focus();
  };

  /* ---------- eventos globais ---------- */
  document.addEventListener('click', e => {
    const t = e.target, q = s => t.closest(s);
    let b;
    if ((b = q('[data-consult]'))) { const p = P.find(x => x.id === b.dataset.consult); consultar(`${p.nome} (${p.marca})`); }
    else if (q('[data-consult-serv]')) consultar('serviços de assistência técnica');
    else if (q('#cmpgo')) openCmp();
    else if (q('#cmpclr')) { cmp = []; updCmp(); }
    else if (q('.dx')) $('#dlg').close();
    else if (t === $('#dlg')) $('#dlg').close();
    else if (q('[data-contato]')) { e.preventDefault(); menu(false); const go = () => { const c = $('#contato'); c && c.scrollIntoView({ behavior: 'smooth' }); }; if (route().path !== '/') { location.hash = '#/'; setTimeout(go, 120); } else go(); }
    else if (!q('.top')) menu(false);
  });
  document.addEventListener('change', e => {
    const i = e.target.closest('[data-cmp]'); if (!i) return;
    const id = i.dataset.cmp;
    if (i.checked) { if (cmp.length >= 3) { i.checked = false; toast('Você pode comparar até 3 produtos.'); return; } cmp.push(id); } else cmp = cmp.filter(x => x !== id);
    updCmp();
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-go]'); if (!f) return; e.preventDefault();
    if (f.dataset.go === 'search') location.hash = '#/catalogo' + ($('input', f).value.trim() ? '?q=' + encodeURIComponent($('input', f).value.trim()) : '');
  });

  const top = $('.top'), burger = () => $('.burger');
  function menu(open) { top.classList.toggle('open', open); const b = burger(); if (b) { b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); } }
  top.addEventListener('click', e => { if (e.target.closest('.burger')) menu(!top.classList.contains('open')); else if (e.target.closest('#menu a')) menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
  addEventListener('scroll', () => top.classList.toggle('solid', scrollY > 10), { passive: true });

  /* ---------- reveal, 3D e roteamento ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' }) : null;
  function reveal(root = document) { $$('[data-r]:not(.in)', root).forEach(el => io ? io.observe(el) : el.classList.add('in')); }
  const route = () => { const [p, qs] = (location.hash.slice(1) || '/').split('?'); return { path: p || '/', q: Object.fromEntries(new URLSearchParams(qs || '')) }; };
  const app = $('#app');
  const titulos = { '/': 'Catálogo digital', '/catalogo': 'Catálogo', '/servicos': 'Serviços e assistência técnica' };
  let first = true;
  function render() {
    const r = route(); let html, after;
    if (r.path === '/catalogo') { html = catalogo(r.q); after = () => bindCatalogo(r.q); }
    else if (r.path.startsWith('/produto/')) { html = produto(decodeURIComponent(r.path.slice(9))); }
    else if (r.path === '/servicos') html = servicos();
    else html = home();
    app.innerHTML = html; if (after) after();
    const pr = r.path.startsWith('/produto/') ? (P.find(p => p.id === r.path.slice(9)) || {}).nome : null;
    document.title = `${pr || titulos[r.path] || 'Catálogo digital'} — ${L.nome} (demonstração)`;
    $$('#menu a').forEach(a => { const h = a.getAttribute('href'); a.classList.toggle('on', h === '#' + (r.path.startsWith('/produto') ? '/catalogo' : r.path) && !a.hasAttribute('data-contato')); });
    if (!first) scrollTo({ top: 0, behavior: 'instant' }); else first = false;
    app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
    reveal(app); updCmp(); tilt();
  }
  addEventListener('hashchange', render);

  function tilt() {
    const scene = $('.scene');
    if (scene && fine && motion()) {
      const hero = $('.hero');
      hero.onpointermove = e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; scene.style.setProperty('--ry', x * 16 + 'deg'); scene.style.setProperty('--rx', -y * 12 + 'deg'); };
      hero.onpointerleave = () => { scene.style.setProperty('--ry', '0deg'); scene.style.setProperty('--rx', '0deg'); };
    }
  }
  if (fine) document.addEventListener('pointermove', e => {
    if (!motion()) return; const c = e.target.closest && e.target.closest('.pcard'); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.setProperty('--ry', x * 7 + 'deg'); c.style.setProperty('--rx', -y * 7 + 'deg');
  }, { passive: true });
  if (fine) document.addEventListener('pointerout', e => { const c = e.target.closest && e.target.closest('.pcard'); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty('--ry'); c.style.removeProperty('--rx'); } });
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest && e.target.closest('.btn'); if (!b || !motion()) return;
    const r = b.getBoundingClientRect(), s = document.createElement('span'); s.className = 'ripple'; s.style.left = e.clientX - r.left + 'px'; s.style.top = e.clientY - r.top + 'px'; b.append(s); setTimeout(() => s.remove(), 700);
  });
  $('.motion-btn').addEventListener('click', () => { try { localStorage.setItem('motion', '1'); } catch (e) { /* ignora */ } document.documentElement.classList.add('motion'); location.reload(); });

  render();
})();
