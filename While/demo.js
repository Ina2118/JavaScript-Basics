function demo(input) {
    let name = input[0];
    let index = 1;
    let currGrade = Number(input[index]);
    let gradesSum = 0;
    let excludedCounter = 0;

    while (index <= 12) {

        if (currGrade < 4) {
            excludedCounter++;
        }


        if (excludedCounter > 1) {
            console.log(`${name} has been excluded at ${index - 1} grade`);
            break;
        }
        gradesSum += currGrade;
        index++;
        currGrade = Number(input[index]);

    }

    if (excludedCounter < 2) {
        let avgGrade = gradesSum / 12;
        console.log(`${name} graduated. Average grade: ${avgGrade.toFixed(2)}`);


    }
}
demo(["Gosho",
    "5",
    "5.5",
    "6",
    "5.43",
    "5.5",
    "6",
    "5.55",
    "5",
    "6",
    "6",
    "5.43",
    "5"])
