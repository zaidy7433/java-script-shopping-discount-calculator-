var originalPrice = 5000;
var discount = 20;

// Calculate Discount Amount
var discountAmount = originalPrice * discount / 100;

// Calculate Final Price
var finalPrice = originalPrice - discountAmount;

// Display Results
console.log("Original Price: Rs.", originalPrice);
console.log("Discount: Rs.", discountAmount.toFixed(2));
console.log("Final Price: Rs.", finalPrice.toFixed(2));