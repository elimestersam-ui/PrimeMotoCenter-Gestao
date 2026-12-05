const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
const buscaPlaca = document.getElementById('buscaPlaca');
const inputTelefone = document.getElementById('telefone');
const inputPlaca = document.getElementById('placa');
const seletorFicha = document.getElementById('seletor-ficha');
const areaChecklist = document.getElementById('area-checklist-dinamico');

// Banco de dados das 6 Fichas Reais da Prime Moto Center
const FICHAS_TECNICAS = {
    procedimentos: {
        titulo: 'Sequência de Procedimentos para Avançar sua Oficina',
        aviso: 'Fluxo operacional padrão de atendimento e controle interno:',
        grupos: [
            {
                nome: 'Etapas do Atendimento',
                itens: [
                    'Recepção', 'Agendamento', 'Atendimento / Checklist 1º', 'Diagnóstico',
                    'Checklist / Orçamento', 'Ordem de serviço', 'Pedido / autorização de peças',
                    'Execução do serviço', 'Conferir', 'Teste de rodagem', 'Defeitos futuros',
                    'Entrega do serviço', 'Pós venda'
                ]
            }
        ],
        nota: ''
    },
    revisaoConvencional: {
        titulo: 'Checklist Revisão Convencional',
        aviso: 'Execute cada tópico seguindo: 1. Desmontagem | 2. Verificação | 3. Higienização | 4. Lubrificação | 5. Montagem',
        grupos: [
            {
                nome: 'Parte Traseira / Geral',
                itens: [
                    'Lavar moto montada', 'Troca de lâmpadas', 'Teste de carga',
                    'Espelho de freio ou caliper de freio traseiro (pinça)', 'Roda traseira',
                    'Flange da coroa', 'Amortecedor', 'Pró-link', 'Balança', 'Kit relação'
                ]
            },
            {
                nome: 'Parte Dianteira / Motor',
                itens: [
                    'Limpeza de carburador ou limpeza de bico', 'Regulagem de válvula',
                    'Lubrificação dos cabos', 'Roda dianteira',
                    'Espelho de freio dianteiro ou caliper de freio dianteiro (pinça)',
                    'Caixa de direção', 'Óleo de suspensão', 'Calibrar pneus',
                    'Higienizar marcas de graxa', 'Teste de rodagem'
                ]
            }
        ],
        nota: 'Obs: Peças como filtro de ar, filtro de combustível e vela têm prazo de validade de no máximo 10 mil km.'
    },
    revisaoMaster: {
        titulo: 'Checklist Revisão Master Premium',
        aviso: 'Execute cada tópico seguindo: 1. Desmontagem | 2. Verificação | 3. Higienização | 4. Lubrificação | 5. Montagem',
        grupos: [
            {
                nome: 'Desmontagem / Traseira / Alimentação',
                itens: [
                    'Desmontar tampas laterais e tanque',
                    'Lavar moto desmontada (desconectar polos bateria e retirar módulo/CDI)',
                    'Troca de lâmpadas', 'Teste de carga', 'Roda traseira',
                    'Espelho de freio traseiro ou caliper de freio traseiro (pinça)',
                    'Flange de coroa', 'Amortecedor', 'Pró-link', 'Balança',
                    'Óleo de freio traseiro', 'Kit relação',
                    'Limpeza de carburador ou limpeza de bico', 'Limpeza no corpo de injeção',
                    'Regulagem de válvula'
                ]
            },
            {
                nome: 'Motor / Dianteira / Acabamento',
                itens: [
                    'Pastilhamento de válvulas', 'Limpeza interna do filtro centrífugo e peneira',
                    'Verificação de embreagem', 'Lubrificação dos cabos',
                    'Troca do óleo de freio dianteiro', 'Roda dianteira',
                    'Espelho de freio dianteiro ou caliper de freio dianteiro (pinça)',
                    'Caixa de direção', 'Óleo de suspensão', 'Calibrar pneus',
                    'Revitalizar plásticos', 'Passar cera', 'Teste de rodagem'
                ]
            }
        ],
        nota: 'Obs: Peças como filtro de ar, filtro de combustível e vela têm tempo de validade de até 10 mil km.'
    },
    motores: {
        titulo: 'Checklist Orçamento de Motores',
        aviso: 'Selecione as peças e serviços necessários para o orçamento do motor:',
        grupos: [
            {
                nome: 'Parcial (Parte Superior)',
                itens: [
                    'Filtro de ar', 'Guarnição da tampa de válvula + coxim da tampa', 'Vela',
                    'Retentores de válvulas', 'Válvula admissão', 'Válvula escape',
                    'Guia de válvulas', 'Sede de válvulas', 'Comando de válvulas',
                    'Rolamentos do comando', 'Cabeçote', 'Mesa do comando de válvula',
                    'Balancins', 'Pino dos balancins', 'Kit motor', 'Kit "A" de juntas',
                    'Prisioneiros', 'Corrente de comando', 'Varetas',
                    'Braços oscilantes + pino dos braços oscilantes', 'Guia da corrente de comando',
                    'Tensor da corrente de comando', 'Acionador da corrente de comando',
                    'Óleo', 'Filtro de óleo', 'Retífica cabeçote', 'Aplainamento cabeçote',
                    'Aplainamento cilindro', 'Limpeza na peneira / filtro interno',
                    'Mão de obra parcial s/ troca da corrente de comando',
                    'Mão de obra parcial com troca da corrente de comando',
                    'Pastilhamento (Seleção de pastilha)'
                ]
            },
            {
                nome: 'Parte Inferior',
                itens: [
                    'Jogo de juntas', 'Biela', 'Rolamentos do virabrequim', 'Virabrequim',
                    'Rolamentos do balanceiro', 'Rolamentos do eixo primário',
                    'Rolamentos do eixo secundário', 'Câmbio completo', 'Retentor do pinhão',
                    'Retentor de marcha', 'Retentor de alavanca de embreagem',
                    'Retentor do pedal de partida', 'Orings', 'Eixo do pedal de partida',
                    'Eixo do pedal de marcha', 'Eixo secundário (Eixo do pinhão)', 'Eixo primário',
                    'Campana de embreagem', 'Embreagem completa', 'Engrenagem câmbio',
                    'Discos de embreagem', 'Platô de embreagem', 'Cubo de embreagem',
                    'Bomba de óleo', 'Rotor da bomba de óleo (Filtro centrífugo)',
                    'Placa de partida', 'Carcaças do motor', 'Mão de obra motor total',
                    'Montagem biela'
                ]
            }
        ],
        nota: ''
    },
    batida: {
        titulo: 'Checklist de Orçamento de Motocicleta Batida',
        aviso: 'Analise e marque cada peça avariada e serviços de alinhamento necessários:',
        grupos: [
            {
                nome: 'Frente / Guidão / Painel',
                itens: [
                    'Pneu dianteiro', 'Câmara de ar pneu dianteiro', 'Paralama dianteiro',
                    'Suporte paralama dianteiro', 'Aro dianteiro', 'Eixo dianteiro', 'Raios',
                    'Rolamento da roda dianteira', 'Patin de freio', 'Cubo', 'Espelho de freio',
                    'Cabo de freio', 'Flexível de freio', 'Cabo do velocímetro',
                    'Engrenagem velocímetro', 'Retentor do bengala', 'Óleo de bengala',
                    'Cilindro bengala interno direito', 'Cilindro bengala interno esquerdo',
                    'Cilindro externo direito (copo)', 'Cilindro externo esquerdo (copo)',
                    'Roda de liga dianteira', 'Disco de freio', 'Caliper de freio (pinça)',
                    'Sensor/atuador do velocímetro', 'Mesa inferior', 'Mesa superior',
                    'Caixa de direção', 'Guidão', 'Pisca dianteiro direito',
                    'Pisca dianteiro esquerdo', 'Bloco óptico', 'Lâmpada farol',
                    'Carenagem lateral farol (aranha)', 'Carenagem frontal farol',
                    'Tampa do painel', 'Painel completo', 'Manete de freio',
                    'Manete de embreagem', 'Manicoto de freio', 'Manicoto de embreagem',
                    'Retrovisor', 'Manopla', 'Chave luz', 'Chave de partida'
                ]
            },
            {
                nome: 'Chassi / Carenagens / Traseira',
                itens: [
                    'Peso de guidão', 'Carenagem lateral tanque', 'Carenagem central cima',
                    'Carenagem lateral superior', 'Carenagem lateral inferior', 'Cabo embreagem',
                    'Escapamento completo', 'Capa escape', 'Banco', 'Tanque', 'Alça traseira',
                    'Complemento da rabeta', 'Tampa lateral', 'Complemento da tampa lateral',
                    'Rabeta', 'Lanterna traseira', 'Para-lama traseiro', 'Suporte de placa',
                    'Pisca traseiro direito', 'Pisca traseiro esquerdo', 'Patin traseiro',
                    'Relação', 'Buzina', 'Borracha da coroa', 'Cavalete lateral',
                    'Tampa de embreagem', 'Tampa do estator', 'Cavalete central',
                    'Pedaleira dianteira piloto', 'Pedaleira esquerda piloto',
                    'Pedaleira direita passageiro', 'Pedaleira esquerda passageiro',
                    'Suporte da pedaleira direito', 'Suporte da pedaleira esquerdo',
                    'Balança quadro elástico', 'Aro traseiro', 'Raios traseiro', 'Cubo traseiro',
                    'Espelho de freio traseiro', 'Pneu traseiro', 'Rolamento roda traseira',
                    'Rolamento da coroa', 'Amortecedor(es)', 'Pedal de freio', 'Pedal de marcha'
                ]
            },
            {
                nome: 'Serviços de Alinhamento e Execução',
                itens: [
                    'Alinhamento de chassi', 'Alinhamento das mesas', 'Alinhamento das bengalas',
                    'Alinhamento da frente', 'Mão de obra da execução',
                    'Troca de óleo de bengala', 'Troca de óleo do motor', 'Troca da balança'
                ]
            }
        ],
