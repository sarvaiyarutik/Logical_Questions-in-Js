


let word = "madam";

const palindrome = (word)=>{

    const cword = word.toLowerCase();
    const revWord = cword.split("").reverse().join("");


    if(cword === revWord){

        console.log("palindrome",word);


    }
    else{
        console.log("not palindrome");
    }


}

    palindrome(word);
