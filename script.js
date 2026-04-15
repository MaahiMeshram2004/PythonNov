
let contain=document.getElementById("contain")



let abc=document.createElement("ul")
console.log(abc)

let item1=document.createElement("li")
item1.innerText="Red"
console.log(item1)

let item2=document.createElement("li")
item2.innerText="Bule"
console.log(item2)

let item3=document.createElement("li")
item3.innerText="Green"
console.log(item3)

let item4=document.createElement("li")
item4.innerText="Yellow"
console.log(item4)

abc.append(item1,item2,item3,item4)

contain.append(abc)