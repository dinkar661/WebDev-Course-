//Web Storage api => //on refreshing data will there in both case  //input->String (for both type)
    //session storage  => //on X(cross or closing of web page) of web page data will not be there
    //Local storage  => //on X(cross or closing of web page) of web page data will be there

//Session Storage
    //per origin ,  per instance(copy)
//local storage

    document.getElementById('btn').addEventListener('click',(e)=>{
        //    localStorage.setItem("store","hello ji")

        //    let data=localStorage.getItem("store")
        //    console.log(data);

        // localStorage.removeItem('store')

        // localStorage.clear()


        localStorage.setItem("data",JSON.stringify({name:"Dinkar Kumar",rollno : 240101272}))//e.target.value)
        // document.getElementById('h1').innerText=localStorage.getItem('data')
    })

    document.getElementById('h1').innerText=localStorage.getItem('data')  
