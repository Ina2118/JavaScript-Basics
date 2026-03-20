function finalcours(input){
    let numberOfDancers = Number(input[0]);
    let points = Number(input[1]);
    let season = input[2];
    let place = input[3];

    let sum = 0;
    let expense = 0;
    let charity =0;
    let money = 0; 
    let totalSum = 0;


    switch (place) {
        case 'Bulgaria': sum = points * numberOfDancers;
        if(season === 'summer'){
            expense = sum * 0.05;
        }else if(season === 'winter'){
            expense = sum * 0.08;
        }
        totalSum = sum - expense;
        break;
        
        case 'Abroad': sum = (points * numberOfDancers) * 1.5; 
        if(season === 'summer'){
            expense = sum * 0.10;
        }else if(season === 'winter'){
            expense = sum * 0.15;
        } 
        totalSum = sum - expense;
        break;
    }

    charity = totalSum * 0.75;
    money = (totalSum * 0.25) / numberOfDancers;

    console.log(`Charity - ${charity.toFixed(2)}`);
    console.log(`Money per dancer - ${money.toFixed(2)}`);
    
    

}
finalcours(["1", "89.5", "summer", "Abroad"])
