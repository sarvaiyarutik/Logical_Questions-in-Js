const marks = [45, 78, 90, 66, 81];

const totalMarks = (marks) => {

    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    console.log("Total Marks:", sum);

};

totalMarks(marks);