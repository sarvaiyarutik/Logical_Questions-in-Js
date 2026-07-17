const str = "hi there how are you";

const getUniqueChar = (str) => {

    let result = [];

    for (const char of str) {

        if (result.indexOf(char) === -1) {
            result.push(char);
        }

    }

    console.log(result.join(" "));

};

getUniqueChar(str);