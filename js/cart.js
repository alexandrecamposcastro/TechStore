class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('techstore-cart')) || [];
    }

    getTotal() {
        return this.items.reduce((total, item) => total + item.price, 0);
    }

    clear() {
        this.items = [];
        localStorage.removeItem('techstore-cart');
    }

    getItemCount() {
        return this.items.length;
    }
}