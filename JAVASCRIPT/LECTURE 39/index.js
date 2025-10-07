// console.log("hello...")


//callback function

// function hello(para1){
//     console.log("inside hello")
//     // console.log(para1)
//     para1()
// }

// function cb(){
//     console.log("inside callback");
// }

// hello(cb)

//closures

// function fun1(text){
//     function fun2(){
//         console.log(text)
//     }
//      return fun2
// }

// let res=fun1("from fun 1")
// // console.log(res)
// res()

//set interval

// setInterval(function hello(){
//     console.log("hello")
// },1000)

const body=document.getElementsByTagName("body")

function colorchange(){
    let colorstring='0123456789abcdef'
    let color=""
   for(let i=0;i<6;i++){
     randnum=Math.floor(Math.random()*colorstring.length)
     color=color+colorstring[randnum]
   }

   body[0].style.backgroundColor=`#${color}`

  }

setInterval(colorchange,2000)

//set timeout

// setTimeout(function(){
//     console.log("settimeout");
// },3000)


