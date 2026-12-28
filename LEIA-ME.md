# PermInVi no VS Code

Não precisa instalar Node nem outras dependências.

## Rodar
1. Extraia o ZIP.
2. No VS Code: **Arquivo > Abrir Pasta** e escolha `perminvi-vscode`.
3. Aperte **F5**. Para trocar entre Chrome e Edge, use a lista em **Executar e Depurar**.

Também funciona dar dois cliques no `index.html`. Para a página recarregar sozinha a cada alteração, instale a extensão **Live Server** e clique em **Go Live**.

Escolha uma forma de abrir e mantenha: F5, dois cliques e Live Server guardam os dados separadamente.

## Onde mexer
| Arquivo | O que tem |
|---|---|
| `index.html` | Estrutura da página |
| `estilo.css` | Visual; as cores estão no começo |
| `app.js` | Telas, regras e gráficos; nome e categorias iniciais em `PADRAO` |
| `dados-locais.js` | Gravação dos dados; é o arquivo a trocar para ligar um banco real |
| `exemplos.js` | Registros fictícios da primeira abertura |
| `prompt.md` | Descrição completa do sistema |

## Limpar os dados
Com a página aberta, aperte F12, abra **Console** e execute:

    localStorage.removeItem('perminvi-banco'); location.reload()

## Acesso
- Na tela inicial, entre pelo nome ou e-mail e pela senha cadastrada.
- Perfis existentes criados antes do login devem definir uma senha na primeira abertura.
- Administradores podem criar ou alterar usuários e senhas em **Configurações**.
- O acesso protege a sessão dentro desta versão local; para uso real com várias pessoas, use autenticação em banco de dados.

## Limites desta versão
- Os dados ficam só no navegador deste computador; outras pessoas não os veem.
- Os perfis não têm senha. Antes de usar para aprovações reais, ligue um banco de dados com login.
- As fontes Sora e Inter vêm da internet; sem conexão, aparece a fonte do sistema.
