let student={
    name: "Dinkar Kumar",
    rollno: 240101272,
    //  printinfo: function() {
    //     console.log(`Name: ${this.name}, Roll No. : ${this.rollno}`);
    // }
};

let student2={
    name: "Nishant Kumar",
    rollno: 246697900,
};

let student3={
    name: "Aryan Kumar",
    rollno: 246697999,
};

 function printinfo(branch,cgpa) {
        console.log(`Name: ${this.name}, Roll No. : ${this.rollno}, Branch: ${branch}, CGPA: ${cgpa}`);
}
// student.printinfo.call(student3)

// printinfo.call(student,"CSE","8.41")
// printinfo.apply(student3,["IT","8.50"])

let newinfo=printinfo.bind(student2,"CSE","9.0")
// console.log(newinfo);  //bind returns function so we have to call it
newinfo()