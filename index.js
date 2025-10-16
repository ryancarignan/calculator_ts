// reads display element
var display = document.getElementById('display');
// appends a character to the display
function appendToDisplay(inputChar) {
    if (display === null) {
        alert('\'display\' element not found');
    }
    else {
        if ((/\D/.test(display.value) && display.value.length === 1) // is single symbol
            || (display.value === '0' && /[\d0]/.test(inputChar)) // prevents double zeros
            || /[a-zA-Z]+/.test(display.value)) { // if error message on screen
            display.value = '';
        }
        addParenthesis();
        display.value += inputChar;
    }
    return;
}
// adds parenthesis a negative value for clarity
function addParenthesis() {
    if (display === null) {
        alert('\'display\' element not found');
    }
    else {
        var newDisplayStr = display.value;
        if (newDisplayStr[0] === '-') {
            newDisplayStr = '(' + newDisplayStr + ')';
        }
        display.value = newDisplayStr;
    }
}
// negates the rightmost term (the -/+ button)
function switchSign() {
    if (display === null || display.value === null) {
        alert('\'display\' element not found');
    }
    else if (/\D/.test(display.value[display.value.length])) { // if the last char is 
        var expression = display.value;
        // tokenize expression into digits and non-digits
        var nonDigitTokens = expression.split(/[0-9.]+/).filter(function (token) { return token.length > 0; });
        var digitTokens = expression.split(/[^0-9.]+/).filter(function (token) { return token.length > 0; });
        // find final digit and non-digit strings and the index of the final term
        var lastNonDigitToken = nonDigitTokens[nonDigitTokens.length - 1];
        var lastTermIndex = 0;
        if (lastNonDigitToken === ')') {
            lastNonDigitToken = nonDigitTokens[nonDigitTokens.length - 2];
            lastTermIndex += 1;
        }
        var lastDigitToken = digitTokens[digitTokens.length - 1];
        lastTermIndex += lastDigitToken.length + (lastNonDigitToken === null || lastNonDigitToken === void 0 ? void 0 : lastNonDigitToken.length);
        // change final term as necessary
        var addedToken = '';
        if (/\(/.test(lastNonDigitToken)) {
            lastNonDigitToken = lastNonDigitToken.slice(0, -2);
        }
        else if (lastNonDigitToken === '-') {
            lastNonDigitToken = '+';
        }
        else {
            if (lastNonDigitToken === undefined)
                lastNonDigitToken = '';
            lastNonDigitToken += '(-';
            addedToken = ')';
        }
        // apply changes to final term to original expression
        expression = expression.slice(0, -lastTermIndex);
        expression += lastNonDigitToken;
        expression += lastDigitToken;
        expression += addedToken;
        display.value = expression;
    }
    return;
}
// clears the display
function clearDisplay() {
    if (display === null) {
        alert('\'display\' element not found');
    }
    else {
        display.value = '0';
    }
    return;
}
// simplifies the entered expression (the = button)
function calculate() {
    if (display === null || display.value === null) {
        alert('\'display\' element not found');
    }
    else if (/\d/.test(display.value[display.value.length - 1])) {
        var newDisplay = eval(display.value);
        newDisplay = parseFloat(newDisplay.toFixed(12));
        display.value = newDisplay;
    }
    else {
        display.value = 'Incomplete Expr.';
    }
    return;
}
