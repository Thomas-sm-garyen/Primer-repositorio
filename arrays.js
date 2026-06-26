//& Arrays : son listas donde podemos modificar su estructura 
let carrito = ["Pizza", "Gaseosa", "Postre", "Helado"];
console.log(carrito);

let carrito2 = [3, "Gaseosa", "Postre"];
console.log(carrito2);
console.log(carrito[0]);   
console.log(carrito[5]);   

let usuario = ["Pedrito", "Ana"];
let carrito3 = ["Pizza", "Gaseosa"];

carrito3.push("Postre");      // agrega al final
console.log(carrito3);        // [ 'Pizza', 'Gaseosa', 'Postre' ]
carrito3.pop();               // elimina el último
console.log(carrito3);        // [ 'Pizza', 'Gaseosa' ]

carrito3[0] = "Hamburguesa";  // cambia el de la posición 0
console.log(carrito3);        // [ 'Hamburguesa', 'Gaseosa' ]
console.log(carrito3.length);







