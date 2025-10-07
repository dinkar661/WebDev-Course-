

const btn=document.getElementById("genpass")
const newpass=document.getElementById("newpass")
const slider=document.getElementById("range")
const rangeval=document.getElementById("rangeval")

const uppercase=document.getElementById("caplet")
const lowercase=document.getElementById("smalet")
const number=document.getElementById("number")
const symbol=document.getElementById("symbol")
const copybtn=document.getElementById("copybtn")

rangeval.innerText=slider.value
slider.addEventListener('input',(e)=>{
        rangeval.innerText=e.target.value
})

btn.addEventListener('click',()=>{

    let capitalletter='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let smallletter='abcdefghijklmnopqrstuvwxyz'
    let numberstr='0123456789'
    let symbolstr='~!@#%$^&*()_+}{'

    let finalstr=''


    if(uppercase.checked){
        finalstr+=capitalletter
    }
    if(lowercase.checked){
        finalstr+=smallletter
    }
    if(number.checked){
        finalstr+=numberstr
    }
    if(symbol.checked){
        finalstr+=symbolstr
    }
    if(finalstr===''){
        alert("please select atleast one option")
    }
    let latestpass=''


    for(let i=0;i<slider.value;i++){
        let randomnum=Math.floor(Math.random()*finalstr.length)
        // latestpass+=finalstr[randomnum]
        latestpass+=finalstr.charAt(randomnum)
    }
    newpass.innerText=`${latestpass}`

})

copybtn.addEventListener('click',()=>{
    window.navigator.clipboard.writeText(newpass.innerText)
})