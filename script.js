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

seletorFicha.addEventListener('change', function() {
    const chave = this.value;
    if (!chave || !FICHAS_TECNICAS[chave]) {
        areaChecklist.innerHTML = '';
        areaChecklist.classList.add('oculto');
        return;
    }

    const ficha = FICHAS_TECNICAS[chave];
    let html = `<div class="procedimento-banner"><strong>${ficha.titulo}:</strong> ${ficha.aviso}</div>`;
    html += `<div class="checklist-colunas">`;

    ficha.grupos.forEach(grupo => {
        html += `<div class="checklist-grupo"><h4>${grupo.nome}</h4>`;
        grupo.itens.forEach(item => {
            html += `<label class="item-check"><input type="checkbox" name="item-checklist" value="${item}"><span>${item}</span></label>`;
        });
        html += `</div>`;
    });

    html += `</div>`;
    html += `<div class="obs-checklist"><label for="obs-ficha">Outras Pecas / Observacoes da Ficha:</label><input type="text" id="obs-ficha" placeholder="Digite pecas extras ou observacoes desta moto..."></div>`;

    if (ficha.nota) {
        html += `<p class="obs-nota">${ficha.nota}</p>`;
    }

    areaChecklist.innerHTML = html;
    areaChecklist.classList.remove('oculto');
});

let ordens = JSON.parse(localStorage.getItem('primeMoto_OS')) || [];

function salvarNoNavegador() {
    localStorage.setItem('primeMoto_OS', JSON.stringify(ordens));
}

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function aplicarMascaraMoeda(input) {
    let valor = input.value.replace(/\D/g, '');
    valor = (Number(valor) / 100).toFixed(2);
    input.value = Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function converterMoedaParaNumero(textoMoeda) {
    if (!textoMoeda) return 0;
    const limpo = textoMoeda.replace(/[R$\s.]/g, '').replace(',', '.');
    return parseFloat(limpo) || 0;
}

document.querySelectorAll('.campo-moeda').forEach(campo => {
    campo.addEventListener('input', function() {
        aplicarMascaraMoeda(this);
    });
    campo.addEventListener('click', function() {
        const len = this.value.length;
        this.setSelectionRange(len, len);
    });
});

inputTelefone.addEventListener('input', function() {
    let v = this.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    if (v.length > 6) {
        this.value = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
    } else if (v.length > 2) {
        this.value = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    } else if (v.length > 0) {
        this.value = `(${v}`;
    }
});

inputPlaca.addEventListener('input', function() {
    this.value = this.value.toUpperCase();
});

function enviarWhatsApp(id) {
    const os = ordens.find(item => item.id === id);
    if (!os) return;

    const total = formatarMoeda(parseFloat(os.valorPecas) + parseFloat(os.valorMaoObra));
    const telLimpo = os.telefone.replace(/\D/g, '');

    let mensagem = `Ola *${os.cliente}*, tudo bem? Aqui e da *Prime Moto Center*!\n\n`;
    mensagem += `Resumo da sua *${os.moto}* (Placa: *${os.placa}*):\n`;
    mensagem += `Status: *${os.status}*\n`;
    mensagem += `Servico: ${os.servico}\n`;

    if (os.fichaNome && os.itensMarcados && os.itensMarcados.length > 0) {
        mensagem += `\n*${os.fichaNome}:*\n`;
        os.itensMarcados.forEach(item => {
            mensagem += `- ${item}\n`;
        });
        if (os.obsFicha) {
            mensagem += `Obs: ${os.obsFicha}\n`;
        }
    }

    mensagem += `\n*Valor Total:* ${total}\n\n`;
    mensagem += os.status === 'Pronta'
        ? `Sua moto ja esta *pronta para retirada*! Qualquer duvida estamos a disposicao.`
        : `Qualquer duvida sobre o orcamento ou servico, e so responder por aqui!`;

    const url = `https://wa.me{telLimpo}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
}

function imprimirFicha(id) {
    const os = ordens.find(item => item.id === id);
    if (!os) return;

    const total = formatarMoeda(parseFloat(os.valorPecas) + parseFloat(os.valorMaoObra));
    const itensHtml = (os.itensMarcados && os.itensMarcados.length > 0)
        ? os.itensMarcados.map(i => `<li>[X] ${i}</li>`).join('')
        : '<li>Nenhum item especifico marcado no checklist.</li>';

    const janelaPrint = window.open('', '_blank');
    janelaPrint.document.write(`
        <html>
        <head>
            <title>OS - ${os.placa} - Prime Moto Center</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 24px; color: #111; }
                .cabecalho { border-bottom: 2px solid #111; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; }
                .dados { background: #f3f4f6; padding: 12px; border-radius: 6px; margin-bottom: 16px; line-height: 1.6; }
                ul { columns: 2; list-style: none; padding: 0; }
                li { padding: 4px 0; border-bottom: 1px solid #eee; font-size: 13px; }
                .valores { margin-top: 20px; border-top: 2px solid #111; padding-top: 10px; text-align: right; font-size: 16px; }
            </style>
        </head>
        <body>
            <div class="cabecalho">
                <div><strong>PRIME MOTO CENTER</strong><br><small>Tel: (15) 99645-9907 | (15) 99714-9585</small></div>
                <div style="text-align:right;"><strong>ORDEM DE SERVICO</strong><br><small>Data: ${os.data}</small></div>
            </div>
            <div class="dados">
                <strong>Cliente:</strong> ${os.cliente} | <strong>Telefone:</strong> ${os.telefone}<br>
                <strong>Moto:</strong> ${os.moto} | <strong>Placa:</strong> ${os.placa} | <strong>Status:</strong> ${os.status}<br>
                <strong>Descricao Geral:</strong> ${os.servico}
            </div>
            <h3>${os.fichaNome || 'Checklist Tecnico'}</h3>
            <ul>${itensHtml}</ul>
            ${os.obsFicha ? `<p><strong>Observacoes / Extras:</strong> ${os.obsFicha}</p>` : ''}
            <div class="valores">
                Pecas: ${formatarMoeda(parseFloat(os.valorPecas))} | Mao de Obra: ${formatarMoeda(parseFloat(os.valorMaoObra))}<br>
                <strong>TOTAL: ${total}</strong>
            </div>
            <script>window.print();<\/script>
        </body>
        </html>
    `);
    janelaPrint.document.close();
}

function renderizarOrdens(filtro = '') {
    listaOS.innerHTML = '';

    const ordensFiltradas = ordens.filter(os =>
        os.placa.toLowerCase().includes(filtro.toLowerCase()) ||
        os.cliente.toLowerCase().includes(filtro.toLowerCase())
    );

    if (ordensFiltradas.length === 0) {
        listaOS.innerHTML = '<p style="color: #6b7280; text-align: center; padding: 20px;">Nenhuma ordem de servico encontrada.</p>';
        return;
    }

    ordensFiltradas.forEach((os) => {
        const total = parseFloat(os.valorPecas) + parseFloat(os.valorMaoObra);
        const qtdItens = os.itensMarcados ? os.itensMarcados.length : 0;

        const div = document.createElement('div');
        div.className = `item-os status-${os.status.replace(/\s+/g, '')}`;

        div.innerHTML = `
            <div class="info-os">
                <h3>${os.moto} <span class="placa-badge">${os.placa.toUpperCase()}</span></h3>
                <p><strong>Cliente:</strong> ${os.cliente} | <strong>Tel:</strong> ${os.telefone}</p>
                <p><strong>Servico:</strong> ${os.servico}</p>
                ${os.fichaNome ? `<span class="ficha-badge">Ficha: ${os.fichaNome} (${qtdItens} itens marcados)</span>` : ''}
                <p><small>Pecas: ${formatarMoeda(parseFloat(os.valorPecas))} + Mao de Obra: ${formatarMoeda(parseFloat(os.valorMaoObra))} | Data: ${os.data}</small></p>
            </div>
            <div class="acoes-os">
                <span class="valor-total">${formatarMoeda(total)}</span>
                <div class="botoes-linha">
                    <select onchange="alterarStatus(${os.id}, this.value)">
                        <option value="Orçamento" ${os.status === 'Orçamento' ? 'selected' : ''}>Orçamento</option>
                        <option value="Em Manutenção" ${os.status === 'Em Manutenção' ? 'selected' : ''}>Em Manutenção</option>
                        <option value="Pronta" ${os.status === 'Pronta' ? 'selected' : ''}>Pronta</option>
                    </select>
                    <button class="btn-print" onclick="imprimirFicha(${os.id})">Imprimir</button>
                    <button class="btn-whats" onclick="enviarWhatsApp(${os.id})">WhatsApp</button>
                    <button class="btn-excluir" onclick="excluirOS(${os.id})">Excluir</button>
                </div>
            </div>
        `;
        listaOS.appendChild(div);
    });
}

formOS.addEventListener('submit', function(e) {
    e.preventDefault();

    const chaveFicha = seletorFicha.value;
    const fichaNome = chaveFicha ? FICHAS_TECNICAS[chaveFicha].titulo : '';
    const itensMarcados = Array.from(document.querySelectorAll('input[name="item-checklist"]:checked')).map(cb => cb.value);
    const obsFichaEl = document.getElementById('obs-ficha');
    const obsFicha = obsFichaEl ? obsFichaEl.value : '';

    const novaOS = {
        id: Date.now(),
        cliente: document.getElementById('cliente').value,
        telefone: document.getElementById('telefone').value,
        moto: document.getElementById('moto').value,
        placa: document.getElementById('placa').value.toUpperCase(),
        servico: document.getElementById('servico').value,
        fichaNome,
        itensMarcados,
        obsFicha,
        valorPecas: converterMoedaParaNumero(document.getElementById('valorPecas').value),
        valorMaoObra: converterMoedaParaNumero(document.getElementById('valorMaoObra').value),
        status: document.getElementById('status').value,
        data: new Date().toLocaleDateString('pt-BR')
    };

    ordens.unshift(novaOS);
    salvarNoNavegador();
    renderizarOrdens();
    formOS.reset();
    areaChecklist.innerHTML = '';
    areaChecklist.classList.add('oculto');
    document.getElementById('valorPecas').value = 'R$ 0,00';
    document.getElementById('valorMaoObra').value = 'R$ 0,00';
});

function alterarStatus(id, novoStatus) {
    const index = ordens.findIndex(os => os.id === id);
    if (index !== -1) {
        ordens[index].status = novoStatus;
        salvarNoNavegador();
        renderizarOrdens(buscaPlaca.value);
    }
}

function excluirOS(id) {
    if (confirm('Deseja realmente excluir esta Ordem de Servico?')) {
        ordens = ordens.filter(os => os.id !== id);
        salvarNoNavegador();
        renderizarOrdens(buscaPlaca.value);
    }
}

buscaPlaca.addEventListener('input', function() {
    renderizarOrdens(this.value);
});

document.getElementById('btn-exportar').addEventListener('click', function() {
    const dadosStr = JSON.stringify(ordens, null, 2);
    const blob = new Blob([dadosStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-primemotocenter-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
});

document.getElementById('input-importar').addEventListener('change', function(e) {
    const arquivo = e.target.files[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = function(evento) {
        try {
            const dadosImportados = JSON.parse(evento.target.result);
            if (Array.isArray(dadosImportados)) {
                ordens = dadosImportados;
                salvarNoNavegador();
                renderizarOrdens();
                alert('Backup restaurado com sucesso!');
            }
        } catch (err) {
            alert('Arquivo de backup invalido.');
        }
    };
    leitor.readAsText(arquivo);
});

renderizarOrdens();
