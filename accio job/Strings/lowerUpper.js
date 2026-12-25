/*Lower or Upper
Given a character ch, check if it is an Uppercase letter or Lowercase letter. Return U if ch is an Uppercase letter and L if ch is Lowercase letter.*/

function lowerUpper(str){
    let n=str.length;
    for(let i=0;i<n;i++){
        if(str[i]>='a' && str[i]<='z'){
            return "L";
        }else if(str[i]>='A' && str[i]<='Z'){
            return "U";
        }else{
            return "different";
        }
    }
}

let str="abs";
console.log(lowerUpper(str));