//Basic logs
console.log(20);
console.log(3.5);
console.log("Shri");
console.log([10,20,30,40,50]);

//Objects and Tables
console.log({Myname: "Shri", Age: 20, City: "Trichy"});
console.table({Myname: "Shri", Age:20, Department:"CS", Address:"Trichy"});
console.table([
    {Myname: "Shri", Age:20, Department:"CS", Address:"Trichy"},
    {Myname: "Sheji", Age:20, Department:"IT", Address:"Chennai"},
]);

//Warnings and Errors
console.warn("This is a warning message..!");
console.error("This is an error message..!");

//console.assert()
let limit=10;
let msg="This is not an even number.";
for(let i=2;i<=limit;i++){
    console.assert(i%2===0,{i,msg});
}

//console.count()
function MyFunction(){
    console.count();
}
MyFunction();
MyFunction();
MyFunction();

console.count("Shri");
//console.count("Shri");
console.countReset("Shri"); //Reset the count for "Shri"

//console.group()
console.group("Group-1"); // Group and GroupEnd.....!
console.log("This is Group-1");
console.group("SGroup-1");
console.log("This is SGroup-1");
console.groupEnd("SGroup-1"); // Group and GroupEnd.....!
console.groupEnd("Group-1");

//collapsed.group()
console.groupCollapsed("Group-2"); // Hide the Group-2 not show the messages....!
console.log("This is Group-2");
console.groupEnd("Group-2");

//console.time()
console.time("MyTime");
limit=5;
for(i=1;i<=limit;i++){
 console.log(i);
}
console.timeEnd("MyTime");