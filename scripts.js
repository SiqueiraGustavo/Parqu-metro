class Parquimetro {
    constructor(valorPorMinuto) {
        this.valorPorMinuto = valorPorMinuto;
        this.inputTempo = document.getElementById('tempo');
        this.inputPagamento = document.getElementById('pagar');
        this.botao = document.getElementById('btnCalcular');
        this.displayResultado = document.getElementById('resultado');
        this.estado = 0; 
        this.valorTotalCalculado = 0;
    }

    calcular(minutos) {
        return minutos * this.valorPorMinuto;
    }

    formatar(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }
    exibir(texto, cor) {
    this.displayResultado.innerHTML = texto;
    this.displayResultado.style.color = cor; }

    executarAcao() {
        if (this.estado === 0) {
            this.faseCalculo();
        } else {
            this.fasePagamento();
        }
    }

    faseCalculo() {
        const minutos = parseInt(this.inputTempo.value);
        if (isNaN(minutos) || minutos <= 0) {
            this.exibir("Digite um tempo válido!", "#e74c3c");
            return;
        }

        this.valorTotalCalculado = this.calcular(minutos);

        if (this.valorTotalCalculado < 1.00) {
            this.exibir(`Valor ${this.formatar(this.valorTotalCalculado)} insuficiente (Mínimo R$ 1,00)`, "#e74c3c");
        } else {
            this.exibir(`Total: ${this.formatar(this.valorTotalCalculado)}. Agora, insira o valor do pagamento.`, "#2c3e50");
            this.inputPagamento.disabled = false;
            this.inputTempo.disabled = true;
            this.botao.innerHTML = "Finalizar Pagamento";
            this.estado = 1;
        }
    }

    fasePagamento() {
        const pago = parseFloat(this.inputPagamento.value);

        if (isNaN(pago) || pago < this.valorTotalCalculado) {
            this.exibir(`Valor insuficiente! Falta ${this.formatar(this.valorTotalCalculado - (pago || 0))}`, "#e74c3c");
        } else {
            const troco = pago - this.valorTotalCalculado;
            const msgTroco = troco > 0 ? ` Seu troco é ${this.formatar(troco)}.` : "";
            this.exibir(`✅ Pago com sucesso!${msgTroco}`, "#2ecc71");
            this.finalizar();
        }
    }
finalizar() {
    this.botao.innerHTML = "Calcular Novo";
    this.botao.onclick = () => location.reload(); 
}
}
const meuParquimetro = new Parquimetro(0.10);

document.getElementById('btnCalcular').onclick = () => {
    meuParquimetro.executarAcao();
};