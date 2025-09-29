document.writeln("<h1>BUCLES EN JAVASCRIPT</h1>")
for (let i=1;i<=5;i++){
    document.writeln("Hola "+i+"<br>" )
}
document.writeln("<br>")
for (let i=1; i<=23;i++){
    document.writeln("Juan XXIII <br>")
}
document.writeln("<br>")
for (let i=2015;i<=2025;i=i+1){
    document.writeln(i+"<br>")
}
document.writeln("<br>")
for (let i=0;i<=100;i=i+2){
    document.writeln(i)
}
document.writeln("<br> CUENTA REGRESIVA <br>")
for (let i=5;i>=0;i=i-1){
    document.writeln(i)
}
document.writeln("<br>")
document.writeln("NUMEROS PARES O IMPARES")
for (let i=1;i<=50;i=i+1){
if (i%2==0){
        document.writeln(i+" PAR<br>")
}else{
document.writeln(i+" IMPAR<br>")
}
}
document.writeln("<br>20 PRIMEROS MÚLTIPLOS<br<")
let numero = parseInt(prompt ("Ingresa un número: "))
