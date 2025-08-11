// Dom Navigation

1- firstElementChild
const productE = document.querySelector(".Products");
const firstChild = productE.firstElementChild;
firstChild.style.backgroundColor ="green";  
// 2- lastElementChild
const fruitsE = document.querySelector(".fruits");
const lastChild =fruitsE.lastElementChild;
lastChild.style.backgroundColor = "grey";
// 3- nextElementSibling
const appleE = document.querySelector(".apple");
const next =appleE.nextElementSibling;
next.style.backgroundColor = "wheat";
// 4- previousElementSibling
const onionE = document.querySelector(".onion");
const previous = onionE.previousElementSibling;
previous.style.backgroundColor = "yellow";
// 5- parentElement
const parentE = document.querySelector(".apple");
const parent = appleE.parentElement;
parent.style.color="blue";
// 6-children
const vegetablesE = document.querySelector(".vegetables");
const children = vegetablesE.children;
console.log(children);


//Create new element
let newE = document.createElement("h1");

//Chaning content
newE.textContent = "Hello, World!";
newE.style.color="red";
newE.style.backgroundColor="green";
newE.style.padding="10px";

//Appened new element
document.body.appendChild(newE);
document.body.prepend(newE);

//Appened new element in specific place
document.querySelector(".fruits").append(newE);




let btnE = document.querySelector(".btn");

const change  =  () => {

    // newE.style.color="blue";
    // newE.style.backgroundColor="yellow";
    // newE.style.padding="20px";
    // newE.textContent = "Hello, World! changed";
    if(newE.style.display==="none"){
        newE.style.display="block";
        btnE.textContent="hide"
    }
    else{
        newE.style.display="none";
         btnE.textContent = "show";
    }
   
};


// newE.addEventListener("dblclick", change);
// newE.addEventListener("click", change);
// newE.addEventListener("mouseover", change);
// newE.addEventListener("mouseout", change);
btnE.addEventListener("click", change);



let eventE = document.querySelector(".e");
// let btnE = document.querySelector(".btn");

const  down = () =>{
      eventE.textContent="😎";
      eventE.style.color="blue";
     eventE.style.backgroundColor="red";
     eventE.style.padding="20px";
};

btnE.addEventListener("click", down);
document.addEventListener("keyup", down);
document.addEventListener("keydown", down);


