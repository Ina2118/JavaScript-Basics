function toyShop(input){
    let tripPrice = Number(input[0]);
    let puzzelesCount = Number(input[1]);
    let dollsCount = Number(input[2]);
    let teddyBearsCount = Number(input[3]);
    let minionsCount = Number(input[4]);
    let truckCount = Number(input[5]);

    let puzzelePrice = 2.60, dollsPrice = 3, teddyBearPrice = 4.10, 
    minionPrice = 8.20, truckPrice = 2;

    let totalToysCount = puzzelesCount + dollsCount + teddyBearsCount + minionsCount + truckCount;

    let totalSum = (teddyBearPrice * teddyBearsCount) + (puzzelePrice * puzzelesCount) + (dollsCount * dollsPrice) + (minionPrice * minionsCount) + (truckPrice * truckCount);

    if (totalToysCount >=50){
        let discount = totalSum * 0.25;
        totalSum = totalSum - discount;
    }

    totalSum = totalSum - totalSum * 0.10;
    if (totalSum >= tripPrice){
        console.log(`Yes! ${(totalSum - tripPrice).toFixed(2)} lv left.`);

    }else{
        console.log(`Not enough money! ${(tripPrice - totalSum).toFixed(2)} lv needed.`);

    }

}
toyShop(["320",
    "8",
    "2",
    "5",
    "5",
    "1"])
    
    