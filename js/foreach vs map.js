var data=[
    {PName:"Mobile",Price:10000},
    {PName:"Laptop",Price:80000},
    {PName:"Tablet",Price:30000},
    {PName:"Desktop",Price:5000},
]
//This foreach functions doesnot return the values...
console.log("foreach methods")
var result=data.foreach((value)=>{
    console.log(value.Price);
    return value.Price;
});
console.log(result);

