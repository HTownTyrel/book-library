// Curated "you might also like" suggestions, grouped by genre id.
//
// Each suggestion carries a `titles` array: the series' books in reading
// order. When you add a suggestion to your library from the Discover
// section, those titles become real book entries automatically, so you
// don't have to type them all in by hand. `books` is just the count shown
// on the badge - it's kept in sync with `titles.length` where titles are
// known.
//
// A suggestion may omit `titles` when a reliable per-book list doesn't
// exist (e.g. a serialized web novel published as chapters rather than
// numbered volumes). Those still add fine - they just start empty, ready
// for you to fill in yourself, exactly like the old behavior.
export const DISCOVER = {
  litRPG: [
    { series: "Cradle", author: "Will Wight", books: 12, desc: "Punishing progression fantasy where a discarded weakling claws his way through a brutal cultivation hierarchy - if Dinniman's wit were replaced with relentless escalation.",
      titles: ["Unsouled", "Soulsmith", "Blackflame", "Skysworn", "Ghostwater", "Underlord", "Uncrowned", "Wintersteel", "Bloodline", "Reaper", "Dreadgod", "Waybound"] },
    { series: "He Who Fights With Monsters", author: "Jason Cheyne", books: 12, desc: "Office worker drops into a fantasy world and has to navigate stat sheets, office politics, and apocalyptic threats - shares DCC's irreverent tone without the body horror.",
      titles: ["He Who Fights with Monsters", "He Who Fights with Monsters 2", "He Who Fights with Monsters 3", "He Who Fights with Monsters 4", "He Who Fights with Monsters 5", "He Who Fights with Monsters 6", "He Who Fights with Monsters 7", "He Who Fights with Monsters 8", "He Who Fights with Monsters 9", "He Who Fights with Monsters 10", "He Who Fights with Monsters 11", "He Who Fights with Monsters 12"] },
    { series: "The Land", author: "Aleron Kong", books: 8, desc: "The grandfather of LitRPG: a gamer trapped in-world builds a civilization from scratch. Slow-burn world building with deep systems.",
      titles: ["The Land: Founding", "The Land: Forging", "The Land: Alliances", "The Land: Catacombs", "The Land: Swarm", "The Land: Raiders", "The Land: Predators", "The Land: Monsters"] },
    { series: "Defiance of the Fall", author: "TheFirstDefier", books: 11, desc: "A man given a second chance during a universe-wide 'game' integration becomes a force of nature through sheer stubbornness. Dense, action-heavy, no filler.",
      titles: ["Defiance of the Fall", "Defiance of the Fall 2", "Defiance of the Fall 3", "Defiance of the Fall 4", "Defiance of the Fall 5", "Defiance of the Fall 6", "Defiance of the Fall 7", "Defiance of the Fall 8", "Defiance of the Fall 9", "Defiance of the Fall 10", "Defiance of the Fall 11"] },
    { series: "Dungeon Diver: Stealing a Monster's Power", author: "Jake Rudlolph", books: 8, desc: "A solo player exploits a broken mechanic to become the most dangerous dungeon diver alive - mechanically clever and surprisingly dark." },
  ],
  milThrill: [
    { series: "Mitch Rapp", author: "Vince Flynn", books: 22, desc: "The gold standard - a CIA counterterrorism operative who operates in the space between law and necessity. Required reading for anyone in this lane.",
      titles: ["American Assassin", "Kill Shot", "Transfer of Power", "The Third Option", "Separation of Power", "Executive Power", "Memorial Day", "Consent to Kill", "Act of Treason", "Protect and Defend", "Extreme Measures", "Pursuit of Honor", "The Last Man", "The Survivor", "Order to Kill", "Enemy of the State", "Red War", "Lethal Agent", "Total Power", "Enemy at the Gates", "Oath of Loyalty", "Code Red"] },
    { series: "Orphan X - Evan Smoak", author: "Gregg Hurwitz", books: 9, desc: "A man raised off-grid as a government assassin now helps desperate people find justice. Slicker than Jack Carr but hits just as hard.",
      titles: ["Orphan X", "The Nowhere Man", "Hellbent", "Out of the Dark", "Into the Fire", "Prodigal Son", "Dark Horse", "The Last Orphan", "Lone Wolf"] },
    { series: "Bob Lee Swagger", author: "Stephen Hunter", books: 12, desc: "A Vietnam sniper legend dragged back into violence across decades of American history. Tactically precise, morally honest, and written by someone who clearly knows firearms.",
      titles: ["Point of Impact", "Black Light", "Time to Hunt", "The 47th Samurai", "Night of Thunder", "I, Sniper", "Dead Zero", "The Third Bullet", "Sniper's Honor", "G-Man", "Game of Snipers", "Targeted"] },
    { series: "John Wells", author: "Alex Berenson", books: 12, desc: "A CIA officer who converted to Islam while undercover spends the next decade navigating the collision of loyalty, faith, and operational necessity.",
      titles: ["The Faithful Spy", "The Ghost War", "The Silent Man", "The Midnight House", "The Secret Soldier", "The Shadow Patrol", "The Night Ranger", "The Counterfeit Agent", "Twelve Days", "The Wolves", "The Prisoner", "The Deceivers"] },
    { series: "Nick Heller", author: "Joseph Finder", books: 4, desc: "Private intelligence operative working corporate and government cases with some of the best procedural detail in the genre.",
      titles: ["Vanished", "Buried Secrets", "Guilty Minds", "House on Fire"] },
  ],
  polThrill: [
    { series: "Gabriel Allon", author: "Daniel Silva", books: 25, desc: "Israeli intelligence and master art restorer. Plays a long, elegant game across Europe - more literary than Rosenberg but equally grounded in real geopolitics.",
      titles: ["The Kill Artist", "The English Assassin", "The Confessor", "A Death in Vienna", "Prince of Fire", "The Messenger", "The Secret Servant", "Moscow Rules", "The Defector", "The Rembrandt Affair", "Portrait of a Spy", "The Fallen Angel", "The English Girl", "The Heist", "The English Spy", "The Black Widow", "House of Spies", "The Other Woman", "The New Girl", "The Order", "The Cellist", "Portrait of an Unknown Woman", "The Collector", "A Death in Cornwall", "An Inside Job"] },
    { series: "Camel Club", author: "David Baldacci", books: 5, desc: "A group of government outsiders in D.C. stumbles onto conspiracies reaching the presidency. Rosenberg readers will feel right at home.",
      titles: ["The Camel Club", "The Collectors", "Stone Cold", "Divine Justice", "Hell's Corner"] },
    { series: "A.J. Colt / Amos Decker", author: "David Baldacci", books: 7, desc: "A detective with perfect memory investigates crimes that keep leading back to hidden levers of American power. Tighter pacing than you'd expect from Baldacci.",
      titles: ["Memory Man", "The Last Mile", "The Fix", "The Fallen", "Redemption", "Walk the Wire", "Long Shadows"] },
    { series: "The Covert Paris Series", author: "Cara Black", books: 21, desc: "An American PI in Paris unravels conspiracies woven through French intelligence and global politics - more atmosphere and less gunfire than Rosenberg, but sharper on the tradecraft.",
      titles: ["Murder in the Marais", "Murder in Belleville", "Murder in the Sentier", "Murder in the Bastille", "Murder in Clichy", "Murder in Montmartre", "Murder on the Île Saint-Louis", "Murder in the Rue de Paradis", "Murder in the Latin Quarter", "Murder in the Palais Royal", "Murder in Passy", "Murder at the Lanterne Rouge", "Murder Below Montparnasse", "Murder in Pigalle", "Murder on the Champ de Mars", "Murder on the Quai", "Murder in Saint-Germain", "Murder on the Left Bank", "Murder in Bel-Air", "Murder at the Porte de Versailles", "Murder at la Villette"] },
    { series: "Eve Duncan / Joe Quinn", author: "Iris Johansen", books: 26, desc: "A forensic sculptor and retired detective working cases that escalate into international conspiracies. Long-running, character-driven, and grounded in faith - familiar territory.",
      titles: ["The Face of Deception", "The Killing Game", "The Search", "Body of Lies", "Blind Alley", "Countdown", "Stalemate", "Quicksand", "Blood Game", "Eight Days to Live", "Chasing the Night", "Eve", "Quinn", "Bonnie", "Sleep No More", "Taking Eve", "Hunting Eve", "Silencing Eve", "Shadow Play", "Hide Away", "Night and Day", "Mind Game", "Shattered Mirror", "Dark Tribute", "Smokescreen", "The Persuasion"] },
  ],
};
