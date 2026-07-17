const num = [1, 2, 3, 4, 100, 200, 300, 400];

const maxDifference = (arr) => {

    let min = arr[0];
    let maxDiff = 0;

    for (const value of arr) {

        if (value - min > maxDiff) {
            maxDiff = value - min;
        }

        if (value < min) {
            min = value;
        }

    }

    console.log(maxDiff);

};

maxDifference(num);
