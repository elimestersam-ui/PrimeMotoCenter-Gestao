public class Ferramentas {
    public String codigoPatrimonio; // Ex: "PAT-001"
    public String nome;
    public String armario;
    public String caixa;
    public double preco; // Valor em reais para o cálculo total
    public boolean ehCara;

    // Construtor atualizado com os novos campos
    public Ferramentas(String codigo, String nome, String armario, String caixa, double preco, boolean ehCara) {
        this.codigoPatrimonio = codigo;
        this.nome = nome;
        this.armario = armario;
        this.caixa = caixa;
        this.preco = preco;
        this.ehCara = ehCara;
    }
}