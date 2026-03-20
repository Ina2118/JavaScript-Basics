function exam(input) {
    let index = 0;
    let badGrades = Number(input[index]);
    index++;
    let currentTask = input[index];
    index++;

    let counterBadGrade = 0;
    let totalScore = 0;
    let taskCount = 0;
    let lastTaskName = "";
    let isFailed = false;

    while (currentTask !== "Enough") {
        let currentGrade = Number(input[index]);
        index++;

        totalScore +=currentGrade;
        taskCount++;

        if (currentGrade <= 4) {
            counterBadGrade++;
        }

        if (counterBadGrade === badGrades) {
            isFailed = true;
            break;

        }

        lastTaskName = currentTask;
        currentTask = input[index];
        index++;

    }

    if(isFailed){
        console.log(`You need a break, ${counterBadGrade} poor grades.`);
    }else{
        console.log(`Average score: ${(totalScore / taskCount).toFixed(2)}`);
        console.log(`Number of problems: ${taskCount}`);
        console.log(`Last problem: ${lastTaskName}`);
    }


   
}
exam(["3",
    "Money",
    "6",
    "Story",
    "4",
    "Spring Time",
    "5",
    "Bus",
    "6",
    "Enough"])
    