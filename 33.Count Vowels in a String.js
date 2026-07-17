const str = "hi there how are you";

const countVowel = (str) => {

    const count = str
        .split("")
        .reduce((acc, char) => {

            if ("aeiouAEIOU".includes(char)) {
                acc++;
            }

            return acc;

        }, 0);

    console.log("Vowel Count:", count);

};

countVowel(str);    