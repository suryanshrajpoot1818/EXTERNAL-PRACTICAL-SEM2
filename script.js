function calculateSI(){

    let p = Number(document.getElementById("principal").value);
    let r = Number(document.getElementById("rate").value);
    let t = Number(document.getElementById("time").value);

    if(p==="" || r==="" || t===""){
        document.getElementById("result").innerHTML="Please fill all fields";
        return;
    }

    let si = (p*r*t)/100;
    let amount = p + si;

    document.getElementById("result").innerHTML=
    `
    Simple Interest = ₹${si.toFixed(2)} <br><br>
    Total Amount = ₹${amount.toFixed(2)}
    `;
}