 const produtos = [];
const quantidades = [];

function calcular() {
    nome = document.getElementById("produto").value;
    qtd = parseInt(document.getElementById("quantidade").value);
    resp = document.getElementById("resposta");
    if (nome == "-1" || qtd == -1) {
        if (produtos.length == 0) {
          resp.innerHTML = "Nenhum produto inserido!";
          return;
        }

        totalProdutos = produtos.length;
        soma = 0;
        for (let i = 0; i < quantidades.length; i++) {
          soma += quantidades[i];
        }

        maior = quantidades[0];
        produtoMaior = produtos[0];
        for (let i = 0; i < quantidades.length; i++) {
          if (quantidades[i] > maior) {
            maior = quantidades[i];
            produtoMaior = produtos[i];
          }
        }

        resp.innerHTML = `
          Total de produtos inseridos: ${totalProdutos}<br>
          Quantidade total de itens no estoque: ${soma}<br>
          Produto com maior quantidade: ${produtoMaior}<br>
        `;

        produtos.length = 0;
        quantidades.length = 0;
      }

      else if (nome != "" && qtd > 0) {
        produtos.push(nome);
        quantidades.push(qtd);
      }

      else {
        resp.innerHTML = "Digite valores válidos (ou -1 para encerrar).";
      }
    }
