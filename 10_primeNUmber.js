

const checkPrime = (num) => {

    if (num <= 1) {
        return console.log("Not Prime");
    }

    const divisors = Array.from(
        { length: num - 2 },
        (_, i) => i + 2
    ).filter((value) => num % value === 0);

    console.log(divisors.length === 0 ? "Prime" : "Not Prime");
};

checkPrime(23);
checkPrime(24);