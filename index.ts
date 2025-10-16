// reads display element
const display = document.getElementById('display') as HTMLInputElement;

// appends a character to the display
function appendToDisplay(inputChar: string): void {
    if (display === null) {
        alert('\'display\' element not found');
    } else {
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
function addParenthesis(): void {
    if (display === null) {
        alert('\'display\' element not found');
    } else {
        let newDisplayStr = display.value as string;
        if (newDisplayStr[0] === '-') {
            newDisplayStr = '(' + newDisplayStr + ')';
        }
        display.value = newDisplayStr;
    }
}

// negates the rightmost term (the -/+ button)
function switchSign(): void {
    if (display === null || display.value === null) {
        alert('\'display\' element not found');
    } else if (/\D/.test(display.value[display.value.length])) { // if the last char is 
        let expression = display.value;
        // tokenize expression into digits and non-digits
        const nonDigitTokens = expression.split(/[0-9.]+/).filter(token => token.length > 0);
        const digitTokens = expression.split(/[^0-9.]+/).filter(token => token.length > 0);

        // find final digit and non-digit strings and the index of the final term
        let lastNonDigitToken = nonDigitTokens[nonDigitTokens.length - 1];
        let lastTermIndex = 0;
        if (lastNonDigitToken === ')') {
            lastNonDigitToken = nonDigitTokens[nonDigitTokens.length - 2];
            lastTermIndex += 1;
        }
        let lastDigitToken = digitTokens[digitTokens.length - 1];
        lastTermIndex += lastDigitToken.length + lastNonDigitToken?.length;

        // change final term as necessary
        let addedToken = '';
        if (/\(/.test(lastNonDigitToken)) {
            lastNonDigitToken = lastNonDigitToken.slice(0, -2);
        } else if (lastNonDigitToken === '-') {
            lastNonDigitToken = '+';
        } else {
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
function clearDisplay(): void {
    if (display === null) {
        alert('\'display\' element not found');
    } else {
        display.value = '0';
    }
    return;
}

// simplifies the entered expression (the = button)
function calculate(): void {
    if (display === null || display.value === null) {
        alert('\'display\' element not found');
    } else if (/\d/.test(display.value[display.value.length - 1])) {
        let newDisplay = eval(display.value);
        newDisplay = parseFloat(newDisplay.toFixed(12));
        display.value = newDisplay;
    } else {
        display.value = 'Incomplete Expr.';
    }
    return;
}