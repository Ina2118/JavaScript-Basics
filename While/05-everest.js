function everest(input) {
    let currentHeight = 5364;
    let daysClimbing = 1;
    const maxDays = 5;
    const goalHeight = 8848;
    let index = 0;
    let atanasMeter = 0;

    while (daysClimbing <= maxDays) {
        let command = input[index++];

        if (command === "END") {
            break;
        }

        if (command === "Yes") {
            daysClimbing += 1;

        }


        if (daysClimbing > maxDays) {
            break;
        }

        let metersClimbed = Number(input[index++]);
        atanasMeter = currentHeight + metersClimbed;



    }

    if (atanasMeter >= goalHeight) {
        console.log(`Goal reached for ${daysClimbing} days!`);


    } if (atanasMeter < goalHeight) {
        console.log("Failed!");
        console.log(`${atanasMeter}`);
        
    }
    

}


everest(["Yes",
    "1254",
    "Yes",
    "1402",
    "No",
    "250",
    "Yes",
    "635"])




