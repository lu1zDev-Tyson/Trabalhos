const votosc1 = [];
const votosc2 = []; 
const brancos = [];
const nulos = [];

function votar() {
    votoj = parseInt(document.getElementById("voto").value);
    resp = document.getElementById("resposta");
    if (votoj != 1 && votoj != 2 && votoj != 0 && votoj != -1) {    
        nulos.push(votoj);
        resp.innerHTML = "Você votou nulo.";
    }   
    if (votoj == 1) {
        votosc1.push(voto);
        resp.innerHTML = "Você votou no Candidato 1.";
    } 
    else if (votoj == 2) {
        votosc2.push(voto);
        resp.innerHTML = "Você votou no Candidato 2.";  
    } 
    else if (votoj == 0) {
        brancos.push(voto);
        resp.innerHTML = "Você votou branco.";
    } 
    else if (votoj == -1) {
        totalc1 = votosc1.length;
        totalc2 = votosc2.length;
        nulos1 = nulos.length;
        brancos1 = brancos.length;
        totalvotos = totalc1 + totalc2 + nulos1 + brancos1;
        resp.innerHTML = `Total de votos do Candidato 1: ${totalc1} <br> Total de votos do Candidato 2: ${totalc2} <br> Total de votos nulos: ${nulos1} <br> Total de votos brancos: ${brancos1} Total de votos: ${totalvotos}`;
        if (totalc1 > totalc2) {
            resp.innerHTML += "<br> O vencedor é o Candidato 1!";
        } else if (totalc2 > totalc1) {
            resp.innerHTML += "<br> O vencedor é o Candidato 2!";
        } else {
            resp.innerHTML += "<br> Houve um empate!";
        }
    }   
}
