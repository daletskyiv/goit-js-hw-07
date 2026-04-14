const refs = {
    inputText: document.querySelector('#name-input'),
    outputText: document.querySelector('#name-output'),
};

refs.inputText.addEventListener('input', onOutputTextChange);

function onOutputTextChange() {
    const inputValue = refs.inputText.value.trim();
    
    if (inputValue === '') {
        return refs.outputText.textContent = 'Anonymous';
    };
   
    refs.outputText.textContent = inputValue;
} 