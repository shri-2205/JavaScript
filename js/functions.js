/*
1.No Return without Argument.
2.Return with Argument.
3.No Return with Argument.
4.Return with Argument.
*/

//Function Definition
function add(){
    let a=10,b=20,c;
    c=a+b;
    document.write("<h3>Addition:"+c+"</h3>")
}
add();//Function Call
document.write("<hr/>")

document.write("<h2>No Return without Argument.</h2>")
function msg(){
    document.write("<h3> Hello Priya!</h1>");
}
msg();
document.write("<hr/>") 

document.write("<h2>Return with Argument.</h2>")
function msgs(){
    Result="Sheji";
    return Result;
}
Return=msgs();
document.write("<h3> Hello "+Return+"!</h1>")
document.write("<hr/>")

document.write("<h2>No Return with Argument.</h2>")
function msg2(name){
    document.write("<h3>"+name+"</h3>");
}
msg2("Gayu");
document.write("<hr/>")

document.write("<h2>Return with Argument.</h2>")
function msg3(name){
    return name;
}
res=msg3("Sharu");
document.write("<h3>"+res+"</h3>");
document.write("<hr/>")
