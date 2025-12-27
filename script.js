function calculatebtn(){
    const billamo = parseFloat(document.getElementById("billamo").value)
    const tipamo = parseFloat(document.getElementById("tip").value)

    if(isNaN(billamo)  || isNaN(tipamo) || billamo<=0 || tipamo<0){
        document.getElementById("result").innerHTML="Please enter valid numbers!"
        return
    }

    const tip = (billamo*tipamo)/100
    const total = billamo+tip

    document.getElementById("result").innerHTML=
    `Tip : Rs.${tip.toFixed(2)} <br>
    Tatal : Rs.${total.toFixed(2)}`
}   