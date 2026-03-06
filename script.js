async function convert(){

    const amount = document.getElementById("amount").value;
    const currency = document.getElementById("currency").value;

    if(!amount){
        alert("Adj meg egy összeget!");
        return;
    }

    const url = `https://hexarate.paikama.co/api/rates/latest/HUF?target=${currency}`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        const rate = data.data.mid;
        const result = amount * rate;

        document.getElementById("result").innerText =
            amount + " HUF = " + result.toFixed(2) + " " + currency;

    }catch(err){
        console.error(err);
        document.getElementById("result").innerText = "Hiba történt.";
    }
}