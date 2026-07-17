const num1 = [1, 2, 3, 4, 5, 6];
const num2 = [3, 2, 4, 5, 7, 8, 9];

const unionArray = (a, b) => {

    const result = a.concat(b).reduce((acc, curr) => {

        if (!acc.includes(curr)) {
            acc.push(curr);
        }

        return acc;

    }, []);

    console.log(result);

};

unionArray(num1, num2);