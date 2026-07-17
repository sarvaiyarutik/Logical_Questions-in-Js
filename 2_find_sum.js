

const number = [10,20,30,40,50];

const findSum =(number)=>{

    let sum = 0;

    for(let i=0;i<number.length;i++){
        // sum = number[i] + sum;
        sum += number[i]

    }

    console.log(sum);
}

findSum(number)



// using of loop


const find = (number)=>{

    let sum2 = 0;

    for(let i of number){

        sum2 += i;
    }

    console.log(sum2);
}

find(number);