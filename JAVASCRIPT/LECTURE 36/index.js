// console.log("hello dosto....")

// const h1=document.getElementById('heading')
// heading.innerText="from js file"
// console.log(heading.innerText)
// console.log(heading)

// let arr=[34,52,24,5,2]
// console.log(arr)

const heading=document.querySelector("h1")
// console.log(heading)
heading.style.backgroundColor="red"
// heading.style.border="1px solid black"
// heading.style.borderradius="4px"

// heading.setAttribute("class","hello hello")
// heading.setAttribute("style","background-color:blue")

// heading.removeAttribute("id")

// const newtag=document.createElement("p");
// newtag.setAttribute("id","para")
// newtag.innerText="paragraph tag"

// const body=document.getElementsByTagName("body")
// // console.log(body)
// body[0].append(newtag)

// console.log(newtag)

let data=["monitor","laptop","mic","mouse","keyboard","phone"]

const ul=document.getElementById("specs")
// console.log(ul)
// const litag=document.createElement('li')
// litag.innerText="monitor"
// ul.append(litag)

for(let i=0;i<data.length;i++){
    // console.log(data[i])
   const litag=document.createElement('li')
   litag.style.backgroundColor="pink"
   litag.style.margin="5px"
   litag.style.padding="5px"
   litag.style.borderRadius="5px"
   litag.style.textAlign="center"
   litag.innerText=data[i]
   ul.appendChild(litag)
}