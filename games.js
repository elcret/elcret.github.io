/* =========================================================
   PLAY IN BROWSER
   A small terminal that runs JavaScript versions of my C++
   programs, written to follow the original code line by line.
   ========================================================= */

const sleep = ms => new Promise(r => setTimeout(r, ms));

class Terminal {
  constructor(outEl, formEl) {
    this.out = outEl;
    this.form = formEl;
    this.input = formEl.querySelector("input");
    this.tokens = [];
    this.pending = null;
    this.alive = true;
    this.form.addEventListener("submit", e => {
      e.preventDefault();
      if (!this.pending) return;          // program isn't waiting for input yet
      const line = this.input.value;
      this.input.value = "";
      this.echo(line);
      if (this.pending) { const p = this.pending; this.pending = null; p(line); }
    });
  }
  check() { if (!this.alive) throw new Error("stopped"); }
  print(s = "") {
    this.check();
    const last = this.out.lastChild;
    const parts = String(s).split("\n");
    parts.forEach((part, i) => {
      if (i === 0 && last && !last.dataset.done) last.textContent += part;
      else { const d = document.createElement("div"); d.textContent = part; this.out.appendChild(d); }
      if (i < parts.length - 1) this.out.lastChild.dataset.done = "1";
    });
    this.out.scrollTop = this.out.scrollHeight;
  }
  println(s = "") { this.print(s + "\n"); }
  echo(line) {
    const last = this.out.lastChild;
    const span = document.createElement("span");
    span.className = "you"; span.textContent = line;
    if (last && !last.dataset.done) { last.appendChild(span); last.dataset.done = "1"; }
    else { const d = document.createElement("div"); d.appendChild(span); d.dataset.done = "1"; this.out.appendChild(d); }
    this.out.scrollTop = this.out.scrollHeight;
  }
  clear() { this.check(); this.out.innerHTML = ""; }
  readLine() {
    this.check();
    this.input.focus();
    return new Promise((res, rej) => { this.pending = res; this.reject = rej; });
  }
  async getline() { this.tokens = []; return await this.readLine(); }   // like getline(cin, s)
  async cin() {                                                          // like cin >> s
    while (this.tokens.length === 0) {
      const line = await this.readLine();
      this.tokens = line.trim().split(/\s+/).filter(Boolean);
    }
    return this.tokens.shift();
  }
  async cinInt() { const t = await this.cin(); const n = parseInt(t, 10); return isNaN(n) ? 0 : n; }
  stop() { this.alive = false; if (this.reject) this.reject(new Error("stopped")); }
}

/* ---------------- PIG DICE GAME ---------------- */
async function pigGame(t) {
  const rollDice = () => 1 + Math.floor(Math.random() * 6);

  async function displayWelcomeAndRules() {
    t.println("========== Welcome to the Pig Dice Game! ==========");
    t.println("RULES: ");
    t.println("1. First player to reach 100 points wins.");
    t.println("2. On your turn, you can roll the dice OR hold.");
    t.println("3. If you roll a 1, you lose all your points for that turn.");
    t.println("4. If you roll 2-6, that roll number gets added to your turn total and you can choose to roll again.");
    t.println("5. The computer will stop rolling once it gets 20 points in a turn.");
    t.println("\nPress any key then ENTER when you are ready to play...");
    await t.cin();
    t.clear();
  }

  async function playerTurn(s) {
    let turnTotal = 0, choice;
    do {
      const roll = rollDice();
      t.println("You rolled: " + roll);
      if (roll === 1) {
        t.println("Oh no! You rolled a 1 and lost your turn points.");
        turnTotal = 0;
        break;
      }
      turnTotal += roll;
      t.println(`Turn total so far: ${turnTotal} (Your score would be ${s.player + turnTotal} if you hold)`);
      t.print("Roll again or hold? (r/h): ");
      choice = (await t.cin())[0];
    } while (choice === "r");
    s.player += turnTotal;
    t.println(`You kept ${turnTotal} points. Total score = ${s.player}`);
  }

  async function computerTurn(s) {
    let turnTotal = 0, roll;
    do {
      await sleep(450);
      roll = rollDice();
      t.println("Computer rolled: " + roll);
      if (roll === 1) {
        t.println("Computer rolled a 1 and lost its turn.");
        t.println("Computer score stays at: " + s.computer);
        return;
      }
      turnTotal += roll;
      t.println("Computer turn total so far: " + turnTotal);
    } while (turnTotal < 20);
    s.computer += turnTotal;
    t.println(`Computer holds with ${turnTotal} points.`);
    t.println("Computer total score = " + s.computer);
  }

  const whoIsWinner = s => s.player >= 100 || s.computer >= 100;
  function displayScores(s) {
    t.println("=========================");
    t.print("The TOTAL scores: ");
    t.println("\nYou: " + s.player);
    t.println("Computer: " + s.computer);
    t.println("=========================");
  }
  async function playAgain() {
    t.println("\n========Play again? (y/n):========");
    const q = (await t.cin())[0];
    if (q === "y") { t.clear(); return true; }
    return false;
  }

  await displayWelcomeAndRules();
  do {
    const s = { player: 0, computer: 0 };
    while (!whoIsWinner(s)) {
      t.println("========Your turn========");
      await playerTurn(s);
      displayScores(s);
      if (whoIsWinner(s)) break;
      t.println("========Computers Turn========");
      await computerTurn(s);
      displayScores(s);
    }
    t.println(s.player >= 100 ? "\nYOU WIN!!" : "\nCOMPUTER WINS!!");
  } while (await playAgain());
  t.print("=====Thanks for playing!=====");
}

/* ---------------- PASSWORD STRENGTH CHECKER ---------------- */
async function passwordChecker(t) {
  const checkLength = p => p.length >= 8;
  const checkLower = p => /[a-z]/.test(p);
  const checkUpper = p => /[A-Z]/.test(p);
  const checkDigit = p => /[0-9]/.test(p);
  const special = "!@#$%^&*()-_=+[]{};:'<>,.?/";
  const checkSpecial = p => [...p].some(c => special.includes(c));

  let score = 0;
  t.print("Enter a password: ");
  const password = await t.cin();

  const lengthOK = checkLength(password), lowerOK = checkLower(password), upperOK = checkUpper(password);
  const digitOK = checkDigit(password), specialOK = checkSpecial(password);
  [lengthOK, lowerOK, upperOK, digitOK, specialOK].forEach(ok => { if (ok) score++; });

  const yn = b => (b ? "Yes" : "No");
  t.println("\nLength OK:         " + yn(lengthOK));
  t.println("Lowercase:         " + yn(lowerOK));
  t.println("Uppercase:         " + yn(upperOK));
  t.println("Digit:             " + yn(digitOK));
  t.println("Special Character: " + yn(specialOK));

  t.print("\nPassword Strength: ");
  if (score <= 2) t.print("Weak");
  else if (score === 3) t.print("Medium");
  else if (score === 4) t.print("Strong");
  else t.print("Very Strong");
  t.println();
}

/* ---------------- UNDERWATER ADVENTURE GAME ---------------- */
async function adventureGame(t) {
  class Room {
    constructor(n = "", d = "") { this.name = n; this.description = d; this.north = this.south = this.east = this.west = null; }
    printInfo() {
      const line = "======================================================";
      t.println(); t.println(line); t.println("                " + this.name); t.println(line); t.println();
      t.println("  Description:"); t.println("  " + this.description);
    }
    printExits() {
      t.println();
      t.println("~~~~~~~~~~~~~~ Where you can swim ~~~~~~~~~~~~~~~~~~~");
      if (this.north) t.println("   ^  North");
      if (this.south) t.println("   v  South");
      if (this.east) t.println("   >  East");
      if (this.west) t.println("   <  West");
      t.println("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
      t.println();
    }
  }

  function parseCommand(input) {
    const sp = input.indexOf(" ");
    return sp === -1 ? { verb: input, arg: "" } : { verb: input.slice(0, sp), arg: input.slice(sp + 1) };
  }

  const coralReef = new Room("Coral Reef", "You are surrounded by colorful coral and tropical fish. The water is warm and clear.");
  const whiteSands = new Room("White Sands", "Soft white sand covers the ocean floor. Shells sparkle around you. The water is soft blue and calm.");
  const sharkTerritory = new Room("Shark Territory", "The water is murky and dark. You can see the silhouette of a large shark in the distance. You feel a chill run down your spine.");
  const pearlPalace = new Room("Pearl Palace", "You see a magnificent palace made of shimmering pearls. The walls glisten and the floors are smooth. You feel like royalty in this underwater kingdom.");
  const jellyfishGarden = new Room("Jellyfish Garden", "You are surrounded by glowing jellyfish of all shapes and sizes. They light up the water around you, creating a magical atmosphere. You feel like you're in a dream.");
  const shipWreck = new Room("Shipwreck", "You see the remains of a sunken ship. The wood is old and covered in algae. You can see treasure chests and old artifacts scattered around. You wonder what secrets this ship holds but the entrance is blocked by debris.");

  coralReef.east = whiteSands; whiteSands.west = coralReef;
  whiteSands.east = sharkTerritory; sharkTerritory.west = whiteSands;
  jellyfishGarden.east = pearlPalace; pearlPalace.west = jellyfishGarden;
  pearlPalace.east = shipWreck; shipWreck.west = pearlPalace;
  coralReef.south = jellyfishGarden; jellyfishGarden.north = coralReef;
  whiteSands.south = pearlPalace; pearlPalace.north = whiteSands;
  sharkTerritory.south = shipWreck; shipWreck.north = sharkTerritory;

  let currentRoom = coralReef;

  function move(direction) {
    if (["north", "south", "east", "west"].includes(direction)) {
      if (currentRoom[direction]) { currentRoom = currentRoom[direction]; return true; }
      t.println("You can't go that way!");
      return false;
    }
    t.println("Invalid direction. Please enter north, south, east, or west.");
    return false;
  }

  t.println("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
  t.println("        ><(((('>        ><(((('>        ><(((('>        ");
  t.println("   ><(((('>        ><(((('>        ><(((('>        ><(((('>");
  t.println("        ><(((('>        ><(((('>        ><(((('>        ");
  t.println("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
  t.println();
  t.println("           Welcome to the Underwater Adventure Game!");
  t.println("      Grab your mermaid tail and dive into the ocean!");
  t.println("         Explore, discover, and enjoy the journey!");
  t.println();
  t.println("---------------------- Commands ----------------------");
  t.println("  look   - view your current location");
  t.println("  go ___ - move north, south, east, or west");
  t.println("  help   - show commands again");
  t.println("  quit   - exit the game");
  t.println("------------------------------------------------------");
  t.println();
  t.println("              Your adventure begins here...");
  currentRoom.printInfo(); currentRoom.printExits(); t.println();

  while (true) {
    t.print(">");
    const cmd = parseCommand(await t.getline());
    if (cmd.verb === "look") { currentRoom.printInfo(); currentRoom.printExits(); t.println(); }
    else if (cmd.verb === "help") {
      t.println();
      t.println("==================== HELP MENU ====================");
      t.println(" look   - view current room");
      t.println(" go ___ - move north, south, east, or west");
      t.println(" help   - show commands");
      t.println(" quit   - exit the game");
      t.println("===================================================");
      currentRoom.printExits(); t.println();
    }
    else if (cmd.verb === "go") {
      if (move(cmd.arg)) { t.println(); currentRoom.printInfo(); currentRoom.printExits(); t.println(); }
      else if (!["north", "south", "east", "west"].includes(cmd.arg)) t.println("Invalid command.");
    }
    else if (cmd.verb === "quit") { t.println("Thanks for playing! Goodbye!"); break; }
    else t.println("Invalid command.");
  }
}

/* ---------------- LIBRARY MANAGEMENT SYSTEM ---------------- */
async function librarySystem(t) {
  const books = [], members = [];

  async function makebook() {
    const book = {};
    t.print("What is the title of your book? ");
    book.title = await t.getline();
    t.print("Who is the author of your book? ");
    book.author = await t.getline();
    t.print("What is the books ID number? ");
    book.id = await t.cinInt();
    book.checkOut = false;
    return book;
  }
  function addBook(book) {
    if (books.length >= 50) t.println("Sorry the catalog is full!! you cannot add anymore books.");
    else { books.push(book); t.println("Book added to the catalog."); }
  }
  const findBookByID = id => books.findIndex(b => b.id === id);
  const validateMemberID = id => members.some(m => m.memberID === id);

  async function registerNewMember() {
    if (members.length >= 50) { t.println("Memeber catalog is full at this time!!! Sorry"); return; }
    const m = { borrowed: [] };
    t.print("Enter a new member ID:");
    m.memberID = await t.cinInt();
    while (validateMemberID(m.memberID)) {
      t.println("Sorry that member ID already exists. Please enter a new ID: ");
      m.memberID = await t.cinInt();
    }
    t.print("Enter your name: ");
    m.name = await t.cin();
    members.push(m);
    t.println("Account has been created.");
  }
  function viewMemberInfo(m) {
    if (!m) { t.println("No member is logged in!"); return; }
    t.println("-----Member Info-----");
    t.println("Member ID: " + m.memberID);
    t.println("Name: " + m.name);
    if (m.borrowed.length === 0) { t.println("Borrowed books: none \n"); return; }
    t.println("Borrowed books: ");
    m.borrowed.forEach(id => {
      const i = findBookByID(id);
      if (i === -1) t.println("Book ID: " + id + "is not found in the catalog.");
      else {
        const b = books[i];
        t.println("--" + b.title + " by: " + b.author);
        t.println(`--Due: ${b.due.month}/${b.due.day}/${b.due.year}`);
      }
    });
  }
  async function checkoutBook(m) {
    if (!m) { t.println("There is no member logged in."); return; }
    t.print("Enter the book ID to check out: ");
    const id = await t.cinInt();
    const i = findBookByID(id);
    if (i === -1) { t.println("That book ID does not exist. "); return; }
    if (books[i].checkOut) { t.println("That book is already checked out."); return; }
    books[i].checkOut = true;
    books[i].due = {};
    t.println("-----Now enter the books due date(number format)----- ");
    t.print("Day: "); books[i].due.day = await t.cinInt();
    t.print("Month: "); books[i].due.month = await t.cinInt();
    t.print("Year: "); books[i].due.year = await t.cinInt();
    if (m.borrowed.length >= 10) { t.println("You already have the max number of borrowed books (10)."); return; }
    m.borrowed.push(id);
    t.println("You are all set! Book has been checked out!");
  }
  async function checkInBook(m) {
    if (!m) { t.println("No member is logged in."); return; }
    t.print("Enter the Book ID you want to check in: ");
    const id = await t.cinInt();
    const i = findBookByID(id);
    if (i === -1) { t.println("That book ID does not exist."); return; }
    if (!books[i].checkOut) { t.println("That book is not currently checked out."); return; }
    const found = m.borrowed.indexOf(id);
    if (found === -1) { t.println("You cannot check in this book because you did not borrow it."); return; }
    m.borrowed.splice(found, 1);
    books[i].checkOut = false;
    t.println("Book checked in successfully!");
  }

  for (let i = 0; i < 3; i++) {
    t.println("Book #" + (i + 1));
    addBook(await makebook());
    t.println();
  }
  t.println("------------------------------");
  t.println("1. Create new account");
  t.println("2. Login");
  t.println("Choice: ");
  t.println("------------------------------");
  const startChoice = await t.cinInt();
  if (startChoice === 1) await registerNewMember();
  if (members.length === 0) { t.println("No members exist yet... Create an account first."); await registerNewMember(); }

  t.print("Enter your Member ID: ");
  let id = await t.cinInt();
  while (!validateMemberID(id)) { t.print("That Member ID does not exist. Try again: "); id = await t.cinInt(); }
  const current = members.find(m => m.memberID === id);
  viewMemberInfo(current);

  let choice;
  do {
    t.print("------------------------------");
    t.println("\n1. Check out a book");
    t.println("2. Check in a book");
    t.println("3. View borrowed books");
    t.println("4. End Session / Log out");
    t.println("Choice: ");
    t.println("------------------------------");
    choice = await t.cinInt();
    if (choice === 1) await checkoutBook(current);
    else if (choice === 2) await checkInBook(current);
    else if (choice === 3) viewMemberInfo(current);
  } while (choice !== 4);
}

/* ---------------- OPEN A GAME ---------------- */
const GAMES = {
  "Adventure-Game": { file: "main.cpp", run: adventureGame, tip: "Type commands like look, go east, or help." },
  "Library-Management-System": { file: "part2.cpp", run: librarySystem, tip: "Add 3 books, make an account, then check books in and out." },
  "Password-Strength-Checker": { file: "pass-strength-checker.cpp", run: passwordChecker, tip: "Type any password to see how strong it is." },
  "Pig-Game": { file: "game-pig.cpp", run: pigGame, tip: "Type r to roll or h to hold. First to 100 wins." }
};
let activeTerm = null;

function openGame(repo) {
  const g = GAMES[repo];
  openModal(`
    <div class="term">
      <div class="term-bar">
        <span class="term-dots"><i></i><i></i><i></i></span>
        <span class="term-title">elcret / ${repo} / ${g.file}</span>
        <button class="term-btn" data-restart>Restart</button>
      </div>
      <p class="term-tip">${g.tip} <a href="https://github.com/elcret/${repo}" target="_blank" rel="noopener">View the C++ code</a></p>
      <div class="term-out"></div>
      <form class="term-in"><span>&gt;</span><input autocomplete="off" spellcheck="false" aria-label="Type here"><button type="submit">Enter</button></form>
    </div>`, "termbox");

  const start = async () => {
    if (activeTerm) activeTerm.stop();
    const box = $(".term");
    $(".term-out", box).innerHTML = "";
    const form = $(".term-in", box);
    const fresh = form.cloneNode(true); form.replaceWith(fresh);   // drop old listeners
    const t = new Terminal($(".term-out", box), fresh);
    activeTerm = t;
    try {
      await g.run(t);
      if (t.alive) { t.println(); t.println("[Program finished. Click Restart to run it again.]"); }
    } catch (err) { /* stopped */ }
  };
  $("[data-restart]").onclick = start;
  start();
}

document.addEventListener("click", e => {
  const p = e.target.closest("[data-play-game]");
  if (p) { e.preventDefault(); openGame(p.dataset.playGame); }
  if (e.target.closest("[data-close]") && activeTerm) { activeTerm.stop(); activeTerm = null; }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && activeTerm) { activeTerm.stop(); activeTerm = null; } });
