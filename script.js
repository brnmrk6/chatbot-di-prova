const servizioAttivo = true;

if (!servizioAttivo) {
  document.getElementById("chat").innerHTML =
    "<p>Servizio non attivo. Contattare lo staff.</p>";
  throw new Error("Servizio disattivato");
}

/* PERSONALIZZAZIONE BOT */
const bot = {
  nome: "l'assistente digitale del Ristorante Le Cinque favolose Terre"
};

/* INFORMAZIONI RISTORANTE */
const ristorante = {
  nome: "Ristorante Le Cinque favolose Terre",
  indirizzo: "Via Roma 12, Napoli",
  telefono: "0811234567",
  menu: "Piatti di Pizza\nPasta\nCarne\nPesce\n\nPer lista vini digita 4",
  listabirre: "Birra normale, 1 euro\nBirra rossa, 2 euro\nBirra verde, 3 euro",
  listavini: "Vino rosso, 1 euro\nVino bianco, 1 euro",
  listaanalcolici: "Acqua, 1 euro\nSucco di frutta, 2 euro",
  prenotazioni: "Telefonare o scrivere su WhatsApp al numero 333 444 676",
  orari: "Lun-Ven: 12-23, Sab-Dom: 12-23",
  prezzi: "Prezzo medio 20 euro",
  pagamenti: "Contanti e carta",
  bambini: "Seggiolone disponibile",
  animali: "Animali ammessi",
  asporto: "Asporto disponibile dalle 17 alle 23",
  consegna: "Consegna tramite app",
};

/* MENU GUIDATO */
const menuBot = {
  0: { testo: "Rivedi il menu principale", risposta: mostraMenu }, // ✅ funzione menu
  1: { testo: "Orari di apertura", risposta: ristorante.orari },
  2: { testo: "Menu completo", risposta: ristorante.menu },
  3: { testo: "Lista birre", risposta: ristorante.listabirre },
  4: { testo: "Lista vini", risposta: ristorante.listavini },
  5: { testo: "Lista analcolici", risposta: ristorante.listaanalcolici },
  6: { testo: "Prenotazioni", risposta: ristorante.prenotazioni },
  7: { testo: "Pagamenti accettati", risposta: ristorante.pagamenti },
  8: { testo: "Servizi per bambini", risposta: ristorante.bambini },
  9: { testo: "Animali ammessi", risposta: ristorante.animali },
  10: { testo: "Asporto", risposta: ristorante.asporto },
  11: { testo: "Consegna a domicilio", risposta: ristorante.consegna },
};

/* FUNZIONE PER MOSTRARE IL MENU IN MODO VERTICALE */
function mostraMenu() {
  let testo = `Ciao! Sono ${bot.nome}. Seleziona un'opzione:\n\n`;
  for (let numero in menuBot) {
    testo += `${numero}. ${menuBot[numero].testo}\n`;
  }
  testo += `\nDigita il numero dell'opzione che ti interessa.`;
  return testo;
}

/* FUNZIONE DI RISPOSTA */
function rispondi(input) {
  const scelta = parseInt(input.trim());
  if (menuBot[scelta]) {
    // Se la risposta è una funzione (solo per 0) la esegue
    if (typeof menuBot[scelta].risposta === "function") {
      return menuBot[scelta].risposta();
    }
    return menuBot[scelta].risposta; // ✅ Rimuove il menu riproposto
  } else {
    return "Opzione non valida. Per favore digita un numero valido.";
  }
}

/* CHAT */
const chat = document.getElementById("chat");
const input = document.getElementById("input");

// Messaggio iniziale con menu
chat.innerHTML += `<p class='bot' style="white-space: pre-line;">${mostraMenu()}</p>`;

input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    const testo = input.value.trim();
    if (!testo) return;

    input.value = "";
    chat.innerHTML += `<p class='user'>${testo}</p>`;
    chat.innerHTML += `<p class='bot' style="white-space: pre-line;">${rispondi(testo)}</p>`;
    chat.scrollTop = chat.scrollHeight;
  }
});


