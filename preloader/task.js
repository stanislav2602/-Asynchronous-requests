const items = document.getElementById('items');
const loader = document.getElementById('loader');

fetch('https://students.netoservices.ru/nestjs-backend/slow-get-courses')
    .then(response => response.json())
    .then(data => {
        const valutes = data.response.Valute;

        for (let key in valutes) {
            const valute = valutes[key];

            const item = document.createElement('div')
            item.className = 'item';

            const code = document.createElement('div')
            code.className = 'item__code';
            code.textContent = valute.CharCode;

            const value = document.createElement('div')
            value.className = 'item__value';
            value.textContent = valute.Value;

            const currency = document.createElement('div')
            currency.textContent = 'руб.';

            item.appendChild(code);
            item.appendChild(value);
            item.appendChild(currency);
            items.appendChild(item);

        }

        loader.classList.remove('loader_active');

    })

    .catch(error => {
        items.innerHTML = '<div class="item">Ошибка загрузки</div>';
        loader.classList.remove('loader_active');
    });