console.log("India won")
// function sum(...num){//rest operator
//     // let total=a+b+c
//     // console.log(total)
//     console.log(num)
// }
// sum(4,5,6)

//spread

// let arr=[4,5,67,42,5,334,345]
// let arr2=[7,0,6,2,45,456]
// let newarr=[...arr,...arr2]//spread
// console.log(newarr)


// let arr=[3,6,23,57,86]

// //for each
// arr.forEach(function(val){
//     console.log(val)
// })

// const hello = (arr) => console.log(arr)
 
// hello(arr)


//map
// let arr=[3,6,23,57,86]

// const newArr=arr.map(function(val){
//     val+=5
//     return val
// })

// const newArr=arr.map((val)=>{
//     val*=5
//     return val
// })



//filter
// let arr=[3,6,23,57,86]
// const newArr=arr.filter((val)=>{
//     if(val<23){
//       return val
//     }
// })


// console.log(newArr)


//reduced

let arr=[3,6,23,57,86]
// let sum=0
//   for(let i=0;i<arr.length;i++){
//     sum+=arr[i]
//   }
//   console.log(sum)

// const newArr=arr.reduce((accumulator,currentvalue)=>{
//     accumulator=accumulator+currentvalue
//     return accumulator
// },1)
// console.log(newArr)


let students=[
    {name:"rinku",course:"Btech",branch:"CSE"},
    {name:"rohit",course:"Btech",branch:"Civil"},
    {name:"virat",course:"Btech",branch:"CSE"},
    {name:"dhoni",course:"Btech",branch:"CSE"},
    {name:"mukesh",course:"Btech",branch:"mechanical"},
    {name:"AKsar",course:"Btech",branch:"Civil"},
];

const newArr=students.filter((val)=>{
  if(val.branch==='Civil'){
      return val
  }  

}).map((val)=>val.name)
 console.log(newArr)