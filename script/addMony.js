

document.getElementById('add-money').
    addEventListener('click', function () {
        event.preventDefault;
        const amount = document.getElementById('Amount').value
        const convertAmount = parseInt(amount)
        const pin = document.getElementById('pin').value
        // const convertPin = parseFloat(pin)
        const mainBalenc = document.getElementById('main-amount').innerText
        const conbertBalenc = parseFloat(mainBalenc)
        const avallable = document.getElementById('avallable')
        if (pin === "1234") {
            const sum = convertAmount + conbertBalenc;
            document.getElementById('main-amount').
            innerText = sum;   
        }
        else {
          alert('Enter your crent amout')
        }
    }) 