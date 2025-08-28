let no = document.getElementById("no")
let noh = document.getElementById("noh")
let noc = document.getElementById("noc")
let counter = 0;
let counterv = 0;
let counterc = 0;
setInterval(()=>{
    if(counter == 65){
        clearInterval();
    }else{
    counter+=1;
    no.innerHTML = counter + '%'
    }
},30)
setInterval(()=>{
    if(counterc == 87){
        clearInterval();
    }else{
    counterc+=1;
    noh.innerHTML = counterc + '%'
    }
},27)
setInterval(()=>{
    if(counterv == 78){
        clearInterval();
    }else{
    counterv+=1;
    noc.innerHTML = counterv + '%'
    }
},29)