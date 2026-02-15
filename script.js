// simple invoice generator
let item = prompt("enter the name of item:")
let rate = parseFloat(prompt("enter the rate of item:"))
qnty = parseInt(prompt("enter the quantiy of item:"))
discount = parseFloat(prompt("enter the rate of discount(in %):"))
let gt = rate * qnty
let nt = gt - (gt * discount/100)
document.writeln(`
    ********************* <br>
    BI-MALL-invoice memo <br>
    ************************* <br>
    item name : ${item} <br>
    rate : ${rate} <br> 
    quantiy : ${qnty} <br>
    discount rate :${discount}% <br>
    **************************** <br>
    gross total : ${gt} <br> 
    savings : ${gt-nt} <br>
     net total : ${nt}  <br>
      *********************************** <br>
      thanks:) visti again.<br>
      **************

    `)