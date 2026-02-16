//Exception = program run aagumbodhu varra error
/*
 Try - exam ezhudrom
 Catch - re-exam chance
 Throw - error ezhudrom fail aachu
 Finally - marksheet varum(always)
*/

// Eg:1   Manual Error Throw
function MyFunction(){
    throw new Error("Something went wrong!");   //namma manual-aa error create panrom
}
try{
    MyFunction();
}
catch(exes){
    console.log(exes.message);    //→ error-oda message
}

//Eg:2    User Input Validation
let value=prompt("Please enter the positive number:");

try{
    if(isNaN(value)){   //number illa na error
        throw new Error('Please enter only numbers');
    }
    else if(value<0){
        throw new Error('Please enter only positive value');
    }
   else{
        console.log("Given value is:", value);
   }
}
catch(exe){
    console.log(exe.message);
}   
finally{
    console.log("This program was executed successfully..");
}

//Eg:3
function MyFunction(val1, val2){
    try{
        if(val1==undefined || val2==underfined){
            throw new Error("Invalid Arguments");
        }
        else{
            let output=val1+val2;
            console.log("Result:",output);
        }
    }
    catch(exe){
        console.log(exe.message);
    }
    finally{
        console.log("The program was executed successfully..")
    }
}
MyFunction(10,20);


// try → Error varum nu doubt irukura code inga poduvom

// throw → Namale error create pannradhu

// catch → Error vandha inga control varum

// finally → Error vandhalum varalainaalum always execute


// Normal Code
//    ↓
// try { risky code }
//    ↓
// Error irundha → throw Error
//    ↓
// catch { error handle pannum }
//    ↓
// finally { always run }
