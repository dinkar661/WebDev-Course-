const tictac=document.querySelector('.tictac')
const boxes=document.querySelectorAll(".box")
const h1=document.getElementsByTagName('h1')
const rbtn=document.getElementById("rbtn")

let currentplayer="X"
let cnt=0
let winingcondition=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

function startgame(e){
  if(e.target.className!=="tictac"){  
   if(e.target.innerText===""){
    e.target.textContent=currentplayer
    cnt++
    winner()
    currentplayer=(currentplayer==="X")?"O":"X"
  }
    if(cnt===9){
        h1[0].innerText=`Match Draw`
    }
 }
    
}

tictac.addEventListener("click",startgame)

function winner(){
    winingcondition.forEach((item)=>{
        let index0=item[0]
        let index1=item[1]
        let index2=item[2]
        // console.log(index0,index1,index2)
        let val0=boxes[index0].innerText
        let val1=boxes[index1].innerText
        let val2=boxes[index2].innerText
        // console.log(index0,val0,index1,val1,index2,val2)

        if(val0!==''&&val1!==''&&val2!=''){
            if(val0===val1&&val0===val2){
                boxes[index0].classList.add("winnerclass")
                boxes[index1].classList.add("winnerclass")
                boxes[index2].classList.add("winnerclass")
                cnt=0
                h1[0].innerText=`winner is ${val1}`
                // console.log("winner is ",val0)
                tictac.removeEventListener('click',startgame)
            }
        }
    })
}

rbtn.addEventListener("click",()=>{
    currentplayer="X"   //reset to X
    h1[0].innerText="Tic Tac Toe"
    boxes.forEach(item=>{
        item.classList.remove("winnerclass")
        item.innerText=''
    })
    tictac.addEventListener("click",startgame)
})