//OOPS in JavaScript
    //class
    //Object

//Object -> Collection of Properties and methods
    //method is just a function
    let obj={
        name:"Dinkar Kumar",
        email: "dinkar123@gmail.com",

        printname(){
            console.log(this.name);
        },
        // printemail:function(){

        // },
        
    }

    console.log(obj);
    obj.printname()

    // let prod1={
    //     name: 'iphone 17',
    //     price:  350000
    // }
    // let prod2={
    //     name: 'iphone 16',
    //     price:  250000
    // }

    // console.log(prod1);
    // console.log(prod2);

//Constructor Function

    // function product(name,price){
    //     return {name,price}
    // }

    // let p1=product('iphone 17',350000)
    // let p2=product('iphone 17 ultra pro infinity',450000)
    // console.log(p1);
    // console.log(p2);

    // function product(name,price){
    //     this.name=name;
    //     this.price=price;
    //     return this;
    // }

    // //new (keyword)=> works in 4 steps
    //     //1) new empty object gets created
    //     //2) object get linked to prototype of their constructor function  //linking->prototype
    //     //3) object get bound as this
    //     //4) return object

    // let p1=new product('iphone 17',350000)
    // let p2=new product('iphone 17 ultra pro infinity',450000)
    // console.log(p1);
    // console.log(p2);

    //Class
        class product{
            constructor(name,price){
                this.name=name;
                this.price=price;
            }
        }

        let p3=new product('samsung',55000)
        console.log(p3);