function petShop(input){

    let dogFood = Number(input[0]);
    let catFood = Number(input[1]);

    let dogFoodTotal = dogFood * 2.50;
    let catFoodTotal = catFood * 4;
    let finalResolt = dogFoodTotal + catFoodTotal;

    console.log(`${finalResolt} lv.`);

}
petShop(["5 ","4 "]);