function promiseRetry(userFunc, timeout = 0, retries = 0, ...userFuncArgs) {
    console.log('Enter promise retry...');

    return new Promise((resolve, reject) => {
        console.log('Returning new promise from promise retry...');

        let tryTimeoutId;
        let tryTimeoutExecuted = false;

        if (timeout !== null) {
            tryTimeoutId = setTimeout(() => {
                tryTimeoutExecuted = true;
                console.log(`Not good - timeout (${retries})`);
                reject(new Error('Timeout'));
            }, timeout);
        }

        Promise
            .resolve(userFunc(...userFuncArgs))
            .then((value) => {
                if (tryTimeoutExecuted) {
                    console.log('Timeout already executed just after function call');
                } else {
                    console.log('All good - promise retry resolved on initial call: ', value);
                    resolve(value);
                }
            })
            .catch((error) => {
                if (tryTimeoutExecuted) {
                    console.log(`Timeout already executed on retry (${retries})`);
                    return;
                }

                if (retries <= 0) {
                    console.log(`Not good - no more retries (${retries})`, error);
                    reject(error);
                } else {
                    console.log(`Not good - retrying (${retries})`, error);

                    return promiseRetry(userFunc, timeout, retries - 1, ...userFuncArgs)
                        .then((value) => {
                            console.log(`All normal - promise retry resolved on retry (${retries}): `, value);
                            resolve(value);
                        })
                        .catch((error) => {
                            console.log(`Not good at all - promise rejected even after retry (${retries})`, error);
                            reject(error);
                        })
                }
            })
    });
}

function userFunc1ConsoleOnly() {
    console.log('user func 1 end...');
}

function userFunc3RejectCompletely() {
    console.log('user func 3 rejects...');
    return Promise.reject('userFunc3RejectError error...');
  //  throw new Error('userFunc2PlainError error...');
}

function userFunc4RejectCompletelyAfterTimeout() {
    console.log('user func 4 rejects after timeout 5000...');

    return new Promise((resolve, reject) => {
        setTimeout(reject, 5000);
    })
}


promiseRetry(userFunc4RejectCompletelyAfterTimeout, 2000, 2)
    .then(() => {
        console.log('resolved..., value:');
    })
    .catch((error) => {
        console.log('rejected..., error: ', error);
    })
    .finally(() => {
        console.log('finally...');
    });

////////////////////

/*Promise
    .resolve('testVal1')
    .then((val) => {
        console.log('2-1...', val);
        return val;
    })
    .then((val) => {
        console.log('2-2...', val);
    })
    .then((val) => {
        console.log('2-3...', val);
    })
    .then((val) => {
        console.log('2-4...', val);
    });*/


/*doSomethingCritical()
    .then((result) =>
        doSomethingOptional(result)
            .then((optionalResult) => doSomethingExtraNice(optionalResult))
            .catch((e) => {}),
    ) // Ignore if optional stuff fails; proceed.
    .then(() => moreCriticalStuff())
    .catch((e) => console.error(`Critical failure: ${e.message}`));*/

