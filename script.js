// تفعيل JavaScript في صفحة التواصل فقط.
const form = document.getElementById("form");
if (form) {
  const product = document.getElementById("product");
  const qty = document.getElementById("qty");
  // قراءة العنصر الذي اختاره الزائر من رابط الصفحة الرئيسية.
  const item = new URLSearchParams(location.search).get("item");
  if ([...product.options].some(o => o.value === item)) product.value = item;
  const money = n => n.toLocaleString("en-US") + " د.إ";
  function update() {
    const option = product.options[product.selectedIndex];
    const price = Number(option.dataset.price);
    const count = Math.max(1, Number(qty.value) || 1);
    document.getElementById("chosen").textContent = option.text;
    document.getElementById("preview").src = "images/" + option.dataset.img;
    document.getElementById("unit").textContent = money(price);
    document.getElementById("total").textContent = money(price * count);
    document.getElementById("result").textContent = "";
  }
  // تحديث السعر والصورة عند تغيير المنتج أو العدد.
  product.addEventListener("change", update);
  qty.addEventListener("input", update);
  update();
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (form.checkValidity()) document.getElementById("result").textContent = "تم إنشاء قسيمة تعليمية: " + document.getElementById("total").textContent + ". لا يوجد طلب فعلي.";
  });
}
