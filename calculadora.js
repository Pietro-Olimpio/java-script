const prompt = require("prompt-sync")();
//função soma, somando os valores de n1 e n2
function soma(n1, n2) {
  console.log("Vamos somar");
  let resultado = n1 + n2;
  console.log("O resultado é ", resultado);
}
//função subtrair, subtraindo os valores de n1 e n2
function subtrair(n1, n2) {
  console.log("Vamos subtrair");
  let resultado = n1 - n2;
  console.log("O resultado é ", resultado);
}
//função multiplicar, multiplicando os valores de n1 e n2
function multiplicar(n1, n2) {
  console.log("Vamos multiplicar");
  let resultado = n1 * n2;
  console.log("O resultado é ", resultado);
}
//função dividir, dividindo os valores de n1 e n2
function dividir(n1, n2) {
  console.log("Vamos dividir");
  if (n2 == 0){
    console.log("Não se divide por 0 burro");
    return;
  }
  let resultado = n1 / n2;
  console.log("O resultado é ", resultado);
}
//cria um loop das opções de sempre repitir
while (true) {
  console.log("\nVamos calcular");
  console.log("(1) soma");
  console.log("(2) subtração");
  console.log("(3) multiplicação");
  console.log("(4) divisão");
  console.log("(5) sair");

  //variavel opcao em Number para numero
  let opcao = Number(prompt("Escolha uma opção: "));
//se apeta 5 vai quebrar o loop e sair da calculadora
  if (opcao == 5) {
    console.log("Saindo da calculadora....");
    break; //quebra o loop
  }
// se for >= 1 e <= 4 vai estar pedindo os valores
  else if (opcao >= 1 && opcao <= 4) {
//pede para digitar os valores
    let n1 = Number(prompt("Qual o primeiro valor: "));
    let n2 = Number(prompt("Qual o segundo valor: "));

    //se for =1 vai puxar a função soma
    if (opcao == 1) {
      soma(n1, n2);
    }
//se for =2 vai puxar a função subtrair
    else if (opcao == 2) {
      subtrair(n1, n2);
    }
// se for =3 vai puxar a função multiplciar
    else if (opcao == 3) {
      multiplicar(n1, n2);
    }
//se for = 4 puxa a fução dividir
    else if (opcao == 4) {
      dividir(n1, n2);
    }
  }

  else {
    console.log("Tá vendo alguma opção aí? então kkkkk");
  }
}