/* Dados fictícios carregados só na primeira abertura.
   Para começar sem eles, troque por: window.EXEMPLOS = {}; e limpe os dados (veja o LEIA-ME). */
window.EXEMPLOS = {
  "usuarios/usr-admin": {
    "id": "usr-admin",
    "nome": "Administrador",
    "setor": "TI",
    "papel": "admin",
    "email": ""
  },
  "usuarios/usr-ana": {
    "id": "usr-ana",
    "nome": "USUARIO A",
    "setor": "Coordenação de Trade",
    "papel": "admin",
    "email": ""
  },
  "usuarios/usr-bruno": {
    "id": "usr-bruno",
    "nome": "USUARIO B",
    "setor": "Comercial Interno",
    "papel": "usuario",
    "email": ""
  },
  "solicitacoes/req-1796299920000": {
    "id": "req-1796299920000",
    "titulo": "CASHBACK - MÊS NOVEMBRO",
    "categoria": "Cashback",
    "valor": 12500.0,
    "descricao": "Registro de exemplo: Cashback - mês novembro",
    "justificativa": "Exemplo para demonstração",
    "aprovadores": [
      {
        "id": "usr-ana",
        "nome": "Ana Exemplo"
      },
      {
        "id": "usr-carla",
        "nome": "Carla Exemplo"
      }
    ],
    "status": "autorizado",
    "solicitanteId": "usr-admin",
    "solicitante": "Administrador",
    "setor": "TI",
    "criado": 1796299920000,
    "revisado": 1796307120000,
    "revisor": "Ana Exemplo",
    "parecer": "Cashback mensal"
  },
  "historico/log-1796299920000a": {
    "quando": 1796299920000,
    "acao": "criado",
    "solId": "req-1796299920000",
    "titulo": "CASHBACK - MÊS NOVEMBRO",
    "quemId": "usr-admin",
    "quem": "Administrador",
    "detalhe": "Categoria: Cashback · Valor: R$ 12.500,00"
  },
  "historico/log-1796307120000b": {
    "quando": 1796307120000,
    "acao": "autorizado",
    "solId": "req-1796299920000",
    "titulo": "CASHBACK - MÊS NOVEMBRO",
    "quemId": "usr-ana",
    "quem": "Ana Exemplo",
    "detalhe": "Justificativa: Cashback mensal"
  },
  "solicitacoes/req-1796907900000": {
    "id": "req-1796907900000",
    "titulo": "CARTA DE VINHOS - CLIENTE EXEMPLO A",
    "categoria": "Marketing",
    "valor": -290,
    "descricao": "Registro de exemplo: Carta de vinhos - cliente exemplo a",
    "justificativa": "Exemplo para demonstração",
    "aprovadores": [
      {
        "id": "usr-ana",
        "nome": "Ana Exemplo"
      }
    ],
    "status": "autorizado",
    "solicitanteId": "usr-admin",
    "solicitante": "Administrador",
    "setor": "TI",
    "criado": 1796907900000,
    "revisado": 1796915100000,
    "revisor": "Ana Exemplo",
    "parecer": "Autorizado pela coordenação"
  },
  "historico/log-1796907900000a": {
    "quando": 1796907900000,
    "acao": "criado",
    "solId": "req-1796907900000",
    "titulo": "CARTA DE VINHOS - CLIENTE EXEMPLO A",
    "quemId": "usr-admin",
    "quem": "Administrador",
    "detalhe": "Categoria: Marketing · Valor: -R$ 290,00"
  },
  "historico/log-1796915100000b": {
    "quando": 1796915100000,
    "acao": "autorizado",
    "solId": "req-1796907900000",
    "titulo": "CARTA DE VINHOS - CLIENTE EXEMPLO A",
    "quemId": "usr-ana",
    "quem": "Ana Exemplo",
    "detalhe": "Justificativa: Autorizado pela coordenação"
  },
  "solicitacoes/req-1797272400000": {
    "id": "req-1797272400000",
    "titulo": "REBAIXA DE PREÇO - BATIMENTO DE META",
    "categoria": "Rebaixa de Preços",
    "valor": -1850.4,
    "descricao": "Registro de exemplo: Rebaixa de preço - batimento de meta",
    "justificativa": "Exemplo para demonstração",
    "aprovadores": [
      {
        "id": "usr-ana",
        "nome": "Ana Exemplo"
      }
    ],
    "status": "autorizado",
    "solicitanteId": "usr-carla",
    "solicitante": "Carla Exemplo",
    "setor": "Investimentos",
    "criado": 1797272400000,
    "revisado": 1797279600000,
    "revisor": "Ana Exemplo",
    "parecer": "Solicitação aprovada."
  },
  "historico/log-1797272400000a": {
    "quando": 1797272400000,
    "acao": "criado",
    "solId": "req-1797272400000",
    "titulo": "REBAIXA DE PREÇO - BATIMENTO DE META",
    "quemId": "usr-carla",
    "quem": "Carla Exemplo",
    "detalhe": "Categoria: Rebaixa de Preços · Valor: -R$ 1.850,40"
  },
  "historico/log-1797279600000b": {
    "quando": 1797279600000,
    "acao": "autorizado",
    "solId": "req-1797272400000",
    "titulo": "REBAIXA DE PREÇO - BATIMENTO DE META",
    "quemId": "usr-ana",
    "quem": "Ana Exemplo",
    "detalhe": "Justificativa: Solicitação aprovada."
  },
  "solicitacoes/req-1794840060000": {
    "id": "req-1794840060000",
    "titulo": "BONIFICAÇÃO - CLIENTE EXEMPLO B",
    "categoria": "Bonificação",
    "valor": -980,
    "descricao": "Registro de exemplo: Bonificação - cliente exemplo b",
    "justificativa": "Exemplo para demonstração",
    "aprovadores": [
      {
        "id": "usr-ana",
        "nome": "Ana Exemplo"
      },
      {
        "id": "usr-admin",
        "nome": "Administrador"
      }
    ],
    "status": "nao_autorizado",
    "solicitanteId": "usr-bruno",
    "solicitante": "Bruno Exemplo",
    "setor": "Comercial Interno",
    "criado": 1794840060000,
    "revisado": 1794847260000,
    "revisor": "Ana Exemplo",
    "parecer": "Cliente fora da campanha do mês"
  },
  "historico/log-1794840060000a": {
    "quando": 1794840060000,
    "acao": "criado",
    "solId": "req-1794840060000",
    "titulo": "BONIFICAÇÃO - CLIENTE EXEMPLO B",
    "quemId": "usr-bruno",
    "quem": "Bruno Exemplo",
    "detalhe": "Categoria: Bonificação · Valor: -R$ 980,00"
  },
  "historico/log-1794847260000b": {
    "quando": 1794847260000,
    "acao": "nao_autorizado",
    "solId": "req-1794840060000",
    "titulo": "BONIFICAÇÃO - CLIENTE EXEMPLO B",
    "quemId": "usr-ana",
    "quem": "Ana Exemplo",
    "detalhe": "Justificativa: Cliente fora da campanha do mês"
  },
  "solicitacoes/req-1795032120000": {
    "id": "req-1795032120000",
    "titulo": "RELATÓRIO DE CUSTO - VIAGEM",
    "categoria": "Relatório de Custos",
    "valor": -432.23,
    "descricao": "Registro de exemplo: Relatório de custo - viagem",
    "justificativa": "Exemplo para demonstração",
    "aprovadores": [
      {
        "id": "usr-admin",
        "nome": "Administrador"
      }
    ],
    "status": "autorizado",
    "solicitanteId": "usr-carla",
    "solicitante": "Carla Exemplo",
    "setor": "Investimentos",
    "criado": 1795032120000,
    "revisado": 1795039320000,
    "revisor": "Administrador",
    "parecer": "Solicitação aprovada."
  },
  "historico/log-1795032120000a": {
    "quando": 1795032120000,
    "acao": "criado",
    "solId": "req-1795032120000",
    "titulo": "RELATÓRIO DE CUSTO - VIAGEM",
    "quemId": "usr-carla",
    "quem": "Carla Exemplo",
    "detalhe": "Categoria: Relatório de Custos · Valor: -R$ 432,23"
  },
  "historico/log-1795039320000b": {
    "quando": 1795039320000,
    "acao": "autorizado",
    "solId": "req-1795032120000",
    "titulo": "RELATÓRIO DE CUSTO - VIAGEM",
    "quemId": "usr-admin",
    "quem": "Administrador",
    "detalhe": "Justificativa: Solicitação aprovada."
  },
  "solicitacoes/req-1793879400000": {
    "id": "req-1793879400000",
    "titulo": "POSITIVAÇÃO MENSAL",
    "categoria": "Positivação",
    "valor": 2100,
    "descricao": "Registro de exemplo: Positivação mensal",
    "justificativa": "Exemplo para demonstração",
    "aprovadores": [
      {
        "id": "usr-ana",
        "nome": "Ana Exemplo"
      }
    ],
    "status": "autorizado",
    "solicitanteId": "usr-admin",
    "solicitante": "Administrador",
    "setor": "TI",
    "criado": 1793879400000,
    "revisado": 1793886600000,
    "revisor": "Ana Exemplo",
    "parecer": "Verba mensal"
  },
  "historico/log-1793879400000a": {
    "quando": 1793879400000,
    "acao": "criado",
    "solId": "req-1793879400000",
    "titulo": "POSITIVAÇÃO MENSAL",
    "quemId": "usr-admin",
    "quem": "Administrador",
    "detalhe": "Categoria: Positivação · Valor: R$ 2.100,00"
  },
  "historico/log-1793886600000b": {
    "quando": 1793886600000,
    "acao": "autorizado",
    "solId": "req-1793879400000",
    "titulo": "POSITIVAÇÃO MENSAL",
    "quemId": "usr-ana",
    "quem": "Ana Exemplo",
    "detalhe": "Justificativa: Verba mensal"
  },
  "solicitacoes/req-1797874200000": {
    "id": "req-1797874200000",
    "titulo": "ACORDO COMERCIAL - CLIENTE EXEMPLO C",
    "categoria": "Acordo Comercial",
    "valor": -3200,
    "descricao": "Registro de exemplo: Acordo comercial - cliente exemplo c",
    "justificativa": "Exemplo para demonstração",
    "aprovadores": [
      {
        "id": "usr-ana",
        "nome": "Ana Exemplo"
      },
      {
        "id": "usr-admin",
        "nome": "Administrador"
      }
    ],
    "status": "pendente",
    "solicitanteId": "usr-bruno",
    "solicitante": "Bruno Exemplo",
    "setor": "Comercial Interno",
    "criado": 1797874200000,
    "revisado": null,
    "revisor": "",
    "parecer": ""
  },
  "historico/log-1797874200000a": {
    "quando": 1797874200000,
    "acao": "criado",
    "solId": "req-1797874200000",
    "titulo": "ACORDO COMERCIAL - CLIENTE EXEMPLO C",
    "quemId": "usr-bruno",
    "quem": "Bruno Exemplo",
    "detalhe": "Categoria: Acordo Comercial · Valor: -R$ 3.200,00"
  },
  "solicitacoes/req-1797941880000": {
    "id": "req-1797941880000",
    "titulo": "TREINAMENTO - CLIENTE EXEMPLO D",
    "categoria": "Simples Remessa",
    "valor": -674.24,
    "descricao": "Registro de exemplo: Treinamento - cliente exemplo d",
    "justificativa": "Exemplo para demonstração",
    "aprovadores": [
      {
        "id": "usr-admin",
        "nome": "Administrador"
      }
    ],
    "status": "pendente",
    "solicitanteId": "usr-carla",
    "solicitante": "Carla Exemplo",
    "setor": "Investimentos",
    "criado": 1797941880000,
    "revisado": null,
    "revisor": "",
    "parecer": ""
  },
  "historico/log-1797941880000a": {
    "quando": 1797941880000,
    "acao": "criado",
    "solId": "req-1797941880000",
    "titulo": "TREINAMENTO - CLIENTE EXEMPLO D",
    "quemId": "usr-carla",
    "quem": "Carla Exemplo",
    "detalhe": "Categoria: Simples Remessa · Valor: -R$ 674,24"
  },
  "config/geral": {
    "nome": "PERMINVI",
    "sub": "Sistema de Permissões",
    "categorias": [
      "Acordo Comercial",
      "Bonificação",
      "Cashback",
      "Estorno",
      "Simples Remessa",
      "Transferência",
      "Relatório de Custos",
      "Rebaixa de Preços",
      "Captação",
      "Juros",
      "Positivação",
      "Marketing",
      "DEVOLUÇÃO"
    ]
  }
};
