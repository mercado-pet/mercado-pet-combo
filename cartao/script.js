// CONFIGURAÇÃO DO WHATSAPP MERCADO PET
const numeroTelefone = "5511940331871"; // Insira seu número com DDD aqui

const mensagem = "Olá Mercado Pet! Vi a oferta do Combo (1 Banho + 1 Antipulgas com 10% de desconto) e quero garantir 1 das últimas 2 vagas!";

document.addEventListener("DOMContentLoaded", function() {
    const linkFinal = "https://wa.me/" + numeroTelefone + "?text=" + encodeURIComponent(mensagem);
    document.getElementById("waLink").href = linkFinal;
});