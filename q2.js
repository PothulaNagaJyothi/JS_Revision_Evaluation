function createRateLimiter(limit,interval){
    let count=0;
    let timer=[];
    return function() {
        if(!timer) {
            timer = setInterval(()=> {
                count=0;
            } , interval);
        }
        if(count<limit) {
            count++;
            return "Allowed";
        }
        else {
            return "Blocked";
        }
    };
}