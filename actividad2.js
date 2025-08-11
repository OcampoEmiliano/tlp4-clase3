class CuentaBancaria {
  #saldo;

  constructor(titular, saldoInicial) {
    this.titular = titular;
    this.#saldo = saldoInicial >= 0 ? saldoInicial : 0;
  }

  // Getter para saldo
  get saldo() {
    return this.#saldo;
  }

  // Setter para saldo con validación
  set saldo(nuevoSaldo) {
    if (nuevoSaldo >= 0) {
      this.#saldo = nuevoSaldo;
    } else {
      console.log("El saldo no puede ser negativo");
    }
  }

  depositar(monto) {
    if (monto > 0) {
      this.#saldo += monto;
    }
  }

  extraer(monto) {
    if (monto <= this.#saldo) {
      this.#saldo -= monto;
    } else {
      console.log("Fondos insuficientes");
    }
  }

  consultarSaldo() {
    console.log(`Saldo actual: $${this.#saldo}`);
  }
}