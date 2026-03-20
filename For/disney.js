function disney(input) {
let totalCost = Number(input[0]);
let months = Number(input[1])


    let savedMoney = 0;
    for (let month = 1; month <= months; month++) {
        
        if (month % 2 === 1 && month !== 1) {
            savedMoney -= savedMoney * 0.16;

        }
        

        if (month % 4 === 0) {
            savedMoney += 0.25 * savedMoney;
        }
        savedMoney += 0.25 * totalCost;
    }

    if (savedMoney >= totalCost){
        let leftMoney = savedMoney - totalCost;
        console.log(`Bravo! You can go to Disneyland and you will have ${leftMoney.toFixed(2)}lv. for souvenirs.`);
        
    }else{
        let moneyNeeded = totalCost - savedMoney;
        console.log(`Sorry. You need ${moneyNeeded.toFixed(2)}lv. more."`);
        
    }

}
disney(["3265",
    "3"])
    
    
    
