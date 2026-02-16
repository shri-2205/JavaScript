//It's various date & time function:
// var data=new Date();
// document.write("<h1 style='color:blue'> Custom Date & Time: </h2>")
// document.write("<h2> Data: "+data+"</h2>")
// document.write("<h2> Date: "+data.getDate()+"</h2>")//Day of month (1–31).
// document.write("<h2> Day: "+data.getDay()+"</h2>")
// day=data.getDay()
// weekdays=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
// document.write("<h2> Day: "+weekdays[day]+"</h2>")
// document.write("<h2> Year: "+data.getFullYear()+"</h2>") //4-digit year.
// document.write("<h2> Hours: "+data.getHours()+"</h2>")  //Hours = 0–23.
// document.write("<h2> Minutes: "+data.getMinutes()+"</h2>")
// document.write("<h2> Seconds: "+data.getSeconds()+"</h2>")
// document.write("<h2> MilliSeconds: "+data.getMilliseconds()+"</h2>")
// document.write("<h2> Month: "+data.getMonth()+"</h2>")  //Month index (0 = Jan, 11 = Dec).
// var month=data.getMonth()
// month=["January", "Febraury", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// document.write("<h2> Months: "+month[month]+"</h2>")

// //It's My own date fixed:
document.write("<h1 style='color:blue'> Custom Date: </h2>")
var data=new Date("3 Jan 2005");//Date object-a create pannum.
document.write("<h2> Date: "+data.getDate()+"</h2>")//3 nu return pannum.
day=data.getDay()//Monday (1)
weekdays=["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
document.write("<h2> Day: "+weekdays[day]+"</h2>")
document.write("<h2> Year: "+data.getFullYear()+"</h2>")

var month=data.getMonth()
month=["January", "Febraury", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
document.write("<h2> Months: "+month[month]+"</h2>")

//It's now type
var now=new Date();

options={
    weekday:'long',
    year:'numeric',
    month:'long',
    day:'numeric',
}

document.write("<h2> Indian English: "+now.toLocaleString('en-IN')+"</h2>")
document.write("<h2> US English: "+now.toLocaleString('en-US')+"</h2>")

document.write("<h2> Indian English: "+now.toLocaleString('en-IN', options)+"</h2>")
document.write("<h2> US English: "+now.toLocaleString('en-US',options)+"</h2>")