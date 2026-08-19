
type paymentMethod="UPI"|"CreditCard"|"PayPal"

function paymentCheck(payType:paymentMethod){
    switch (payType) {
        case "UPI":
            console.log("UPI is chosen")
            break;
        case "CreditCard":
            console.log("CreditCard is chosen")
            break;
        case "PayPal":
            console.log("PayPal is chosen")
            break;
        default:
            break;
    }
}
paymentCheck("UPI")
paymentCheck("CreditCard")