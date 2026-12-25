/*Inverse Camel Case
One of the important aspect of object oriented programming is readability of the code. To enhance the readability of code, developers write function and variable names in Camel Case.*/

function inverseCamelCase(str){
    let n=str.length;
    let word="";
    for(let i=0;i<n;i++){
        if(i!==0 || str[i]<='A' || str[i]>='Z'){
            console.log(word);
            word=str[i];
        }else{
            word+=str[i];
        }
    }
}

let str="IAmAmmulu";
inverseCamelCase(str);