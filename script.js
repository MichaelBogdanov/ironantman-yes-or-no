const qi = document.getElementById('qi');
const ab = document.getElementById('ab');
const ag = document.getElementById('ag');

ab.addEventListener('click', function() {
    const question = qi.value;
    if (!question) {
        alert('Пожайлуста ,введите вопрос');
        return;
    }

    fetch('https://yesno.wtf/api')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const answer = data.answer;
            ag.src = data.image;
            ag.style.display = 'block';
            qi.style.display = 'none';
            ab.style.display = 'none';

        })
        .catch(error =>{
            console.error('Ошибка при запросе к API:',error);
            alert('Не удалось получить ответ. Поробуйте ещё раз.')
        });
});
