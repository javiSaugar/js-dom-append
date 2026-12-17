let h1 = document.createElement("h1");
h1.innerText = " Creado desde JS ";

let foto = document.createElement("img");
foto.src = "./imagenes/polo.jpg"
//foto.setAttribute("src",":/imagenes/polo.jpg");
let div1 = document.createElement("div");
//div1.appendChild(foto);
document.querySelectorAll("div")[0].appendChild(h1);
document.querySelectorAll("section")[1].appendChild(div1.appendChild(foto));
//nav
let nav = document.createElement("nav");
document.body.appendChild(nav);