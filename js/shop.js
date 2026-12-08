// Загружаем каталог из data/shop.json и строим карточки товаров.
fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li class="product">
          <img src="${product.img}" alt="${product.title}">
          <h3>${product.title}</h3>
          <p>${product.description}.</p>
          <p class="price">Цена: ${product.price} р.</p>
          <input type="hidden" name="vendor_code" value="${product.vendor_code}">
          <p>Заказать: <input class="amount" type="number" name="amount" value="0" min="0"></p>
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить каталог товаров:", error));