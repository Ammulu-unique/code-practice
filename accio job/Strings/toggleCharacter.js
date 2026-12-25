/*Toggle Characters
Given a string of length N, toggle the case of all the characters in the string, i.e. You should set all lowercase characters to uppercase and vice versa.*/

function toggle(str){
    let n=str.length;
    let result="";
    for(let i=0;i<n;i++){
        if(str[i]>='a' && str[i]<='z'){
            result+=str[i].toUpperCase();
        }else if(str[i]>='A' && str[i]<='Z'){
            result+=str[i].toLowerCase();
        }else{
            result+=str[i];
        }
    }
    return result;
}

let str="abAB";
console.log(toggle(str));