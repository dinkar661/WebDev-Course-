console.log("hello")
//array

let arr=[2,4,56,24,57,25]
console.log(arr)
// console.log(typeof arr)
console.log(arr[4])
let language=["cpp","java","Rust","c","javascript"]
console.log(language[4])
console.log(language)

let ar=[1,2,3,4,5,6]
// ar.push(40,90,50)
// ar.pop()
let newArr=ar.concat(45,67,12)
console.log(ar) 
console.log(newArr)
console.log(ar.indexOf(4))//return the index of the element
console.log(ar.join(" "))
// console.log(ar.reverse())
// console.log(ar.shift())
let newarr=ar.slice(1,4)
console.log(newarr)

for(let i=0;i<ar.length;i++){
    console.log(ar[i])
}

// let value=ar[0]
// console.log(value)
let a=[45,64,3,34,5,3]
let [first,second,third,fourth]=a
console.log(fourth)  


//OBJECT

 const obj={
    name: "Dinkar",
    id: 240101272,
    course: "B.Tech",
    Branch: "CSE",
    subject:["Computer networks","OOPS"]
 };

//  console.log(obj["name"])
console.log(obj.id)

const student=[
    {
    name: "Dinkar",
    id: 240101272,
    course: "B.Tech",
    Branch: "CSE",
    subject:["Computer networks","OOPS"] 
    },
    {
     name: "nishant",
     id: 240101272,
     course: "B.Tech",
     Branch: "CSE",
     subject:["Computer networks","OOPS"] 
    },
    {
    name: "Dinkar",
    id: 240101272,
    course: "B.Tech",
    Branch: "CSE",
    subject:["Computer networks","OOPS"] 
    },
    {
     name: "nishant",
     id: 240101272,
     course: "B.Tech",
     Branch: "CSE",
     subject:["Computer networks","OOPS"] 
    },
]
console.log(student)
console.log(student[1].name)

const obj1={
    name: "Dinkar",
    id: 240101272,
    course: "B.Tech",
    Branch: "CSE",
    subject:["Computer networks","OOPS"]
 };
 let arr1=[45,64,4,34,5,3]

 //for of loop  -> array
 for(let val of arr1){
    console.log(val)
 }

 //for in loop  -> object
 for(let val in obj1){
    console.log(obj1[val])
 }

 let str="hello"
 console.log(str+" ji")

 let newarr2=[...arr , ...arr1]
 console.log(newarr2)

 //destructuring
 const {name,id,course,...hello}=obj;
 console.log(hello)