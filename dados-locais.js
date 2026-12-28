/* Gravação local: guarda tudo no localStorage deste navegador.
   Para usar um banco de dados real (Supabase, Firebase, API própria), troque só este arquivo,
   mantendo as funções usadas pelo app.js:
     db.collection(nome).onSnapshot(aoMudar)
     db.doc("colecao/id").get() | .set(dados) | .delete() | .onSnapshot(aoMudar) */
(() => {
  const CHAVE = 'perminvi-banco';
  const ouvintes = new Set();

  function ler() {
    const texto = localStorage.getItem(CHAVE);
    return texto === null ? null : JSON.parse(texto);
  }
  function gravar(dados) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(dados));
    } catch (erro) {
      throw { code: 'quota_exceeded', message: String(erro) };
    }
    avisarTodos();
  }
  const avisarTodos = () => ouvintes.forEach((avisar) => avisar());

  if (ler() === null) gravar(window.EXEMPLOS || {});

  const metadata = { fromCache: false, hasPendingWrites: false };
  const documento = (dados, caminho) => ({
    id: caminho.split('/').pop(),
    exists: caminho in dados,
    data: () => dados[caminho],
    metadata,
  });
  function ouvir(montar, aoMudar) {
    const avisar = () => aoMudar(montar(ler() || {}));
    ouvintes.add(avisar);
    setTimeout(avisar);
    return () => ouvintes.delete(avisar);
  }

  const db = {
    collection: (nome) => ({
      onSnapshot: (aoMudar) =>
        ouvir(
          (dados) => ({
            docs: Object.keys(dados)
              .filter((caminho) => caminho.startsWith(nome + '/'))
              .map((caminho) => documento(dados, caminho)),
            metadata,
          }),
          aoMudar,
        ),
    }),
    doc: (caminho) => ({
      get: async () => documento(ler() || {}, caminho),
      set: async (valor) => gravar({ ...ler(), [caminho]: valor }),
      delete: async () => {
        const dados = ler() || {};
        delete dados[caminho];
        gravar(dados);
      },
      onSnapshot: (aoMudar) => ouvir((dados) => documento(dados, caminho), aoMudar),
    }),
  };

  const downloads = {
    async save({ filename, data }) {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([data], { type: 'text/plain;charset=utf-8' }));
      link.download = filename.replace(/\.sql\.txt$/, '.sql');
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    },
  };

  /* Atualiza esta aba quando outra aba do mesmo navegador grava algo */
  addEventListener('storage', (evento) => {
    if (evento.key === CHAVE) avisarTodos();
  });

  /* O app.js pede os recursos por esta função */
  window.claude = { use: async (nome) => ({ db, downloads })[nome] ?? null };
})();
