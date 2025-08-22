
function promedio(){


    // // Se piden 10 notas al usuario usando prompt, y se convierten a enteros con parseInt
    let n1=parseInt(prompt("ingrese la nota 1"))
    let n2=parseInt(prompt("ingrese la nota 2"))
    let n3=parseInt(prompt("ingrese la nota 3"))
    let n4=parseInt(prompt("ingrese la nota 4"))
    let n5=parseInt(prompt("ingrese la nota 5"))
    let n6=parseInt(prompt("ingrese la nota 6"))
    let n7=parseInt(prompt("ingrese la nota 7"))
    let n8=parseInt(prompt("ingrese la nota 8"))
    let n9=parseInt(prompt("ingrese la nota 9"))
    let n10=parseInt(prompt("ingrese la nota 10"))


    // // Se calcula el promedio sumando todas las notas y dividiendo entre 10
    let promedio = (n1+n2+n3+n4+n5+n6+n7+n8+n9+n10)/10


    //  // Se evalúa el promedio con condiciones para mostrar un mensaje correspondiente
    if (promedio<2.9){
        alert(promedio + "reprobado")
    }
    
    else if (promedio<4.0){
        alert(promedio + "aceptable")
    }
    

    else if(promedio<4.5){
    alert(promedio + "sobresaliente")
    }

    else {
        alert(promedio + "excelente")
    }
}


function etapa(){
    //  // Se declara una variable llamada edad e inicialmente se le asigna el valor 0
    let edad = 0

    // // Se pide al usuario que ingrese su edad mediante un cuadro de diálogo
    edad = prompt("ingrese la edad")

    // // Primer condicional: si la edad es menor o igual a 12, es un niño(a)
    if(edad <=12){
        alert("Niño(a) - Enfocado en aprendizaje lúdico y exploración.")
    }

    //  // Segundo condicional: si la edad es menor que 17 (y mayor que 12), es un adolescente
    else if(edad<17){
        alert("Adolescente - Etapa de desarrollo del pensamiento crítico y la identidad.")
    }

    // // Tercer condicional: si la edad es menor que 25 (y mayor o igual a 17), es un joven adulto
    else if (edad<25){
        alert("Joven Adulto - Transición a la educación superior o al mundo laboral.")
    }

    // // Cuarto condicional: si la edad es menor que 59 (y mayor o igual a 25), es un adulto
    else if(edad<59){
        alert("Adulto - Posiblemente cursando estudios de posgrado o formación continua.")
    }

    // // Si ninguna de las condiciones anteriores se cumple, entonces es un adulto mayor
    else{
        alert("Adulto Mayor - Participación en programas de aprendizaje permanente o por interés personal.")
    }

}


function tiempo(){
    // // Se declara una variable vacía para almacenar si el usuario quiere trabajar con días o meses
    let tiempo = ""

    // // Variables que almacenarán el número de días o meses que ingrese el usuario
    let dias = 0
    let meses = 0

    // // Se pide al usuario que indique si quiere trabajar con "dias" o "meses"
    tiempo = prompt("desea trabajar con dias o meses")

    // // Si el usuario escribe "dias"
    if (tiempo === "dias"){
        // Se le pide al usuario que ingrese un número de día (1 al 7)
        dias = prompt("ingrese el numero de dias")

    // Estructura switch que evalúa el número ingresado como string
    switch(dias){
            case "1":
            alert("lunes");
            break;
            
            case "2":
            alert("martes")
            break;

            case "3":
            alert("miercoles")
            break;
            case "4":
            alert("jueves")
            break;

            case "5":
            alert("viernes")
            break;

            case "6":
            alert("sabado")
            break;

            case "7":
            alert("domingo")
            break;

            // Si el número no está entre 1 y 7
            default:
                alert("numero no valido")
    }
    }

    // Si el usuario escribe "meses"
    else if (tiempo==="meses"){

        // Se le pide al usuario que ingrese un número de mes (1 al 12)
        meses = prompt("ingrese el numero de meses")

        // Estructura switch que evalúa el número de mes
        switch(meses){
            case "1":
            alert("enero");
            break;

            case "2":
            alert("febrero");
            break;
            
            case "3":
            alert("marzo")
            break;

            case "4":
            alert("abril")
            break;
            case "5":
            alert("mayo")
            break;

            case "6":
            alert("junio")
            break;

            case "7":
            alert("julio")
            break;

            case "8":
            alert("agosto")
            break;

            case "9":
            alert("septiembre")
            break;

            case "10":
            alert("octubre")
            break;

            case "11":
            alert("noviembre")
            break;

            case "12":
            alert("diciembre")
            break;
            
            // Si el número no está entre 1 y 12
            default:
            alert("numero no valido")
        }
    }
}


function operaciones(){
    alert("ESTE ALGORTIMO CALCULA LAS OPERACIONES BASICAS A PARTIR DE 2 NUMERO DADOS POR EL USUARIO")

    // Declaración de variables
    let operaciones = ""
    let suma = 0
    let resta = 0
    let multipliacion = 0
    let division = 0
    let n1 = 0
    let n2 = 0

    // Mostrar mensaje con las opciones de operaciones disponibles
    alert("1. Sumar dos números \n 2. Restar dos números \n 3. Multiplicar dos números \n 4. Dividir dos números")

    // Solicitar al usuario que elija una operación
    operaciones = prompt("Elija la operacion que quiere hacer")

    // Solicitar al usuario los dos números que se van a usar en la operación
    n1 = parseFloat(prompt("ingrese el primer valor"))
    n2 = parseFloat(prompt("ingrese el segundo valor"))

    // Estructura switch para ejecutar la operación según la opción elegida
    switch(operaciones){
        case "1":
            suma = n1 + n2
            alert(suma)
            break;

        case "2":
            resta = n1 - n2
            alert(resta)
            break;

        case "3":
            multipliacion = n1 * n2
            alert(multipliacion)
            break;

        case "4":
            division = n1 / n2
            alert(division)
            break;

        default:
        alert("numero no valido")
        }   
}


function estratos(){
    alert("ESTE ALGORITMO CALCULA LA TARIFA A PAGAR SEGUN EL ESTRATO DE UNA PERSONA")
    let estratos = 0    // Se declara una variable para guardar el estrato ingresado por el usuario

    // Se solicita al usuario que ingrese su estrato y se convierte a número entero
    estratos = parseInt(prompt("ingrese su estrato"))

    // Se utiliza un switch para mostrar la tarifa correspondiente al estrato ingresado
    switch(estratos){
        case 1:
        alert("su tarifa es de $10.000")
        break;

        case 2:
        alert("su tarifa es de $15.000")
        break;

        case 3:
        alert("su tarifa es de $20.000")
        break;

        case 4:
        alert("su tarifa es de $25.000")
        break;

        case 5:
        alert("su tarifa es de $25.000")
        break;

        case 6:
        alert("su tarifa es de $25.000")
        break;

        // Si el número ingresado no es del 1 al 6, se muestra este mensaje
        default:
        alert("estrato no valido")
    }
}


function masa(){

    alert("ESTE ALGORTIMO CALCULA DE IMC DE UNA PERSONA")
    let imc = 0     // Variable para almacenar el resultado del Índice de Masa Corporal (IMC)
    let kg = 0      // Variable para almacenar el peso en kilogramos
    let estatura = 0    // Variable para almacenar la estatura en metros

    // Se pide al usuario que ingrese su peso y se convierte a número decimal
    kg = parseFloat(prompt("ingrese su peso en kilogramos"))

    // Se pide al usuario que ingrese su estatura y se convierte a número decimal
    estatura = parseFloat(prompt("ingrese su estatura en metros"))

    // Se calcula el IMC usando la fórmula: IMC = peso / (estatura * estatura)
    imc = kg/(estatura*estatura)

    // Condición: si el IMC es menor a 18.5, se considera bajo peso
    if (imc < 18.5){
        alert(imc + "Bajo peso - Se recomienda consultar a un nutricionista.")
    }

    // Condición: si el IMC está entre 18.5 y 24.9, se considera un peso normal
    else if (imc < 25){
        alert(imc + "Normal - ¡Mantén un estilo de vida saludable!")
    }

    // Condición: si el IMC está entre 25 y 29.9, se considera sobrepeso
    else if(imc < 30){
        alert(imc + "Sobrepeso - Considera realizar más actividad física y mejorar tu dieta.")
    }

    // Condición: si el IMC es mayor o igual a 30, se considera obesidad
    else{
        alert(imc + "Obesidad - Es importante buscar asesoramiento médico para un plan de salud integral.")
    }
}


function sueldo(){
    let sueldo = 0  // Variable que almacenará el sueldo total con bono
    let sueldob = 0 // Variable que almacena el sueldo base ingresado por el usuario
    let hijos = 0   // Variable que almacena la cantidad de hijos ingresados por el usuario

    // Se solicita al usuario el sueldo base y se convierte a número entero
    sueldob = parseInt(prompt("ingrese su sueldo base"))

    // Se solicita al usuario la cantidad de hijos y se convierte a número entero
    hijos = parseInt(prompt("ingrese el numero de hijos que tiene"))

    // Si el usuario no tiene hijos, no se aplica bono
    if (hijos <= 0){
        alert("Sin bono adicional.")
        alert("su sueldo es de" + sueldo)
    }

    // Si el usuario tiene 1 o 2 hijos, recibe un bono del 5%
    else if (hijos <= 2){
        sueldo = sueldob * 0.05
        sueldo = sueldob + sueldo
        alert("Bono del 5% sobre el sueldo base.")
        alert("su sueldo es de" + sueldo)
    }

    // Si el usuario tiene más de 2 hijos, recibe un bono del 10%
    else {
        sueldo = sueldob * 0.1
        sueldo = sueldob + sueldo
        alert("Bono del 10% sobre el sueldo base.")
        alert("su sueldo es de" + sueldo)
    }

}


function sangre(){
    alert("ESTE ALGORITMO MUESTRA LAS POSIBLES DONACIONES DE SANGRE DE UNA PERSONA SEGUN SU GRUPO SANGUINEO")
    // Variable para almacenar el tipo de sangre ingresado por el usuario
    let sangre = ""

    // Solicita al usuario que ingrese su tipo de sangre (A, B, AB u O)
    sangre = prompt("ingrese su tipo de sangre")

    // Evalúa el valor ingresado usando switch para determinar compatibilidad de donación y recepción
    switch(sangre){
        case "A":
            // Si el tipo de sangre es A
            alert("Puede donar a A y AB. Puede recibir de A y O.")
            break;
        
        case "B":
            // Si el tipo de sangre es B
            alert("Puede donar a B y AB. Puede recibir de B y O.")
            break;

        case "AB":
            // Si el tipo de sangre es AB (receptor universal)
            alert("Puede donar a AB. Puede recibir de A, B, AB y O (receptor universal).")
            break;

        case "O":
            // Si el tipo de sangre es O (donante universal)
            alert("Puede donar a A, B, AB y O (donante universal). Puede recibir de O.")
            break;

        default:
            // Si el usuario escribe un valor no reconocido
            alert("Tipo de sangre no valido")
    }
}


function notas(){
    alert("ESTE ALGORTIMO IMPRIME EL PROMEDIO CON UN MENSAJE SEGUN DICHO PROMEDIO DE UN ESTUDIANTE")
    let n1 = 0  // Variable para la primera nota
    let n2 = 0  // Variable para la segunda nota
    let n3 = 0  // Variable para la tercera nota
    let promedio = 0    // Variable para almacenar el promedio

    // Se piden las tres notas al usuario y se convierten a enteros
    n1 = parseInt(prompt("ingrese la primer nota"))
    n2 = parseInt(prompt("ingrese la segunda nota"))
    n3 = parseInt(prompt("ingrese la tercer nota"))

    // Se calcula el promedio de las tres notas
    promedio = (n1+n2+n3)/3

    // Se evalúa el promedio para clasificarlo en un nivel
    if (promedio <3){
        alert("su promedio es de" + promedio + "Nivel Bajo - Requiere reforzar los conocimientos.")
    }

    else if (promedio < 3.9){
        alert("su promedio es de" + promedio + "Nivel Básico - Cumple con los aprendizajes fundamentales.")
    }

    else if(promedio < 4.5){
        alert("su promedio es de" + promedio + "Nivel Alto - Demuestra un buen dominio de los contenidos.")
    }

    else{
        alert("su promedio es de" + promedio + "Nivel Superior - Alcanza un desempeño sobresaliente.")
    }
}


function descuento(){
    alert("ESTE ALGORITMO IMPRIME EL DESCUENTO SEGUN EL TIPO DE CLIENTE")

    let vct = 0 // Variable que almacenará el valor total con descuento
    let vc = 0  // Variable que almacena el valor de la compra sin descuento
    let tc = "" // Variable para el tipo de cliente

    // Se solicita al usuario el tipo de cliente (nuevo, frecuente, vip)
    tc = prompt("que tipo de cliente eres")

    // Se solicita al usuario el valor de la compra
    vc = parseInt(prompt("valor de la compra"))

    // Se usa switch para aplicar el descuento según el tipo de cliente
    switch (tc){
        case "nuevo":
        alert("5% de descuento.")
        vct = 0.05 * vc // Se calcula el 5% de descuento
        vct = vc - vct  // Se resta el descuento al valor original
        alert("el valor total de su compra es" + vct)
        break;

        case "frecuente":
        alert("10% de descuento.")
        vct = 0.1 * vc  // Se calcula el 10% de descuento
        vct = vc - vct  // Se resta el descuento al valor original
        alert("el valor total de su compra es" + vct)
        break;

        case "vip":
        alert("20% de descuento.")
        vct = 0.2 * vc  // Se calcula el 20% de descuento
        vct = vc - vct  // Se resta el descuento al valor original
        alert("el valor total de su compra es" + vct)

        default:
            alert("Tipo de cliente no válido."); // Por si se escribe mal o no coincide
    }
}


function contador(){
    alert("ESTE ALGORITMO CUENTA LOS NUMERO POSITIVOS Y NEGATIVOS INGRESADOS POR EL USUARIO")
    let positivo = 0    // Contador de números positivos
    let negativo = 0    // Contador de números negativos
    let numero = 0      // Variable para almacenar el número ingresado por el usuario

    // Solicita el primer número
    numero = parseInt(prompt("ingresa un numero(si deseas salir presiona 0"))

    // Bucle que se repite mientras el número no sea 0
    while(numero!=0){
        if(numero>0){
            positivo++  // Si el número es positivo, incrementa el contador de positivos
        }
        else if (numero<0){
            negativo++  // Si el número es negativo, incrementa el contador de negativos
        }
    // Solicita un nuevo número para seguir el ciclo o salir si es 0
    numero = parseInt(prompt("ingresa un numero(si deseas salir presiona 0"))
    }
    // Muestra el total de números positivos y negativos ingresados
    alert("la cantidad de positivos contados son" + positivo + " \n y de negativos son" + negativo);
}


function contraseña(){
    alert("ESTE ALGORTIMO PERMITE AL USUARIO ESCRIBIR UNA CONTRASEÑA CON UN NUMERO LIMITADO DE INTENTOS")
    let contraseña = "" // Variable para guardar la contraseña que ingresa el usuario
    let intentos = 0    // Contador de intentos

    // Primer intento: se solicita la contraseña
    contraseña = prompt("ingrese la contraseña")

    // Ciclo que se ejecuta mientras los intentos sean menores a 2
    while (intentos<2)
        if (contraseña==="s3cret0"){
            alert("Bienvenido") // Si la contraseña es correcta, da la bienvenida
            return; // Termina la función si la contraseña fue correcta
        }
        else{
            intentos++  // Aumenta el contador de intentos si fue incorrecta
            contraseña = prompt("ingrese la contraseña nuevamente")
        }
     // Si se llega aquí, es porque ya se hicieron 2 intentos y fallaron
    alert("numero de intentos excedido")
}


function acumulador() {
    alert("ESTE ALGORITMO ACUMULA LA CANTIDAD DE PRODUCTOS INGRESADOS CON SU PRECIO")
    let total = 0;  // Variable que acumula la suma total de los valores ingresados
    let contador = 0;   // Contador para saber cuántos productos se han ingresado
    let valor = 0;  // Variable para guardar temporalmente el valor de cada producto

    // Mientras el total acumulado sea menor a 100000, se sigue pidiendo valores
    while (total < 100000) {
        // Se solicita al usuario ingresar el valor de un producto
        valor = parseFloat(prompt("Ingrese el valor del producto:"));
        // Si el valor ingresado es mayor que 0, se acumula
        if (valor > 0) {
            total += valor; // Se suma el valor al total
            contador++;     // Se incrementa el contador de productos
        } else {
            // Si el valor no es válido, se muestra un mensaje de advertencia
            alert("Ingrese un valor válido mayor que 0.");
        }
    }
    // Una vez que el total llega a 100000 o más, se muestra un resumen
    alert("Monto total acumulado: $" + total + "\nCantidad de productos ingresados: " + contador);
}


function estudiantes() {
    alert("ESTE ALGORITMO PERMITE INGRESAR HASTA 30 ESTUDIAMTES, LUEGO MUESTRA LA LISTA DE LOS ESTUDIANTES INGRESADOS")
    let estudiantes = [];   // Se declara un arreglo vacío para guardar los nombres de los estudiantes
    let nombre = "";        // Variable temporal para guardar el nombre ingresado por el usuario
    let contador = 0;       // Contador para llevar el número de estudiantes registrados

    // Bucle que se ejecuta hasta que se registren 30 estudiantes o se escriba "fin"
    while (contador < 30) {
        nombre = prompt("Ingrese el nombre del estudiante (o escriba 'fin' para terminar):");

        // Si el usuario escribe "fin" (en cualquier combinación de mayúsculas/minúsculas), se sale del bucle
        if (nombre.toLowerCase() === "fin") {
            break;
        }

        // Si el nombre no está vacío, se agrega al arreglo
        if (nombre !== "") {
            estudiantes.push(nombre);   // Agrega el nombre al arreglo
            contador++;     // Incrementa el contador
        } else {
            // Si el nombre está vacío, muestra una advertencia
            alert("Nombre no válido, intente nuevamente.");
        }
    }
    // Al finalizar, muestra cuántos estudiantes se registraron y sus nombres en una lista
    alert("Número de estudiantes registrados: " + estudiantes.length + "\nListado:\n" + estudiantes.join("\n"));
}


function tabla(){
    alert("ESTE ALGORITMO PERMITE VER LA TABLA DE MULTIPLICAR DE UN NUMERO ELEGIDO POR EL USUARIO DEL 1 AL 20")
    let n = 0   // Variable para guardar el número ingresado por el usuario
    let resultado = 0       // Variable para guardar el resultado de la multiplicación

    n = parseInt(prompt("ingrese el numero del 1 al 20"))   // Solicita un número al usuario y lo convierte a entero

    if(n<=20){  // Verifica que el número sea igual o menor a 20
        for(let i=1;i<=10;i++){     // Bucle que va del 1 al 10 para generar la tabla de multiplicar
            resultado = n*i     // Se calcula el resultado de multiplicar n por el valor actual de i
            alert("el resultado es" + resultado)        // Muestra el resultado al usuario
        }
    }
    else{
        alert("numero no valido")       // Si el número es mayor a 20, muestra un mensaje de error
    }
}


function Naturales() {
    alert("ESTE ALGORITMO SUMA LOS NUMEROS DE UN NUMERO DADO")
    let N = 0;  // Variable para guardar el número ingresado por el usuario
    let suma = 0;       // Variable para acumular la suma de los números naturales

    // Solicita al usuario un número N y lo convierte a número entero
    N = parseInt(prompt("Ingrese un número N para sumar los primeros N números naturales:"));

    // Valida que el número ingresado sea mayor que 0
    if (N > 0) {
        // Bucle que va desde 1 hasta N, sumando cada número a la variable 'suma'
        for (let i = 1; i <= N; i++) {
            suma += i;
        }
        // Muestra el resultado al usuario
        alert("La suma de los primeros " + N + " números naturales es: " + suma);
    } else {
        // Si el número ingresado no es mayor que 0, muestra mensaje de advertencia
        alert("Debe ingresar un número mayor que 0.");
    }
}


function caracteres() {
    alert("ESTE ALGORITMO SUMA LOS CARACTERES DE LAS PALABRAS DADAS POR EL USUARIO")
    let cantidad = 0;   // Variable para guardar cuántas palabras ingresará el usuario
    let palabra = "";   // Variable para almacenar cada palabra ingresada
    let caracteres = 0; // Variable para contar los caracteres de cada palabra

    // Solicita al usuario cuántas palabras quiere ingresar y convierte la entrada a número entero
    cantidad = parseInt(prompt("¿Cuántas palabras deseas ingresar?"));

    // Verifica que la cantidad ingresada sea mayor que 0
    if (cantidad > 0) {
        // Bucle que se repite 'cantidad' de veces para pedir cada palabra
        for (let i = 1; i <= cantidad; i++) {
            // Solicita una palabra al usuario
            palabra = prompt("Ingrese la palabra #" + i);
            // Obtiene la longitud de la palabra (número de caracteres)
            caracteres = palabra.length;
            // Muestra el resultado: cuántos caracteres tiene la palabra ingresada
            alert("La palabra '" + palabra + "' tiene " + caracteres + " caracteres.");
        }
    } else {
        // Si el número ingresado es 0 o negativo, muestra un mensaje de advertencia
        alert("Debe ingresar una cantidad mayor que 0.");
    }
}


function secuencia(){
    alert("ESTE ALGORITMO MUESTRA LA CANTIDAD DE NUMEROS PARES QUE UN USUARIO DESEA VER")

    // Solicita al usuario cuántos números pares quiere ver y convierte la entrada a entero
    let numero = parseInt(prompt("ingrese la cantidad de numeros pares que desea ver"))

    // Bucle que se repite desde 1 hasta el número ingresado por el usuario
    for(i=1; i<=numero;i++){

        // Calcula el número par correspondiente multiplicando 'i' por 2
        let resultado = i*2

        // Muestra el número par en una alerta
        alert("los numeros son" + resultado)
    }
}


function registronotas (){
    alert("El sistema solicita ingresar el nombre de un estudiante y luego permite registrar las notas de 5 materias. Al finalizar, muestra cada materia con su respectiva nota y calcula el promedio general. Si alguna nota es inferior a 3.0, el estudiante queda en riesgo académico")

    // Solicita al usuario el nombre del estudiante
    let estudiante = prompt("ingrese el nombre del estudiante")

    // Arreglos para guardar los nombres de las materias y las notas correspondientes
    let materias = []
    let notas = []

    // Variables para acumular la suma de las notas y calcular el promedio
    let suma = 0
    let promedio = 0

    // Bucle que se repite 5 veces para registrar las materias y sus notas
    for(i=0;i<5;i++){
        // Solicita el nombre de la materia
        let materia = prompt("ingrese la materia")

        // Solicita la nota de esa materia y la convierte a número decimal
        let nota = parseFloat(prompt("ingrese la nota o promedio " + materia))

        // Verifica si la nota es inferior a 3.0 y muestra alerta correspondiente
        if (nota<3.0){
            alert("El estudiantes esta en riesgo academico")
        }
        else{
            alert("buen promedio academico")
        }

        // Guarda la nota y la materia en los respectivos arreglos
        notas.push(nota)
        materias.push(materia)
    }

    // Bucle para mostrar las materias y sus notas, y calcular la suma total
    for (let i = 0; i < materias.length; i++) {
        
        alert("El promedio de " + estudiante + " en la materia " + materias[i] + " es: " + notas[i])

        suma =suma + notas[i]

    }
    // Calcula el promedio general
    promedio = suma / notas.length

    // Muestra el promedio general del estudiante
    alert("el promedio general del estudiante" + estudiante + " es " + promedio)
    
}


function encuesta(){
    alert("ESTE ALGORTIMO REGISTRA LA SATISFACCION DE LOS USUARIOS CON RESPECTO A UNA ENCUESTA, LUEGO MUESTRA LAS RESPUESTAS DE LA SATISFACCION Y UN PROMEDIO GENERAL")
    let respuesta = []
    let satisfaccion = 0
    let suma = 0
    let promedio = 0
    let n1 = 0
    let n2 = 0
    let n3 = 0
    let n4 = 0
    let n5 = 0

    for (let i = 1; i<11; i++){
        satisfaccion = parseInt(prompt("indique cual fue su satisfaccion de 1 a 5" + "usuario numero" + i))

        // Contador para cada nivel de satisfacción
        switch(satisfaccion){
            case 1:
                n1++
                break;
            case 2:
                n2++
                break;  
            case 3:
                n3++
                break;
            case 4:
                n4++
                break;
            case 5:
                n5++
                break;
            default:
                alert("escala no valida")
        }
        respuesta.push(satisfaccion)    // Guarda la respuesta válid
    }

    // Muestra el conteo de cada nivel de satisfacción
    alert("la cantidad de respuestas con satisfaccion 1 es " + n1)
    alert("la cantidad de respuestas con satisfaccion 2 es " + n2)
    alert("la cantidad de respuestas con satisfaccion 3 es " + n3)
    alert("la cantidad de respuestas con satisfaccion 4 es " + n4)
    alert("la cantidad de respuestas con satisfaccion 5 es " + n5)

    // Calcula la suma de todas las respuestas para obtener el promedio
    for (i=0;i<respuesta.length;i++){
        suma+=respuesta[i]
    }
    promedio = suma/10  // Calcula el promedio general

    // Informa si la mayoría de usuarios están satisfechos o no
    if(promedio>=4){
        alert("la mayoría se mostró satisfecha con un promedio de " + promedio )
    }
    else{
        alert("la mayoria se mostro insatisfecha con un promedio de " + promedio)
    }
}


function temperatura(){
    alert("ESTE ALGORITMO DETERMINA LA TEMPERATURA MAXIMA Y MINIMO DE DIFERENTES DIAS")
    let temperatura=[22,24,21,23,25,26,22]
    let maximo = Math.max(...temperatura)   // Calcula la temperatura máxima
    let minimo = Math.min(...temperatura)   // Calcula la temperatura mínima
    let dias = 0
    let promedio = 0
    let suma = 0

    for (i=0;i<temperatura.length;i++){
        suma+=temperatura[i]    // Suma todas las temperaturas

        if(temperatura[i]>23){
            dias++  // Cuenta los días con temperatura mayor a 23
        }
    }
    promedio=suma/7 // Calcula el promedio de la semana

    // Muestra los resultados al usuario
    alert("el promedio de las temperaturas es " + promedio + "\n la temperatura maxima es " + maximo + "\n la temperatura minima es " + minimo + "\n la cantidad de dias que superaron los 23 grados fueron " + dias )
}


function aprobados(){
    alert("ESTE ALGORITMO DETERMINA POR CALIFICACIONES LOS ESTUDIANTES APROBADOS Y NO APROBADOS")
    let calificaciones = [4.5,2.9,3.7,1.8,4.2,3.0,2.5,5.0]
    let notasAprobadas = 0
    let aprobados = []  // Almacena las notas aprobadas
    let noAprobados = 0
    let promedio = 0
    let suma = 0

    for (i=0;i<calificaciones.length;i++){
        if(calificaciones[i]>=3.0){
            notasAprobadas++        // Cuenta las notas aprobadas
            aprobados.push(calificaciones[i])       // Guarda la nota aprobada
            suma+=calificaciones[i]     // Suma solo las notas aprobadas
        }

        else{
            noAprobados++       // Cuenta las notas reprobadas
        }
    }

    promedio=suma/notasAprobadas        // Calcula el promedio de las notas aprobadas

    // Muestra el resultado al usuario
    alert("las notas aprobadas fueron " + aprobados + "\n reprobaron " + noAprobados + "\n aprobaron " + notasAprobadas + "\n el promedio de las notas aprobadas es " + promedio)
}


function usuario(){
    alert("ESTE ALGORITMO PERMITE AL SUSUARIO REGISTRARSE Y POSTERIORMENTE INICIAR SESION CON LOS DATOS ANTERIORMENTE INGRESADOS")

    // declara los objetos
    let usuario = {
        nombre:"",
        correo:"",
        contraseña:"" 
    }

    // para registrase

    usuario.nombre = prompt("ingrese su nombre")
    usuario.correo = prompt("ingrese su correo")
    usuario.contrasena = prompt("ingrese su contraseña")

    alert("SE HA REGISTRADO CORRECTAMENTE")

    let intentos = 0
    while(intentos<3){
        intentos++

        // Solicita datos para el inicio de sesión
        nombre = prompt("ingrese su nombre")
        correo = prompt ("ingrese su correo")
        contrasena = prompt ("ingrese su contraseña")

        // Verifica si los datos coinciden con los registrados
        if( nombre === usuario.nombre && correo === usuario.correo && contrasena === usuario.contrasena){  
            alert("bienvenido")
            return; // Finaliza si el acceso es correcto
        }
        else{
            alert("DATOS INVALIDOS")
        }
    }
     // Si se exceden los intentos
    alert("CUENTA BLOQUEDA")
}


function contactos(){
    let usuarios = []
    let cantidadUsuarios = 5

    // Registro de los usuarios
    for(let i = 1; i <=5; i++){
        let variableNombre = prompt("ingrese el nombre del usuario N" + i)
        let variableEmail = prompt("ingrese el email del usuario N" + i)
        let variableNumero = prompt("ingrese el numero del usuario N" + i)

        // Se guarda cada usuario como un objeto
    usuarios.push(
        {
            nombre : variableNombre,
            email : variableEmail,
            numero : variableNumero
        }
    )
    }

    // Búsqueda de un usuario por nombre
    let nombreIngresado = prompt("ingrese el nombre que desea buscar")
    
    let usuarioEncontrado = null

    // Recorre la lista para encontrar coincidencia
    for(let i=0;i<usuarios.length;i++){
        if (
            usuarios[i].nombre === nombreIngresado
        ){
            usuarioEncontrado = usuarios[i]
            break;
        }
    }

    // Si se encontró el usuario, se muestra su información
    if(usuarioEncontrado){
        alert("BIENVENIDO " + usuarioEncontrado.nombre + "con el numero " + usuarioEncontrado.numero + "y correo " + usuarioEncontrado.email)
        
    }
    else{
        alert("DATOS DE ACCESO INVALIDOS")
    }

    // Opción para editar información del usuario
    let editar = prompt("desea editar algun valor? si es asi, escriba cual: (nombre, email, numero) sino, escriba no")

    if (editar === "no"){
        alert("proceso terminado con exito")
    }

    // Edición de nombre
    else if(editar==="nombre" ){
        usuarioEncontrado.nombre=prompt("ingrese el nuevo nombre")
        alert("BIENVENIDO " + usuarioEncontrado.nombre + " con el numero " + usuarioEncontrado.numero + " y correo " + usuarioEncontrado.email)
    }

    // Edición de email
    else if(editar==="email" ){
        usuarioEncontrado.email=prompt("ingrese el nuevo email")
        alert("BIENVENIDO " + usuarioEncontrado.nombre + " con el numero " + usuarioEncontrado.numero + " y correo " + usuarioEncontrado.email)
    }

    // Edición de número
    else if(editar==="numero" ){
        usuarioEncontrado.numero=prompt("ingrese el nuevo numero")
        alert(" BIENVENIDO " + usuarioEncontrado.nombre + " con el numero " + usuarioEncontrado.numero + " y correo " + usuarioEncontrado.email)
    }
}


function carrito(){
    alert("ESTE ALGORITMO IMPRIME EL TOTAL DE LOS PRODUCTOS COMPRADOS POR EL USUARIO")

    // Lista de productos disponibles con sus precios
    let carrito = [
    {
        nombre : "libra arroz",
        precio : 2000
    },
    {
        nombre : "libra de azucar",
        precio : 2500
    },
    {
        nombre : "cuveta de huevos",
        precio : 12000
    },
    {
        nombre : "libra de harina",
        precio : 3000
    }
]
    let compras = ""
    let cantidad = 0
    let totalArroz = 0
    let totalHarina = 0
    let totalAzucar = 0
    let totalHuevos = 0

    let total = 0

    // Bucle para permitir múltiples compras hasta que el usuario escriba "total"
    while(compras!=="total"){

        compras = prompt("que productos desea comprar \n libra de Harina \n cuveta de huevos  \n libra de arroz  \n libra de azucar \n si desea ver el total, escriba (total)")

        switch(compras){

            case "libra de arroz":
                cantidad=parseInt(prompt("que cantidad de libras de arroz desea comprar"))

                for(i=0; i<carrito.length;i++){
                    totalArroz=carrito[0].precio*cantidad   // Calcula total arroz
                }
                break;

            case "libra de harina":
                cantidad=parseInt(prompt("que cantidad de libras de harina desea comprar"))

                for(i=0; i<carrito.length;i++){
                    totalHarina=carrito[0].precio*cantidad  // Calcula total harina
                }
                break;

            case "cuveta de huevos":
                cantidad=parseInt(prompt("que cantidad de cuvetas de huevos desea comprar"))

                for(i=0; i<carrito.length;i++){
                    totalHuevos=carrito[2].precio*cantidad  // Calcula total huevos
                }  
                break;              

            case "libra de azucar":
                cantidad=parseInt(prompt("que cantidad de libras de azucar desea comprar"))

                for(i=0; i<carrito.length;i++){
                    totalAzucar=carrito[1].precio*cantidad  // Calcula total azúcar
                }  
                break;         
        }
    }
    // Suma de todos los productos comprados
    total=totalArroz+totalAzucar+totalHarina+totalHuevos
    alert(total)
}


function peliculas(){

    alert("Algoritmo que permite buscar peliculas por genero y ver estrenos del 2000 en adelante")

    // Base de datos: arreglo de películas
    const peliculas = [
        { titulo: "Inception", genero: "ciencia ficcion", año: 2010 },
        { titulo: "Titanic", genero: "romance", año: 1997 },
        { titulo: "Interstellar", genero: "ciencia ficcion", año: 2014 },
        { titulo: "Coco", genero: "animacion", año: 2017 }
        ];  

    alert("se tienen los siguientes generos \nciencia ficcion \nromance \nanimacion")

    // Solicitar género al usuario
    let generoPelicula = prompt("¿Que genero le gustaria ver?")

     // Variable donde se almacenarán las coincidencias encontradas por género
    let generoEncontrado = ""


      // Recorrer todas las películas y buscar coincidencias por género
    for(i=0;i<peliculas.length;i++){
        if(peliculas[i].genero === generoPelicula){
             // Si el género coincide, se agrega la película al mensaje final
            generoEncontrado += peliculas[i].titulo + "-" + peliculas[i].año + "\n"
        }
    }

    // Verificar si se encontró alguna película del género solicitado
    if (generoEncontrado !== ""){
        alert("Catálogo de películas del género " + generoPelicula + ":\n" + generoEncontrado)
    } else {
        alert("No se encontraron películas del género " + generoPelicula)
    }


     // Variable para almacenar las películas estrenadas después del año 2000
    let mensajeRecientes = ""

    // Recorrer todas las películas y filtrar las que se estrenaron después del 2000
    for (let i = 0; i < peliculas.length; i++){
        if (peliculas[i].año > 2000){

            // Agregar cada película reciente al mensaje
            mensajeRecientes += peliculas[i].titulo + "-" +peliculas[i].año + " \n"
        }
    }

    alert("Películas estrenadas después del año 2000: \n" + mensajeRecientes)
}


function placas(){
    alert("Algortimo que debe permitir al usuario ingresar una placa, buscar el vehículo correspondiente y mostrar sus datos. Si no existe, debe mostrar un mensaje de error.")

    // Base de datos: arreglo de películas
    const vehiculos = [
        { placa: "ABC123", marca: "Toyota", modelo: 2020 },
        { placa: "XYZ789", marca: "Chevrolet", modelo: 2018 },
        { placa: "LMN456", marca: "Ford", modelo: 2022 }
    ];

    // Solicitar el la placa
    let buscarPlaca =  prompt("Ingrese el numero de la placa")

    // variable donde se almacenaran las coincidencias encontradas
    let placaEncontrada = ""

    for(i=0;i<vehiculos.length;i++){
        if(vehiculos[i].placa === buscarPlaca){
            placaEncontrada = vehiculos[i].marca + "-" + vehiculos[i].modelo
            alert(placaEncontrada)
            break;
        }
        else{
            alert("PLACA NO ENCONTRADA")
            break;
        }
    }
}





// EVENTOS

document.addEventListener('DOMContentLoaded', function(){
    document.getElementById('promedio').addEventListener('click',promedio)
    document.getElementById('edad').addEventListener('click',etapa)
    document.getElementById('tiempo').addEventListener('click',tiempo)
    document.getElementById('operaciones').addEventListener('click',operaciones)
    document.getElementById('estratos').addEventListener('click',estratos)
    document.getElementById('masa').addEventListener('click',masa)
    document.getElementById('sueldo').addEventListener('click',sueldo)
    document.getElementById('sangre').addEventListener('click',sangre)
    document.getElementById('notas').addEventListener('click',notas)
    document.getElementById('descuento').addEventListener('click',descuento)
    document.getElementById('contador').addEventListener('click',contador)
    document.getElementById('contraseña').addEventListener('click',contraseña)
    document.getElementById('acumulador').addEventListener('click',acumulador)
    document.getElementById('estudiantes').addEventListener('click',estudiantes)
    document.getElementById('tabla').addEventListener('click',tabla)
    document.getElementById('Naturales').addEventListener('click',Naturales)
    document.getElementById('caracteres').addEventListener('click',caracteres)
    document.getElementById('secuencia').addEventListener('click',secuencia)
    document.getElementById('registronotas').addEventListener('click',registronotas)
    document.getElementById('encuesta').addEventListener('click',encuesta)
    document.getElementById('temperatura').addEventListener('click',temperatura)
    document.getElementById('aprobados').addEventListener('click',aprobados)
    document.getElementById('usuario').addEventListener('click',usuario)
    document.getElementById('contactos').addEventListener('click',contactos)
    document.getElementById('carrito').addEventListener('click',carrito)
    document.getElementById('peliculas').addEventListener('click',peliculas)
    document.getElementById('peliculas').addEventListener('click',peliculas)
    document.getElementById('placas').addEventListener('click',placas)
});
