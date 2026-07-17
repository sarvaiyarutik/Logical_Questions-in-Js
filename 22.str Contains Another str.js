const str = "shivam";
const anotherStr = "sh";

const checkStr = (str, anotherStr) => {

    const result = str.search(anotherStr) !== -1;

    console.log(result);

};

checkStr(str, anotherStr);
