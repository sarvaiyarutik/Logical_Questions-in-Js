const str1 = "listen";
const str2 = "silent";

const checkAnagram = (a, b) => {

    if (a.length !== b.length) {
        return console.log("Not Anagram");
    }

    const count = [...a].reduce((acc, char) => {

        acc[char] = (acc[char] || 0) + 1;
        return acc;

    }, {});

    for (const char of b) {

        if (!count[char]) {
            return console.log("Not Anagram");
        }

        count[char]--;
    }

    console.log("Anagram");

};

checkAnagram(str1, str2);