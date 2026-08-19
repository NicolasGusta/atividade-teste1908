
function classificarCliente (valor) {

    let clienteClass 

    if (valor <= 999.99){
        return clienteClass = "Bronze";
    }

    if (valor >= 100 && valor <= 499.99) {
        return clienteClass = "Prata";
    }

    if (valor >= 5000) {
        return clienteClass = "Ouro";
    }
}

module.exports = classificarCliente;