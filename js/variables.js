//var, let, const, nothing

// var → function scope, not block scope.
// Redeclare + Reassign both allowed.
// Local var hides global one inside the function.

//using var
var myVar="Shri"; //Global Variable
console.log("Outside Function:" +myVar);

function varFunction(){
    var myVar="Sheji"; //Local Variable
    console.log("Inside Function:" +myVar);
    var myVar="Yoga";   //Inside function only
    console.log(myVar)
}
varFunction();
var myVar="Re"; //Redeclare allowed //outside function("Shri--Re")
console.log("After Redeclare:" +myVar);

//using let
// let mylet="Shri"; //Global (block scope)
// console.log("Outside Function:" +mylet);

// function letFunction(){
//     let mylet="Sheji"; //Local Variable
//     console.log("Inside Function:"+mylet);

//     //let mylet="yoga"; not allowed (redeclare in same scope)
//     mylet="yoga"; //Reassign allowed
//     console.log(mylet);
// }
// letFunction();

let mylet="Re"; //not allowed (redeclare in same scope)
mylet="Re"; //Reassign allowed
console.log("After Reassign:" +mylet);