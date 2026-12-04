const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
const buscaPlaca = document.getElementById('buscaPlaca');

// Carrega as ordens salvas no navegador ou inicia vazio
let ordens = JSON.parse(localStorage.getItem('primeMoto_OS')) || [];

function salvarNoNavegador() {
    localStorage.setItem('primeMoto_OS', JSON.stringify(ordens));
}

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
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
        valorPecas: parseFloat(document.getElementById('valorPecas').value) || 0,
        valorMaoObra: parseFloat(document.getElementById('valorMaoObra').value) || 0,
        status: document.getElementById('status').value,
        data: new Date().toLocaleDateString('pt-BR')
    };

    ordens.unshift(novaOS);
    salvarNoNavegador();
    renderizarOrdens();
    formOS.reset();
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

// Inicializa a tela
renderizarOrdens();
