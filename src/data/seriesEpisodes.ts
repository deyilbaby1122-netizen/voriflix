export interface EpisodeInfo {
  season: number;
  episode: number;
  title: string;
  runtime: string;
  synopsis: string;
}

export interface SeasonDetails {
  season: number;
  year: string;
  overview: string;
  episodes: EpisodeInfo[];
}

const FLASH_SEASONS: SeasonDetails[] = [
  {
    season: 1,
    year: '2014',
    overview:
      'Struck by lightning during a particle accelerator explosion, forensic scientist Barry Allen awakens with superhuman speed and defends Central City from metahuman threats.',
    episodes: [
      { season: 1, episode: 1, title: 'Pilot', runtime: '44m', synopsis: 'After a particle accelerator explosion puts him in a nine-month coma, Barry Allen awakens with superhuman speed and confronts a weather-manipulating metahuman.' },
      { season: 1, episode: 2, title: 'Fastest Man Alive', runtime: '43m', synopsis: 'Barry accompanies Iris to a university gathering where a criminal who can clone himself strikes, pushing Barry past his physical limits.' },
      { season: 1, episode: 3, title: "Things You Can't Outrun", runtime: '42m', synopsis: 'Team Flash investigates a metahuman capable of transforming into toxic gas while Caitlin revisits painful memories of her late fiance.' },
      { season: 1, episode: 4, title: 'Going Rogue', runtime: '43m', synopsis: 'Thief Leonard Snart acquires a stolen cryo-gun and uses innocent civilians as leverage to draw The Flash into a deadly trap.' },
      { season: 1, episode: 5, title: 'Plastique', runtime: '42m', synopsis: 'Barry tries to help a former Army bomb technician whose touch turns any object into an unstable explosive.' },
      { season: 1, episode: 6, title: 'The Flash Is Born', runtime: '42m', synopsis: 'An old childhood bully returns to Central City with the ability to turn his skin into solid steel, forcing Barry to invent a supersonic punch.' },
      { season: 1, episode: 7, title: 'Power Outage', runtime: '42m', synopsis: 'A metahuman who feeds on electricity drains Barry’s speed just as a criminal breaks into S.T.A.R. Labs.' },
      { season: 1, episode: 8, title: 'Flash vs. Arrow', runtime: '43m', synopsis: 'Oliver Queen arrives in Central City, and the two heroes clash when a rage-inducing metahuman turns Barry against his allies.' },
      { season: 1, episode: 9, title: 'The Man in the Yellow Suit', runtime: '42m', synopsis: 'Barry comes face-to-face with the Reverse-Flash, the speedster responsible for killing his mother years ago.' },
      { season: 1, episode: 10, title: 'Revenge of the Rogues', runtime: '42m', synopsis: 'Captain Cold teams up with pyromaniac Mick Rory to force Central City’s scarlet speedster into a public showdown.' },
      { season: 1, episode: 11, title: 'The Sound and the Fury', runtime: '42m', synopsis: 'Harrison Wells’ former protege Hartley Rathaway returns seeking vengeance with sonic gauntlets designed to dismantle S.T.A.R. Labs.' },
      { season: 1, episode: 12, title: 'Crazy for You', runtime: '42m', synopsis: 'Caitlin urges Barry to move on from Iris just as a teleporting metahuman helps her criminal boyfriend escape Iron Heights.' },
      { season: 1, episode: 13, title: 'The Nuclear Man', runtime: '42m', synopsis: 'Barry and Caitlin race to separate Ronnie Raymond and Professor Martin Stein before their fused Firestorm matrix goes nuclear.' },
      { season: 1, episode: 14, title: 'Fallout', runtime: '42m', synopsis: 'General Wade Eiling captures Martin Stein to weaponize Firestorm, forcing Barry and Ronnie into a high-speed rescue.' },
      { season: 1, episode: 15, title: 'Out of Time', runtime: '42m', synopsis: 'Mark Mardon returns seeking revenge for his brother’s death, unleashing a massive tidal wave that drives Barry to shatter the time barrier.' },
      { season: 1, episode: 16, title: 'Rogue Time', runtime: '42m', synopsis: 'Having accidentally traveled back one day, Barry attempts to stop Weather Wizard early while Captain Cold kidnaps Cisco.' },
      { season: 1, episode: 17, title: 'Tricksters', runtime: '42m', synopsis: 'A copycat bomber inspires the original Trickster to unleash chaos across Central City while Barry uncovers a shocking secret about Wells.' },
      { season: 1, episode: 18, title: 'All Star Team Up', runtime: '42m', synopsis: 'Ray Palmer and Felicity Smoak visit Central City as robotic bees target former Mercury Labs scientists.' },
      { season: 1, episode: 19, title: 'Who Is Harrison Wells?', runtime: '42m', synopsis: 'Joe and Cisco travel to Starling City for answers about Dr. Wells’ past while Barry hunts a shape-shifting metahuman.' },
      { season: 1, episode: 20, title: 'The Trap', runtime: '43m', synopsis: 'Team Flash lays an elaborate trap inside S.T.A.R. Labs to force a confession from Harrison Wells.' },
      { season: 1, episode: 21, title: 'Grodd Lives', runtime: '42m', synopsis: 'Reverse-Flash unleashes Gorilla Grodd, a hyper-intelligent telepathic ape lurking beneath Central City’s sewers.' },
      { season: 1, episode: 22, title: 'Rogue Air', runtime: '42m', synopsis: 'When the particle accelerator nears reactivation, Barry makes a risky truce with Captain Cold to relocate imprisoned metahumans.' },
      { season: 1, episode: 23, title: 'Fast Enough', runtime: '45m', synopsis: 'Barry faces an impossible choice: open a wormhole to save his mother in the past or stop Eobard Thawne from destroying Central City.' },
    ],
  },
  {
    season: 2,
    year: '2015',
    overview:
      'In the wake of the singularity above Central City, Barry encounters parallel worlds, new allies, and the terrifying Earth-2 speedster known as Zoom.',
    episodes: [
      { season: 2, episode: 1, title: 'The Man Who Saved Central City', runtime: '43m', synopsis: 'Months after the singularity crisis, Barry isolates himself to protect his friends until Atom-Smasher attacks a city celebration.' },
      { season: 2, episode: 2, title: 'Flash of Two Worlds', runtime: '42m', synopsis: 'Jay Garrick arrives from Earth-2 warning Team Flash about Zoom, a relentless speedster sending metahumans through dimensional breaches.' },
      { season: 2, episode: 3, title: 'Family of Rogues', runtime: '42m', synopsis: 'Barry reluctantly teams up with Lisa Snart when her father forces Captain Cold into a high-stakes heist.' },
      { season: 2, episode: 4, title: 'The Fury of Firestorm', runtime: '42m', synopsis: 'Barry and Caitlin search for a compatible new Firestorm partner to stabilize Professor Stein’s deteriorating matrix.' },
      { season: 2, episode: 5, title: 'The Darkness and the Light', runtime: '42m', synopsis: 'Earth-2’s Dr. Light crosses through a breach, while an unexpected visitor from another Earth shakes Team Flash.' },
      { season: 2, episode: 6, title: 'Enter Zoom', runtime: '42m', synopsis: 'Barry devises a risky ambush using Dr. Light’s costume to lure Zoom into a direct confrontation.' },
      { season: 2, episode: 7, title: 'Gorilla Warfare', runtime: '42m', synopsis: 'Shaken by his battle with Zoom, Barry must recover his confidence when Gorilla Grodd abducts Caitlin.' },
      { season: 2, episode: 8, title: 'Legends of Today', runtime: '42m', synopsis: 'Barry and Oliver join forces to protect Kendra Saunders from the immortal villain Vandal Savage.' },
      { season: 2, episode: 9, title: 'Running to Stand Still', runtime: '42m', synopsis: 'Weather Wizard breaks Captain Cold and the Trickster out of Iron Heights to ruin Christmas for The Flash.' },
      { season: 2, episode: 10, title: 'Potential Energy', runtime: '42m', synopsis: 'Barry battles a metahuman capable of stealing kinetic energy while Harry faces Zoom’s threat against his daughter.' },
      { season: 2, episode: 11, title: 'The Reverse-Flash Returns', runtime: '42m', synopsis: 'A younger Eobard Thawne appears in the present timeline, putting Cisco’s life in danger through temporal resonance.' },
      { season: 2, episode: 12, title: 'Fast Lane', runtime: '42m', synopsis: 'Wally West gets drawn into illegal street racing just as a tar-powered metahuman targets the drivers.' },
      { season: 2, episode: 13, title: 'Welcome to Earth-2', runtime: '43m', synopsis: 'Barry, Cisco, and Harry cross into Earth-2 to rescue Jesse, encountering doppelgangers of their closest friends and enemies.' },
      { season: 2, episode: 14, title: 'Escape from Earth-2', runtime: '42m', synopsis: 'Trapped inside Zoom’s lair on Earth-2, Barry relies on unexpected allies to escape before the final breach closes.' },
      { season: 2, episode: 15, title: 'King Shark', runtime: '42m', synopsis: 'A monstrous half-man, half-shark escapes A.R.G.U.S. custody and hunts Barry across Central City.' },
      { season: 2, episode: 16, title: 'Trajectory', runtime: '42m', synopsis: 'A new female speedster powered by Velocity-9 frames The Flash during a string of brazen robberies.' },
      { season: 2, episode: 17, title: 'Flash Back', runtime: '42m', synopsis: 'Desperate to run faster than Zoom, Barry travels back in time to extract speed-equation secrets from Eobard Thawne.' },
      { season: 2, episode: 18, title: 'Versus Zoom', runtime: '42m', synopsis: 'Equipped with the tachyon device, Barry reopens a breach to Earth-2 for a decisive showdown with Hunter Zolomon.' },
      { season: 2, episode: 19, title: 'Back to Normal', runtime: '42m', synopsis: 'After losing his speed to Zoom, Barry fights a super-strong metahuman without powers while Harry hunts down Jesse.' },
      { season: 2, episode: 20, title: 'Rupture', runtime: '42m', synopsis: 'Zoom brings Cisco’s Earth-2 brother’s doppelganger to Earth-1 as Harry proposes recreating the particle accelerator explosion.' },
      { season: 2, episode: 21, title: 'The Runaway Dinosaur', runtime: '42m', synopsis: 'Trapped inside the Speed Force, Barry must come to terms with his mother’s death to reclaim his powers.' },
      { season: 2, episode: 22, title: 'Invincible', runtime: '42m', synopsis: 'Zoom unleashes an army of Earth-2 metahumans led by Black Siren to conquer Central City.' },
      { season: 2, episode: 23, title: 'The Race of His Life', runtime: '44m', synopsis: 'Reeling from tragedy, Barry enters a winner-take-all race against Zoom to save the entire multiverse.' },
    ],
  },
  {
    season: 3,
    year: '2016',
    overview:
      'Altering the past creates the fractured Flashpoint timeline, unleashing Alchemy and the self-proclaimed god of speed, Savitar.',
    episodes: [
      { season: 3, episode: 1, title: 'Flashpoint', runtime: '42m', synopsis: 'Living in an idyllic alternate timeline where his parents survived, Barry starts losing his memories and seeks Eobard Thawne’s help.' },
      { season: 3, episode: 2, title: 'Paradox', runtime: '42m', synopsis: 'Returning to the present reveals painful changes across Team Flash, prompting Barry to confront the consequences of time travel.' },
      { season: 3, episode: 3, title: 'Magenta', runtime: '42m', synopsis: 'Doctor Alchemy restores powers to a troubled teen who can control metal, while Jesse Quick tests her newfound speed.' },
      { season: 3, episode: 4, title: 'The New Rogues', runtime: '42m', synopsis: 'Mirror Master and Top emerge as dangerous new threats while Barry mentors Jesse on the responsibilities of a hero.' },
      { season: 3, episode: 5, title: 'Monster', runtime: '42m', synopsis: 'Caitlin visits her estranged mother to understand her emerging cryokinetic powers while a holographic monster terrorizes downtown.' },
      { season: 3, episode: 6, title: 'Shade', runtime: '42m', synopsis: 'Wally experiences Flashpoint visions as Doctor Alchemy offers him the speed he has always wanted.' },
      { season: 3, episode: 7, title: 'Killer Frost', runtime: '42m', synopsis: 'Caitlin’s Killer Frost persona takes over in a desperate bid to track down Alchemy and strip away her powers.' },
      { season: 3, episode: 8, title: 'Invasion!', runtime: '42m', synopsis: 'When hostile Dominators invade Earth, Barry unites with Green Arrow, Supergirl, and the Legends of Tomorrow.' },
      { season: 3, episode: 9, title: 'The Present', runtime: '42m', synopsis: 'Barry seeks Jay Garrick’s counsel after accidentally glimpsing a devastating vision of Savitar five months in the future.' },
      { season: 3, episode: 10, title: 'Borrowing Problems from the Future', runtime: '42m', synopsis: 'Determined to change Iris’s fate, Barry and Wally begin rewriting headlines from the future.' },
      { season: 3, episode: 11, title: 'Dead or Alive', runtime: '42m', synopsis: 'Bounty hunter Gypsy arrives from Earth-19 to execute H.R. Wells for dimensional travel, forcing Cisco into trial by combat.' },
      { season: 3, episode: 12, title: 'Untouchable', runtime: '42m', synopsis: 'Barry trains Wally to phase through solid matter as a metahuman with a lethal decaying touch stalks former Flashpoint cops.' },
      { season: 3, episode: 13, title: 'Attack on Gorilla City', runtime: '42m', synopsis: 'Barry, Cisco, and Caitlin travel to Earth-2 to rescue Harry from Gorilla City, walking straight into Grodd’s trap.' },
      { season: 3, episode: 14, title: 'Attack on Central City', runtime: '42m', synopsis: 'Gorilla Grodd brings an army of telepathic apes to Earth-1 to destroy Central City.' },
      { season: 3, episode: 15, title: 'The Wrath of Savitar', runtime: '42m', synopsis: 'Tormented by visions of Savitar, Wally makes a fateful move that frees the armored speedster from his prison.' },
      { season: 3, episode: 16, title: 'Into the Speed Force', runtime: '42m', synopsis: 'Barry enters the Speed Force alone to rescue Wally and confront manifestations of fallen allies.' },
      { season: 3, episode: 17, title: 'Duet', runtime: '42m', synopsis: 'The Music Meister traps Barry and Kara Danvers inside a shared musical dream world where the only escape is following the script.' },
      { season: 3, episode: 18, title: 'Abra Kadabra', runtime: '42m', synopsis: 'A criminal from the 64th century offers to reveal Savitar’s true identity in exchange for his freedom.' },
      { season: 3, episode: 19, title: 'The Once and Future Flash', runtime: '42m', synopsis: 'Barry runs eight years into the future to uncover how his older self defeated Savitar, finding a broken Team Flash.' },
      { season: 3, episode: 20, title: 'I Know Who You Are', runtime: '42m', synopsis: 'Barry races to protect scientist Tracy Brand while Killer Frost protects Savitar—until Barry finally uncovers Savitar’s true face.' },
      { season: 3, episode: 21, title: 'Cause and Effect', runtime: '42m', synopsis: 'Cisco attempts a radical procedure to block Barry’s memories so Savitar cannot anticipate their next move.' },
      { season: 3, episode: 22, title: 'Infantino Street', runtime: '42m', synopsis: 'With less than 24 hours left, Barry teams up with Captain Cold to steal alien tech from A.R.G.U.S. and power the Speed Force Bazooka.' },
      { season: 3, episode: 23, title: 'Finish Line', runtime: '44m', synopsis: 'In the season finale, Barry confronts Savitar’s final plan for absolute temporal immortality and makes an agonizing sacrifice.' },
    ],
  },
  {
    season: 4,
    year: '2017',
    overview:
      'After Barry returns from the Speed Force, Team Flash faces Clifford DeVoe—The Thinker—a hyper-intelligent adversary playing a deadly game of chess.',
    episodes: [
      { season: 4, episode: 1, title: 'The Flash Reborn', runtime: '42m', synopsis: 'With Central City under attack by a samurai robot demanding The Flash, Team Flash risks everything to pull Barry out of the Speed Force.' },
      { season: 4, episode: 2, title: 'Mixed Signals', runtime: '42m', synopsis: 'Barry and Iris attend couples therapy while a hacker metahuman hijacks smart technology across the city.' },
      { season: 4, episode: 3, title: 'Luck Be a Lady', runtime: '42m', synopsis: 'Becky Sharpe’s contagious good luck brings chaos to Central City as Team Flash traces the bus metahumans.' },
      { season: 4, episode: 4, title: 'Elongated Journey Into Night', runtime: '42m', synopsis: 'Barry investigates corrupt private investigator Ralph Dibny, who discovers he was transformed into an elastic metahuman.' },
      { season: 4, episode: 5, title: 'Girls Night Out', runtime: '42m', synopsis: 'Iris and Caitlin’s bachelorette night spirals into a standoff with crime boss Amunet Black while Barry’s stag party lands in jail.' },
      { season: 4, episode: 6, title: 'When Harry Met Harry…', runtime: '42m', synopsis: 'Harry forms a Council of Wells across the multiverse to deduce the Thinker’s identity as Ralph suits up for the first time.' },
      { season: 4, episode: 7, title: 'Therefore I Am', runtime: '42m', synopsis: 'Barry becomes convinced mild-mannered professor Clifford DeVoe is the mastermind behind the bus metas.' },
      { season: 4, episode: 8, title: 'Crisis on Earth-X, Part 3', runtime: '42m', synopsis: 'Dark Arrow and Overgirl trap Earth’s heroes on Nazi-ruled Earth-X during Barry and Iris’s wedding weekend.' },
      { season: 4, episode: 9, title: "Don't Run", runtime: '42m', synopsis: 'Amunet kidnaps Caitlin while DeVoe springs a ruthless trap that frames Barry for murder.' },
      { season: 4, episode: 10, title: 'The Trial of The Flash', runtime: '42m', synopsis: 'Barry stands trial for Clifford DeVoe’s murder, refusing to reveal his secret identity even as Iron Heights looms.' },
      { season: 4, episode: 11, title: 'The Elongated Knight Rises', runtime: '42m', synopsis: 'Locked in Iron Heights, Barry inspires Ralph Dibny to step up as Central City’s protector against Trickster’s family.' },
      { season: 4, episode: 12, title: 'Honey, I Shrunk Team Flash', runtime: '42m', synopsis: 'A bus metahuman shrinks Cisco and Ralph to miniature size while Barry fights to clear an innocent inmate.' },
      { season: 4, episode: 13, title: 'True Colors', runtime: '42m', synopsis: 'When Warden Wolfe plans to auction Barry to Amunet Black, Barry leads a desperate breakout alongside other metas.' },
      { season: 4, episode: 14, title: 'Subject 9', runtime: '42m', synopsis: 'Barry tracks down country musician Izzy Bowin before DeVoe can harvest her sonic-fiddle powers.' },
      { season: 4, episode: 15, title: 'Enter Flashtime', runtime: '42m', synopsis: 'When a nuclear bomb detonates downtown, Barry races inside Flashtime for hours in a single second to find a way to stop it.' },
      { season: 4, episode: 16, title: 'Run, Iris, Run', runtime: '42m', synopsis: 'A DNA-swapping metahuman transfers Barry’s super-speed into Iris, putting her on the front lines as Central City’s Flash.' },
      { season: 4, episode: 17, title: 'Null and Addict', runtime: '42m', synopsis: 'Barry and Ralph clash over discipline while chasing a gravity-manipulating thief named Null.' },
      { season: 4, episode: 18, title: 'Lose Yourself', runtime: '42m', synopsis: 'Team Flash breaches DeVoe’s pocket dimension lair only to walk into an ambush that tests Ralph’s courage.' },
      { season: 4, episode: 19, title: 'Fury Rogue', runtime: '42m', synopsis: 'Barry recruits Citizen Cold from Earth-X to safely transport dangerous Fallout across Central City.' },
      { season: 4, episode: 20, title: 'Therefore She Is', runtime: '42m', synopsis: 'DeVoe’s Enlightenment plan nears completion as Gypsy returns and Marlize questions her husband’s endgame.' },
      { season: 4, episode: 21, title: 'Harry and the Harrisons', runtime: '42m', synopsis: 'As Harry’s intellect fades, Team Flash reluctantly partners with Amunet Black to derail DeVoe’s satellites.' },
      { season: 4, episode: 22, title: 'Think Fast', runtime: '42m', synopsis: 'DeVoe infiltrates A.R.G.U.S. to hijack nuclear energy for the Enlightenment satellites.' },
      { season: 4, episode: 23, title: 'We Are the Flash', runtime: '43m', synopsis: 'With Cecile’s help, Barry enters Clifford DeVoe’s consciousness in a final battle to save humanity’s minds.' },
    ],
  },
  {
    season: 5,
    year: '2018',
    overview:
      'Barry and Iris meet their speedster daughter Nora from the future, whose arrival alters the timeline and unleashes the meta-hunting Cicada.',
    episodes: [
      { season: 5, episode: 1, title: 'Nora', runtime: '42m', synopsis: 'XS—Barry and Iris’s daughter from the future—reveals she’s stranded in the past just as meta-human killer Cicada emerges.' },
      { season: 5, episode: 2, title: 'Blocked', runtime: '42m', synopsis: 'Barry struggles to train Nora while Cicada begins hunting metahumans using an energy-dampening dagger.' },
      { season: 5, episode: 3, title: 'The Death of Vibe', runtime: '42m', synopsis: 'Sherloque Wells joins Team Flash to crack Cicada’s identity as Cisco becomes Cicada’s next target.' },
      { season: 5, episode: 4, title: 'News Flash', runtime: '42m', synopsis: 'A meta-tech blogger puts Central City heroes in danger while Nora harbors resentment toward future Iris.' },
      { season: 5, episode: 5, title: "All Doll'd Up", runtime: '42m', synopsis: 'Nora and Iris bond over a tense rescue when Rag Doll kidnaps Barry.' },
      { season: 5, episode: 6, title: 'The Icicle Cometh', runtime: '42m', synopsis: 'Caitlin, Barry, and Cisco track down her long-lost father at an Arctic outpost hiding a chilling secret.' },
      { season: 5, episode: 7, title: 'O Come, All Ye Thankful', runtime: '42m', synopsis: 'Lightning strikes Central City’s power grid as Weather Witch targets her estranged father and Team Flash learns Orlin Dwyer’s tragic origin.' },
      { season: 5, episode: 8, title: "What's Past Is Prologue", runtime: '42m', synopsis: 'In the 100th episode, Barry and Nora race back through pivotal moments in Flash history to craft a weapon against Cicada.' },
      { season: 5, episode: 9, title: 'Elseworlds, Part 1', runtime: '42m', synopsis: 'Barry and Oliver Queen awaken in each other’s lives and travel to Gotham City to uncover a reality-rewriting conspiracy.' },
      { season: 5, episode: 10, title: 'The Flash & The Furious', runtime: '42m', synopsis: 'Silver Ghost frees Weather Witch with stolen A.R.G.U.S. tech while Barry and Nora remain trapped inside the meta-cure chamber.' },
      { season: 5, episode: 11, title: 'Seeing Red', runtime: '42m', synopsis: 'Cicada paralyzes Nora, pushing Barry to the brink of vengeance as Killer Frost steps in to turn the tide.' },
      { season: 5, episode: 12, title: 'Memorabilia', runtime: '42m', synopsis: 'Barry and Iris enter Nora’s subconscious memories to rescue her from a mental trap set inside Grace Gibbons’ mind.' },
      { season: 5, episode: 13, title: 'Goldfaced', runtime: '42m', synopsis: 'Barry and Ralph go undercover in Central City’s black market to steal tech capable of stopping Cicada.' },
      { season: 5, episode: 14, title: 'Cause and XS', runtime: '42m', synopsis: 'When Cicada kills members of Team Flash, Nora repeatedly rewinds time to save everyone she loves.' },
      { season: 5, episode: 15, title: 'King Shark vs. Gorilla Grodd', runtime: '42m', synopsis: 'Team Flash tests the metahuman cure on King Shark just as Gorilla Grodd launches a telepathic assault on the city.' },
      { season: 5, episode: 16, title: 'Failure to Launch', runtime: '42m', synopsis: 'Barry tries to persuade Orlin Dwyer to take the metahuman cure voluntarily, unaware of a deadlier Cicada arriving from the future.' },
      { season: 5, episode: 17, title: 'Time Bomb', runtime: '42m', synopsis: 'Grace Gibbons emerges as the new Cicada while Sherloque exposes Nora’s secret alliance with Eobard Thawne.' },
      { season: 5, episode: 18, title: 'Godspeed', runtime: '42m', synopsis: 'Team Flash reads Nora’s journal and learns how a speedster named Godspeed forced her into Reverse-Flash’s orbit in 2049.' },
      { season: 5, episode: 19, title: 'Snow Pack', runtime: '42m', synopsis: 'Barry and Iris clash over Nora’s betrayal as Icicle kidnaps Caitlin and her mother to wipe out their human halves.' },
      { season: 5, episode: 20, title: 'Gone Rogue', runtime: '42m', synopsis: 'Tapping into the Negative Speed Force, Nora recruits Weather Witch, Rag Doll, and Queen Bee for a heist.' },
      { season: 5, episode: 21, title: 'The Girl with the Red Lightning', runtime: '42m', synopsis: 'Cicada II prepares to unleash a deadly meta-cure virus across Central City as Ralph pieces together Thawne’s true endgame.' },
      { season: 5, episode: 22, title: 'Legacy', runtime: '43m', synopsis: 'Destroying Cicada’s dagger sets Eobard Thawne free in 2049, forcing Barry, Iris, and Nora into an unforgettable final run.' },
    ],
  },
  {
    season: 6,
    year: '2019',
    overview:
      'Bracing for the looming Crisis on Infinite Earths, Barry confronts Bloodwork’s deadly contagion and Mirror Monarch’s covert infiltration.',
    episodes: [
      { season: 6, episode: 1, title: 'Into the Void', runtime: '42m', synopsis: 'Grieving Nora’s erasure, Barry and Iris investigate black holes opening over Central City as the Monitor delivers a grim prophecy.' },
      { season: 6, episode: 2, title: 'A Flash of the Lightning', runtime: '42m', synopsis: 'Barry travels to Earth-3 to confirm the Monitor’s warning while Cecile defends an accused teen metahuman.' },
      { season: 6, episode: 3, title: 'Dead Man Running', runtime: '42m', synopsis: 'Barry prepares Team Flash for life without him as Ramsey Rosso transforms into the terrifying Bloodwork.' },
      { season: 6, episode: 4, title: 'There Will Be Blood', runtime: '42m', synopsis: 'Barry teams up with Ramsey in hopes of curing him, only to witness Ramsey embrace darkness to cheat death.' },
      { season: 6, episode: 5, title: 'Kiss Kiss Breach Breach', runtime: '42m', synopsis: 'Cisco’s life unravels when he is framed for Gypsy’s murder by an interdimensional assassin.' },
      { season: 6, episode: 6, title: 'License to Elongate', runtime: '42m', synopsis: 'Barry trains Ralph to step into the spotlight as a hero during an undercover mission in Midway City.' },
      { season: 6, episode: 7, title: 'The Last Temptation of Barry Allen, Pt. 1', runtime: '42m', synopsis: 'Infected by Bloodwork’s dark serum, Barry wages a hallucinatory battle inside his own mind for control of his body.' },
      { season: 6, episode: 8, title: 'The Last Temptation of Barry Allen, Pt. 2', runtime: '42m', synopsis: 'Under Bloodwork’s command, Dark Flash threatens to infect all of Central City on the eve of the Crisis.' },
      { season: 6, episode: 9, title: 'Crisis on Infinite Earths: Part Three', runtime: '42m', synopsis: 'The Paragons race to stop the Anti-Monitor’s antimatter wave as Earth-90’s Flash makes the ultimate run.' },
      { season: 6, episode: 10, title: 'Marathon', runtime: '42m', synopsis: 'In the newly merged Earth-Prime, Iris’s investigation into Black Hole pulls her straight into the Mirrorverse.' },
      { season: 6, episode: 11, title: 'Love Is a Battlefield', runtime: '42m', synopsis: 'Barry and a mirror-duplicate Iris navigate an awkward Valentine’s evening interrupted by Amunet Black and Goldface.' },
      { season: 6, episode: 12, title: 'A Girl Named Sue', runtime: '42m', synopsis: 'Ralph tracks missing socialite Sue Dearbon into a deadly heist while Iris searches for an escape inside the Mirrorverse.' },
      { season: 6, episode: 13, title: 'Grodd Friended Me', runtime: '42m', synopsis: 'Barry wakes up trapped inside Gorilla Grodd’s mind, where the two former enemies must cooperate to escape.' },
      { season: 6, episode: 14, title: 'Death of the Speed Force', runtime: '42m', synopsis: 'Wally West returns with a devastating discovery: the Speed Force is dying, leaving Barry’s speed rapidly draining.' },
      { season: 6, episode: 15, title: 'The Exorcism of Nash Wells', runtime: '42m', synopsis: 'Reverse-Flash attempts to seize Nash Wells’ body while Barry tries to build an artificial Speed Force.' },
      { season: 6, episode: 16, title: 'So Long and Goodnight', runtime: '42m', synopsis: 'Black Hole dispatches Rag Doll to assassinate Joe West as Eva McCulloch plots her escape from the Mirrorverse.' },
      { season: 6, episode: 17, title: 'Liberation', runtime: '42m', synopsis: 'Suspecting Iris isn’t herself, Barry faces his own mirror impostor while Eva breaks back into the real world.' },
      { season: 6, episode: 18, title: 'Pay the Piper', runtime: '42m', synopsis: 'When Godspeed returns to drain Barry’s remaining speed, Barry turns to former enemy Pied Piper for help.' },
      { season: 6, episode: 19, title: 'Success Is Assured', runtime: '42m', synopsis: 'Barry plans a daring rescue to pull Iris and Kamilla out of the Mirrorverse before Eva eliminates Black Hole’s CEO.' },
    ],
  },
  {
    season: 7,
    year: '2021',
    overview:
      'Rebuilding the Speed Force gives birth to cosmic Forces across Central City—before a full-scale Godspeed civil war erupts.',
    episodes: [
      { season: 7, episode: 1, title: "All's Wells That Ends Wells", runtime: '42m', synopsis: 'Running on his final traces of speed, Barry relies on an unforgettable sacrifice from the Council of Wells to power the artificial Speed Force.' },
      { season: 7, episode: 2, title: 'The Speed of Thought', runtime: '42m', synopsis: 'Supercharged with hyper-analytical thinking, Barry loses his empathy and clashes with Team Flash over saving Iris.' },
      { season: 7, episode: 3, title: 'Mother', runtime: '42m', synopsis: 'As Mirror Monarch overwhelms Central City, Iris becomes the key to restoring the true Speed Force.' },
      { season: 7, episode: 4, title: 'Central City Strong', runtime: '42m', synopsis: 'Returning from the Mirrorverse leaves Iris traumatized just as Abra Kadabra returns armed with an antimatter bomb.' },
      { season: 7, episode: 5, title: 'Fear Me', runtime: '42m', synopsis: 'Psych traps Team Flash inside nightmares fueled by their deepest fears as the Speed Force itself seeks shelter at S.T.A.R. Labs.' },
      { season: 7, episode: 6, title: 'The One with the Nineties', runtime: '42m', synopsis: 'Cisco and Chester are hurled back to 1998 while trying to locate a newly manifested cosmic Force.' },
      { season: 7, episode: 7, title: 'Growing Pains', runtime: '42m', synopsis: 'Frost is framed for a series of crimes by Mark Blaine—Chillblaine—forcing Caitlin and Frost to confront life in separate bodies.' },
      { season: 7, episode: 8, title: 'The People v. Killer Frost', runtime: '42m', synopsis: 'Frost faces a ruthless prosecutor demanding she take the metahuman cure permanently.' },
      { season: 7, episode: 9, title: 'Timeless', runtime: '42m', synopsis: 'Barry enlists Timeless Wells to undo the birth of the new Forces—putting him squarely at odds with Iris.' },
      { season: 7, episode: 10, title: 'Family Matters, Part 1', runtime: '42m', synopsis: 'The Speed Force turns ruthless against the other Forces while Joe clashes with Kramer over metahuman arrests.' },
      { season: 7, episode: 11, title: 'Family Matters, Part 2', runtime: '42m', synopsis: 'Barry and Iris fight to unite Strength, Sage, and Still Forces before an apocalyptic storm tears Central City apart.' },
      { season: 7, episode: 12, title: 'Good-Bye Vibrations', runtime: '42m', synopsis: 'Before leaving Central City for a fresh chapter, Cisco joins Team Flash to stop Rainbow Raider 2.0.' },
      { season: 7, episode: 13, title: 'Masquerade', runtime: '42m', synopsis: 'Cecile enters a psychic prison to free herself from Psycho-Pirate’s mask while Team Flash faces a new crisis.' },
      { season: 7, episode: 14, title: 'Rayo de Luz', runtime: '42m', synopsis: 'Allegra confronts her cousin Esperanza and steps into her destiny as Citizen Media rallies around her.' },
      { season: 7, episode: 15, title: 'Enemy Within', runtime: '42m', synopsis: 'Duplicate Godspeed drones invade Central City in a chaotic speedster war as future children Nora and Bart arrive.' },
      { season: 7, episode: 16, title: 'P.O.W.', runtime: '42m', synopsis: 'Barry teams up with John Diggle to track down the real August Heart while Bart faces a painful memory.' },
      { season: 7, episode: 17, title: 'Heart of the Matter, Part 1', runtime: '42m', synopsis: 'With Godspeed’s army closing in on S.T.A.R. Labs, Barry, Nora, and Bart fight to keep Central City standing.' },
      { season: 7, episode: 18, title: 'Heart of the Matter, Part 2', runtime: '42m', synopsis: 'Barry makes a desperate truce with Eobard Thawne to defeat Godspeed once and for all.' },
    ],
  },
  {
    season: 8,
    year: '2021',
    overview:
      'An alien tyrant named Despero accuses Barry of triggering Armageddon, kicking off a season of Reverse-Flashpoint schemes and Deathstorm’s fury.',
    episodes: [
      { season: 8, episode: 1, title: 'Armageddon, Part 1', runtime: '42m', synopsis: 'Alien warrior Despero arrives on Earth claiming The Flash will cause the planet’s destruction within seven days.' },
      { season: 8, episode: 2, title: 'Armageddon, Part 2', runtime: '42m', synopsis: 'Framed for reckless destruction and suspended from the CCPD, Barry seeks shelter with Black Lightning.' },
      { season: 8, episode: 3, title: 'Armageddon, Part 3', runtime: '42m', synopsis: 'Barry discovers Joe West has vanished from reality and confronts Despero to buy time for the truth.' },
      { season: 8, episode: 4, title: 'Armageddon, Part 4', runtime: '42m', synopsis: 'Racing into 2031, Barry discovers Eobard Thawne rewrote the timeline to become The Flash and marry Iris.' },
      { season: 8, episode: 5, title: 'Armageddon, Part 5', runtime: '42m', synopsis: 'With help from Mia Queen and Damien Darhk, Barry repairs the timeline and defeats Despero’s final assault.' },
      { season: 8, episode: 6, title: 'Impulsive Excessive Disorder', runtime: '42m', synopsis: 'Nora and Bart race back to 2013 after spotting an anomaly during Barry and Iris’s wedding era.' },
      { season: 8, episode: 7, title: 'Lockdown', runtime: '42m', synopsis: 'Goldface and his crew seize CCPD headquarters, trapping Barry and Kramer inside without backup.' },
      { season: 8, episode: 8, title: 'The Fire Next Time', runtime: '42m', synopsis: 'Barry investigates an invisible arsonist targeting cold-case suspects while Allegra writes a major story.' },
      { season: 8, episode: 9, title: 'Phantoms', runtime: '42m', synopsis: 'Iris investigates a strange time sickness in Coast City while Team Flash encounters a spectral killer feeding on grief.' },
      { season: 8, episode: 10, title: 'Reckless', runtime: '42m', synopsis: 'Barry and Frost devise a risky trap using Frost as bait to capture the Black Flame.' },
      { season: 8, episode: 11, title: 'Resurrection', runtime: '42m', synopsis: 'The Black Flame takes physical shape as Deathstorm, preying on Caitlin’s memories of Ronnie Raymond.' },
      { season: 8, episode: 12, title: 'Death Becomes Her', runtime: '42m', synopsis: 'Haunted by Deathstorm’s illusions across Central City, Team Flash turns to Frost’s bold transformation to fight back.' },
      { season: 8, episode: 13, title: 'Death Punch', runtime: '42m', synopsis: 'Frost unleashes everything she has as Hellfrost to destroy Deathstorm in an emotional battle.' },
      { season: 8, episode: 14, title: 'Funeral for a Friend', runtime: '42m', synopsis: 'Team Flash mourns a devastating loss while a desperate Caitlin pursues a dangerous plan.' },
      { season: 8, episode: 15, title: 'Into the Stillness', runtime: '42m', synopsis: 'Searching for Iris across fractured time, Barry becomes trapped inside the Still Force with Deon.' },
      { season: 8, episode: 16, title: 'The Curious Case of Bartholomew Allen', runtime: '42m', synopsis: 'Hit by an aging beam, Barry races to recover his youth while protecting Fast Track Labs.' },
      { season: 8, episode: 17, title: 'Keep It Dark', runtime: '42m', synopsis: 'A new speedster named Meena Dhawan emerges in Central City just as Iris’s disappearance deepens.' },
      { season: 8, episode: 18, title: 'The Man in the Yellow Tie', runtime: '42m', synopsis: 'Seeking answers about the Negative Forces, Barry visits a seemingly reformed Eobard Thawne on Lian Yu.' },
      { season: 8, episode: 19, title: 'Negative, Part One', runtime: '42m', synopsis: 'The Negative Forces shatter Thawne’s truce and ignite a devastating confrontation across Central City.' },
      { season: 8, episode: 20, title: 'Negative, Part Two', runtime: '42m', synopsis: 'In the season finale, Barry taps into the Positive Forces to stop an unstoppable Negative-powered Reverse-Flash.' },
    ],
  },
  {
    season: 9,
    year: '2023',
    overview:
      'In the final season, Barry and Iris fight to protect their future as the Red Death, Cobalt Blue, and a fractured timeline close in.',
    episodes: [
      { season: 9, episode: 1, title: 'Wednesday Ever After', runtime: '42m', synopsis: 'Barry and Iris find themselves trapped in a repeating time loop on the day Captain Boomerang attacks Central City.' },
      { season: 9, episode: 2, title: 'Hear No Evil', runtime: '42m', synopsis: 'Khione emerges at S.T.A.R. Labs as the Rogues steal advanced tech for the mysterious Red Death.' },
      { season: 9, episode: 3, title: 'Rogues of War', runtime: '42m', synopsis: 'Barry reluctantly teams up with familiar Rogues to pull off a heist before Red Death can weaponize the Cosmic Treadmill.' },
      { season: 9, episode: 4, title: 'The Mask of the Red Death, Part 1', runtime: '42m', synopsis: 'Red Death unleashes citywide blackouts and reveals her shocking identity as an alternate Ryan Wilder.' },
      { season: 9, episode: 5, title: 'The Mask of the Red Death, Part 2', runtime: '42m', synopsis: 'With Central City in lockdown, Barry allies with Batwoman and the Rogues to dismantle Red Death’s sentient storm.' },
      { season: 9, episode: 6, title: 'The Good, the Bad and the Lucky', runtime: '42m', synopsis: 'With Barry and Iris away, Team Flash investigates Becky Sharpe’s sudden return when bad luck strikes Central City.' },
      { season: 9, episode: 7, title: 'Wildest Dreams', runtime: '42m', synopsis: 'Nia Nal arrives from National City when a shared nightmare threatens both Iris and Dreamer.' },
      { season: 9, episode: 8, title: 'Partners in Time', runtime: '42m', synopsis: 'A faulty time device locks S.T.A.R. Labs into chaos as Barry and Iris navigate unexpected temporal glitches.' },
      { season: 9, episode: 9, title: "It's My Party and I'll Die If I Want To", runtime: '42m', synopsis: 'Oliver Queen returns for Barry’s 30th birthday celebration just as Bloodwork crashes the party to infect the multiverse.' },
      { season: 9, episode: 10, title: 'A New World, Part 1', runtime: '42m', synopsis: 'Pulled back to the year 2000 on the night his mother died, Barry crosses paths with an earlier Eobard Thawne.' },
      { season: 9, episode: 11, title: 'A New World, Part 2', runtime: '42m', synopsis: 'Iris, Cecile, and Allegra uncover a blue-crystal anomaly drawing Eddie Thawne back toward Central City.' },
      { season: 9, episode: 12, title: 'A New World, Part 3', runtime: '42m', synopsis: 'Consumed by the Negative Speed Force as Cobalt Blue, Eddie Thawne recruits past speedster villains to erase Barry.' },
      { season: 9, episode: 13, title: 'A New World, Part 4', runtime: '44m', synopsis: 'In the series finale, Team Flash unites for one last battle against Zoom, Savitar, Godspeed, Reverse-Flash, and Cobalt Blue.' },
    ],
  },
];

const SERIES_CATALOG: Record<string, SeasonDetails[]> = {
  tt3107288: FLASH_SEASONS,
};

export function getSeasonDetails(imdbId: string, seasonNumber: number): SeasonDetails | undefined {
  return SERIES_CATALOG[imdbId]?.find((s) => s.season === seasonNumber);
}

export function getSeriesEpisodes(
  imdbId: string,
  seasonNumber: number,
  episodeCount: number
): EpisodeInfo[] {
  const season = getSeasonDetails(imdbId, seasonNumber);
  if (season && season.episodes.length >= episodeCount) {
    return season.episodes.slice(0, episodeCount);
  }
  return Array.from({ length: episodeCount }, (_, i) => {
    const ep = i + 1;
    const match = season?.episodes.find((item) => item.episode === ep);
    if (match) return match;
    return {
      season: seasonNumber,
      episode: ep,
      title: `Episode ${ep}`,
      runtime: '42m',
      synopsis: `Season ${seasonNumber}, Episode ${ep} of the series.`,
    };
  });
}

export function getEpisodeInfo(
  imdbId: string,
  seasonNumber: number,
  episodeNumber: number
): EpisodeInfo {
  const season = getSeasonDetails(imdbId, seasonNumber);
  const match = season?.episodes.find((e) => e.episode === episodeNumber);
  if (match) return match;
  return {
    season: seasonNumber,
    episode: episodeNumber,
    title: `Episode ${episodeNumber}`,
    runtime: '42m',
    synopsis: `Season ${seasonNumber}, Episode ${episodeNumber}.`,
  };
}
