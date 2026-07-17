const str = "hi goodMorning";

const capitalize = (str) => {

    let result = [];

    str.split(" ").forEach((word) => {

        result.push(word.charAt(0).toUpperCase() + word.slice(1));

    });

    console.log(result.join(" "));

};

capitalize(str);
