//includes() method is used to check whether a specific value is present inside a string or array.
//Purpose	         JavaScript	  Python
//Membership check	.includes()	  in keyword
// Eg:1
let product=["Mobile", "Laptop", "iPhone", "iPad", "Tab"];
console.log(product);
let result1=product.includes("Laptop");
console.log(result1);
let result2=product.includes("Samsung");
console.log(result2);
let result3=product.includes("tab");//case sensitive
console.log(result3);

//Eg:2
let StudentInfo=[ //<-array
 {SId:1001, SName:"Ajay"},//Object format {key: value}.
 {SId:1001, SName:"Barath"},
 {SId:1001, SName:"Mohammed"},
 {SId:1001, SName:"Ram"},
 {SId:1001, SName:"Karthi"},
];
let data=StudentInfo.map((mydata)=>{   //map() → always returns a new array
 return mydata.SName;     
});
console.log(data);   //Array of Strings

function CheckStudentName(Name){  //includes return true or false.
   if(data.includes(Name)){
      console.log(`The student name ${Name} is available...`)
   }
   else{
      console.log(`The student name ${Name} is not available...`)
   }
}
CheckStudentName("Ajay");