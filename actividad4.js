// Guardamos el original
const originalToUpperCase = String.prototype.toUpperCase;

// Sobrescribimos el método
String.prototype.toUpperCase = function() {
  return "ESTO ESTÁ PROHIBIDO";
};