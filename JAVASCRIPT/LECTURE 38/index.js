// console.log("hello dosto")
// //evenr propagation

// const maindiv=document.getElementById("maindiv")
// const box=document.getElementById("div1")
// // console.log(box)

// //event bubbling ->element to root
// //true->event capturing root to element
// box.addEventListener('click',()=>{
//     console.log("box")
// },true)
// maindiv.addEventListener('click',()=>{
//     console.log("maindiv")
// },true)

// document.body.addEventListener('click',()=>{
//     console.log("body")
// },true)




const box1=document.querySelector(".box1")
const box2=document.querySelector(".box2")
const items=document.getElementsByClassName("items")

// box1.addEventListener("click",()=>{
//     console.log("hello ..");
// })

for(let item of items){
    item.addEventListener('dragstart',(e)=>{
        let data=e.target
        box2.addEventListener('dragover',(e)=>{
           e.preventDefault()
           e.stopPropagation() 
        })
        box2.addEventListener('drop',()=>{
            box2.append(data)
            data=''
        })

        box1.addEventListener('dragover',(e)=>{
           e.preventDefault()
           e.stopPropagation() 
        })
        box1.addEventListener('drop',()=>{
            box1.append(data)
            data=''
        })
    })
    




    //  item.addEventListener('dragend',()=>{
    //     console.log("dragend")
    // })
    //  item.addEventListener('dragover',()=>{
    //     console.log("dragover")
    // })
    //  item.addEventListener('dragleave',()=>{
    //     console.log("dragleave")
    // })
    //  item.addEventListener('dragenter',()=>{
    //     console.log("dragenter")
    // })
}
