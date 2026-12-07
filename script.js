const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
const buscaPlaca = document.getElementById('buscaPlaca');
const inputTelefone = document.getElementById('telefone');
const inputPlaca = document.getElementById('placa');
const seletorFicha = document.getElementById('seletor-ficha');
const areaChecklist = document.getElementById('area-checklist-dinamico');

const FICHAS_TECNICAS = {
    procedimentos: {
        titulo: 'Sequencia de Procedimentos para Avancar sua Oficina',
        aviso: 'Fluxo operacional padrao de atendimento e controle interno:',
        grupos: [
            {
                nome: 'Etapas do Atendimento',
                itens: [
                    'Recepcao', 'Agendamento', 'Atendimento / Checklist 1', 'Diagnostico',
                    'Checklist / Orcamento', 'Ordem de servico', 'Pedido / autorizacao de pecas',
                    'Execucao do servico', 'Conferir', 'Teste de rodagem', 'Defeitos futuros',
                    'Entrega do servico', 'Pos venda'
                ]
            }
        ],
        nota: ''
    },
    revisaoConvencional: {
        titulo: 'Checklist Revisao Convencional',
        aviso: 'Execute cada topico seguindo: 1. Desmontagem | 2. Verificacao | 3. Higienizacao | 4. Lubrificacao | 5. Montagem',
        grupos: [
            {
                nome: 'Parte Traseira / Geral',
                itens: [
                    'Lavar moto montada', 'Troca de lampadas', 'Teste de carga',
                    'Espelho de freio ou caliper de freio traseiro (pinca)', 'Roda traseira',
                    'Flange da coroa', 'Amortecedor', 'Pro-link', 'Balanca', 'Kit relacao'
                ]
            },
            {
                nome: 'Parte Dianteira / Motor',
                itens: [
                    'Limpeza de carburador ou limpeza de bico', 'Regulagem de valvula',
                    'Lubrificacao dos cabos', 'Roda dianteira',
                    'Espelho de freio dianteiro ou caliper de freio dianteiro (pinca)',
                    'Caixa de direcao', 'Oleo de suspensao', 'Calibrar pneus',
                    'Higienizar marcas de graxa', 'Teste de rodagem'
                ]
            }
        ],
        nota: 'Obs: Pecas como filtro de ar, filtro de combustivel e vela tem prazo de validade de no maximo 10 mil km.'
    },
    revisaoMaster: {
        titulo: 'Checklist Revisao Master Premium',
        aviso: 'Execute cada topico seguindo: 1. Desmontagem | 2. Verificacao | 3. Higienizacao | 4. Lubrificacao | 5. Montagem',
        grupos: [
            {
                nome: 'Desmontagem / Traseira / Alimentacao',
                itens: [
                    'Desmontar tampas laterais e tanque',
                    'Lavar moto desmontada (desconectar polos bateria e retirar modulo/CDI)',
                    'Troca de lampadas', 'Teste de carga', 'Roda traseira',
                    'Espelho de freio ou caliper de freio traseiro (pinca)',
                    'Flange de coroa', 'Amortecedor', 'Pro-link', 'Balanca',
                    'Oleo de freio traseiro', 'Kit relacao',
                    'Limpeza de carburador ou limpeza de bico', 'Limpeza no corpo de injecao',
                    'Regulagem de valvula'
                ]
            },
            {
                nome: 'Motor / Dianteira / Acabamento',
                itens: [
                    'Pastilhamento de valvulas', 'Limpeza interna do filtro centrifugo e peneira',
                    'Verificacao de embreagem', 'Lubrificacao dos cabos',
                    'Troca do oleo de freio dianteiro', 'Roda dianteira',
                    'Espelho de freio dianteiro ou caliper de freio dianteiro (pinca)',
                    'Caixa de direcao', 'Oleo de suspensao', 'Calibrar pneus',
                    'Revitalizar plasticos', 'Passar cera', 'Teste de rodagem'
                ]
            }
        ],
        nota: 'Obs: Pecas como filtro de ar, filtro de combustivel e vela tem tempo de validade de ate 10 mil km.'
    },
    motores: {
        titulo: 'Checklist Orcamento de Motores',
        aviso: 'Selecione as pecas e servicos necessarios para o orcamento do motor:',
        grupos: [
            {
                nome: 'Parcial (Parte Superior)',
                itens: [
                    'Filtro de ar', 'Guarnicao da tampa de valvula + coxim da tampa', 'Vela',
                    'Retentores de valvulas', 'Valvula admissao', 'Valvula escape',
                    'Guia de valvulas', 'Sede de valvulas', 'Comando de valvulas',
                    'Rolamentos do comando', 'Cabecote', 'Mesa do comando de valvula',
                    'Balancins', 'Pino dos balancins', 'Kit motor', 'Kit A de juntas',
                    'Prisioneiros', 'Corrente de comando', 'Varetas',
                    'Bracos oscilantes + pino dos bracos oscilantes', 'Guia da corrente de comando',
                    'Tensor da corrente de comando', 'Acionador da corrente de comando',
                    'Oleo', 'Filtro de oleo', 'Retifica cabecote', 'Aplainamento cabecote',
                    'Aplainamento cilindro', 'Limpeza na peneira / filtro interno',
                    'Mao de obra parcial s/ troca da corrente de comando',
                    'Mao de obra parcial com troca da corrente de comando',
                    'Pastilhamento (Selecao de pastilha)'
                ]
            },
            {
                nome: 'Parte Inferior',
                itens: [
                    'Jogo de juntas', 'Biela', 'Rolamentos do virabrequim', 'Virabrequim',
                    'Rolamentos do balanceiro', 'Rolamentos do eixo primario',
                    'Rolamentos do eixo secundario', 'Cambio completo', 'Retentor do pinhao',
                    'Retentor de marcha', 'Retentor de alavanca de embreagem',
                    'Retentor do pedal de partida', 'Orings', 'Eixo do pedal de partida',
                    'Eixo do pedal de marcha', 'Eixo secundario (Eixo do pinhao)', 'Eixo primario',
                    'Campana de embreagem', 'Embreagem completa', 'Engrenagem cambio',
                    'Discos de embreagem', 'Plato de embreagem', 'Cubo de embreagem',
                    'Bomba de oleo', 'Rotor da bomba de oleo (Filtro centrifugo)',
                    'Placa de partida', 'Carcacas do motor', 'Mao de obra motor total',
                    'Montagem biela'
                ]
            }
        ],
        nota: ''
    },
    batida: {
        titulo: 'Checklist de Orcamento de Motocicleta Batida',
        aviso: 'Analise e marque cada peca avariada e servicos de alinhamento necessarios:',
        grupos: [
            {
                nome: 'Frente / Guidao / Painel',
                itens: [
                    'Pneu dianteiro', 'Camara de ar pneu dianteiro', 'Paralama dianteiro',
                    'Suporte paralama dianteiro', 'Aro dianteiro', 'Eixo dianteiro', 'Raios',
                    'Rolamento da roda dianteira', 'Patin de freio', 'Cubo', 'Espelho de freio',
                    'Cabo de freio', 'Flexivel de freio', 'Cabo do velocimetro',
                    'Engrenagem velocimetro', 'Retentor do bengala', 'Oleo de bengala',
                    'Cilindro bengala interno direito', 'Cilindro bengala interno esquerdo',
                    'Cilindro externo direito (copo)', 'Cilindro externo esquerdo (copo)',
                    'Roda de liga dianteira', 'Disco de freio', 'Caliper de freio (pinca)',
                    'Sensor/atuador do velocimetro', 'Mesa inferior', 'Mesa superior',
                    'Caixa de direcao', 'Guidao', 'Pisca dianteiro direito',
                    'Pisca dianteiro esquerdo', 'Bloco optico', 'Lampada farol',
                    'Carenagem lateral farol (aranha)', 'Carenagem frontal farol',
                    'Tampa do painel', 'Painel completo', 'Manete de freio',
                    'Manete de embreagem', 'Manicoto de freio', 'Manicoto de embreagem',
                    'Retrovisor', 'Manopla', 'Chave luz', 'Chave de partida'
                ]
            },
            {
                nome: 'Chassi / Carenagens / Traseira',
                itens: [
                    'Peso de guidao', 'Carenagem lateral tanque', 'Carenagem central cima',
                    'Carenagem lateral superior', 'Carenagem lateral inferior', 'Cabo embreagem',
                    'Escapamento completo', 'Capa escape', 'Banco', 'Tanque', 'Alca traseira',
                    'Complemento da rabeta', 'Tampa lateral', 'Complemento da tampa lateral',
                    'Rabeta', 'Lanterna traseira', 'Para-lama traseiro', 'Suporte de placa',
                    'Pisca traseiro direito', 'Pisca traseiro esquerdo', 'Patin traseiro',
                    'Relacao', 'Buzina', 'Borracha da coroa', 'Cavalete lateral',
                    'Tampa de embreagem', 'Tampa do estator', 'Cavalete central',
                    'Pedaleira dianteira piloto', 'Pedaleira esquerda piloto',
                    'Pedaleira direita passageiro', 'Pedaleira esquerda passageiro',
                    'Suporte da pedaleira direito', 'Suporte da pedaleira esquerdo',
                    'Balanca quadro elastico', 'Aro traseiro', 'Raios traseiro', 'Cubo traseiro',
                    'Espelho de freio traseiro', 'Pneu traseiro', 'Rolamento roda traseira',
                    'Rolamento da coroa', 'Amortecedor(es)', 'Pedal de freio', 'Pedal de marcha'
                ]
            },
            {
                nome: 'Servicos de Alinhamento e Execucao',
                itens: [
                    'Alinhamento de chassi', 'Alinhamento das mesas', 'Alinhamento das bengalas',
                    'Alinhamento da frente', 'Mao de obra da execucao',
                    'Troca de oleo de bengala', 'Troca de oleo do motor', 'Troca da balanca'
                ]
            }
        ],

                nota: ''
    },
    entrega: {
        titulo: 'Checklist de Conferencia para Entrega do Servico',
        aviso: 'Confira o aperto e regulagem dos seguintes itens antes de liberar a moto:',
        grupos: [
            {
                nome: 'Conferencia Final (Itens 1 a 7)',
                itens: [
                    'Funcionamento da motocicleta', 'Ajuste da caixa direcao',
                    'Aperto nos retrovisores', 'Regulagem de freio traseiro',
                    'Valvula dos pneus (conferir tampas)', 'Aperto da balanca / quadro elastico',
                    'Aperto do bujao do oleo'
                ]
            },
            {
                nome: 'Conferencia Final (Itens 8 a 14)',
                itens: [
                    'Aperto da corrente de transmissao', 'Aperto da mesa e bengalas',
                    'Regulagem do cabo de embreagem', 'Fluido/oleo de freio',
                    'Regulagem das marchas', 'Engraxamento dos cabos (todos)',
                    'Aperto da roda dianteira'
                ]
            }
        ],
        nota: ''
    }
};

// DADOS SALVOS NO NAVEGADOR (OS, ESTOQUE E CAIXA)
let ordens = JSON.parse(localStorage.getItem('primeMoto_OS')) || [];
let estoque = JSON.parse(localStorage.getItem('primeMoto_Estoque')) || [
    { nome: 'Óleo Ipiranga 10W30', preco: 38.00, qtd: 20 },
    { nome: 'Motul 10W40', preco: 55.00, qtd: 15 },
    { nome: 'Filtro de Óleo', preco: 25.00, qtd: 18 },
    { nome: 'Eixo Balança + Buchas', preco: 167.00, qtd: 4 },
    { nome: 'Batente Amortecedor', preco: 40.00, qtd: 6 }
];
let caixa = JSON.parse(localStorage.getItem('primeMoto_Caixa')) || [];
let itensOSAtual = [];

function salvarTudo() {
    localStorage.setItem('primeMoto_OS', JSON.stringify(ordens));
    localStorage.setItem('primeMoto_Estoque', JSON.stringify(estoque));
    localStorage.setItem('primeMoto_Caixa', JSON.stringify(caixa));
}

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function converterMoedaParaNumero(texto) {
    if (!texto) return 0;
    const limpo = String(texto).replace(/[R$\s.]/g, '').replace(',', '.');
    return parseFloat(limpo) || 0;
}

function aplicarMascaraMoeda(input) {
    let apenasNumeros = input.value.replace(/\D/g, '');
    let numero = (parseInt(apenasNumeros || '0', 10) / 100);
    input.value = numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

document.querySelectorAll('.campo-moeda').forEach(campo => {
    campo.addEventListener('input', function() {
        aplicarMascaraMoeda(this);
        if (this.id === 'valorMaoObra') recalcularTotaisOS();
    });
    campo.addEventListener('focus', function() {
        setTimeout(() => {
            this.setSelectionRange(this.value.length, this.value.length);
        }, 0);
    });
});
    campo.addEventListener('focus', function() {
        setTimeout(() => {
            this.setSelectionRange(this.value.length, this.value.length);
        }, 0);
    });
});

// NAVEGAÇÃO ENTRE ABAS
document.querySelectorAll('.aba-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.aba-btn').forEach(b => b.classList.remove('ativa'));
        document.querySelectorAll('.conteudo-aba').forEach(c => c.classList.add('oculto'));
        this.classList.add('ativa');
        document.getElementById(this.dataset.aba).classList.remove('oculto');
        if (this.dataset.aba === 'aba-estoque') renderizarEstoque();
        if (this.dataset.aba === 'aba-caixa') renderizarCaixa();
    });
});

// MÁSCARAS DE TELEFONE E PLACA
inputTelefone.addEventListener('input', function() {
    let v = this.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) this.value = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
    else if (v.length > 2) this.value = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    else if (v.length > 0) this.value = `(${v}`;
});

inputPlaca.addEventListener('input', function() {
    this.value = this.value.toUpperCase();
});

// CHECKLISTS (6 GAVETAS)
seletorFicha.addEventListener('change', function() {
    const chave = this.value;
    if (!chave || !FICHAS_TECNICAS[chave]) {
        areaChecklist.innerHTML = '';
        areaChecklist.classList.add('oculto');
        return;
    }
    const ficha = FICHAS_TECNICAS[chave];
    let html = `<div class="procedimento-banner"><strong>${ficha.titulo}:</strong> ${ficha.aviso}</div><div class="checklist-colunas">`;
    ficha.grupos.forEach(grupo => {
        html += `<div class="checklist-grupo"><h4>${grupo.nome}</h4>`;
        grupo.itens.forEach(item => {
            html += `<label class="item-check"><input type="checkbox" name="item-checklist" value="${item}"><span>${item}</span></label>`;
        });
        html += `</div>`;
    });
    html += `</div><div class="obs-checklist"><label for="obs-ficha">Outras Pecas / Observacoes da Ficha:</label><input type="text" id="obs-ficha" placeholder="Digite pecas extras ou observacoes..."></div>`;
    if (ficha.nota) html += `<p class="obs-nota">${ficha.nota}</p>`;
    areaChecklist.innerHTML = html;
    areaChecklist.classList.remove('oculto');
});

// ESTOQUE & BUSCA INTELIGENTE DE PEÇAS NA OS
function atualizarDatalistEstoque() {
    const dl = document.getElementById('datalist-estoque');
    dl.innerHTML = estoque.map(p => `<option value="${p.nome}">${formatarMoeda(p.preco)} (Est: ${p.qtd})</option>`).join('');
}

document.getElementById('busca-peca').addEventListener('input', function() {
    const termo = this.value.trim().toLowerCase();
    const encontrada = estoque.find(p => p.nome.toLowerCase() === termo);
    if (encontrada) {
        document.getElementById('valor-unit-peca').value = formatarMoeda(encontrada.preco);
    }
});

document.getElementById('btn-add-peca').addEventListener('click', function() {
    const nome = document.getElementById('busca-peca').value.trim();
    const qtd = parseInt(document.getElementById('qtd-peca').value) || 1;
    const preco = converterMoedaParaNumero(document.getElementById('valor-unit-peca').value);

    if (!nome) return alert('Digite ou selecione o nome da peça.');

    // Se a peça não existir no estoque, cadastra automaticamente
    if (!estoque.some(p => p.nome.toLowerCase() === nome.toLowerCase()) && preco > 0) {
        estoque.push({ nome, preco, qtd: 0 });
        salvarTudo();
        atualizarDatalistEstoque();
    }

    itensOSAtual.push({ nome, qtd, preco, total: qtd * preco });
    document.getElementById('busca-peca').value = '';
    document.getElementById('qtd-peca').value = 1;
    document.getElementById('valor-unit-peca').value = 'R$ 0,00';
    renderizarItensOS();
});

function removerItemOS(idx) {
    itensOSAtual.splice(idx, 1);
    renderizarItensOS();
}

function renderizarItensOS() {
    const tbody = document.getElementById('tbody-itens-os');
    if (itensOSAtual.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="centro texto-suave">Nenhuma peça adicionada ainda.</td></tr>';
    } else {
        tbody.innerHTML = itensOSAtual.map((it, i) => `
            <tr>
                <td>${it.nome}</td>
                <td class="centro">${String(it.qtd).padStart(2, '0')}</td>
                <td class="direita">${formatarMoeda(it.preco)}</td>
                <td class="direita"><strong>${formatarMoeda(it.total)}</strong></td>
                <td class="centro"><button type="button" class="btn-acao btn-excluir" onclick="removerItemOS(${i})">X</button></td>
            </tr>
        `).join('');
    }
    recalcularTotaisOS();
}

function recalcularTotaisOS() {
    const totalPecas = itensOSAtual.reduce((soma, it) => soma + it.total, 0);
    const maoObra = converterMoedaParaNumero(document.getElementById('valorMaoObra').value);
    document.getElementById('valorPecas').value = formatarMoeda(totalPecas);
    document.getElementById('displayTotalGeral').innerText = formatarMoeda(totalPecas + maoObra);
}

// SALVAR, EDITAR E LISTAR ORDENS DE SERVIÇO
formOS.addEventListener('submit', function(e) {
    e.preventDefault();
    const editId = document.getElementById('os-edit-id').value;
    const chaveFicha = seletorFicha.value;
    const itensMarcados = Array.from(document.querySelectorAll('input[name="item-checklist"]:checked')).map(el => el.value);
    const obsFichaEl = document.getElementById('obs-ficha');

    const valorPecas = converterMoedaParaNumero(document.getElementById('valorPecas').value);
    const valorMaoObra = converterMoedaParaNumero(document.getElementById('valorMaoObra').value);
    const totalGeral = valorPecas + valorMaoObra;
    const status = document.getElementById('status').value;
    const formaPagamento = document.getElementById('formaPagamento').value;
    const moto = document.getElementById('moto').value.trim();
    const cliente = document.getElementById('cliente').value.trim();

    const osObj = {
        id: editId ? Number(editId) : Date.now(),
        data: editId ? (ordens.find(o => o.id === Number(editId))?.data || new Date().toLocaleDateString('pt-BR')) : new Date().toLocaleDateString('pt-BR'),
        cliente,
        telefone: document.getElementById('telefone').value.trim(),
        moto,
        placa: document.getElementById('placa').value.trim().toUpperCase(),
        km: document.getElementById('km').value.trim(),
        servico: document.getElementById('servico').value.trim(),
        status,
        formaPagamento,
        fichaChave: chaveFicha,
        fichaNome: chaveFicha ? FICHAS_TECNICAS[chaveFicha].titulo : '',
        itensMarcados,
        obsFicha: obsFichaEl ? obsFichaEl.value.trim() : '',
        itensPecas: [...itensOSAtual],
        valorPecas,
        valorMaoObra
    };

    if (editId) {
        const idx = ordens.findIndex(o => o.id === Number(editId));
        if (idx >= 0) ordens[idx] = osObj;
    } else {
        ordens.unshift(osObj);
        // Baixa automática no estoque
        itensOSAtual.forEach(it => {
            const pEst = estoque.find(p => p.nome.toLowerCase() === it.nome.toLowerCase());
            if (pEst && pEst.qtd >= it.qtd) pEst.qtd -= it.qtd;
        });
    }

    // Se concluída/paga, lança automaticamente no Caixa do Rick
    if (status === 'Concluída / Paga' && formaPagamento !== 'Pendente') {
        if (!caixa.some(c => c.osId === osObj.id)) {
            caixa.unshift({
                id: Date.now() + 1,
                osId: osObj.id,
                data: osObj.data,
                tipo: 'entrada',
                desc: `OS #${String(osObj.id).slice(-4)} - ${moto} (${cliente})`,
                forma: formaPagamento,
                valor: totalGeral
            });
        }
    }

    salvarTudo();
    limparFormularioOS();
    renderizarOrdens();
    atualizarDatalistEstoque();
});

function limparFormularioOS() {
    formOS.reset();
    document.getElementById('os-edit-id').value = '';
    document.getElementById('titulo-form-os').innerText = 'Nova Ordem de Serviço (OS)';
    document.getElementById('btn-limpar-os').classList.add('oculto');
    areaChecklist.innerHTML = '';
    areaChecklist.classList.add('oculto');
    itensOSAtual = [];
    renderizarItensOS();
}

document.getElementById('btn-limpar-os').addEventListener('click', limparFormularioOS);

function editarOS(id) {
    const os = ordens.find(o => o.id === id);
    if (!os) return;
    document.getElementById('os-edit-id').value = os.id;
    document.getElementById('titulo-form-os').innerText = `Editando OS #${String(os.id).slice(-4)} - ${os.moto}`;
    document.getElementById('btn-limpar-os').classList.remove('oculto');

    document.getElementById('cliente').value = os.cliente;
    document.getElementById('telefone').value = os.telefone || '';
    document.getElementById('moto').value = os.moto;
    document.getElementById('placa').value = os.placa || '';
    document.getElementById('km').value = os.km || '';
    document.getElementById('servico').value = os.servico || '';
    document.getElementById('status').value = os.status;
    document.getElementById('formaPagamento').value = os.formaPagamento || 'Pendente';
    document.getElementById('valorMaoObra').value = formatarMoeda(os.valorMaoObra);

    itensOSAtual = os.itensPecas ? [...os.itensPecas] : [];
    renderizarItensOS();

    seletorFicha.value = os.fichaChave || '';
    seletorFicha.dispatchEvent(new Event('change'));
    if (os.itensMarcados) {
        document.querySelectorAll('input[name="item-checklist"]').forEach(cb => {
            cb.checked = os.itensMarcados.includes(cb.value);
        });
    }
    if (os.obsFicha && document.getElementById('obs-ficha')) {
        document.getElementById('obs-ficha').value = os.obsFicha;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function excluirOS(id) {
    if (!confirm('Deseja realmente excluir esta Ordem de Serviço?')) return;
    ordens = ordens.filter(o => o.id !== id);
    salvarTudo();
    renderizarOrdens();
}

function enviarWhatsApp(id) {
    const os = ordens.find(item => item.id === id);
    if (!os) return;
    const total = formatarMoeda(parseFloat(os.valorPecas) + parseFloat(os.valorMaoObra));
    const telLimpo = (os.telefone || '').replace(/\D/g, '');
    if (!telLimpo) return alert('Esta OS não tem telefone cadastrado.');

    let msg = `Olá *${os.cliente}*, tudo bem? Aqui é da *Prime Motocenter*!\n\n`;
    msg += `Resumo da sua *${os.moto}* ${os.placa ? '(Placa: *' + os.placa + '*)' : ''}:\n`;
    msg += `Status: *${os.status}*\n`;
    if (os.servico) msg += `Serviço: ${os.servico}\n`;

    if (os.itensPecas && os.itensPecas.length > 0) {
        msg += `\n*Peças / Itens:*\n`;
        os.itensPecas.forEach(p => {
            msg += `- ${p.qtd}x ${p.nome}: ${formatarMoeda(p.total)}\n`;
        });
    }

    if (os.fichaNome && os.itensMarcados && os.itensMarcados.length > 0) {
        msg += `\n*${os.fichaNome}:*\n`;
        os.itensMarcados.forEach(item => { msg += `- ${item}\n`; });
    }

    msg += `\n*Peças:* ${formatarMoeda(os.valorPecas)} | *Mão de Obra:* ${formatarMoeda(os.valorMaoObra)}\n`;
    msg += `*Valor Total:* ${total}\n\n`;
    msg += os.status === 'Pronta'
        ? `Sua moto já está *pronta para retirada*! Qualquer dúvida estamos à disposição.`
        : `Qualquer dúvida sobre o orçamento ou serviço, é só responder por aqui!`;

    window.open(`https://wa.me{telLimpo}?text=${encodeURIComponent(msg)}`, '_blank');
}

// IMPRESSÃO DUPLA: VIA OFICINA (SEM PREÇO) VS VIA CLIENTE (COM PREÇO)
// IMPRESSÃO DUPLA: VIA OFICINA (IDÊNTICA À FOLHA DELES) VS VIA CLIENTE (BALCÃO)
function imprimirOS(id, modo) {
    const os = ordens.find(item => item.id === id);
    if (!os) return;

    const total = formatarMoeda(parseFloat(os.valorPecas) + parseFloat(os.valorMaoObra));
    const pecas = os.itensPecas || [];
    const totalLinhas = Math.max(18, pecas.length);
    let linhasPecas = '';

    for (let i = 0; i < totalLinhas; i++) {
        const p = pecas[i];
        const zebra = i % 2 === 1 ? 'background:#d1d5db !important; -webkit-print-color-adjust:exact;' : 'background:#ffffff;';
        if (modo === 'oficina') {
            linhasPecas += `
                <tr style="${zebra}">
                    <td style="height:26px; font-size:15px; font-weight:bold;">${p ? p.nome.toUpperCase() : ''}</td>
                    <td style="font-size:14px;">${p && p.qtd > 1 ? 'QTD: ' + String(p.qtd).padStart(2, '0') : ''}</td>
                    <td style="text-align:center;"></td>
                </tr>`;
        } else {
            linhasPecas += `
                <tr>
                    <td style="height:24px; font-size:14px;">${p ? p.nome : ''}</td>
                    <td style="text-align:center; font-size:14px;">${p ? String(p.qtd).padStart(2, '0') : ''}</td>
                    <td style="text-align:right; font-size:14px;">${p ? formatarMoeda(p.total) : ''}</td>
                </tr>`;
        }
    }

    const temItens = os.itensMarcados && os.itensMarcados.length > 0;
    const temObsFicha = os.obsFicha && os.obsFicha.trim() !== '';
    const checklistHtml = (temItens || temObsFicha)
        ? `<div style="margin-top:10px; border:1.5px solid #000; padding:8px;">
            <strong style="font-size:14px;">${os.fichaNome || 'OBSERVAÇÕES DA FICHA'}:</strong>
            ${temItens ? `<ul style="columns:2; list-style:none; padding:4px 0 0; margin:0; font-size:13px; line-height:1.4;">
                ${os.itensMarcados.map(i => `<li>[X] ${i}</li>`).join('')}
            </ul>` : ''}
            ${temObsFicha ? `<p style="margin:6px 0 0; font-size:14px;"><strong>OBS / AVALIAR:</strong> ${os.obsFicha.toUpperCase()}</p>` : ''}
           </div>`
        : '';

    const janela = window.open('', '_blank');

    if (modo === 'oficina') {
        janela.document.write(`
            <html>
            <head>
                <title>OS Oficina - ${os.moto}</title>
                <style>
                    @page { margin: 8mm; }
                    body { font-family: Arial, sans-serif; color: #000; margin: 0; padding: 10px; }
                    .moldura { border: 2px solid #000; padding: 12px; }
                    .cabecalho-oficina { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 8px; }
                    .logo-box { font-weight: 900; font-size: 16px; border: 2px solid #000; padding: 8px 12px; text-align: center; line-height: 1.2; }
                    .titulo-os { text-align: center; flex: 1; }
                    .titulo-os h1 { margin: 0; font-size: 28px; letter-spacing: 1px; }
                    .datas-linha { font-size: 16px; font-weight: bold; margin-top: 6px; }
                    .info-cliente { font-size: 16px; font-weight: bold; padding: 6px 4px; display: flex; justify-content: space-between; border-bottom: 2px solid #000; margin-bottom: 4px; }
                    table { width: 100%; border-collapse: collapse; }
                    th { background: #9ca3af !important; -webkit-print-color-adjust: exact; border: 1.5px solid #000; padding: 6px; font-size: 14px; text-align: left; }
                    td { border: 1.5px solid #000; padding: 3px 8px; }
                    .canhoto { margin-top: 12px; border: 2px solid #000; padding: 12px; display: flex; justify-content: space-between; align-items: center; }
                    .canhoto-campos { font-size: 15px; font-weight: bold; line-height: 2; flex: 1; }
                </style>
            </head>
            <body>
                <div class="moldura">
                    <div class="cabecalho-oficina">
                        <div class="logo-box">PRIME<br>MOTOCENTER</div>
                        <div class="titulo-os">
                            <h1>ORDEM DE SERVIÇO</h1>
                            <div class="datas-linha">
                                INÍCIO: ${os.data} &nbsp;&nbsp;&nbsp;&nbsp; TÉRMINO: ___/___/___
                            </div>
                        </div>
                    </div>

                    <div class="info-cliente">
                        <span>CLIENTE: ${os.cliente.toUpperCase()}</span>
                        <span>MOTO: ${os.moto.toUpperCase()} ${os.placa ? '(' + os.placa + ')' : ''}</span>
                        <span>KM: ${os.km || '______'}</span>
                    </div>
                    ${os.servico ? `<div style="font-size:14px; padding:4px; border-bottom:1.5px solid #000;"><strong>SERVIÇO / QUEIXA:</strong> ${os.servico}</div>` : ''}

                    <table>
                        <thead>
                            <tr>
                                <th style="width:45%;">SERVIÇO / PEÇAS</th>
                                <th style="width:37%;">OBSERVAÇÃO</th>
                                <th style="width:18%; text-align:center;">CHECK LIST</th>
                            </tr>
                        </thead>
                        <tbody>${linhasPecas}</tbody>
                    </table>

                    ${checklistHtml}

                    <div class="canhoto">
                        <div class="canhoto-campos">
                            <div style="font-size:18px; margin-bottom:4px;">ORDEM DE SERVIÇO</div>
                            <div>COLABORADOR: _______________________________</div>
                            <div>MOTO: <u>&nbsp;${os.moto.toUpperCase()}&nbsp;</u> &nbsp;&nbsp; PLACA: <u>&nbsp;${os.placa || '________'}&nbsp;</u></div>
                        </div>
                        <div class="logo-box">PRIME<br>MOTOCENTER</div>
                    </div>
                </div>
                <script>window.onload = function() { window.print(); };<\/script>
            </body>
            </html>
        `);
    } else {
        // VIA CLIENTE / BALCÃO (COM PREÇOS)
        janela.document.write(`
            <html>
            <head>
                <title>Recibo Cliente - ${os.moto}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; color: #000; }
                    .topo { text-align: center; border-bottom: 2px solid #000; padding-bottom: 8px; margin-bottom: 12px; }
                    .topo h1 { margin: 0; font-size: 22px; }
                    .topo p { margin: 3px 0; font-size: 13px; }
                    table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
                    th, td { border: 1.5px solid #000; padding: 6px 8px; font-size: 14px; }
                    th { background: #e5e7eb; }
                    .rodape { margin-top: 22px; display: flex; justify-content: space-between; align-items: flex-end; }
                    .ass { border-top: 1.5px solid #000; width: 220px; text-align: center; padding-top: 4px; font-size: 13px; }
                </style>
            </head>
            <body>
                <div class="topo">
                    <h1>PRIME MOTOCENTER</h1>
                    <p>(15) 99645-9087 / (15) 99766-9885 • @prime_motocenter</p>
                    <strong>COMPROVANTE DE SERVIÇO — VIA CLIENTE</strong>
                </div>
                <table>
                    <tr><td><strong>Data:</strong> ${os.data}</td><td><strong>Veículo:</strong> ${os.moto}</td></tr>
                    <tr><td><strong>Cliente:</strong> ${os.cliente}</td><td><strong>Placa:</strong> ${os.placa || '---'} | <strong>KM:</strong> ${os.km || '---'}</td></tr>
                    <tr><td colspan="2"><strong>Fone:</strong> ${os.telefone || '---'} ${os.servico ? '| <strong>Obs:</strong> ' + os.servico : ''}</td></tr>
                </table>
                <table>
                    <thead>
                        <tr>
                            <th>PEÇAS / SERVIÇOS</th>
                            <th style="width:70px; text-align:center;">UND</th>
                            <th style="width:120px; text-align:right;">TOTAL (R$)</th>
                        </tr>
                    </thead>
                    <tbody>${linhasPecas}</tbody>
                </table>
                ${checklistHtml}
                <div class="rodape">
                    <div class="ass">ASS. CLIENTE</div>
                    <div style="text-align:right; font-size:15px; line-height:1.6;">
                        <div>MÃO DE OBRA: <strong>${formatarMoeda(os.valorMaoObra)}</strong></div>
                        <div>PEÇAS: <strong>${formatarMoeda(os.valorPecas)}</strong></div>
                        <div style="font-size:18px; border-top:2px solid #000; margin-top:4px; padding-top:4px;">
                            TOTAL A PAGAR: <strong>${total}</strong>
                        </div>
                    </div>
                </div>
                <script>window.onload = function() { window.print(); };<\/script>
            </body>
            </html>
        `);
    }
    janela.document.close();
}

    listaOS.innerHTML = filtradas.map(os => {
        const total = formatarMoeda(parseFloat(os.valorPecas) + parseFloat(os.valorMaoObra));
        const classeStatus = os.status === 'Pronta' ? 'pronta' : (os.status === 'Concluída / Paga' ? 'paga' : '');
        return `
            <div class="card-os">
                <div class="card-os-topo">
                    <div>
                        <strong>${os.moto}</strong> ${os.placa ? '• Placa: <strong>' + os.placa + '</strong>' : ''} ${os.km ? '• KM: ' + os.km : ''}<br>
                        <small>Cliente: <strong>${os.cliente}</strong> ${os.telefone ? '| ' + os.telefone : ''} | Data: ${os.data}</small>
                    </div>
                    <div style="text-align:right;">
                        <span class="badge-status ${classeStatus}">${os.status}</span><br>
                        <strong style="font-size:1rem; color:#111827;">${total}</strong> <small>(${os.formaPagamento || 'Pendente'})</small>
                    </div>
                </div>
                ${os.servico ? `<p style="font-size:0.86rem; color:#374151;">${os.servico}</p>` : ''}
                <div class="card-os-acoes">
                    <button type="button" class="btn-acao btn-oficina" onclick="imprimirOS(${os.id}, 'oficina')">🖨️ Via Oficina (Sem Preço)</button>
                    <button type="button" class="btn-acao btn-cliente" onclick="imprimirOS(${os.id}, 'cliente')">🧾 Via Cliente (Com Preço)</button>
                    <button type="button" class="btn-acao btn-whats" onclick="enviarWhatsApp(${os.id})">📱 WhatsApp</button>
                    <button type="button" class="btn-acao btn-editar" onclick="editarOS(${os.id})">✏️ Editar / Fechar</button>
                    <button type="button" class="btn-acao btn-excluir" onclick="excluirOS(${os.id})">🗑️</button>
                </div>
            </div>
        `;
    }).join('');
}

buscaPlaca.addEventListener('input', renderizarOrdens);

// ABA ESTOQUE
document.getElementById('form-estoque').addEventListener('submit', function(e) {
    e.preventDefault();
    const nome = document.getElementById('est-nome').value.trim();
    const preco = converterMoedaParaNumero(document.getElementById('est-preco').value);
    const qtd = parseInt(document.getElementById('est-qtd').value) || 0;
    if (!nome) return;

    const idx = estoque.findIndex(p => p.nome.toLowerCase() === nome.toLowerCase());
    if (idx >= 0) {
        estoque[idx].preco = preco;
        estoque[idx].qtd += qtd;
    } else {
        estoque.push({ nome, preco, qtd });
    }
    salvarTudo();
    this.reset();
    document.getElementById('est-preco').value = 'R$ 0,00';
    renderizarEstoque();
    atualizarDatalistEstoque();
});

function renderizarEstoque() {
    document.getElementById('tbody-estoque').innerHTML = estoque.map((p, i) => `
        <tr>
            <td>${p.nome}</td>
            <td class="direita">${formatarMoeda(p.preco)}</td>
            <td class="centro">${p.qtd}</td>
            <td class="centro"><button type="button" class="btn-acao btn-excluir" onclick="removerPecaEstoque(${i})">X</button></td>
        </tr>
    `).join('');
}

function removerPecaEstoque(idx) {
    estoque.splice(idx, 1);
    salvarTudo();
    renderizarEstoque();
    atualizarDatalistEstoque();
}

// ABA CAIXA DO RICK
document.getElementById('form-caixa').addEventListener('submit', function(e) {
    e.preventDefault();
    const tipo = document.getElementById('cx-tipo').value;
    const desc = document.getElementById('cx-desc').value.trim();
    const valor = converterMoedaParaNumero(document.getElementById('cx-valor').value);
    const forma = document.getElementById('cx-forma').value;
    if (!desc || valor <= 0) return alert('Informe descrição e valor.');

    caixa.unshift({ id: Date.now(), data: new Date().toLocaleDateString('pt-BR'), tipo, desc, forma, valor });
    salvarTudo();
    this.reset();
    document.getElementById('cx-valor').value = 'R$ 0,00';
    renderizarCaixa();
});

function renderizarCaixa() {
    let entradas = 0, saidas = 0;
    caixa.forEach(c => { if (c.tipo === 'entrada') entradas += c.valor; else saidas += c.valor; });
    document.getElementById('kpi-entradas').innerText = formatarMoeda(entradas);
    document.getElementById('kpi-saidas').innerText = formatarMoeda(saidas);
    document.getElementById('kpi-saldo').innerText = formatarMoeda(entradas - saidas);

    document.getElementById('tbody-caixa').innerHTML = caixa.map((c, i) => `
        <tr>
            <td>${c.data}</td>
            <td>${c.tipo === 'entrada' ? '🟢 Entrada' : '🔴 Saída'}</td>
            <td>${c.desc}</td>
            <td>${c.forma}</td>
            <td class="direita" style="color:${c.tipo === 'entrada' ? '#16a34a' : '#dc2626'}; font-weight:bold;">
                ${c.tipo === 'entrada' ? '+' : '-'} ${formatarMoeda(c.valor)}
            </td>
            <td class="centro"><button type="button" class="btn-acao btn-excluir" onclick="removerLancamentoCaixa(${i})">X</button></td>
        </tr>
    `).join('');
}

function removerLancamentoCaixa(idx) {
    caixa.splice(idx, 1);
    salvarTudo();
    renderizarCaixa();
}

// BACKUP & RESTAURAÇÃO COMPLETA
document.getElementById('btn-exportar').addEventListener('click', function() {
    const dados = JSON.stringify({ ordens, estoque, caixa }, null, 2);
    const blob = new Blob([dados], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `backup_PrimeMotoCenter_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
});

document.getElementById('input-importar').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
        try {
            const dados = JSON.parse(ev.target.result);
            if (Array.isArray(dados)) { ordens = dados; }
            else {
                if (dados.ordens) ordens = dados.ordens;
                if (dados.estoque) estoque = dados.estoque;
                if (dados.caixa) caixa = dados.caixa;
            }
            salvarTudo();
            renderizarOrdens();
            atualizarDatalistEstoque();
            alert('Backup restaurado com sucesso!');
        } catch { alert('Arquivo inválido.'); }
    };
    reader.readAsText(file);
});

// INICIALIZAR TELA
atualizarDatalistEstoque();
renderizarOrdens();
