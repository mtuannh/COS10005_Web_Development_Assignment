// validate registration form
function validateRegister() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  var password2 = document.getElementById("password2").value;
  var gender = document.querySelector('input[name="gender"]:checked');
  var email = document.getElementById("email").value;
  var flavours = document.querySelectorAll('input[name="flavour[]"]:checked');
  var postcode = document.getElementById("postcode").value;
  var errMsg = "";
  var result = true;

  // check if all required inputs have value
  if (username == "") {
    errMsg += "Username cannot be empty.\n";
  }
  if (password == "") {
    errMsg += "Password cannot be empty.\n";
  }
  if (password.length < 9) {
    errMsg += "Password must be at least 9 characters long.\n";
  }
  if (password2 == "") { 
		errMsg += "Retype password cannot be empty.\n"; 
	}
  if (!gender) {
    errMsg += "Please select a gender.\n";
  }
  if (email == "") {
    errMsg += "Email cannot be empty.\n";
  }
  if (flavours.length === 0) {
    errMsg += "Please select at least one ice cream flavor.\n";
  }
  if (postcode.length != 4) {
    errMsg += "Postcode must be 4 digits long.\n";
  }

  // check if password and retype password match
  if (password != password2) {
    errMsg += "Password and retype password do not match.\n";
  }

  if (errMsg != "") {
    alert(errMsg);
    result = false;
  }

  return result;
}

// validate order form
function validateOrder() {
  var orderType = document.querySelector('input[name="orderType"]:checked');
  var deliveryAddress = document.getElementById("deliveryAddress");
  var sameAddress = document.getElementById("sameAddress");
  var billingAddress = document.getElementById("billingAddress");
  var contact = document.getElementById("contact").value;
  var email = document.getElementById("email").value;
  var payment = document.querySelector('input[name="payment"]:checked');
  var cardType = document.getElementById("cardType").value;
  var cardNumber = document.getElementById("cardNumber").value;
  var errMsg = "";
  var result = true;

  // check if all required inputs have value
  if (!orderType) {
    errMsg += "Please select an order type.\n";
  }
  if (orderType && orderType.value === "delivery" && deliveryAddress.value == "") {
    errMsg += "Delivery address is required for delivery orders.\n";
  }
  if (sameAddress.checked && deliveryAddress.value == "") {
    errMsg += "Please enter delivery address first when using 'Same as delivery address'.\n";
  }
  if (billingAddress.value == "") {
    errMsg += "Billing address is required.\n";
  }
  if (contact == "") {
    errMsg += "Contact number is required.\n";
  }
  if (email == "") {
    errMsg += "Email is required.\n";
  }
  if (!payment) {
    errMsg += "Please select a payment method.\n";
  }
  if (payment && payment.value === "online") {
    if (cardType == "") {
      errMsg += "Please select a credit card type.\n";
    }
    if (cardNumber == "") {
      errMsg += "Credit card number is required.\n";
    }
  }

  if (errMsg != "") {
    alert(errMsg);
    result = false;
  }

  return result;
}

// function to handle same address checkbox
function checkSameAddress() {
  var deliveryAddress = document.getElementById("deliveryAddress");
  var billingAddress = document.getElementById("billingAddress");
  var sameAddress = document.getElementById("sameAddress");

  if (sameAddress.checked) {
    if (deliveryAddress.value == "") {
      alert("Please enter delivery address first.");
      sameAddress.checked = false;
    } else {
      billingAddress.value = deliveryAddress.value;
    }
  } else {
    billingAddress.value = "";
  }
}

// function to handle card type change
function handleCardType() {
  var cardType = document.getElementById("cardType");
  var cardNumber = document.getElementById("cardNumber");

  if (cardType.value === "amex") {
    cardNumber.maxLength = 15;
  } else {
    cardNumber.maxLength = 16;
  }
}

// function to show/hide delivery section
function toggleDelivery() {
  var deliverySection = document.getElementById("deliverySection");
  var sameAddressContainer = document.getElementById("sameAddressContainer");
  var orderType = document.querySelector('input[name="orderType"]:checked');

  if (orderType && orderType.value === "delivery") {
    deliverySection.style.display = "block";
    sameAddressContainer.style.display = "block";
  } else {
    deliverySection.style.display = "none";
    sameAddressContainer.style.display = "none";
  }
}

// function to show/hide card info
function toggleCardInfo() {
  var cardInfo = document.getElementById("cardInfo");
  var payment = document.querySelector('input[name="payment"]:checked');

  if (payment && payment.value === "online") {
    cardInfo.style.display = "block";
  } else {
    cardInfo.style.display = "none";
  }
}

// initialize form behaviors when page loads
function init() {
  // Set up registration form
  var registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.onsubmit = validateRegister;
  }

  // set up order form
  var orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.onsubmit = validateOrder;
    
    // set up checkbox "Same as delivery address"
    var sameAddress = document.getElementById("sameAddress");
    if (sameAddress) {
      sameAddress.onchange = checkSameAddress;
    }
    
    // set up select box "Credit Card Type"
    var cardType = document.getElementById("cardType");
    if (cardType) {
      cardType.onchange = handleCardType;
    }
    
    // set up radio buttons "Order Type"
    var orderTypeRadios = document.getElementsByName("orderType");
    for (var i = 0; i < orderTypeRadios.length; i++) {
      orderTypeRadios[i].onchange = toggleDelivery;
    }
    
    // set up radio buttons "Payment Method"
    var paymentRadios = document.getElementsByName("payment");
    for (var i = 0; i < paymentRadios.length; i++) {
      paymentRadios[i].onchange = toggleCardInfo;
    }
    
    // default to hide delivery and card info sections
    toggleDelivery();
    toggleCardInfo();
  }
}

// run initialization when page loads
window.onload = init;