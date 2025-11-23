

/*
Uppgift 1
console.log(namn); // undefined, men programmet kraschar inte
console.log(ålder); Programmet kraschar
console.log(ögonfärg); Programmet kraschar

{
    
 var namn = "Ariz Biswas Islam";
    
 let ålder = "21 år";
 
 const ögonfärg = "Svart";
 
 console.log("Jag heter", namn);
 console.log("Jag är", ålder, "gammal")
 console.log("Min ögonfärg är", ögonfärg) 
    
 }
console.log(namn);

console.log(ålder); Programmet kraschar
console.log(ögonfärg); Programmet kraschar
*/

/* Reflektion uppgift 2
var, let och const:
var gäller hela funktionen, inte bara blocket. Den "läcker ut".
let och const gäller bara inuti blocket { } (blockscope).  
const måste få ett värde direkt och kan inte ändras.
console.log() före/i/efter blocket:
Före blocket → variablerna är inte skapade ännu → ger fel.
I blocket → alla tre fungerar.
Efter blocket → bara var finns kvar, let och const är utanför sitt scope.
*/




// Uppgift 3
// Jämförelse & specialvärden

console.log("'21' == 21:", '21' == 21);     // typkonverterar
console.log("'21' === 21:", '21' === 21);   // error, för att den typkonverterar inte, behöver bara samma värde och samma typ

console.log("NaN === NaN:", NaN === NaN);           // alltid false, för att NaN är aldrig lika med något
console.log("null == undefined:", null == undefined);   // true pga att båda har 'tomt' på värde
console.log("null === undefined:", null === undefined); // false – olika typer 'object' vs 'undefined'

const isTruthy = undefined ? "truthy" : "falsy";
console.log("undefined är:", isTruthy);

/* Reflektion – Uppgift 3
'21'(string) == 21 blir true pga typkonvertering, men '21'(string) === 21 blir false eftersom === inte konverterar typ.
NaN === NaN är false (NaN är aldrig lika med något), null == undefined är true, men === är false (olika typer).
undefined är falsy, vilket syns i ternary-uttrycket. Generellt är false, 0, "", null, undefined och NaN falsy; resten truthy.
*/

// Uppgift 4
// Skapa en funktion, testa parametrar och skillnad på globalt och lokalt scope

// Global variabel
let name = "Ariz";

// Funktionsdeklaration som tar emot ett namn och returnerar en hälsning
function greet(name) {
  // Parametern 'name' gäller bara inuti funktionen
  console.log("Inuti funktionen:", name);
  return "Hej " + name + "!";
}

// Anropa funktionen med olika argument
console.log(greet("Ashik"));
console.log(greet("Akib"));

// Visa den globala variabeln
console.log("Utanför funktionen:", name);

// Testa skillnaden mellan global och lokal variabel
function testScope() {
  console.log("Innan jag skapar en lokal variabel, name =", name);
  let name = "Lokalt namn"; // skuggar den globala variabeln
  console.log("Efter jag skapat lokal variabel, name =", name);
}
testScope();

console.log("Efter testScope, global name är fortfarande:", name);

/*
Reflektion – Uppgift 4:
En funktion tar in värden (parametrar) och kan skicka tillbaka ett resultat (return).
Jag använde funktionsdeklaration eftersom den kan anropas både före och efter sin definition (hoisting).
Parametern 'name' i greet() är lokal och påverkar inte den globala variabeln med samma namn.
Den lokala variabeln "skuggar" den globala inuti funktionen.
Parameter = namnet i funktionen, argument = värdet man skickar in.
*/

