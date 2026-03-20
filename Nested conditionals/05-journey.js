function journey(input) {

    let budget = Number(input[0]);
    let seasons = input[1];
    let destination = "";
    let campSite = "";
    let spentMoney = 0;


    if (budget <= 100) {
        destination = 'Bulgaria';

        if (seasons === "summer") {
            campSite = 'Camp';
            spentMoney = budget * 0.30;
        } else {
            campSite = "Hotel";
            spentMoney = budget * 0.70;
        }
    } else if (budget <= 1000) {
        destination = "Balkans";

        if (seasons === "summer") {
            campSite = 'Camp';
            spentMoney = budget * 0.40;
        } else {
            campSite = "Hotel";
            spentMoney = budget * 0.80;
        }
    } else if (budget > 1000) {
        destination = "Europe";
        spentMoney = budget * 0.90;
        campSite = "Hotel";

    }
    console.log(`Somewhere in ${destination}`);
    console.log(`${campSite} - ${spentMoney.toFixed(2)}`);



}
journey(["1500", "summer"])