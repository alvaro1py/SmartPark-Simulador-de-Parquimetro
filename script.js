class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcularTempoETroco() {
    if (this.valor < 1) {
      return {
        status: "erro",
        mensagem: "Valor insuficiente. Insira no mínimo R$ 1,00."
      };
    }

    if (this.valor >= 1 && this.valor < 1.75) {
      return {
        status: "sucesso",
        tempo: 30,
        valorUtilizado: 1.0,
        troco: this.valor - 1.0
      };
    }

    if (this.valor >= 1.75 && this.valor < 3) {
      return {
        status: "sucesso",
        tempo: 60,
        valorUtilizado: 1.75,
        troco: this.valor - 1.75
      };
    }

    return {
      status: "sucesso",
      tempo: 120,
      valorUtilizado: 3.0,
      troco: this.valor - 3.0
    };
  }
}

class SmartParkUI {
  constructor() {
    this.inputValor = document.getElementById("valor");
    this.btnCalcular = document.getElementById("calcularBtn");
    this.btnLimpar = document.getElementById("limparBtn");
    this.resultado = document.getElementById("resultado");

    this.adicionarEventos();
  }

  adicionarEventos() {
    this.btnCalcular.addEventListener("click", () => this.processar());
    this.btnLimpar.addEventListener("click", () => this.limpar());

    this.inputValor.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        this.processar();
      }
    });
  }

  processar() {
    const valor = parseFloat(this.inputValor.value);

    if (isNaN(valor) || valor < 0) {
      this.mostrarErro("Digite um valor válido para realizar o cálculo.");
      return;
    }

    const parquimetro = new Parquimetro(valor);
    const resultado = parquimetro.calcularTempoETroco();

    if (resultado.status === "erro") {
      this.mostrarErro(resultado.mensagem);
      return;
    }

    this.mostrarSucesso(resultado);
  }

  mostrarSucesso(resultado) {
    this.resultado.classList.remove("hidden", "error");
    this.resultado.classList.add("success");

    this.resultado.innerHTML = `
      <h3>Pagamento processado com sucesso</h3>
      <p><strong>Tempo de permanência:</strong> ${resultado.tempo} minutos</p>
      <p><strong>Valor considerado:</strong> ${this.formatarMoeda(resultado.valorUtilizado)}</p>
      <p><strong>Troco:</strong> ${this.formatarMoeda(resultado.troco)}</p>
    `;
  }

  mostrarErro(mensagem) {
    this.resultado.classList.remove("hidden", "success");
    this.resultado.classList.add("error");

    this.resultado.innerHTML = `
      <h3>Não foi possível concluir</h3>
      <p>${mensagem}</p>
    `;
  }

  limpar() {
    this.inputValor.value = "";
    this.resultado.innerHTML = "";
    this.resultado.classList.add("hidden");
    this.resultado.classList.remove("success", "error");
    this.inputValor.focus();
  }

  formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }
}

new SmartParkUI();