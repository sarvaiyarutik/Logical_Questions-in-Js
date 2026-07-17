const sentence = "hi there how are you javascript";

const findLongestWord = (sentence) => {

    const longest = sentence
        .split(" ")
        .sort((a, b) => b.length - a.length)[0];

    console.log("Longest Word:", longest);

};

findLongestWord(sentence);