function generateTicket(n) {
    let arr = new Array(n);
    for(let i=0;i<n;i++){
        arr[i] = Math.floor(Math.random()*9);
    }
    return arr;
}

function calcSum(arr) {
    return arr.reduce((acc , currVal) => acc+currVal , 0)
}

export {generateTicket  , calcSum}