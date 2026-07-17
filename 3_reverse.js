

const rev = "rutik";

const reverse1 = (rev)=>{

    const R = rev.split("");


    console.log("String",R);


    const revArr = R.reverse();

    console.log(revArr)

    const revString = revArr.join("");

    console.log(revString);
}

reverse1(rev);




const  reverseName = (rev)=>{
    console.log("string :",rev.split().reverse().join());
}

reverseName(rev);

// using loop


const rever = (rev)=>{

    let short = "";

    for(let i=rev.length-1;i>=0;i--){

        short+=rev[i];
    }

    console.log(short);
}

rever(rev);