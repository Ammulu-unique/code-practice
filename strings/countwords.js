// count number of words in a string

function words(input){
    let inword=false;
    let n=input.length;
    let count=0;
    for(let i=0;i<n;i++){
        if(input[i]!==' '){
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

let sentence="Hello I am Pikachu";
console.log(words(sentence));