/*While loop*/

start=1, end=6
document.write("<h1>Even Numbers</h1>");
while(start<=end)   //7,condition false
{
    if (start % 2 == 0){   //remainder find pannum.
        document.write("<h1>"+ start + "</h1>")
    }
    start++;
}
document.write("<hr>")

/*Do...while loop*/

let i=1,n=10;
do{
 document.write("<h3> This is a dowhile loops. </h3>");
 i++; 
}while(i<=n);

/*for loop*/
    /*initialization*/
    /*condition*/
    /*updation*/

// document.write("<h3> Basic for loops: Increment </h3>");
let table=4, limit=5; // It's using an increment...!
for(i=1;i<=limit;i++){
 document.write("<h2>"+i+"*"+table+"="+(i*table)+"</h2>");
}
document.write("<hr/>")   
