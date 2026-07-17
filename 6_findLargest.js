const ages = [18, 25, 21, 30, 27];

const highestAge = (ages) => {

    let oldest = ages[0];

    for (let i = 1; i < ages.length; i++) {

        if (ages[i] > oldest) {
            oldest = ages[i];
        }

    }

    console.log("Oldest Age:", oldest);

};

highestAge(ages);