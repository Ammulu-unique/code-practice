/*Time Conversion
Given a time in 12-hour AM/PM format, convert it to military (24-hour) time.*/

function timeConversion(str){
    let hour=Number(str.substring(0,2));
    let  rest=str.substring(2,8);
    let period=str.substring(8,10);
    if(period==='AM'){
        if(hour===12){
            hour=0;
        }
    }else{
        if(hour!==12){
            hour+=12;
        }
    }

    let result=String(hour).padStart(2,"0")+rest;
    return result;
}

let str="07:05:45PM";
console.log(timeConversion(str));

//padStart(2, "0")
//Ensures the string has at least 2 characters by adding 0 at the beginning if needed.