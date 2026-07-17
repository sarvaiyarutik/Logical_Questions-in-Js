
const employeeList = ["Boyd", "Jim", "Hopper", "Jully"];

const removeFirstEmployee = (employeeList) => {

    let updatedList = [];

    for (let i = 1; i < employeeList.length; i++) {
        updatedList.push(employeeList[i]);
    }

    console.log("Updated Employee List:", updatedList);

};

removeFirstEmployee(employeeList);