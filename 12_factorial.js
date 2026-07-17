const factorial = (n) => {

    if (n < 0) {
        console.log("Factorial is not defined.");
        return;
    }

    const result = Array.from({ length: n }, (_, i) => i + 1)
        .reduce((acc, curr) => acc * curr, 1);

    console.log(result);
};

factorial(5);