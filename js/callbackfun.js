//“Main function mudinja appuram, innum oru function-a call pannudhu — adhu callback.”
//Normal function
// function UserInput(callback){
//     const data=prompt("Enter your name:");
//     callback(data);
// }
// function Display(data){
//     //alert(Name:${data});
//     document.write("<h2>Name:"+data+"</h2");
// }
// UserInput(Display);
// document.write("<hr>");

//Addition using this methods:
// function Sum(val1,val2,callbacks){
//     let out=val1+val2;
//     callbacks(out);
// }
// function callback(out){
//     document.write("<h2>Sum:"+out+"</h2>");
// }
// Sum(50,60,callback);//callbacks = callback (function reference pass pannrom)
// document.write("<hr>");

//Task 1:
function Study(callbacks){
    document.write("<h2>Study finished</h2>");
    callbacks();
}
function Sleep(){
    document.write("<h2>Now sleep</h2>");
}
Study(Sleep);
document.write("<hr>");

//Task 2:
function Calculate(val1,val2,val3,callbacks){
    let result=val1+val2+val3;
    callbacks(result);
}
function Display(result){
    document.write("<h2>Result:"+result+"</h2>");
}
Calculate(70,85,55,Display);
document.write("<hr>");

//Step 1 — Imagine 2 friends:

// Friend A = Main Function

// Friend B = Callback Function

// A sonnan:

// “Na en work mudichitu unna call panren.” 📞

// So B wait pannuran.
// A work mudicha udane, A → B ku call pannuran.
// 👉 That’s exactly callback function.