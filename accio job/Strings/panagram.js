/*Alphabet Coverage Check
A pangram is a string that contains every letter of the alphabet. Given a sentence determine whether it is a pangram in the English alphabet. Ignore case. Return either pangram or not pangram as appropriate.*/

function pangram(string){
    let set=new Set();
    let n=string.length;
    string=string.toLowerCase();
    for(let i=0;i<n;i++){
        if(string[i]>='a' && string[i]<='z'){
            set.add(string.charAt(i));
        }
    }
    if(set.size===26){
        return "pangram";
    }else{
        return "not pangram";
    }

}

let str="We promptly judged antique ivory buckles for the next prize";
console.log(pangram(str));