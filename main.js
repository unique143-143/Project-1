let name = document.getElementById("text");
 let age = document.getElementById("age");
 let butt = document.getElementById("but");
 let a = document.getElementById("a");
 let first = document.getElementById("ab");
 let feild= document.getElementById("feild");
 
 let b= document.getElementById("b");
 
 let c=document.getElementById("c");
 

 

function but() {
 
 let ag = age.value;
 
let text = name.value;

ab.style.display=("None");
 

feild.style.display=("None");


 b.innerText=("Name:-"+text
 );
 
 c.innerText=("Age:-"+ag);
 
 let que = document.getElementById ("que");
 
 let Ag=Number(ag);
 
 let res =document.getElementById("res")
 
 if
  (Ag <=18 ){
    res.innerText=("your age is less");
 }
 else {
   res.innerText("Valid age ");
 }
 console.log(Ag)

}



