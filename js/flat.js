// 1.) flat() [It's used to remove the frst array brackets...]
// Eg:1
// let data1=[1,[2,3,4],5];
// let flatenedData=data1.flat();
// console.log(flatenedData);

//Eg:2
let data2=[1,[2,[3],4],5];//2 layers of brackets
let flatenedData1=data2.flat(2); // 2 is called as a how many array brackets are removed...
console.log(flatenedData1);

//Eg:3
let data3=[1,[2,[[3]],4],5];
let flatenedData2=data3.flat(3); // 3 is called as a how many array brackets are removed...
console.log(flatenedData2);

//Eg:4
let data4=[1,,3,,5];
let flatenedData3=data4.flat(1);
console.log(flatenedData3);

//2.)flatMap()
let cart=[
    {PID:1001, Category:"Mobile",PName:["Samsung","Asus","OnePlus"]},
    {PID:1002, Category:"Mobile",PName:["Oppo","Vivo"]},
    {PID:1003, Category:"Mobile",PName:["iPhone","Redmi","Realme"]},
];

//First method in flatmap  map()+flat()
// let result=cart.map(function(data){
//     return data.PName;
// }).flat();
// console.log(result);

//Second method in flatmap
let output=cart.flatMap(function(data){
    return data.PName;
});
console.log(output);
