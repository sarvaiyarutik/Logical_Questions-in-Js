const numbers = [5, 1, 78, 8, 9, 2, 4];

const sortAscending = (numbers) => {

    let i = 0;

    while (i < numbers.length) {

        let j = i + 1;

        while (j < numbers.length) {

            if (numbers[i] > numbers[j]) {

                let temp = numbers[i];
                numbers[i] = numbers[j];
                numbers[j] = temp;

            }

            j++;
        }

        i++;
    }

    console.log(numbers);

};

sortAscending(numbers);