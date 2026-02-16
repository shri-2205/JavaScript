//forloop in js:
let data=["Ram","Shri","Anil","Sam","Gayu"];
for(i=0;i<data.length;i++){ //data.length - 1
    document.write("<h2>["+i+"]="+data[i]+"</h2>");
}
document.write("<hr>");

//foreach in js:
var database=["Ram","Shri","Anil","Sam","Gayu"];
database.forEach(display);
function display(item,indexs){ //this places change the item & index...
    document.write("<h2>["+indexs+"]="+item+"</h2>");
}
document.write("<hr>");

//foreach arrow function in js:
var database=["Ram","Shri","Anil","Sam","Gayu"];
database.forEach((item,index)=>{
    document.write("<h2>["+index+"]="+item+"</h2>");
})
document.write("<hr>");

var database=[100,200,300,400,500,1000];
database.forEach((item,index)=>{
    document.write("<h2>["+index+"]="+item+"</h2>");
})
document.write("<hr>");

//foreach inline function in js:
let datas=["Ram","shri","Anil","Sam","Gayu"];
datas.forEach(function MyFun(mydata){
    document.write("<h2>"+mydata+"</h2>");
});
document.write("<hr>");