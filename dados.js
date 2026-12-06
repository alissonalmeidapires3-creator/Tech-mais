/* ===== DADOS DA LOJA — edite apenas este arquivo para adaptar o catálogo a outra loja =====
   Para usar uma foto real: envie o arquivo para a pasta img/produtos e escreva o caminho no campo "foto"
   (ex.: foto: "img/produtos/iphone-15-pro.webp"). Sem foto, aparece uma ilustração marcada como ilustrativa. */
window.LOJA = {
  nome: 'TECH+',
  slogan: 'Celulares & Acessórios',
  cidade: 'Carolina • MA',
  demo: true, // true = faixa e marca d'água de demonstração; false na versão final
  whatsapp: 'https://wa.me/message/7KRK2BQH5PBSG1',
  instagram: 'https://www.instagram.com/techmais2',
  mapa: 'https://www.google.com/maps/search/?api=1&query=TECH%2B%20Celulares%20Carolina%20MA',
  assinatura: 'Studio Almeida — Desenvolvimento e Design',
  assinaturaLink: 'https://www.instagram.com/studioalmeida.designs',
  logo: { pequena: 'img/logo-tech-300.webp', grande: 'img/logo-tech-600.webp' },

  categorias: [
    { id: 'iphone', nome: 'iPhone', icone: 'phone' },
    { id: 'samsung', nome: 'Samsung', icone: 'phone' },
    { id: 'xiaomi', nome: 'Xiaomi', icone: 'phone' },
    { id: 'motorola', nome: 'Motorola', icone: 'phone' },
    { id: 'smartphones', nome: 'Smartphones em geral', icone: 'phone' },
    { id: 'tablets', nome: 'Tablets', icone: 'tablet' },
    { id: 'smartwatches', nome: 'Smartwatches', icone: 'watch' },
    { id: 'fones', nome: 'Fones de ouvido', icone: 'headphones' },
    { id: 'caixas', nome: 'Caixas de som', icone: 'speaker' },
    { id: 'acessorios', nome: 'Acessórios', icone: 'plug' },
    { id: 'carregadores', nome: 'Carregadores e cabos', icone: 'bolt' },
    { id: 'capas', nome: 'Capinhas e películas', icone: 'shield' }
  ],

  // tipo: phone | tablet | watch | band | headphones | speaker | charger | powerbank | case
  // acessorio: true aparece na seção "Acessórios" da página inicial
  produtos: [
    { id: 'iphone-15-pro', nome: 'iPhone 15 Pro', marca: 'Apple', tipo: 'phone', cor: '#7d8794', cam: 'tri', cats: ['iphone', 'smartphones'], destaque: true,
      desc: 'Linha Pro da Apple, com acabamento em titânio e entrada USB-C.',
      specs: [['Tela', '6,1" Super Retina XDR (OLED)'], ['Chip', 'A17 Pro'], ['Câmera', 'Principal de 48 MP'], ['Conexão', 'USB-C'], ['Extras', 'Estrutura em titânio']] },
    { id: 'iphone-13', nome: 'iPhone 13', marca: 'Apple', tipo: 'phone', cor: '#e8618c', cam: 'dual', cats: ['iphone', 'smartphones'],
      desc: 'Modelo equilibrado da linha iPhone, com câmera dupla.',
      specs: [['Tela', '6,1" Super Retina XDR (OLED)'], ['Chip', 'A15 Bionic'], ['Câmera', 'Dupla de 12 MP'], ['Conexão', 'Lightning'], ['Extras', 'Resistência IP68']] },
    { id: 'galaxy-s24', nome: 'Galaxy S24', marca: 'Samsung', tipo: 'phone', cor: '#8b5cf6', cam: 'tri', cats: ['samsung', 'smartphones'], destaque: true,
      desc: 'Topo de linha compacto da Samsung, com tela de 120 Hz.',
      specs: [['Tela', '6,2" Dynamic AMOLED 2X, 120 Hz'], ['Chip', 'Exynos 2400 ou Snapdragon (varia por região)'], ['Câmera', 'Tripla: 50 + 12 + 10 MP'], ['Bateria', '4.000 mAh'], ['Conexão', 'USB-C']] },
    { id: 'galaxy-a15', nome: 'Galaxy A15', marca: 'Samsung', tipo: 'phone', cor: '#2dd4bf', cam: 'tri', cats: ['samsung', 'smartphones'],
      desc: 'Intermediário com tela Super AMOLED e bateria grande.',
      specs: [['Tela', '6,5" Super AMOLED'], ['Chip', 'Consulte a versão disponível'], ['Câmera', 'Principal de 50 MP'], ['Bateria', '5.000 mAh'], ['Conexão', 'USB-C']] },
    { id: 'redmi-note-13', nome: 'Redmi Note 13', marca: 'Xiaomi', tipo: 'phone', cor: '#3b82f6', cam: 'dual', cats: ['xiaomi', 'smartphones'], destaque: true,
      desc: 'Intermediário da Xiaomi com tela AMOLED e câmera de alta resolução.',
      specs: [['Tela', '6,67" AMOLED, 120 Hz'], ['Chip', 'Consulte a versão disponível'], ['Câmera', 'Principal de 108 MP'], ['Bateria', '5.000 mAh'], ['Conexão', 'USB-C']] },
    { id: 'redmi-13c', nome: 'Redmi 13C', marca: 'Xiaomi', tipo: 'phone', cor: '#22c55e', cam: 'dual', cats: ['xiaomi', 'smartphones'],
      desc: 'Opção de entrada para o dia a dia, com bateria de longa duração.',
      specs: [['Tela', '6,74" LCD, 90 Hz'], ['Chip', 'Consulte a versão disponível'], ['Câmera', 'Principal de 50 MP'], ['Bateria', '5.000 mAh'], ['Conexão', 'USB-C']] },
    { id: 'moto-g54', nome: 'Moto G54 5G', marca: 'Motorola', tipo: 'phone', cor: '#0ea5e9', cam: 'dual', cats: ['motorola', 'smartphones'], destaque: true,
      desc: 'Celular 5G da Motorola com tela de 120 Hz.',
      specs: [['Tela', '6,5" LCD, 120 Hz'], ['Chip', 'Consulte a versão disponível'], ['Câmera', 'Principal de 50 MP'], ['Bateria', '5.000 mAh'], ['Conexão', 'USB-C, 5G']] },
    { id: 'ipad-10', nome: 'iPad (10ª geração)', marca: 'Apple', tipo: 'tablet', cor: '#f59e0b', cats: ['tablets'],
      desc: 'Tablet versátil para estudo, trabalho e entretenimento.',
      specs: [['Tela', '10,9" Liquid Retina'], ['Chip', 'A14 Bionic'], ['Conexão', 'USB-C'], ['Extras', 'Compatível com acessórios Apple']] },
    { id: 'galaxy-tab-a9', nome: 'Galaxy Tab A9', marca: 'Samsung', tipo: 'tablet', cor: '#38bdf8', cats: ['tablets'],
      desc: 'Tablet compacto para vídeos, leitura e aulas.',
      specs: [['Tela', '8,7"'], ['Bateria', '5.100 mAh'], ['Conexão', 'USB-C'], ['Extras', 'Formato compacto']] },
    { id: 'apple-watch-9', nome: 'Apple Watch Series 9', marca: 'Apple', tipo: 'watch', cor: '#ef4444', cats: ['smartwatches'], destaque: true,
      desc: 'Relógio inteligente da Apple com tela sempre ativa.',
      specs: [['Tela', 'Retina Always-On'], ['Chip', 'S9'], ['Tamanhos', '41 mm e 45 mm'], ['Extras', 'Resistente à água até 50 m']] },
    { id: 'mi-band-8', nome: 'Xiaomi Smart Band 8', marca: 'Xiaomi', tipo: 'band', cor: '#f97316', cats: ['smartwatches'],
      desc: 'Pulseira inteligente leve para treinos e notificações.',
      specs: [['Tela', 'AMOLED de 1,62"'], ['Treinos', 'Mais de 150 modos de exercício'], ['Extras', 'Bateria de longa duração']] },
    { id: 'jbl-tune-510bt', nome: 'JBL Tune 510BT', marca: 'JBL', tipo: 'headphones', cor: '#2563eb', cats: ['fones'], acessorio: true,
      desc: 'Fone Bluetooth dobrável, com som JBL Pure Bass.',
      specs: [['Conexão', 'Bluetooth 5.0'], ['Bateria', 'Até 40 horas'], ['Formato', 'On-ear dobrável']] },
    { id: 'jbl-flip-6', nome: 'JBL Flip 6', marca: 'JBL', tipo: 'speaker', cor: '#14b8a6', cats: ['caixas'], acessorio: true, destaque: true,
      desc: 'Caixa de som portátil e resistente à água e poeira.',
      specs: [['Conexão', 'Bluetooth 5.1'], ['Bateria', 'Até 12 horas'], ['Resistência', 'IP67']] },
    { id: 'carregador-usbc-20w', nome: 'Carregador USB-C 20 W', marca: 'Apple', tipo: 'charger', cor: '#94a3b8', cats: ['carregadores'], acessorio: true,
      desc: 'Carregador rápido com entrada USB-C.',
      specs: [['Potência', '20 W'], ['Porta', 'USB-C'], ['Uso', 'Celulares e tablets compatíveis']] },
    { id: 'power-bank-10k', nome: 'Power Bank 10.000 mAh', marca: 'Xiaomi', tipo: 'powerbank', cor: '#f97316', cats: ['acessorios'], acessorio: true,
      desc: 'Bateria portátil para recarregar o celular fora de casa.',
      specs: [['Capacidade', '10.000 mAh'], ['Porta', 'USB-C'], ['Uso', 'Celulares e acessórios compatíveis']] },
    { id: 'capa-pelicula', nome: 'Kit capa transparente e película', marca: 'Linha de acessórios', tipo: 'case', cor: '#38bdf8', cats: ['capas'], acessorio: true,
      desc: 'Proteção para o aparelho, disponível conforme o modelo.',
      specs: [['Material', 'Capa em TPU e película de vidro (exemplo)'], ['Compatibilidade', 'Conforme o modelo do aparelho']] }
  ],

  // Serviços de exemplo e editáveis: a lista oficial deve ser definida com a loja.
  servicos: [
    { nome: 'Diagnóstico do aparelho', icone: 'search', texto: 'Avaliação para entender o que está acontecendo com o seu aparelho.' },
    { nome: 'Reparos em geral', icone: 'wrench', texto: 'Consulte com a loja quais tipos de reparo estão disponíveis.' },
    { nome: 'Peças e componentes', icone: 'plug', texto: 'Informe o modelo para saber a disponibilidade de peças.' },
    { nome: 'Configuração e atualização', icone: 'phone', texto: 'Apoio na configuração inicial e na transferência de dados.' },
    { nome: 'Proteção do aparelho', icone: 'shield', texto: 'Orientação sobre capas e películas para o seu modelo.' },
    { nome: 'Atendimento e dúvidas', icone: 'chat', texto: 'Converse com a equipe pelos canais oficiais da loja.' }
  ]
};
