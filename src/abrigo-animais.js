class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    const brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];

    const p1 = brinquedosPessoa1.split(",").map(x => x.trim());
    const p2 = brinquedosPessoa2.split(",").map(x => x.trim());
    const ordem = ordemAnimais.split(",").map(x => x.trim());

    // valida brinquedos
    const todosBrinquedos = [...p1, ...p2];
    for (let b of todosBrinquedos) {
      if (!brinquedosValidos.includes(b)) {
        return { erro: "Brinquedo inválido" };
      }
    }

    let adotadosP1 = 0;
    let adotadosP2 = 0;
    let resultado = [];

    for (let animal of ordem) {
      if (!animais[animal]) {
        return { erro: "Animal inválido" };
      }

      let lista = animais[animal].brinquedos;
      let tipo = animais[animal].tipo;

      let pessoa1Pode = this.verificaOrdem(p1, lista, animal);
      let pessoa2Pode = this.verificaOrdem(p2, lista, animal);

      let destino = "abrigo";

      if (pessoa1Pode && !pessoa2Pode && adotadosP1 < 3) {
        destino = "pessoa 1";
        adotadosP1++;
      } else if (!pessoa1Pode && pessoa2Pode && adotadosP2 < 3) {
        destino = "pessoa 2";
        adotadosP2++;
      } else if (pessoa1Pode && pessoa2Pode) {
        destino = "abrigo"; // empate
      }

      // regra especial do Loco
      if (animal === "Loco" && destino !== "abrigo") {
        if ((destino === "pessoa 1" && adotadosP1 === 0) ||
          (destino === "pessoa 2" && adotadosP2 === 0)) {
          destino = "abrigo";
        }
      }

      resultado.push(`${animal} - ${destino}`);
    }

    resultado.sort();
    return { lista: resultado };
  }

  verificaOrdem(listaPessoa, listaAnimal, animal) {
    if (animal === "Loco") {
      return listaAnimal.every(b => listaPessoa.includes(b));
    }
    let i = 0;
    for (let brinquedo of listaPessoa) {
      if (brinquedo === listaAnimal[i]) {
        i++;
        if (i === listaAnimal.length) {
          return true;
        }
      }
    }
    return false; // fora do loop
  }
}

export { AbrigoAnimais as AbrigoAnimais };
