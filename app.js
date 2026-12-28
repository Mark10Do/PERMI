/* PermInVi: sistema de solicitações operacionais.
   Partes: 1) padrões  2) utilidades  3) dados  4) telas  5) janelas  6) ações  7) início */
{
  /* ===== 1) PADRÕES (nome e categorias também mudam em Configurações) ===== */
  const PADRAO = {
    nome: 'PERMINVI',
    sub: 'Sistema de Permissões',
    categorias: [
      'Acordo Comercial',
      'Bonificação',
      'Cashback',
      'Estorno',
      'Simples Remessa',
      'Transferência',
      'Relatório de Custos',
      'Rebaixa de Preços',
      'Captação',
      'Juros',
      'Positivação',
      'Marketing',
      'DEVOLUÇÃO',
    ],
  };
  const STATUS = { pendente: 'Pendente', autorizado: 'Autorizado', nao_autorizado: 'Não Autorizado' };
  const ACAO = {
    criado: 'Criado',
    autorizado: 'Autorizado',
    nao_autorizado: 'Não Autorizado',
    editado: 'Editado',
    excluido: 'Excluído',
  };
  const CORES = [
    '#3b82f6',
    '#8b5cf6',
    '#ec4899',
    '#06b6d4',
    '#f59e0b',
    '#10b981',
    '#f97316',
    '#6366f1',
    '#84cc16',
    '#14b8a6',
    '#e11d48',
    '#64748b',
  ];
  const MENU = [
    ['dashboard', 'Dashboard', 'painel'],
    ['nova-solicitacao', 'Nova Solicitação', 'mais'],
    ['pendentes', 'Pendentes', 'check'],
    ['relatorios', 'Relatórios', 'doc'],
    ['analises', 'Análises', 'barras'],
    ['historico', 'Histórico', 'relogio', 1],
    ['configuracoes', 'Configurações', 'ajustes', 1],
  ];

  /* ===== 2) UTILIDADES ===== */
  const $ = (i) => document.getElementById(i);
  const h = (v) =>
    String(v ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const brl = (n) => (+n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).replace(/\u00a0/g, ' ');
  const dh = (t) =>
    t
      ? new Date(t).toLocaleString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : '—';
  const dia = (s, fim) => (s ? new Date(s + (fim ? 'T23:59:59.999' : 'T00:00:00')).getTime() : null);
  const hoje = () => {
    const d = new Date();
    return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, '0')).join('-');
  };
  const ini = (n) => {
    const p = String(n || '?')
      .trim()
      .split(/\s+/);
    return (p[0][0] + (p.length > 1 ? p[1][0] : '')).toUpperCase();
  };
  const soma = (a) => a.reduce((s, r) => s + Math.round((+r.valor || 0) * 100), 0) / 100;
  const novoId = (p) => p + '-' + Date.now() + Math.random().toString(36).slice(2, 5);
  const P = {
    escudo: '<path d="M20 13c0 5-3.5 7.500-8 9-4.500-1.500-8-4-8-9V6l8-3 8 3z"/><path d="m9 12 2 2 4-4"/>',
    painel:
      '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    mais: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>',
    check: '<path d="M20 11v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10"/><path d="m9 11 3 3 9-9"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 17v-3M12 17v-5M16 17v-2"/>',
    barras: '<path d="M6 20v-5M12 20V9M18 20V4"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    ajustes: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    sair: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    ok: '<circle cx="12" cy="12" r="9"/><path d="m8.500 12 2.500 2.500 4.500-5"/>',
    xis: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
    cifrao: '<path d="M12 2v20M17 6H9.500a3.500 3.500 0 0 0 0 7h5a3.500 3.500 0 0 1 0 7H6"/>',
    tag: '<path d="M12.600 2.600A2 2 0 0 0 11.200 2H4a2 2 0 0 0-2 2v7.200a2 2 0 0 0 .6 1.400l8.700 8.700a2.400 2.400 0 0 0 3.400 0l6.600-6.600a2.400 2.400 0 0 0 0-3.400z"/><circle cx="7.500" cy="7.500" r=".7"/>',
    pessoa: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/>',
    cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    seta: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    volta: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    lapis: '<path d="M17 3a2.800 2.800 0 1 1 4 4L7.500 20.500 2 22l1.500-5.500z"/>',
    lixo: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>',
    fechar: '<path d="M18 6 6 18M6 6l12 12"/>',
    enviar: '<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
    lado: '<path d="m15 18-6-6 6-6"/>',
    lista: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    banco:
      '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.700 4 3 9 3s9-1.300 9-3V5M3 12c0 1.700 4 3 9 3s9-1.300 9-3"/>',
    filtro: '<path d="M22 3H2l8 9.500V19l4 2v-8.500z"/>',
  };
  const ic = (n, t = 18) =>
    `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
  const icS = {
    pendente: 'relogio',
    autorizado: 'ok',
    nao_autorizado: 'xis',
    criado: 'mais',
    editado: 'lapis',
    excluido: 'lixo',
  };
  const selo = (s, m = STATUS) => (m[s] ? `<span class="sel s-${s}">${ic(icS[s], 13)}${m[s]}</span>` : '');
  const tag = (c) => `<span class="tag">${ic('tag', 12)}${h(c)}</span>`;
  function avisar(t, erro) {
    const d = document.createElement('div');
    d.className = 'av-t' + (erro ? ' e' : '');
    d.textContent = t;
    $('avisos').append(d);
    while ($('avisos').children.length > 3) $('avisos').firstChild.remove();
    setTimeout(() => d.remove(), erro ? 8000 : 4000);
  }
  const ler = (k) => {
    try {
      return localStorage.getItem('perminvi-' + k);
    } catch {
      return null;
    }
  };
  const gravar = (k, v) => {
    try {
      v == null ? localStorage.removeItem('perminvi-' + k) : localStorage.setItem('perminvi-' + k, v);
    } catch {}
  };
  async function hashSenha(senha) {
    if (window.crypto?.subtle) {
      const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(senha));
      return 'sha256:' + [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    return 'local:' + encodeURIComponent(senha);
  }

  /* ===== 3) DADOS ===== */
  const E = {
    sols: [],
    logs: [],
    usuarios: [],
    cfg: { ...PADRAO },
    pronto: false,
    semBanco: false,
    lento: false,
    eu: null,
    fechado: ler('menu') === '1',
    criandoPerfil: false,
    ocupado: false,
    cat: '',
    nova: { aprovadores: [] },
    rel: { status: '', sol: '', cat: '', de: '', ate: '' },
    ord: ['criado', -1],
    ana: { de: '', ate: '' },
    his: { q: '', de: '', ate: '', acao: '' },
  };
  let db = null,
    baixar = null;
  const LISTA = { solicitacoes: 'sols', historico: 'logs', usuarios: 'usuarios' };
  async function salvar(col, id, obj) {
    const limpo = JSON.parse(JSON.stringify(obj));
    if (db) await db.doc(col + '/' + id).set(limpo);
    else if (col === 'config') E.cfg = { ...PADRAO, ...limpo };
    else {
      const k = LISTA[col];
      E[k] = E[k].filter((x) => x.id !== id).concat({ ...limpo, id });
    }
  }
  async function apagar(col, id) {
    if (db) await db.doc(col + '/' + id).delete();
    else {
      const k = LISTA[col];
      E[k] = E[k].filter((x) => x.id !== id);
    }
  }
  const eu = () => E.usuarios.find((u) => u.id === E.eu);
  const admin = () => eu()?.papel === 'admin';
  const usu = (id) => E.usuarios.find((u) => u.id === id);
  /* O nome fica gravado na solicitação, então continua aparecendo se o usuário for removido */
  const nomeApr = (a) => usu(a.id)?.nome || a.nome;
  const podeDecidir = (r) => r.status === 'pendente' && (admin() || r.aprovadores.some((a) => a.id === E.eu));
  const podeEditar = (r) => admin() || (r.status === 'pendente' && r.solicitanteId === E.eu);
  const registrar = (acao, r, detalhe) =>
    salvar('historico', novoId('log'), {
      quando: Date.now(),
      acao,
      solId: r.id,
      titulo: r.titulo,
      quemId: E.eu,
      quem: eu().nome,
      detalhe,
    });
  async function executar(fn) {
    if (E.ocupado) return;
    E.ocupado = true;
    try {
      await fn();
    } catch (e) {
      console.error(e);
      avisar(
        e?.code === 'invalid_argument'
          ? 'Seu acesso é só de leitura. Peça ao dono permissão de colaborador.'
          : e?.code === 'quota_exceeded'
            ? 'O armazenamento está cheio. Apague registros antigos para continuar.'
            : 'Não foi possível salvar. Verifique a conexão e tente de novo.',
        1,
      );
    }
    E.ocupado = false;
    pintar();
  }

  /* ===== 4) TELAS ===== */
  const rota = () => {
    let r = location.hash.slice(1);
    try {
      r = decodeURIComponent(r);
    } catch {}
    return r || 'dashboard';
  };
  const campo = (id, rot, ctrl, ob) =>
    `<div class="cp"><label for="${id}">${rot}${ob ? ' <em>*</em>' : ''}</label>${ctrl}</div>`;
  const opc = (l, v, vazio) =>
    `<option value="">${vazio}</option>` +
    l.map(([k, t]) => `<option value="${h(k)}"${k === v ? ' selected' : ''}>${h(t)}</option>`).join('');
  const catOpc = (v) => [...new Set([...E.cfg.categorias, ...(v ? [v] : [])])].map((c) => [c, c]);
  const dt = (id, rot, v) => campo(id, rot, `<input type="date" id="${id}" value="${h(v)}">`);
  const cab = (icone, t, s, extra = '', cl = '') =>
    `<div class="cab"><span class="selo-i ${cl}">${ic(icone)}</span><div><h1>${t}</h1><p>${s}</p></div>${extra}</div>`;
  const vazio = (i, t, s) => `<div class="vazio">${ic(i, 38)}<b>${t}</b><p>${s}</p></div>`;
  const marca = () =>
    `<div class="logo">${ic('escudo', 20)}</div><div><b>${h(E.cfg.nome)}</b><small>${h(E.cfg.sub)}</small></div>`;
  const camposSol = (d, p) => `
 ${campo(p + 'titulo', 'Título', `<input id="${p}titulo" maxlength="160" placeholder="Ex: Compra de equipamento de informática" value="${h(d.titulo)}">`, 1)}
 <div class="dois">${campo(p + 'categoria', 'Categoria', `<select id="${p}categoria">${opc(catOpc(d.categoria), d.categoria, 'Selecione...')}</select>`, 1)}
 ${campo(p + 'valor', 'Valor (R$)', `<input id="${p}valor" inputmode="text" placeholder="0,00" value="${h(d.valor)}"><small>Use sinal de menos para saídas. Ex: -290,00</small>`)}</div>
 ${campo(p + 'descricao', 'Descrição', `<textarea id="${p}descricao" maxlength="4000" placeholder="Descreva detalhadamente o que está sendo solicitado...">${h(d.descricao)}</textarea>`, 1)}
 ${p === 'n-' ? `<div class="cp"><label for="n-anexos">Anexar arquivos e fotos</label><input id="n-anexos" type="file" multiple accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"><small>Você pode selecionar várias fotos ou arquivos. Limite: 5 MB por arquivo e 30 MB no total.</small></div>` : ''}
 ${campo(p + 'justificativa', 'Justificativa', `<textarea id="${p}justificativa" maxlength="2000" placeholder="Por que essa solicitação é necessária?">${h(d.justificativa)}</textarea>`)}
 <div class="cp"><div class="lb">${p === 'n-' ? 'Enviar para aprovação de' : 'Aprovadores'} <em>*</em></div><small>Selecione um ou mais aprovadores. Qualquer um deles poderá revisar a solicitação.</small>
 <div class="aprs">${
   aprovaveis(d)
     .map(
       (u) =>
         `<label class="apr"><input type="checkbox" id="${p}ap-${h(u.id)}" data-apr="${h(u.id)}"${d.aprovadores.includes(u.id) ? ' checked' : ''}><span class="av">${h(ini(u.nome))}</span><span><b>${h(u.nome)}</b><small>${h(u.setor)} · ${u.papel === 'admin' ? 'Administrador' : 'Usuário'}</small></span></label>`,
     )
     .join('') || '<p class="erro">Nenhum outro usuário cadastrado. Um administrador pode incluir em Configurações.</p>'
 }</div></div>`;
  const aprovaveis = (d) =>
    E.usuarios.filter((u) => u.id !== (d.solicitanteId || E.eu)).sort((a, b) => a.nome.localeCompare(b.nome));
  const cartao = (
    r,
  ) => `<a class="cx sol" href="#${h(r.id)}"><div class="cima"><div><div class="linha">${selo(r.status)}${tag(r.categoria)}</div><h3>${h(r.titulo)}</h3><p class="desc">${h(r.descricao)}</p></div><span class="valor">${brl(r.valor)}</span></div>
 <div class="baixo"><span>${ic('pessoa', 13)}<b>${h(r.solicitante)}</b> → ${r.aprovadores.map((a) => h(nomeApr(a))).join(', ')}</span><span>${ic('cal', 13)}${dh(r.criado)}</span></div></a>`;
  const ordenadas = () => [...E.sols].sort((a, b) => b.criado - a.criado);

  const TELAS = {
    dashboard() {
      const l = ordenadas().filter((r) => !E.cat || r.categoria === E.cat),
        n = (s) => l.filter((r) => r.status === s);
      const ind = (c, i, t, v, s) =>
        `<div class="cx ind ${c}"><i>${ic(i, 20)}</i><div><p>${t}</p><strong>${v}</strong><small>${s}</small></div></div>`;
      return `<div class="hero"><div><p>Bem-vindo, ${h(eu().nome.split(' ')[0])}</p><h1>Dashboard de Permissões</h1><p>${E.sols.length} solicitações no sistema</p></div><a class="bt v" href="#nova-solicitacao">${ic('mais')}Nova Solicitação</a></div>
 <div class="cats"><span class="rot">${ic('painel', 14)}Categoria</span>${['', ...E.cfg.categorias].map((c) => `<button class="chip${E.cat === c ? ' on' : ''}" data-a="cat" data-v="${h(c)}" aria-pressed="${E.cat === c}">${h(c || 'Todas')}</button>`).join('')}</div>
 <div class="pag"><div class="grade">${ind('v-pend', 'relogio', 'Pendentes', n('pendente').length, 'aguardando decisão')}${ind('v-ok', 'ok', 'Autorizadas', n('autorizado').length, 'aprovadas')}${ind('v-nao', 'xis', 'Não Autorizadas', n('nao_autorizado').length, 'reprovadas')}${ind('', 'cifrao', 'Valor Autorizado', brl(soma(n('autorizado'))), 'total aprovado')}</div>
 <div class="linha entre" style="margin-bottom:12px"><h2 style="font-size:18px">Solicitações Recentes</h2><a class="bt li" href="#relatorios">Ver relatório completo ${ic('seta', 15)}</a></div>
 <div class="lista">${l.slice(0, 5).map(cartao).join('') || vazio('doc', 'Nenhuma solicitação encontrada', E.cat ? 'Não há registros nesta categoria.' : 'Crie a primeira em Nova Solicitação.')}</div></div>`;
    },
    'nova-solicitacao'() {
      return `<div class="pag estreita"><div class="cab"><a class="bt q" href="#dashboard" aria-label="Voltar">${ic('volta')}</a><div><h1>Nova Solicitação</h1><p>Preencha os dados da solicitação de permissão</p></div></div>
 <form data-f="nova" novalidate><div class="quem"><p class="rot">Solicitante</p><b>${h(eu().nome)}</b><p>${h(eu().setor)}${eu().email ? ' · ' + h(eu().email) : ''}</p></div>${camposSol(E.nova, 'n-')}
 <p class="erro" id="n-erro" role="alert"></p><button class="bt p larg"${E.ocupado ? ' disabled' : ''}>${ic('enviar')}Enviar Solicitação</button></form></div>`;
    },
    pendentes() {
      const l = ordenadas().filter((r) => r.status === 'pendente');
      return `<div class="pag">${cab('relogio', 'Solicitações Pendentes', `${l.length} solicitação(ões) aguardando decisão`, '', 'p')}<div class="lista">${l.map((r) => `<div>${cartao(r)}${podeDecidir(r) ? `<div class="linha" style="margin-top:8px">${decisao(r)}</div>` : ''}</div>`).join('') || vazio('relogio', 'Nenhuma solicitação pendente', 'Todas as solicitações já foram revisadas.')}</div></div>`;
    },
    relatorios() {
      const f = E.rel,
        l = filtrar(),
        ok = l.filter((r) => r.status === 'autorizado'),
        no = l.filter((r) => r.status === 'nao_autorizado');
      const c = (cl, i, t, a) =>
        `<div class="cx ${cl}"><div class="rot">${ic(i, 15)}${t}</div><span class="num">${brl(soma(a))}</span><small>${a.length} solicitações</small></div>`;
      const th = (k, t, d = '') =>
        `<th class="${d}" aria-sort="${E.ord[0] === k ? (E.ord[1] > 0 ? 'ascending' : 'descending') : 'none'}"><button data-a="ordem" data-v="${k}">${t} ${E.ord[0] === k ? (E.ord[1] > 0 ? '↑' : '↓') : '↕'}</button></th>`;
      const quem = [...new Map(E.sols.map((r) => [r.solicitanteId, r.solicitante])).entries()];
      return `<div class="pag">${cab('doc', 'Relatórios', `${l.length} de ${E.sols.length} solicitações`, `<div class="linha"><button class="bt ve" data-a="csv">${ic('doc')}Exportar Excel/CSV</button><button class="bt ci" data-a="sql">${ic('banco')}Exportar SQL</button></div>`)}
 <div class="grade">${c('', 'doc', 'Total Filtrado', l)}${c('v-ok', 'ok', 'Autorizados', ok)}${c('v-nao', 'xis', 'Não Autorizados', no)}</div>
 <div class="cx" style="margin-bottom:20px"><div class="linha entre" style="margin-bottom:10px"><b class="linha">${ic('filtro', 16)}Filtros</b>${Object.values(f).some(Boolean) ? '<button class="bt li" data-a="limpar">Limpar filtros</button>' : ''}</div>
 <div class="filtros">${campo('r-status', 'Status', `<select id="r-status">${opc(Object.entries(STATUS), f.status, 'Todos')}</select>`)}${campo('r-sol', 'Solicitante', `<select id="r-sol">${opc(quem, f.sol, 'Todos')}</select>`)}${campo('r-cat', 'Categoria', `<select id="r-cat">${opc(catOpc(f.cat), f.cat, 'Todas')}</select>`)}${dt('r-de', 'Data Inicial', f.de)}${dt('r-ate', 'Data Final', f.ate)}</div></div>
 ${l.length ? `<div class="tab"><table class="pilha"><thead><tr><th>Status</th>${th('solicitante', 'Solicitante')}<th>Título</th><th>Categoria</th>${th('valor', 'Valor', 'd')}${th('criado', 'Data')}<th>Aprovador</th><th>Justificativa do aprovador</th><th>Ações</th></tr></thead><tbody>${l.map((r) => `<tr><td data-l="Status">${selo(r.status)}</td><td data-l="Solicitante"><div><b>${h(r.solicitante)}</b><small>${h(r.setor)}</small></div></td><td data-l="Título"><a class="tit" href="#${h(r.id)}">${h(r.titulo)}</a></td><td data-l="Categoria">${tag(r.categoria)}</td><td class="d" data-l="Valor"><span class="valor">${brl(r.valor)}</span></td><td data-l="Data"><span class="mono">${dh(r.criado)}</span></td><td data-l="Aprovador"><span title="${h(r.aprovadores.map(nomeApr).join(', '))}">${h(nomeApr(r.aprovadores[0]))}${r.aprovadores.length > 1 ? ' +' + (r.aprovadores.length - 1) : ''}</span></td><td data-l="Justificativa"><span>${h(r.parecer || '—')}</span></td><td data-l="Ações"><div class="linha" style="flex-wrap:nowrap">${acoes(r) || '—'}</div></td></tr>`).join('')}</tbody><tfoot><tr><td colspan="4">Total (${l.length} registros)</td><td class="d">${brl(soma(l))}</td><td colspan="4"></td></tr></tfoot></table></div>` : vazio('filtro', 'Nenhum registro encontrado', 'Ajuste os filtros para ver outras solicitações.')}</div>`;
    },
    analises() {
      const { de, ate } = E.ana,
        l = E.sols.filter((r) => (!de || r.criado >= dia(de)) && (!ate || r.criado <= dia(ate, 1)));
      const cats = Object.entries(l.reduce((o, r) => ((o[r.categoria] ??= []).push(r), o), {}))
        .map(([c, a]) => ({ c, n: a.length, v: soma(a) }))
        .sort((a, b) => b.n - a.n || a.c.localeCompare(b.c));
      const c = (cl, t, v, s) =>
        `<div class="cx ${cl}"><div class="rot">${t}</div><span class="num" style="font-size:20px">${v}</span><small>${s}</small></div>`;
      const g = (i, t, x) => `<div class="cx"><h2>${ic(i)}${t}</h2>${x}</div>`;
      return `<div class="pag">${cab('barras', 'Análises', 'Atualizadas automaticamente a cada nova solicitação')}
 <div class="cx" style="margin-bottom:20px"><div class="filtros" style="max-width:420px">${dt('a-de', 'De', de)}${dt('a-ate', 'Até', ate)}</div><small>${de || ate ? `Mostrando ${de ? 'de ' + de.split('-').reverse().join('/') : 'do início'} ${ate ? 'até ' + ate.split('-').reverse().join('/') : 'até hoje'}` : 'Mostrando todos os períodos'}</small></div>
 <div class="grade">${c('', 'Total de Solicitações', l.length, 'registradas')}${c('', 'Volume Total', brl(soma(l)), 'em solicitações')}${c('v-ok', 'Volume Autorizado', brl(soma(l.filter((r) => r.status === 'autorizado'))), 'aprovados')}${c('v-pend', 'Categoria Líder', h(cats[0]?.c || '—'), 'mais solicitada')}</div>
 ${l.length ? `<div class="graf">${g('relogio', 'Distribuição por Status', rosca(l))}${g('barras', 'Evolução Mensal', meses(l))}${g('barras', 'Quantidade por Categoria', barras(cats, 'n'))}${g('cifrao', 'Valor Total por Categoria', barras(cats, 'v'))}</div>` : vazio('barras', 'Sem dados neste período', 'Escolha outras datas para ver os gráficos.')}</div>`;
    },
    historico() {
      if (!admin()) return negado();
      const f = E.his,
        l = filtrarLog();
      return `<div class="pag">${cab('relogio', 'Histórico de Alterações', `Visível apenas para administradores · ${l.length} de ${E.logs.length} registros`)}
 <div class="linha" style="margin-bottom:20px">${Object.entries(ACAO)
   .map(
     ([k, t]) =>
       `<button class="chip${f.acao === k ? ' on' : ''}" data-a="acao" data-v="${k}" aria-pressed="${f.acao === k}">${ic(icS[k], 13)}${t}<b>${E.logs.filter((x) => x.acao === k).length}</b></button>`,
   )
   .join('')}</div>
 <div class="cx" style="margin-bottom:20px"><div class="filtros">${campo('h-q', 'Buscar', `<input type="search" id="h-q" placeholder="Solicitação ou responsável..." value="${h(f.q)}">`)}${dt('h-de', 'De', f.de)}${dt('h-ate', 'Até', f.ate)}</div></div>
 ${
   l.length
     ? `<div class="tab"><table class="pilha"><thead><tr><th>Data / Hora</th><th>Ação</th><th>Solicitação</th><th>Responsável</th><th>Detalhes</th></tr></thead><tbody>${l
         .slice(0, 300)
         .map(
           (x) =>
             `<tr><td data-l="Data / Hora"><span class="mono">${dh(x.quando)}</span></td><td data-l="Ação">${selo(x.acao, ACAO)}</td><td data-l="Solicitação"><div><span class="tit">${h(x.titulo)}</span><small>#${h(x.solId)}</small></div></td><td data-l="Responsável"><b>${h(x.quem)}</b></td><td data-l="Detalhes"><span>${h(x.detalhe)}</span></td></tr>`,
         )
         .join(
           '',
         )}</tbody></table></div>${l.length > 300 ? '<p style="margin-top:10px">Mostrando os 300 mais recentes. Use os filtros para ver os demais.</p>' : ''}`
     : vazio('relogio', 'Nenhum registro encontrado', 'As alterações aparecem aqui assim que acontecem.')
 }</div>`;
    },
    configuracoes() {
      if (!admin()) return negado();
      return `<div class="pag" style="max-width:860px">${cab('ajustes', 'Configurações', 'Ajuste o sistema sem mexer no código')}
 <div class="lista" style="gap:20px"><div class="cx det"><h2>Identificação</h2><form data-f="cfg"><div class="dois">${campo('c-nome', 'Nome do sistema', `<input id="c-nome" maxlength="40" required value="${h(E.cfg.nome)}">`)}${campo('c-sub', 'Subtítulo', `<input id="c-sub" maxlength="60" value="${h(E.cfg.sub)}">`)}</div><div><button class="bt p">Salvar identificação</button></div></form></div>
 <div class="cx det"><h2>Categorias</h2><div class="linha">${E.cfg.categorias.map((c) => `<span class="chip">${h(c)}<button class="icone" style="width:28px;height:28px" data-a="cat-del" data-v="${h(c)}" aria-label="Remover ${h(c)}">${ic('fechar', 13)}</button></span>`).join('')}</div>
 <form data-f="cat" class="dois" style="align-items:end">${campo('c-cat', 'Nova categoria', '<input id="c-cat" maxlength="40" required placeholder="Ex: Frete">')}<div><button class="bt p">${ic('mais')}Adicionar</button></div></form><small>Remover uma categoria não altera as solicitações já registradas nela.</small></div>
 <div class="cx det"><h2>Usuários</h2><div>${[...E.usuarios]
   .sort((a, b) => a.nome.localeCompare(b.nome))
   .map(
     (u) =>
       `<div class="linha entre" style="padding:8px 0;border-bottom:1px solid var(--linha)"><div class="linha"><span class="av">${h(ini(u.nome))}</span><div><b>${h(u.nome)}</b><br><small>${h(u.setor)} · ${u.papel === 'admin' ? 'Administrador' : 'Usuário'}</small></div></div><div class="linha"><button class="bt q" data-a="usu" data-v="${h(u.id)}" aria-label="Editar ${h(u.nome)}">${ic('lapis', 15)}</button><button class="bt q d" data-a="usu-del" data-v="${h(u.id)}" aria-label="Remover ${h(u.nome)}">${ic('lixo', 15)}</button></div></div>`,
   )
   .join(
     '',
   )}</div><div><button class="bt p" data-a="usu" data-v="">${ic('mais')}Adicionar usuário</button></div></div></div></div>`;
    },
  };
  const negado = () =>
    `<div class="pag">${vazio('escudo', 'Área restrita', 'Somente administradores podem abrir esta tela.')}</div>`;
  const decisao = (r) =>
    `<button class="bt v" data-a="decidir" data-v="${h(r.id)}" data-s="autorizado">${ic('ok')}Autorizar</button><button class="bt r" data-a="decidir" data-v="${h(r.id)}" data-s="nao_autorizado">${ic('xis')}Não Autorizar</button>`;
  const acoes = (r) =>
    podeEditar(r)
      ? `<button class="bt q" data-a="editar" data-v="${h(r.id)}" aria-label="Editar ${h(r.titulo)}">${ic('lapis', 15)}</button><button class="bt q d" data-a="excluir" data-v="${h(r.id)}" aria-label="Excluir ${h(r.titulo)}">${ic('lixo', 15)}</button>`
      : '';
  function detalhe(id) {
    const r = E.sols.find((x) => x.id === id);
    if (!r)
      return `<div class="pag">${vazio('doc', 'Solicitação não encontrada', 'Ela pode ter sido excluída.')}</div>`;
    return `<div class="pag estreita"><div class="cab"><a class="bt q" href="#dashboard" aria-label="Voltar">${ic('volta')}</a><div><h1 style="font-size:20px">${h(r.titulo)}</h1><p>#${h(r.id)}</p></div><div class="linha">${acoes(r)}</div></div>
 <div class="cx" style="margin-bottom:20px"><div class="linha entre">${selo(r.status)}${tag(r.categoria)}</div><div class="valor" style="font-size:30px;margin-top:10px">${brl(r.valor)}</div></div>
 <div class="cx det"><h2>Detalhes da Solicitação</h2><div class="dois"><div><p class="sub">Solicitante</p><div class="pes">${ic('pessoa', 16)}${h(r.solicitante)}</div><small>${h(r.setor)}</small></div><div><p class="sub">Aprovador(es)</p>${r.aprovadores.map((a) => `<div class="pes">${ic('pessoa', 16)}${h(nomeApr(a))}</div>`).join('')}</div></div>
 <div><p class="sub">Descrição</p><div class="nota">${h(r.descricao)}</div></div>${r.justificativa ? `<div><p class="sub">Justificativa</p><div class="nota am">${h(r.justificativa)}</div></div>` : ''}
 ${r.anexos?.length ? `<div><p class="sub">Arquivos anexados</p><div class="anexos">${r.anexos.map((a) => a.tipo?.startsWith('image/') ? `<a class="anexo-foto" href="${h(a.dados)}" download="${h(a.nome)}" title="${h(a.nome)}"><img src="${h(a.dados)}" alt="${h(a.nome)}"><span>${h(a.nome)}</span></a>` : `<a class="anexo-arquivo" href="${h(a.dados)}" download="${h(a.nome)}">${ic('doc', 18)}<span>${h(a.nome)}</span></a>`).join('')}</div></div>` : ''}
 <div class="dois"><div><p class="sub">${ic('cal', 13)}Criado em</p>${dh(r.criado)}</div><div><p class="sub">${ic('cal', 13)}Revisado em</p>${dh(r.revisado)}${r.revisor ? `<br><small>por ${h(r.revisor)}</small>` : ''}</div></div>
 ${r.parecer ? `<div><p class="sub">Justificativa do Aprovador</p><div class="nota ${r.status === 'autorizado' ? 'ok' : 'no'}">${h(r.parecer)}</div></div>` : ''}${podeDecidir(r) ? `<div class="linha">${decisao(r)}</div>` : ''}</div></div>`;
  }

  function filtrar() {
    const f = E.rel,
      [k, s] = E.ord;
    return E.sols
      .filter(
        (r) =>
          (!f.status || r.status === f.status) &&
          (!f.sol || r.solicitanteId === f.sol) &&
          (!f.cat || r.categoria === f.cat) &&
          (!f.de || r.criado >= dia(f.de)) &&
          (!f.ate || r.criado <= dia(f.ate, 1)),
      )
      .sort(
        (a, b) =>
          s * (k === 'solicitante' ? a.solicitante.localeCompare(b.solicitante) : a[k] - b[k]) || b.criado - a.criado,
      );
  }
  function filtrarLog() {
    const f = E.his,
      q = f.q.trim().toLowerCase();
    return E.logs
      .filter(
        (x) =>
          (!f.acao || x.acao === f.acao) &&
          (!q || (x.titulo + ' ' + x.quem + ' ' + x.solId).toLowerCase().includes(q)) &&
          (!f.de || x.quando >= dia(f.de)) &&
          (!f.ate || x.quando <= dia(f.ate, 1)),
      )
      .sort((a, b) => b.quando - a.quando);
  }

  /* Gráficos */
  const CST = { autorizado: '#10b981', pendente: '#f59e0b', nao_autorizado: '#ef4444' };
  function rosca(l) {
    const C = 2 * Math.PI * 70;
    let ac = 0;
    const p = Object.keys(CST)
      .map((s) => ({ s, n: l.filter((r) => r.status === s).length }))
      .filter((x) => x.n);
    return `<svg class="g" style="max-width:230px;margin:auto" viewBox="0 0 200 200" role="img" aria-label="${p.map((x) => STATUS[x.s] + ': ' + x.n).join(', ')}">${p
      .map((x) => {
        const t = (x.n / l.length) * C,
          a = `<circle cx="100" cy="100" r="70" fill="none" stroke="${CST[x.s]}" stroke-width="30" stroke-dasharray="${Math.max(t - (p.length > 1 ? 3 : 0), 1)} ${C}" stroke-dashoffset="${-ac}" transform="rotate(-90 100 100)"/>`;
        ac += t;
        return a;
      })
      .join(
        '',
      )}<text x="100" y="110" text-anchor="middle" font-size="30" font-weight="700" fill="#0d1526">${l.length}</text></svg><div class="leg">${p.map((x) => `<span style="--c:${CST[x.s]}">${STATUS[x.s]}: ${x.n}</span>`).join('')}</div>`;
  }
  function meses(l) {
    const k = (t) => {
        const d = new Date(t);
        return d.getFullYear() * 12 + d.getMonth();
      },
      ks = l.map((r) => k(r.criado)),
      a = ks.reduce((x, y) => Math.min(x, y)),
      b = ks.reduce((x, y) => Math.max(x, y)),
      m = [];
    for (let i = Math.max(a, b - 11); i <= b; i++) {
      const r = l.filter((x) => k(x.criado) === i);
      m.push({
        t:
          new Date(Math.floor(i / 12), i % 12, 1).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '') +
          '/' +
          String(Math.floor(i / 12)).slice(2),
        v: [
          r.length,
          r.filter((x) => x.status === 'autorizado').length,
          r.filter((x) => x.status === 'nao_autorizado').length,
        ],
      });
    }
    const teto = Math.ceil(Math.max(...m.map((x) => x.v[0])) / 4) * 4,
      W = 460,
      H = 230,
      x = (i) => (m.length < 2 ? W / 2 + 10 : 40 + (i * (W - 70)) / (m.length - 1)),
      y = (v) => H - 30 - (v / teto) * (H - 50),
      S = [
        ['Total', '#3b82f6', ''],
        ['Autorizadas', '#10b981', '6 4'],
        ['Não Autorizadas', '#ef4444', ''],
      ];
    return `<svg class="g" viewBox="0 0 ${W} ${H}" role="img" aria-label="Solicitações por mês: ${m.map((q) => q.t + ' ' + q.v[0]).join(', ')}">${[0, 1, 2, 3, 4].map((i) => `<line x1="34" x2="${W - 14}" y1="${y((teto * i) / 4)}" y2="${y((teto * i) / 4)}" stroke="#e3e6ec"/><text x="26" y="${y((teto * i) / 4) + 4}" text-anchor="end" font-size="12" fill="#5d6b85">${(teto * i) / 4}</text>`).join('')}${m.map((q, i) => (m.length > 7 && i % 2 ? '' : `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#5d6b85">${q.t}</text>`)).join('')}${S.map(([n, c, d], j) => `<polyline points="${m.map((q, i) => x(i) + ',' + y(q.v[j])).join(' ')}" fill="none" stroke="${c}" stroke-width="2.500" stroke-dasharray="${d}"/>${m.map((q, i) => `<circle cx="${x(i)}" cy="${y(q.v[j])}" r="4" fill="${c}"><title>${q.t}, ${n}: ${q.v[j]}</title></circle>`).join('')}`).join('')}</svg><div class="leg">${S.map((s) => `<span style="--c:${s[1]}">${s[0]}</span>`).join('')}</div>`;
  }
  function barras(c, k) {
    const mx = Math.max(0, ...c.map((x) => x[k])),
      mn = Math.min(0, ...c.map((x) => x[k])),
      t = mx - mn || 1,
      z = (-mn / t) * 100;
    return c
      .map((x) => {
        const w = (Math.abs(x[k]) / t) * 100,
          cor =
            k === 'n'
              ? CORES[Math.max(0, E.cfg.categorias.indexOf(x.c)) % CORES.length]
              : x[k] < 0
                ? '#ef4444'
                : '#10b981';
        return `<div class="bar"><span>${h(x.c)}</span><div class="tr">${mn < 0 ? `<u style="left:${z}%"></u>` : ''}<i style="left:${x[k] < 0 ? z - w : z}%;width:${w}%;background:${cor}"></i></div><b>${k === 'n' ? x.n : brl(x.v)}</b></div>`;
      })
      .join('');
  }

  /* Entrada */
  function entrada() {
    const novo = E.criandoPerfil || !E.usuarios.length;
    const semSenha = E.usuarios.filter((u) => !u.senhaHash);
    return `<div class="ent"><div class="esq"><div class="marca">${marca()}</div><div><h2>Controle total das suas permissões</h2><p class="tx">Gerencie solicitações, autorizações e relatórios de forma simples e segura.</p><ul>${['Solicitações com valor e descrição', 'Autorização manual com um clique', 'Relatórios em Excel e SQL'].map((t) => `<li>${ic('seta')}${t}</li>`).join('')}</ul></div><small>© ${new Date().getFullYear()} ${h(E.cfg.nome)} — ${h(E.cfg.sub)}</small></div>
 <div class="dir">${
   novo
     ? `<h1>${E.usuarios.length ? 'Criar perfil' : 'Primeiro acesso'}</h1><p>${E.usuarios.length ? 'Novos perfis entram como Usuário' : 'O primeiro perfil será o administrador'}</p><form data-f="perfil">${campo('p-nome', 'Nome', '<input id="p-nome" required maxlength="60" autocomplete="name">')}${campo('p-setor', 'Setor', '<input id="p-setor" required maxlength="60" placeholder="Ex: Comercial">')}${campo('p-email', 'E-mail', '<input id="p-email" type="email" required maxlength="100" autocomplete="username" placeholder="seu@email.com">')}${campo('p-senha', 'Senha', '<input id="p-senha" type="password" required minlength="6" maxlength="100" autocomplete="new-password">')}${campo('p-senha2', 'Confirmar senha', '<input id="p-senha2" type="password" required minlength="6" maxlength="100" autocomplete="new-password">')}<p class="erro" id="p-erro" role="alert"></p><button class="bt p">${ic('seta')}Criar e entrar</button></form>${E.usuarios.length ? '<button class="bt li" style="color:#93c5fd;margin-top:12px" data-a="perfil-lista">Voltar ao login</button>' : ''}`
     : semSenha.length
       ? `<h1>Definir acessos</h1><p>Configure uma senha para concluir a migração dos perfis existentes.</p><form data-f="configurar-senhas">${campo('l-perfil', 'Perfil', `<select id="l-perfil">${semSenha.map((u) => `<option value="${h(u.id)}">${h(u.nome)} — ${h(u.setor)}</option>`).join('')}</select>`)}${campo('l-senha', 'Nova senha', '<input id="l-senha" type="password" required minlength="6" maxlength="100" autocomplete="new-password">')}${campo('l-senha2', 'Confirmar senha', '<input id="l-senha2" type="password" required minlength="6" maxlength="100" autocomplete="new-password">')}<p class="erro" id="l-erro" role="alert"></p><button class="bt p">${ic('seta')}Definir senha e entrar</button></form><p class="obs">A senha será usada somente neste navegador.</p>`
       : `<h1>Bem-vindo de volta</h1><p>Informe seus dados para acessar</p><form data-f="login">${campo('l-identificador', 'E-mail ou nome', '<input id="l-identificador" required maxlength="100" autocomplete="username" placeholder="seu@email.com ou nome">')}${campo('l-senha', 'Senha', '<input id="l-senha" type="password" required maxlength="100" autocomplete="current-password">')}<p class="erro" id="l-erro" role="alert"></p><button class="bt p larg">${ic('seta')}Entrar</button></form><p style="text-align:center;color:#93c5fd;margin:14px 0 0">Não tem perfil? <button class="bt li" style="color:#93c5fd;text-decoration:underline" data-a="perfil-novo">Criar perfil</button></p><p class="obs">O acesso é local e protegido pelas senhas cadastradas neste navegador.</p>`
 }
 </div></div>`;
  }

  function pintar() {
    const at = document.activeElement,
      fid = $('app').contains(at) ? at.id : '',
      pos =
        fid && 'selectionStart' in at
          ? (() => {
              try {
                return [at.selectionStart, at.selectionEnd];
              } catch {}
            })()
          : null;
    document.title = E.cfg.nome + ' — ' + E.cfg.sub;
    if (!E.pronto) {
      $('app').innerHTML =
        `<p class="carregando">${E.lento ? 'Ainda não foi possível acessar os dados. Continuamos tentando...' : 'Carregando...'}</p>`;
      return;
    }
    if (!eu()) {
      if (at?.closest?.('form') && $('p-nome')) return;
      $('app').innerHTML = entrada();
      return;
    }
    const r = rota(),
      n = E.sols.filter((x) => x.status === 'pendente').length;
    $('app').innerHTML =
      `<div class="casca${E.fechado ? ' fechado' : ''}" id="casca"><div class="topo"><button class="icone" data-a="abrir" aria-label="Abrir menu">${ic('lista', 22)}</button><b>${h(E.cfg.nome)}</b></div>
 <aside class="menu"><div class="marca">${marca()}<button class="icone recolher" data-a="recolher" aria-label="${E.fechado ? 'Expandir' : 'Recolher'} menu"><span style="display:grid;${E.fechado ? 'transform:rotate(180deg)' : ''}">${ic('lado')}</span></button></div>
 <nav>${MENU.filter((m) => !m[3] || admin())
   .map(
     ([k, t, i]) =>
       `<a href="#${k}" class="${r === k ? 'on' : ''}"${r === k ? ' aria-current="page"' : ''} title="${t}">${ic(i)}<span>${t}</span>${k === 'pendentes' && n ? `<em>${n}</em>` : ''}</a>`,
   )
   .join('')}</nav>
 <div class="pe"><div class="pessoa"><div class="av">${h(ini(eu().nome))}</div><div><b>${h(eu().nome)}</b><small>${admin() ? 'Administrador' : 'Usuário'}</small></div></div><button class="sair" data-a="sair" aria-label="Sair">${ic('sair')}<span>Sair</span></button></div></aside>
 <main>${E.semBanco ? '<p class="faixa">Modo de demonstração: nesta visualização nada fica salvo. Abra a página no Claude, com sua conta, para gravar.</p>' : ''}${TELAS[r] ? TELAS[r]() : r.startsWith('req-') ? detalhe(r) : TELAS.dashboard()}</main></div>`;
    if (fid && $(fid)) {
      $(fid).focus({ preventScroll: true });
      if (pos)
        try {
          $(fid).setSelectionRange(...pos);
        } catch {}
    }
  }

  /* ===== 5) JANELAS ===== */
  let J = null,
    antes = null;
  function abrir(titulo, corpo, botao, cl, fn, peq) {
    antes = document.activeElement;
    J = fn;
    $('modal').innerHTML =
      `<div class="fundo"><form class="jan${peq ? ' peq' : ''}" style="gap:0" data-f="janela" novalidate role="dialog" aria-modal="true" aria-label="${h(titulo)}"><header><h2>${h(titulo)}</h2><button type="button" class="icone" data-a="fechar" aria-label="Fechar">${ic('fechar')}</button></header><div class="corpo">${corpo}<p class="erro" id="j-erro" role="alert"></p></div><footer><button type="button" class="bt" data-a="fechar">Cancelar</button><button class="bt ${cl}">${botao}</button></footer></form></div>`;
    $('modal').querySelector('.corpo :is(input,textarea,select)')?.focus();
  }
  function fechar() {
    J = null;
    $('modal').innerHTML = '';
    antes?.isConnected && antes.focus();
  }
  const editarD = (r) => ({
    ...r,
    valor: (+r.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2, useGrouping: false }),
    aprovadores: r.aprovadores.map((a) => a.id),
  });

  /* ===== 6) AÇÕES ===== */
  function lerValor(s) {
    s = String(s || '').replace(/R\$|\s/g, '');
    if (!s) return 0;
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    return /^-?\d+(\.\d+)?$/.test(s) ? Math.round(+s * 100) / 100 : NaN;
  }
   function lerArquivo(file) {
     return new Promise((resolve, reject) => {
       const leitor = new FileReader();
       leitor.onload = () =>
         resolve({ nome: file.name, tipo: file.type, tamanho: file.size, dados: leitor.result });
       leitor.onerror = () => reject(new Error('Não foi possível ler o arquivo.'));
       leitor.readAsDataURL(file);
     });
   }
   async function lerSol(p, raiz) {
    const g = (k) => $(p + k).value.trim(),
      valor = lerValor(g('valor')),
      ids = [...raiz.querySelectorAll('[data-apr]:checked')].map((x) => x.dataset.apr);
     let anexos = [];
     const entrada = $(p + 'anexos');
     if (entrada?.files?.length) {
       const arquivos = [...entrada.files];
       if (arquivos.some((file) => file.size > 5 * 1024 * 1024))
         return { d: null, erro: ['', 'Cada arquivo deve ter no máximo 5 MB.'] };
       anexos = await Promise.all(arquivos.map(lerArquivo));
       if (anexos.reduce((total, file) => total + file.tamanho, 0) > 30 * 1024 * 1024)
         return { d: null, erro: ['', 'O conjunto de anexos deve ter no máximo 30 MB.'] };
     }
    const d = {
      titulo: g('titulo'),
      categoria: g('categoria'),
      valor,
      descricao: g('descricao'),
      justificativa: g('justificativa'),
      aprovadores: ids.map((i) => ({ id: i, nome: usu(i)?.nome || '' })),
    };
    if (entrada) d.anexos = anexos;
    const erro = !d.titulo
      ? ['titulo', 'Informe o título.']
      : !d.categoria
        ? ['categoria', 'Selecione a categoria.']
        : Number.isNaN(valor)
          ? ['valor', 'Valor inválido. Use, por exemplo, 1.250,00.']
          : !d.descricao
            ? ['descricao', 'Descreva a solicitação.']
            : !ids.length
              ? ['', 'Selecione pelo menos um aprovador.']
              : null;
    return { d, erro };
  }
  const FORM = {
    async nova(f) {
      const { d, erro } = await lerSol('n-', f);
      if (erro) {
        $('n-erro').textContent = erro[1];
        erro[0] && $('n-' + erro[0]).focus();
        return;
      }
      executar(async () => {
        const id = 'req-' + Date.now(),
          r = {
            ...d,
            id,
            status: 'pendente',
            solicitanteId: E.eu,
            solicitante: eu().nome,
            setor: eu().setor,
            criado: Date.now(),
            revisado: null,
            parecer: '',
          };
        await salvar('solicitacoes', id, r);
        E.nova = { aprovadores: [] };
        avisar('Solicitação enviada para aprovação.');
        await registrar('criado', r, `Categoria: ${r.categoria} · Valor: ${brl(r.valor)}`);
        location.hash = 'pendentes';
      });
    },
    async perfil() {
      const nome = $('p-nome').value.trim(),
        setor = $('p-setor').value.trim(),
        email = $('p-email').value.trim().toLowerCase(),
        senha = $('p-senha').value,
        confirmar = $('p-senha2').value;
      if (!nome || !setor || !email) {
        $('p-erro').textContent = 'Preencha nome, setor e e-mail.';
        return;
      }
      if (senha.length < 6) {
        $('p-erro').textContent = 'A senha deve ter pelo menos 6 caracteres.';
        return;
      }
      if (senha !== confirmar) {
        $('p-erro').textContent = 'As senhas não conferem.';
        return;
      }
      if (E.usuarios.some((u) => u.email?.toLowerCase() === email)) {
        $('p-erro').textContent = 'Já existe um perfil com este e-mail.';
        return;
      }
      executar(async () => {
        const id = novoId('usr'),
          u = { id, nome, setor, email, senhaHash: await hashSenha(senha), papel: E.usuarios.length ? 'usuario' : 'admin' };
        await salvar('usuarios', id, u);
        if (!usu(id)) E.usuarios = [...E.usuarios, u];
        document.activeElement?.blur();
        E.eu = id;
        E.criandoPerfil = false;
      });
    },
    async login() {
      const identificador = $('l-identificador').value.trim().toLowerCase(),
        senha = $('l-senha').value,
        hash = await hashSenha(senha);
      const u = E.usuarios.find((x) =>
        x.nome?.toLowerCase() === identificador || x.email?.toLowerCase() === identificador,
      );
      if (!u || !u.senhaHash) {
        $('l-erro').textContent = 'Perfil não encontrado ou senha ainda não configurada.';
        return;
      }
      if (u.senhaHash !== hash) {
        $('l-erro').textContent = 'E-mail, nome ou senha incorretos.';
        return;
      }
      E.eu = u.id;
      E.nova = { aprovadores: [] };
      pintar();
      scrollTo(0, 0);
    },
    async 'configurar-senhas'() {
      const id = $('l-perfil').value,
        senha = $('l-senha').value,
        confirmar = $('l-senha2').value;
      if (senha.length < 6) {
        $('l-erro').textContent = 'A senha deve ter pelo menos 6 caracteres.';
        return;
      }
      if (senha !== confirmar) {
        $('l-erro').textContent = 'As senhas não conferem.';
        return;
      }
      const u = usu(id);
      if (!u) return;
      executar(async () => {
        const atualizado = { ...u, senhaHash: await hashSenha(senha) };
        await salvar('usuarios', id, atualizado);
        E.eu = id;
        pintar();
      });
    },
    cfg() {
      executar(async () => {
        await salvar('config', 'geral', {
          ...E.cfg,
          nome: $('c-nome').value.trim() || PADRAO.nome,
          sub: $('c-sub').value.trim(),
        });
        avisar('Identificação salva.');
      });
    },
    cat() {
      const c = $('c-cat').value.trim();
      if (!c) return;
      if (E.cfg.categorias.some((x) => x.toLowerCase() === c.toLowerCase()))
        return avisar('Essa categoria já existe.', 1);
      $('c-cat').value = '';
      executar(async () => {
        await salvar('config', 'geral', { ...E.cfg, categorias: [...E.cfg.categorias, c] });
        avisar('Categoria adicionada.');
      });
    },
    janela(f) {
      J?.(f);
    },
  };
  const erroJ = (t) => {
    $('j-erro').textContent = t;
  };
  const CLIQUE = {
    cat(v) {
      E.cat = v;
      pintar();
    },
    acao(v) {
      E.his.acao = E.his.acao === v ? '' : v;
      pintar();
    },
    ordem(v) {
      E.ord = [v, E.ord[0] === v ? -E.ord[1] : v === 'solicitante' ? 1 : -1];
      pintar();
    },
    limpar() {
      E.rel = { status: '', sol: '', cat: '', de: '', ate: '' };
      pintar();
    },
    entrar(v) {
      return;
    },
    sair() {
      E.eu = null;
      gravar('perfil', null);
      E.nova = { aprovadores: [] };
      pintar();
      scrollTo(0, 0);
    },
    'perfil-novo'() {
      E.criandoPerfil = true;
      pintar();
      $('p-nome').focus();
    },
    'perfil-lista'() {
      E.criandoPerfil = false;
      pintar();
    },
    recolher() {
      E.fechado = !E.fechado;
      gravar('menu', E.fechado ? '1' : '0');
      pintar();
    },
    abrir() {
      $('casca').classList.add('aberto');
    },
    fechar,
    decidir(v, b) {
      const s = b.dataset.s,
        r = E.sols.find((x) => x.id === v),
        ok = s === 'autorizado';
      abrir(
        ok ? 'Autorizar solicitação' : 'Não autorizar solicitação',
        `<div><b>${h(r.titulo)}</b><br><span class="valor">${brl(r.valor)}</span></div>${campo('j-parecer', 'Justificativa do aprovador', `<textarea id="j-parecer" maxlength="1000" placeholder="${ok ? 'Opcional' : 'Explique o motivo da recusa'}"></textarea>`, !ok)}`,
        ok ? 'Autorizar' : 'Não Autorizar',
        ok ? 'v' : 'r',
        () => {
          const t = $('j-parecer').value.trim();
          if (!ok && !t) return erroJ('Informe o motivo da recusa.');
          executar(async () => {
            const a = await atual(v);
            if (!a || a.status !== 'pendente') {
              fechar();
              return avisar('Esta solicitação já foi revisada ou excluída.', 1);
            }
            const n = {
              ...a,
              status: s,
              parecer: t || 'Solicitação aprovada.',
              revisado: Date.now(),
              revisor: eu().nome,
            };
            await salvar('solicitacoes', v, n);
            fechar();
            avisar(ok ? 'Solicitação autorizada.' : 'Solicitação não autorizada.');
            await registrar(s, n, 'Justificativa: ' + n.parecer);
          });
        },
        1,
      );
    },
    editar(v) {
      const r = E.sols.find((x) => x.id === v);
      abrir('Editar Solicitação', camposSol(editarD(r), 'e-'), 'Salvar Alterações', 'p', async (f) => {
        const { d, erro } = await lerSol('e-', f);
        if (erro) return erroJ(erro[1]);
        const nomes = {
            titulo: 'Título',
            categoria: 'Categoria',
            valor: 'Valor',
            descricao: 'Descrição',
            justificativa: 'Justificativa',
          },
          m = Object.keys(nomes)
            .filter((k) => (d[k] ?? '') !== (r[k] ?? ''))
            .map((k) => nomes[k]);
        const ids = (a) =>
          a
            .map((x) => x.id)
            .sort()
            .join();
        /* aprovadores já removidos do cadastro continuam na solicitação */
        d.aprovadores = [...d.aprovadores, ...r.aprovadores.filter((a) => !usu(a.id))];
        if (ids(d.aprovadores) !== ids(r.aprovadores)) m.push('Aprovadores');
        if (!m.length) return fechar();
        executar(async () => {
          const a = await atual(v);
          if (!a) {
            fechar();
            return avisar('Esta solicitação foi excluída.', 1);
          }
          if (!podeEditar(a)) {
            fechar();
            return avisar('Esta solicitação já foi revisada e não pode mais ser editada.', 1);
          }
          const n = { ...a, ...d };
          await salvar('solicitacoes', v, n);
          fechar();
          avisar('Alterações salvas.');
          await registrar('editado', n, 'Campos alterados: ' + m.join(', '));
        });
      });
    },
    excluir(v) {
      const r = E.sols.find((x) => x.id === v);
      abrir(
        'Excluir solicitação',
        `<p>Excluir <b>${h(r.titulo)}</b> (${brl(r.valor)})? Não é possível desfazer. O registro da exclusão fica no Histórico.</p>`,
        'Excluir',
        'r',
        () =>
          executar(async () => {
            await apagar('solicitacoes', v);
            fechar();
            if (rota() === v) location.hash = 'dashboard';
            avisar('Solicitação excluída.');
            await registrar('excluido', r, `Categoria: ${r.categoria} · Valor: ${brl(r.valor)}`);
          }),
        1,
      );
    },
    'cat-del'(v) {
      if (E.cfg.categorias.length < 2) return avisar('Mantenha pelo menos uma categoria.', 1);
      executar(async () => {
        await salvar('config', 'geral', { ...E.cfg, categorias: E.cfg.categorias.filter((c) => c !== v) });
        if (E.cat === v) E.cat = '';
        avisar('Categoria removida.');
      });
    },
    usu(v) {
      const u = usu(v) || { papel: 'usuario' };
      abrir(
        v ? 'Editar usuário' : 'Adicionar usuário',
        campo('u-nome', 'Nome', `<input id="u-nome" maxlength="60" value="${h(u.nome)}">`, 1) +
          campo('u-setor', 'Setor', `<input id="u-setor" maxlength="60" value="${h(u.setor)}">`, 1) +
          campo('u-email', 'E-mail', `<input id="u-email" type="email" maxlength="100" value="${h(u.email)}">`) +
          campo(
            'u-papel',
            'Perfil',
            `<select id="u-papel"><option value="usuario">Usuário</option><option value="admin"${u.papel === 'admin' ? ' selected' : ''}>Administrador</option></select>`,
          ) +
          campo(
            'u-senha',
            v ? 'Nova senha (opcional)' : 'Senha',
            `<input id="u-senha" type="password" minlength="6" maxlength="100" autocomplete="new-password" placeholder="${v ? 'Deixe em branco para manter a atual' : 'Mínimo 6 caracteres'}">`,
          ),
        'Salvar',
        'p',
        async () => {
          const n = {
            id: v || novoId('usr'),
            nome: $('u-nome').value.trim(),
            setor: $('u-setor').value.trim(),
            email: $('u-email').value.trim(),
            papel: $('u-papel').value,
          };
          if (!n.nome || !n.setor) return erroJ('Informe nome e setor.');
          if (n.papel !== 'admin' && ultimoAdmin(v)) return erroJ('O sistema precisa de pelo menos um administrador.');
          const novaSenha = $('u-senha').value;
          if (!v && novaSenha.length < 6) return erroJ('Informe uma senha com pelo menos 6 caracteres.');
          if (v && novaSenha && novaSenha.length < 6) return erroJ('A nova senha deve ter pelo menos 6 caracteres.');
          if (novaSenha) n.senhaHash = await hashSenha(novaSenha);
          else if (v) n.senhaHash = u.senhaHash;
          executar(async () => {
            await salvar('usuarios', n.id, n);
            fechar();
            avisar('Usuário salvo.');
          });
        },
        1,
      );
    },
    'usu-del'(v) {
      if (v === E.eu) return avisar('Você não pode remover o seu próprio perfil.', 1);
      if (ultimoAdmin(v)) return avisar('O sistema precisa de pelo menos um administrador.', 1);
      abrir(
        'Remover usuário',
        `<p>Remover <b>${h(usu(v).nome)}</b>? As solicitações e o histórico dessa pessoa continuam registrados.</p>`,
        'Remover',
        'r',
        () =>
          executar(async () => {
            await apagar('usuarios', v);
            fechar();
            avisar('Usuário removido.');
          }),
        1,
      );
    },
    csv() {
      const c = (x) => {
        x = String(x ?? '');
        if (/^[=+\-@\t\r]/.test(x)) x = "'" + x;
        return '"' + x.replace(/"/g, '""') + '"';
      };
      const l = filtrar().map((r) =>
        [
          c(r.id),
          c(STATUS[r.status]),
          c(r.solicitante),
          c(r.setor),
          c(r.titulo),
          c(r.categoria),
          (+r.valor).toFixed(2).replace('.', ','),
          c(dh(r.criado)),
          c(dh(r.revisado)),
          c(r.aprovadores.map(nomeApr).join(', ')),
          c(r.descricao),
          c(r.justificativa),
          c(r.parecer),
        ].join(';'),
      );
      exportar(
        'solicitacoes-' + hoje() + '.csv',
        '\ufeff' +
          [
            'ID;Status;Solicitante;Setor;Título;Categoria;Valor;Criado em;Revisado em;Aprovadores;Descrição;Justificativa;Justificativa do aprovador',
            ...l,
          ].join('\r\n'),
        l.length,
      );
    },
    sql() {
      const q = (x) => (x == null || x === '' ? 'NULL' : "'" + String(x).replace(/'/g, "''") + "'"),
        t = (x) => (x ? q(new Date(x).toISOString()) : 'NULL'),
        l = filtrar();
      exportar(
        'solicitacoes-' + hoje() + '.sql.txt',
        'CREATE TABLE IF NOT EXISTS solicitacoes (\n  id VARCHAR(40) PRIMARY KEY,\n  status VARCHAR(20) NOT NULL,\n  solicitante VARCHAR(100) NOT NULL,\n  setor VARCHAR(100),\n  titulo VARCHAR(200) NOT NULL,\n  categoria VARCHAR(60) NOT NULL,\n  valor DECIMAL(14,2) NOT NULL,\n  criado_em VARCHAR(30) NOT NULL,\n  revisado_em VARCHAR(30),\n  aprovadores TEXT,\n  descricao TEXT,\n  justificativa TEXT,\n  parecer TEXT\n);\n\n' +
          l
            .map(
              (r) =>
                `INSERT INTO solicitacoes VALUES (${[q(r.id), q(r.status), q(r.solicitante), q(r.setor), q(r.titulo), q(r.categoria), (+r.valor).toFixed(2), t(r.criado), t(r.revisado), q(r.aprovadores.map(nomeApr).join(', ')), q(r.descricao), q(r.justificativa), q(r.parecer)].join(', ')});`,
            )
            .join('\n') +
          '\n',
        l.length,
      );
    },
  };
  async function atual(id) {
    if (!db) return E.sols.find((x) => x.id === id);
    const s = await db.doc('solicitacoes/' + id).get();
    return s.exists ? { ...s.data(), id } : null;
  }
  const ultimoAdmin = (v) => usu(v)?.papel === 'admin' && E.usuarios.filter((u) => u.papel === 'admin').length < 2;
  async function exportar(filename, data, n) {
    if (!n) return avisar('Não há registros para exportar com esses filtros.', 1);
    if (!baixar) return avisar('A exportação não está disponível nesta visualização. Abra a página no Claude.', 1);
    try {
      await baixar.save({ filename, data });
      avisar('Arquivo exportado.');
    } catch (e) {
      if (e?.code !== 'declined') avisar('Não foi possível exportar o arquivo.', 1);
    }
  }

  /* ===== 7) INÍCIO ===== */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (b) {
      e.preventDefault();
      CLIQUE[b.dataset.a]?.(b.dataset.v, b);
      return;
    }
    if (e.target.id === 'casca' || e.target.closest('.menu a')) $('casca')?.classList.remove('aberto');
  });
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    FORM[e.target.dataset.f]?.(e.target);
  });
  document.addEventListener('keydown', (e) => {
    if (!J) return;
    if (e.key === 'Escape') return fechar();
    if (e.key === 'Tab') {
      const f = [...$('modal').querySelectorAll('button,input,select,textarea')],
        a = f[0],
        z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    }
  });
  document.addEventListener('input', (e) => {
    const t = e.target,
      [p, ...k] = t.id.split('-'),
      c = k.join('-');
    if (p === 'n') {
      if (t.dataset.apr)
        E.nova.aprovadores = [...document.querySelectorAll('#app [data-apr]:checked')].map((x) => x.dataset.apr);
      else E.nova[c] = t.value;
    } else if (p === 'h' && c === 'q') {
      E.his.q = t.value;
      pintar();
    }
  });
  document.addEventListener('change', (e) => {
    const [p, c] = e.target.id.split('-'),
      o = { r: E.rel, a: E.ana, h: E.his }[p];
    if (o && c !== 'q') {
      o[c] = e.target.value;
      pintar();
    }
  });
  addEventListener('hashchange', () => {
    fechar();
    pintar();
    scrollTo(0, 0);
  });

  async function iniciar(antigo) {
    if (antigo?.nova)
      Object.assign(E, { nova: antigo.nova, rel: antigo.rel, ana: antigo.ana, his: antigo.his, cat: antigo.cat });
    pintar();
    const usar = (n) => Promise.resolve(window.claude?.use?.(n)).catch(() => null);
    usar('downloads').then((d) => {
      baixar = d || null;
    });
    db = (await usar('db')) || null;
    if (!db) {
      E.semBanco = E.pronto = true;
      return pintar();
    }
    const falta = new Set(['solicitacoes', 'historico', 'usuarios', 'config']);
    const lento = setTimeout(() => {
      if (!E.pronto) {
        E.lento = true;
        pintar();
      }
    }, 10000);
    const chegou = (k, s) => {
      if (!s.metadata.fromCache) falta.delete(k);
      if (!falta.size && !E.pronto) {
        E.pronto = true;
        clearTimeout(lento);
      }
      pintar();
    };
    const falhou = () => {
      clearTimeout(lento);
      if (!E.pronto) {
        $('app').innerHTML =
          '<p class="carregando">Não foi possível acessar os dados. Feche e abra a página de novo.</p>';
      } else avisar('A conexão com os dados caiu. Reabra a página para continuar.', 1);
    };
    for (const [c, k] of Object.entries(LISTA))
      db.collection(c).onSnapshot((s) => {
        E[k] = s.docs.map((d) => ({ ...d.data(), id: d.id }));
        chegou(c, s);
      }, falhou);
    db.doc('config/geral').onSnapshot((s) => {
      E.cfg = { ...PADRAO, ...(s.exists ? s.data() : {}) };
      chegou('config', s);
    }, falhou);
  }
  const quente = window.claude?.hot;
  quente?.snapshot?.(() => ({ nova: E.nova, rel: E.rel, ana: E.ana, his: E.his, cat: E.cat }));
  quente?.ready ? quente.ready(iniciar) : iniciar(quente?.data);
}
