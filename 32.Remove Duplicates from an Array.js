const num = [1, 2, 1, 2, 4, 5, 4, 8, 5, 6, 8, 2, 6];

const removeDuplicate = (arr) => {

    let result = [];

    arr.forEach((value) => {

        if (result.indexOf(value) === -1) {
            result.push(value);
        }

    });

    console.log(result);

};

removeDuplicate(num);