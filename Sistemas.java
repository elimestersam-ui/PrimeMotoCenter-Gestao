import java.util.ArrayList;
import java.util.Scanner;

public class Sistemas {
    public static void main(String[] args) {
        Scanner leitor = new Scanner(System.in);
        ArrayList<Ferramentas> estoque = new ArrayList<>();

        // --- CADASTRO COM PATRIMÔNIO E PREÇO ---
        // Ordem: Código, Nome, Armário, Caixa, Preço, É Cara?
        estoque.add(new Ferramentas("PAT-001", "Multimetro", "AR FRS-01", "CX-01", 150.00, true));
        estoque.add(new Ferramentas("PAT-002", "Alicate", "AR FRS-01", "CX-02", 45.50, false));
        estoque.add(new Ferramentas("PAT-003", "Estacao de Solda", "AR FRS-01", "CX-01", 380.00, true));
        estoque.add(new Ferramentas("PAT-004", "Placa TV Sucata", "AR SK-01", "CX SK-01", 20.00, false));

        // --- CÁLCULO DO PATRIMÔNIO TOTAL ---
        double valorTotal = 0;
        for (Ferramentas f : estoque) {
            valorTotal += f.preco; // Soma o preço de cada item ao total
        }

        System.out.println("=== SISTEMA CONSERTA TUDO - GESTÃO PATRIMONIAL ===");
        System.out.printf("VALOR TOTAL DO PATRIMÔNIO: R$ %.2f%n", valorTotal);
        System.out.println("--------------------------------------------------");

        // --- BUSCA POR NOME ---
        System.out.println("\n--- AUDITORIA POR SETOR ---");
        System.out.print("Digite o código do Armário para listar tudo (ex: AR FRS-01): ");
        String buscaArmario = leitor.nextLine();

        System.out.println("Itens no " + buscaArmario + ":");
        for (Ferramentas f : estoque) {
            if (f.armario.equalsIgnoreCase(buscaArmario)) {
                System.out.println("- [" + f.codigoPatrimonio + "] " + f.nome + " (Caixa: " + f.caixa + ")");
            }
        }
        System.out.print("Digite o nome para localizar: ");
        String busca = leitor.nextLine();

        boolean encontrado = false;
        for (Ferramentas f : estoque) {
            if (f.nome.equalsIgnoreCase(busca)) {
                System.out.println("\n--- FICHA DO PATRIMÔNIO ---");
                System.out.println("CÓDIGO:  " + f.codigoPatrimonio);
                System.out.println("ITEM:    " + f.nome);
                System.out.println("LOCAL:   " + f.armario + " / " + f.caixa);
                System.out.printf("VALOR:   R$ %.2f%n", f.preco);
                
                encontrado = true;
                break;
            }
        }

        if (!encontrado) System.out.println("Item não cadastrado.");
        leitor.close();
    }
}