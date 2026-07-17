const num1 = [1, 2, 3, 4];
const num2 = [5, 6, 7, 8];

const mergeArray = (a, b) => {

    let result = [];

    for (const value of a) {
        result.push(value);
    }

    for (const value of b) {
        result.push(value);
    }

    console.log(result);

};

mergeArray(num1, num2);