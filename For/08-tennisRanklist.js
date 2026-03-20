function tennisRanklist(input) {
    let index = 0;
    let tournamentsCount = Number(input[index]);
    index++;
    let initialScoire = Number(input[index]);
    index++;

    let points = 0;
    let winCounter = 0;

    for (let i = 0; i < tournamentsCount; i++) {
        let currentStage = input[index];
        index++;

        switch (currentStage) {
            case 'W': points += 2000; winCounter++; break;
            case 'F': points += 1200; break;
            case 'SF': points += 720; break;
        }

    }

    console.log(`Final points: ${(initialScoire + points)}`);
    console.log(`Average points: ${Math.floor(points / tournamentsCount)}`);
    console.log(`${(winCounter / tournamentsCount * 100).toFixed(2)}%`);
    
    
}
tennisRanklist(["5","1400",
    "F",
    "SF",
    "W",
    "W",
    "SF"])
