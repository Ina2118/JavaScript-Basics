function football(input) {

    let priceOfShirt = Number(input[0]);
    let sum = Number(input[1]);

    let shorts = 0;
    let socks = 0;
    let shoes = 0;
    let discount = 0;
    let totalSum = 0;


    shorts = priceOfShirt * 0.75;
    socks = shorts * 0.20;
    shoes = (shorts + priceOfShirt) * 2;

    discount = (shoes + shorts + socks + priceOfShirt) * 0.15;
    totalSum = (shoes + shorts + socks + priceOfShirt) - discount;


    if (totalSum >= sum) {
        console.log(`Yes, he will earn the world-cup replica ball!`);
        console.log(`His sum is ${totalSum.toFixed(2)} lv.`);
    } else {
        console.log(`No, he will not earn the world-cup replica ball.`);
        console.log(`He needs ${(sum - totalSum).toFixed(2)} lv. more.`);
    }

}
football("55", "310")