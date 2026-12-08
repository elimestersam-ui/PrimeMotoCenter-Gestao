-- ============================================================================
-- BANCO DE DADOS: PRIME MOTO CENTER - SISTEMA DE GESTÃO E ESTOQUE
-- SGBD Compatível: PostgreSQL / Supabase / MySQL
-- ============================================================================

-- 1. Tabela de Clientes
CREATE TABLE clientes (
    id_cliente SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabela de Motocicletas
CREATE TABLE motos (
    id_moto SERIAL PRIMARY KEY,
    id_cliente INT NOT NULL REFERENCES clientes(id_cliente),
    modelo VARCHAR(100) NOT NULL,
    placa VARCHAR(10) UNIQUE NOT NULL,
    km_atual INT
);

-- 3. Tabela de Ordens de Serviço (OS)
CREATE TABLE ordens_servico (
    id_os SERIAL PRIMARY KEY,
    id_moto INT NOT NULL REFERENCES motos(id_moto),
    descricao_servico TEXT NOT NULL,
    ficha_checklist VARCHAR(100),
    itens_checklist TEXT,
    observacoes_ficha TEXT,
    valor_pecas DECIMAL(10, 2) DEFAULT 0.00,
    valor_mao_obra DECIMAL(10, 2) DEFAULT 0.00,
    status VARCHAR(30) DEFAULT 'Orçamento',
    data_abertura TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabela de Produtos / Estoque da Oficina
CREATE TABLE produtos_estoque (
    id_produto SERIAL PRIMARY KEY,
    codigo_fornecedor VARCHAR(30) UNIQUE NOT NULL,
    descricao VARCHAR(150) NOT NULL,
    marca VARCHAR(60),
    quantidade_atual INT DEFAULT 0,
    preco_custo DECIMAL(10, 2) NOT NULL,
    preco_venda DECIMAL(10, 2) DEFAULT 0.00
);

-- 5. Tabela de Notas de Compra (Fornecedores)
CREATE TABLE notas_compra (
    id_nota SERIAL PRIMARY KEY,
    numero_orcamento_nota VARCHAR(30) NOT NULL,
    fornecedor VARCHAR(120) NOT NULL,
    data_compra DATE NOT NULL,
    valor_frete DECIMAL(10, 2) DEFAULT 0.00,
    valor_total_nota DECIMAL(10, 2) NOT NULL
);

-- 6. Tabela de Itens de Cada Nota de Compra
CREATE TABLE itens_nota_compra (
    id_item_nota SERIAL PRIMARY KEY,
    id_nota INT NOT NULL REFERENCES notas_compra(id_nota),
    id_produto INT NOT NULL REFERENCES produtos_estoque(id_produto),
    quantidade INT NOT NULL,
    preco_unitario DECIMAL(10, 2) NOT NULL,
    preco_total DECIMAL(10, 2) NOT NULL
);

-- ============================================================================
-- CARGA INICIAL: NOTA FISCAL Nº 235161 - W.S. MOTOS LTDA (04/12/2026)
-- ============================================================================

INSERT INTO notas_compra (numero_orcamento_nota, fornecedor, data_compra, valor_frete, valor_total_nota)
VALUES ('235161', 'W.S. MOTOS LTDA', '2026-12-04', 11.50, 4088.74);

INSERT INTO produtos_estoque (codigo_fornecedor, descricao, marca, quantidade_atual, preco_custo) VALUES
('90793A', 'YAMALUBE OLEO 4T 20W50 LITRO', 'YAMALUBE', 48, 39.90),
('10934',  'OLEO PRO HONDA 10W30 SEMISSINTETICO LITRO', 'HONDA', 6, 47.90),
('15389',  'MOTUL 5000 10W40 LITRO', 'MOTUL', 4, 42.90),
('3489',   'MOTUL 5000 10W30 LITRO', 'MOTUL', 2, 42.90),
('10060',  'MOTUL 5000 20W50 LITRO', 'MOTUL', 2, 43.90),
('2896',   'IPIRANGA 10W30 4T MOTO LITRO', 'IPIRANGA', 48, 31.86);

INSERT INTO itens_nota_compra (id_nota, id_produto, quantidade, preco_unitario, preco_total) VALUES
(1, 1, 48, 39.90, 1915.20),
(1, 2, 6,  47.90, 287.40),
(1, 3, 4,  42.90, 171.60),
(1, 4, 2,  42.90, 85.80),
(1, 5, 2,  43.90, 87.80),
(1, 6, 48, 31.86, 1529.44);
