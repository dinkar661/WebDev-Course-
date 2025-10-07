console.log("hello....")

//events
//event handler
const btn=document.getElementById("btn")
const body=document.querySelector("body")
// console.log(btn)
// btn.onclick=()=>{
//     console.log("hello from js file")
// }

// btn.onclick=()=>{
//     console.log("hello from js file 2")
// }


//event listner
// btn.addEventListener('click',(e)=>{
//     // eventobject.target.innertext="change"
    
//     // alert("danger")
//     const ischange=confirm("color change ?")
//     // console.log(ischange)  //return-> true or false
//     if(ischange){
//         const colorname=prompt("which color ?")  //user se input lene ke liye
//         console.log(colorname)
//         body.style.backgroundColor=`${colorname}`
//     }
//     console.log(e.target)
//     console.log("hello from js file")
// })

// btn.addEventListener('click',function(){
//     console.log("hello from js file 2")
// })

const submit=document.getElementById("submit")
const colorname=document.getElementById("colorname")
// console.log(submit)
submit.addEventListener("click",(e)=>{
    e.preventDefault()
    // console.log(e)
    body.style.backgroundColor=`${colorname.value}`
    console.log(colorname.value)

})
