/*Comma Separated String to Integer Array
You are given a string S, consisting of , separated positive integers. You need to form an array by extracting these integers from the given string.*/

function stringToArray(str){
    let arr=str.split(",").map(Number);
    console.log(arr);
}

let str="1,2,3,4";
stringToArray(str);