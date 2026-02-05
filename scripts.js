
class Parquimetro {
    constructor(valorPorMinuto) {
        this.valorPorMinuto = valorPorMinuto;
        this.inputTempo = document.getElementById('tempo');
        this.displayResultado = document.getElementById('resultado');
    }
    calcular(minutos) {
        return minutos * this.valorPorMinuto;
    }
    formatarMoeda(valor) {
        return valor.toLocaleString('pt-BR', { 
            style: 'currency', 
            currency: 'BRL' 
        });
  
    }
    processarCobranca() {
        const minutos = parseInt(this.inputTempo.value);

        if (this.validar(minutos)) {
            const total = this.calcular(minutos);
            const mensagem = `Valor Total: ${this.formatarMoeda(total)}`;
            this.exibirResultado(mensagem, "#2c3e50");
        } else {
            this.exibirResultado("Digite um tempo válido!", "#e74c3c");
        }
    }
    validar(valor) {
        return !isNaN(valor) && valor > 0;
    }

    exibirResultado(texto, cor) {
        this.displayResultado.innerHTML = texto;
        this.displayResultado.style.color = cor;
    }
}
const meuParquimetro = new Parquimetro(0.10);
document.getElementById('btnCalcular').addEventListener('click', () => {
    meuParquimetro.processarCobranca();
});
