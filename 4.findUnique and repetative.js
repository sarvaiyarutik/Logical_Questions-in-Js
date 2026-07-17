

const number = [2,4,6,33,21,2,4,6,7,7,4,32,2,3,4];

    const find = (number) =>{

        let count = {};
        let u = [];
        let r = [];

        for(let n of number){
        

            if(count[n]){
                count[n]+=1;
            }else{
                count[n] = 1;   
            }

        }
  


    for(let key in count){

        if(count[key] === 1){
                u.push(Number(key));
        }

        else{
            r.push(Number(key));
        }
    }

    console.log(count);
    console.log(u);
    console.log(r);
    }

    find(number);