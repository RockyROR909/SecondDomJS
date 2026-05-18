const NewText = document.querySelector(".test-text")
NewText.insertAdjacentHTML("afterbegin", "Привет, <b>мир</b>! Меня зовут <i>Паша</i>");
NewText.style.color = 'blue';
NewText.style.background = '#23b2eb';
NewText.style.fontSize = '24px';
NewText.style.border = '2px solid blue';

const email = document.getElementById('email')
email.value = 'mail@mail.ru'
email.disabled = true

const checkbox = document.getElementById('remember').checked = true;


const btn = document.getElementById('btn').textContent = 'Войти'


const link = document.createElement('a');
link.textContent = 'перейти';
link.href = 'https://midis.ru/'
link.target = '_blank'
document.body.append(link);

link.classList.add('animate-button');

link.style.display = 'inline-block';
link.style.padding = '10px 20px';
link.style.backgroundColor = '#007bff'; 
link.style.color = '#ffffff';           
link.style.textDecoration = 'none';     
link.style.borderRadius = '10vh ';        
link.style.fontFamily = 'sans-serif';
link.style.fontWeight = 'bold';



const startBtn = document.getElementById('start-btn');


startBtn.addEventListener('click', () => {
    balloon.style.bottom = '220px';
});



