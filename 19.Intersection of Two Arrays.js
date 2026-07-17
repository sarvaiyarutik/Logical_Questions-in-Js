const num1 = [1, 2, 3, 4, 5, 6];
const num2 = [2, 7, 8, 3, 4, 9];

let result = [];

for (const value of num1) {

    const found = num2.find((item) => item === value);

    if (found !== undefined) {
        result.push(found);
    }

}

console.log(result);