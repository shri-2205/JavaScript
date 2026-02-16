//Eg:1
var users=["Sheji","Ram","Thilak"];
var result=users.filter(function(info){
    if(info=="Sheji"){
        return info;
    }
});
console.log(result);

//Eg:2
var data=[10,20,30,40,50];
var output=data.filter(function(info){
    if(info%2==0){
        return info;
    }
});
console.log(output);

//Eg:3
var StudentInfo=[
    {RollNo:1000,Name:"Sheji",Dept:"Cs"},
    {RollNo:1001,Name:"Ram",Dept:"History"},
    {RollNo:1002,Name:"Thilak",Dept:"Bio",}
];
var result=StudentInfo.filter(function(info){
    if(info.RollNo==1000){
        return info;
    }
});
console.log(result);

//Eg:4
var StudentInfo=[
    {RollNo:1000,Name:"Sheji",Mark:1195},
    {RollNo:1001,Name:"Ram",Mark:850},
    {RollNo:1002,Name:"Thilak",Mark:600},
];
var result=StudentInfo.filter(function(info){
    return info.Mark>=1000 && info.Mark<=1200;
});
console.log(result);