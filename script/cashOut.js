





document.getElementById('cash-out-mony').
addEventListener('click',function(event){
    event.preventDefault()
    const cashOutAmount = parseFloat(document.getElementById('cash-Amount').value)
    const cashOutPin = document.getElementById('cash-out-pin').value
    const convertPin = parseFloat(cashOutPin)
    const mainCashOutAmount = document.getElementById('main-amount').innerText
    // console.log(typeof mainCashOutAmount)
  if(convertPin === 1234){
    const sum = mainCashOutAmount - cashOutAmount;
    document.getElementById('main-amount').innerText = sum;
    

    if(mainCashOutAmount <= cashOutAmount){
        
        alert('not a valid amount')
       
    }
  }
    
})