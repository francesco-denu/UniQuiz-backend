INSERT INTO DEGREE (name, description) VALUES
('Informatica', 'Corso di laurea in Informatica'),
('Economia', 'Corso di laurea in Economia'),
('Legge', 'Corso di laurea in Giurisprudenza'),
('Medicina', 'Corso di laurea in Medicina');

-- Informatica
INSERT INTO COURSE (name, description, degree_id) VALUES
('Fondamenti di Programmazione', 'Corso base di programmazione', 5),
('Algoritmi e Strutture Dati', 'Algoritmi, strutture dati e complessità', 5),
('Cybersecurity', 'Principi di sicurezza informatica', 5);

-- Economia
INSERT INTO COURSE (name, description, degree_id) VALUES
('Microeconomia', 'Studio del comportamento delle imprese e dei consumatori', 6),
('Macroeconomia', 'Analisi dell’economia su larga scala', 6),
('Finanza Aziendale', 'Gestione finanziaria delle imprese', 6);

-- Legge
INSERT INTO COURSE (name, description, degree_id) VALUES
('Diritto Civile', 'Norme del diritto civile', 7),
('Diritto Penale', 'Norme del diritto penale', 7),
('Diritto Costituzionale', 'Struttura dello Stato e diritti fondamentali', 7);

-- Medicina
INSERT INTO COURSE (name, description, degree_id) VALUES
('Anatomia', 'Studio del corpo umano', 8),
('Fisiologia', 'Funzioni degli organi e sistemi', 8),
('Patologia', 'Studio delle malattie', 8);


INSERT INTO QUESTION (text, a, b, c, d, answer, course_id) VALUES
('Quale linguaggio è tipicamente usato per sviluppare applicazioni web front-end?', 'Java', 'Python', 'JavaScript', 'C++', 'C', 1),
('Che cos''è una variabile?', 'Un contenitore di dati', 'Un tipo di funzione', 'Un metodo di classe', 'Un ciclo', 'A', 1),
('Quale struttura permette di eseguire un blocco di codice più volte?', 'Array', 'Ciclo', 'Funzione', 'Oggetto', 'B', 1),
('Quale dei seguenti non è un tipo di dato primitivo in Java?', 'int', 'boolean', 'string', 'list', 'D', 1),
('Che cos''è una funzione?', 'Un insieme di istruzioni riutilizzabili', 'Una variabile speciale', 'Un tipo di dato', 'Un ciclo', 'A', 1),
('Cosa fa l''istruzione "if" in programmazione?', 'Ripete un blocco di codice', 'Controlla una condizione', 'Dichiara una variabile', 'Definisce una funzione', 'B', 1),
('Che cos''è un array?', 'Una funzione', 'Una variabile', 'Una struttura dati che contiene più valori', 'Un ciclo', 'C', 1),
('Quale comando stampa testo a video in Python?', 'echo', 'print', 'console.log', 'write', 'B', 1),
('Quale simbolo viene usato per assegnare valori in C++?', '=', '+', '-', '*', 'A', 1),
('Che cos''è un ciclo "for"?', 'Un tipo di dato', 'Un blocco che si ripete un numero noto di volte', 'Una condizione', 'Una funzione', 'B', 1),
('Quale dei seguenti è un linguaggio di programmazione compilato?', 'Python', 'JavaScript', 'C++', 'HTML', 'C', 1),
('Che cosa fa l''operatore "=="?', 'Assegna un valore', 'Confronta due valori', 'Concatena stringhe', 'Divide numeri', 'B', 1),
('Cosa significa OOP?', 'Open Object Programming', 'Object Oriented Programming', 'Order Of Process', 'Overloaded Programming', 'B', 1),
('Quale dei seguenti è un concetto fondamentale di OOP?', 'Inheritance', 'Compilation', 'Linking', 'Execution', 'A', 1),
('Che cos''è un bug?', 'Un tipo di funzione', 'Un errore nel codice', 'Un ciclo infinito', 'Un array speciale', 'B', 1),
('Quale dei seguenti non è un ciclo?', 'for', 'while', 'loop', 'do-while', 'C', 1),
('Cosa significa "debuggare" il codice?', 'Eseguire il codice', 'Trovare e correggere errori', 'Creare variabili', 'Compilare il programma', 'B', 1),
('Quale operatore logico rappresenta "AND"?', '&&', '||', '!', '%', 'A', 1),
('Quale dei seguenti è un linguaggio interpretato?', 'C', 'Python', 'C++', 'Java', 'B', 1),
('Che cos''è un commento nel codice?', 'Codice eseguibile', 'Testo ignorato dal compilatore', 'Variabile speciale', 'Funzione', 'B', 1),
('Quale dei seguenti non è un tipo di dato?', 'Stringa', 'Intero', 'Booleano', 'Loop', 'D', 1),
('Che cos''è una costante?', 'Un valore che non cambia', 'Un ciclo', 'Una funzione', 'Una variabile temporanea', 'A', 1),
('Cosa fa "break" in un ciclo?', 'Continua il ciclo', 'Esce dal ciclo', 'Dichiara variabile', 'Salta un''istruzione', 'B', 1),
('Quale parola chiave si usa per definire una funzione in Python?', 'func', 'def', 'function', 'method', 'B', 1),
('Quale dei seguenti è un linguaggio di markup?', 'HTML', 'Python', 'C++', 'Java', 'A', 1),
('Che cos''è una stringa?', 'Un numero', 'Una sequenza di caratteri', 'Un booleano', 'Un ciclo', 'B', 1),
('Cosa fa l''operatore "+" tra numeri?', 'Concatena numeri', 'Somma numeri', 'Divide numeri', 'Assegna valore', 'B', 1),
('Quale dei seguenti è un tipo di dato booleano?', 'true/false', '1/0', 'si/no', 'on/off', 'A', 1),
('Che cos''è una libreria?', 'Un insieme di funzioni già pronte', 'Una variabile speciale', 'Un ciclo', 'Un commento', 'A', 1),
('Che cos''è il runtime?', 'Tempo di esecuzione del programma', 'Tempo di compilazione', 'Tipo di dato', 'Funzione', 'A', 1);


INSERT INTO QUESTION (text, a, b, c, d, answer, course_id) VALUES
('Che cos''è un algoritmo?', 'Una sequenza finita di istruzioni per risolvere un problema', 'Una variabile speciale', 'Un tipo di dato', 'Un ciclo infinito', 'A', 2),
('Qual è la complessità temporale di una ricerca lineare su un array di n elementi?', 'O(1)', 'O(n)', 'O(n^2)', 'O(log n)', 'B', 2),
('Che cos''è una lista concatenata?', 'Un array dinamico', 'Una struttura dati con nodi collegati da puntatori', 'Un tipo di funzione', 'Un ciclo speciale', 'B', 2),
('Quale struttura dati utilizza il principio LIFO?', 'Coda', 'Pila', 'Array', 'Albero', 'B', 2),
('Quale struttura dati utilizza il principio FIFO?', 'Coda', 'Pila', 'Stack', 'Heap', 'A', 2),
('Che cos''è un albero binario?', 'Una lista ordinata', 'Una struttura dati con nodi che hanno al massimo due figli', 'Un array multidimensionale', 'Un ciclo annidato', 'B', 2),
('Che cos''è un grafo?', 'Una sequenza di nodi e archi', 'Un array speciale', 'Un ciclo infinito', 'Una variabile', 'A', 2),
('Quale algoritmo è usato per ordinare rapidamente un array?', 'Bubble Sort', 'Quick Sort', 'Linear Search', 'DFS', 'B', 2),
('Quale algoritmo è usato per trovare il percorso più breve in un grafo pesato?', 'DFS', 'BFS', 'Dijkstra', 'Merge Sort', 'C', 2),
('Che cos''è una coda di priorità?', 'Una lista ordinata alfabeticamente', 'Una coda dove gli elementi con priorità più alta vengono estratti prima', 'Un tipo di array', 'Una funzione ricorsiva', 'B', 2),
('Qual è la complessità temporale del Merge Sort?', 'O(n)', 'O(n^2)', 'O(n log n)', 'O(log n)', 'C', 2),
('Che cos''è la ricorsione?', 'Un ciclo infinito', 'Una funzione che chiama se stessa', 'Un tipo di array', 'Un nodo di albero', 'B', 2),
('Qual è la differenza tra lista e array?', 'Lista ha lunghezza fissa, array dinamico', 'Array ha lunghezza fissa, lista dinamica', 'Nessuna differenza', 'Array è ricorsivo, lista no', 'B', 2),
('Che cos''è un heap?', 'Una struttura dati per memorizzare dati ordinati parzialmente', 'Un tipo di funzione', 'Un array multidimensionale', 'Un ciclo annidato', 'A', 2),
('Qual è la differenza tra BFS e DFS?', 'BFS esplora in ampiezza, DFS in profondità', 'DFS esplora in ampiezza, BFS in profondità', 'Sono identici', 'BFS usa stack, DFS coda', 'A', 2),
('Che cos''è la notazione Big O?', 'Un tipo di dato', 'Una misura della complessità di un algoritmo', 'Una funzione ricorsiva', 'Un tipo di ciclo', 'B', 2),
('Che cos''è una tabella hash?', 'Una struttura dati che associa chiavi a valori', 'Un array ordinato', 'Una lista concatenata', 'Un albero binario', 'A', 2),
('Qual è la complessità media di una ricerca in una tabella hash?', 'O(1)', 'O(n)', 'O(log n)', 'O(n^2)', 'A', 2),
('Che cos''è la programmazione dinamica?', 'Una tecnica per risolvere problemi con sottoproblemi sovrapposti', 'Un tipo di ciclo', 'Un array speciale', 'Un albero binario', 'A', 2),
('Quale algoritmo si usa per ordinare con confronto semplice?', 'Bubble Sort', 'Quick Sort', 'DFS', 'Dijkstra', 'A', 2),
('Che cos''è un nodo in un albero?', 'Un elemento dell''albero', 'Un ciclo', 'Una funzione', 'Un array', 'A', 2),
('Che cos''è una foglia in un albero?', 'Un nodo senza figli', 'Un nodo con due figli', 'Un array speciale', 'Una funzione', 'A', 2),
('Che cos''è un grafo orientato?', 'Un grafo con archi direzionati', 'Un grafo senza archi', 'Un array multidimensionale', 'Un ciclo', 'A', 2),
('Che cos''è un ciclo in un grafo?', 'Un percorso che ritorna al nodo iniziale', 'Un nodo isolato', 'Un albero binario', 'Un array', 'A', 2),
('Che cos''è una matrice di adiacenza?', 'Una rappresentazione di un grafo', 'Una lista concatenata', 'Un albero binario', 'Una coda', 'A', 2),
('Che cos''è una lista doppia concatenata?', 'Lista con puntatori avanti e indietro', 'Lista con puntatori avanti', 'Array dinamico', 'Un tipo di funzione', 'A', 2),
('Quale struttura dati è ottimale per un undo in un editor?', 'Coda', 'Pila', 'Heap', 'Albero', 'B', 2),
('Che cos''è la complessità spaziale?', 'Tempo di esecuzione', 'Memoria necessaria', 'Numero di cicli', 'Numero di nodi', 'B', 2),
('Che cos''è un albero bilanciato?', 'Albero con altezza minima rispetto ai nodi', 'Albero con un solo nodo', 'Albero senza foglie', 'Albero con cicli', 'A', 2);



INSERT INTO QUESTION (text, a, b, c, d, answer, course_id) VALUES
('Che cos''è un firewall?', 'Un antivirus', 'Un sistema di protezione della rete', 'Un tipo di malware', 'Un linguaggio di programmazione', 'B', 3),
('Che cos''è un malware?', 'Un software legittimo', 'Un software dannoso', 'Un firewall', 'Un router', 'B', 3),
('Quale dei seguenti è un attacco informatico?', 'SQL Injection', 'HTTP', 'HTTPS', 'FTP', 'A', 3),
('Che cos''è phishing?', 'Invio di email fraudolente per rubare dati', 'Tipo di virus', 'Un firewall', 'Un linguaggio di programmazione', 'A', 3),
('Che cos''è un ransomware?', 'Software che blocca i dati chiedendo un riscatto', 'Un tipo di firewall', 'Un protocollo di rete', 'Un linguaggio', 'A', 3),
('Che cos''è una vulnerabilità?', 'Un punto debole in un sistema', 'Un virus', 'Un firewall', 'Un linguaggio di programmazione', 'A', 3),
('Che cos''è l''autenticazione a due fattori?', 'Accesso con username e password', 'Accesso con due dispositivi', 'Accesso con password e secondo fattore', 'Accesso anonimo', 'C', 3),
('Quale dei seguenti è un protocollo sicuro?', 'HTTP', 'FTP', 'HTTPS', 'Telnet', 'C', 3),
('Che cos''è la crittografia?', 'Protezione dei dati tramite codifica', 'Un tipo di malware', 'Un firewall', 'Un virus', 'A', 3),
('Che cos''è una VPN?', 'Una rete privata virtuale', 'Un virus', 'Un firewall', 'Un linguaggio di programmazione', 'A', 3),
('Che cos''è l''ingegneria sociale?', 'Tecniche di manipolazione per ottenere informazioni', 'Una struttura dati', 'Un linguaggio', 'Un virus', 'A', 3),
('Che cos''è un attacco DDoS?', 'Blocco simultaneo di un servizio da più fonti', 'Un virus', 'Una crittografia', 'Un firewall', 'A', 3),
('Quale dei seguenti è un attacco di rete?', 'Man-in-the-middle', 'Ransomware', 'Trojan', 'Worm', 'A', 3),
('Che cos''è un trojan?', 'Un software malevolo nascosto in un programma legittimo', 'Un antivirus', 'Un firewall', 'Una VPN', 'A', 3),
('Che cos''è un worm?', 'Un malware che si auto-propaga', 'Un firewall', 'Un antivirus', 'Un linguaggio', 'A', 3),
('Che cos''è un keylogger?', 'Software che registra le battute sulla tastiera', 'Un firewall', 'Un virus', 'Un linguaggio', 'A', 3),
('Quale tecnica viene usata per proteggere le password?', 'Hashing', 'SQL Injection', 'Phishing', 'Firewall', 'A', 3),
('Che cos''è un certificato digitale?', 'Un file che autentica l''identità online', 'Un virus', 'Un firewall', 'Una VPN', 'A', 3),
('Che cos''è l''attacco brute force?', 'Tentativi ripetuti di indovinare password', 'Iniezione di codice', 'Virus', 'Firewall', 'A', 3),
('Qual è lo scopo di un honeypot?', 'Attirare attaccanti per studiarli', 'Proteggere i dati', 'Crittografare i file', 'Autenticare utenti', 'A', 3),
('Che cos''è l''HTTPS?', 'HTTP sicuro con crittografia', 'Un virus', 'Un firewall', 'Un malware', 'A', 3),
('Che cos''è il social engineering?', 'Manipolazione delle persone per rubare informazioni', 'Un tipo di firewall', 'Un linguaggio', 'Un virus', 'A', 3),
('Che cos''è un exploit?', 'Un codice che sfrutta una vulnerabilità', 'Un antivirus', 'Un firewall', 'Una VPN', 'A', 3),
('Che cos''è il principio del minimo privilegio?', 'Ogni utente ha solo i permessi necessari', 'Ogni utente ha tutti i permessi', 'Ogni utente ha privilegi casuali', 'Ogni utente può fare tutto', 'A', 3),
('Che cos''è il ransomware?', 'Software che crittografa i file chiedendo riscatto', 'Un firewall', 'Un antivirus', 'Un worm', 'A', 3),
('Che cos''è un attacco zero-day?', 'Un attacco che sfrutta una vulnerabilità non ancora conosciuta', 'Un virus noto', 'Un firewall', 'Una VPN', 'A', 3),
('Quale dei seguenti è un buon metodo per proteggere i dati?', 'Backup regolari', 'Condivisione di password', 'Ignorare aggiornamenti', 'Uso di software pirata', 'A', 3),
('Che cos''è un IDS?', 'Intrusion Detection System', 'Internet Data Service', 'Internal Device Security', 'Input Data System', 'A', 3),
('Che cos''è un IPS?', 'Intrusion Prevention System', 'Internal Protocol Service', 'Internet Protection Software', 'Input Processing System', 'A', 3);



INSERT INTO QUESTION (text, a, b, c, d, answer, course_id) VALUES
('Qual è la legge della domanda?', 'All’aumentare del prezzo, la domanda aumenta', 'All’aumentare del prezzo, la domanda diminuisce', 'La domanda è costante', 'Non esiste legge', 'B', 4),
('Che cos’è l’elasticità della domanda?', 'La sensibilità della quantità domandata al prezzo', 'La quantità totale venduta', 'Il prezzo medio', 'Il costo di produzione', 'A', 4),
('Che cos’è un monopolio?', 'Mercato con molti venditori', 'Mercato con un solo venditore', 'Mercato con solo acquirenti', 'Mercato senza prezzi', 'B', 4),
('Che cos’è la concorrenza perfetta?', 'Molti venditori e compratori senza influenzare il prezzo', 'Un monopolio', 'Un oligopolio', 'Un mercato regolamentato dallo Stato', 'A', 4),
('Che cos’è un oligopolio?', 'Molti venditori', 'Pochi venditori che dominano il mercato', 'Un monopolio', 'Un mercato competitivo perfetto', 'B', 4),
('Cosa indica il costo marginale?', 'Costo totale diviso quantità', 'Variazione del costo totale per unità aggiuntiva prodotta', 'Prezzo di vendita', 'Profitto netto', 'B', 4),
('Cosa indica il costo medio?', 'Costo totale diviso quantità', 'Variazione del costo totale', 'Prezzo di vendita', 'Profitto netto', 'A', 4),
('Che cos’è il surplus del consumatore?', 'La differenza tra quanto il consumatore è disposto a pagare e quanto paga realmente', 'Profitto dell’azienda', 'Costo totale', 'Prezzo di equilibrio', 'A', 4),
('Che cos’è il surplus del produttore?', 'Il profitto totale dell’azienda', 'La differenza tra prezzo di mercato e costo di produzione', 'Il costo marginale', 'Il prezzo minimo', 'B', 4),
('Che cos’è il prezzo di equilibrio?', 'Prezzo massimo imposto dallo Stato', 'Prezzo dove domanda e offerta si incontrano', 'Prezzo minimo garantito', 'Prezzo di produzione', 'B', 4),
('Cosa rappresenta la curva di domanda?', 'La relazione tra prezzo e quantità domandata', 'La quantità prodotta', 'Il costo totale', 'Il profitto', 'A', 4),
('Cosa rappresenta la curva di offerta?', 'La relazione tra prezzo e quantità offerta', 'La quantità domandata', 'Il costo marginale', 'Il profitto', 'A', 4),
('Che cos’è un bene normale?', 'La domanda aumenta al diminuire del reddito', 'La domanda diminuisce all’aumentare del reddito', 'La domanda aumenta all’aumentare del reddito', 'La domanda resta invariata', 'C', 4),
('Che cos’è un bene inferiore?', 'La domanda aumenta al diminuire del reddito', 'La domanda diminuisce al diminuire del reddito', 'La domanda aumenta all’aumentare del reddito', 'La domanda resta invariata', 'A', 4),
('Che cos’è un bene sostituto?', 'Beni che si usano insieme', 'Beni che possono sostituirsi tra loro', 'Beni di lusso', 'Beni inferiori', 'B', 4),
('Che cos’è un bene complementare?', 'Beni che si usano insieme', 'Beni che si sostituiscono', 'Beni di lusso', 'Beni inferiori', 'A', 4),
('Che cos’è la curva di indifferenza?', 'Rappresenta le combinazioni di beni che danno lo stesso livello di soddisfazione', 'Rappresenta i costi dell’impresa', 'Rappresenta il profitto', 'Rappresenta l’offerta totale', 'A', 4),
('Che cos’è la funzione di produzione?', 'Relazione tra input e output', 'Relazione tra prezzo e quantità', 'Relazione tra costo e ricavo', 'Relazione tra domanda e offerta', 'A', 4),
('Che cos’è il rendimento decrescente?', 'Aumento della produzione con aumento proporzionale degli input', 'Aumento della produzione con aumento non proporzionale degli input', 'Aumento della produzione con diminuzione degli input', 'Aumento della produzione senza input', 'B', 4),
('Che cos’è il profitto economico?', 'Ricavo totale meno costo contabile', 'Ricavo totale meno costo opportunità', 'Costo totale meno ricavo', 'Solo il ricavo', 'B', 4),
('Che cos’è il costo opportunità?', 'Il costo pagato in denaro', 'Il valore del miglior utilizzo alternativo delle risorse', 'Il costo marginale', 'Il costo fisso', 'B', 4),
('Cosa indica la curva dei costi marginali?', 'Il costo totale', 'Il costo per unità aggiuntiva prodotta', 'Il prezzo di mercato', 'Il profitto totale', 'B', 4),
('Che cos’è un prezzo minimo?', 'Prezzo imposto dal mercato', 'Prezzo sotto il quale la vendita è vietata', 'Prezzo di equilibrio', 'Prezzo massimo', 'B', 4),
('Che cos’è un prezzo massimo?', 'Prezzo imposto dal mercato', 'Prezzo sopra il quale la vendita è vietata', 'Prezzo di equilibrio', 'Prezzo minimo', 'B', 4),
('Che cos’è la curva dell’offerta aggregata?', 'Somma delle offerte individuali', 'Somma delle domande', 'Prezzo totale', 'Costo totale', 'A', 4),
('Che cos’è la funzione di domanda aggregata?', 'Somma delle domande individuali', 'Somma delle offerte', 'Prezzo medio', 'Costo medio', 'A', 4)