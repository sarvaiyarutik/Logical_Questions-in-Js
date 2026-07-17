const numbers = [2, 4, 2, 5, 6, 4, 2, 7, 5];

const frequency = new Map();

numbers.forEach((num) => {

    frequency.set(num, (frequency.get(num) || 0) + 1);

});

console.log(frequency);