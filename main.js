const form = document.getElementById('form');


form.addEventListener('submit', function(e) {
    e.preventDefault();
    const valorA = document.getElementById('valorA');
    const valorB = document.getElementById('valorB');

    let valor = valorA.value && valorB.value; 

    if(valorA.value < valorB.value){
        alert('validação correta');
    }else{
        alert('validação incorreta')
    }
    
    
})
