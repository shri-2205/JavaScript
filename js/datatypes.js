//Primitive Datatypes
     // (i) Number.
     // (ii) String.
     //(iii) Boolean.
let Num=10;
console.log(Num+":"+typeof(Num));

let Myname="Priya";
console.log(Myname+":"+typeof(Myname));

let Isstudent=true;
console.log(Isstudent+":"+typeof(Isstudent));

//Trivial Datatypes
       //(i) Null.
       //(ii) undefned.
let phone=null; //(purposely empty)
console.log(phone+":"+typeof(phone));
 
let Mobile; //Variable iruku, but value assign pannala.
console.log(Mobile+":"+typeof(Mobile)); //(value kudukkala)

//Composite Datatypes
        //(i) Object.{}
        //(ii) Array.[]
        //(iii) Functon.
 //Object
 //syntax: Object={property-1:value-1,property-2:value-2}   
 let Address={
    Name:"Priya",
    Age:20,
    Dept:"Cs",
    District:{
        District1:"Salem",
        District2:"Ooty",
        District3:"Chennai"
    }
};   
// Address.Age=25;
// console.log(Address);
// console.log(typeof(Address));

// 3 types:
//1. Dot notation
//2. Bracket notation
//3. Key & Values notation

document.write("<h2> Accessing a value using dot notaton </h2>");
document.write("<h2>"+Address.Name+"</h2>");
document.write("<h2>"+Address.Age+"</h2>");
document.write("<h2>"+Address.Dept+"</h2>");
document.write("<h2>"+Address.District+"</h2>");
document.write("<hr/>")
document.write("<h2> Accessing a value using bracket notaton </h2>");
document.write("<h2>"+Address["Name"]+"</h2>");
document.write("<h2>"+Address["Age"]+"</h2>");
document.write("<h2>"+Address["Dept"]+"</h2>");
document.write("<h2>"+Address["District"]+"</h2>");
document.write("<hr/>")
document.write("<h2> Accessing a keys and values notaton </h2>");
document.write("<h2>"+Object.keys(Address.District)+"</h2>");
document.write("<h2>"+Object.keys(Address)+"</h2>");
document.write("<h2>"+Object.values(Address)+"</h2>");
document.write("<h2>"+Object.values(Address.District)+"</h2>");

//Array
let favcolors=["red","blue","green","yellow"];
console.log(favcolors[0]);
favcolors[6]="pink";//adding new value
console.log(favcolors.length);
console.log(typeof(favcolors));

