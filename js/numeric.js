// It's a numerical functons...
// 1.) isfnite()  isFinite("100")=>string will be converted to number
//The largest finite positive value is:
//Number.MAX_VALUE = 1.7976931348623157e+308
//The smallest positive non-zero value is:
//Number.MIN_VALUE = 5e-324 (≈ 4.9406564584124654e-324)
var x=10;
document.write("<h2> Finite Number: "+Number.isFinite(x)+"</h2>")
document.write("<h2> Finite Number: "+Number.isFinite(x/0)+"</h2>")
document.write("<h2> Finite Number: "+Number.isFinite(Infinity)+"</h2>")
document.write("<h2> Finite Number: "+Number.isFinite(NaN)+"</h2>") //"abc"
document.write("<h2> Finite Number: "+isFinite("abc")+"</h2>") 
document.write("<hr>");

// 2.) isInteger() //String, decimal, NaN, Infinity=>false
// var x=-5.2;
// var y="Ajay";
// document.write("<h2> Integer Number: "+isInteger(x)+"</h2>")
// document.write("<h2> Integer Number: "+Number.isInteger(y)+"</h2>")
// document.write("<hr>");

// // 3.) parseInt() [converts string into a integer.] decimal value will be ignored
var x=5;
var y="10";
var z=x+y;
document.write("<h2> ParseInteger: "+z+" = "+typeof(z)+"</h2>")//string concatenation
z=x+Number.parseInt(y);//convert to integer
document.write("<h2> ParseInteger: "+z+" = "+typeof(z)+"</h2>")
document.write("<hr>");

// // 4.) parseFloat() [It's converts string into a float points.]
var x="5.2";
var y="10.5";
document.write("<h2> ParseFloatpoint: "+x+" = "+typeof(x)+"</h2>")
z=Number.parseFloat(x)+Number.parseFloat(y);
document.write("<h2> ParseFloatpoint: "+z+" = "+typeof(z)+"</h2>")
document.write("<hr>");

// // 5.) toExponental() decimal ku munnadi 1 digit fix, apram e+power form la maathum.
var x=23456789;//e+ multiply by 10 power7.(move decimal right) e- divide by 10(move decimal left)
document.write("<h2> Exponental: "+x.toExponential()+"</h2>")
document.write("<h2> Exponental: "+x.toExponential(4)+"</h2>")
document.write("<h2> Exponental: "+x.toExponential(2)+"</h2>")
document.write("<hr>");

// 6.) toFixed() //oru no ku decimal point ku apram enna digits venum nu fix pannura method.
// var x=123.456789;
// document.write("<h2> toFixed: "+x+" = "+typeof(x)+"</h2>")
// document.write("<h2> toFixed: "+x.toFixed(2)+"</h2>")
// z=x.toFixed(5)
// document.write("<h2> toFixed: "+z+" = " + typeof(z)+"</h2>")
// document.write("<hr>");//decimal kku apram digits fix pannum.

// // 7.) toPrecision() [returns a string, with a number written with a specified length]
// var x=234567890;//total digits length including before and after decimal point
// document.write("<h2> toPrecision: "+x+" = "+typeof(x)+"</h2>")
// document.write("<h2> toPrecision: "+x.toPrecision()+"</h2>")
// z=x.toPrecision(4);
// document.write("<h2> toPrecision: "+z+" = "+typeof(z)+"</h2>")
// y=x.toPrecision(5);
// document.write("<h2> toPrecision: "+y+" = "+typeof(y)+"</h2>")
// document.write("<hr>");
// // Number	Significant Digits
// 12345	5
// 0.00789	3 (7,8,9)
// 1002	    4
// 0.00123	3 (1,2,3)
// 123.450	6 (all digits)

//  8.) toString() [It's converts number into a string.]
// var x=20;
// var y=40;
// var z=x.toString()+y.toString();
// document.write("<h2> toString: "+z+" = "+typeof(z)+"</h2>")
// document.write("<hr>");

// 9.) valueOf() [It's converts object into a number.]
// var x=new Number(55);
// document.write("<h2> valueOf: "+x+" = "+typeof(x)+"</h2>")
// z=x.valueOf();
// document.write("<h2> valueOf: "+z+" = " + typeof(z)+"</h2>")
// document.write("<hr>");

//  10.) isNaN()
// var x=55.5;
// var y="Hello";
// document.write("<h2> isNaN: "+isNaN(x)+"</h2>")
// document.write("<h2> isNaN: "+isNaN(y)+"</h2>")
// document.write("<hr>");



// Example 1: Small Number
// let num = 0.00123;
// console.log(num.toExponential(3));

// Output → 1.230e-3

// Step-by-Step 
//   0 . 0 0 1 2 3
//       ↑ ↑ ↑
//       1 2 3 steps move right


//  Decimal point 3 steps right move aagum until first non-zero digit (1) front la varum.
//  Now it becomes 1.23

// Since decimal moved right side 3 steps,
// we write × 10⁻³ (negative power).

// So final format →
//  1.23 × 10⁻³ → 1.23e-3

//  Example 2: Big Number
// let num = 123000;
// console.log(num.toExponential(2));

// Output → 1.23e+5

//  Step-by-Step Visual
//   1 2 3 0 0 0 .
//   ↑
//   move 5 steps left → until only one digit before decimal


//  Decimal point 5 steps left move aagum to get 1.23

// Since decimal moved left 5 steps,
// we write × 10⁵ (positive power).

// So final format →
//  1.23 × 10⁵ → 1.23e+5

// // Easy Way to Remember:
// Type of Number	Decimal Movement	   Power Sign	       Example Output
// Small (<1)	      Move Right	       Negative(-)	      1.23e-3
// Big (>1)	      Move Left	           Positive(+)	      1.23e+5