{
  const mensagem =
    "Olá, Lelê da Cuca! Vim pelo site e quero um orçamento para uma festa.";
  const linkWhatsapp = `https://wa.me/5537991290065?text=${encodeURIComponent(mensagem)}`;

  for (const link of document.querySelectorAll("a.whatsapp")) {
    link.href = linkWhatsapp;
  }

  for (const link of document.querySelectorAll('a[href^="http"]')) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}
