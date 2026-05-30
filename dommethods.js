let dom=document;
console.log(dom);

console.log(dom.head);
console.log(dom.body);
console.log(dom.URL);
console.log(dom.title="facebook");

//getelementid

let id=document.getElementById('btn');
console.log(id);
id.style.background="red";

//getelementbtclass

let cls=document.getElementsByClassName('test');
console.log(cls);
console.log(Array.isArray(cls));

let a=(Array.from(cls));
console.log(Array.isArray(a));

cls[1].style.background="yellow";

//getelementbytagname

let tagName=document.getElementsByTagName('aside');
console.log(tagName);



