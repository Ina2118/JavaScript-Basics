function coins(input){

    let currentCoins = Math.floor(Number(input[0])*100);

    let coinsCount = 0;

    while (currentCoins > 0) {
        if (currentCoins >= 200){
            currentCoins -= 200;
        }else if (currentCoins >= 100){
            currentCoins -= 100;
        }else if (currentCoins >= 50){
            currentCoins -= 50;
        }else if (currentCoins >= 20){
            currentCoins -= 20;
        }else if (currentCoins >= 10){
            currentCoins -= 10;
        }else if (currentCoins >= 5){
            currentCoins -= 5;
        }else if (currentCoins >= 2){
            currentCoins -= 2;
        }else if (currentCoins >= 1){
            currentCoins -= 1;
        }

        coinsCount++;
        
    }

console.log(coinsCount);

}
coins (["2.73"]);