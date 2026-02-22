function mySetInterval(callback , delay) {
    let timerId;
    let isActive=true;
    function run() {
        if(!isActive) return;
        callback();
        timerId=setTimeout(run,delay);
    }

    timerId= setTimeout(run,delay);
    return timerId;
}

function myClearInterval(id) {
    clearTimeout(id);
}