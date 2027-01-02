const testFunction1 = (arg1, arg2) => {
  console.log(`Test function 1 called...arg1: ${arg1}; arg2: ${arg2}`);
};

const debounce = (funcToDebounce, milSecTimeout = 5000) => {
    let lastCallDateTime = null;
    let timeoutId = null;

    return (...args) => {
        if (timeoutId === null || (Date.now() - lastCallDateTime) < milSecTimeout) {
            if (timeoutId) {
                clearTimeout(timeoutId);
            }

            timeoutId = setTimeout(() => {
                funcToDebounce(...args);
            }, milSecTimeout);

            lastCallDateTime = Date.now();
        }
    };
};

// tests
const debounced1testFunction1 =  debounce(testFunction1);

debounced1testFunction1(1, 2);
console.log('run 1...');

setTimeout(() => {
    debounced1testFunction1(1, 2);
    console.log('debounced 1...');
}, 3000);

setTimeout(() => {
    debounced1testFunction1('p1', 'p2');
    console.log('debounced 2...');
}, 7500);