const cartList = document.getElementById('cart-list');
const cartSidebar = document.getElementById('cart-sidebar');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const orderForm = document.getElementById('order-form');
let cart = [];

// إضافة منتج للسلة
function addToCart(productName, price) {
    cart.push({ productName, price });
    renderCart();
    cartCount.textContent = cart.length;
}

// عرض السلة
function renderCart() {
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.productName + " - " + item.price + " دينار";
        cartList.appendChild(li);
        total += item.price;
    });
    cartTotal.textContent = total;
}

// إظهار/إخفاء السلة
function toggleCart() {
    cartSidebar.classList.toggle('hidden');
}

// عند الضغط على إتمام الطلب، أظهر نموذج بيانات الزبون
function checkout() {
    if (cart.length === 0) {
        alert('سلة المشتريات فارغة!');
        return;
    }
    orderForm.classList.remove('hidden');
}

// إرسال الطلب على واتساب - ليبيا
function sendOrder() {
    let name = document.getElementById('customer-name').value;
    let phone = document.getElementById('customer-phone').value;
    let address = document.getElementById('customer-address').value;
    if(!name || !phone || !address) {
        alert('يرجى إدخال جميع البيانات');
        return;
    }
    let products = cart.map(item => `${item.productName} (${item.price} دينار)`).join('\n');
    let msg = `طلب جديد:\n${products}\n---\nالاسم: ${name}\nالجوال: ${phone}\nالعنوان: ${address}`;
    // رقم ليبي بصيغة دولية
    window.open(`https://wa.me/218924484798?text=${encodeURIComponent(msg)}`, "_blank");
    cart = [];
    renderCart();
    cartCount.textContent = 0;
    orderForm.classList.add('hidden');
    cartSidebar.classList.add('hidden');
}

// إغلاق النموذج
function closeForm() {
    orderForm.classList.add('hidden');
}