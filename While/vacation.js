function walking(input){

    let index = 0;
    let currentElement = input[index++];

    let goal = 10000;
    let stepCount = 0;

   while (currentElement !== "Going home"){
    let currentSteps = Number(currentElement);
    stepCount += currentSteps;
    currentElement = input[index++];
   }
    
    if (currentElement === "Going home"){
        stepCount += Number(index + 1);
    }

let difference = Math.abs(goal - stepCount);

    if (stepCount >= goal){
        console.log(`Goal reached! Good job!`);
        console.log(`${difference}steps over the goal!`);
    }  
}
walking(["1000",
    "1500",
    "2000",
    "6500"])