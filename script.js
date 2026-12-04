const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
const buscaPlaca = document.getElementById('buscaPlaca');
const inputTelefone = document.getElementById('telefone');
const inputPlaca = document.getElementById('placa');

let ordens = JSON.parse(localStorage.getItem('primeMoto_OS')) || [];

function salvarNoNavegador() {
    localStorage.setItem('primeMoto_OS', JSON.stringify(ordens));
}

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Máscara de Moeda Brasileira (digita direto sem precisar apagar)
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
    // Garante que o cursor sempre vá para o final ao clicar
    campo.addEventListener('click', function() {
        const len = this.value.length;
        this.setSelectionRange(len, len);
    });
});

// Máscara automática de Telefone/WhatsApp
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

// Converte Placa para Maiúsculo em tempo real
inputPlaca.addEventListener('input', function() {
    this.value = this.value.toUpperCase();
});

function enviarWhatsApp(id) {
    const os = ordens.find(item => item.id === id);
    if (!os) return;

    const total = formatarMoeda(parseFloat(os.valorPecas) + parseFloat(os.valorMaoObra));
    const telLimpo = os.telefone.replace(/\D/g, '');

    let mensagem = `Olá *${os.cliente}*, tudo bem? Aqui é da *PrimeMotoCenter*! 🏍️\n\n`;
    mensagem += `Passando para atualizar sobre a sua *${os.moto}* (Placa: *${os.placa}*):\n`;
    mensagem += `📋 *Status:* ${os.status}\n`;
    mensagem += `🔧 *Serviço:* ${os.servico}\n`;
    mensagem += `💰 *Valor Total:* ${total}\n\n`;

    if (os.status === 'Pronta') {
        mensagem += `Sua moto já está *pronta para retirada*! Qualquer dúvida estamos à disposição.`;
    } else {
        mensagem += `Qualquer dúvida sobre o serviço, é só responder por aqui!`;
    }

    const url = `https://wa.me{telLimpo}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
}

function renderizarOrdens(filtro = '') {
    listaOS.innerHTML = '';

    const ordensFiltradas = ordens.filter(os =>
        os.placa.toLowerCase().includes(filtro.toLowerCase()) ||
        os.cliente.toLowerCase().includes(filtro.toLowerCase())
    );

    if (ordensFiltradas.length === 0) {
        listaOS.innerHTML = '<p style="color: #6b7280; text-align: center; padding: 20px;">Nenhuma ordem de serviço encontrada.</p>';
        return;
    }

    ordensFiltradas.forEach((os) => {
        const total = parseFloat(os.valorPecas) + parseFloat(os.valorMaoObra);

        const div = document.createElement('div');
        div.className = `item-os status-${os.status.replace(/\s+/g, '')}`;

        div.innerHTML = `
            <div class="info-os">
                <h3>${os.moto} <span class="placa-badge">${os.placa.toUpperCase()}</span></h3>
                <p><strong>Cliente:</strong> ${os.cliente} | <strong>Tel:</strong> ${os.telefone}</p>
                <p><strong>Serviço:</strong> ${os.servico}</p>
                <p><small>Peças: ${formatarMoeda(parseFloat(os.valorPecas))} + Mão de Obra: ${formatarMoeda(parseFloat(os.valorMaoObra))} | Data: ${os.data}</small></p>
            </div>
            <div class="acoes-os">
                <span class="valor-total">${formatarMoeda(total)}</span>
                <div class="botoes-linha">
                    <select onchange="alterarStatus(${os.id}, this.value)">
                        <option value="Orçamento" ${os.status === 'Orçamento' ? 'selected' : ''}>Orçamento</option>
                        <option value="Em Manutenção" ${os.status === 'Em Manutenção' ? 'selected' : ''}>Em Manutenção</option>
                        <option value="Pronta" ${os.status === 'Pronta' ? 'selected' : ''}>Pronta</option>
                    </select>
                    <button class="btn-whats" onclick="enviarWhatsApp(${os.id})">📱 WhatsApp</button>
                    <button class="btn-excluir" onclick="excluirOS(${os.id})">Excluir</button>
                </div>
            </div>
        `;
        listaOS.appendChild(div);
    });
}

formOS.addEventListener('submit', function(e) {
    e.preventDefault();

    const novaOS = {
        id: Date.now(),
        cliente: document.getElementById('cliente').value,
        telefone: document.getElementById('telefone').value,
        moto: document.getElementById('moto').value,
        placa: document.getElementById('placa').value.toUpperCase(),
        servico: document.getElementById('servico').value,
        valorPecas: converterMoedaParaNumero(document.getElementById('valorPecas').value),
        valorMaoObra: converterMoedaParaNumero(document.getElementById('valorMaoObra').value),
        status: document.getElementById('status').value,
        data: new Date().toLocaleDateString('pt-BR')
    };

    ordens.unshift(novaOS);
    salvarNoNavegador();
    renderizarOrdens();
    formOS.reset();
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
    if (confirm('Deseja realmente excluir esta Ordem de Serviço?')) {
        ordens = ordens.filter(os => os.id !== id);
        salvarNoNavegador();
        renderizarOrdens(buscaPlaca.value);
    }
}

buscaPlaca.addEventListener('input', function() {
    renderizarOrdens(this.value);
});

// Exportar Backup (JSON)
document.getElementById('btn-exportar').addEventListener('click', function() {
    const dadosStr = JSON.stringify(ordens, null, 2);
    const blob = new Blob([dadosStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-primemotocenter-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
});

// Importar Backup (JSON)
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
            alert('Arquivo de backup inválido.');
        }
    };
    leitor.readAsText(arquivo);
});

renderizarOrdens();
