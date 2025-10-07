console.log("hello..")

function searchfood(item){
    console.log("searching start for",item,"......")
    setTimeout(function timer1(){
        let data=`list of ${item}`
           return data
    },3000)

}
let result=searchfood("burger")
console.log(result)