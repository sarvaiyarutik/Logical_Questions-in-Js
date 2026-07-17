const fibonacci = (count) => {

    let first = 0;
    let second = 1;
    let i = 1;

    while (i <= count) {

        console.log(first);

        let next = first + second;
        first = second;
        second = next;

        i++;
    }

};

fibonacci(10);