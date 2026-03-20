function suppliesForSchool (input){

    let penCount = Number(input[0]);
    let markerCount = Number(input[1]);
    let detergent = Number(input[2]);
    let discountPercentage = Number(input[3]) / 100;

    let pricePen = 5.80;
    let markerPrice = 7.20;
    let detergentPriice = 1.20;

    let totalPenPrice = penCount * pricePen;
    let totalMarkerPrice = markerCount * markerPrice;
    let totalDetergentPrice = detergent * detergentPriice;

    let totalSum = totalDetergentPrice + totalMarkerPrice + totalPenPrice;

    let discount = totalSum * discountPercentage;

    let result = totalSum - discount;

    console.log(result);

}
suppliesForSchool (["2 ","3 ","4 ","25 "]);