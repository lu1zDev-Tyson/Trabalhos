const vendas = [];

function calcular() {
    valor = parseFloat(document.getElementById("vendas").value);
    resp = document.getElementById("resposta");

    if (valor == -1) {
        maior = vendas[0];
        menor = vendas[0];
        soma = 0;

        for (let i = 0; i < vendas.length; i++) {
          soma += vendas[i];
          if (vendas[i] > maior) {
            maior = vendas[i];
          }
          if (vendas[i] < menor) {
            menor = vendas[i];
          }
        }

        media = soma / vendas.length;

        resp.innerHTML = `
          Maior venda: R$ ${maior.toFixed(2)}<br>
          Menor venda: R$ ${menor.toFixed(2)}<br>
          Média das vendas: R$ ${media.toFixed(2)}
        `;

        vendas.length = 0; 
      } 
      
      else if (valor > 0) {
        vendas.push(valor);
      } 
      else {
        resp.innerHTML = "Digite um valor";
      }

      document.getElementById("vendas").value = "";
    }