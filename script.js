const filterSelect = document.getElementById('categoryFilter');
const products = document.querySelectorAll('.product');

filterSelect.addEventListener('change', () => {
    const selected = filterSelect.value;

    products.forEach(product => {
        const category = product.getAttribute('data-category');

        if (selected === 'all' || category === selected) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});
