/*Ptice
Adrian, Bruno and Goran wanted to join the bird lovers’ club. However, they did not know that all applicants must pass an entrance exam. The exam consists of n questions, each with three possible answers: A, B and C.

Unfortunately, they couldn’t tell a bird from a whale so they are trying to guess the correct answers. Each of the three boys has a theory of what set of answers will work best:

Adrian claims that the best sequence is: A, B, C, A, B, C, A, B, C, A, B, C ...

Bruno is convinced that this is better: B, A, B, C, B, A, B, C, B, A, B, C ...

Goran laughs at them and will use this sequence: C, C, A, A, B, B, C, C, A, A, B, B ...*/

function ptice(str){
    let Adrian="ABC";
    let Bruno="BABC";
    let Goran="CCAABB";
    let count1=0;
    let count2=0;
    let count3=0;
    for(let i=0;i<str.length;i++){
        if(str[i]==Adrian[i%3]){
            count1++;
        }
        if(str[i]==Bruno[i%4]){
            count2++;
        }
        if(str[i]==Goran[i%6]){
            count3++;
        }
    }

    let max1=Math.max(count1,count2,count3);
    if(max1===count1){
        console.log("Adrian");
    }
    if(max1===count2){
        console.log("Bruno");
    }
    if(max1===count3){
        console.log("Goran");
    }
}

let str="AAAABBBBB";
ptice(str);