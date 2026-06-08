function mostrarMensagem() {

    const mensagens = [
        "🌱 Cada árvore preservada ajuda a construir um futuro melhor.",
        "🌾 Agricultura sustentável produz alimentos e protege a natureza.",
        "♻️ Tecnologia e sustentabilidade podem caminhar juntas.",
        "🌍 O equilíbrio entre produção e meio ambiente garante o futuro das próximas gerações."
    ];

    let sorteio = Math.floor(Math.random() * mensagens.length);

    document.getElementById("texto").innerHTML = mensagens[sorteio];
}
