/*Reverse String Word Wise
You are given a string S containing several space-separated words. You need to reverse the order of appearence of the words.*/

function reverseWise(str){
    let n=str.length;
    let i=n-1;
    let res="";
    while(i>=0){
        //if we encounter space
        if(str[i]==" "){
            i--;
        }else{
            let word="";
            while(i>=0 && str[i]!==" "){
                word=str[i]+word;
                i--;
            }
            if(res.length>0){
                res+=" ";
            }
            res+=word;
        }
    }
    return res;
}

let str="how are you";
console.log(reverseWise(str));