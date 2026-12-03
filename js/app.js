// BlackStone — lógica e interações da aplicação.
const $ = s => document.querySelector(s);
const today = new Date();
$('#date').min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
$('#agenda').onsubmit = e => {
    e.preventDefault();
    const day = new Date($('#date').value + 'T12:00:00').getDay();
    if (day === 0 || day === 1) {
        $('#result').textContent = 'Escolha uma data entre terça e sábado.';
        $('#wa').hidden = true;
        return;
    }
    const msg = `Olá! Sou ${$('#name').value}. Gostaria de solicitar ${$('#service').value} para ${$('#date').value.split('-').reverse().join('/')} às ${$('#time').value}. (Demonstração BlackStone)`;
    $('#result').textContent = 'Mensagem pronta. Nenhuma reserva real foi efetuada.';
    $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(msg);
    $('#wa').hidden = false;
};
$('#agenda').addEventListener('input', () => {
    $('#wa').hidden = true;
    $('#result').textContent = '';
});
