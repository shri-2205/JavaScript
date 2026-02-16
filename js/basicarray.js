//Array Concepts:

//1.)Array Literal =>normal array => SquareBrackets
//2.)Instance of Array (new array creation)
//3.)Array Constructor. (new array creation with arguments values)

//Eg:1
document.write("<h2>Array Literal</h2>");
var data=[10,20,"Sharu","SI"];
data[4]="Varshu";
for(i=0;i<data.length;i++){
    document.write("<h2>["+i+"]="+data[i]+"</h2>")
}
console.log(data);

//Eg:2
document.write("<h2>Instance of Array</h2>");
var mydata=new Array();
mydata[0]=10;
mydata[1]=50;
mydata[2]="Gayu";
mydata[3]="Suji";
for(i=0;i<mydata.length;i++){
    document.write("<h2>["+i+"]="+data[i]+"</h2>")
}
console.log(mydata);

//Eg:3
document.write("<h2>Array Constructor</h2>");
var mydatas=new Array(10,20,"Shivu","Yuva");
for(i=0;i<mydatas.length;i++){
    document.write("<h2>["+i+"]="+mydatas[i]+"</h2>")
}
console.log(mydatas);

