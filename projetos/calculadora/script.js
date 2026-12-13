const display= document.getElementById('display');
const buttons= document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click',()=> {
        const value = button.innerText;

        switch (value) {
            case 'DELL':
            
                display.innerText ='';
                break;

            case 'C' :

                display.innertext= display.innerText.slice(0,-1);
                break; 

            case '=':

            try{
                let expression = display.innerText.replace(/x/g,'*');
                display.innerText = eval(expression);
            } catch{
                display.innerText = '404';
            }
            break;
        default:
            display.innerText += value;
        }   
    });
});