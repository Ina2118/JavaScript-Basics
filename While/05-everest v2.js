function everest(input) {
    let currentHeight = 5364;  
    let daysClimbing = 1;  
    const maxDays = 5;  
    const goalHeight = 8848;  
    let index = 0;

    while (daysClimbing <= maxDays) {
        let command = input[index++];  

        if (command === "END") {
            break;  
        }

        let metersClimbed = Number(input[index++]);  

        if (command === "Yes") {
            daysClimbing += 1;  
        }

        
        if (daysClimbing > maxDays) {
            break;
        }

        
        currentHeight += metersClimbed;

       
        if (currentHeight >= goalHeight) {
            console.log(`Goal reached for ${daysClimbing} days!`);
            return;
        }
    }

    console.log("Failed!");
    console.log(`${currentHeight}`);
}


everest(["Yes",
    "535",
    "Yes",
    "849",
    "Yes",
    "499",
    "Yes",
    "400",
    "Yes",
    "500"])
    
    
    
    
