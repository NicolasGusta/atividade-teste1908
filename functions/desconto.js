function compra (valor) {
    if(valor > 100) {
        return valor
    }

    if (valor >= 100 && valor <= 499.99) {
        return valor * 0.90
    }

    if (valor > 500) {
       return valor * 0.80
    }
};

module.exports = compra;