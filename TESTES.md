# 🧪 Relatório de Testes Funcionais e Qualidade (QA)

Documentação da bateria de testes manuais executada na **Versão 1.0 (MVP)** do sistema **PrimeMotoCenter - Gestão de Ordens de Serviço**, aplicando conceitos de Garantia da Qualidade de Software (QA) e Interface/Usabilidade (UI/UX).

- **Ambiente de Teste:** Google Chrome (Desktop) via GitHub Pages
- **Data de Execução:** 04/12/2026
- **Responsável:** Elim Estersam De Luccas Chirnev

---

## 📋 Casos de Teste Executados

| ID | Cenário de Teste | Ação Executada | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- |
| **CT-01** | Validação de Campos Obrigatórios | Envio do formulário em branco sem preencher dados do cliente ou moto. | Bloqueio do envio com alerta nativo exigindo preenchimento dos campos obrigatórios. | ✅ Passou |
| **CT-02** | Cadastro e Cálculo Automático | Registro de OS com peças (`285.50`) e mão de obra (`90.00`). | Criação do card na lista com soma exata formatada em Real (`R$ 375,50`). | ✅ Passou |
| **CT-03** | Atualização de Status e Feedback Visual | Alteração do status entre *Orçamento*, *Em Manutenção* e *Pronta*. | Mudança imediata da borda lateral do card (Amarelo, Vermelho e Verde). | ✅ Passou |
| **CT-04** | Busca e Filtro em Tempo Real | Digitação parcial da placa (`klm` em minúsculo) na barra de pesquisa. | Filtragem instantânea exibindo apenas o veículo correspondente. | ✅ Passou |
| **CT-05** | Persistência de Dados (LocalStorage) | Recarregamento completo da página (`F5`) após cadastrar duas ordens. | Manutenção integral dos registros salvos no armazenamento local do navegador. | ✅ Passou |
| **CT-06** | Trava de Segurança na Exclusão | Clique no botão *Excluir* de uma Ordem de Serviço ativa. | Exibição de caixa de diálogo solicitando confirmação antes de apagar o registro. | ✅ Passou |

---

## 🛠️ Melhorias Identificadas (Backlog para Versão 1.1)

Durante a execução dos testes de usabilidade, foram mapeadas as seguintes oportunidades de melhoria para a próxima versão:

1. **[UI/UX - Máscara de Moeda]:** Substituir os campos `type="number"` de Peças e Mão de Obra por campos com máscara automática em Real brasileiro (`R$ 0,00`), eliminando a necessidade de digitar ponto decimal ou apagar zeros iniciais.
2. **[UI/UX - Máscara de Telefone e Placa]:** Formatar automaticamente o número de WhatsApp `(XX) XXXXX-XXXX` e converter letras da placa para caixa alta em tempo real.
3. **[Funcionalidade - Integração WhatsApp]:** Adicionar botão direto no card da OS para enviar o resumo do orçamento ou aviso de moto pronta para o WhatsApp do cliente.
4. **[Segurança de Dados - Backup]:** Implementar opção de exportar/importar os dados do `LocalStorage` em arquivo JSON para prevenir perda de histórico caso o navegador seja limpo.
