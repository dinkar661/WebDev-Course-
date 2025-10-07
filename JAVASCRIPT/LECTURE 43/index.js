
//async and await

// function pro(){
//     return new Promise(function pro1(res,rej){
//         setTimeout(()=>{
//            res("helloo")  
//         },10000)
//     })
// }

// async function fun1(){
//     console.log("start");
//     let x=await pro();
//     console.log("end");
//     console.log(x);
//     return "data";
// }

// let x=fun1();
// console.log(x);

// fun1().then((data)=>{
//     console.log(data);
// })


function searchFood(item) {
    return new Promise(function fun1(res, rej) {
        console.log("searching start for", item, ".....");
        setTimeout(function timer1() {
            let data = `list of ${item}`;
            res({ item, data });
        }, 3000);
    });
}

function orderFood(item) {
    return new Promise(function fun2(res, rej) {
        console.log("Select ", item);
        setTimeout(function timer2() {
            let id = Math.floor(Math.random() * 999999);
            res({id, item});
        }, 4000);
    });
}

function payment(item, id) {
    return new Promise(function fun3(res, rej) {
        console.log(`payment starting for ${item} with id no.`, id);
        setTimeout(function timer3() {
            let status = true;
            res(status);
        }, 6000);
    });
}


async function foodorder(item){
    let res1=await searchFood(item)
    let res2=await orderFood(res1.item)
    console.log("order created succesfully with id no.",res2.id);
    let res3=await payment(res2.item,res2.id)
    console.log(res3);
}

foodorder("kadhai paneer")

// let result = searchFood("dal chawal")
//     .then(function consume1(detail) {
//         console.log(detail.data);
//         return orderFood(detail.item);
//     })
//     .then(function consume2(detail2) {
//         console.log("order created successfully with id no.", detail2.id);
//         return payment(detail2.item, detail2.id);
//     })
//     .then(function consume3(status) {
//         console.log("Payment successfull with status", status);
//     });
