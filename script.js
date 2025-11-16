let elem=document.querySelectorAll('.elem')
console.log(elem);


// elem1.addEventListener('mousemove',(e)=>{


//     ImageElem1.style.left=e.x+"px"
//     ImageElem1.style.top=e.y+"px"
// })
// elem1.addEventListener('mouseenter',(e)=>{
 

//     ImageElem1.style.opacity=1 ;
// })
// elem1.addEventListener('mouseleave',(e)=>{
  

//     ImageElem1.style.opacity=0;
// })

elem.forEach((val)=>{
    console.log(val.childNodes);
   val.addEventListener("mouseenter",()=>{

       val.childNodes[3].style.opacity=1;
     
   })
 val.addEventListener("mouseleave",()=>{
    val.childNodes[3].style.opacity=0;
 
 })
    val.addEventListener("mousemove",(e)=>{

       val.childNodes[3].style.opacity=1
       val.childNodes[3].style.left=e.x+"px"
       val.childNodes[3].style.top=e.y+"px"
   })
})
