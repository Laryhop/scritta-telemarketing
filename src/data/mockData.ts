export const mockData = {
  opcoes_de_preenchimento: {
    tipo_cliente: ["Ativo", "Receptivo", "Prospecção", "Inativo"],
    operacao: ["Ligação", "Cotação"],
    status_contato: [
      "Abastecido",
      "Aguardando Pagamento",
      "Cadastro",
      "Comprou no Concorrente",
      "Cobrança",
      "Cotação",
      "Retornar Ligação",
      "Venda Realizada",
      "Aguardando retorno de cotação"
    ],
    necessidade_cliente: [
      "Produtos de Informática",
      "Material de Expediente",
      "Portfólio Da Empresa"
    ]
  },
  dados_iniciais_exemplo: [
    {
      id: 1,
      data_contato: new Date().toISOString().split('T')[0],
      empresa: "Tech Solutions LTDA",
      telefone: "(82) 99999-1111",
      comprador: "Carlos",
      vendedor: "Jefferson",
      tipo_cliente: "Ativo",
      operacao: "Cotação",
      contato_cliente: "Cotação",
      necessidade_cliente: "Material de Expediente",
      justificativa: "Enviado orçamento por email"
    },
    {
      id: 2,
      data_contato: new Date().toISOString().split('T')[0],
      empresa: "Escola Saber",
      telefone: "(82) 98888-2222",
      comprador: "Maria",
      vendedor: "Eliene",
      tipo_cliente: "Receptivo",
      operacao: "Ligação",
      contato_cliente: "Venda Realizada",
      necessidade_cliente: "Produtos de Informática",
      justificativa: "Fechou pedido de cartuchos",
      valor_venda: 1500.00
    },
    {
      id: 3,
      data_contato: new Date(Date.now() - 86400000).toISOString().split('T')[0],
      empresa: "Consultoria Alfa",
      telefone: "(82) 97777-3333",
      comprador: "Roberto",
      vendedor: "Fernando",
      tipo_cliente: "Prospecção",
      operacao: "Ligação",
      contato_cliente: "Retornar Ligação",
      necessidade_cliente: "Portfólio Da Empresa",
      justificativa: "Pediu para ligar na sexta"
    },
    {
      id: 4,
      data_contato: new Date(Date.now() - 172800000).toISOString().split('T')[0],
      empresa: "Clínica Saúde",
      telefone: "(82) 96666-4444",
      comprador: "Ana",
      vendedor: "Jefferson",
      tipo_cliente: "Ativo",
      operacao: "Cotação",
      contato_cliente: "Comprou no Concorrente",
      necessidade_cliente: "Material de Expediente",
      justificativa: "Achou o preço do papel alto"
    }
  ],
  metricas_globais_referencia: {
    propostas_aprovadas_meta: 35,
    conversao_media_esperada: 11.66
  }
};
