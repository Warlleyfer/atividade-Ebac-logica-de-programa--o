
// GERA NUMERO ALEATORIO E O FAZ APARECER NA TELA

let NumeroGerado = numeroAleatorio(); //numero gerado aleatoriamente
let vidas = 10;



function numeroAleatorio (){
    const numero =  Math.floor(Math.random()*101);
    document.getElementById("valor").innerText = "seu Numeroo aletorio é!!!"
    return numero;
}



function PegarNumero(){
 const vidasEl= document.getElementById("vidas");
 
 let numeroPlayer = parseInt(document.getElementById("valorJogador").value);
  
 if( NumeroGerado === numeroPlayer){
    document.getElementById("mensagem").innerText= "voce acertou";
    document.getElementById("valorJogador").disabled = true;
    document.body.style.backgroundColor = 'green'
 } else{
vidas--;
vidasEl.innerText = "❤️".repeat(vidas);


if (vidas === 0){document.getElementById("mensagem").innerText = 'GAMER OVER !!!, O  numero secreto era....' + NumeroGerado;
document.getElementById("valorJogador").disabled = true;
document.getElementById("chutar").disabled = true;
alert("NUMERO MAXIMO DE TENTATIVAS ,REINIVIE A PÁGINA")

} else if (NumeroGerado > numeroPlayer){
                    document.getElementById("mensagem").innerText = "Numero Gerado e maior que" + numeroPlayer;
                
                } else {
                    document.getElementById("mensagem").innerText = "Numero Gerado e menor que" + numeroPlayer;


                    
                    }
                }
            }


  
            
                 
 
        






//Armazenar esse número em uma variável global.

//Criar uma função que pegue o número digitado pelo jogador.

//Comparar os dois e mostrar se acertou ou não.







