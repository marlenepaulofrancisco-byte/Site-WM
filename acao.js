function mensagem() {
  const bloco2 = document.querySelector(".bloco2");
  const bloco3 = document.querySelector(".bloco3");


  if (bloco2 && bloco2.style.display !== "none") {
    bloco2.style.display = "none";
    bloco3.style.display = "block";
  } 

  else if (bloco3 && bloco3.style.display !== "none") {
    bloco3.style.display = "none";
    bloco2.style.display = "block";
  }


  
}

function enviar() {
            const input = document.getElementById("mensagem");
            const texto = input.value.trim();
            if (texto === "") return;

            const paragrafo = document.createElement('p');
            paragrafo.classList.add('paragrafo');

            paragrafo.innerHTML = "<b>Eu:</b> " + texto;

            const chat = document.getElementById("chat");
            chat.appendChild(paragrafo);

            input.value = "";
            chat.scrollTop = chat.scrollHeight;
        }
