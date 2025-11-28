let userType = "Premium";
let purchaseAmount = 1200 ;
let hasCoupon = true;
let finalPrice = purchaseAmount;

switch (userType) {
    case "Guest":
        finalPrice
        break;
    case "Regular":
        if (purchaseAmount<=500) {
            finalPrice = purchaseAmount - (purchaseAmount*0.05);
        }
        break;
    case "Premium":
        if (purchaseAmount<=500){ 
            finalPrice = purchaseAmount - (purchaseAmount*0.10);

        }else if (purchaseAmount <= 1000){
            finalPrice = purchaseAmount - (purchaseAmount*0.15);

        }
        break;
        default:
            console.log("نتيجه غير معرفه");
            
        break;
}
if (hasCoupon) {
    finalPrice = finalPrice - (finalPrice * 0.05);
}

console.log(`السعر النهائي = ${finalPrice}`);