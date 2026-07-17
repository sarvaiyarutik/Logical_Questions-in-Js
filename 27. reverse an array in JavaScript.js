const num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const reverseArray = (arr) => {

    const result = arr.reduce((acc, curr) => {

        acc.unshift(curr);

        return acc;

    }, []);

    console.log(result);

};

reverseArray(num);
    