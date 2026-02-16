/* If Statement*/
// var score=40
// if(score<50){
//     document.write("you need to improve");
// }

/*if...else statement*/
// var mark=30;
// if(mark>=35){
//     document.write("pass");
// } 
// else{
//     document.write("fail");
// }

/*else..if statement*/
   
// let mark=40;                     //60>=35&&60<=50 F
// if((mark>=35) && (mark<=50)){    //40>=35&&40<=50 T
//     document.write("<h2> Grade C </h2>");
// }
// else if((mark>=50) && (mark<=80)){   //60>=50&&60<=80 T
//     document.write("<h2> Grade B </h2>");
// }
// else if((mark>=80) && (mark<=100)){
//     document.write("<h2> Grade A </h2>");
// }
// else{
//     document.write("<h2> No Grade </h2>");
// }

/*Nexted if statement*/

let username="priya";
let password="1234";
if(username=="yoga"){    //outer if
    if(password=="1234"){    //inner if
        document.write("<h2> Login Successful </h2>");
    }
    else{
        document.write("<h2> Incorrect Password </h2>");
    }
}
else{
    document.write("<h2> Invalid username </h2>")
}