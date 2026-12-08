const SUPABASE_URL = 'https://lbfhpkgfzxonnukfdpyd.supabase.co';
const SUPABASE_KEY = 'sb_publishable_9b6UcHwrqPKuICVF-Udpdg_upoYDLDq';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
const buscaPlaca = document.getElementById('buscaPlaca');
const inputTelefone = document.getElementById('telefone');
const inputPlaca = document.getElementById('placa');
const seletorFicha = document.getElementById('seletor-ficha');
const areaChecklist = document.getElementById('area-checklist-dinamico');

let ordens = [];
let estoque = [];

function trocarAba(aba) {
    document.getElementById('secao-os').classList.toggle('oculto', aba !== 'os');
    document.getElementById('secao-estoque').classList.toggle('oculto', aba !== 'estoque');
    document.getElementById('tab-os').classList.toggle('ativa', aba === 'os');
    document.getElementById('tab-estoque').classList.toggle('ativa', aba === 'estoque');
    if (aba === 'estoque') carregarEstoque();
}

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
    renderizarChecklistFormulario(this.value, []);
});

function renderizarChecklistFormulario(chave, itensMarcados = [], obsTexto = '') {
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
            const marcado = itensMarcados.includes(item) ? 'checked' : '';
            html += `<label class="item-check"><input type="checkbox" name="item-checklist" value="${item}" ${marcado}><span>${item}</span></label>`;
        });
        html += `</div>`;
    });

    html += `</div>`;
    html += `<div class="obs-checklist"><label for="obs-ficha">Outras Pecas / Observacoes da Ficha:</label><input type="text" id="obs-ficha" value="${obsTexto}" placeholder="Digite pecas extras ou observacoes desta moto..."></div>`;

    if (ficha.nota) {
        html += `<p class="obs-nota">${ficha.nota}</p>`;
    }

    areaChecklist.innerHTML = html;
    areaChecklist.classList.remove('oculto');
}

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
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

async function adicionarPecaNaOS() {
    const inputBusca = document.getElementById('busca-peca-os');
    const termo = (inputBusca.value || '').trim().toLowerCase();
    const qtd = parseInt(document.getElementById('qtd-peca-os').value) || 1;
    if (!termo) return alert('Digite ou selecione uma peça ou óleo do estoque primeiro.');

    const prod = estoque.find(p => {
        const valorFinal = p.preco_venda || p.preco_custo;
        const rotulo = `${p.descricao} [${p.codigo_fornecedor}] (${p.quantidade_atual} un - ${formatarMoeda(valorFinal)})`.toLowerCase();
        return rotulo === termo || p.descricao.toLowerCase().includes(termo) || (p.codigo_fornecedor || '').toLowerCase() === termo;
    });

    if (!prod) return alert('Item não encontrado no estoque. Selecione uma opção da lista.');
    if (prod.quantidade_atual < qtd) return alert(`Estoque insuficiente! Disponível: ${prod.quantidade_atual}`);

    const precoUnitario = parseFloat(prod.preco_venda || prod.preco_custo);
    const subtotal = precoUnitario * qtd;
    const atualPecas = converterMoedaParaNumero(document.getElementById('valorPecas').value);
    document.getElementById('valorPecas').value = formatarMoeda(atualPecas + subtotal);

    const campoServ = document.getElementById('servico');
    const textoAdd = `${qtd}x ${prod.descricao}`;
    campoServ.value = campoServ.value ? `${campoServ.value} | ${textoAdd}` : textoAdd;

    inputBusca.value = '';
    document.getElementById('qtd-peca-os').value = '1';

    await db.from('produtos_estoque').update({ quantidade_atual: prod.quantidade_atual - qtd }).eq('id_produto', prod.id_produto);
    carregarEstoque();
}

async function carregarOrdens() {
    const { data, error } = await db
        .from('ordens_servico')
        .select('*, motos(modelo, placa, km_atual, clientes(nome, telefone))')
        .order('id_os', { ascending: false });

    if (error) {
        listaOS.innerHTML = '<p style="color:#dc2626;text-align:center;">Erro ao conectar na nuvem.</p>';
        return;
    }
    ordens = data || [];
    renderizarOrdens(buscaPlaca.value);
}

function renderizarOrdens(filtro = '') {
    listaOS.innerHTML = '';
    const filtradas = ordens.filter(os => {
        const placa = os.motos?.placa || '';
        const cliente = os.motos?.clientes?.nome || '';
        return placa.toLowerCase().includes(filtro.toLowerCase()) || cliente.toLowerCase().includes(filtro.toLowerCase());
    });

    if (filtradas.length === 0) {
        listaOS.innerHTML = '<p style="color:#6b7280;text-align:center;padding:20px;">Nenhuma ordem de servico na nuvem.</p>';
        return;
    }

    filtradas.forEach(os => {
        const total = parseFloat(os.valor_pecas) + parseFloat(os.valor_mao_obra);
        const motoNome = os.motos?.modelo || 'Moto';
        const placa = os.motos?.placa || '';
        const cliente = os.motos?.clientes?.nome || 'Cliente';
        const telefone = os.motos?.clientes?.telefone || '';
        const itens = os.itens_checklist ? os.itens_checklist.split(' | ') : [];
        const dataFmt = new Date(os.data_abertura).toLocaleDateString('pt-BR');

        const div = document.createElement('div');
        div.className = `item-os status-${os.status.replace(/\s+/g, '')}`;
        div.innerHTML = `
            <div class="info-os">
                <h3>${motoNome} <span class="placa-badge">${placa}</span></h3>
                <p><strong>Cliente:</strong> ${cliente} | <strong>Tel:</strong> ${telefone}</p>
                <p><strong>Servico:</strong> ${os.descricao_servico}</p>
                ${os.ficha_checklist ? `<span class="ficha-badge">Ficha: ${os.ficha_checklist} (${itens.length} itens)</span>` : ''}
                <p><small>Pecas: ${formatarMoeda(os.valor_pecas)} + Mao de Obra: ${formatarMoeda(os.valor_mao_obra)} | Data: ${dataFmt}</small></p>
            </div>
            <div class="acoes-os">
                <span class="valor-total">${formatarMoeda(total)}</span>
                <div class="botoes-linha">
                    <select onchange="alterarStatus(${os.id_os}, this.value)">
                        <option value="Orçamento" ${os.status === 'Orçamento' ? 'selected' : ''}>Orçamento</option>
                        <option value="Em Manutenção" ${os.status === 'Em Manutenção' ? 'selected' : ''}>Em Manutenção</option>
                        <option value="Pronta" ${os.status === 'Pronta' ? 'selected' : ''}>Pronta</option>
                    </select>
                    <button class="btn-baixa" onclick="editarOS(${os.id_os})">Editar</button>
                    <button class="btn-print" onclick="imprimirOficina(${os.id_os})">OS Oficina</button>
                    <button class="btn-print" onclick="imprimirCliente(${os.id_os})">OS Cliente</button>
                    <button class="btn-whats" onclick="enviarWhatsApp(${os.id_os})">WhatsApp</button>
                    <button class="btn-excluir" onclick="excluirOS(${os.id_os})">Excluir</button>
                </div>
            </div>
        `;
        listaOS.appendChild(div);
    });
}
function editarOS(id) {
    const os = ordens.find(item => item.id_os === id);
    if (!os) return;

    document.getElementById('edit-os-id').value = os.id_os;
    document.getElementById('cliente').value = os.motos?.clientes?.nome || '';
    document.getElementById('telefone').value = os.motos?.clientes?.telefone || '';
    document.getElementById('moto').value = os.motos?.modelo || '';
    document.getElementById('placa').value = os.motos?.placa || '';
    document.getElementById('km').value = os.motos?.km_atual || '';
    document.getElementById('servico').value = os.descricao_servico || '';
    document.getElementById('valorPecas').value = formatarMoeda(os.valor_pecas);
    document.getElementById('valorMaoObra').value = formatarMoeda(os.valor_mao_obra);
    document.getElementById('status').value = os.status;

    const chaveEncontrada = Object.keys(FICHAS_TECNICAS).find(k => FICHAS_TECNICAS[k].titulo === os.ficha_checklist) || '';
    seletorFicha.value = chaveEncontrada;
    const itensMarcados = os.itens_checklist ? os.itens_checklist.split(' | ') : [];
    renderizarChecklistFormulario(chaveEncontrada, itensMarcados, os.observacoes_ficha || '');

    document.getElementById('titulo-form-os').textContent = 'Editando Ordem de Servico #' + os.id_os;
    document.getElementById('btn-submit-os').textContent = 'Salvar Alteracoes da OS';
    document.getElementById('btn-cancelar-edicao').classList.remove('oculto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelarEdicaoOS() {
    document.getElementById('edit-os-id').value = '';
    formOS.reset();
    areaChecklist.innerHTML = '';
    areaChecklist.classList.add('oculto');
    document.getElementById('valorPecas').value = 'R$ 0,00';
    document.getElementById('valorMaoObra').value = 'R$ 0,00';
    document.getElementById('titulo-form-os').textContent = 'Nova Ordem de Servico (OS)';
    document.getElementById('btn-submit-os').textContent = '+ Registrar Ordem de Servico na Nuvem';
    document.getElementById('btn-cancelar-edicao').classList.add('oculto');
}

formOS.addEventListener('submit', async function(e) {
    e.preventDefault();
    const editId = document.getElementById('edit-os-id').value;
    const chaveFicha = seletorFicha.value;
    const fichaNome = chaveFicha ? FICHAS_TECNICAS[chaveFicha].titulo : '';
    const itensMarcados = Array.from(document.querySelectorAll('input[name="item-checklist"]:checked')).map(cb => cb.value);
    const obsFichaEl = document.getElementById('obs-ficha');
    const obsFicha = obsFichaEl ? obsFichaEl.value : '';

    const nomeCliente = document.getElementById('cliente').value;
    const telCliente = document.getElementById('telefone').value;
    const modeloMoto = document.getElementById('moto').value;
    const placaMoto = document.getElementById('placa').value.toUpperCase();
    const kmAtual = parseInt(document.getElementById('km').value) || null;

    if (editId) {
        const osAtual = ordens.find(item => item.id_os == editId);
        if (osAtual && osAtual.motos) {
            await db.from('motos').update({ modelo: modeloMoto, placa: placaMoto, km_atual: kmAtual }).eq('id_moto', osAtual.id_moto);
            if (osAtual.motos.id_cliente) {
                await db.from('clientes').update({ nome: nomeCliente, telefone: telCliente }).eq('id_cliente', osAtual.motos.id_cliente);
            }
        }
        const { error } = await db.from('ordens_servico').update({
            descricao_servico: document.getElementById('servico').value,
            ficha_checklist: fichaNome,
            itens_checklist: itensMarcados.join(' | '),
            observacoes_ficha: obsFicha,
            valor_pecas: converterMoedaParaNumero(document.getElementById('valorPecas').value),
            valor_mao_obra: converterMoedaParaNumero(document.getElementById('valorMaoObra').value),
            status: document.getElementById('status').value
        }).eq('id_os', editId);

        if (error) return alert('Erro ao atualizar OS: ' + error.message);
        cancelarEdicaoOS();
        carregarOrdens();
        return;
    }

    const { data: cliData, error: cliErr } = await db.from('clientes').insert([{ nome: nomeCliente, telefone: telCliente }]).select().single();
    if (cliErr) return alert('Erro ao salvar cliente: ' + cliErr.message);

    let motoId;
    const { data: motoExistente } = await db.from('motos').select('id_moto').eq('placa', placaMoto).maybeSingle();
    if (motoExistente) {
        motoId = motoExistente.id_moto;
        await db.from('motos').update({ km_atual: kmAtual }).eq('id_moto', motoId);
    } else {
        const { data: motoNova, error: motoErr } = await db.from('motos').insert([{ id_cliente: cliData.id_cliente, modelo: modeloMoto, placa: placaMoto, km_atual: kmAtual }]).select().single();
        if (motoErr) return alert('Erro ao salvar moto: ' + motoErr.message);
        motoId = motoNova.id_moto;
    }

    const { error: osErr } = await db.from('ordens_servico').insert([{
        id_moto: motoId,
        descricao_servico: document.getElementById('servico').value,
        ficha_checklist: fichaNome,
        itens_checklist: itensMarcados.join(' | '),
        observacoes_ficha: obsFicha,
        valor_pecas: converterMoedaParaNumero(document.getElementById('valorPecas').value),
        valor_mao_obra: converterMoedaParaNumero(document.getElementById('valorMaoObra').value),
        status: document.getElementById('status').value
    }]);

    if (osErr) return alert('Erro ao salvar OS: ' + osErr.message);
    cancelarEdicaoOS();
    carregarOrdens();
});

async function alterarStatus(id, novoStatus) {
    await db.from('ordens_servico').update({ status: novoStatus }).eq('id_os', id);
    carregarOrdens();
}

async function excluirOS(id) {
    if (confirm('Deseja realmente excluir esta Ordem de Servico da nuvem?')) {
        await db.from('ordens_servico').delete().eq('id_os', id);
        carregarOrdens();
    }
}

function enviarWhatsApp(id) {
    const os = ordens.find(item => item.id_os === id);
    if (!os) return;
    const total = formatarMoeda(parseFloat(os.valor_pecas) + parseFloat(os.valor_mao_obra));
    const telLimpo = (os.motos?.clientes?.telefone || '').replace(/\D/g, '');
    const itens = os.itens_checklist ? os.itens_checklist.split(' | ') : [];

    let msg = `Ola *${os.motos?.clientes?.nome}*, tudo bem? Aqui e da *Prime Moto Center*!\n\n`;
    msg += `Moto: *${os.motos?.modelo}* (Placa: *${os.motos?.placa}*)\n`;
    msg += `Status: *${os.status}*\n`;
    msg += `Servico: ${os.descricao_servico}\n`;

    if (os.ficha_checklist && itens.length > 0) {
        msg += `\n*${os.ficha_checklist}:*\n`;
        itens.forEach(i => { msg += `- ${i}\n`; });
    }
    msg += `\n*Valor Total:* ${total}`;

    const linkFinal = 'https://wa.me/55' + telLimpo + '?text=' + encodeURIComponent(msg);
    window.open(linkFinal, '_blank');
}

// IMPRESSAO 1: FOLHA DE BANCADA SEM VALORES + CANHOTO (IGUAL A PASTINHA VERMELHA)
function imprimirOficina(id) {
    const os = ordens.find(item => item.id_os === id);
    if (!os) return;
    const dataFmt = new Date(os.data_abertura).toLocaleDateString('pt-BR');
    const itens = os.itens_checklist ? os.itens_checklist.split(' | ') : [];
    const itensHtml = itens.length > 0 ? itens.map(i => `<div>[X] ${i}</div>`).join('') : '<div>Nenhum item de checklist marcado.</div>';

    let linhasTabela = `<tr><td>${os.descricao_servico}</td><td></td><td>[  ]</td></tr>`;
    for (let i = 0; i < 11; i++) {
        linhasTabela += `<tr><td>&nbsp;</td><td></td><td></td></tr>`;
    }

    const w = window.open('', '_blank');
    w.document.write(`
        <html><head><title>OS Oficina - ${os.motos?.placa}</title>
        <style>
            body { font-family: Arial, sans-serif; padding: 18px; color: #000; font-size: 13px; }
            .box { border: 2px solid #000; padding: 10px; margin-bottom: 10px; }
            .topo { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #000; padding-bottom: 8px; margin-bottom: 8px; }
            .logo-box { border: 2px solid #000; padding: 8px 14px; font-weight: bold; text-align: center; font-size: 14px; }
            table { width: 100%; border-collapse: collapse; margin-top: 8px; }
            th, td { border: 1px solid #000; padding: 6px; text-align: left; }
            th { background: #e5e7eb; font-size: 12px; }
            .check-grid { columns: 2; font-size: 12px; margin-top: 6px; }
            .canhoto { border: 2px dashed #000; padding: 12px; margin-top: 16px; display: flex; justify-content: space-between; align-items: center; }
        </style></head><body>
        <div class="box">
            <div class="topo">
                <div class="logo-box">PRIME<br>MOTOCENTER</div>
                <div style="text-align:center;">
                    <strong style="font-size:18px;">ORDEM DE SERVICO</strong><br>
                    INICIO: ${dataFmt} &nbsp;&nbsp; TERMINO: ____/____/______
                </div>
                <div><strong>KM:</strong> ${os.motos?.km_atual || '________'}</div>
            </div>
            <div>
                <strong>CLIENTE:</strong> ${os.motos?.clientes?.nome} &nbsp;&nbsp;|&nbsp;&nbsp;
                <strong>MOTO:</strong> ${os.motos?.modelo} (${os.motos?.placa})
            </div>
            <table>
                <thead><tr><th style="width:50%;">SERVICO / PECAS</th><th style="width:38%;">OBSERVACAO</th><th style="width:12%;">CHECK LIST</th></tr></thead>
                <tbody>${linhasTabela}</tbody>
            </table>
        </div>
        <div class="box">
            <strong>${os.ficha_checklist || 'Checklist Tecnico'}:</strong>
            <div class="check-grid">${itensHtml}</div>
            <p style="margin-top:8px;border-top:1px solid #000;padding-top:6px;"><strong>OBS / AVALIAR:</strong> ${os.observacoes_ficha || ''}</p>
        </div>
        <div class="canhoto">
            <div>
                <strong>ORDEM DE SERVICO</strong><br><br>
                COLABORADOR: ___________________________<br><br>
                MOTO: <strong>${os.motos?.modelo}</strong> &nbsp;&nbsp; PLACA: <strong>${os.motos?.placa}</strong>
            </div>
            <div class="logo-box">PRIME<br>MOTOCENTER</div>
        </div>
        <script>window.print();<\/script>
        </body></html>
    `);
    w.document.close();
}

function imprimirCliente(id) {
    const os = ordens.find(item => item.id_os === id);
    if (!os) return;
    const total = formatarMoeda(parseFloat(os.valor_pecas) + parseFloat(os.valor_mao_obra));
    const itens = os.itens_checklist ? os.itens_checklist.split(' | ') : [];
    const itensHtml = itens.length > 0 ? itens.map(i => `<li>[X] ${i}</li>`).join('') : '<li>Nenhum item especifico.</li>';

    const w = window.open('', '_blank');
    w.document.write(`<html><head><title>Orcamento ${os.motos?.placa}</title><style>body{font-family:Arial;padding:20px}ul{columns:2;list-style:none;padding:0}li{padding:4px 0;border-bottom:1px solid #eee}</style></head><body><h2>PRIME MOTO CENTER - ORCAMENTO / OS</h2><p><strong>Cliente:</strong> ${os.motos?.clientes?.nome} | <strong>Tel:</strong> ${os.motos?.clientes?.telefone}<br><strong>Moto:</strong> ${os.motos?.modelo} (${os.motos?.placa}) | <strong>Status:</strong> ${os.status}</p><p><strong>Descricao:</strong> ${os.descricao_servico}</p><h3>${os.ficha_checklist || 'Checklist'}</h3><ul>${itensHtml}</ul><p><strong>Obs:</strong> ${os.observacoes_ficha || '-'}</p><hr><p>Pecas: ${formatarMoeda(os.valor_pecas)} | Mao de Obra: ${formatarMoeda(os.valor_mao_obra)}</p><h3>TOTAL: ${total}</h3><script>window.print();<\/script></body></html>`);
    w.document.close();
}

buscaPlaca.addEventListener('input', () => renderizarOrdens(buscaPlaca.value));

async function carregarEstoque() {
    const { data, error } = await db.from('produtos_estoque').select('*').order('descricao', { ascending: true });
    if (error) return;
    estoque = data || [];
    renderizarEstoque(document.getElementById('buscaProduto').value);

    const listaDatalist = document.getElementById('lista-pecas-os');
    if (listaDatalist) {
        listaDatalist.innerHTML = '';
        estoque.forEach(p => {
            const valorFinal = p.preco_venda || p.preco_custo;
            listaDatalist.innerHTML += `<option value="${p.descricao} [${p.codigo_fornecedor}] (${p.quantidade_atual} un - ${formatarMoeda(valorFinal)})"></option>`;
        });
    }

}

function renderizarEstoque(filtro = '') {
    const lista = document.getElementById('lista-estoque');
    lista.innerHTML = '';
    const filtrados = estoque.filter(p => p.descricao.toLowerCase().includes(filtro.toLowerCase()) || (p.marca || '').toLowerCase().includes(filtro.toLowerCase()));
    filtrados.forEach(p => {
        const valorFinal = p.preco_venda || p.preco_custo;
        const div = document.createElement('div');
        div.className = 'item-os';
        div.innerHTML = `
            <div class="info-os">
                <h3>${p.descricao} <span class="placa-badge">${p.codigo_fornecedor}</span></h3>
                <p><strong>Marca:</strong> ${p.marca || '-'} | <strong>Qtd:</strong> ${p.quantidade_atual} un | <strong>Custo:</strong> ${formatarMoeda(p.preco_custo)} | <strong>Venda:</strong> <span style="color:#16a34a;font-weight:bold;">${formatarMoeda(valorFinal)}</span></p>
            </div>
            <div class="acoes-os">
                <button class="btn-mini" onclick="darBaixaEstoque(${p.id_produto}, ${p.quantidade_atual})">-1 Baixa</button>
            </div>
        `;
        lista.appendChild(div);
    });
}

async function darBaixaEstoque(id, qtdAtual) {
    if (qtdAtual <= 0) return alert('Produto zerado no estoque!');
    await db.from('produtos_estoque').update({ quantidade_atual: qtdAtual - 1 }).eq('id_produto', id);
    carregarEstoque();
}

function calcularPrecoVendaAutomatico() {
    const custo = converterMoedaParaNumero(document.getElementById('custoProduto').value);
    const margem = parseFloat(document.getElementById('margemProduto').value) || 0;
    const venda = custo * (1 + margem / 100);
    document.getElementById('vendaProduto').value = formatarMoeda(venda);
}

document.getElementById('custoProduto').addEventListener('input', calcularPrecoVendaAutomatico);
document.getElementById('margemProduto').addEventListener('input', calcularPrecoVendaAutomatico);

document.getElementById('form-produto').addEventListener('submit', async function(e) {
    e.preventDefault();
    const { error } = await db.from('produtos_estoque').insert([{
        codigo_fornecedor: document.getElementById('codProduto').value.toUpperCase(),
        descricao: document.getElementById('descProduto').value.toUpperCase(),
        marca: document.getElementById('marcaProduto').value.toUpperCase(),
        quantidade_atual: parseInt(document.getElementById('qtdProduto').value),
        preco_custo: converterMoedaParaNumero(document.getElementById('custoProduto').value),
        preco_venda: converterMoedaParaNumero(document.getElementById('vendaProduto').value)
    }]);
    if (error) return alert('Erro ao salvar produto: ' + error.message);
    this.reset();
    document.getElementById('custoProduto').value = 'R$ 0,00';
    document.getElementById('margemProduto').value = '50';
    document.getElementById('vendaProduto').value = 'R$ 0,00';
    carregarEstoque();
});

document.getElementById('buscaProduto').addEventListener('input', (e) => renderizarEstoque(e.target.value));

carregarOrdens();
carregarEstoque();
