const word = "geeksforgeeks";

let i = 0;

while (i < word.length) {

    if (word.indexOf(word[i]) === word.lastIndexOf(word[i])) {
        console.log(word[i]);
        break;
    }

    i++;
}