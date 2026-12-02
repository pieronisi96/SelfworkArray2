let a = [3, 5, 10, 2, 8];

// Calcolo della media e stampa
let b = a.reduce((acc,n) => acc + n) / a.length;
console.log(`Media dei valori: ${b}`);

// Calcolo dei valori minori alla media e stampa
let c = a.filter( (elemento) => {

    if (elemento < b) {
        return elemento;
    }

});

console.log(c);

// Calcolo dei valori superiori alla media e stampa
let d = a.filter( (elemento) => {

    if (elemento > b) {
        return elemento;
    }

});

console.log(d);

