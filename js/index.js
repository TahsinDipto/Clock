const btn = document.getElementById('btn');
const output = document.querySelector('#output');


function time() {
    setInterval(
        function () {
            const d = new Date();
            const h = d.getHours();
            const m = d.getMinutes();
            const s = d.getSeconds();
            var h2 = "";
            if (h>12){
                h2= h-12;
                output.innerHTML = "Now time is <br>" + h2 + ':' + m+':' + s + " PM";
            }else{
                h2= h;
                output.innerHTML = "Now time is <br>" + h2 + ':' + m+':' + s + " AM";
            }
        }
        , 1000);
}


