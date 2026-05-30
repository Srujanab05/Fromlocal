let sec = document.querySelector("section");

console.log(`all nodes = ${sec.childNodes}`);
console.log(`only elements = ${sec.children}`);

console.log(`child 1 = ${sec.children[0]}`);
console.log(`child 2 = ${sec.children[1]}`);
console.log(`child 3 = ${sec.children[2]}`);


let box = document.getElementById("demo");

console.log(`parent = ${box.parentElement}`);
console.log(`parent node = ${box.parentNode}`);

console.log(`prev = ${box.previousElementSibling}`);
console.log(`next = ${box.nextElementSibling}`);