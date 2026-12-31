// Finance-specific vocabulary takes precedence over general-purpose translations.
(() => {
 const [keys, locales] = window.HBstrings
 const vocabulary = {
 en:'Income|Expenses|Transactions|Manage card|All|Type|Card controls|Pay now|Try the account|Balance|Compare two plans',
 ro:'Încasări|Cheltuieli|Tranzacții|Gestionează cardul|Toate|Tip|Setări card|Plătește acum|Încearcă acest cont|Sold|Compară două planuri',
 de:'Einnahmen|Ausgaben|Umsätze|Karte verwalten|Alle|Typ|Karteneinstellungen|Jetzt bezahlen|Konto testen|Kontostand|Zwei Pläne vergleichen',
 fr:'Revenus|Dépenses|Opérations|Gérer la carte|Tout|Type|Réglages de la carte|Payer maintenant|Essayer le compte|Solde|Comparer deux plans',
 es:'Ingresos|Gastos|Movimientos|Gestionar tarjeta|Todos|Tipo|Ajustes de tarjeta|Pagar ahora|Probar la cuenta|Saldo|Comparar dos planes',
 pt:'Entradas|Saídas|Movimentos|Gerir cartão|Todos|Tipo|Definições do cartão|Pagar agora|Experimentar a conta|Saldo|Comparar dois planos',
 pl:'Wpływy|Wydatki|Transakcje|Zarządzaj kartą|Wszystkie|Typ|Ustawienia karty|Zapłać teraz|Wypróbuj konto|Saldo|Porównaj dwa plany',
 nl:'Inkomsten|Uitgaven|Transacties|Kaart beheren|Alle|Type|Kaartinstellingen|Nu betalen|Rekening proberen|Saldo|Vergelijk twee plannen',
 cs:'Příjmy|Výdaje|Transakce|Správa karty|Vše|Typ|Nastavení karty|Zaplatit nyní|Vyzkoušet účet|Zůstatek|Porovnat dva plány',
 sk:'Príjmy|Výdavky|Transakcie|Správa karty|Všetky|Typ|Nastavenia karty|Zaplatiť teraz|Vyskúšať účet|Zostatok|Porovnať dva plány',
 sv:'Inkomster|Utgifter|Transaktioner|Hantera kort|Alla|Typ|Kortinställningar|Betala nu|Testa kontot|Saldo|Jämför två planer',
 no:'Inntekter|Utgifter|Transaksjoner|Administrer kort|Alle|Type|Kortinnstillinger|Betal nå|Prøv kontoen|Saldo|Sammenlign to planer',
 da:'Indtægter|Udgifter|Transaktioner|Administrer kort|Alle|Type|Kortindstillinger|Betal nu|Prøv kontoen|Saldo|Sammenlign to planer',
 fi:'Tulot|Menot|Tapahtumat|Hallitse korttia|Kaikki|Tyyppi|Korttiasetukset|Maksa nyt|Kokeile tiliä|Saldo|Vertaa kahta suunnitelmaa',
 hu:'Bevételek|Kiadások|Tranzakciók|Kártyakezelés|Összes|Típus|Kártyabeállítások|Fizetés most|Számla kipróbálása|Egyenleg|Két terv összehasonlítása',
 hr:'Prihodi|Rashodi|Transakcije|Upravljanje karticom|Sve|Vrsta|Postavke kartice|Plati sada|Isprobaj račun|Stanje|Usporedi dva plana',
 sl:'Prihodki|Odhodki|Transakcije|Upravljanje kartice|Vse|Vrsta|Nastavitve kartice|Plačaj zdaj|Preizkusi račun|Stanje|Primerjaj dva načrta',
 bg:'Приходи|Разходи|Транзакции|Управление на картата|Всички|Вид|Настройки на картата|Плати сега|Изпробвай сметката|Салдо|Сравни два плана',
 el:'Έσοδα|Έξοδα|Συναλλαγές|Διαχείριση κάρτας|Όλα|Τύπος|Ρυθμίσεις κάρτας|Πληρωμή τώρα|Δοκιμή λογαριασμού|Υπόλοιπο|Σύγκριση δύο πλάνων',
 et:'Tulud|Kulud|Tehingud|Halda kaarti|Kõik|Tüüp|Kaardi seaded|Maksa kohe|Proovi kontot|Saldo|Võrdle kaht plaani',
 lv:'Ieņēmumi|Izdevumi|Darījumi|Pārvaldīt karti|Visi|Veids|Kartes iestatījumi|Maksāt tagad|Izmēģināt kontu|Atlikums|Salīdzināt divus plānus',
 lt:'Pajamos|Išlaidos|Operacijos|Valdyti kortelę|Visi|Tipas|Kortelės nustatymai|Mokėti dabar|Išbandyti sąskaitą|Likutis|Palyginti du planus',
 ga:'Ioncam|Caiteachas|Idirbhearta|Bainistigh an cárta|Gach ceann|Cineál|Socruithe cárta|Íoc anois|Bain triail as an gcuntas|Iarmhéid|Cuir dhá phlean i gcomparáid',
 mt:'Dħul|Spejjeż|Tranżazzjonijiet|Immaniġġja l-karta|Kollha|Tip|Settings tal-karta|Ħallas issa|Ipprova l-kont|Bilanċ|Qabbel żewġ pjanijiet',
 uk:'Надходження|Витрати|Операції|Керувати карткою|Усі|Тип|Налаштування картки|Сплатити зараз|Спробувати рахунок|Баланс|Порівняти два плани',
 ru:'Поступления|Расходы|Операции|Управление картой|Все|Тип|Настройки карты|Оплатить сейчас|Попробовать счёт|Баланс|Сравнить два плана',
 sq:'Të ardhura|Shpenzime|Transaksione|Menaxho kartën|Të gjitha|Lloji|Cilësimet e kartës|Paguaj tani|Provo llogarinë|Bilanci|Krahaso dy plane',
 tr:'Gelirler|Giderler|İşlemler|Kartı yönet|Tümü|Tür|Kart ayarları|Şimdi öde|Hesabı dene|Bakiye|İki planı karşılaştır'
 }
 const words=['Entrate','Uscite','Movimenti','Gestisci carta','Tutti','Tipo','Controlli carta','Esegui ora','Prova il conto','Saldo','Confronta due piani']
 const content={
 it:['Il tuo conto.','A modo tuo.','Esplora i movimenti, gestisci la carta e simula un bonifico. Prova il conto digitale con dati di esempio.','Scopri i servizi','Servizi già attivi per le imprese','Nell’area aziendale del gestionale Horizon sono già abilitati il canale interno per i pagamenti digitali e i finanziamenti Enterprise.','Conto e carta sono operativi solo per le società che aderiscono ai servizi Horizon Enterprise.','Prova il conto di Giulia qui sotto. Puoi programmare un pagamento, cambiare un limite o mettere da parte i soldi per un viaggio.','Modifica durata, capitale o tasso per confrontare il secondo piano con il primo.'],
 en:['Your account.','Your way.','Explore transactions, manage a card and simulate a bank transfer. Try the digital account with sample data.','Explore services','Services already available to businesses','The internal digital payment channel and Enterprise financing are already enabled in the business area of the Horizon management system.','The account and card are available exclusively to companies enrolled in Horizon Enterprise services.','Try Giulia’s account below. Schedule a payment, adjust a spending limit or save for a trip.','Change the term, principal or rate to compare the second plan with the first.'],
 ro:['Contul tău.','În stilul tău.','Vezi tranzacțiile, gestionează cardul și simulează un transfer. Încearcă un cont digital cu date fictive.','Descoperă serviciile','Servicii deja active pentru companii','Canalul intern de plăți digitale și finanțările Enterprise sunt deja active în secțiunea pentru companii a platformei de gestiune Horizon.','Contul și cardul sunt operaționale doar pentru companiile înscrise în serviciile Horizon Enterprise.','Încearcă mai jos contul Giuliei. Programează o plată, modifică o limită sau economisește pentru o călătorie.','Modifică durata, suma sau dobânda pentru a compara al doilea plan cu primul.'],
 fr:['Votre compte.','À votre façon.','Consultez les opérations, gérez la carte et simulez un virement avec des données fictives.','Découvrir les services','Services déjà actifs pour les entreprises','Le canal de paiement numérique interne et les financements Enterprise sont déjà activés dans l’espace entreprise du logiciel de gestion Horizon.','Le compte et la carte sont réservés aux sociétés ayant souscrit aux services Horizon Enterprise.','Essayez le compte de Giulia. Planifiez un paiement, modifiez un plafond ou épargnez pour un voyage.','Modifiez la durée, le capital ou le taux pour comparer les deux plans.'],
 de:['Dein Konto.','Dein Stil.','Prüfe Umsätze, verwalte die Karte und simuliere eine Überweisung mit Beispieldaten.','Dienste entdecken','Bereits aktive Unternehmensdienste','Der interne digitale Zahlungsverkehr und Enterprise-Finanzierungen sind im Unternehmensbereich der Horizon-Verwaltungssoftware bereits freigeschaltet.','Konto und Karte stehen ausschließlich Unternehmen zur Verfügung, die Horizon Enterprise nutzen.','Teste Giulias Konto. Plane eine Zahlung, ändere ein Limit oder spare für eine Reise.','Ändere Laufzeit, Betrag oder Zinssatz, um die beiden Pläne zu vergleichen.'],
 es:['Tu cuenta.','A tu manera.','Consulta movimientos, gestiona la tarjeta y simula una transferencia con datos de ejemplo.','Ver servicios','Servicios ya activos para empresas','El canal interno de pagos digitales y la financiación Enterprise ya están habilitados en el área empresarial del software de gestión Horizon.','La cuenta y la tarjeta están operativas solo para las sociedades adheridas a los servicios Horizon Enterprise.','Prueba la cuenta de Giulia. Programa un pago, cambia un límite o ahorra para un viaje.','Cambia el plazo, el capital o el tipo de interés para comparar los dos planes.'],
 pt:['A sua conta.','À sua maneira.','Consulte movimentos, faça a gestão do cartão e simule uma transferência com dados de exemplo.','Ver serviços','Serviços já ativos para empresas','O canal interno de pagamentos digitais e o financiamento Enterprise já estão ativos na área empresarial do software de gestão Horizon.','A conta e o cartão estão disponíveis apenas para sociedades que aderiram aos serviços Horizon Enterprise.','Experimente a conta da Giulia. Agende pagamentos, altere limites ou poupe para uma viagem.','Altere o prazo, o capital ou a taxa para comparar os dois planos.']
 }
 const index=words.map(key=>keys.includes(key)?keys.indexOf(key):keys.push(key)-1)
 const start=keys.length
 keys.push(...content.it)
 for(const [code,d] of Object.entries(locales)){
   const terms=(vocabulary[code]||vocabulary.en).split('|')
   index.forEach((id,i)=>d[id]=terms[i])
   const localized=content[code]||[d[294],d[295],d[296],d[309],...content.en.slice(4,7),d[315],content.en[8]]
   localized.forEach((v,i)=>d[start+i]=v)
 }
 Object.assign(locales.en,{30:'Balance and transactions',91:'Total repaid',120:'Weekly expenses (€)',150:'No transactions found.',158:'Available balance',164:'Latest transactions',180:'Transfer back to account',205:'Balance after scheduled payments',220:'Bookshop',238:'Insufficient funds.',259:'Simulated transaction · Not a financial record',302:'Large projects',317:'Desktop',318:'Smartphone',359:'How is a major infrastructure project financed?',410:'Light mode',411:'Dark mode',437:'Description',454:'Aug',408:'Sep',409:'Demo'})
 Object.assign(locales.ro,{6:'Chirie',30:'Sold și tranzacții',79:'Infrastructură',120:'Plăți săptămânale (€)',150:'Nicio tranzacție găsită.',164:'Ultimele tranzacții',180:'Transferă înapoi în cont',220:'Librărie',238:'Fonduri insuficiente.',240:'Sold insuficient',317:'Desktop',318:'Telefon',365:'03 · Teste de stres',394:'Înapoi sus',409:'Demo',410:'Temă luminoasă',411:'Temă întunecată',437:'Descriere',454:'aug',408:'sept'})
})()
