// Count words in a given string
// You are given a string containing some space-separated words. You need to count the number of words in the string.

function countWords(sentence){
    let count=0;
    let inword=false;
    for(let i=0;i<sentence.length;i++){
        if(sentence[i]!==' '){
            if(!inword){
                count++;
                inword=true;
            }
        }else{
            inword=false;
        }
    }
    return count;
}

let str="hello world";
console.log(countWords(str))

//Time complexity: O(n);
//space complexity: O(1);