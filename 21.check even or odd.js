const num = 24;

const checkNum = (num) => {

    console.log(
        num % 2 === 0
            ? `${num} is Even Number`
            : `${num} is Odd Number`
    );

};

checkNum(num);