// Подставляем сегодняшнюю дату в поле «Дата отправки».
const d = new Date(), pad = n => String(n).padStart(2, "0");
document.querySelector("#send_date").value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;