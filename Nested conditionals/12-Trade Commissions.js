function tradeCommissions(input) {

    let town = input[0];
    let sales = Number(input[1]);
    let commission = 0;

    if (sales >= 0) {
        switch (town) {
            case 'Sofia':
                if (sales <= 500) {
                    commission = sales * 0.05;
                } else if (500 < sales && sales <= 1000) {
                    commission = sales * 0.07;
                } else if (1000 < sales && sales <= 10000) {
                    commission = sales * 0.08;
                } else if (sales > 10000) {
                    commission = sales * 0.12;
                }
                console.log(commission.toFixed(2));
                break;
            case 'Varna':
                if (sales <= 500) {
                    commission = sales * 0.045;
                } else if (500 < sales && sales <= 1000) {
                    commission = sales * 0.075;
                } else if (1000 < sales && sales <= 10000) {
                    commission = sales * 0.10;
                } else if (sales > 10000) {
                    commission = sales * 0.13;
                }
                console.log(commission.toFixed(2));
                break;
            case 'Plovdiv':
                if (sales <= 500) {
                    commission = sales * 0.055;
                } else if (500 < sales && sales <= 1000) {
                    commission = sales * 0.08;
                } else if (1000 < sales && sales <= 10000) {
                    commission = sales * 0.12;
                } else if (sales > 10000) {
                    commission = sales * 0.145;
                }
                console.log(commission.toFixed(2));
                break;
            default:
                console.log('error');
                break;
        }
    }else{
        console.log("error");
    }
}    
tradeCommissions(["Plovdiv",
    "499.99"])   