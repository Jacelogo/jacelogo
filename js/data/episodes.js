// Centralized mapping of source IDs to iconic episode/event references.
// Source IDs must match the keys used in js/data/index.js SOURCE_CONFIG.
export const EPISODE_REFERENCES = {
  // --- High Demand / Core Groups ---
  simpsons: [
    { id: 'marge_vs_monorail', title: "Marge vs. the Monorail", summary: "Springfield buys a faulty monorail from a con man, leading to a high-speed disaster." },
    { id: 'cape_feare', title: "Cape Feare", summary: "Sideshow Bob tries to kill Bart while the family is in witness protection at Terror Lake." },
    { id: 'last_exit_springfield', title: "Last Exit to Springfield", summary: "Homer becomes the union leader during a strike at the nuclear plant to keep the dental plan." }
  ],
  family: [
    { id: 'road_to_rhode_island', title: "Road to Rhode Island", summary: "Brian and Stewie go on a cross-country adventure to get home from Florida." },
    { id: 'petoria', title: "E. Peterbus Unum", summary: "Peter discovers his house is not part of the US and founds his own micro-nation." },
    { id: 'blue_harvest', title: "Blue Harvest", summary: "A feature-length parody of Star Wars: A New Hope featuring the Griffin family." }
  ],
  spongebob: [
    { id: 'pizza_delivery', title: "Pizza Delivery", summary: "SpongeBob and Squidward travel through the desert to deliver the first ever Krusty Krab pizza." },
    { id: 'band_geeks', title: "Band Geeks", summary: "Squidward forms a marching band with the citizens of Bikini Bottom to perform at the Bubble Bowl." },
    { id: 'chocolate_with_nuts', title: "Chocolate with Nuts", summary: "SpongeBob and Patrick become entrepreneurs selling chocolate bars to grumpy customers." }
  ],
  southpark: [
    { id: 'make_love_not_warcraft', title: "Make Love, Not Warcraft", summary: "The boys dedicate their lives to defeating a high-level griefer in World of Warcraft." },
    { id: 'scott_tenorman_must_die', title: "Scott Tenorman Must Die", summary: "Cartman exacts a legendary and brutal revenge on a teenager who swindled him." },
    { id: 'imaginationland', title: "Imaginationland", summary: "The boys get caught in a multi-part war between good and evil fictional characters." }
  ],
  fnaf: [
    { id: 'fnaf_night_1', title: "The First Night", summary: "A new security guard faces the animatronics for the first time in the 1993 location." },
    { id: 'bite_of_83', title: "The Bite of '83", summary: "A tragic accident at Fredbear's Family Diner where a child is crushed by an animatronic jaw." },
    { id: 'sister_location_reveal', title: "The Scooper Room", summary: "The horrific truth of the Sister Location and the Ennard assimilation process." }
  ],
  hazbin: [
    { id: 'hazbin_pilot', title: "That's Entertainment", summary: "Charlie launches the Hazbin Hotel and tries to convince Hell that redemption is possible." },
    { id: 'radio_killed_video', title: "Radio Killed the Video Star", summary: "Alastor and Vox engage in a high-stakes media battle for influence over Hell." },
    { id: 'the_show_must_go_on', title: "The Show Must Go On", summary: "The hotel staff defends their home against the annual angelic Extermination." }
  ],
  adventuretime: [
    { id: 'mortal_folly', title: "Mortal Folly", summary: "Finn and Jake hunt the Lich after the ancient embodiment of death escapes his prison." },
    { id: 'i_remember_you', title: "I Remember You", summary: "The emotional history between Marceline and the Ice King is revealed through an old song." },
    { id: 'puhoy', title: "Puhoy", summary: "Finn enters a pillow world and lives an entire lifetime while waiting for a storm to pass." }
  ],
  rickandmorty: [
    { id: 'pickle_rick', title: "Pickle Rick", summary: "Rick turns himself into a pickle to avoid family therapy, leading to a violent survival saga." },
    { id: 'total_rickall', title: "Total Rickall", summary: "The Smith house is infested with parasites that manifest as wacky fake memories." },
    { id: 'ricklantis_mixup', title: "The Ricklantis Mixup", summary: "A deep dive into the socio-political landscape of the Citadel of Ricks." }
  ],
  pokemon: [
    { id: 'pk_pilot', title: "Pokémon - I Choose You!", summary: "Ash Ketchum begins his journey and meets his first partner, a stubborn Pikachu." },
    { id: 'pk_league', title: "The Battle of the Badge", summary: "Ash faces off against Team Rocket for the final badge at the Viridian Gym." }
  ],
  futurama: [
    { id: 'futurama_pilot', title: "Space Pilot 3000", summary: "Fry is cryogenically frozen in 1999 and wakes up in the New Year 3000." },
    { id: 'luck_of_fryish', title: "The Luck of the Fryrish", summary: "Fry searches for his lucky seven-leaf clover in the ruins of Old New York." }
  ],
  stevenuniverse: [
    { id: 'su_pilot', title: "Gem Glow", summary: "Steven tries to summon his shield for the first time while eating Cookie Cats." },
    { id: 'jail_break', title: "Jail Break", summary: "Garnet battles Jasper aboard the Gem Warship, revealing she is a fusion." }
  ],
  real: [
    { id: 'moon_landing', title: "The Apollo 11 Moon Landing", summary: "Neil Armstrong and Buzz Aldrin become the first humans to walk on the moon in 1969." },
    { id: 'fall_berlin_wall', title: "The Fall of the Berlin Wall", summary: "The symbolic end of the Cold War as the wall is torn down in 1989." },
    { id: 'beast_squid_game', title: "$456,000 Squid Game In Real Life!", summary: "MrBeast recreates the hit show for a massive YouTube survival spectacle." }
  ],

  // --- Animation & Kids Classics ---
  powerpuff_girls: [
    { id: 'nano_of_the_north', title: "Nano of the North", summary: "A microscopic rain falls on Townsville, and the PPG must go subatomic to stop energy-eating nanobots." },
    { id: 'speed_demon', title: "Speed Demon", summary: "The Girls race home so fast they travel 50 years into a dark future ruled by Him." },
    { id: 'bubblevicious', title: "Bubblevicious", summary: "Bubbles becomes tired of being the 'cute' one and pushes her hardcore training to the extreme." }
  ],
  avatar_atla: [
    { id: 'siege_of_north', title: "The Siege of the North", summary: "The Fire Nation launches a massive assault on the Northern Water Tribe capital." },
    { id: 'the_blind_bandit', title: "The Blind Bandit", summary: "Aang meets Toph Beifong at an underground Earthbending tournament." }
  ],
  looneytunes: [
    { id: 'duck_amuck', title: "Duck Amuck", summary: "Daffy Duck is tormented by a mischievous, unseen animator who rewrites his reality." },
    { id: 'rabbit_seasoning', title: "Rabbit Seasoning", summary: "Bugs Bunny and Daffy Duck argue over whether it is rabbit or duck season." }
  ],
  tmnt: [
    { id: 'tmnt_rise', title: "Rise of the Turtles", summary: "The four brothers leave the sewers for the first time to explore New York City." },
    { id: 'tmnt_shredder_strikes', title: "The Shredder Strikes", summary: "The Turtles face their greatest enemy in a high-stakes rooftop battle." }
  ],
  danny_phantom: [
    { id: 'phantom_start', title: "Mystery Meat", summary: "Danny Fenton gains ghost powers and must fight a lunch lady specter." },
    { id: 'phantom_ultimate', title: "The Ultimate Enemy", summary: "Danny faces his future evil self, Dan Phantom, in a dark timeline." }
  ],
  billy_mandy: [
    { id: 'bm_start', title: "Meet the Reaper", summary: "Billy and Mandy win a game against the Grim Reaper and become his 'friends' forever." }
  ],
  dexters_lab: [
    { id: 'dexter_start', title: "Changes", summary: "Dexter and Dee Dee swap bodies using a remote control invention." }
  ],
  johnny_bravo: [
    { id: 'bravo_start', title: "Johnny Bravo Pilot", summary: "Johnny tries (and fails) to win over every woman he sees in the local diner." }
  ],
  amphibia: [
    { id: 'amphibia_start', title: "Anne or Beast?", summary: "Anne Boonchuy arrives in Amphibia and meets the Plantar family." },
    { id: 'amphibia_true_colors', title: "True Colors", summary: "The secrets of the Calamity Box are revealed in a high-stakes castle showdown." }
  ],
  gravity_falls: [
    { id: 'gf_tourist', title: "Tourist Trapped", summary: "Dipper and Mabel arrive in Gravity Falls and encounter a gnome masquerading as a boy." },
    { id: 'gf_weirdmageddon', title: "Weirdmageddon", summary: "Bill Cipher breaks reality and takes over the town in a chaotic finale." }
  ],

  // --- Niche, Gaming & Modern Content ---
  pizzatower: [
    { id: 'pt_opening', title: "The Tower Entrance", summary: "Peppino Spaghetti enters the tower to save his restaurant from Pizzaface." },
    { id: 'pt_boss_4', title: "The Fake Peppino Chase", summary: "A terrifying encounter with a melting clone in the depths of the tower." }
  ],
  smg4: [
    { id: 'who_let_chomp_out', title: "Who Let The Chomp Out?", summary: "Classic chaotic chase involving a Chain Chomp and the whole crew." },
    { id: 'western_spaghetti', title: "Western Spaghetti", summary: "A cinematic simulation involving Tari and Meggy in a high-noon Western setting." }
  ],
  murder_drones: [
    { id: 'md_pilot', title: "Pilot", summary: "Uzi meets N and decides to rebel against the humans on Copper 9." },
    { id: 'md_cabin_fever', title: "Cabin Fever", summary: "The crew investigates a remote lab and uncovers horrific secrets of their past." }
  ],
  undertale: [
    { id: 'ut_ruins', title: "The Ruins", summary: "Frisk meets Toriel and learns the basics of mercy and combat in the Underground." },
    { id: 'ut_judgement', title: "The Last Corridor", summary: "Sans judges the player's actions before the final confrontation with Asgore." }
  ],
  digitalcircus: [
    { id: 'adc_pilot', title: "Pilot", summary: "Pomni arrives in the Digital Circus and joins Caine's chaotic simulated world." }
  ],
  bendy: [
    { id: 'bendy_ch1', title: "Moving Pictures", summary: "Henry returns to the old workshop and activates the Ink Machine." },
    { id: 'bendy_ch5', title: "The Last Reel", summary: "The final confrontation with the Ink Demon in the depths of the studio." }
  ],

  // --- Education & Preschool ---
  bluey: [
    { id: 'sleepytime_bluey', title: "Sleepytime", summary: "Bingo goes on a cosmic dream adventure while the family sleeps." },
    { id: 'keepy_uppy', title: "Keepy Uppy", summary: "The family tries to keep a balloon off the floor as long as possible." }
  ],
  dora: [
    { id: 'dora_pilot', title: "The Legend of the Big Red Chicken", summary: "Dora and Boots search for a legendary giant bird." }
  ],
  sesamestreet: [
    { id: 'ss_goodbye', title: "Farewell, Mr. Hooper", summary: "The characters of Sesame Street learn about loss and saying goodbye." }
  ],
  arthur: [
    { id: 'arthur_eyes', title: "Arthur's Eyes", summary: "Arthur gets glasses and learns to navigate school with his new look." }
  ],
  peppa_pig: [
    { id: 'peppa_puddles', title: "Muddy Puddles", summary: "Peppa and George enjoy their favorite activity after a rainstorm." }
  ],

  // --- Adult Animation & Drama ---
  breakingbad: [
    { id: 'ozymandias', title: "Ozymandias", summary: "Everything falls apart for Walter White in a devastating desert standoff." },
    { id: 'face_off', title: "Face Off", summary: "Walter and Gus Fring reach their explosive final confrontation." }
  ],
  bojack_horseman: [
    { id: 'bj_underwater', title: "Fish Out of Water", summary: "BoJack attends an underwater film festival where he cannot speak." },
    { id: 'bj_free_churro', title: "Free Churro", summary: "BoJack delivers a 20-minute eulogy for his mother at the wrong funeral." }
  ],
  moral_orel: [
    { id: 'mo_nature', title: "Nature", summary: "Orel and Clay go on a camping trip that goes horribly, darkly wrong." },
    { id: 'mo_alone', title: "Alone", summary: "A stylistic shift into the lonely, tragic lives of the town's secondary characters." },
    { id: 'mo_christmas', title: "The Best Christmas Ever!", summary: "Orel's attempt to bring the true meaning of Christmas to Moralton leads to accidental chaos and a hollow family celebration." },
    { id: 'mo_numb', title: "Numb", summary: "A deep dive into Bloberta's empty life and her desperate, self-destructive attempts to feel something." },
    { id: 'mo_sacrifice', title: "Sacrifice", summary: "The devastating conclusion to the camping trip where the cycle of abuse and religious trauma reaches a breaking point." },
    { id: 'mo_help', title: "Help", summary: "Reverend Putty struggles with his own loneliness and the hypocrisy of the town during a spiritual crisis." }
  ],
  ricky_gervais: [
    { id: 'rg_head', title: "The Head Like a Fucking Orange", summary: "Ricky and Stephen discuss Karl's bizarre views on evolution and jellyfish." }
  ],

  // --- Action, Anime & Sci-Fi ---
  dragonball: [
    { id: 'dbz_final', title: "The Final Battle", summary: "Goku faces Frieza on the exploding planet Namek." }
  ],
  naruto: [
    { id: 'naruto_haku', title: "The Demon in the Snow", summary: "Team 7 faces Zabuza and Haku on the Great Naruto Bridge." }
  ],
  onepiece: [
    { id: 'op_arlong', title: "Luffy vs. Arlong", summary: "The Straw Hats fight to free Nami's village from fishman tyranny." }
  ],
  one_punch_man: [
    { id: 'opm_boros', title: "The Dominator of the Universe", summary: "Saitama finds a worthy opponent in the alien conqueror Boros." }
  ],
  transformers: [
    { id: 'tf_movie', title: "The Battle of Autobot City", summary: "Optimus Prime and Megatron have their final confrontation in 2005." }
  ],
  ninjago: [
    { id: 'ninjago_pilot', title: "Way of the Ninja", summary: "The four ninjas are gathered by Master Wu to protect the Golden Weapons." }
  ],
  league_super_evil: [
    { id: 'lose_lightning', title: "Lightning Liz", summary: "Voltar tries to steal a super-villain's discarded weapon to impress Metrotown." }
  ],

  // --- Miscellaneous / Catch-all ---
  ocs_list: [
    { id: 'wb_fan_origin', title: "The Ultimate Fan Showdown", summary: "WildBrainfan and CookieJarfan argue over the legacy of Canadian animation." }
  ],
  baldi: [
    { id: 'baldi_math', title: "Baldi's Basics", summary: "The player must collect seven notebooks while solving increasingly impossible math." }
  ],
  youtube: [
    { id: 'qubo_final', title: "Qubo's Final Minutes", summary: "The final moments of the Qubo channel before it went off-air, featuring a nostalgic montage and the 'thank you' message to viewers." },
    { id: 'skibidi_ep1', title: "Skibidi Toilet Episode 1", summary: "The beginning of the war between the toilets and the cameramen, starting with a simple head in a toilet." },
    { id: 'beast_real_life', title: "MrBeast - $456,000 Squid Game in Real Life", summary: "A massive production recreating the challenges from the hit series with 456 contestants." },
    { id: 'asdf_1', title: "asdfmovie1", summary: "The first installment of the surreal animated series by TomSka, featuring 'I like trains' and other random sketches." },
    { id: 'backrooms_found', title: "The Backrooms (Found Footage)", summary: "A young cameraman falls through reality into an endless yellow maze of empty offices, pursued by an unknown entity." }
  ],
  chalkzone: [
    { id: 'rudy_first', title: "Rudy's First Adventure", summary: "Rudy discovers the magic chalk and rescues Snap from a vacuum cleaner in the real world." },
    { id: 'white_board', title: "The White Board", summary: "A mysterious white board appears in ChalkZone, threatening to erase everything unless Rudy can stop it." },
    { id: 'skrawl_brain', title: "Skrawl's Brain", summary: "Skrawl creates a massive mechanical brain to take over ChalkZone and humiliate Rudy." }
  ],
  roblox_doors: [
    { id: 'doors_seek', title: "The Seek Chase", summary: "The player must run through a series of obstacles while being chased by Seek." }
  ],
  wayside: [
    { id: 'wayside_movie', title: "Wayside: The Movie", summary: "Todd arrives at the top-heavy Wayside School for the first time and tries to survive the chaos of the 30th floor." },
    { id: 'pull_my_finger', title: "Pull My Finger", summary: "Myron discovers a 'pull my finger' joke that causes literal, explosive chaos throughout the school." },
    { id: 'todd_falls_love', title: "Todd Falls in Love", summary: "Maurecia is jealous when she thinks Todd has a crush on a new student, leading to a roller-skating showdown." }
  ],
  ayaotd: [
    { id: 'laughing_in_dark', title: "The Tale of the Laughing in the Dark", summary: "A boy steals the nose of Zeebo the Clown from a funhouse, leading to a night of terrifying visitation." },
    { id: 'ghastly_grinner_ep', title: "The Tale of the Ghastly Grinner", summary: "A boy accidentally brings a comic book villain to life who turns people into giggling victims." }
  ],
  sailormoon: [
    { id: 'moon_star_is_born', title: "A Moon Star is Born (DiC Dub)", summary: "Serena discovers her destiny as Sailor Moon after meeting the talking cat Luna." },
    { id: 'mercury_mental_match', title: "Mercury's Mental Match (DiC Dub)", summary: "Serena meets the genius Amy, who is revealed to be the powerful Sailor Mercury." },
    { id: 'an_uncharmed_life', title: "An Uncharmed Life (DiC Dub)", summary: "The scouts meet the fiery Raye at her grandfather's shrine." },
    { id: 'friend_wolf_clothing', title: "A Friend in Wolf's Clothing (DiC Dub)", summary: "The powerful Lita joins the scouts as Sailor Jupiter." },
    { id: 'day_of_destiny', title: "Day of Destiny (DiC Dub)", summary: "The scouts face their final battle against the Negaverse in the 90s localized season finale." }
  ],
  captain_flamingo: [
    { id: 'flamingo_origin', title: "The Flaming-Go!", summary: "Milo Powell discovers his calling to protect little kids and dawns the Captain Flamingo suit for the first time." }
  ],
  radio_roscoe: [
    { id: 'radio_launch', title: "The On-Air Standoff", summary: "The four students launch Radio Free Roscoe to give a voice to the voiceless, while Waller hunts the signal." }
  ],
  ytv_hosts: [
    { id: 'snit_takeover', title: "Snit's Revenge", summary: "Snit successfully hacks the Zone broadcast and forces the human hosts to perform robotic tasks for the audience." }
  ],
  shadow_raiders: [
    { id: 'sr_battle_rock', title: "The Siege of Planet Rock", summary: "The Beast Planet arrives at Graveheart's home, forcing the first alliance between warring worlds." }
  ],
  spliced: [
    { id: 'pink_spliced', title: "Pink", summary: "Peri turns completely pink, leading to a series of misunderstandings where the other mutants believe he has reached a higher state of enlightenment." },
    { id: 'spare_butt', title: "Brother, Can You Spare a Butt?", summary: "Entrée loses his detachable butt in a game of chance and desperately seeks a replacement across the island." },
    { id: 'stumped_spliced', title: "Stumped", summary: "Entrée becomes convinced he is a stationary stump, causing Peri to try everything to get his best friend moving again." },
    { id: 'principals_office', title: "The Principal's Office", summary: "Peri and Entrée discover the Doctor's old office and decide to take over the island's 'administration' with chaotic results." },
    { id: 'no_play_princess', title: "No Play for Princess", summary: "The mutants decide to stage a play, but Princess Pony Ape Hands is too destructive to join in, leading her to seek her own form of entertainment." },
    { id: 'cleaning_up_spliced', title: "Cleaning Up", summary: "Entrée and Peri find a robot maid that starts cleaning up the island, but it soon views the mutants themselves as trash to be disposed of." }
  ],
  spinpasta_wiki: [
    { id: 'moon_hellhound_wiki', title: "The Moon Hellhound", summary: "A Spinpasta focusing on a corrupted Moon Girl and Devil Dinosaur merging into a singular, blood-obsessed predator." },
    { id: 'detention_arisement_wiki', title: "Yo Gabba Gabba: Detention Arisement", summary: "A crossover pasta where Lee Ping from Detentionaire invades the Gabba world to institute a horrific regime of punishment." },
    { id: 'agent_bloodhound_wiki', title: "The Agent Bloodhound", summary: "A Scarepasta detailing the transformation of Kim Possible into a mindless, high-tech assassin for a shadowy organization." },
    { id: 'suicidemouse_wiki', title: "Suicidemouse.avi", summary: "The legendary lost footage of a depressed Mickey Mouse walking past looping buildings until reality dissolves into static." },
    { id: 'red_mist_wiki', title: "Squidward's Suicide (Red Mist)", summary: "A lost episode of SpongeBob where a failing performance leads to a disturbing, sensory-overloading descent into madness." },
    { id: 'dead_bart_wiki', title: "Dead Bart", summary: "The classic Simpsons creepypasta regarding a corrupted tape where Bart dies in a plane crash and the family mourns for eternity." },
    { id: 'cuphead_gambit_wiki', title: "The Devil's True Jackpot", summary: "A Spinpasta where Cuphead and Mugman lose more than just their souls, transforming into grotesque slot-machine abominations." },
    { id: 'milo_rabies_wiki', title: "Milo Gets Rabies", summary: "A notorious Spinpasta detailing the breakdown of Milo Murphy's sanity after a freak accident leads to a viral infection." },
    { id: 'gumball_blood_beast_wiki', title: "Gumball the Blood Beast", summary: "A Scarepasta describing an unaired episode where the art style becomes viscerally realistic and Gumball hunts his classmates." },
    { id: 'bloo_eraser_wiki', title: "Bloo the Eraser", summary: "A lost episode myth where Bloo discovers he can remove characters from the storyboard, leading to an empty, white screen." },
    { id: 'spongebob_nightmare_wiki', title: "The Nightmare Sponge", summary: "A creepy document describing a bootleg VHS where SpongeBob's face is replaced by a hyper-realistic human mask." },
    { id: 'elmo_vengeance_wiki', title: "Elmo's Vengeance", summary: "A dark parody pasta where Elmo becomes a demonic entity seeking to 'tickle' the souls of the living." },
    { id: 'marshall_hellhound_wiki', title: "The Hellhound of Adventure Bay", summary: "A Spinpasta focusing on a corrupted Marshall who transforms into a guardian of the underworld after a failed rescue mission." },
    { id: 'caillou_visit_wiki', title: "Caillou's Visit", summary: "An unsettling story about a 'lost' episode where Caillou visits the viewer's house through the television screen." },
    { id: 'mc_sue_wiki', title: "The Loud House Sue McDonald's", summary: "A bizarre, surreal Spinpasta where the Loud family enters a legal battle with a fast-food giant that turns into a cosmic horror nightmare." },
    { id: 'lost_internship_wiki', title: "Lost Internship Recreation", summary: "A meta-pasta attempting to recreate a supposedly forbidden animation project from a defunct studio." }
  ],
  sidekick: [
    { id: 'sidekick_pilot', title: "Maxum Man Unknown", summary: "Eric becomes the sidekick to the world's greatest hero, only to discover Maxum Man has gone missing." },
    { id: 'mandy_crush', title: "Internal Affairs", summary: "Eric struggles with his feelings for Mandy Struction, a villain-in-training from the rival academy." }
  ],
  quads: [
    { id: 'quads_pilot', title: "Maimed Manor", summary: "Reilly meets his new housemates and struggles with the arrival of Fontaine, his no-nonsense nurse." },
    { id: 'quads_mort', title: "The Neighbor from Hell", summary: "Reilly engages in a high-stakes psychological war with his neighbor Mort over a property dispute." }
  ],
  wildbrain_bros: [
    { id: 'wbb_pilot', title: "The Logo Lockdown", summary: "MePhone X 2.0 traps the Teletoon logo in a digital prison, forcing the WildBrain Bros to stage a high-stakes rescue." },
    { id: 'swipe_right', title: "The Bandit's Gambit", summary: "The Swipe Bandit steals the animation frames of a beloved classic, and the heroes must hunt him through the archives." }
  ],
  moral_orel_tas: [
    { id: 'motas_new_friend', title: "A Magical Misunderstanding", summary: "Orel meets Onpu and tries to explain the 'magic' of Moralton through his unique, literal-minded religious perspective." },
    { id: 'doughy_return', title: "Doughy's Big Day Back", summary: "Doughy returns to town and immediately gets caught in a series of animated slapstick mishaps with Orel and Onpu." }
  ],
  daria_mtv: [
    { id: 'daria_misery_chick', title: "The Misery Chick", summary: "The school turns to Daria for insight after a local celebrity athlete dies in a freak accident." },
    { id: 'daria_art_burn', title: "Arts 'n' Crass", summary: "Daria and Jane create a controversial piece of art that the school tries to censor." },
    { id: 'daria_dye_dye_darling', title: "Dye! Dye! My Darling", summary: "Tensions rise when Jane dyes her hair and Daria's relationship with Tom reaches a turning point." },
    { id: 'daria_boxing_daria', title: "Boxing Daria", summary: "Daria reflects on her childhood isolation after a large box triggers deep-seated memories." }
  ],
  noggin_mascots: [
    { id: 'moose_puzzle', title: "Moose A. Moose's Great Big Puzzle", summary: "Moose and Zee work with the audience to solve a giant musical puzzle in the Noggin world." }
  ],
  squidbillies: [
    { id: 'gov_job', title: "Government-Issued Job", summary: "Early attempts to get on disability by injuring himself in the most complicated way possible." },
    { id: 'grevity', title: "Grevity", summary: "Early decides that gravity is a conspiracy and attempts to build his own 'better' law of physics." },
    { id: 'apple_dumplin', title: "The Apple-Dumplin' Gang", summary: "Early starts a religious cult based around a fake commercial brand to avoid paying taxes." }
  ]
};