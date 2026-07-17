const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let currentValue = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;

        if (value === 'AC') {
            currentValue = '';
        } else if (value === 'DEL') {
            currentValue = currentValue.slice(0, -1);
        } else if (value === '=') {
            try {
                const result = Function(`return ${currentValue.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')}`)();
                currentValue = String(result);
            } catch {
                currentValue = 'Error';
            }
        } else {
            if (currentValue === 'Error') currentValue = '';
            currentValue += value;
        }

        display.value = currentValue || '';
    });
});
