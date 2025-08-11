# Actividad clase 3 tlp4

## ¿Qué diferencias, ventajas y desventajas encontrás entre usar funciones constructoras con prototype y usar class?

los prototipos son objetos en el que las clases no se definen explícitamente, sino que se derivan de agregar propiedades y métodos a una instancia de otra clase.

una clase es una plantilla o modelo que define la estructura y el comportamiento de los objetos

 Internamente, JavaScript sigue usando prototipos, pero la sintaxis de class es más limpia y familiar para desarrolladores de otros lenguajes.

 ### ventajas de Class

- Sintaxis más clara y legible
- Herencia más intuitiva con extends y super
- Métodos estáticos más explícitos
- Mejor soporte para herramientas de desarrollo
- Previene llamadas accidentales sin new (arroja error)
- Facilita la migración desde otros lenguajes orientados a objetos

### Ventajas de prototype:

- Mayor flexibilidad y control sobre el comportamiento
- Compatibilidad con versiones muy antiguas de JavaScript
- Posibilidad de ser llamadas como funciones normales

### Desventajas de class:

- Puede crear confusión sobre el verdadero funcionamiento de JavaScript
- Menos flexibilidad en ciertos casos avanzados

### desventajas de prototype

- la dificultad en la gestión de la herencia
- puede requerir copias profundas de objetos, lo que puede consumir más memoria
- Para programadores acostumbrados a la programación orientada a clases, puede requerir un cambio de mentalidad

## ¿Cuáles son las ventajas de usar getters y setters?

los getters y setters son Son las propiedades de acceso o accessors. Son, en esencia, funciones que se ejecutan para obtener (“get”) y asignar (“set”) un valor, pero que para un código externo se ven como propiedades normales.
las ventajas son:

- Encapsulación: Controlan el acceso a propiedades internas
- Validación: Pueden validar datos antes de asignarlos
- Computación lazy: Los getters pueden calcular valores solo cuando se necesitan
- Compatibilidad: Permiten cambiar la implementación interna sin afectar el código que usa el objeto
- Transparencia: Se usan como propiedades normales, sin necesidad de llamar métodos explícitamente
- Efectos secundarios: Pueden ejecutar lógica adicional al acceder o modificar valores
- Propiedades virtuales: Pueden exponer propiedades que no existen físicamente

### ¿Qué problemas pueden surgir al modificar prototipos nativos como String?

Modificar prototipos nativos como String, Array, Object, etc., puede parecer tentador para extender funcionalidades, pero conlleva varios riesgos y problemas que pueden afectar seriamente la estabilidad y compatibilidad como:

- Conflictos globales: Afectan a todo el código, incluyendo librerías de terceros
- Problemas de compatibilidad: Pueden entrar en conflicto con futuras versiones de JavaScript
- Comportamiento inesperado: Otros desarrolladores no esperan métodos personalizados
- Debugging complejo: Dificulta identificar el origen de métodos personalizados
- Iteración de objetos: Los métodos agregados pueden aparecer en bucles for...in
- Mantenimiento: Hace el código menos predecible y más difícil de mantener
- Testing: Complica las pruebas unitarias por efectos globales

### Teniendo en cuenta un objeto personPrototype que contiene un método greet, ¿qué diferencias encontrás entre asignar ese método directamente al prototype de una función constructora o usar Object.assign?

Ambas formas permiten que los objetos creados con una función constructora compartan métodos, pero tienen diferencias importantes en cómo se aplican y qué implican a nivel de diseño y rendimiento.

 Object.assign copia las propiedades tal como están en el momento de la asignación, mientras que la asignación directa mantiene cualquier comportamiento dinámico o descriptores especiales que pudiera tener la propiedad original.
En general, la asignación directa es más segura y predecible cuando solo necesitas copiar propiedades específicas, mientras que Object.assign es más conveniente para copiar múltiples propiedades de una vez.

Asignación directa:

- Agrega solo la propiedad específica
- Mantiene las propiedades existentes intactas
- Control granular sobre qué se copia
- Preserva descriptores de propiedades originales

Object.assign:

- Copia todas las propiedades enumerables del objeto fuente
- Puede sobrescribir propiedades existentes no intencionalmente
- Operación en lote, más conveniente para múltiples propiedades
- Copia los valores, no las referencias (shallow copy)
- Puede cambiar descriptores de propiedades (hace todo enumerable, writable, configurable)