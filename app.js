const orderList = document.getElementById('orderList');
const addOrderBtn = document.getElementById('addOrderBtn');

let orderId = 1;

addOrderBtn.addEventListener('click', () => {
    const order = { id: orderId++, status: 'En Proceso' };
    addOrder(order);
    processOrder(order);
});

function addOrder(order) {
    const listItem = document.createElement('li');
    listItem.id = `order-${order.id}`;
    listItem.textContent = `Pedido #${order.id}: ${order.status}`;
    orderList.appendChild(listItem);
}

function updateOrderStatus(order, status) {
    const listItem = document.getElementById(`order-${order.id}`);
    if (listItem) {
        listItem.textContent = `Pedido #${order.id}: ${status}`;
    }
}

function simulatePreparation(order) {
    return new Promise((resolve) => {
        const preparationTime = Math.floor(Math.random() * 3000) + 2000;
        setTimeout(() => {
            resolve(order);
        }, preparationTime);
    });
}

async function processOrder(order) {
    await simulatePreparation(order);
    order.status = 'Completado';
    updateOrderStatus(order, order.status);
}
