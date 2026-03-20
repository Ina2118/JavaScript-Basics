function foodDelivery(input){

    let chickenMenuCount = Number(input[0]);
    let fishMenuCount = Number(input[1]);
    let vegetarianMenuCont = Number(input[2]);

    let chickenPrice = 10.35;
    let fishPrice = 12.40;
    let vegetarianPrice = 8.15;
    let deliveryPeice = 2.50;

    let totalChikenPrice = chickenMenuCount * chickenPrice;
    let totalFishPrice = fishMenuCount * fishPrice;
    let totalVegetarianPrice = vegetarianMenuCont * vegetarianPrice;

    let currentSum = totalChikenPrice + totalFishPrice + totalVegetarianPrice;
    let dessertPrice = currentSum * 0.20;
    let bill = currentSum + dessertPrice + deliveryPeice;
    console.log(bill);



}
foodDelivery(["2 ","4 ","3 "]);