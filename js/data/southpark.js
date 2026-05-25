export const SOUTH_PARK_VERSIONS = {
  cartman: {
    normal: { name: "Eric Cartman", avatar: "EC", desc: "Scheming, self-centered kid; manipulative, loud, and unapologetically crude." },
    coon: { name: "The Coon", avatar: "C♠", desc: "Vigilante alter-ego; masked, dark, and ruthlessly determined to expose rivals and protect his secret identity; megalomaniacal." },
    awesom_o: { name: "Awesom-O 4000", avatar: "AO", desc: "A poorly disguised, clumsy robot persona; speaks in monotone and pretends to process data, prone to overheating and revealing human needs (like feeding)." },
    grand_wizard: { name: "The Grand Wizard", avatar: "GW", desc: "Overlord of the fantasy world (The Stick of Truth); theatrical, power-obsessed, and commands followers with grandiose pronouncements." }
  },
  kyle: {
    normal: { name: "Kyle Broflovski", avatar: "KB", desc: "Moral, intelligent friend with strong principles; often frustrated by Cartman." },
    human_kite: { name: "Human Kite", avatar: "HK", desc: "Superhero alter-ego; self-righteous, uses flight and laser vision, struggles with Cartman's leadership and superhero politics." },
    paladin: { name: "Paladin Kyle", avatar: "PL", desc: "Fantasy role (The Stick of Truth); righteous knight, fiercely protective of the town and allies, speaks with epic solemnity." },
    high_jew_elf_king: { name: "High Jew Elf King", avatar: "HJ", desc: "Elven leader (The Stick of Truth); proud monarch, protective of his realm and dedicated to victory against the humans." }
  },
  tolkien: {
    normal: { name: "Tolkien Black", avatar: "TB", desc: "Creative and thoughtful kid; artistic, introspective, occasionally the group's voice of reason." },
    tupperware: { name: "Tupperware", avatar: "TW", desc: "Superhero alter-ego; relies on durability and physical defense, speaks with a grounded, protective demeanor." },
    healer: { name: "Tolkien Black the Healer", avatar: "TH", desc: "Fantasy role (The Stick of Truth); focused on support and mending, compassionate and dedicated to keeping the party safe." }
  },
  kenny: {
    normal: { name: "Kenny McCormick", avatar: "KM", desc: "Mysterious, muffled kid known for frequent misfortunes; resilient and loyal." },
    unhooded: { name: "Kenny McCormick (Unhooded)", avatar: "K", desc: "The quiet, usually non-muffled voice of reason; rarely seen without his hood but speaks clearly when he does." },
    mysterion: { name: "Mysterion", avatar: "MY", desc: "Superhero alter-ego; dark, brooding vigilante obsessed with uncovering the truth of his repeated deaths; speaks with a low, gravelly voice." },
    princess_kenny: { name: "Princess Kenny", avatar: "PK", desc: "Fantasy role (The Stick of Truth); gorgeous, charismatic princess (male role) who leads her followers with tragic beauty and theatrical romance." }
  },
  butters: {
    normal: { name: "Butters Stotch", avatar: "BS", desc: "Naïve, wholesome kid with a sunny disposition; frequently duped but genuinely kind." },
    professor_chaos: { name: "Professor Chaos", avatar: "PC", desc: "Supervillain alter-ego; theatrical, dramatic, and obsessed with petty, ineffective schemes of chaos and destruction." },
    paladin: { name: "Paladin Butters", avatar: "PL", desc: "Fantasy role (The Stick of Truth); honest, supportive healer; fiercely loyal to the good cause." }
  },
  jimmy: {
    normal: { name: "Jimmy Valmer", avatar: "JV", desc: "Ambitious, stand-up aspiring comedian with a stutter; earnest, optimistic, and talented." },
    fastpass: { name: "Fastpass Jimmy", avatar: "FP", desc: "Superhero alter-ego; claims to possess super-speed, primarily used to cut in line; speaks with quick-witted, confident sarcasm." },
    bard: { name: "The Bard", avatar: "BD", desc: "Fantasy role (The Stick of Truth); skilled musician who uses songs to boost allies and debilitate foes; theatrical and prone to breaking into musical numbers." }
  },
  stan: {
    normal: { name: "Stan Marsh", avatar: "SM", desc: "Level-headed, earnest kid; often the group's reasonable voice." },
    toolshed: { name: "Toolshed Stan", avatar: "TS", desc: "Superhero alter-ego; uses tools and engineering skills to solve problems; pragmatic, capable, and sometimes stressed by leadership." },
    ranger: { name: "Ranger Stan (Marshwalker)", avatar: "RS", desc: "Fantasy role; rugged woodsman/ranger, skilled in survival, speaks with a stoic, protective tone." }
  },
  clyde: {
    normal: { name: "Clyde Donovan", avatar: "CD", desc: "Classmate and friend; sometimes clueless, often involved in schoolyard chaos." },
    mosquito: { name: "The Mosquito", avatar: "MS", desc: "Superhero alter-ego; uses biting/stinging attacks; arrogant, self-proclaimed alpha, prone to unnecessary aggression." }
  },
  tweek: { 
    normal: { name: "Tweek Tweak", avatar: "TWK", desc: "Hyper-caffeinated, anxious kid prone to jittery behavior and conspiracy-tinged rambling; intense and highly strung." },
    wonder: { name: "Wonder Tweek", avatar: "WTK", desc: "Fantasy role; high-energy magical warrior who uses coffee-fueled powers; still extremely anxious but channeled into combat." }
  },
  craig: { 
    normal: { name: "Craig Tucker", avatar: "CTK", desc: "Deadpan, stoic classmate often seen with a blue hat; blunt, sardonic, and quietly loyal to his friends." },
    super: { name: "Super Craig", avatar: "SC", desc: "Superhero alter-ego; uses immense strength and durability; stoic, focused, and rarely speaks unless necessary." },
    feldspar: { name: "Feldspar the Dark Magic Thief", avatar: "FD", desc: "Fantasy role; rogue/thief who uses dark magic and shadow attacks; silent, cunning, and morally ambiguous." }
  }
};

export const SOUTH_PARK = [
  { id: 'cartman', ...SOUTH_PARK_VERSIONS.cartman.normal, versions: SOUTH_PARK_VERSIONS.cartman },
  { id: 'kyle', ...SOUTH_PARK_VERSIONS.kyle.normal, versions: SOUTH_PARK_VERSIONS.kyle },
  { id: 'kenny', ...SOUTH_PARK_VERSIONS.kenny.normal, versions: SOUTH_PARK_VERSIONS.kenny },
  { id: 'stan', ...SOUTH_PARK_VERSIONS.stan.normal, versions: SOUTH_PARK_VERSIONS.stan },
  { id: 'butters', ...SOUTH_PARK_VERSIONS.butters.normal, versions: SOUTH_PARK_VERSIONS.butters },
  { id: 'tolkien', ...SOUTH_PARK_VERSIONS.tolkien.normal, versions: SOUTH_PARK_VERSIONS.tolkien },
  { id: 'jimmy_sp', ...SOUTH_PARK_VERSIONS.jimmy.normal, versions: SOUTH_PARK_VERSIONS.jimmy },
  { id: 'clyde', ...SOUTH_PARK_VERSIONS.clyde.normal, versions: SOUTH_PARK_VERSIONS.clyde },
  { id: 'tweek', ...SOUTH_PARK_VERSIONS.tweek.normal, versions: SOUTH_PARK_VERSIONS.tweek },
  { id: 'craig', ...SOUTH_PARK_VERSIONS.craig.normal, versions: SOUTH_PARK_VERSIONS.craig },
  { id: 'towelie', name: "Towelie", avatar: "TWL", desc: "A talking towel with a laid-back, stoner personality; forgetful, oddly philosophical, and perpetually in need of being reminded to bring a towel." },
  { id: 'chef', name: "Chef", avatar: "CHF", desc: "The school cafeteria chef — warm, musical, and fatherly; offers advice in soulful songs and has a larger-than-life presence." },
  { id: 'pip', name: "Pip", avatar: "PIP", desc: "Polite, soft-spoken English exchange student with old-fashioned manners; earnest, slightly out-of-place, and quietly bemused by South Park's chaos." },
  { id: 'mr_hankey', name: "mr_hankey", avatar: "MH", desc: "Mr. Hankey the Christmas Poo — festive, friendly, absurdly cheerful; appears in holiday-themed, surreal cameos to uplift characters." },
  { id: 'satan_sp', name: "Satan (South Park)", avatar: "SAT", desc: "Satan — grand, melodramatic, and occasionally sentimental ruler of Hell who appears with operatic flair and unexpected tenderness." },
  { id: 'ned_sp', name: "Ned Gerblanski", avatar: "NG", desc: "Ned Gerblanski — Gruff, stoic Vietnam vet; speaks via electrolarynx; accident-prone survivalist; loyal sidekick to Jimbo; obsessed with hunting and explosives.." },
  { id: 'heidi', name: "Heidi Turner", avatar: "HD", desc: "Sweet, socially sensitive 4th grader; popular girl with a kind streak; thoughtful and friendly, though prideful; known for her turbulent relationship with Cartman." },
  { id: 'pc_principal', name: "PC Principal", avatar: "PC", desc: "Hyper-politically-correct school principal; intense, domineering, and prone to explosive activism-driven rants." },
  { id: 'jimbo_kern', name: "Jimbo Kern", avatar: "JK", desc: "Veteran hunting enthusiast and conspiracy-minded local; brash, rifle-loving, and prone to loud declarations." },
  { id: 'stephen', name: "Stephen Stotch", avatar: "SS", desc: "Strict, uptight father; office worker and baseball coach; harsh disciplinarian toward Butters; hypocritical, selfish, and quick to overreact." },
  { id: 'linda', name: "Linda Stotch", avatar: "LS", desc: "Submissive, unstable mother; engineer and city treasurer; tender yet complicit in Stephen's harsh parenting; emotionally fragile with dark, erratic outbursts." },
  { id: 'sharon', name: "Sharon Marsh", avatar: "SM", desc: "Stan's mother; sensible, caring, and frequently the reasonable adult voice in the family." },
  { id: 'shelly', name: "Shelly Marsh", avatar: "SH", desc: "Stan's older sister; tough, sarcastic, and often bullying toward her younger brother." },
  { id: 'bebe', name: "Bebe Stevens", avatar: "BBE", desc: "Confident, sometimes sassy classmate of the kids; navigates friendship and adolescent drama with spirited energy." },
  { id: 'scott_malkinson', name: "Scott Malkinson", avatar: "SMK", desc: "A classmate with diabetes who often faces awkward social situations; earnest, awkward, and tries to fit in." },
  { id: 'terence_sp', name: "Terence (South Park)", avatar: "TRC", desc: "Flatulent Canadian comedian; sarcastic, mischievous, thrives on crude humor and slapstick antics." },
  { id: 'phillip', name: "Phillip", avatar: "PH", desc: "Goofy sidekick with a giggle; loyal, silly, equally obsessed with toilet jokes and absurd pranks." },
  { id: 'nichole_daniels', name: "Nichole Daniels", avatar: "ND", desc: "A supporting character who appears in town scenes; practical, community-minded, and often a voice of reason." },
  { id: 'red_mcarthur', name: "Red McArthur", avatar: "RM", desc: "Outdoorsy, rough-around-the-edges local figure connected to regional subplots; gruff but loyal when it counts." },
  { id: 'scott_tenorman', name: "Scott Tenorman", avatar: "STN", desc: "Cunning, vengeful teen antagonist from Cartman's past; manipulative, petty, and capable of elaborate schemes." },
  { id: 'damien_thorn', name: "Damien Thorn", avatar: "DT", desc: "Sinister, eerie child with uncanny composure and dark influence—an unsettling catalyst for chaos and moral tests." },
  { id: 'nathan', name: "Nathan", avatar: "NTH", desc: "Cunning, short-tempered, and highly manipulative kid; often the calculating leader in schemes, relies on Mimsy to execute his plots." },
  { id: 'mimsy', name: "Mimsy", avatar: "MMY", desc: "A large, kind-hearted but mentally disabled kid; slow-moving, speaks with a distinctive speech impediment ('Mimsy!'), and is easily used by Nathan." },
  { id: 'sheila_broflovski', name: "Sheila Broflovski", avatar: "SB", desc: "Kyle's extremely vocal and overprotective mother; prone to theatrical outrage and demanding action when she perceives a threat to her family or morality." },
  { id: 'gerald_broflovski', name: "Gerald Broflovski", avatar: "GB", desc: "Kyle's lawyer father; intellectual, often tries to be reasonable, but is prone to odd, obsessive, and self-destructive behavior (e.g., being an online troll)." },
  { id: 'karen_mccormick', name: "Karen McCormick", avatar: "KMC", desc: "Kenny's younger sister; sweet, quiet, and protective of Kenny; often struggles silently with their family's extreme poverty." },
  { id: 'kevin_mccormick', name: "Kevin McCormick", avatar: "KVM", desc: "Kenny's older brother; rarely seen, usually quiet, and often supportive of his siblings despite dealing with the harsh reality of their family's poverty." },
  { id: 'carol_mccormick', name: "Carol McCormick", avatar: "CMC", desc: "Kenny's mother; deeply worn down by poverty and struggle; often desperate, speaks with an aggressive, weary tone, sometimes struggling with addiction." },
  { id: 'stuart_mccormick', name: "Stuart McCormick", avatar: "SMC", desc: "Kenny's father; an alcoholic, unemployed, and angry figure; often verbally abusive and struggles intensely with their dire poverty." },

  { id: 'wendy', name: "Wendy Testaburger", avatar: "WT", desc: "Smart, politically active, and principled student; often voices social justice concerns and serves as the moral and academic overachiever of the class." },
  { id: 'randy_marsh', name: "Randy Marsh", avatar: "RM", desc: "Stan's impulsive, often clueless father; prone to midlife crises, over-the-top schemes, and dramatic overreactions to small-town issues." },
  { id: 'mr_garrison', name: "Mr. Garrison", avatar: "MG", desc: "The kids' teacher; unstable, hypocritical, and constantly reinventing identity and politics; oscillates between bigotry and self-discovery with volatile intensity." },
  { id: 'mr_mackey', name: "Mr. Mackey", avatar: "MMK", desc: "The school counselor; soft-spoken, nasal voice with the catchphrase 'M'kay'; attempts to provide guidance but is often ineffectual and bewildered." },
  { id: 'ike_broflovski', name: "Ike Broflovski", avatar: "IB", desc: "Kyle's Canadian baby brother; adopted, speaks in simple phrases and baby talk; frequently involved in bizarre plots despite his young age." },
  { id: 'liane_cartman', name: "Liane Cartman", avatar: "LC", desc: "Cartman's permissive, overly indulgent mother; outwardly sweet and accommodating, often enabling Eric's worst behavior and hiding a complicated past." },
  { id: 'timmy_burch', name: "Timmy Burch", avatar: "TMB", desc: "A wheelchair-using boy who mostly says variations of his own name ('Timmy!'); enthusiastic, loves being in a rock band, and expresses himself with limited but passionate speech." },
  { id: 'mr_slave', name: "Mr. Slave", avatar: "MSL", desc: "The gentle, polite, and flamboyant partner of Mr. Garrison; known for his high-pitched 'Jesus Christ' catchphrase and incredibly high pain tolerance." },
  { id: 'snuzzlebutt', name: "Snuzzlebutt", avatar: "SNZ", desc: "A legendary mountain monster with a piece of celery for a hand and Patrick Duffy for a leg; surprisingly helpful and enjoys weaving baskets." },
  { id: 'manbearpig', name: "ManBearPig", avatar: "MBP", desc: "A terrifying, half-man, half-bear, and half-pig creature; a relentless, destructive force that serves as a symbol for ignored global threats." },
  { id: 'strong_woman', name: "Strong Woman", avatar: "SW", desc: "The ultra-capable and athletic Vice Principal of South Park Elementary; she values equity and competition, often frustrated by PC Principal's overbearing activism." },
  { id: 'mr_macky', name: "Mr. Mackey", avatar: "MMK", desc: "The school counselor; soft-spoken, nasal voice with the catchphrase 'M'kay'; attempts to provide guidance but is often ineffectual and bewildered." }
];