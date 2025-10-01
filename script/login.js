document.getElementById('Login-form').
addEventListener('click',function(event){
    event.preventDefault();
    const Account = document.getElementById('accountNumber').value;
    const pin = document.getElementById('pin').value
    
    if(Account.length === 11){
      if(pin === '1234'){
        window.location.href="./paige2.html"
      }
      else{
        alert('pin not creact')
      }
    }
    else{
        alert('plasse a valide Number')
    }
    
})