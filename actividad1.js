function CuentaBancaria(titular, saldoInicial) {
  this.titular = titular;
  this.saldo = saldoInicial;
}

// Método para depositar dinero
CuentaBancaria.prototype.depositar = function(monto) {
  if (monto > 0) {
    this.saldo += monto;
  }
};

// Método para extraer dinero
CuentaBancaria.prototype.extraer = function(monto) {
  if (monto <= this.saldo) {
    this.saldo -= monto;
  } else {
    console.log("Fondos insuficientes");
  }
};

// Método para consultar el saldo
CuentaBancaria.prototype.consultarSaldo = function() {
  console.log(`Saldo actual: $${this.saldo}`);
};
