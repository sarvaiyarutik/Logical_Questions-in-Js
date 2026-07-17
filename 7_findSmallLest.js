const marks = [88, 45, 72, 16, 95, 38, 27, 54, 10, 63];

let lowest = marks[0];
let i = 1;

while (i < marks.length) {

    if (marks[i] < lowest) {
        lowest = marks[i];
    }

    i++;
}

console.log("Lowest Mark:", lowest);



// using do-while loop


const marks1 = [88, 45, 72, 16, 95, 38, 27, 54, 10, 63];1

let lowest1 = marks[0];
let i1 = 1;

do {

    if (marks1[i1] < lowest1) {
        lowest1 = marks1[i1];
    }

    i1++;

} while (i1 < marks1.length);

console.log("Lowest Mark:", lowest1);