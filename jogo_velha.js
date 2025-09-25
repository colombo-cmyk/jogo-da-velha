window.addEventListener("DOMContentLoaded", () => {

  const params = new URLSearchParams(window.location.search);
  const jogador1Nome = params.get("jogador1") || "Jogador 1";
  const jogador2Nome = params.get("jogador2") || "Jogador 2";

 
  document.getElementById("nomeJ1").textContent = jogador1Nome;
  document.getElementById("nomeJ2").textContent = jogador2Nome;

 
  let jogador = 1;
  let casaEl = document.querySelectorAll(".celula");
  let jogadorVez = document.createElement("p");
  jogadorVez.id = "jogador-vez";
  document.querySelector(".lado_dir").prepend(jogadorVez);
  jogadorVez.innerHTML = `Vez de ${jogador1Nome}`;

  let jogadas = 0;
  let pontuacao = document.querySelectorAll("span.pontos");
  let pontuacaoJog1 = 0;
  let pontuacaoJog2 = 0;
  let vitoria = false;

 
  for (let casa of casaEl) {
    casa.addEventListener("click", () => {
      if (!vitoria && casa.innerHTML === "") {
        if (jogador % 2 === 0) {
          casa.innerHTML = "O";
        } else {
          casa.innerHTML = "X";
        }
        jogadas++;
        atualizaJogador();
        verificaVencedor();
      }
    });
  }

 
  function verificaVencedor() {
    const combinacoes = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let comb of combinacoes) {
      let [a, b, c] = comb;
      if (
        casaEl[a].innerHTML !== "" &&
        casaEl[a].innerHTML === casaEl[b].innerHTML &&
        casaEl[a].innerHTML === casaEl[c].innerHTML
      ) {
        if (casaEl[a].innerHTML === "X") {
          pontuacaoJog1++;
          pontuacao[0].textContent = pontuacaoJog1;
          jogadorVez.innerHTML = `${jogador1Nome} venceu!`;
        } else {
          pontuacaoJog2++;
          pontuacao[1].textContent = pontuacaoJog2;
          jogadorVez.innerHTML = `${jogador2Nome} venceu!`;
        }
        vitoria = true;
        return;
      }
    }

    if (jogadas >= 9 && !vitoria) {
      jogadorVez.innerHTML = "Deu velha!";
      vitoria = true;
    }
  }


  function atualizaJogador() {
    jogador++;
    if (jogador % 2 === 1) {
      jogadorVez.innerHTML = `Vez de ${jogador1Nome}`;
    } else {
      jogadorVez.innerHTML = `Vez de ${jogador2Nome}`;
    }
  }

  let buttonEl = document.querySelector("button");
  if (buttonEl) {
    buttonEl.addEventListener("click", () => {
      for (let casa of casaEl) {
        casa.innerHTML = "";
      }
      jogadas = 0;
      vitoria = false;
      jogador = 1;
      jogadorVez.innerHTML = `Vez de ${jogador1Nome}`;
    });
  }
});

  let resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      for (let casa of casaEl) {
        casa.innerHTML = "";
      }
      jogadas = 0;
      vitoria = false;
      jogador = 1;
      jogadorVez.innerHTML = `Vez de ${jogador1Nome}`;
    });
  }
