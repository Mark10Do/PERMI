# Prompt: PermInVi, sistema de solicitações operacionais

Crie um aplicativo web em português (Brasil), responsivo, para registrar, aprovar e acompanhar solicitações operacionais.

## Visual
- Fontes: Sora nos títulos e Inter no restante.
- Menu lateral fixo e recolhível em azul quase preto (#0a101e), item ativo azul (#155cb8). No celular, o menu vira gaveta.
- Fundo claro (#f0f2f4), cartões brancos com cantos arredondados, botão principal azul-marinho (#0a2458), botão "Nova Solicitação" do topo em verde (#10b981).
- Status: Pendente em amarelo, Autorizado em verde, Não Autorizado em vermelho.
- Nenhuma tela pode ter rolagem horizontal da página.

## Acesso e perfis
- Entrada por e-mail e senha ou Google, e criação de conta. Tela dividida: apresentação à esquerda, formulário à direita.
- Usuário tem nome, e-mail, setor e perfil (Administrador ou Usuário).
- Usuário comum cria solicitações, decide as que foram enviadas a ele e edita ou exclui as próprias enquanto pendentes.
- Administrador decide, edita e exclui qualquer solicitação, e acessa Histórico e Configurações.
- Aplique essas regras no banco de dados, não só na tela.

## Dados da solicitação
Título*, categoria*, valor em R$ (aceita negativo para saídas), descrição*, justificativa, um ou mais aprovadores*, status, solicitante, setor, data de criação, data da revisão, revisor e justificativa do aprovador.

Categorias iniciais: Acordo Comercial, Bonificação, Cashback, Estorno, Simples Remessa, Transferência, Relatório de Custos, Rebaixa de Preços, Captação, Juros, Positivação, Marketing.

## Telas
1. **Dashboard:** filtro por categoria; indicadores de pendentes, autorizadas, não autorizadas e valor autorizado; cinco solicitações mais recentes.
2. **Nova Solicitação:** formulário com os campos acima; qualquer aprovador escolhido pode decidir.
3. **Pendentes:** lista com os botões Autorizar (justificativa opcional) e Não Autorizar (justificativa obrigatória).
4. **Detalhe:** todos os dados, com editar, excluir e decidir conforme a permissão.
5. **Relatórios:** totais; filtros por status, solicitante, categoria e período; tabela ordenável por solicitante, valor e data; exportação dos registros filtrados em CSV para Excel e em SQL.
6. **Análises:** filtro de período; quatro indicadores; gráficos de status, evolução mensal, quantidade por categoria e valor por categoria.
7. **Histórico (administrador):** registra criação, autorização, recusa, edição (com os campos alterados) e exclusão; busca, período e filtro por ação.
8. **Configurações (administrador):** nome do sistema, categorias e usuários.

## Regras
- Grave data e hora em UTC e mostre sempre no fuso America/Fortaleza, igual em todas as telas.
- Uma solicitação já revisada não pode ser decidida de novo.
- Confirme antes de excluir e mantenha o registro da exclusão no Histórico.
- Mantenha sempre pelo menos um administrador.
