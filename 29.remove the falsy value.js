const num = [1, 2, 4, 54, 8, 5, "", 0, NaN, false, null];

const removeFalsy = (arr) => {

    let result = [];
    let i = 0;

    while (i < arr.length) {

        if (arr[i]) {
            result.push(arr[i]);
        }

        i++;
    }

    console.log(result);

};

removeFalsy(num);   