const arrOfStr = ["a", "b", "c", "d"];

const upperCaseString = (arr) => {

    const result = Array.from(arr, (value) => value.toUpperCase());

    console.log(result);

};

upperCaseString(arrOfStr);