//"shortcut messenger”
//1. Default Functions:
function myFun(){
    console.log("This is Default Javascript Function");
}
myFun();

function myName(Name){
    console.log("Hello"+Name);
}
myName("Ram");

//2. Anonymous Function: [Name illa function]
//Student handwriting note (name illa but note iruku)
var myFun2=function(){
    console.log("This is Anonymous Function");
} 
myFun2();

var myName2=function(Name){
    console.log("Hello"+Name);
}
myName2("Shri");

//3. Arrow Function: [Teacher (JS) sonna: “Whenever I say MyFun(), you reply something!”
//Student (Arrow) → “Ok mam, I’ll reply: This is Arrow Function.”]

//(a) Basic arrow:
var MyFun=()=>{
    return "This is Arrow Function";
}
console.log(MyFun());

//(b) One Parameter: 
var MyName=(Name)=>{
    console.log("Hello"+Name);
}
MyName("Sheji");

//(c) Two Parameters: [no return, no brackets, just instant output.]
var MyFun=(Name1, Name2)=>"Hello"+Name1+" and "+Name2;
console.log(MyFun("Gayu","Anil"));

//(d) Returning Object:
var MyFunn=Name=>({MyName:Name});
console.log(MyFunn("Sam"));

//(e) Arrow Function with multiple Values(object)
var MyFun1=(Name,Address)=>{
    var data=({MyName:Name,MyAddress:Address});
    console.log(data);
    console.log(data.MyName,data.MyAddress);
};
MyFun1("Albert","Karur");
