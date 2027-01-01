/* eslint-disable */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
    return;
  }

  var api = factory();
  root.radicalRedSaveConstants = api;
  root.rrMons = api.mons;
  root.rrMoves = api.moves;
  root.rrAbilitiesBySpecies = api.abilitiesBySpecies;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  return {"mons":["-----","Bulbasaur","Ivysaur","Venusaur","Charmander","Charmeleon","Charizard","Squirtle","Wartortle","Blastoise","Caterpie","Metapod","Butterfree","Weedle","Kakuna","Beedrill","Pidgey","Pidgeotto","Pidgeot","Rattata","Raticate","Spearow","Fearow","Ekans","Arbok","Pikachu","Raichu","Sandshrew","Sandslash","Nidoran-F","Nidorina","Nidoqueen","Nidoran-M","Nidorino","Nidoking","Clefairy","Clefable","Vulpix","Ninetales","Jigglypuff","Wigglytuff","Zubat","Golbat","Oddish","Gloom","Vileplume","Paras","Parasect","Venonat","Venomoth","Diglett","Dugtrio","Meowth","Persian","Psyduck","Golduck","Mankey","Primeape","Growlithe","Arcanine","Poliwag","Poliwhirl","Poliwrath","Abra","Kadabra","Alakazam","Machop","Machoke","Machamp","Bellsprout","Weepinbell","Victreebel","Tentacool","Tentacruel","Geodude","Graveler","Golem","Ponyta","Rapidash","Slowpoke","Slowbro","Magnemite","Magneton","Farfetch’d","Doduo","Dodrio","Seel","Dewgong","Grimer","Muk","Shellder","Cloyster","Gastly","Haunter","Gengar","Onix","Drowzee","Hypno","Krabby","Kingler","Voltorb","Electrode","Exeggcute","Exeggutor","Cubone","Marowak","Hitmonlee","Hitmonchan","Lickitung","Koffing","Weezing","Rhyhorn","Rhydon","Chansey","Tangela","Kangaskhan","Horsea","Seadra","Goldeen","Seaking","Staryu","Starmie","Mr. Mime","Scyther","Jynx","Electabuzz","Magmar","Pinsir","Tauros","Magikarp","Gyarados","Lapras","Ditto","Eevee","Vaporeon","Jolteon","Flareon","Porygon","Omanyte","Omastar","Kabuto","Kabutops","Aerodactyl","Snorlax","Articuno","Zapdos","Moltres","Dratini","Dragonair","Dragonite","Mewtwo","Mew","Chikorita","Bayleef","Meganium","Cyndaquil","Quilava","Typhlosion","Totodile","Croconaw","Feraligatr","Sentret","Furret","Hoothoot","Noctowl","Ledyba","Ledian","Spinarak","Ariados","Crobat","Chinchou","Lanturn","Pichu","Cleffa","Igglybuff","Togepi","Togetic","Natu","Xatu","Mareep","Flaaffy","Ampharos","Bellossom","Marill","Azumarill","Sudowoodo","Politoed","Hoppip","Skiploom","Jumpluff","Aipom","Sunkern","Sunflora","Yanma","Wooper","Quagsire","Espeon","Umbreon","Murkrow","Slowking","Misdreavus","Unown","Wobbuffet","Girafarig","Pineco","Forretress","Dunsparce","Gligar","Steelix","Snubbull","Granbull","Qwilfish","Scizor","Shuckle","Heracross","Sneasel","Teddiursa","Ursaring","Slugma","Magcargo","Swinub","Piloswine","Corsola","Remoraid","Octillery","Delibird","Mantine","Skarmory","Houndour","Houndoom","Kingdra","Phanpy","Donphan","Porygon2","Stantler","Smeargle","Tyrogue","Hitmontop","Smoochum","Elekid","Magby","Miltank","Blissey","Raikou","Entei","Suicune","Larvitar","Pupitar","Tyranitar","Lugia","Ho-Oh","Celebi","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","Treecko","Grovyle","Sceptile","Torchic","Combusken","Blaziken","Mudkip","Marshtomp","Swampert","Poochyena","Mightyena","Zigzagoon","Linoone","Wurmple","Silcoon","Beautifly","Cascoon","Dustox","Lotad","Lombre","Ludicolo","Seedot","Nuzleaf","Shiftry","Nincada","Ninjask","Shedinja","Taillow","Swellow","Shroomish","Breloom","Spinda","Wingull","Pelipper","Surskit","Masquerain","Wailmer","Wailord","Skitty","Delcatty","Kecleon","Baltoy","Claydol","Nosepass","Torkoal","Sableye","Barboach","Whiscash","Luvdisc","Corphish","Crawdaunt","Feebas","Milotic","Carvanha","Sharpedo","Trapinch","Vibrava","Flygon","Makuhita","Hariyama","Electrike","Manectric","Numel","Camerupt","Spheal","Sealeo","Walrein","Cacnea","Cacturne","Snorunt","Glalie","Lunatone","Solrock","Azurill","Spoink","Grumpig","Plusle","Minun","Mawile","Meditite","Medicham","Swablu","Altaria","Wynaut","Duskull","Dusclops","Roselia","Slakoth","Vigoroth","Slaking","Gulpin","Swalot","Tropius","Whismur","Loudred","Exploud","Clamperl","Huntail","Gorebyss","Absol","Shuppet","Banette","Seviper","Zangoose","Relicanth","Aron","Lairon","Aggron","Castform","Volbeat","Illumise","Lileep","Cradily","Anorith","Armaldo","Ralts","Kirlia","Gardevoir","Bagon","Shelgon","Salamence","Beldum","Metang","Metagross","Regirock","Regice","Registeel","Kyogre","Groudon","Rayquaza","Latias","Latios","Jirachi","Deoxys","Chimecho","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","Turtwig","Grotle","Torterra","Chimchar","Monferno","Infernape","Piplup","Prinplup","Empoleon","Starly","Staravia","Staraptor","Bidoof","Bibarel","Kricketot","Kricketune","Shinx","Luxio","Luxray","Budew","Roserade","Cranidos","Rampardos","Shieldon","Bastiodon","Burmy","Wormadam","Mothim","Combee","Vespiquen","Pachirisu","Buizel","Floatzel","Cherubi","Cherrim","Shellos","Gastrodon","Ambipom","Drifloon","Drifblim","Buneary","Lopunny","Mismagius","Honchkrow","Glameow","Purugly","Chingling","Stunky","Skuntank","Bronzor","Bronzong","Bonsly","Mime Jr.","Happiny","Chatot","Spiritomb","Gible","Gabite","Garchomp","Munchlax","Riolu","Lucario","Hippopotas","Hippowdon","Skorupi","Drapion","Croagunk","Toxicroak","Carnivine","Finneon","Lumineon","Mantyke","Snover","Abomasnow","Weavile","Magnezone","Lickilicky","Rhyperior","Tangrowth","Electivire","Magmortar","Togekiss","Yanmega","Leafeon","Glaceon","Gliscor","Mamoswine","Porygon-Z","Gallade","Probopass","Dusknoir","Froslass","Rotom","Uxie","Mesprit","Azelf","Dialga","Palkia","Heatran","Regigigas","Giratina","Cresselia","Phione","Manaphy","Darkrai","Shaymin","Arceus","Victini","Snivy","Servine","Serperior","Tepig","Pignite","Emboar","Oshawott","Dewott","Samurott","Patrat","Watchog","Lillipup","Herdier","Stoutland","Purrloin","Liepard","Pansage","Simisage","Pansear","Simisear","Panpour","Simipour","Munna","Musharna","Pidove","Tranquill","Unfezant","Blitzle","Zebstrika","Roggenrola","Boldore","Gigalith","Woobat","Swoobat","Drilbur","Excadrill","Audino","Timburr","Gurdurr","Conkeldurr","Tympole","Palpitoad","Seismitoad","Throh","Sawk","Sewaddle","Swadloon","Leavanny","Venipede","Whirlipede","Scolipede","Cottonee","Whimsicott","Petilil","Lilligant","Basculin","Sandile","Krokorok","Krookodile","Darumaka","Darmanitan","Maractus","Dwebble","Crustle","Scraggy","Scrafty","Sigilyph","Yamask","Cofagrigus","Tirtouga","Carracosta","Archen","Archeops","Trubbish","Garbodor","Zorua","Zoroark","Minccino","Cinccino","Gothita","Gothorita","Gothitelle","Solosis","Duosion","Reuniclus","Ducklett","Swanna","Vanillite","Vanillish","Vanilluxe","Deerling","Sawsbuck","Emolga","Karrablast","Escavalier","Foongus","Amoonguss","Frillish","Jellicent","Alomomola","Joltik","Galvantula","Ferroseed","Ferrothorn","Klink","Klang","Klinklang","Tynamo","Eelektrik","Eelektross","Elgyem","Beheeyem","Litwick","Lampent","Chandelure","Axew","Fraxure","Haxorus","Cubchoo","Beartic","Cryogonal","Shelmet","Accelgor","Stunfisk","Mienfoo","Mienshao","Druddigon","Golett","Golurk","Pawniard","Bisharp","Bouffalant","Rufflet","Braviary","Vullaby","Mandibuzz","Heatmor","Durant","Deino","Zweilous","Hydreigon","Larvesta","Volcarona","Cobalion","Terrakion","Virizion","Tornadus","Thundurus","Reshiram","Zekrom","Landorus","Kyurem","Keldeo","Meloetta","Genesect","Unfezant","Frillish","Jellicent","Klawf","Burmy","Burmy","Wormadam-Sandy","Wormadam-Trash","Shellos","Gastrodon","Rotom-Heat","Rotom-Wash","Rotom-Frost","Rotom-Fan","Rotom-Mow","Giratina-Origin","Shaymin-Sky","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","Basculin-Blue-Striped","Darmanitan-Zen","Deerling","Deerling","Deerling","Sawsbuck","Sawsbuck","Sawsbuck","Hippopotas","Hippowdon","Meloetta-Pirouette","Ting-Lu","Chien-Pao","Wo-Chien","Chi-Yu","-----","Kyurem-Black","Kyurem-White","Tornadus-Therian","Thundurus-Therian","Landorus-Therian","-----","Chespin","Quilladin","Chesnaught","Fennekin","Braixen","Delphox","Froakie","Frogadier","Greninja","Bunnelby","Diggersby","Fletchling","Fletchinder","Talonflame","Scatterbug","Spewpa","Vivillon","Litleo","Pyroar","Flabébé","Floette","Florges","Skiddo","Gogoat","Pancham","Pangoro","Furfrou","Espurr","Meowstic","Honedge","Doublade","Aegislash","Spritzee","Aromatisse","Swirlix","Slurpuff","Inkay","Malamar","Binacle","Barbaracle","Skrelp","Dragalge","Clauncher","Clawitzer","Helioptile","Heliolisk","Tyrunt","Tyrantrum","Amaura","Aurorus","Sylveon","Hawlucha","Dedenne","Carbink","Goomy","Sliggoo","Goodra","Klefki","Phantump","Trevenant","Pumpkaboo-Small","Gourgeist-Small","Bergmite","Avalugg","Noibat","Noivern","Xerneas","Yveltal","Zygarde","Diancie","Hoopa","Hoopa-Unbound","Volcanion","Pyroar","Meowstic-F","Aegislash-Blade","-----","Varoom","Revavroom","Zygarde-10%","Zygarde-Complete","Greninja-Ash","Tinkatink","Tinkatuff","Tinkaton","Pawmi","Pawmo","Pawmot","Lechonk","Oinkologne","Floette-Eternal","Oinkologne-F","Gimmighoul","Gimmighoul-Roaming","Gholdengo","Pumpkaboo-Super","Pumpkaboo-Large","Pumpkaboo","Gourgeist-Super","Gourgeist-Large","Gourgeist","Greavard","Houndstone","Tadbulb","Bellibolt","Finizen","Palafin","Palafin-Hero","Noibat-Sevii","Noivern-Sevii","Farigiraf","Venusaur-Mega","Charizard-Mega-X","Charizard-Mega-Y","Blastoise-Mega","Beedrill-Mega","Pidgeot-Mega","Alakazam-Mega","Slowbro-Mega","Gengar-Mega","Kangaskhan-Mega","Pinsir-Mega","Gyarados-Mega","Aerodactyl-Mega","Mewtwo-Mega-X","Mewtwo-Mega-Y","Ampharos-Mega","Steelix-Mega","Scizor-Mega","Heracross-Mega","Houndoom-Mega","Tyranitar-Mega","Sceptile-Mega","Blaziken-Mega","Swampert-Mega","Gardevoir-Mega","Sableye-Mega","Mawile-Mega","Aggron-Mega","Medicham-Mega","Manectric-Mega","Sharpedo-Mega","Camerupt-Mega","Altaria-Mega","Banette-Mega","Absol-Mega","Glalie-Mega","Salamence-Mega","Metagross-Mega","Latias-Mega","Latios-Mega","Groudon-Primal","Kyogre-Primal","Rayquaza-Mega","Lopunny-Mega","Garchomp-Mega","Lucario-Mega","Abomasnow-Mega","Gallade-Mega","Audino-Mega","Diancie-Mega","Dialga-Primal","-----","Sprigatito","Floragato","Meowscarada","Fuecoco","Crocalor","Skeledirge","Quaxly","Quaxwell","Quaquaval","Wooper-Paldea","Clodsire","Wiglett","Wugtrio","Ceruledge","Armarouge","Kingambit","Annihilape","Charcadet","Rowlet","Dartrix","Decidueye","Litten","Torracat","Incineroar","Popplio","Brionne","Primarina","Pikipek","Trumbeak","Toucannon","Yungoos","Gumshoos","Grubbin","Charjabug","Vikavolt","Crabrawler","Crabominable","Oricorio","Cutiefly","Ribombee","Rockruff","Lycanroc","Wishiwashi","Mareanie","Toxapex","Mudbray","Mudsdale","Dewpider","Araquanid","Fomantis","Lurantis","Morelull","Shiinotic","Salandit","Salazzle","Stufful","Bewear","Bounsweet","Steenee","Tsareena","Comfey","Oranguru","Passimian","Wimpod","Golisopod","Sandygast","Palossand","Pyukumuku","Type: Null","Silvally","Minior-Meteor","Komala","Turtonator","Togedemaru","Mimikyu","Bruxish","Drampa","Dhelmise","Jangmo-o","Hakamo-o","Kommo-o","Tapu Koko","Tapu Lele","Tapu Bulu","Tapu Fini","Cosmog","Cosmoem","Solgaleo","Lunala","Nihilego","Buzzwole","Pheromosa","Xurkitree","Celesteela","Kartana","Guzzlord","Necrozma","Magearna","Marshadow","Rattata-Alola","Raticate-Alola","Raichu-Alola","Sandshrew-Alola","Sandslash-Alola","Vulpix-Alola","Ninetales-Alola","Diglett-Alola","Dugtrio-Alola","Meowth-Alola","Persian-Alola","Geodude-Alola","Graveler-Alola","Golem-Alola","Grimer-Alola","Muk-Alola","-----","Exeggutor-Alola","-----","Marowak-Alola","Deoxys-Attack","Deoxys-Defense","Deoxys-Speed","Oricorio-Pom-Pom","Oricorio-Pa'u","Oricorio-Sensu","Lycanroc-Midnight","Wishiwashi-School","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","-----","Minior","-----","-----","-----","-----","-----","-----","-----","-----","Poipole","Naganadel","Stakataka","Blacephalon","Zeraora","Necrozma-Dusk-Mane","Necrozma-Dawn-Wings","Necrozma-Ultra","Lycanroc-Dusk","Meltan","Melmetal","Pikachu-Surfing","Pikachu-Flying","-----","Pikachu-Libre","Pikachu-Pop-Star","Pikachu-Rock-Star","Pikachu-Belle","Pikachu-PhD","-----","-----","-----","-----","-----","-----","-----","Dudunsparce","Cyclizar","Grookey","Thwackey","Rillaboom","Scorbunny","Raboot","Cinderace","Sobble","Drizzile","Inteleon","Skwovet","Greedent","Rookidee","Corvisquire","Corviknight","Blipbug","Dottler","Orbeetle","Nickit","Thievul","Gossifleur","Eldegoss","Wooloo","Dubwool","Chewtle","Drednaw","Yamper","Boltund","Rolycoly","Carkol","Coalossal","Applin","Flapple","Appletun","Silicobra","Sandaconda","Cramorant","Arrokuda","Barraskewda","Toxel","Toxtricity","Sizzlipede","Centiskorch","Clobbopus","Grapploct","Sinistea","Polteageist","Hatenna","Hattrem","Hatterene","Impidimp","Morgrem","Grimmsnarl","Obstagoon","Perrserker","Cursola","Sirfetch’d","Mr. Rime","Runerigus","Milcery","Alcremie","Falinks","Pincurchin","Snom","Frosmoth","Stonjourner","Eiscue","Indeedee","Morpeko","Cufant","Copperajah","Dracozolt","Arctozolt","Dracovish","Arctovish","Duraludon","Dreepy","Drakloak","Dragapult","Zacian","Zamazenta","Eternatus","Kubfu","Urshifu","Zarude","Lokix-Sevii","Calyrex","Regieleki","Regidrago","-----","-----","Toxtricity-Low-Key","Koraidon","Miraidon","Frigibax","Arctibax","Baxcalibur","Toedscool","Toedscruel","Nymble-Sevii","Eiscue-Noice","Indeedee-F","-----","Zacian-Crowned","Zamazenta-Crowned","Eternatus-Eternamax","Urshifu-Rapid-Strike","Meowth-Galar","Ponyta-Galar","Rapidash-Galar","Slowpoke-Galar","Slowbro-Galar","Farfetch’d-Galar","-----","Weezing-Galar","Mr. Mime-Galar","Articuno-Galar","Zapdos-Galar","Moltres-Galar","Slowking-Galar","Corsola-Galar","Zigzagoon-Galar","Linoone-Galar","-----","Darumaka-Galar","Darmanitan-Galar","Darmanitan-Galar-Zen","Yamask-Galar","Stunfisk-Galar","Iron Thorns","Iron Bundle","Iron Valiant","Butterfree-Mega","Tauros-Paldea-Combat","Tauros-Paldea-Aqua","Machamp-Mega","Great Tusk","Kingler-Mega","Lapras-Mega","Tauros-Paldea-Blaze","Snorlax-Mega","Garbodor-Mega","Brute Bonnet","Sandy Shocks","Scream Tail","Flutter Mane","Iron Moth","Orbeetle-Mega","Drednaw-Mega","Coalossal-Mega","Flapple-Mega","Appletun-Mega","Sandaconda-Mega","Toxtricity-Mega","Slither Wing","Centiskorch-Mega","Roaring Moon","Iron Treads","Alcremie-Mega","Copperajah-Mega","Duraludon-Mega","Iron Hands","Iron Jugulis","Calyrex-Ice","Calyrex-Shadow","Spectrier","Glastrier","Basculegion","Braviary-Hisui","Wyrdeer","Growlithe-Hisui","Arcanine-Hisui","Kleavor","Blitzle-Sevii","Zebstrika-Sevii","Doduo-Sevii","Dodrio-Sevii","Teddiursa-Sevii","Ursaring-Sevii","Zorua-Hisui","Zoroark-Hisui","Carnivine-Sevii","Mantyke-Sevii","Mantine-Sevii","Feebas-Sevii","Milotic-Sevii","Clauncher-Sevii","Clawitzer-Sevii","Sizzlipede-Sevii","Centiskorch-Sevii","Centiskorch-Sevii-Mega","Wishiwashi-Sevii","Wishiwashi-Sevii-School","Dhelmise-Sevii","Voltorb-Hisui","Electrode-Hisui","Sliggoo-Hisui","Goodra-Hisui","Typhlosion-Hisui","Samurott-Hisui","Decidueye-Hisui","Ursaluna","Lilligant-Hisui","Sneasel-Hisui","Sneasler","Basculegion-F","Qwilfish-Hisui","Overqwil","Avalugg-Hisui","Dialga-Origin","Palkia-Origin","Enamorus","Enamorus-Therian","Tarountula","Spidops","Nymble","Lokix","Rellor","Rabsca","Flittle","Espathra","Dondozo","Veluza","Smoliv","Dolliv","Arboliva","Capsakid","Scovillain","Orthworm","Tandemaus","Maushold","Cetoddle","Cetitan","Tatsugiri","Wattrel","Kilowattrel","Bombirdier","Squawkabilly","Flamigo","Nacli","Naclstack","Garganacl","Glimmet","Glimmora","Shroodle","Grafaiai","Fidough","Dachsbun","Maschiff","Mabosstiff","Bramblin","Brambleghast","Iron Leaves","Walking Wake","Squawkabilly-White","Ursaluna-Bloodmoon","Ogerpon","Ogerpon-Wellspring","Ogerpon-Hearthflame","Ogerpon-Cornerstone","Poltchageist","Sinistcha","Dipplin","Fezandipiti","Munkidori","Okidogi","Raging Bolt","Iron Crown","Archaludon","Terapagos","Hydrapple","Pecharunt","Iron Boulder","Gouging Fire","Chillet","","",""],"moves":["(No Move)","Pound","Karate Chop","Double Slap","Comet Punch","Mega Punch","Pay Day","Fire Punch","Ice Punch","Thunder Punch","Scratch","Vise Grip","(No Move)","Razor Wind","Swords Dance","Cut","Gust","Wing Attack","Whirlwind","Fly","Bind","Slam","Vine Whip","Stomp","Double Kick","Mega Kick","Jump Kick","Rolling Kick","Sand Attack","Headbutt","Horn Attack","Fury Attack","(No Move)","Tackle","Body Slam","Wrap","Take Down","Thrash","Double-Edge","Tail Whip","Poison Sting","Twineedle","Pin Missile","Leer","Bite","Growl","Roar","Sing","Supersonic","Sonic Boom","Disable","Acid","Ember","Flamethrower","Mist","Water Gun","Hydro Pump","Surf","Ice Beam","Blizzard","Psybeam","Bubble Beam","Aurora Beam","Hyper Beam","Peck","Drill Peck","Submission","Low Kick","Counter","Seismic Toss","Strength","Absorb","Mega Drain","Leech Seed","Growth","Razor Leaf","Solar Beam","Poison Powder","Stun Spore","Sleep Powder","Petal Dance","String Shot","Dragon Rage","Fire Spin","Thunder Shock","Thunderbolt","Thunder Wave","Thunder","Rock Throw","Earthquake","Soul Robbery","Dig","Toxic","Confusion","Psychic","Hypnosis","Meditate","Agility","Quick Attack","Rage","Teleport","Night Shade","Mimic","Screech","(No Move)","Recover","Harden","(No Move)","Smokescreen","Confuse Ray","Withdraw","Defense Curl","Barrier","Light Screen","Haze","Reflect","Focus Energy","Bide","Metronome","Mirror Move","Self-Destruct","Egg Bomb","Lick","Smog","Sludge","Bone Club","Fire Blast","Waterfall","Clamp","Swift","Skull Bash","Spike Cannon","Constrict","Amnesia","(No Move)","Soft-Boiled","High Jump Kick","Glare","Dream Eater","Poison Gas","(No Move)","Leech Life","Lovely Kiss","Sky Attack","Transform","Bubble","Dizzy Punch","Spore","Flash","Psywave","Splash","Acid Armor","Crabhammer","Explosion","Fury Swipes","Bonemerang","Rest","Rock Slide","Hyper Fang","Sharpen","Dark Hole","Tri Attack","Super Fang","Slash","Substitute","(No Move)","Sketch","Triple Kick","Thief","Spider Web","Mind Reader","Nightmare","Flame Wheel","Snore","Curse","Flail","(No Move)","Aeroblast","Cotton Spore","Reversal","Spite","Powder Snow","Protect","Mach Punch","Scary Face","Feint Attack","Sweet Kiss","Belly Drum","Sludge Bomb","Mud-Slap","Octazooka","Spikes","Zap Cannon","Foresight","Destiny Bond","Perish Song","Icy Wind","Detect","Bone Rush","Lock-On","Outrage","Sandstorm","Giga Drain","Endure","Charm","Rollout","False Swipe","Swagger","Milk Drink","Spark","Fury Cutter","Steel Wing","Mean Look","Attract","Sleep Talk","Heal Bell","Return","Present","Frustration","Safeguard","Pain Split","Sacred Fire","Magnitude","Dynamic Punch","Megahorn","Dragon Breath","(No Move)","Encore","Pursuit","Rapid Spin","Sweet Scent","Iron Tail","Metal Claw","Vital Throw","Morning Sun","Synthesis","Moonlight","Hidden Power","Cross Chop","Twister","Rain Dance","Sunny Day","Crunch","Mirror Coat","Psych Up","Extreme Speed","Ancient Power","Shadow Ball","Future Sight","Rock Smash","Whirlpool","Beat Up","Fake Out","Uproar","Stockpile","Spit Up","Swallow","Heat Wave","Snowscape","Torment","Flatter","Will-O-Wisp","Memento","Facade","Focus Punch","Smelling Salts","Follow Me","Nature Power","Charge","Taunt","Helping Hand","Trick","Role Play","Wish","Assist","Ingrain","Superpower","Magic Coat","Recycle","Revenge","Brick Break","Yawn","Knock Off","Endeavor","Eruption","Skill Swap","Imprison","Refresh","Grudge","Snatch","Secret Power","Dive","Arm Thrust","Camouflage","Tail Glow","Luster Purge","Mist Ball","Feather Dance","Teeter Dance","Blaze Kick","Mud Sport","Ice Ball","Needle Arm","Slack Off","Hyper Voice","Poison Fang","Crush Claw","Blast Burn","Hydro Cannon","Meteor Mash","Astonish","Weather Ball","Aromatherapy","Fake Tears","Air Cutter","Overheat","Odor Sleuth","Rock Tomb","Silver Wind","Metal Sound","Grass Whistle","Tickle","Cosmic Power","Water Spout","Signal Beam","Shadow Punch","Extrasensory","Sky Uppercut","Sand Tomb","(No Move)","Muddy Water","Bullet Seed","Aerial Ace","Icicle Spear","Iron Defense","Block","Howl","Dragon Claw","Frenzy Plant","Bulk Up","Bounce","Mud Shot","Poison Tail","Covet","Volt Tackle","Magical Leaf","Water Sport","Calm Mind","Leaf Blade","Dragon Dance","Rock Blast","Shock Wave","Water Pulse","Doom Desire","Psycho Boost","(No Move)","Air Slash","Aqua Jet","Aqua Tail","Aura Sphere","Avalanche","Brave Bird","Bug Buzz","Bullet Punch","Charge Beam","Close Combat","Cross Poison","Dark Pulse","Discharge","Draco Meteor","Dragon Pulse","Drain Punch","Earth Power","Energy Ball","Focus Blast","Force Palm","Giga Impact","Grass Knot","Gunk Shot","Hammer Arm","Head Smash","Ice Shard","Iron Head","Lava Plume","Magnet Bomb","Mud Bomb","Nasty Plot","Night Slash","Ominous Wind","Power Gem","Power Whip","Psycho Cut","Rock Climb","Rock Polish","Rock Wrecker","Roost","Seed Bomb","Shadow Claw","Shadow Sneak","Vacuum Wave","X-Scissor","Zen Headbutt","Switcheroo","Drill Run","Bulldoze","Electroweb","Flame Charge","Frost Breath","Heart Stamp","Hone Claws","Horn Leech","Coil","Hurricane","Icicle Crash","Work Up","Quiver Dance","Leaf Tornado","Low Sweep","Snarl","Struggle Bug","Steamroller","Storm Throw","Venoshock","Wild Charge","Poison Jab","Acid Spray","Fiery Dance","Clear Smog","Leaf Storm","Stone Edge","Payback","Fire Fang","Ice Fang","Thunder Fang","Flare Blitz","Inferno","Hex","Dual Chop","Double Hit","Cotton Guard","Acrobatics","Flame Burst","U-turn","Volt Switch","Dragon Tail","Circle Throw","Mirror Shot","Wood Hammer","Heal Pulse","Flash Cannon","Bug Bite","Pluck","Shell Smash","Rage Powder","Wake-Up Slap","Razor Shell","Copycat","Miracle Eye","Sucker Punch","Scald","Brine","Fairy Wind","Baby-Doll Eyes","Play Rough","Moonblast","Draining Kiss","Dazzling Gleam","Disarming Voice","Stealth Rock","Toxic Spikes","Healing Wish","Lunar Dance","Tailwind","Boomburst","Incinerate","Worry Seed","Gastro Acid","Geomancy","Flower Shield","Rototiller","Shift Gear","Sticky Web","Stored Power","Acupressure","Punishment","Assurance","Dragon Rush","Dark Void","Feint","Phantom Force","Petal Blizzard","Play Nice","Roar of Time","Spacial Rend","Magma Storm","Final Gambit","Shadow Force","Nuzzle","Retaliate","(No Move)","Judgment","Freeze-Dry","Psyshock","Round","Tail Slap","Gear Grind","Natural Gift","Chip Away","Smack Down","Hyperspace Hole","Gyro Ball","Hyperspace Fury","Attack Order","Defend Order","Heal Order","Captivate","Defog","Origin Pulse","Precipice Blades","Guard Swap","Steam Eruption","Metal Burst","Me First","Power Swap","Power Trick","Psycho Shift","Wring Out","King's Shield","Psystrike","Autotomize","Diamond Storm","Sludge Wave","Heavy Slam","Synchronoise","Electro Ball","Foul Play","Entrainment","Night Daze","Echoed Voice","Land's Wrath","Oblivion Wing","Heart Swap","Aqua Fang","Sacred Sword","Heat Crash","Head Charge","Techno Blast","Relic Song","Secret Sword","Glaciate","Bolt Strike","Blue Flare","Freeze Shock","Ice Burn","V-create","Fusion Flare","Fusion Bolt","Fell Stinger","Noble Roar","Dragon Ascent","Parting Shot","Topsy-Turvy","(No Move)","Chatter","Confide","Water Shuriken","Mystical Fire","Spiky Shield","Eerie Impulse","(No Move)","Infestation","Power-Up Punch","Thousand Arrows","Thousand Waves","Parabolic Charge","Searing Shot","Seed Flare","Accelerock","Anchor Shot","Aurora Veil","Baneful Bunker","Beak Blast","Brutal Swing","Burn Up","Clanging Scales","Darkest Lariat","Dragon Hammer","Fire Lash","First Impression","Fleur Cannon","Floral Healing","Gear Up","High Horsepower","Ice Hammer","Laser Focus","Leafage","Liquidation","Lunge","Moongeist Beam","Multi-Attack","Nature's Madness","Pollen Puff","Power Trip","Prismatic Laser","Psychic Fangs","Purify","Revelation Dance","Shadow Bone","Shell Trap","Shore Up","Smart Strike","Solar Blade","Sparkling Aria","Spectral Thief","Speed Swap","Spirit Shackle","Spotlight","Stomping Tantrum","Strength Sap","Sunsteel Strike","Tearful Look","Throat Chop","Toxic Thread","Trop Kick","Zing Zap","Electric Terrain","Grassy Terrain","Misty Terrain","Psychic Terrain","(No Move)","(No Move)","(No Move)","Trick Room","Magic Room","Wonder Room","Crafty Shield","Mat Block","Quick Guard","Wide Guard","Aqua Ring","Aromatic Mist","Belch","Bestow","Fling","Flying Press","Gravity","Guard Split","Heal Block","Ion Deluge","Lucky Chant","Magnet Rise","Magnetic Flux","Powder","Power Split","Reflect Type","Simple Beam","Soak","(No Move)","Trick-or-Treat","Venom Drench","Forest's Curse","Mind Blown","Photon Geyser","Plasma Fists","Electrify","Embargo","Fairy Lock","Light of Ruin","Trump Card","After You","(No Move)","Quash","Happy Hour","Double Iron Bash","Last Resort","Sky Drop","Celebrate","(No Move)","Dynamax Cannon","Snipe Shot","Jaw Lock","Stuff Cheeks","No Retreat","Tar Shot","Magic Powder","Dragon Darts","Teatime","Octolock","Bolt Beak","Fishious Rend","Court Change","Clangorous Soul","Body Press","Decorate","Drum Beating","Snap Trap","Pyro Ball","Behemoth Blade","Behemoth Bash","Aura Wheel","Breaking Swipe","Branch Poke","Overdrive","Apple Acid","Grav Apple","Spirit Break","Strange Steam","Life Dew","Obstruct","False Surrender","Meteor Assault","Eternabeam","Steel Beam","Expanding Force","Steel Roller","Scale Shot","Meteor Beam","Shell Side Arm","Misty Explosion","Grassy Glide","Rising Voltage","Terrain Pulse","Skitter Smack","(No Move)","(No Move)","Poltergeist","(No Move)","Coaching","Flip Turn","Triple Axel","Dual Wingbeat","Scorching Sands","Jungle Healing","Wicked Blow","Surging Strikes","Freezing Glare","Thunderous Kick","Fiery Wrath","Thunder Cage","Dragon Energy","Astral Barrage","Glacial Lance","Forbidden Spell","Zippy Zap","Sappy Seed","Freezy Frost","Sparkly Swirl","Bouncy Bubble","Sonic Slash","Draco Barrage","Stone Axe","Headlong Rush","Victory Dance","Inferno Parade","Ceaseless Edge","Triple Arrows","Barb Barrage","Chloroblast","Bitter Malice","Esper Wing","Dire Claw","Mountain Gale","Psyshield Bash","Mystical Power","Wave Crash","Flower Trick","Torch Song","Aqua Step","Hyper Drill","Armor Cannon","Bitter Blade","Aqua Cutter","Rage Fist","Glaive Rush","Last Respects","Shed Tail","Jet Punch","Spin Out","Collision Course","Electro Drift","(No Move)","Gigaton Hammer","Raging Bull","Twin Beam","Kowtow Cleave","Double Shock","Trailblaze","Pounce","Make It Rain","Population Bomb","(No Move)","(No Move)","Silk Trap","Axe Kick","Lumina Crash","Ice Spinner","Salt Cure","Triple Dive","Mortal Spin","Fillet Away","Chilly Reception","(No Move)","Comeuppance","Tidy Up","Ruination","Psyblade","Hydro Steam","Bleakwind Storm","Wildbolt Storm","Sandsear Storm","Springtide Storm","Blood Moon","Matcha Gotcha","Ivy Cudgel","Electro Shot","Thunderclap","Tachyon Cutter","Psychic Noise","Upper Hand","Fickle Beam","Burning Bulwark","Placeholder","Mighty Cleave","Hard Press","Dragon Cheer","Alluring Voice","Temper Flare","Soupercell Slam","Malignant Chain","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Placeholder","Z-Move 1","Z-Move 2","Z-Move 3","Z-Move 4","Z-Move 5","Z-Move 6","Z-Move 7","Z-Move 8","Z-Move 9","Z-Move 10","Z-Move 11","Z-Move 12","Z-Move 13","Z-Move 14","Z-Move 15","Z-Move 16","Z-Move 17","Z-Move 18","Z-Move 19","Z-Move 20","Z-Move 21","Z-Move 22","Z-Move 23","Z-Move 24","Z-Move 25","Z-Move 26","Z-Move 27","Z-Move 28","Z-Move 29","Z-Move 30","Z-Move 31","Z-Move 32","Z-Move 33","Z-Move 34","Z-Move 35","Z-Move 36","Z-Move 37","Z-Move 38","Z-Move 39","Z-Move 40","Z-Move 41","Z-Move 42","Z-Move 43","Z-Move 44","Z-Move 45","Z-Move 46","Z-Move 47","Z-Move 48","Z-Move 49","Z-Move 50","Z-Move 51","Z-Move 52","Z-Move 53","Guard","Strike","Strike","Knuckle","Knuckle","Airstream","Airstream","Ooze","Ooze","Quake","Quake","Rockfall","Rockfall","Flutterby","Flutterby","Phantasm","Phantasm","Steelspike","Steelspike","Flare","Flare","Geyser","Geyser","Overgrowth","Overgrowth","Lightning","Lightning","Mindstorm","Mindstorm","Hailstorm","Hailstorm","Wyrmwind","Wyrmwind","Darkness","Darkness","Starfall","Starfall","Vine Lash","Vine Lash","Wildfire","Wildfire","Cannonade","Cannonade","Befuddle","Befuddle","Voltcrash","Voltcrash","Goldrush","Goldrush","Chistrike","Chistrike","Terror","Terror","Foamburst","Foamburst","Resonance","Resonance","Cuddle","Cuddle","Replenish","Replenish","Malodor","Malodor","Meltdown","Meltdown","Drum Solo","Drum Solo","Fireball","Fireball","Hydrosnipe","Hydrosnipe","Windrage","Windrage","Gravitas","Gravitas","Stonesurge","Stonesurge","Volcalith","Volcalith","Tartness","Tartness","Sweetness","Sweetness","Sandblast","Sandblast","Stunshock","Stunshock","Centiferno","Centiferno","Smite","Smite","Snooze","Snooze","Finale","Finale","Steelsurge","Steelsurge","Depletion","Depletion","One Blow","One Blow","Rapid Flow","Rapid Flow"],"abilitiesBySpecies":{"Poltchageist":["Hospitality",null,"Heatproof"],"Sinistcha":["Hospitality",null,"Heatproof"],"Okidogi":["Toxic Chain",null,"Guard Dog"],"Munkidori":["Toxic Chain",null,"Frisk"],"Fezandipiti":["Toxic Chain",null,"Technician"],"Ogerpon":["Defiant",null,null],"Archaludon":["Stamina","Sturdy","Stalwart"],"Hydrapple":["Supersweet Syrup","Regenerator","Sticky Hold"],"Gouging Fire":["Protosynthesis",null,null],"Raging Bolt":["Protosynthesis",null,null],"Iron Boulder":["Quark Drive",null,null],"Iron Crown":["Quark Drive",null,null],"Terapagos":["Tera Shift",null,null],"Pecharunt":["Poison Puppeteer",null,null],"Chillet":["Refrigerate",null,null],"Bulbasaur":["Overgrow",null,"Chlorophyll"],"Ivysaur":["Overgrow",null,"Chlorophyll"],"Venusaur":["Overgrow",null,"Chlorophyll"],"Venusaur-Gmax":["Overgrow",null,"Chlorophyll"],"Venusaur-Mega":["Thick Fat",null,null],"Charmander":["Blaze",null,"Solar Power"],"Charmeleon":["Blaze",null,"Solar Power"],"Charizard":["Blaze",null,"Solar Power"],"Charizard-Gmax":["Blaze",null,"Solar Power"],"Charizard-Mega-X":["Tough Claws",null,null],"Charizard-Mega-Y":["Drought",null,null],"Squirtle":["Torrent",null,"Rain Dish"],"Wartortle":["Torrent",null,"Rain Dish"],"Blastoise":["Torrent",null,"Rain Dish"],"Blastoise-Gmax":["Torrent",null,"Rain Dish"],"Blastoise-Mega":["Mega Launcher",null,null],"Caterpie":["Shield Dust",null,"Run Away"],"Metapod":["Shed Skin",null,null],"Butterfree":["Compound Eyes",null,"Tinted Lens"],"Butterfree-Gmax":["Compound Eyes",null,"Tinted Lens"],"Butterfree-Mega":["Compound Eyes",null,null],"Weedle":["Shield Dust",null,"Run Away"],"Kakuna":["Shed Skin",null,null],"Beedrill":["Swarm",null,"Sniper"],"Beedrill-Mega":["Adaptability",null,null],"Pidgey":["Frisk",null,"No Guard"],"Pidgeotto":["Frisk",null,"No Guard"],"Pidgeot":["Frisk",null,"No Guard"],"Pidgeot-Mega":["No Guard",null,null],"Rattata":["Run Away","Guts","Hustle"],"Rattata-Alola":["Gluttony","Hustle","Thick Fat"],"Raticate":["Run Away","Guts","Hustle"],"Raticate-Alola":["Gluttony","Hustle","Thick Fat"],"Raticate-Alola-Totem":["Thick Fat",null,null],"Spearow":["Frisk","Technician","Sniper"],"Fearow":["Frisk","Technician","Sniper"],"Ekans":["Intimidate","Shed Skin","Corrosion"],"Arbok":["Intimidate","Shed Skin","Strong Jaw"],"Pikachu":["Static",null,"Lightning Rod"],"Pikachu-Alola":["Static",null,"Lightning Rod"],"Pikachu-Belle":["Lightning Rod",null,null],"Pikachu-Cosplay":["Lightning Rod",null,null],"Pikachu-Flying":["Static",null,"Lightning Rod"],"Pikachu-Gmax":["Static",null,"Lightning Rod"],"Pikachu-Hoenn":["Static",null,"Lightning Rod"],"Pikachu-Kalos":["Static",null,"Lightning Rod"],"Pikachu-Libre":["Lightning Rod",null,null],"Pikachu-Original":["Static",null,"Lightning Rod"],"Pikachu-Partner":["Static",null,"Lightning Rod"],"Pikachu-PhD":["Lightning Rod",null,null],"Pikachu-Pop-Star":["Lightning Rod",null,null],"Pikachu-Rock-Star":["Lightning Rod",null,null],"Pikachu-Sinnoh":["Static",null,"Lightning Rod"],"Pikachu-Starter":["Static",null,"Lightning Rod"],"Pikachu-Surfing":["Static",null,"Lightning Rod"],"Pikachu-Unova":["Static",null,"Lightning Rod"],"Pikachu-World":["Static",null,"Lightning Rod"],"Raichu":["Static",null,"Lightning Rod"],"Raichu-Alola":["Surge Surfer",null,null],"Sandshrew":["Sand Veil",null,"Sand Rush"],"Sandshrew-Alola":["Slush Rush",null,"Snow Cloak"],"Sandslash":["Sand Veil",null,"Sand Rush"],"Sandslash-Alola":["Slush Rush",null,"Ice Scales"],"Nidoran-F":["Poison Touch","Rivalry","Hustle"],"Nidorina":["Poison Touch","Rivalry","Hustle"],"Nidoqueen":["Poison Touch","Rivalry","Sheer Force"],"Nidoran-M":["Poison Touch","Rivalry","Hustle"],"Nidorino":["Poison Touch","Rivalry","Hustle"],"Nidoking":["Poison Touch","Rivalry","Sheer Force"],"Clefairy":["Cute Charm","Magic Guard","Friend Guard"],"Clefable":["Cute Charm","Magic Guard","Unaware"],"Vulpix":["Flash Fire",null,"Drought"],"Vulpix-Alola":["Snow Cloak",null,"Snow Warning"],"Ninetales":["Flash Fire",null,"Drought"],"Ninetales-Alola":["Snow Cloak","Serene Grace","Snow Warning"],"Jigglypuff":["Cute Charm","Competitive","Friend Guard"],"Wigglytuff":["Sheer Force","Competitive","Frisk"],"Zubat":["Infiltrator","Sniper","Corrosion"],"Golbat":["Infiltrator","Sniper","Corrosion"],"Oddish":["Chlorophyll",null,"Run Away"],"Gloom":["Chlorophyll",null,"Stench"],"Vileplume":["Chlorophyll",null,"Effect Spore"],"Paras":["Effect Spore","Dry Skin","Damp"],"Parasect":["Effect Spore","Dry Skin","Damp"],"Venonat":["Compound Eyes","Tinted Lens","Run Away"],"Venomoth":["Shield Dust","Tinted Lens","Wonder Skin"],"Diglett":["Sand Veil","Arena Trap","Sand Force"],"Diglett-Alola":["Sand Veil","Tangling Hair","Sand Force"],"Dugtrio":["Sand Veil","Arena Trap","Sand Force"],"Dugtrio-Alola":["Sand Veil","Tangling Hair","Sand Force"],"Meowth":["Pickup","Technician","Feline Prowess"],"Meowth-Alola":["Pickup","Technician","Feline Prowess"],"Meowth-Galar":["Pickup","Tough Claws","Unnerve"],"Meowth-Gmax":["Pickup","Technician","Unnerve"],"Persian":["Limber","Technician","Feline Prowess"],"Persian-Alola":["Fur Coat","Technician","Feline Prowess"],"Psyduck":["Damp","Cloud Nine","Swift Swim"],"Golduck":["Swift Swim","Cloud Nine","Neuroforce"],"Mankey":["Vital Spirit","Anger Point","Defiant"],"Primeape":["Vital Spirit","Anger Point","Defiant"],"Growlithe":["Intimidate","Flash Fire","Justified"],"Growlithe-Hisui":["Intimidate","Flash Fire","Rock Head"],"Arcanine":["Intimidate","Flash Fire","Justified"],"Arcanine-Hisui":["Intimidate","Flash Fire","Rock Head"],"Poliwag":["Water Absorb","Damp","Swift Swim"],"Poliwhirl":["Water Absorb","Damp","Swift Swim"],"Poliwrath":["Water Absorb","Damp","Swift Swim"],"Abra":["Synchronize","Inner Focus","Magic Guard"],"Kadabra":["Synchronize","Inner Focus","Magic Guard"],"Alakazam":["Synchronize","Inner Focus","Magic Guard"],"Alakazam-Mega":["Trace",null,null],"Machop":["Guts","No Guard","Steadfast"],"Machoke":["Guts","No Guard","Steadfast"],"Machamp":["Guts","No Guard","Steadfast"],"Machamp-Gmax":["Guts","No Guard","Steadfast"],"Machamp-Mega":["ORAORAORAORA",null,null],"Bellsprout":["Chlorophyll",null,"Gluttony"],"Weepinbell":["Chlorophyll",null,"Gluttony"],"Victreebel":["Chlorophyll",null,"Gluttony"],"Tentacool":["Clear Body","Liquid Ooze","Rain Dish"],"Tentacruel":["Clear Body","Liquid Ooze","Rain Dish"],"Geodude":["Rock Head","Sturdy","Sand Veil"],"Geodude-Alola":["Rock Head","Sturdy","Galvanize"],"Graveler":["Rock Head","Sturdy","Sand Veil"],"Graveler-Alola":["Rock Head","Sturdy","Galvanize"],"Golem":["Rock Head","Sturdy","Sand Veil"],"Golem-Alola":["Rock Head","Magnet Pull","Galvanize"],"Ponyta":["Run Away","Flash Fire","Flame Body"],"Ponyta-Galar":["Immunity",null,"Flash Fire"],"Rapidash":["Reckless","Flash Fire","Blazing Soul"],"Rapidash-Galar":["Immunity",null,"Flash Fire"],"Slowpoke":["Oblivious","Own Tempo","Regenerator"],"Slowpoke-Galar":["Gluttony","Own Tempo","Regenerator"],"Slowbro":["Oblivious","Own Tempo","Regenerator"],"Slowbro-Galar":["Quick Draw","Own Tempo","Regenerator"],"Slowbro-Mega":["Regenerator","Regenerator","Shell Armor"],"Magnemite":["Magnet Pull","Sturdy","Analytic"],"Magneton":["Magnet Pull","Sturdy","Analytic"],"Farfetch’d":["Frisk","Inner Focus","Sharpness"],"Farfetch’d-Galar":["Steadfast",null,"Scrappy"],"Doduo":["Run Away","Early Bird",null],"Doduo-Sevii":["Rock Head","Early Bird","Anger Point"],"Dodrio":["Rock Head","Early Bird",null],"Dodrio-Sevii":["Rock Head","Early Bird","Anger Point"],"Seel":["Thick Fat","Hydration","Ice Body"],"Dewgong":["Thick Fat","Ice Scales","Ice Body"],"Grimer":["Stench","Sticky Hold","Poison Touch"],"Grimer-Alola":["Poison Touch","Gluttony","Power of Alchemy"],"Muk":["Regenerator","Sticky Hold","Poison Touch"],"Muk-Alola":["Poison Touch","Gluttony","Power of Alchemy"],"Shellder":["Shell Armor","Skill Link","Overcoat"],"Cloyster":["Shell Armor","Skill Link","Overcoat"],"Gastly":["Levitate",null,null],"Haunter":["Levitate",null,null],"Gengar":["Levitate",null,null],"Gengar-Gmax":["Levitate",null,null],"Gengar-Mega":["Shadow Tag",null,null],"Onix":["Rock Head","Sturdy","Weak Armor"],"Drowzee":["Insomnia","Forewarn","Psychic Surge"],"Hypno":["Insomnia","Forewarn","Psychic Surge"],"Krabby":["Hyper Cutter","Shell Armor","Sheer Force"],"Kingler":["Hyper Cutter","Shell Armor","Sheer Force"],"Kingler-Gmax":["Hyper Cutter","Shell Armor","Sheer Force"],"Kingler-Mega":["Tough Claws",null,null],"Voltorb":["Soundproof","Static","Galvanize"],"Voltorb-Hisui":["Soundproof","Static","Reckless"],"Electrode":["Soundproof","Static","Galvanize"],"Electrode-Hisui":["Soundproof","Static","Reckless"],"Exeggcute":["Chlorophyll",null,"Harvest"],"Exeggutor":["Chlorophyll",null,"Harvest"],"Exeggutor-Alola":["Chlorophyll",null,"Harvest"],"Cubone":["Rock Head","Battle Armor","Bone Zone"],"Marowak":["Rock Head","Battle Armor","Bone Zone"],"Marowak-Alola":["Lightning Rod","Rock Head","Bone Zone"],"Marowak-Alola-Totem":["Bone Zone",null,null],"Hitmonlee":["Unburden","Reckless","Striker"],"Hitmonchan":["Frisk","Iron Fist","Inner Focus"],"Lickitung":["Own Tempo","Oblivious","Cloud Nine"],"Koffing":["Levitate","Neutralizing Gas",null],"Weezing":["Levitate","Neutralizing Gas",null],"Weezing-Galar":["Levitate","Neutralizing Gas","Misty Surge"],"Rhyhorn":["Lightning Rod","Rock Head","Reckless"],"Rhydon":["Lightning Rod","Rock Head","Reckless"],"Chansey":["Natural Cure","Serene Grace",null],"Tangela":["Chlorophyll","Leaf Guard","Regenerator"],"Kangaskhan":["Early Bird","Scrappy","Inner Focus"],"Kangaskhan-Mega":["Parental Bond",null,null],"Horsea":["Swift Swim","Sniper","Damp"],"Seadra":["Poison Touch","Sniper","Damp"],"Goldeen":["Lightning Rod","Water Veil","Rain Dish"],"Seaking":["Lightning Rod","Water Veil","Rain Dish"],"Staryu":["Illuminate","Natural Cure","Analytic"],"Starmie":["Illuminate","Natural Cure","Analytic"],"Mr. Mime":["Soundproof","Filter","Misty Surge"],"Mr. Mime-Galar":["Vital Spirit","Screen Cleaner","Ice Body"],"Scyther":["Swarm","Technician","Steadfast"],"Jynx":["Dry Skin","Forewarn","Dry Skin"],"Electabuzz":["Static",null,"Vital Spirit"],"Magmar":["Flame Body","Magma Armor","Vital Spirit"],"Pinsir":["Hyper Cutter","Mold Breaker","Moxie"],"Pinsir-Mega":["Aerilate",null,null],"Tauros":["Intimidate","Anger Point","Sheer Force"],"Tauros-Paldea-Aqua":["Intimidate","Anger Point","Gluttony"],"Tauros-Paldea-Blaze":["Intimidate","Anger Point","Gluttony"],"Tauros-Paldea-Combat":["Intimidate","Anger Point","Sheer Force"],"Magikarp":["Swift Swim",null,"Hydration"],"Gyarados":["Intimidate",null,"Moxie"],"Gyarados-Mega":["Mold Breaker",null,null],"Lapras":["Water Absorb","Hydration","Hydration"],"Lapras-Gmax":["Water Absorb","Hydration","Hydration"],"Lapras-Mega":["Liquid Voice",null,null],"Ditto":["Limber",null,"Imposter"],"Eevee":["Run Away","Adaptability",null],"Eevee-Gmax":["Run Away","Adaptability","Anticipation"],"Eevee-Starter":["Run Away","Adaptability","Anticipation"],"Vaporeon":["Water Absorb",null,"Hydration"],"Jolteon":["Volt Absorb",null,"Quick Feet"],"Flareon":["Flash Fire",null,"Toxic Boost"],"Porygon":["Trace","Download","Analytic"],"Omanyte":["Swift Swim","Shell Armor","Weak Armor"],"Omastar":["Swift Swim","Shell Armor","Weak Armor"],"Kabuto":["Weak Armor","Battle Armor","Swift Swim"],"Kabutops":["Sharpness",null,"Swift Swim"],"Aerodactyl":["Rock Head","Pressure","Unnerve"],"Aerodactyl-Mega":["Tough Claws",null,null],"Snorlax":["Immunity","Thick Fat","Gluttony"],"Snorlax-Gmax":["Immunity","Thick Fat","Gluttony"],"Snorlax-Mega":["Thick Fat",null,null],"Articuno":["Pressure",null,"Shield Dust"],"Articuno-Galar":["Competitive",null,null],"Zapdos":["Pressure",null,"Static"],"Zapdos-Galar":["Defiant",null,null],"Moltres":["Pressure",null,"Flame Body"],"Moltres-Galar":["Berserk",null,null],"Dratini":["Shed Skin",null,"Marvel Scale"],"Dragonair":["Shed Skin",null,"Marvel Scale"],"Dragonite":["Inner Focus",null,"Multiscale"],"Mewtwo":["Pressure",null,"Unnerve"],"Mewtwo-Mega-X":["Steadfast",null,null],"Mewtwo-Mega-Y":["Insomnia",null,null],"Mew":["Synchronize",null,null],"Chikorita":["Overgrow",null,"Leaf Guard"],"Bayleef":["Overgrow",null,"Leaf Guard"],"Meganium":["Overgrow",null,"Triage"],"Cyndaquil":["Blaze",null,"Flash Fire"],"Quilava":["Blaze",null,"Flash Fire"],"Typhlosion":["Flash Fire",null,"Blazing Soul"],"Typhlosion-Hisui":["Blaze",null,"Flash Fire"],"Totodile":["Sheer Force",null,"Strong Jaw"],"Croconaw":["Sheer Force",null,"Strong Jaw"],"Feraligatr":["Sheer Force",null,"Strong Jaw"],"Sentret":["Run Away","Frisk",null],"Furret":["Adaptability","Frisk",null],"Hoothoot":["Tinted Lens","Frisk","Insomnia"],"Noctowl":["Tinted Lens","Frisk","Insomnia"],"Ledyba":["Swarm","Early Bird",null],"Ledian":["Swarm","Iron Fist",null],"Spinarak":["Swarm","Insomnia","Sniper"],"Ariados":["Swarm","No Guard","Sniper"],"Crobat":["Infiltrator","Sniper","Corrosion"],"Chinchou":["Volt Absorb","Illuminate","Water Absorb"],"Lanturn":["Volt Absorb","Illuminate","Water Absorb"],"Pichu":["Static",null,"Lightning Rod"],"Pichu-Spiky-eared":["Static",null,null],"Cleffa":["Cute Charm","Magic Guard","Friend Guard"],"Igglybuff":["Cute Charm","Competitive","Friend Guard"],"Togepi":["Hustle","Serene Grace","Super Luck"],"Togetic":["Hustle","Serene Grace","Super Luck"],"Natu":["Synchronize","Early Bird","Magic Bounce"],"Xatu":["Synchronize","Early Bird","Magic Bounce"],"Mareep":["Static",null,"Plus"],"Flaaffy":["Static",null,"Plus"],"Ampharos":["Static",null,"Plus"],"Ampharos-Mega":["Thick Fat",null,"Mold Breaker"],"Bellossom":["Chlorophyll",null,null],"Marill":["Thick Fat","Huge Power","Sap Sipper"],"Azumarill":["Thick Fat","Huge Power","Sap Sipper"],"Sudowoodo":["Sturdy","Rock Head",null],"Politoed":["Water Absorb","Damp","Drizzle"],"Hoppip":["Chlorophyll","Leaf Guard","Infiltrator"],"Skiploom":["Chlorophyll","Leaf Guard","Infiltrator"],"Jumpluff":["Chlorophyll","Leaf Guard","Aerilate"],"Aipom":["Run Away","Pickup","Skill Link"],"Sunkern":["Chlorophyll","Solar Power","Early Bird"],"Sunflora":["Chlorophyll","Solar Power","Early Bird"],"Yanma":["Speed Boost","Compound Eyes","Frisk"],"Wooper":["Damp","Water Absorb","Unaware"],"Wooper-Paldea":["Poison Touch","Water Absorb","Unaware"],"Quagsire":["Damp","Water Absorb","Unaware"],"Espeon":["Synchronize",null,"Magic Bounce"],"Umbreon":["Synchronize",null,"Inner Focus"],"Murkrow":["Insomnia","Super Luck","Prankster"],"Slowking":["Oblivious","Own Tempo","Regenerator"],"Slowking-Galar":["Oblivious","Own Tempo","Regenerator"],"Misdreavus":["Levitate",null,null],"Unown":["Levitate",null,null],"Wobbuffet":["Shadow Tag",null,"Telepathy"],"Girafarig":["Sap Sipper","Early Bird","Inner Focus"],"Pineco":["Sturdy",null,"Overcoat"],"Forretress":["Sturdy",null,"Overcoat"],"Dunsparce":["Serene Grace","Run Away",null],"Gligar":["Hyper Cutter","Sand Veil","Immunity"],"Steelix":["Rock Head","Sturdy","Sheer Force"],"Steelix-Mega":["Heatproof",null,null],"Snubbull":["Intimidate","Strong Jaw","Defiant"],"Granbull":["Intimidate","Strong Jaw","Bull Rush"],"Qwilfish":["Toxic Debris","Swift Swim","Intimidate"],"Qwilfish-Hisui":["Poison Touch","Swift Swim","Intimidate"],"Scizor":["Swarm","Technician",null],"Scizor-Mega":["Technician",null,null],"Shuckle":["Sturdy","Solid Rock","Contrary"],"Heracross":["Swarm","Guts","Moxie"],"Heracross-Mega":["Skill Link",null,null],"Sneasel":["Inner Focus","Frisk","Infiltrator"],"Sneasel-Hisui":["Inner Focus","Frisk","Poison Touch"],"Teddiursa":["Pickup","Quick Feet","Unnerve"],"Teddiursa-Sevii":["Pickup","Quick Feet","Cursed Body"],"Ursaring":["Guts","Quick Feet","Unnerve"],"Ursaring-Sevii":["Guts","Quick Feet","Cursed Body"],"Slugma":["Magma Armor","Flame Body","Weak Armor"],"Magcargo":["Simple","Flame Body","Weak Armor"],"Swinub":["Oblivious","Snow Cloak","Thick Fat"],"Piloswine":["Oblivious","Snow Cloak","Thick Fat"],"Corsola":["Hustle","Natural Cure","Regenerator"],"Corsola-Galar":["Weak Armor","Unburden","Cursed Body"],"Remoraid":["Hustle","Sniper","Skill Link"],"Octillery":["Mega Launcher","Sniper","Skill Link"],"Delibird":["Vital Spirit","Hustle","Refrigerate"],"Mantine":["Swift Swim","Water Absorb","Water Veil"],"Mantine-Sevii":["Static","Storm Drain","Hydration"],"Skarmory":["Frisk","Sturdy","Weak Armor"],"Houndour":["Early Bird","Flash Fire","Unnerve"],"Houndoom":["Early Bird","Flash Fire","Unnerve"],"Houndoom-Mega":["Dark Aura","Solar Power","Dark Aura"],"Kingdra":["Swift Swim","Sniper","Damp"],"Phanpy":["Pickup",null,"Sand Veil"],"Donphan":["Sturdy",null,"Technician"],"Porygon2":["Trace","Download","Analytic"],"Stantler":["Intimidate","Reckless","Sap Sipper"],"Smeargle":["Own Tempo","Technician",null],"Tyrogue":["Guts","Steadfast","Vital Spirit"],"Hitmontop":["Intimidate","Technician","Steadfast"],"Smoochum":["Oblivious","Forewarn","Hydration"],"Elekid":["Static",null,"Vital Spirit"],"Magby":["Flame Body","Magma Armor","Vital Spirit"],"Miltank":["Thick Fat","Scrappy","Sap Sipper"],"Blissey":["Natural Cure","Serene Grace",null],"Raikou":["Pressure",null,"Inner Focus"],"Entei":["Pressure",null,"Inner Focus"],"Suicune":["Pressure",null,"Inner Focus"],"Larvitar":["Guts",null,"Sand Veil"],"Pupitar":["Shed Skin",null,null],"Tyranitar":["Sand Stream",null,"Unnerve"],"Tyranitar-Mega":["Sand Stream",null,null],"Lugia":["Pressure",null,"Multiscale"],"Ho-Oh":["Pressure","Regenerator","Pheonix Down"],"Celebi":["Natural Cure",null,null],"Treecko":["Overgrow",null,"Unburden"],"Grovyle":["Overgrow",null,"Unburden"],"Sceptile":["Overgrow",null,"Unburden"],"Sceptile-Mega":["Technician",null,null],"Torchic":["Early Bird",null,"Speed Boost"],"Combusken":["Striker",null,"Speed Boost"],"Blaziken":["Striker",null,"Speed Boost"],"Blaziken-Mega":["Speed Boost",null,null],"Mudkip":["Torrent",null,"Damp"],"Marshtomp":["Torrent",null,"Damp"],"Swampert":["Torrent",null,"Damp"],"Swampert-Mega":["Swift Swim",null,null],"Poochyena":["Run Away","Quick Feet","Moxie"],"Mightyena":["Intimidate","Strong Jaw","Moxie"],"Zigzagoon":["Pickup","Gluttony","Quick Feet"],"Zigzagoon-Galar":["Pickup","Gluttony","Quick Feet"],"Linoone":["Pickup","Gluttony","Quick Feet"],"Linoone-Galar":["Pickup","Gluttony","Quick Feet"],"Wurmple":["Shield Dust",null,"Run Away"],"Silcoon":["Shed Skin",null,null],"Beautifly":["Swarm",null,"Rivalry"],"Cascoon":["Shed Skin",null,null],"Dustox":["Shield Dust",null,"Compound Eyes"],"Lotad":["Swift Swim","Rain Dish","Own Tempo"],"Lombre":["Swift Swim","Rain Dish","Own Tempo"],"Ludicolo":["Swift Swim","Rain Dish","Own Tempo"],"Seedot":["Chlorophyll","Early Bird","Infiltrator"],"Nuzleaf":["Chlorophyll","Early Bird","Infiltrator"],"Shiftry":["Chlorophyll","Wind Rider","Infiltrator"],"Taillow":["Guts",null,"Scrappy"],"Swellow":["Guts",null,"Aerilate"],"Wingull":["Frisk","Rain Dish","Hydration"],"Pelipper":["Frisk","Rain Dish","Drizzle"],"Ralts":["Synchronize","Trace","Telepathy"],"Kirlia":["Synchronize","Trace","Telepathy"],"Gardevoir":["Synchronize","Trace","Telepathy"],"Gardevoir-Mega":["Pixilate",null,null],"Surskit":["Swift Swim",null,"Rain Dish"],"Masquerain":["Intimidate",null,"Unnerve"],"Shroomish":["Effect Spore","Poison Heal","Quick Feet"],"Breloom":["Effect Spore","Poison Heal","Technician"],"Slakoth":["Truant",null,null],"Vigoroth":["Vital Spirit",null,null],"Slaking":["Truant",null,null],"Nincada":["Compound Eyes",null,"Run Away"],"Ninjask":["Speed Boost",null,"Infiltrator"],"Shedinja":["Wonder Guard",null,null],"Whismur":["Soundproof","Oblivious","Scrappy"],"Loudred":["Soundproof","Oblivious","Punk Rock"],"Exploud":["Soundproof","Scrappy","Punk Rock"],"Makuhita":["Thick Fat","Guts","Sheer Force"],"Hariyama":["Thick Fat","Guts","Sheer Force"],"Azurill":["Thick Fat","Huge Power","Sap Sipper"],"Nosepass":["Sturdy","Magnet Pull","Sand Force"],"Skitty":["Cute Charm","Wonder Skin","Feline Prowess"],"Delcatty":["Cute Charm","Wonder Skin","Feline Prowess"],"Sableye":["Frisk","Stall","Prankster"],"Sableye-Mega":["Magic Bounce",null,null],"Mawile":["Hyper Cutter","Intimidate","Sheer Force"],"Mawile-Mega":["Huge Power",null,null],"Aron":["Sturdy","Rock Head","Heavy Metal"],"Lairon":["Sturdy","Rock Head","Heavy Metal"],"Aggron":["Sturdy","Rock Head","Heavy Metal"],"Aggron-Mega":["Filter",null,null],"Meditite":["Pure Power",null,"Telepathy"],"Medicham":["Pure Power",null,"Telepathy"],"Medicham-Mega":["Pure Power",null,null],"Electrike":["Static","Lightning Rod","Minus"],"Manectric":["Static","Lightning Rod","Intimidate"],"Manectric-Mega":["Intimidate",null,null],"Plusle":["Plus","Lightning Rod","Transistor"],"Minun":["Minus","Lightning Rod","Galvanize"],"Volbeat":["Prankster","Illuminate","Prankster"],"Illumise":["Oblivious","Tinted Lens","Prankster"],"Roselia":["Natural Cure","Poison Touch","Leaf Guard"],"Gulpin":["Liquid Ooze","Sticky Hold","Gluttony"],"Swalot":["Liquid Ooze","Sticky Hold","Magic Guard"],"Carvanha":["Rough Skin",null,"Speed Boost"],"Sharpedo":["Rough Skin",null,"Speed Boost"],"Sharpedo-Mega":["Strong Jaw",null,null],"Wailmer":["Water Veil","Oblivious","Pressure"],"Wailord":["Water Veil","Blubber Defense","Pressure"],"Numel":["Oblivious","Simple","Own Tempo"],"Camerupt":["Magma Armor","Solid Rock","Anger Point"],"Camerupt-Mega":["Sheer Force",null,null],"Torkoal":["White Smoke","Shell Armor","Drought"],"Spoink":["Thick Fat","Own Tempo","Gluttony"],"Grumpig":["Thick Fat","Own Tempo","Gluttony"],"Spinda":["Own Tempo",null,"Contrary"],"Trapinch":["Hyper Cutter","Arena Trap","Sheer Force"],"Vibrava":["Levitate","Compound Eyes","Tinted Lens"],"Flygon":["Levitate","Compound Eyes","Tinted Lens"],"Cacnea":["Sand Veil","Water Absorb","Sand Rush"],"Cacturne":["Sand Veil","Water Absorb","Sand Rush"],"Swablu":["Natural Cure",null,"Cloud Nine"],"Altaria":["Natural Cure",null,"Cloud Nine"],"Altaria-Mega":["Pixilate",null,null],"Zangoose":["Tough Claws",null,"Toxic Boost"],"Seviper":["Merciless","Shed Skin","Fatal Precision"],"Lunatone":["Levitate",null,null],"Solrock":["Levitate",null,null],"Barboach":["Oblivious",null,"Hydration"],"Whiscash":["Hydration",null,"Cash Splash"],"Corphish":["Hyper Cutter","Shell Armor","Adaptability"],"Crawdaunt":["Hyper Cutter","Shell Armor","Adaptability"],"Baltoy":["Levitate",null,null],"Claydol":["Levitate",null,null],"Lileep":["Suction Cups",null,"Storm Drain"],"Cradily":["Suction Cups",null,"Storm Drain"],"Anorith":["Battle Armor",null,"Swift Swim"],"Armaldo":["Battle Armor","Skill Link","Swift Swim"],"Feebas":["Swift Swim","Oblivious","Adaptability"],"Feebas-Sevii":["Swift Swim","Oblivious","Adaptability"],"Milotic":["Marvel Scale","Competitive","Cute Charm"],"Milotic-Sevii":["Marvel Scale","Competitive","Serene Grace"],"Castform":["Forecast",null,null],"Castform-Rainy":["Forecast",null,null],"Castform-Snowy":["Forecast",null,null],"Castform-Sunny":["Forecast",null,null],"Kecleon":["Protean",null,null],"Shuppet":["Insomnia","Frisk","Cursed Body"],"Banette":["Insomnia","Frisk","Cursed Body"],"Banette-Mega":["Prankster",null,null],"Duskull":["Levitate",null,"Frisk"],"Dusclops":["Pressure",null,"Frisk"],"Tropius":["Chlorophyll","Wind Rider","Harvest"],"Chimecho":["Levitate",null,null],"Absol":["Pressure","Super Luck","Justified"],"Absol-Mega":["Magic Bounce","Sharpness","Sharpness"],"Wynaut":["Shadow Tag",null,"Telepathy"],"Snorunt":["Inner Focus","Ice Body","Refrigerate"],"Glalie":["Inner Focus","Ice Body","Refrigerate"],"Glalie-Mega":["Refrigerate",null,null],"Spheal":["Thick Fat","Ice Body","Oblivious"],"Sealeo":["Thick Fat","Ice Body","Oblivious"],"Walrein":["Thick Fat","Ice Body","Fur Coat"],"Clamperl":["Shell Armor",null,"Hydration"],"Huntail":["Intimidate",null,"Defiant"],"Gorebyss":["Dazzling",null,"Regenerator"],"Relicanth":["Swift Swim","Rock Head","Sturdy"],"Luvdisc":["Swift Swim",null,"Soul-Heart"],"Bagon":["Rock Head",null,"Sheer Force"],"Shelgon":["Rock Head",null,"Overcoat"],"Salamence":["Intimidate",null,"Moxie"],"Salamence-Mega":["Aerilate",null,null],"Beldum":["Clear Body",null,"Magnet Pull"],"Metang":["Clear Body",null,"Tough Claws"],"Metagross":["Clear Body",null,"Tough Claws"],"Metagross-Mega":["Tough Claws",null,null],"Regirock":["Clear Body",null,"Solid Rock"],"Regice":["Clear Body",null,"Filter"],"Registeel":["Clear Body",null,null],"Latias":["Levitate",null,null],"Latias-Mega":["Levitate",null,null],"Latios":["Levitate",null,null],"Latios-Mega":["Levitate",null,null],"Kyogre":["Drizzle",null,null],"Kyogre-Primal":["Primordial Sea",null,null],"Groudon":["Drought",null,null],"Groudon-Primal":["Desolate Land",null,null],"Rayquaza":["Air Lock",null,null],"Rayquaza-Mega":["Delta Stream",null,null],"Jirachi":["Serene Grace",null,null],"Deoxys":["Pressure",null,null],"Deoxys-Attack":["Pressure",null,null],"Deoxys-Defense":["Pressure",null,null],"Deoxys-Speed":["Pressure",null,null],"Turtwig":["Overgrow","Self Sufficient","Rock Head"],"Grotle":["Overgrow","Self Sufficient","Rock Head"],"Torterra":["Overgrow","Self Sufficient","Rock Head"],"Chimchar":["Blaze",null,"Iron Fist"],"Monferno":["Blaze",null,"Iron Fist"],"Infernape":["Blaze",null,"Iron Fist"],"Piplup":["Torrent",null,"Defiant"],"Prinplup":["Torrent",null,"Defiant"],"Empoleon":["Torrent",null,"Competitive"],"Starly":["Frisk",null,"Reckless"],"Staravia":["Intimidate",null,"Reckless"],"Staraptor":["Intimidate",null,"Reckless"],"Bidoof":["Simple","Unaware",null],"Bibarel":["Simple","Unaware",null],"Kricketot":["Technician",null,null],"Kricketune":["Technician",null,null],"Shinx":["Rivalry","Intimidate","Guts"],"Luxio":["Rivalry","Intimidate","Guts"],"Luxray":["Rivalry","Intimidate","Guts"],"Budew":["Natural Cure","Poison Touch","Leaf Guard"],"Roserade":["Natural Cure","Poison Touch","Technician"],"Cranidos":["Mold Breaker",null,"Sheer Force"],"Rampardos":["Mold Breaker",null,"Sheer Force"],"Shieldon":["Sturdy",null,"Soundproof"],"Bastiodon":["Dauntless Shield",null,"Soundproof"],"Burmy":["Shed Skin",null,"Overcoat"],"Wormadam":["Overcoat",null,null],"Wormadam-Sandy":["Overcoat",null,null],"Wormadam-Trash":["Overcoat",null,null],"Mothim":["Swarm",null,"Tinted Lens"],"Combee":["Swarm",null,"Hustle"],"Vespiquen":["Queenly Majesty",null,"Unnerve"],"Pachirisu":["Prankster","Pickup","Volt Absorb"],"Buizel":["Water Veil",null,"Technician"],"Floatzel":["Water Veil",null,"Technician"],"Cherubi":["Chlorophyll",null,null],"Cherrim":["Flower Gift",null,null],"Cherrim-Sunshine":["Flower Gift",null,null],"Shellos":["Sticky Hold","Storm Drain","Sand Force"],"Gastrodon":["Sticky Hold","Storm Drain","Sand Force"],"Ambipom":["Technician","Pickup","Skill Link"],"Drifloon":["Aftermath","Unburden","Flare Boost"],"Drifblim":["Aftermath","Unburden","Flare Boost"],"Buneary":["Run Away",null,"Limber"],"Lopunny":["Cute Charm",null,"Limber"],"Lopunny-Mega":["Scrappy",null,null],"Mismagius":["Levitate",null,null],"Honchkrow":["Insomnia","Super Luck","Moxie"],"Glameow":["Limber","Own Tempo","Frisk"],"Purugly":["Thick Fat","Own Tempo","Defiant"],"Chingling":["Levitate",null,null],"Stunky":["Stench","Aftermath","Frisk"],"Skuntank":["Stench","Aftermath","Frisk"],"Bronzor":["Levitate","Heatproof","Heavy Metal"],"Bronzong":["Levitate","Heatproof","Heavy Metal"],"Bonsly":["Sturdy","Rock Head",null],"Mime Jr.":["Soundproof","Filter","Technician"],"Happiny":["Natural Cure","Serene Grace","Friend Guard"],"Chatot":["Frisk",null,"Frisk"],"Spiritomb":["Pressure",null,"Intimidate"],"Gible":["Sand Veil",null,"Rough Skin"],"Gabite":["Sand Veil",null,"Rough Skin"],"Garchomp":["Sand Veil",null,"Rough Skin"],"Garchomp-Mega":["Sand Force",null,null],"Munchlax":["Pickup","Thick Fat","Gluttony"],"Riolu":["Steadfast","Inner Focus","Prankster"],"Lucario":["Steadfast","Inner Focus","Justified"],"Lucario-Mega":["Adaptability",null,null],"Hippopotas":["Sand Stream",null,"Sand Force"],"Hippowdon":["Sand Stream",null,"Sand Force"],"Skorupi":["Battle Armor","Sniper","Frisk"],"Drapion":["Battle Armor","Sniper","Frisk"],"Croagunk":["Dry Skin",null,"Poison Touch"],"Toxicroak":["Dry Skin",null,"Poison Touch"],"Carnivine":["Levitate",null,null],"Carnivine-Sevii":["Levitate",null,null],"Finneon":["Swift Swim","Storm Drain","Water Veil"],"Lumineon":["Dazzling","Storm Drain","Water Veil"],"Mantyke":["Swift Swim","Water Absorb","Water Veil"],"Mantyke-Sevii":["Static","Storm Drain","Hydration"],"Snover":["Soundproof",null,"Soundproof"],"Abomasnow":["Snow Warning",null,"Soundproof"],"Abomasnow-Mega":["Slush Rush",null,null],"Weavile":["Pressure",null,"Infiltrator"],"Magnezone":["Magnet Pull","Sturdy","Analytic"],"Lickilicky":["Own Tempo","Unaware","Cloud Nine"],"Rhyperior":["Lightning Rod","Solid Rock","Reckless"],"Tangrowth":["Chlorophyll","Leaf Guard","Regenerator"],"Electivire":["Motor Drive","Vital Spirit","Iron Fist"],"Magmortar":["Flame Body","Quick Draw","Mega Launcher"],"Togekiss":["Hustle","Serene Grace","Super Luck"],"Yanmega":["Speed Boost","Tinted Lens","Frisk"],"Leafeon":["Leaf Guard","Sap Sipper","Chlorophyll"],"Glaceon":["Snow Cloak","Ice Body","Slush Rush"],"Gliscor":["Hyper Cutter","Sand Veil","Poison Heal"],"Mamoswine":["Oblivious","Snow Cloak","Thick Fat"],"Porygon-Z":["Adaptability","Download","Analytic"],"Gallade":["Steadfast","Sharpness","Justified"],"Gallade-Mega":["Sharpness",null,"Inner Focus"],"Probopass":["Sturdy","Magnet Pull","Levitate"],"Dusknoir":["Pressure",null,"Hustle"],"Froslass":["Snow Cloak",null,"Cursed Body"],"Rotom":["Levitate",null,null],"Rotom-Fan":["Motor Drive",null,null],"Rotom-Frost":["Levitate",null,null],"Rotom-Heat":["Levitate",null,null],"Rotom-Mow":["Levitate",null,null],"Rotom-Wash":["Levitate",null,null],"Uxie":["Levitate",null,null],"Mesprit":["Levitate",null,null],"Azelf":["Levitate",null,null],"Dialga":["Pressure",null,"Telepathy"],"Dialga-Origin":["Pressure",null,"Telepathy"],"Dialga-Primal":["Primal Armor",null,null],"Palkia":["Pressure",null,"Telepathy"],"Palkia-Origin":["Pressure",null,"Telepathy"],"Heatran":["Flash Fire",null,"Flame Body"],"Regigigas":["Slow Start",null,null],"Giratina":["Pressure",null,"Telepathy"],"Giratina-Origin":["Levitate",null,null],"Cresselia":["Levitate",null,null],"Phione":["Hydration",null,null],"Manaphy":["Hydration",null,null],"Darkrai":["Bad Dreams",null,null],"Shaymin":["Natural Cure",null,null],"Shaymin-Sky":["Serene Grace",null,null],"Arceus":["Multitype",null,null],"Arceus-Bug":["Multitype",null,null],"Arceus-Dark":["Multitype",null,null],"Arceus-Dragon":["Multitype",null,null],"Arceus-Electric":["Multitype",null,null],"Arceus-Fairy":["Multitype",null,null],"Arceus-Fighting":["Multitype",null,null],"Arceus-Fire":["Multitype",null,null],"Arceus-Flying":["Multitype",null,null],"Arceus-Ghost":["Multitype",null,null],"Arceus-Grass":["Multitype",null,null],"Arceus-Ground":["Multitype",null,null],"Arceus-Ice":["Multitype",null,null],"Arceus-Poison":["Multitype",null,null],"Arceus-Psychic":["Multitype",null,null],"Arceus-Rock":["Multitype",null,null],"Arceus-Steel":["Multitype",null,null],"Arceus-Water":["Multitype",null,null],"Victini":["Victory Star",null,null],"Snivy":["Overgrow",null,"Contrary"],"Servine":["Overgrow",null,"Contrary"],"Serperior":["Overgrow",null,"Contrary"],"Tepig":["Blaze",null,"Thick Fat"],"Pignite":["Blaze",null,"Thick Fat"],"Emboar":["Reckless",null,"Bull Rush"],"Oshawott":["Torrent","Shell Armor","Shell Armor"],"Dewott":["Torrent","Shell Armor","Shell Armor"],"Samurott":["Torrent","Shell Armor","Sharpness"],"Samurott-Hisui":["Torrent","Shell Armor","Sharpness"],"Patrat":["Analytic","No Guard","Frisk"],"Watchog":["Analytic","No Guard","Frisk"],"Lillipup":["Vital Spirit","Pickup","Run Away"],"Herdier":["Intimidate","Sand Rush","Scrappy"],"Stoutland":["Intimidate","Sand Rush","Scrappy"],"Purrloin":["Limber","Unburden","Prankster"],"Liepard":["Moxie","Unburden","Prankster"],"Pansage":["Gluttony",null,"Overgrow"],"Simisage":["Gluttony",null,"Sage Power"],"Pansear":["Gluttony",null,"Blaze"],"Simisear":["Gluttony",null,"Sage Power"],"Panpour":["Gluttony",null,"Torrent"],"Simipour":["Gluttony",null,"Sage Power"],"Munna":["Forewarn","Synchronize","Telepathy"],"Musharna":["Forewarn","Synchronize","Unaware"],"Pidove":["Frisk","Super Luck","Rivalry"],"Tranquill":["Frisk","Super Luck","Rivalry"],"Unfezant":["Frisk","Super Luck","Rivalry"],"Blitzle":["Lightning Rod","Flare Boost","Sap Sipper"],"Blitzle-Sevii":["Lightning Rod","Illuminate","Ice Body"],"Zebstrika":["Lightning Rod","Sap Sipper","Flare Boost"],"Zebstrika-Sevii":["Lightning Rod","Illuminate","Ice Body"],"Roggenrola":["Sturdy","Weak Armor","Sand Force"],"Boldore":["Sturdy","Weak Armor","Sand Force"],"Gigalith":["Sturdy","Sand Stream","Sand Force"],"Woobat":["Unaware",null,"Simple"],"Swoobat":["Unaware",null,"Simple"],"Drilbur":["Sand Rush","Sand Force","Mold Breaker"],"Excadrill":["Sand Rush","Sand Force","Mold Breaker"],"Audino":["Regenerator",null,null],"Audino-Mega":["Regenerator",null,null],"Timburr":["Guts","Sheer Force","Iron Fist"],"Gurdurr":["Guts","Sheer Force","Iron Fist"],"Conkeldurr":["Guts","Sheer Force","Iron Fist"],"Tympole":["Swift Swim","Hydration","Water Absorb"],"Palpitoad":["Swift Swim","Hydration","Water Absorb"],"Seismitoad":["Swift Swim","Poison Touch","Water Absorb"],"Throh":["Guts","Technician","Mold Breaker"],"Sawk":["Sturdy","Inner Focus","Contrary"],"Sewaddle":["Swarm","Chlorophyll","Overcoat"],"Swadloon":["Leaf Guard","Chlorophyll","Overcoat"],"Leavanny":["Swarm","Chlorophyll","Sharpness"],"Venipede":["Poison Touch","Swarm","Speed Boost"],"Whirlipede":["Poison Touch","Swarm","Speed Boost"],"Scolipede":["Poison Touch","Swarm","Speed Boost"],"Cottonee":["Prankster","Infiltrator","Chlorophyll"],"Whimsicott":["Prankster","Infiltrator","Chlorophyll"],"Petilil":["Chlorophyll","Own Tempo","Leaf Guard"],"Lilligant":["Chlorophyll","Own Tempo","Leaf Guard"],"Lilligant-Hisui":["Chlorophyll","Hustle","Leaf Guard"],"Basculin":["Reckless","Adaptability","Mold Breaker"],"Basculin-Blue-Striped":["Rock Head","Adaptability","Mold Breaker"],"Basculin-White-Striped":["Rattled","Adaptability","Mold Breaker"],"Sandile":["Intimidate","Moxie","Anger Point"],"Krokorok":["Intimidate","Moxie","Anger Point"],"Krookodile":["Intimidate","Moxie","Anger Point"],"Darumaka":["Hustle",null,"Inner Focus"],"Darumaka-Galar":["Hustle",null,"Inner Focus"],"Darmanitan":["Sheer Force",null,"Zen Mode"],"Darmanitan-Galar":["Gorilla Tactics",null,"Zen Mode"],"Darmanitan-Galar-Zen":["Zen Mode",null,null],"Darmanitan-Zen":["Zen Mode",null,null],"Maractus":["Water Absorb","Chlorophyll","Grassy Surge"],"Dwebble":["Sturdy","Shell Armor","Weak Armor"],"Crustle":["Sturdy","Shell Armor","Weak Armor"],"Scraggy":["Shed Skin","Intimidate","Moxie"],"Scrafty":["Shed Skin","Intimidate","Moxie"],"Sigilyph":["Wonder Skin","Magic Guard","Tinted Lens"],"Yamask":["Mummy",null,"Shadow Shield"],"Yamask-Galar":["Wandering Spirit",null,"Shadow Shield"],"Cofagrigus":["Mummy",null,"Shadow Shield"],"Tirtouga":["Solid Rock","Sturdy","Swift Swim"],"Carracosta":["Solid Rock","Sturdy","Swift Swim"],"Archen":["Defeatist",null,null],"Archeops":["Defeatist",null,null],"Trubbish":["Stench","Sticky Hold","Aftermath"],"Garbodor":["Gooey","Weak Armor","Aftermath"],"Garbodor-Gmax":["Stench","Weak Armor","Aftermath"],"Garbodor-Mega":["Parasitic Waste",null,null],"Zorua":["Illusion",null,null],"Zorua-Hisui":["Illusion",null,null],"Zoroark":["Illusion",null,null],"Zoroark-Hisui":["Illusion",null,null],"Minccino":["Cute Charm","Technician","Skill Link"],"Cinccino":["Cute Charm","Technician","Skill Link"],"Gothita":["Frisk","Competitive","Shadow Tag"],"Gothorita":["Frisk","Competitive","Shadow Tag"],"Gothitelle":["Frisk","Competitive","Shadow Tag"],"Solosis":["Overcoat","Magic Guard","Regenerator"],"Duosion":["Overcoat","Magic Guard","Regenerator"],"Reuniclus":["Overcoat","Magic Guard","Regenerator"],"Ducklett":["Frisk",null,"Hydration"],"Swanna":["Frisk",null,"No Guard"],"Vanillite":["Ice Body","Snow Cloak","Weak Armor"],"Vanillish":["Ice Body","Snow Cloak","Weak Armor"],"Vanilluxe":["Ice Body","Snow Warning","Weak Armor"],"Deerling":["Chlorophyll","Sap Sipper","Serene Grace"],"Sawsbuck":["Chlorophyll","Sap Sipper","Serene Grace"],"Emolga":["Motor Drive",null,"Lightning Rod"],"Karrablast":["Swarm","Shed Skin","No Guard"],"Escavalier":["Swarm","Shell Armor","Overcoat"],"Foongus":["Effect Spore",null,"Regenerator"],"Amoonguss":["Effect Spore",null,"Regenerator"],"Frillish":["Water Absorb","Cursed Body","Damp"],"Jellicent":["Water Absorb","Cursed Body","Water Bubble"],"Alomomola":["Hydration","Regenerator",null],"Joltik":["Compound Eyes","Unnerve","Swarm"],"Galvantula":["Compound Eyes","Unnerve","Swarm"],"Ferroseed":["Iron Barbs",null,null],"Ferrothorn":["Iron Barbs",null,null],"Klink":["Plus","Minus","Clear Body"],"Klang":["Plus","Minus","Clear Body"],"Klinklang":["Clear Body",null,"Steely Spirit"],"Tynamo":["Levitate",null,null],"Eelektrik":["Levitate",null,null],"Eelektross":["Levitate",null,"Fatal Precision"],"Elgyem":["Telepathy","Synchronize","Analytic"],"Beheeyem":["Telepathy","Synchronize","Analytic"],"Litwick":["Flash Fire","Flame Body","Shadow Tag"],"Lampent":["Flash Fire","Flame Body","Shadow Tag"],"Chandelure":["Flash Fire","Flame Body","Shadow Tag"],"Axew":["Rivalry","Mold Breaker","Unnerve"],"Fraxure":["Rivalry","Mold Breaker","Unnerve"],"Haxorus":["Rivalry","Mold Breaker","Unnerve"],"Cubchoo":["Snow Cloak","Slush Rush","Swift Swim"],"Beartic":["Snow Cloak","Slush Rush","Swift Swim"],"Cryogonal":["Levitate",null,null],"Shelmet":["Hydration","Shell Armor","Overcoat"],"Accelgor":["Hydration","Unburden","Sheer Force"],"Stunfisk":["Static","Water Absorb","Sand Veil"],"Stunfisk-Galar":["Filter",null,"Iron Barbs"],"Mienfoo":["Inner Focus","Regenerator","Reckless"],"Mienshao":["Inner Focus","Regenerator","Reckless"],"Druddigon":["Rough Skin","Sheer Force","Mold Breaker"],"Golett":["Iron Fist",null,"No Guard"],"Golurk":["Iron Fist",null,"No Guard"],"Pawniard":["Defiant","Inner Focus","Pressure"],"Bisharp":["Defiant","Inner Focus","Pressure"],"Bouffalant":["Reckless","Sap Sipper","Bull Rush"],"Rufflet":["Frisk","Sheer Force","Hustle"],"Braviary":["Frisk","Sheer Force","Defiant"],"Braviary-Hisui":["Frisk","Sheer Force","Tinted Lens"],"Vullaby":["Frisk","Overcoat","Weak Armor"],"Mandibuzz":["Frisk","Overcoat","Weak Armor"],"Heatmor":["Gluttony","Flash Fire","Fatal Precision"],"Durant":["Swarm","Hustle","Truant"],"Deino":["Hustle",null,null],"Zweilous":["Hustle",null,null],"Hydreigon":["Levitate",null,null],"Larvesta":["Flame Body",null,"Swarm"],"Volcarona":["Flame Body",null,"Swarm"],"Cobalion":["Justified",null,"Sharpness"],"Terrakion":["Justified",null,"Sharpness"],"Virizion":["Justified",null,"Sharpness"],"Tornadus":["Prankster",null,"Defiant"],"Tornadus-Therian":["Regenerator",null,null],"Thundurus":["Prankster",null,"Defiant"],"Thundurus-Therian":["Volt Absorb",null,null],"Reshiram":["Turboblaze",null,null],"Zekrom":["Teravolt",null,null],"Landorus":["Sand Force",null,"Sheer Force"],"Landorus-Therian":["Intimidate",null,null],"Kyurem":["Pressure",null,null],"Kyurem-Black":["Teravolt",null,null],"Kyurem-White":["Turboblaze",null,null],"Keldeo":["Justified",null,"Sharpness"],"Keldeo-Resolute":["Justified",null,"Sharpness"],"Meloetta":["Serene Grace",null,null],"Meloetta-Pirouette":["Serene Grace",null,null],"Genesect":["Download",null,null],"Genesect-Burn":["Download",null,null],"Genesect-Chill":["Download",null,null],"Genesect-Douse":["Download",null,null],"Genesect-Shock":["Download",null,null],"Chespin":["Bulletproof",null,"Iron Barbs"],"Quilladin":["Bulletproof",null,"Iron Barbs"],"Chesnaught":["Bulletproof",null,"Iron Barbs"],"Fennekin":["Blaze",null,"Magic Guard"],"Braixen":["Blaze",null,"Magic Guard"],"Delphox":["Blaze",null,"Magic Guard"],"Froakie":["Torrent",null,"Protean"],"Frogadier":["Torrent",null,"Protean"],"Greninja":["Torrent","Battle Bond","Protean"],"Greninja-Ash":["Battle Bond",null,null],"Greninja-Bond":["Battle Bond",null,null],"Bunnelby":["Pickup","Cheek Pouch","Huge Power"],"Diggersby":["Pickup","Cheek Pouch","Huge Power"],"Fletchling":["Frisk",null,"Gale Wings"],"Fletchinder":["Flame Body",null,"Gale Wings"],"Talonflame":["Flame Body",null,"Gale Wings"],"Scatterbug":["Shield Dust","Compound Eyes","Friend Guard"],"Spewpa":["Shed Skin",null,"Friend Guard"],"Vivillon":["Shield Dust","Compound Eyes","Friend Guard"],"Vivillon-Fancy":["Shield Dust","Compound Eyes","Friend Guard"],"Vivillon-Pokeball":["Shield Dust","Compound Eyes","Friend Guard"],"Litleo":["Rivalry","Unnerve","Moxie"],"Pyroar":["Rivalry","Unnerve","Adaptability"],"Flabébé":["Flower Veil","Natural Cure","Symbiosis"],"Floette":["Flower Veil","Natural Cure","Symbiosis"],"Floette-Eternal":["Flower Veil","Natural Cure","Symbiosis"],"Florges":["Flower Veil","Natural Cure","Symbiosis"],"Skiddo":["Sap Sipper",null,"Grass Pelt"],"Gogoat":["Sap Sipper",null,"Grass Pelt"],"Pancham":["Iron Fist","Mold Breaker","Scrappy"],"Pangoro":["Iron Fist","Mold Breaker","Scrappy"],"Furfrou":["Fur Coat",null,null],"Espurr":["Frisk","Own Tempo","Infiltrator"],"Meowstic":["Prankster","Feline Prowess","Infiltrator"],"Meowstic-F":["Competitive","Feline Prowess","Infiltrator"],"Honedge":["Sharpness",null,null],"Doublade":["Sharpness",null,null],"Aegislash":["Stance Change",null,null],"Aegislash-Blade":["Stance Change",null,null],"Spritzee":["Healer",null,"Aroma Veil"],"Aromatisse":["Fairy Aura",null,"Aroma Veil"],"Swirlix":["Sweet Veil",null,"Unburden"],"Slurpuff":["Sweet Veil",null,"Unburden"],"Inkay":["Contrary","Suction Cups","Infiltrator"],"Malamar":["Contrary","Suction Cups","Infiltrator"],"Binacle":["Tough Claws","Sniper","Infiltrator"],"Barbaracle":["Tough Claws","Sniper","Infiltrator"],"Skrelp":["Poison Touch",null,"Adaptability"],"Dragalge":["Poison Touch",null,"Adaptability"],"Clauncher":["Mega Launcher",null,null],"Clauncher-Sevii":["Mega Launcher",null,null],"Clawitzer":["Mega Launcher",null,null],"Clawitzer-Sevii":["Mega Launcher",null,null],"Helioptile":["Dry Skin","Sand Veil","Solar Power"],"Heliolisk":["Dry Skin","Sand Veil","Solar Power"],"Tyrunt":["Strong Jaw",null,"Sturdy"],"Tyrantrum":["Strong Jaw",null,"Rock Head"],"Amaura":["Refrigerate",null,"Snow Warning"],"Aurorus":["Refrigerate",null,"Snow Warning"],"Sylveon":["Cute Charm",null,"Pixilate"],"Hawlucha":["Limber","Unburden","Mold Breaker"],"Dedenne":["Cheek Pouch","Pickup","Electric Surge"],"Carbink":["Clear Body",null,"Sturdy"],"Goomy":["Sap Sipper","Hydration","Gooey"],"Sliggoo":["Sap Sipper","Hydration","Gooey"],"Sliggoo-Hisui":["Sap Sipper","Overcoat","Gooey"],"Goodra":["Sap Sipper","Hydration","Gooey"],"Goodra-Hisui":["Sap Sipper","Overcoat","Gooey"],"Klefki":["Prankster",null,"Magician"],"Phantump":["Natural Cure","Frisk","Harvest"],"Trevenant":["Natural Cure","Frisk","Harvest"],"Pumpkaboo":["Pickup","Frisk","Insomnia"],"Pumpkaboo-Large":["Pickup","Frisk","Insomnia"],"Pumpkaboo-Small":["Pickup","Frisk","Insomnia"],"Pumpkaboo-Super":["Pickup","Frisk","Insomnia"],"Gourgeist":["Pickup","Frisk","Flare Boost"],"Gourgeist-Large":["Pickup","Frisk","Flare Boost"],"Gourgeist-Small":["Pickup","Frisk","Flare Boost"],"Gourgeist-Super":["Pickup","Frisk","Flare Boost"],"Bergmite":["Own Tempo","Ice Body","Sturdy"],"Avalugg":["Filter","Ice Body","Sturdy"],"Avalugg-Hisui":["Strong Jaw","Sturdy","Technician"],"Noibat":["Frisk","Infiltrator","Telepathy"],"Noibat-Sevii":["Cursed Body","Sturdy","Levitate"],"Noivern":["Frisk","Infiltrator","Telepathy"],"Noivern-Sevii":["Cursed Body","Sturdy","Levitate"],"Xerneas":["Fairy Aura",null,null],"Xerneas-Neutral":["Fairy Aura",null,null],"Yveltal":["Dark Aura",null,null],"Zygarde":["Power Construct",null,null],"Zygarde-10%":["Inner Focus",null,null],"Zygarde-Complete":["Power Construct",null,null],"Diancie":["Clear Body",null,null],"Diancie-Mega":["Magic Bounce",null,null],"Hoopa":["Magician",null,null],"Hoopa-Unbound":["Magician",null,null],"Volcanion":["Water Absorb",null,null],"Rowlet":["Overgrow",null,"Long Reach"],"Dartrix":["Overgrow",null,"Long Reach"],"Decidueye":["Overgrow",null,"Tinted Lens"],"Decidueye-Hisui":["Overgrow","Striker","Quill Rush"],"Litten":["Blaze",null,"Intimidate"],"Torracat":["Blaze",null,"Intimidate"],"Incineroar":["Blaze",null,"Intimidate"],"Popplio":["Torrent",null,"Liquid Voice"],"Brionne":["Torrent",null,"Liquid Voice"],"Primarina":["Torrent",null,"Liquid Voice"],"Pikipek":["Frisk","Skill Link","Pickup"],"Trumbeak":["Frisk","Skill Link","Pickup"],"Toucannon":["Frisk","Skill Link","Sheer Force"],"Yungoos":["Stakeout","Strong Jaw","Adaptability"],"Gumshoos":["Stakeout","Strong Jaw","Adaptability"],"Gumshoos-Totem":["Adaptability",null,null],"Grubbin":["Swarm",null,null],"Charjabug":["Swarm",null,null],"Vikavolt":["Levitate",null,null],"Vikavolt-Totem":["Levitate",null,null],"Crabrawler":["Hyper Cutter","Iron Fist","Anger Point"],"Crabominable":["Hyper Cutter","Iron Fist","Anger Point"],"Oricorio":["Dancer",null,null],"Oricorio-Pa'u":["Dancer",null,null],"Oricorio-Pom-Pom":["Dancer",null,null],"Oricorio-Sensu":["Dancer",null,null],"Cutiefly":["Swarm","Shield Dust","Sweet Veil"],"Ribombee":["Swarm","Shield Dust","Sweet Veil"],"Ribombee-Totem":["Sweet Veil",null,null],"Rockruff":["Frisk","Vital Spirit","Steadfast"],"Lycanroc":["Frisk","Sand Rush","Steadfast"],"Lycanroc-Dusk":["Tough Claws",null,null],"Lycanroc-Midnight":["Frisk","Vital Spirit","No Guard"],"Wishiwashi":["Schooling",null,null],"Wishiwashi-School":["Schooling",null,null],"Wishiwashi-Sevii":["Schooling",null,null],"Wishiwashi-Sevii-School":["Schooling",null,null],"Mareanie":["Merciless","Limber","Regenerator"],"Toxapex":["Merciless","Limber","Regenerator"],"Mudbray":["Own Tempo","Stamina","Inner Focus"],"Mudsdale":["Striker","Stamina","Tangling Hair"],"Dewpider":["Water Bubble",null,"Water Absorb"],"Araquanid":["Water Bubble",null,"Water Absorb"],"Araquanid-Totem":["Water Bubble",null,null],"Fomantis":["Leaf Guard",null,"Contrary"],"Lurantis":["Leaf Guard",null,"Contrary"],"Lurantis-Totem":["Leaf Guard",null,null],"Morelull":["Effect Spore","Illuminate","Rain Dish"],"Shiinotic":["Effect Spore","Illuminate","Rain Dish"],"Salandit":["Corrosion",null,"Oblivious"],"Salazzle":["Corrosion",null,"Oblivious"],"Salazzle-Totem":["Corrosion",null,null],"Stufful":["Fluffy",null,"Cute Charm"],"Bewear":["Fluffy",null,"Unnerve"],"Bounsweet":["Leaf Guard","Oblivious","Sweet Veil"],"Steenee":["Leaf Guard","Oblivious","Sweet Veil"],"Tsareena":["Leaf Guard","Queenly Majesty","Striker"],"Comfey":["Flower Veil","Triage","Natural Cure"],"Oranguru":["Inner Focus","Telepathy","Sage Power"],"Passimian":["Receiver",null,"Defiant"],"Wimpod":["Wimp Out",null,null],"Golisopod":["Emergency Exit",null,null],"Sandygast":["Water Compaction",null,"Sand Veil"],"Palossand":["Water Compaction",null,"Sand Veil"],"Pyukumuku":["Innards Out",null,"Unaware"],"Type: Null":["Battle Armor",null,null],"Silvally":["Battle Armor",null,null],"Silvally-Bug":["Battle Armor",null,null],"Silvally-Dark":["Battle Armor",null,null],"Silvally-Dragon":["Battle Armor",null,null],"Silvally-Electric":["Battle Armor",null,null],"Silvally-Fairy":["Battle Armor",null,null],"Silvally-Fighting":["Battle Armor",null,null],"Silvally-Fire":["Battle Armor",null,null],"Silvally-Flying":["Battle Armor",null,null],"Silvally-Ghost":["Battle Armor",null,null],"Silvally-Grass":["Battle Armor",null,null],"Silvally-Ground":["Battle Armor",null,null],"Silvally-Ice":["Battle Armor",null,null],"Silvally-Poison":["Battle Armor",null,null],"Silvally-Psychic":["Battle Armor",null,null],"Silvally-Rock":["Battle Armor",null,null],"Silvally-Steel":["Battle Armor",null,null],"Silvally-Water":["Battle Armor",null,null],"Minior":["Shields Down",null,null],"Minior-Meteor":["Shields Down",null,null],"Komala":["Comatose",null,null],"Turtonator":["Shell Armor","Magma Armor","Dauntless Shield"],"Togedemaru":["Iron Barbs","Motor Drive","Sturdy"],"Togedemaru-Totem":["Sturdy",null,null],"Mimikyu":["Disguise",null,null],"Mimikyu-Busted":["Disguise",null,null],"Mimikyu-Busted-Totem":["Disguise",null,null],"Mimikyu-Totem":["Disguise",null,null],"Bruxish":["Dazzling","Strong Jaw","Wonder Skin"],"Drampa":["Berserk","Sap Sipper","Fatal Precision"],"Dhelmise":["Steely Spirit",null,null],"Dhelmise-Sevii":["Sap Sipper","Gooey","Tinted Lens"],"Jangmo-o":["Bulletproof","Soundproof","Overcoat"],"Hakamo-o":["Bulletproof","Soundproof","Overcoat"],"Kommo-o":["Bulletproof","Soundproof","Overcoat"],"Kommo-o-Totem":["Overcoat",null,null],"Tapu Koko":["Electric Surge",null,"Telepathy"],"Tapu Lele":["Psychic Surge",null,"Telepathy"],"Tapu Bulu":["Grassy Surge",null,"Telepathy"],"Tapu Fini":["Misty Surge",null,"Telepathy"],"Cosmog":["Unaware",null,null],"Cosmoem":["Sturdy",null,null],"Solgaleo":["Full Metal Body",null,null],"Lunala":["Shadow Shield",null,null],"Nihilego":["Beast Boost",null,null],"Buzzwole":["Beast Boost",null,null],"Pheromosa":["Beast Boost",null,null],"Xurkitree":["Beast Boost",null,null],"Celesteela":["Beast Boost",null,null],"Kartana":["Beast Boost",null,null],"Guzzlord":["Beast Boost","Dark Aura",null],"Necrozma":["Prism Armor",null,null],"Necrozma-Dawn-Wings":["Prism Armor",null,null],"Necrozma-Dusk-Mane":["Prism Armor",null,null],"Necrozma-Ultra":["Neuroforce",null,null],"Magearna":["Soul-Heart",null,null],"Magearna-Original":["Soul-Heart",null,null],"Marshadow":["Technician",null,null],"Poipole":["Beast Boost",null,null],"Naganadel":["Beast Boost",null,null],"Stakataka":["Beast Boost",null,null],"Blacephalon":["Beast Boost",null,null],"Zeraora":["Volt Absorb",null,null],"Meltan":["Magnet Pull",null,null],"Melmetal":["Iron Fist",null,null],"Melmetal-Gmax":["Iron Fist",null,null],"Grookey":["Overgrow",null,"Grassy Surge"],"Thwackey":["Overgrow",null,"Grassy Surge"],"Rillaboom":["Overgrow",null,"Grassy Surge"],"Rillaboom-Gmax":["Overgrow",null,"Grassy Surge"],"Scorbunny":["Blaze",null,"Libero"],"Raboot":["Blaze",null,"Libero"],"Cinderace":["Blaze",null,"Libero"],"Cinderace-Gmax":["Blaze",null,"Libero"],"Sobble":["Torrent",null,"Sniper"],"Drizzile":["Torrent",null,"Sniper"],"Inteleon":["Torrent",null,"Sniper"],"Inteleon-Gmax":["Torrent",null,"Sniper"],"Skwovet":["Cheek Pouch",null,"Gluttony"],"Greedent":["Cheek Pouch",null,"Gluttony"],"Rookidee":["Frisk","Unnerve","Frisk"],"Corvisquire":["Frisk","Unnerve","Frisk"],"Corviknight":["Pressure","Unnerve",null],"Corviknight-Gmax":["Pressure","Unnerve","Mirror Armor"],"Blipbug":["Swarm","Compound Eyes","Telepathy"],"Dottler":["Swarm","Compound Eyes","Telepathy"],"Orbeetle":["Swarm","Frisk","Telepathy"],"Orbeetle-Gmax":["Swarm","Frisk","Telepathy"],"Orbeetle-Mega":["Magic Guard",null,null],"Nickit":["Run Away","Unburden","Stakeout"],"Thievul":["Run Away","Unburden","Stakeout"],"Gossifleur":["Cotton Down","Regenerator","Effect Spore"],"Eldegoss":["Cotton Down","Regenerator","Effect Spore"],"Wooloo":["Fluffy","Run Away","Bulletproof"],"Dubwool":["Fluffy","Steadfast","Bulletproof"],"Chewtle":["Strong Jaw","Shell Armor","Swift Swim"],"Drednaw":["Strong Jaw","Shell Armor","Swift Swim"],"Drednaw-Gmax":["Strong Jaw","Shell Armor","Swift Swim"],"Drednaw-Mega":["Strong Jaw",null,null],"Yamper":["Pickup",null,"Competitive"],"Boltund":["Strong Jaw",null,"Competitive"],"Rolycoly":["Steam Engine","Heatproof","Flash Fire"],"Carkol":["Steam Engine","Flame Body","Flash Fire"],"Coalossal":["Steam Engine","Flame Body","Flash Fire"],"Coalossal-Gmax":["Steam Engine","Flame Body","Flash Fire"],"Coalossal-Mega":["Mountaineer",null,null],"Applin":["Ripen","Gluttony","Bulletproof"],"Flapple":["Ripen","Gluttony","Hustle"],"Flapple-Gmax":["Ripen","Gluttony","Hustle"],"Flapple-Mega":["Dragon's Maw",null,null],"Appletun":["Ripen","Gluttony","Thick Fat"],"Appletun-Gmax":["Ripen","Gluttony","Thick Fat"],"Appletun-Mega":["Contrary",null,null],"Silicobra":["Sand Spit","Shed Skin","Sand Veil"],"Sandaconda":["Sand Spit","Shed Skin","Sand Veil"],"Sandaconda-Gmax":["Sand Spit","Shed Skin","Sand Veil"],"Sandaconda-Mega":["Aerilate",null,null],"Cramorant":["Gulp Missile",null,null],"Cramorant-Gorging":["Gulp Missile",null,null],"Cramorant-Gulping":["Gulp Missile",null,null],"Arrokuda":["Swift Swim",null,"Swift Swim"],"Barraskewda":["Swift Swim",null,"Propeller Tail"],"Toxel":["Lightning Rod","Static",null],"Toxtricity":["Punk Rock","Plus","Technician"],"Toxtricity-Gmax":["Punk Rock","Plus","Technician"],"Toxtricity-Low-Key":["Punk Rock","Minus","Technician"],"Toxtricity-Low-Key-Gmax":["Punk Rock","Minus","Technician"],"Toxtricity-Low-Key-Mega":["Punk Rock",null,null],"Toxtricity-Mega":["Punk Rock",null,null],"Sizzlipede":["Flash Fire","White Smoke","Flame Body"],"Sizzlipede-Sevii":["Shed Skin","White Smoke","Mold Breaker"],"Centiskorch":["Flash Fire","White Smoke","Flame Body"],"Centiskorch-Gmax":["Flash Fire","White Smoke","Flame Body"],"Centiskorch-Mega":["Mountaineer",null,null],"Centiskorch-Sevii":["Shed Skin","White Smoke","Mold Breaker"],"Centiskorch-Sevii-Mega":["Arena Trap","Sand Force","Arena Trap"],"Clobbopus":["Limber",null,"Technician"],"Grapploct":["Limber",null,"Technician"],"Sinistea":["Weak Armor",null,"Cursed Body"],"Sinistea-Antique":["Weak Armor",null,"Cursed Body"],"Polteageist":["Weak Armor",null,"Cursed Body"],"Polteageist-Antique":["Weak Armor",null,"Cursed Body"],"Hatenna":["Magic Bounce",null,null],"Hattrem":["Magic Bounce",null,null],"Hatterene":["Magic Bounce",null,null],"Hatterene-Gmax":["Healer","Anticipation","Magic Bounce"],"Impidimp":["Prankster","Frisk","Infiltrator"],"Morgrem":["Prankster","Frisk","Infiltrator"],"Grimmsnarl":["Prankster","Frisk","Infiltrator"],"Grimmsnarl-Gmax":["Prankster","Frisk","Infiltrator"],"Obstagoon":["Reckless","Guts","Defiant"],"Perrserker":["Battle Armor","Tough Claws","Steely Spirit"],"Cursola":["Weak Armor","Unburden","Perish Body"],"Sirfetch’d":["Sharpness",null,"Scrappy"],"Mr. Rime":["Tangled Feet","Screen Cleaner","Ice Body"],"Runerigus":["Wandering Spirit",null,"Shadow Shield"],"Milcery":["Sweet Veil",null,"Aroma Veil"],"Alcremie":["Sweet Veil",null,"Aroma Veil"],"Alcremie-Gmax":["Sweet Veil",null,"Aroma Veil"],"Alcremie-Mega":["Self Sufficient",null,null],"Falinks":["Battle Armor",null,"Defiant"],"Pincurchin":["Lightning Rod",null,"Electric Surge"],"Snom":["Shield Dust",null,"Ice Scales"],"Frosmoth":["Shield Dust",null,"Ice Scales"],"Stonjourner":["Rocky Payload",null,null],"Eiscue":["Ice Face",null,null],"Eiscue-Noice":["Ice Face",null,null],"Indeedee":["Inner Focus","Synchronize","Psychic Surge"],"Indeedee-F":["Own Tempo","Synchronize","Psychic Surge"],"Morpeko":["Hunger Switch",null,null],"Morpeko-Hangry":["Hunger Switch",null,null],"Cufant":["Heavy Metal",null,null],"Copperajah":["Heavy Metal",null,null],"Copperajah-Gmax":["Heavy Metal",null,null],"Copperajah-Mega":["Sheer Force",null,null],"Dracozolt":["Volt Absorb","Hustle","Sand Rush"],"Arctozolt":["Volt Absorb","Static","Slush Rush"],"Dracovish":["Water Absorb","Strong Jaw","Sand Rush"],"Arctovish":["Water Absorb","Ice Body","Slush Rush"],"Duraludon":["Heavy Metal",null,"Stalwart"],"Duraludon-Gmax":["Light Metal","Heavy Metal","Stalwart"],"Duraludon-Mega":["Bad Company",null,null],"Dreepy":["Clear Body","Infiltrator","Cursed Body"],"Drakloak":["Clear Body","Infiltrator","Cursed Body"],"Dragapult":["Clear Body","Infiltrator","Cursed Body"],"Zacian":["Intrepid Sword",null,null],"Zacian-Crowned":["Intrepid Sword",null,null],"Zamazenta":["Dauntless Shield",null,null],"Zamazenta-Crowned":["Dauntless Shield",null,null],"Eternatus":["Pressure",null,null],"Eternatus-Eternamax":["Levitate",null,null],"Kubfu":["Inner Focus",null,null],"Urshifu":["Unseen Fist",null,null],"Urshifu-Gmax":["Unseen Fist",null,null],"Urshifu-Rapid-Strike":["Unseen Fist",null,null],"Urshifu-Rapid-Strike-Gmax":["Unseen Fist",null,null],"Zarude":["Leaf Guard","Defiant",null],"Zarude-Dada":["Leaf Guard","Defiant",null],"Regieleki":["Transistor",null,null],"Regidrago":["Dragon's Maw",null,null],"Glastrier":["Chilling Neigh",null,null],"Spectrier":["Grim Neigh",null,null],"Calyrex":["Unnerve",null,null],"Calyrex-Ice":["As One (Glastrier)",null,null],"Calyrex-Shadow":["As One (Spectrier)",null,null],"Wyrdeer":["Intimidate","Sap Sipper","Fur Coat"],"Kleavor":["Sheer Force","Technician","Sharpness"],"Ursaluna":["Guts","Bulletproof","Unnerve"],"Basculegion":["Swift Swim","Adaptability","Mold Breaker"],"Basculegion-F":["Swift Swim","Adaptability","Mold Breaker"],"Sneasler":["Pressure","Unburden","Poison Touch"],"Overqwil":["Poison Touch","Swift Swim","Intimidate"],"Enamorus":["Cute Charm",null,"Contrary"],"Enamorus-Therian":["Overcoat",null,null],"Sprigatito":["Overgrow",null,"Protean"],"Floragato":["Overgrow",null,"Protean"],"Meowscarada":["Overgrow",null,"Protean"],"Fuecoco":["Blaze",null,"Unaware"],"Crocalor":["Blaze",null,"Unaware"],"Skeledirge":["Blaze",null,"Unaware"],"Quaxly":["Torrent",null,"Moxie"],"Quaxwell":["Torrent",null,"Moxie"],"Quaquaval":["Torrent",null,"Moxie"],"Lechonk":["Aroma Veil","Gluttony","Thick Fat"],"Oinkologne":["Lingering Aroma","Gluttony","Thick Fat"],"Oinkologne-F":["Aroma Veil","Gluttony","Thick Fat"],"Tarountula":["Insomnia",null,"Stakeout"],"Spidops":["Insomnia",null,"Stakeout"],"Nymble":["Swarm",null,"Tinted Lens"],"Nymble-Sevii":["Swarm",null,"Tinted Lens"],"Lokix":["Swarm",null,"Tinted Lens"],"Lokix-Sevii":["Swarm",null,"Tinted Lens"],"Pawmi":["Static","Natural Cure","Iron Fist"],"Pawmo":["Volt Absorb","Natural Cure","Iron Fist"],"Pawmot":["Volt Absorb","Natural Cure","Iron Fist"],"Tandemaus":["Run Away","Pickup","Own Tempo"],"Maushold":["Friend Guard","Cheek Pouch","Technician"],"Maushold-Four":["Friend Guard","Cheek Pouch","Technician"],"Fidough":["Own Tempo",null,null],"Dachsbun":["Well-Baked Body",null,"Aroma Veil"],"Smoliv":["Early Bird",null,"Harvest"],"Dolliv":["Early Bird",null,"Harvest"],"Arboliva":["Seed Sower",null,"Harvest"],"Squawkabilly":["Intimidate","Hustle","Guts"],"Squawkabilly-Blue":["Intimidate","Hustle","Guts"],"Squawkabilly-White":["Intimidate","Hustle","Sheer Force"],"Squawkabilly-Yellow":["Intimidate","Hustle","Sheer Force"],"Nacli":["Purifying Salt","Sturdy","Clear Body"],"Naclstack":["Purifying Salt","Sturdy","Clear Body"],"Garganacl":["Purifying Salt","Sturdy","Clear Body"],"Charcadet":["Flash Fire",null,"Flame Body"],"Armarouge":["Flash Fire","Weak Armor","Mega Launcher"],"Ceruledge":["Flash Fire","Weak Armor","Sharpness"],"Tadbulb":["Own Tempo","Static","Damp"],"Bellibolt":["Electromorphosis","Static","Damp"],"Wattrel":["Wind Power","Volt Absorb","Competitive"],"Kilowattrel":["Wind Power","Volt Absorb","Competitive"],"Maschiff":["Intimidate","Run Away","Stakeout"],"Mabosstiff":["Intimidate","Defiant","Stakeout"],"Shroodle":["Unburden","Pickpocket","Prankster"],"Grafaiai":["Unburden","Poison Touch","Prankster"],"Bramblin":["Wind Rider",null,"Infiltrator"],"Brambleghast":["Wind Rider",null,"Infiltrator"],"Toedscool":["Clear Body",null,"Mold Breaker"],"Toedscruel":["Clear Body",null,"Mold Breaker"],"Klawf":["Anger Shell","Shell Armor","Regenerator"],"Capsakid":["Chlorophyll","Insomnia",null],"Scovillain":["Chlorophyll","Insomnia",null],"Rellor":["Compound Eyes",null,"Shed Skin"],"Rabsca":["Synchronize",null,"Telepathy"],"Flittle":["Frisk",null,"Speed Boost"],"Espathra":["Frisk",null,"Speed Boost"],"Tinkatink":["Mold Breaker","Own Tempo","Pickpocket"],"Tinkatuff":["Mold Breaker","Own Tempo","Pickpocket"],"Tinkaton":["Mold Breaker","Own Tempo","Pickpocket"],"Wiglett":["Gooey","Arena Trap","Sand Veil"],"Wugtrio":["Gooey","Arena Trap","Sand Veil"],"Bombirdier":["Rocky Payload",null,null],"Finizen":["Water Veil",null,null],"Palafin":["Zero to Hero",null,null],"Palafin-Hero":["Zero to Hero",null,null],"Varoom":["Overcoat",null,"Slow Start"],"Revavroom":["Overcoat",null,"Filter"],"Cyclizar":["Shed Skin",null,"Regenerator"],"Orthworm":["Earth Eater",null,"Sand Veil"],"Glimmet":["Toxic Debris",null,"Corrosion"],"Glimmora":["Toxic Debris",null,"Corrosion"],"Greavard":["Pickup",null,"Fluffy"],"Houndstone":["Sand Rush",null,"Fluffy"],"Flamigo":["Scrappy",null,null],"Cetoddle":["Thick Fat","Snow Cloak","Sheer Force"],"Cetitan":["Thick Fat","Slush Rush","Sheer Force"],"Veluza":["Mold Breaker",null,"Sharpness"],"Dondozo":["Unaware","Oblivious","Water Veil"],"Tatsugiri":["Storm Drain",null,null],"Annihilape":["Vital Spirit","Inner Focus","Defiant"],"Clodsire":["Poison Touch","Water Absorb","Unaware"],"Farigiraf":["Sap Sipper","Armor Tail","Parental Bond"],"Dudunsparce":["Serene Grace","Run Away",null],"Dudunsparce-Three-Segment":["Serene Grace","Run Away","Rattled"],"Kingambit":["Defiant","Supreme Overlord","Pressure"],"Great Tusk":["Protosynthesis",null,null],"Scream Tail":["Protosynthesis",null,"Tangling Hair"],"Brute Bonnet":["Protosynthesis",null,"Poison Heal"],"Flutter Mane":["Protosynthesis",null,null],"Slither Wing":["Protosynthesis",null,"Multiscale"],"Sandy Shocks":["Protosynthesis",null,"Water Compaction"],"Iron Treads":["Quark Drive",null,null],"Iron Bundle":["Quark Drive",null,null],"Iron Hands":["Quark Drive",null,null],"Iron Jugulis":["Quark Drive",null,null],"Iron Moth":["Quark Drive",null,null],"Iron Thorns":["Quark Drive",null,"Solid Rock"],"Frigibax":["Thermal Exchange",null,"Ice Body"],"Arctibax":["Thermal Exchange",null,"Ice Body"],"Baxcalibur":["Thermal Exchange",null,"Ice Body"],"Gimmighoul":["Clear Body",null,null],"Gimmighoul-Roaming":["Run Away",null,null],"Gholdengo":["Good as Gold",null,null],"Wo-Chien":["Tablets of Ruin",null,null],"Chien-Pao":["Sword of Ruin",null,null],"Ting-Lu":["Vessel of Ruin",null,null],"Chi-Yu":["Beads of Ruin",null,null],"Roaring Moon":["Protosynthesis",null,null],"Iron Valiant":["Quark Drive",null,null],"Koraidon":["Orichalcum Pulse",null,null],"Miraidon":["Hadron Engine",null,null],"Walking Wake":["Protosynthesis",null,null],"Iron Leaves":["Quark Drive",null,"Sharpness"],"MissingNo.":["",null,null],"Syclar":["Compound Eyes","Snow Cloak","Ice Body"],"Syclant":["Compound Eyes","Mountaineer","Ice Body"],"Revenankh":["Shed Skin","Air Lock","Triage"],"Embirch":["Reckless","Leaf Guard","Chlorophyll"],"Flarelm":["Rock Head","Battle Armor","White Smoke"],"Pyroak":["Rock Head","Battle Armor","Contrary"],"Breezi":["Unburden","Own Tempo","Frisk"],"Fidgit":["Persistent","Vital Spirit","Frisk"],"Rebble":["Levitate","Solid Rock","Sniper"],"Tactite":["Levitate","Technician","Sniper"],"Stratagem":["Levitate","Technician","Sniper"],"Privatyke":["Unaware",null,"Technician"],"Arghonaut":["Unaware",null,"Technician"],"Kitsunoh":["Frisk","Limber","Iron Fist"],"Cyclohm":["Shield Dust","Static","Damp"],"Colossoil":["Rebound","Guts","Unnerve"],"Krilowatt":["Trace","Magic Guard","Minus"],"Voodoll":["Volt Absorb","Lightning Rod","Cursed Body"],"Voodoom":["Volt Absorb","Lightning Rod","Cursed Body"],"Scratchet":["Scrappy","Prankster","Vital Spirit"],"Tomohawk":["Intimidate","Prankster","Justified"],"Necturine":["Anticipation",null,"Telepathy"],"Necturna":["Forewarn",null,"Telepathy"],"Mollux":["Dry Skin",null,"Illuminate"],"Cupra":["Shield Dust","Keen Eye","Magic Guard"],"Argalis":["Shed Skin","Compound Eyes","Overcoat"],"Aurumoth":["Weak Armor","No Guard","Light Metal"],"Brattler":["Harvest","Infiltrator","Rattled"],"Malaconda":["Harvest","Infiltrator","Drought"],"Cawdet":["Keen Eye","Volt Absorb","Big Pecks"],"Cawmodore":["Intimidate","Volt Absorb","Big Pecks"],"Volkritter":["Anticipation","Infiltrator","Unnerve"],"Volkraken":["Analytic","Infiltrator","Pressure"],"Snugglow":["Storm Drain","Vital Spirit","Telepathy"],"Plasmanta":["Storm Drain","Vital Spirit","Telepathy"],"Floatoy":["Water Veil","Heatproof","Swift Swim"],"Caimanoe":["Water Veil","Heatproof","Light Metal"],"Naviathan":["Guts","Heatproof","Light Metal"],"Crucibelle":["Regenerator","Mold Breaker","Liquid Ooze"],"Crucibelle-Mega":["Magic Guard",null,null],"Pluffle":["Natural Cure","Aroma Veil","Friend Guard"],"Kerfluffle":["Natural Cure","Aroma Veil","Friend Guard"],"Pajantom":["Comatose",null,null],"Mumbao":["Trace","Overcoat","Solar Power"],"Jumbao":["Trace","Overcoat","Drought"],"Fawnifer":["Overgrow",null,"Lightning Rod"],"Electrelk":["Overgrow",null,"Galvanize"],"Caribolt":["Overgrow",null,"Galvanize"],"Smogecko":["Blaze",null,"Technician"],"Smoguana":["Blaze",null,"Technician"],"Smokomodo":["Blaze",null,"Technician"],"Swirlpool":["Torrent",null,"Poison Heal"],"Coribalis":["Torrent",null,"Poison Heal"],"Snaelstrom":["Torrent",null,"Poison Heal"],"Justyke":["Levitate","Bulletproof","Justified"],"Equilibra":["Levitate","Bulletproof","Justified"],"Solotl":["Regenerator","Vital Spirit","Magician"],"Astrolotl":["Regenerator","Vital Spirit","Magician"],"Miasmite":["Neutralizing Gas","Hyper Cutter","Compound Eyes"],"Miasmaw":["Neutralizing Gas","Hyper Cutter","Compound Eyes"],"Chromera":["Color Change",null,null],"Nohface":["Frisk","Limber","Unnerve"],"Monohm":["Shield Dust","Static","Damp"],"Duohm":["Shield Dust","Static","Damp"],"Dorsoil":["Oblivious","Guts","Unnerve"],"Protowatt":["Trace","Magic Guard","Minus"],"Venomicon":["Stamina",null,"Power of Alchemy"],"Venomicon-Epilogue":["Tinted Lens",null,null],"Saharascal":["Water Absorb","Pickpocket","Sand Spit"],"Saharaja":["Water Absorb","Serene Grace","Sand Spit"],"Ababo":["Pixilate","Rattled","Own Tempo"],"Scattervein":["Pixilate","Intimidate","Own Tempo"],"Hemogoblin":["Pixilate","Intimidate","Own Tempo"],"Pokestar Smeargle":["Own Tempo","Technician","Moody"],"Pokestar UFO":["Levitate",null,null],"Pokestar UFO-2":["Levitate",null,null],"Pokestar UFO-PropU2":["Levitate",null,null],"Pokestar Brycen-Man":["Levitate",null,null],"Pokestar MT":["Analytic",null,null],"Pokestar MT2":["Flash Fire",null,null],"Pokestar Transport":["Motor Drive",null,null],"Pokestar Giant":["Huge Power",null,null],"Pokestar Humanoid":["Insomnia",null,null],"Pokestar Monster":["Pressure",null,null],"Pokestar F-00":["Volt Absorb",null,null],"Pokestar F-002":["Reckless",null,null],"Pokestar Spirit":["Wonder Guard",null,null],"Pokestar Black Door":["Early Bird",null,null],"Pokestar White Door":["Blaze",null,null],"Pokestar Black Belt":["Huge Power",null,null]}};
});

;
/* eslint-disable */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
    return;
  }

  var api = factory();
  root.radicalRedDexAbilityConstants = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  return {"abilityIdsBySpeciesId":[null,[34,65,0],[34,65,0],[34,65,0],[96,66,0],[96,66,0],[96,66,0],[44,67,0],[44,67,0],[44,67,0],[50,19,0],[0,61,0],[99,14,0],[50,19,0],[0,61,0],[85,68,0],[126,190,0],[126,190,0],[126,190,0],[55,50,62],[55,50,62],[85,190,82],[85,190,82],[158,22,61],[129,22,61],[31,9,0],[31,9,0],[124,8,0],[124,8,0],[55,209,94],[55,209,94],[92,209,94],[55,209,94],[55,209,94],[92,209,94],[224,56,115],[141,56,115],[70,18,0],[70,18,0],[224,56,143],[190,92,143],[158,102,85],[158,102,85],[50,34,0],[1,34,0],[27,34,0],[6,27,98],[6,27,98],[50,14,99],[149,19,99],[95,8,71],[95,8,71],[138,53,82],[138,7,82],[33,6,13],[236,33,13],[142,15,187],[142,15,187],[198,22,18],[198,22,18],[33,11,6],[33,11,6],[33,11,6],[115,28,39],[115,28,39],[115,28,39],[196,62,126],[196,62,126],[196,62,126],[222,34,0],[222,34,0],[222,34,0],[44,29,64],[44,29,64],[8,69,5],[8,69,5],[8,69,5],[49,50,18],[252,91,18],[86,12,20],[86,12,20],[125,42,5],[125,42,5],[243,190,39],[0,50,48],[0,69,48],[105,47,107],[105,47,248],[209,1,60],[209,86,60],[114,4,79],[114,4,79],[0,26,0],[0,26,0],[0,26,0],[193,69,5],[184,15,206],[184,15,206],[92,52,4],[92,52,4],[237,43,9],[237,43,9],[225,34,0],[225,34,0],[233,69,4],[233,69,4],[240,139,91],[39,190,93],[13,20,12],[202,26,74],[202,26,74],[91,31,69],[91,31,69],[0,30,32],[86,34,203],[39,48,83],[6,33,85],[6,209,85],[44,31,41],[44,31,41],[125,30,89],[125,30,89],[183,43,100],[196,68,82],[0,98,0],[93,9,15],[15,49,40],[118,52,152],[92,22,187],[107,33,0],[118,22,0],[0,11,107],[197,7,0],[0,50,88],[107,11,0],[112,10,0],[146,18,0],[125,36,103],[193,33,4],[193,33,4],[33,193,4],[33,243,0],[192,69,46],[222,17,47],[19,46,0],[9,46,0],[49,46,0],[63,61,0],[63,61,0],[81,39,0],[192,46,0],[0,28,0],[203,65,0],[203,65,0],[176,65,0],[18,66,0],[18,66,0],[252,18,0],[129,92,0],[129,92,0],[129,92,0],[0,50,190],[0,88,190],[15,99,190],[15,99,190],[0,68,48],[0,68,93],[85,68,15],[85,68,126],[158,102,85],[11,10,89],[11,10,89],[31,9,0],[224,56,115],[224,56,143],[84,55,32],[84,55,32],[90,28,48],[90,28,48],[57,9,89],[57,9,89],[57,9,89],[0,34,0],[113,47,37],[113,47,37],[0,5,69],[2,11,6],[102,34,203],[102,34,203],[137,34,203],[79,50,53],[48,34,96],[48,34,96],[190,3,14],[141,6,11],[141,6,11],[90,28,0],[39,28,0],[87,15,84],[86,12,20],[0,26,0],[140,26,0],[226,23,0],[39,113,48],[114,5,0],[114,5,0],[0,32,50],[17,52,8],[92,69,5],[142,22,129],[106,22,129],[22,202,33],[0,68,82],[191,5,100],[118,68,62],[102,39,190],[192,53,112],[192,62,112],[193,40,49],[193,140,49],[47,12,0],[47,12,0],[0,55,86],[79,55,85],[79,127,85],[135,15,55],[41,33,11],[193,190,5],[192,48,18],[192,48,18],[6,33,85],[8,53,0],[82,5,0],[125,36,103],[113,22,91],[0,20,82],[15,62,196],[196,22,82],[107,12,0],[93,9,15],[15,49,40],[113,47,83],[0,30,32],[39,46,0],[39,46,0],[39,46,0],[8,62,0],[0,61,0],[192,45,0],[81,46,0],[219,46,86],[0,30,0],null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,[139,65,0],[139,65,0],[139,65,0],[3,48,0],[3,240,0],[3,240,0],[6,67,0],[6,67,0],[6,67,0],[118,50,112],[118,22,129],[112,53,222],[112,53,222],[50,19,0],[0,61,0],[94,68,0],[50,61,0],[14,19,0],[20,33,44],[20,33,44],[20,33,44],[102,34,48],[102,34,48],[102,34,16],[50,14,0],[102,3,0],[0,25,0],[83,62,0],[137,62,0],[112,27,104],[82,27,104],[191,20,0],[107,190,44],[2,190,44],[44,33,0],[192,22,0],[46,41,12],[46,41,81],[138,56,149],[138,56,149],[0,150,0],[0,26,0],[0,26,0],[95,5,42],[70,29,4],[87,190,0],[12,107,0],[177,107,0],[172,33,0],[88,52,4],[88,52,4],[88,33,12],[56,63,143],[3,123,0],[3,123,0],[92,52,71],[99,26,14],[99,26,14],[92,47,62],[92,47,62],[58,9,31],[22,9,31],[20,12,140],[187,40,100],[12,47,105],[12,47,105],[148,47,105],[124,8,11],[124,8,11],[135,39,105],[135,39,105],[0,26,0],[0,26,0],[113,47,37],[222,47,20],[222,47,20],[208,57,31],[237,58,10],[92,52,22],[226,37,0],[226,37,0],[13,30,0],[13,30,0],[226,23,0],[190,26,0],[190,46,0],[203,30,209],[0,54,0],[0,15,0],[0,54,0],[222,64,60],[115,64,60],[225,34,16],[83,43,12],[246,43,83],[246,43,83],[107,4,0],[142,22,0],[86,221,0],[198,46,84],[164,15,190],[164,15,190],[75,200,61],[146,128,0],[5,33,69],[194,5,69],[194,5,69],[194,5,69],[0,59,0],[0,87,89],[87,12,99],[131,21,0],[131,21,0],[33,4,79],[33,4,79],[226,28,36],[226,28,36],[226,28,36],[92,69,0],[114,69,0],[118,22,0],[42,29,0],[128,29,0],[128,29,0],[100,29,0],[100,29,0],[0,29,0],[0,2,0],[0,70,0],[0,13,0],[0,26,0],[0,26,0],[0,32,0],[0,46,0],[0,26,0],null,[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[140,26,0],[69,65,235],[69,65,235],[69,65,235],[93,66,0],[93,66,0],[93,66,0],[143,67,0],[143,67,0],[143,67,0],[91,190,0],[91,22,0],[91,22,0],[0,140,141],[0,140,141],[0,82,0],[0,82,0],[62,94,22],[62,94,22],[62,94,22],[203,30,209],[82,30,209],[92,152,0],[92,152,0],[43,5,0],[43,239,0],[114,61,0],[0,114,0],[99,68,0],[55,68,0],[192,221,0],[10,87,53],[82,41,0],[82,41,0],[0,34,0],[0,205,0],[95,60,131],[95,60,131],[79,82,53],[147,119,139],[147,119,139],[7,50,0],[7,56,0],[0,26,0],[118,15,84],[190,7,20],[142,47,20],[0,26,0],[190,1,119],[190,1,119],[194,26,97],[194,26,97],[0,5,69],[82,43,100],[224,30,32],[190,246,0],[22,46,0],[123,8,0],[123,8,0],[123,8,0],[222,53,47],[87,196,39],[198,196,39],[95,45,0],[95,45,0],[190,4,85],[190,4,85],[209,98,0],[209,98,0],[0,26,0],[41,33,131],[41,221,131],[41,33,11],[43,105,0],[43,111,0],[102,46,0],[125,42,5],[13,20,141],[91,31,100],[86,34,203],[93,80,15],[127,49,24],[84,55,32],[190,3,99],[34,203,113],[171,105,0],[104,52,8],[47,12,0],[125,88,103],[198,196,243],[26,5,42],[55,46,0],[230,105,0],[0,26,0],[0,26,0],[0,26,0],[0,26,0],[226,46,0],[226,46,0],[49,18,0],[231,145,0],[226,46,0],[0,26,0],[0,107,0],[0,107,0],[0,206,0],[0,30,0],[0,180,0],[0,130,0],[191,65,0],[191,65,0],[191,65,0],[47,66,0],[47,66,0],[106,91,0],[0,67,4],[0,67,4],[243,67,4],[190,125,126],[190,125,126],[50,15,53],[83,22,124],[83,22,124],[87,7,139],[87,118,139],[65,222,0],[255,222,0],[66,222,0],[255,222,0],[67,222,0],[255,222,0],[226,28,0],[141,28,0],[94,190,84],[94,190,84],[94,190,84],[147,31,113],[147,31,113],[95,5,193],[95,5,193],[95,5,45],[140,141,0],[140,141,0],[152,124,95],[152,124,95],[0,86,0],[93,62,92],[93,62,92],[93,62,92],[11,33,107],[11,33,107],[11,33,209],[152,62,82],[191,5,39],[114,68,34],[114,203,34],[243,68,34],[3,209,68],[3,209,68],[3,209,68],[34,87,102],[34,87,102],[203,34,20],[203,34,20],[152,91,88],[187,22,118],[187,22,118],[187,22,118],[39,55,0],[155,92,0],[182,11,34],[193,5,4],[193,5,4],[118,61,22],[118,61,22],[99,149,115],[81,122,0],[81,122,0],[33,100,5],[33,100,5],[0,144,0],[0,144,0],[119,1,60],[119,121,193],[0,227,0],[0,227,0],[79,56,82],[79,56,82],[23,190,143],[23,190,143],[23,190,143],[86,114,115],[86,114,115],[86,114,115],[107,190,0],[126,190,0],[193,105,171],[193,105,171],[193,105,111],[32,34,113],[32,34,113],[31,80,0],[126,68,61],[114,68,4],[86,27,0],[86,27,0],[177,11,6],[177,11,6],[86,107,0],[68,14,192],[68,14,192],[0,123,0],[0,123,0],[29,57,58],[29,57,58],[162,29,0],[0,26,0],[0,26,0],[75,26,0],[125,226,28],[0,125,28],[23,18,49],[23,18,49],[23,18,49],[192,94,152],[192,94,152],[192,94,152],[33,171,0],[33,171,0],[0,26,0],[114,107,4],[92,107,139],[8,9,11],[91,39,86],[91,39,86],[152,123,92],[126,93,0],[126,93,0],[46,142,39],[46,142,39],[106,91,113],[55,190,92],[142,190,92],[193,190,114],[193,190,114],[75,222,18],[54,68,55],[0,55,0],[0,55,0],[0,26,0],[68,49,0],[68,49,0],[243,198,0],[243,198,0],[243,198,0],[142,87,0],[142,87,0],[0,152,0],[0,152,0],[92,95,0],[0,46,0],[243,198,0],[0,32,0],[0,103,0],[94,190,84],[177,11,6],[177,11,6],[86,109,4],[114,61,0],[114,61,0],[0,114,0],[0,114,0],[95,60,131],[95,60,131],[0,26,0],[0,26,0],[0,26,0],[0,80,0],[0,26,0],[0,26,0],[0,32,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[0,180,0],[152,69,88],[0,155,0],[32,34,113],[32,34,113],[32,34,113],[32,34,113],[32,34,113],[32,34,113],[95,45,0],[95,45,0],[0,32,0],[0,244,0],[0,242,0],[0,166,0],[0,169,0],[0,205,0],[0,152,0],[0,152,0],[0,86,0],[0,10,0],[0,22,0],[243,198,0],[123,116,0],[123,116,0],[123,116,0],[115,66,0],[115,66,0],[115,66,0],[150,67,0],[150,67,0],[150,67,156],[37,53,228],[37,53,228],[117,190,0],[117,49,0],[117,49,0],[224,19,14],[224,61,0],[224,19,14],[88,94,192],[88,94,192],[0,30,0],[0,30,0],[0,30,0],[186,113,0],[186,113,0],[83,93,152],[83,93,152],[0,148,0],[102,190,20],[102,87,138],[0,243,0],[0,243,0],[0,211,0],[201,133,0],[201,133,0],[139,78,0],[139,78,0],[102,191,21],[102,191,21],[102,128,85],[102,128,85],[88,209,0],[88,209,0],[0,127,0],[0,127,0],[96,98,8],[96,98,8],[5,129,0],[69,129,0],[111,135,0],[111,135,0],[136,56,0],[152,7,139],[181,228,53],[5,29,0],[121,113,107],[121,113,107],[121,113,107],[210,87,0],[225,30,190],[225,30,190],[15,53,190],[147,53,190],[5,20,105],[5,100,105],[226,190,102],[226,190,102],[0,133,0],[0,132,0],[0,165,0],[0,29,0],[0,210,0],[0,210,0],[0,11,0],[88,94,118],[102,143,138],[0,211,0],[0,180,0],[100,114,0],[100,114,0],[0,39,0],[0,165,0],[0,156,0],[0,152,20],[0,152,20],[0,152,20],[93,9,30],[93,10,30],[93,10,30],[47,201,222],[47,122,222],[0,30,0],[47,201,222],[0,29,0],[0,50,0],[0,110,0],[15,53,190],[15,53,190],[147,53,190],[147,53,190],[147,53,190],[147,53,190],[161,53,0],[161,124,0],[6,20,9],[6,204,9],[0,41,0],[0,174,0],[152,174,0],[26,69,5],[26,69,5],[151,113,221],[0,47,0],[0,128,0],[0,70,0],[0,127,0],[0,88,0],[0,126,0],[0,36,0],[4,86,0],[0,23,0],[0,151,0],[0,137,0],[0,152,0],[0,128,0],[0,196,0],[0,15,0],[152,47,0],[0,97,0],[0,82,0],[0,79,0],[0,132,96],[0,45,0],[0,82,0],[0,3,0],[0,33,0],[0,136,0],[0,90,0],[0,37,0],[0,100,0],[0,37,0],[0,22,0],[0,129,0],[0,92,0],[0,136,0],[0,87,0],[0,90,243],[0,135,0],[0,137,0],[0,128,0],[0,26,0],[0,26,0],[0,213,0],[0,212,0],[0,214,0],[0,83,0],[0,95,0],[0,88,0],[111,171,0],[39,243,0],[0,86,0],[0,90,0],[0,217,0],null,[150,65,0],[150,65,0],[150,65,0],[141,66,0],[141,66,0],[141,66,0],[118,67,0],[118,67,0],[118,67,0],[141,209,11],[141,209,11],[8,121,71],[8,121,71],[243,18,193],[127,18,193],[46,142,108],[142,15,39],[49,18,193],[99,65,0],[99,65,0],[99,65,0],[22,66,0],[22,66,0],[22,66,0],[218,67,0],[218,67,0],[218,67,0],[53,190,79],[53,190,79],[92,190,79],[88,230,129],[88,230,129],[0,68,0],[0,68,0],[0,26,0],[187,52,93],[187,52,93],[0,232,0],[78,68,19],[78,68,19],[196,190,15],[196,39,124],[0,168,0],[86,200,7],[86,200,7],[39,20,173],[121,240,173],[11,177,0],[11,177,0],[191,203,0],[191,203,0],[44,27,89],[44,27,89],[12,158,0],[12,158,0],[56,161,0],[192,161,0],[78,203,12],[78,203,12],[240,203,221],[30,176,0],[255,39,226],[142,234,0],[0,160,0],[0,160,0],[8,178,0],[8,178,0],[141,220,0],[0,4,0],[0,4,0],[0,170,0],[0,231,0],[239,4,40],[5,123,80],[0,159,0],[149,221,129],[75,216,113],[0,162,0],[114,116,43],[114,116,43],[114,116,43],[226,181,0],[226,184,0],[226,182,0],[226,183,0],[0,141,0],[0,5,0],[0,29,0],[0,81,0],[0,157,0],[0,157,0],[0,157,0],[0,157,0],[0,157,0],[0,157,0],[0,157,132],[0,100,0],[0,172,0],[0,82,0],[47,222,55],[47,222,55],[0,185,0],[105,171,0],[248,171,0],[111,32,0],[111,32,0],[95,8,121],[95,8,121],[138,53,82],[138,148,82],[237,69,5],[237,69,5],[237,69,42],[234,209,222],[234,209,222],null,[225,34,0],null,[233,69,31],[0,46,0],[0,46,0],[0,46,0],[0,232,0],[0,232,0],[0,232,0],[126,190,15],[0,168,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,4,0],[0,170,0],[0,170,0],[0,170,0],[0,170,0],[0,170,0],[0,170,0],[0,170,0],[0,159,0],[0,172,0],[0,157,0],[0,157,0],[0,157,0],[0,157,0],[0,10,0],[0,100,0],[0,100,0],[0,236,0],[0,128,0],[0,42,0],[0,93,0],[31,9,0],[31,9,0],[0,31,0],[0,31,0],[0,31,0],[0,31,0],[0,31,0],[0,31,0],[31,9,0],[31,9,0],[31,9,0],[31,9,0],[31,9,0],[31,9,0],[31,9,0],[0,32,50],[86,61,0],[182,65,0],[182,65,0],[182,65,0],[150,66,0],[150,66,0],[150,66,0],[85,67,0],[85,67,0],[85,67,0],[222,228,0],[222,228,0],[0,190,192],[0,190,192],[0,46,192],[226,68,14],[226,68,14],[226,68,190],[230,50,139],[230,50,139],[27,241,86],[27,241,86],[116,161,50],[116,161,196],[33,129,4],[33,129,4],[143,53,0],[143,129,0],[18,245,97],[18,245,49],[18,245,49],[116,249,222],[55,249,222],[47,249,222],[8,247,61],[8,247,61],[0,35,0],[0,33,0],[101,33,0],[0,31,9],[82,246,57],[49,18,29],[49,18,29],[82,7,0],[82,7,0],[97,193,0],[97,193,0],[0,90,0],[0,90,0],[0,90,0],[102,87,190],[102,87,190],[102,87,190],[142,91,62],[162,4,128],[163,193,139],[83,243,0],[105,253,0],[81,164,0],[201,78,0],[201,78,0],[142,4,0],[181,31,0],[248,19,0],[248,19,0],[0,251,0],[0,250,0],[184,39,28],[0,76,0],[0,194,0],[0,194,0],[124,10,55],[171,10,9],[124,11,129],[171,11,105],[101,194,0],[50,29,102],[101,29,102],[101,29,102],[0,238,0],[0,239,0],[0,46,0],[0,39,0],[0,199,0],[0,203,142],[0,68,99],[0,192,0],[0,208,0],[0,38,0],[0,35,0],[0,35,0],[82,246,58],[0,154,0],[0,153,0],[105,175,0],[105,175,0],[105,175,0],[0,29,152],[0,29,152],[0,68,99],[0,250,0],[184,20,28],[0,76,0],[0,238,0],[0,239,0],[0,26,0],[0,199,0],[192,53,128],[18,50,17],[18,50,17],[86,222,20],[86,24,20],[83,196,0],null,[183,26,74],[105,253,15],[0,143,0],[0,142,0],[0,216,0],[86,12,20],[163,193,139],[112,53,222],[112,53,222],null,[39,55,0],[155,215,0],[0,155,0],[81,164,0],[123,100,0],[100,195,0],[0,195,0],[0,195,0],[0,14,0],[92,22,187],[222,22,187],[0,167,0],[0,229,0],[0,128,0],[0,218,0],[222,22,187],[0,47,0],[0,179,0],[104,229,0],[178,229,0],[121,229,0],[0,229,0],[0,195,0],[0,115,0],[0,129,0],[0,223,0],[0,38,0],[0,191,0],[0,137,0],[0,246,0],[81,229,0],[0,223,0],[0,229,0],[0,195,0],[0,235,0],[0,92,0],null,[0,195,0],[0,195,0],[0,77,0],[0,73,0],[0,207,0],[0,118,0],[152,33,88],[99,190,92],[148,22,113],[69,22,18],[69,22,18],[243,92,82],[105,31,89],[105,31,89],[187,69,48],[187,69,48],[93,53,112],[93,62,112],[0,227,0],[0,227,0],[0,26,0],[107,9,131],[107,9,131],[88,33,12],[32,63,143],[0,127,0],[0,127,0],[152,61,29],[152,61,29],[0,71,95],[0,168,0],[0,168,0],[99,113,121],[91,43,9],[91,43,9],[121,113,114],[121,113,114],[18,66,0],[243,67,4],[106,65,240],[192,62,116],[203,34,55],[209,39,190],[209,46,139],[152,33,88],[22,209,33],[22,209,33],[82,129,5],[226,46,0],[226,46,0],[191,56,0],[0,114,0],[0,15,230],[0,15,230],[0,68,99],[0,68,99],[0,61,14],[0,28,226],[0,190,3],[0,190,3],[41,141,12],[243,152,0],[225,48,0],[225,48,0],[225,134,0],[0,34,15],[0,34,15],[8,188,0],[20,50,53],[82,224,228],[92,47,171],[92,47,171],[0,131,0],[143,9,10],[143,9,10],[0,251,0],[62,22,55],[0,83,0],[29,5,72],[29,5,72],[29,5,72],[158,202,0],[158,202,0],[87,139,209],[87,139,209],[0,20,0],[201,254,0],[230,22,50],[230,22,142],[16,102,0],[16,102,0],[243,195,0],[0,229,0],[92,22,55],[0,83,0],[0,142,0],[0,11,0],[0,152,0],[0,5,0],[0,97,0],[0,97,0],[0,60,222],[82,189,0],[190,189,0],[142,189,0],[0,229,0],[243,195,0],[51,5,173],[0,81,0],[0,60,86],[0,189,0],[0,195,0],[0,229,0],[0,135,0]]};
});

;
/* eslint-disable */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
    return;
  }

  root.radicalRedGrowthRateConstants = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Growth groups by Radical Red 4.1 internal species ID:
  // 0 Medium Fast, 1 Erratic, 2 Fluctuating, 3 Medium Slow, 4 Fast, 5 Slow.
  return { growthRatesBySpeciesId: [null,3,3,3,3,3,3,3,3,3,0,0,0,0,0,0,3,3,3,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,4,4,0,0,4,4,0,0,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,5,5,3,3,3,3,3,3,3,3,3,3,3,3,5,5,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,5,5,3,3,3,0,0,0,0,0,0,0,5,5,0,0,0,0,0,0,0,5,5,4,0,0,0,0,0,0,5,5,0,0,0,0,0,5,5,5,5,5,0,0,0,0,0,0,0,0,0,0,5,5,5,5,5,5,5,5,5,3,3,3,3,3,3,3,3,3,3,0,0,0,0,4,4,4,4,0,5,5,0,4,4,4,4,0,0,3,3,3,3,4,4,0,3,3,3,3,4,3,3,0,0,0,0,0,3,0,4,0,0,0,0,0,0,3,0,4,4,0,0,3,5,3,0,0,0,0,5,5,4,0,0,4,5,5,5,5,0,0,0,0,5,4,0,0,0,0,0,5,4,5,5,5,5,5,5,5,5,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,3,3,3,3,3,3,3,3,3,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,1,1,1,3,3,2,2,4,0,0,0,0,2,2,4,4,3,0,0,0,0,3,0,0,4,2,2,1,1,5,5,3,3,3,2,2,5,5,0,0,3,3,3,3,3,0,0,4,4,4,4,4,0,0,4,0,0,1,1,0,4,4,3,5,5,5,2,2,5,3,3,3,1,1,1,3,4,4,2,1,5,5,5,5,0,1,2,1,1,1,1,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,3,3,3,3,3,3,3,3,3,3,3,3,0,0,3,3,3,3,3,3,3,1,1,1,1,0,0,0,3,3,0,0,0,0,0,0,0,4,2,2,0,0,0,3,4,4,4,0,0,0,0,0,0,4,3,0,5,5,5,5,3,3,5,5,5,5,0,0,5,1,1,5,5,5,3,0,0,5,0,0,0,4,0,0,0,3,5,0,5,0,4,0,0,5,5,5,5,5,5,5,5,5,5,5,5,3,5,5,3,3,3,3,3,3,3,3,3,0,0,3,3,3,0,0,0,0,0,0,0,0,4,4,3,3,3,0,0,3,3,3,0,0,0,0,4,3,3,3,3,3,3,0,0,3,3,3,3,3,3,0,0,0,0,0,3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,4,4,3,3,3,3,3,3,0,0,5,5,5,0,0,0,0,0,0,0,0,0,4,0,0,0,0,3,3,3,5,5,5,0,0,3,3,3,5,5,5,0,0,0,0,0,0,3,3,0,0,0,0,0,0,5,5,5,5,0,0,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,3,0,0,0,0,0,0,5,5,5,5,5,5,5,null,5,5,5,5,5,null,3,3,3,3,3,3,3,3,3,0,0,3,3,3,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,5,0,0,0,0,0,0,0,0,0,5,5,5,5,4,0,0,0,0,0,0,0,0,5,5,5,5,5,5,5,0,0,0,5,0,0,5,5,3,3,3,3,0,0,0,0,0,0,0,5,5,5,0,0,0,0,0,0,3,3,0,0,5,5,5,0,0,0,3,3,3,3,0,3,3,0,3,0,5,5,5,5,5,3,0,0,5,5,5,3,3,3,5,3,4,5,0,5,5,0,1,4,3,0,5,5,5,5,5,5,5,0,5,3,5,5,4,5,5,null,3,3,3,3,3,3,3,3,3,0,0,0,0,5,5,0,0,5,3,3,3,3,3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,4,5,5,0,0,0,0,4,5,3,3,5,0,0,0,0,0,0,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,0,0,0,0,0,0,0,0,0,0,0,3,3,3,0,0,null,5,null,0,5,5,5,0,0,0,0,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,3,null,null,null,null,null,null,null,null,5,5,5,5,5,5,5,5,0,5,5,0,0,null,0,0,0,0,0,null,null,null,null,null,null,null,0,3,3,3,3,3,3,3,3,3,3,0,0,3,3,3,0,0,0,4,4,0,0,0,0,0,0,4,4,3,3,3,1,1,1,0,0,0,5,5,3,3,0,0,3,3,0,0,5,5,5,0,0,0,0,0,4,0,0,0,0,0,0,0,0,0,5,5,4,0,0,0,5,5,5,5,0,5,5,5,5,5,5,5,5,5,0,5,5,5,null,null,3,5,5,5,5,5,3,3,0,5,4,null,5,5,5,5,0,0,0,0,0,0,null,0,0,5,5,5,0,4,0,0,null,3,3,3,0,0,5,5,5,0,5,5,3,5,0,5,5,5,0,5,5,5,5,5,0,0,3,1,1,0,3,5,0,5,5,0,0,0,5,5,5,5,5,5,0,5,5,5,5,0,0,0,0,0,0,0,3,3,5,5,5,1,1,5,5,0,0,0,4,4,0,0,0,5,5,3,3,3,0,0,3,3,0,0,0,0,5,5,5,5,1,1,0,0,4,4,3,3,5,4,3,3,3,0,0,5,4,4,3,3,3,3,3,5,1,3,3,3,3,3,3,3,3,3,3,3,3,0,0,5,5,1,0,5,5,5,5,0,0,1,5,5,5,5,5,0,5,1,5,5,5,0,null,null,null] };
});


;
/* eslint-disable */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
    return;
  }

  var api = factory();
  root.radicalRedItemConstants = api;
  root.rrItems = api.items;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  return {
  "items": [
    "None",
    "Master Ball",
    "Ultra Ball",
    "Great Ball",
    "Poke Ball",
    "Safari Ball",
    "Net Ball",
    "Dive Ball",
    "Nest Ball",
    "Repeat Ball",
    "Timer Ball",
    "Luxury Ball",
    "Premier Ball",
    "Potion",
    "Antidote",
    "Burn Heal",
    "Ice Heal",
    "Awakening",
    "Paralyze Heal",
    "Full Restore",
    "Max Potion",
    "Hyper Potion",
    "Super Potion",
    "Full Heal",
    "Revive",
    "Max Revive",
    "Fresh Water",
    "Soda Pop",
    "Lemonade",
    "Moomoo Milk",
    "EnergyPowder",
    "Energy Root",
    "Heal Powder",
    "Revival Herb",
    "Ether",
    "Max Ether",
    "Elixir",
    "Max Elixir",
    "Lava Cookie",
    "Blue Flute",
    "Yellow Flute",
    "Red Flute",
    "Black Flute",
    "White Flute",
    "Berry Juice",
    "Sacred Ash",
    "Shoal Salt",
    "Shoal Shell",
    "Red Shard",
    "Blue Shard",
    "Yellow Shard",
    "Green Shard",
    "Rage Candy Bar",
    "Old Gateau",
    "Casteliacone",
    "Dream Patch",
    "Shalour Sable",
    "Health Wing",
    "Muscle Wing",
    "Resist Wing",
    "Genius Wing",
    "Clever Wing",
    "Swift Wing",
    "HP Up",
    "Protein",
    "Iron",
    "Carbos",
    "Calcium",
    "Rare Candy",
    "PP Up",
    "Zinc",
    "PP Max",
    "Ability Pill",
    "Guard Spec.",
    "Dire Hit",
    "X Attack",
    "X Defend",
    "X Speed",
    "X Accuracy",
    "X Sp. Atk",
    "Poke Doll",
    "Fluffy Tail",
    "Big Malasada",
    "Super Repel",
    "Max Repel",
    "Escape Rope",
    "Repel",
    "Link Cable",
    "Protector",
    "Electirizer",
    "Magmarizer",
    "Dubious Disc",
    "Reaper Cloth",
    "Sun Stone",
    "Moon Stone",
    "Fire Stone",
    "ThunderStone",
    "Water Stone",
    "Leaf Stone",
    "Shiny Stone",
    "Dusk Stone",
    "Dawn Stone",
    "Ice Stone",
    "TinyMushroom",
    "Big Mushroom",
    "BalmMushroom",
    "Pearl",
    "Big Pearl",
    "Stardust",
    "Star Piece",
    "Nugget",
    "Heart Scale",
    "Rare Bone",
    "Pearl String",
    "Comet Shard",
    "Big Nugget",
    "Honey",
    "Pretty Wing",
    "Oval Stone",
    "Razor Claw",
    "Razor Fang",
    "Orange Mail",
    "Harbor Mail",
    "Glitter Mail",
    "Mech Mail",
    "Wood Mail",
    "Wave Mail",
    "Bead Mail",
    "Shadow Mail",
    "Tropic Mail",
    "Dream Mail",
    "Fab Mail",
    "Retro Mail",
    "Cheri Berry",
    "Chesto Berry",
    "Pecha Berry",
    "Rawst Berry",
    "Aspear Berry",
    "Leppa Berry",
    "Oran Berry",
    "Persim Berry",
    "Lum Berry",
    "Sitrus Berry",
    "Figy Berry",
    "Wiki Berry",
    "Mago Berry",
    "Aguav Berry",
    "Iapapa Berry",
    "Razz Berry",
    "Bluk Berry",
    "Nanab Berry",
    "Wepear Berry",
    "Pinap Berry",
    "Pomeg Berry",
    "Kelpsy Berry",
    "Qualot Berry",
    "Hondew Berry",
    "Grepa Berry",
    "Tamato Berry",
    "Cornn Berry",
    "Magost Berry",
    "Rabuta Berry",
    "Nomel Berry",
    "Spelon Berry",
    "Pamtre Berry",
    "Watmel Berry",
    "Durin Berry",
    "Belue Berry",
    "Liechi Berry",
    "Ganlon Berry",
    "Salac Berry",
    "Petaya Berry",
    "Apicot Berry",
    "Lansat Berry",
    "Starf Berry",
    "Enigma Berry",
    "Prism Scale",
    "Sachet",
    "Whip Dream",
    "BrightPowder",
    "White Herb",
    "Macho Brace",
    "Exp. Share",
    "Quick Claw",
    "Soothe Bell",
    "Mental Herb",
    "Choice Band",
    "King's Rock",
    "SilverPowder",
    "Amulet Coin",
    "Cleanse Tag",
    "Soul Dew",
    "Deep Sea Tooth",
    "Deep Sea Scale",
    "Smoke Ball",
    "Everstone",
    "Focus Band",
    "Lucky Egg",
    "Scope Lens",
    "Metal Coat",
    "Leftovers",
    "Dragon Scale",
    "Light Ball",
    "Soft Sand",
    "Hard Stone",
    "Miracle Seed",
    "Black Glasses",
    "Black Belt",
    "Magnet",
    "Mystic Water",
    "Sharp Beak",
    "Poison Barb",
    "Never-Melt Ice",
    "Spell Tag",
    "Twisted Spoon",
    "Charcoal",
    "Dragon Fang",
    "Silk Scarf",
    "Upgrade",
    "Shell Bell",
    "Sea Incense",
    "Lax Incense",
    "Lucky Punch",
    "Metal Powder",
    "Thick Club",
    "Leek Stick",
    "Strawberry Sweet",
    "Berry Sweet",
    "Love Sweet",
    "Clover Sweet",
    "Flower Sweet",
    "Ribbon Sweet",
    "Star Sweet",
    "Sweet Apple",
    "Tart Apple",
    "Cracked Pot",
    "Chipped Pot",
    "Galar Cuff",
    "Galar Crown",
    "Cherish Ball",
    "Dusk Ball",
    "Heal Ball",
    "Quick Ball",
    "Fast Ball",
    "Level Ball",
    "Lure Ball",
    "Heavy Ball",
    "Love Ball",
    "Friend Ball",
    "Moon Ball",
    "Sport Ball",
    "Beast Ball",
    "Dream Ball",
    "Park Ball",
    "Red Scarf",
    "Blue Scarf",
    "Pink Scarf",
    "Green Scarf",
    "Yellow Scarf",
    "Mach Bike",
    "Coin Case",
    "Itemfinder",
    "Old Rod",
    "Good Rod",
    "Super Rod",
    "S.S. Ticket",
    "Contest Pass",
    "Z-Power Ring",
    "Wailmer Pail",
    "Devon Goods",
    "Soot Sack",
    "Basement Key",
    "Acro Bike",
    "PokeBlock Case",
    "Letter",
    "Eon Ticket",
    "Red Orb",
    "Blue Orb",
    "Scanner",
    "Go-Goggles",
    "Meteorite",
    "RM. 1 Key",
    "RM. 2 Key",
    "RM. 4 Key",
    "RM. 6 Key",
    "Storage Key",
    "Root Fossil",
    "Claw Fossil",
    "Devon Scope",
    "TM01",
    "TM02",
    "TM03",
    "TM04",
    "TM05",
    "TM06",
    "TM07",
    "TM08",
    "TM09",
    "TM10",
    "TM11",
    "TM12",
    "TM13",
    "TM14",
    "TM15",
    "TM16",
    "TM17",
    "TM18",
    "TM19",
    "TM20",
    "TM21",
    "TM22",
    "TM23",
    "TM24",
    "TM25",
    "TM26",
    "TM27",
    "TM28",
    "TM29",
    "TM30",
    "TM31",
    "TM32",
    "TM33",
    "TM34",
    "TM35",
    "TM36",
    "TM37",
    "TM38",
    "TM39",
    "TM40",
    "TM41",
    "TM42",
    "TM43",
    "TM44",
    "TM45",
    "TM46",
    "TM47",
    "TM48",
    "TM49",
    "TM50",
    "HM01",
    "HM02",
    "HM03",
    "HM04",
    "HM05",
    "HM06",
    "HM07",
    "HM08",
    "Dynamax Band",
    "Gold Teeth",
    "Oak's Parcel",
    "Poke Flute",
    "Secret Key",
    "Bike Voucher",
    "Mega Ring",
    "Old Amber",
    "Card Key",
    "Lift Key",
    "Helix Fossil",
    "Dome Fossil",
    "Silph Scope",
    "Bicycle",
    "Town Map",
    "Stat Scanner",
    "Poke Rider",
    "TM Case",
    "Berry Pouch",
    "Teachy TV",
    "Tri-Pass",
    "Rainbow Pass",
    "Tea",
    "Mystic Ticket",
    "Aurora Ticket",
    "Locater",
    "Ruby",
    "Sapphire",
    "-DONT USE-",
    "TM51",
    "TM52",
    "TM53",
    "TM54",
    "TM55",
    "TM56",
    "TM57",
    "TM58",
    "TM59",
    "TM60",
    "TM61",
    "TM62",
    "TM63",
    "TM64",
    "TM65",
    "TM66",
    "TM67",
    "TM68",
    "TM69",
    "TM70",
    "TM71",
    "TM72",
    "TM73",
    "TM74",
    "TM75",
    "TM76",
    "TM77",
    "TM78",
    "TM79",
    "TM80",
    "TM81",
    "TM82",
    "TM83",
    "TM84",
    "TM85",
    "TM86",
    "TM87",
    "TM88",
    "TM89",
    "TM90",
    "TM91",
    "TM92",
    "TM93",
    "TM94",
    "TM95",
    "TM96",
    "TM97",
    "TM98",
    "TM99",
    "TM100",
    "TM101",
    "TM102",
    "TM103",
    "TM104",
    "TM105",
    "TM106",
    "TM107",
    "TM108",
    "TM109",
    "TM110",
    "TM111",
    "TM112",
    "TM113",
    "TM114",
    "TM115",
    "TM116",
    "TM117",
    "TM118",
    "TM119",
    "TM120",
    "Occa Berry",
    "Passho Berry",
    "Wacan Berry",
    "Rindo Berry",
    "Yache Berry",
    "Chople Berry",
    "Kebia Berry",
    "Shuca Berry",
    "Coba Berry",
    "Payapa Berry",
    "Tanga Berry",
    "Charti Berry",
    "Kasib Berry",
    "Haban Berry",
    "Colbur Berry",
    "Babiri Berry",
    "Chilan Berry",
    "Micle Berry",
    "Custap Berry",
    "Jacoba Berry",
    "Rowap Berry",
    "Roseli Berry",
    "Kee Berry",
    "Marang Berry",
    "Oval Charm",
    "Shiny Charm",
    "Rainbow Wing",
    "Silver Wing",
    "Magma Stone",
    "Light Stone",
    "Dark Stone",
    "Sun Flute",
    "Moon Flute",
    "Gracidea",
    "DNA Splicers",
    "Reveal Glass",
    "Prison Bottle",
    "N-Solarizer",
    "Necrozmizer",
    "Rusty Sword",
    "Rusty Shield",
    "Adamant Orb",
    "Lustrous Orb",
    "Griseous Orb",
    "Fist Plate",
    "Sky Plate",
    "Toxic Plate",
    "Earth Plate",
    "Stone Plate",
    "Insect Plate",
    "Spooky Plate",
    "Iron Plate",
    "Flame Plate",
    "Splash Plate",
    "Meadow Plate",
    "Zap Plate",
    "Mind Plate",
    "Icicle Plate",
    "Draco Plate",
    "Dread Plate",
    "Pixie Plate",
    "Fight Memory",
    "Flying Memory",
    "Poison Memory",
    "Ground Memory",
    "Rock Memory",
    "Bug Memory",
    "Ghost Memory",
    "Steel Memory",
    "Fire Memory",
    "Water Memory",
    "Grass Memory",
    "Electric Memory",
    "Psychic Memory",
    "Ice Memory",
    "Dragon Memory",
    "Dark Memory",
    "Fairy Memory",
    "Burn Drive",
    "Douse Drive",
    "Shock Drive",
    "Chill Drive",
    "Red Nectar",
    "Yellow Nectar",
    "Pink Nectar",
    "Purple Nectar",
    "Necrozium Z",
    "Venusaurite",
    "Charzardite X",
    "Charzardite Y",
    "Blastoisnite",
    "Beedrillite",
    "Pidgeotite",
    "Alakazite",
    "Slowbronite",
    "Gengarite",
    "Kangaskanite",
    "Pinsirite",
    "Gyaradosite",
    "Aerodactlite",
    "Mewtwonite X",
    "Mewtwonite Y",
    "Ampharosite",
    "Steelixite",
    "Scizorite",
    "Heracronite",
    "Houndoomnite",
    "Tyranitarite",
    "Sceptilite",
    "Blazikenite",
    "Swampertite",
    "Gardevoirite",
    "Sablenite",
    "Mawilite",
    "Aggronite",
    "Medichamite",
    "Manectite",
    "Sharpedonite",
    "Cameruptite",
    "Altarianite",
    "Banettite",
    "Absolite",
    "Glalitite",
    "Salamencite",
    "Metagrossite",
    "Latiasite",
    "Latiosite",
    "Lopunnite",
    "Garchompite",
    "Lucarionite",
    "Abomasite",
    "Galladite",
    "Audinite",
    "Diancite",
    "Normalium Z",
    "Fightinium Z",
    "Flyinium Z",
    "Poisonium Z",
    "Groundium Z",
    "Rockium Z",
    "Buginium Z",
    "Ghostium Z",
    "Steelium Z",
    "Firium Z",
    "Waterium Z",
    "Grassium Z",
    "Electrium Z",
    "Psychium Z",
    "Icium Z",
    "Dragonium Z",
    "Darkinium Z",
    "Fairium Z",
    "Alorichium Z",
    "Decidium Z",
    "Eevium Z",
    "Incinium Z",
    "Kommonium Z",
    "Lunalium Z",
    "Lycanium Z",
    "Marshadium Z",
    "Mewnium Z",
    "Mimikium Z",
    "Pikanium Z",
    "Pikshunium Z",
    "Primarium Z",
    "Snorlium Z",
    "Solganium Z",
    "Tapunium Z",
    "Booster Energy",
    "Loaded Dice",
    "Clear Amulet",
    "Ability Shield",
    "Mirror Herb",
    "Upgrade",
    "Electirizer",
    "Cornerstone Mask",
    "Hearthflame Mask",
    "Wellspring Mask",
    "Teal Mask",
    "Burnt Seed",
    "Magmarizer",
    "Relic Crown",
    "Skull Fossil",
    "Armor Fossil",
    "Cover Fossil",
    "Plume Fossil",
    "Jaw Fossil",
    "Sail Fossil",
    "Bird Fossil",
    "Fish Fossil",
    "Drake Fossil",
    "Dino Fossil",
    "Odd Keystone",
    "Bottle Cap",
    "Gold Bottle Cap",
    "Wishing Piece",
    "Power Bracer",
    "Power Belt",
    "Power Lens",
    "Power Band",
    "Power Anklet",
    "Power Weight",
    "Luck Incense",
    "Full Incense",
    "Odd Incense",
    "Pure Incense",
    "Rock Incense",
    "Rose Incense",
    "Wave Incense",
    "Normal Gem",
    "Fighting Gem",
    "Flying Gem",
    "Poison Gem",
    "Ground Gem",
    "Rock Gem",
    "Bug Gem",
    "Ghost Gem",
    "Steel Gem",
    "Fire Gem",
    "Water Gem",
    "Grass Gem",
    "Electric Gem",
    "Psychic Gem",
    "Ice Gem",
    "Dragon Gem",
    "Dark Gem",
    "Fairy Gem",
    "Wide Lens",
    "Muscle Band",
    "Wise Glasses",
    "Expert Belt",
    "Light Clay",
    "Life Orb",
    "Power Herb",
    "Toxic Orb",
    "Flame Orb",
    "Quick Powder",
    "Focus Sash",
    "Zoom Lens",
    "Metronome",
    "Iron Ball",
    "Lagging Tail",
    "Destiny Knot",
    "Black Sludge",
    "Icy Rock",
    "Smooth Rock",
    "Heat Rock",
    "Damp Rock",
    "Grip Claw",
    "Choice Scarf",
    "Choice Specs",
    "Sticky Barb",
    "Shed Shell",
    "Big Root",
    "Eviolite",
    "Float Stone",
    "Rocky Helmet",
    "Air Balloon",
    "Red Card",
    "Ring Target",
    "Binding Band",
    "Absorb Bulb",
    "Cell Battery",
    "Eject Button",
    "Weakness Policy",
    "Assault Vest",
    "Luminous Moss",
    "Snowball",
    "Safety Goggles",
    "Adrenaline Orb",
    "Terrain Extender",
    "Protective Pads",
    "Electric Seed",
    "Grassy Seed",
    "Misty Seed",
    "Psychic Seed",
    "Eject Pack",
    "Room Service",
    "Blunder Policy",
    "Heavy-Duty Boots",
    "Utility Umbrella",
    "Throat Spray",
    "Machampite",
    "Laprasite",
    "Butterfrite",
    "Garbodorite",
    "Snorlaxite",
    "Kinglerite",
    "Toxtricitite",
    "Coalossite",
    "Duraludite",
    "Drednawite",
    "Copperajite",
    "Applite",
    "Orbeetlite",
    "Grimmsnite",
    "Medicine",
    "Centiskite",
    "Sandacondite",
    "Alcremite",
    "Eternamax Orb",
    "Punching Glove",
    "Covert Cloak",
    "Free Space22"
  ],
  "itemDescriptions": [
    "",
    "The best Ball with the ultimate performance. It will catch any wild Pokemon without fail.",
    "A very high-grade Ball that offers a higher Pokemon catch rate than a Great Ball.",
    "A good, quality Ball that offers a higher Pokemon catch rate than a standard Poke Ball.",
    "A Ball thrown to catch a wild Pokemon. It is designed in a capsule style.",
    "A special Ball that is used only in the Safari Zone. It is finished in a camouflage pattern.",
    "A somewhat different Ball that works especially well on Water- and Bug-type Pokemon.",
    "A somewhat different Ball that works especially well on Pokemon deep in the sea.",
    "A somewhat different Ball that works especially well on weaker Pokemon.",
    "A somewhat different Ball that works especially well on Pokemon caught before.",
    "A somewhat different Ball that becomes progressively better the more turns there are in a battle.",
    "A comfortable Ball that makes a captured wild Pokemon quickly grow friendly.",
    "A rare Ball that has been specially made to commemorate an event of some sort.",
    "A spray-type wound medicine. It restores the HP of one Pokemon by 20 points.",
    "A spray-type medicine. It heals one Pokemon from a poisoning.",
    "A spray-type medicine. It heals one Pokemon of a burn.",
    "A spray-type medicine. It defrosts a frozen Pokemon.",
    "A spray-type medicine. It awakens a sleeping Pokemon.",
    "A spray-type medicine. It heals one Pokemon from paralysis.",
    "A medicine that fully restores the HP and heals any status problems of one Pokemon.",
    "A spray-type wound medicine. It fully restores the HP of one Pokemon.",
    "A spray-type wound medicine. It restores the HP of one Pokemon by 200 points.",
    "A spray-type wound medicine. It restores the HP of one Pokemon by 50 points.",
    "A spray-type medicine. It heals all the status problems of one Pokemon.",
    "A medicine that revives a fainted Pokemon, restoring HP by half the maximum amount.",
    "A medicine that revives a fainted Pokemon, restoring HP fully.",
    "Water with a high mineral content. It restores the HP of one Pokemon by 50 points.",
    "A fizzy soda drink. It restores the HP of one Pokemon by 60 points.",
    "A very sweet drink. It restores the HP of one Pokemon by 80 points.",
    "Highly nutritious milk. It restores the HP of one Pokemon by 100 points.",
    "A very bitter medicine powder. It restores the HP of one Pokemon by 50 points.",
    "A very bitter root. It restores the HP of one Pokemon by 200 points.",
    "A very bitter medicine powder. It heals all the status problems of one Pokemon.",
    "A very bitter medicinal herb. It revives a fainted Pokemon, restoring HP fully.",
    "Restores a selected move's PP by 10 points for one Pokemon.",
    "Fully restores a selected move's PP for one Pokemon.",
    "Restores the PP of all moves for one Pokemon by 10 points each.",
    "Fully restores the PP of all moves for one Pokemon.",
    "Lavaridge Town's local specialty. It heals all the status problems of one Pokemon.",
    "A blue glass flute that awakens a sleeping Pokemon.",
    "A yellow glass flute that snaps one Pokemon out of confusion.",
    "A red glass flute that snaps one Pokemon out of infatuation.",
    "A black glass flute. When blown, it makes wild Pokemon levels higher.",
    "A white glass flute. When blown, it makes wild Pokemon levels lower.",
    "A 100% pure juice. It restores the HP of one Pokemon by 20 points.",
    "Revives all fainted Pokemon, restoring HP fully.",
    "Pure salt obtained from deep inside the Shoal Cave. It is extremely salty.",
    "A pretty seashell found deep inside the Shoal Cave. It is striped in blue and white.",
    "A small red shard. It appears to be from some sort of a tool made long ago.",
    "A small blue shard. It appears to be from some sort of a tool made long ago.",
    "A small yellow shard. It appears to be from some sort of a tool made long ago.",
    "A small green shard. It appears to be from some sort of a tool made long ago.",
    "Mahogany Town's famous candy. It heals all the status conditions of a Pokemon.",
    "The Old Chateau's hidden specialty. It heals all the status conditions of a Pokemon.",
    "Castelia City's specialty, soft-serve ice cream. It heals all the status problems of a Pokemon.",
    "A patch that allows a Pokemon to switch to its hidden ability or vice versa.",
    "Shalour City's famous shortbread. It heals all the status conditions of a Pokemon.",
    "An item for use on a Pokemon. It slightly increases the base HP of a single Pokemon.",
    "An item for use on a Pokemon. It slightly increases the base Attack stat of a single Pokemon.",
    "An item for use on a Pokemon. It slightly increases the base Defense stat of a single Pokemon.",
    "An item for use on a Pokemon. It slightly increases the base Sp. Atk stat of a single Pokemon.",
    "An item for use on a Pokemon. It slightly increases the base Sp. Def stat of a single Pokemon.",
    "An item for use on a Pokemon. It slightly increases the base Speed stat of a single Pokemon.",
    "A nutritious drink for Pokemon. It raises the base HP of one Pokemon.",
    "A nutritious drink for Pokemon. It raises the base Attack stat of one Pokemon.",
    "A nutritious drink for Pokemon. It raises the base Defense stat of one Pokemon.",
    "A nutritious drink for Pokemon. It raises the base Speed stat of one Pokemon.",
    "A nutritious drink for Pokemon. It raises the base Sp. Atk stat of one Pokemon.",
    "A candy that is packed with energy. It raises the level of a Pokemon by one.",
    "Slightly raises the maximum PP of a selected move for one Pokemon.",
    "A nutritious drink for Pokemon. It raises the base Sp. Def stat of one Pokemon.",
    "Raises the PP of a selected move to its maximum level for one Pokemon.",
    "A pill that can swap a Pokemon's ability.",
    "An item that prevents stat reduction among party Pokemon for five turns after use.",
    "Raises the critical-hit ratio of Pokemon in battle. Wears off if the Pokemon is withdrawn.",
    "Raises the Attack stat of Pokemon in battle. Wears off if the Pokemon is withdrawn.",
    "Raises the Defense stat of Pokemon in battle. Wears off if the Pokemon is withdrawn.",
    "Raises the Speed stat of Pokemon in battle. Wears off if the Pokemon is withdrawn.",
    "Raises the accuracy stat of Pokemon in battle. Wears off if the Pokemon is withdrawn.",
    "Raises the Sp. Atk stat of Pokemon in battle. Wears off if the Pokemon is withdrawn.",
    "An attractive doll. Use it to flee from any battle with a wild Pokemon.",
    "An attractive item. Use it to flee from any battle with a wild Pokemon.",
    "It is Alola region's local specialty. It can be used once to heal all the status conditions of a Pokemon.",
    "Prevents weak wild Pokemon from appearing for 200 steps.",
    "Prevents weak wild Pokemon from appearing for 250 steps.",
    "A long, durable rope. Use it to escape instantly from a cave or a dungeon.",
    "Prevents weak wild Pokemon from appearing for 100 steps.",
    "An intriguing cable used for linking unknown devices. It helps certain kinds of Pokemon to evolve.",
    "A protective item of some sort. It is extremely stiff and heavy. It is loved by a certain Pokemon.",
    "A box packed with a tremendous amount of electric energy. It is loved by a certain Pokemon.",
    "A box packed with a tremendous amount of magma energy. It is loved by a certain Pokemon.",
    "A transparent device overflowing with dubious data. Its producer is unknown.",
    "A special cloth to be held by a Dusknoir. Moves used by the held Pokemon cannot miss.",
    "A peculiar stone that makes certain species of Pokemon evolve. It is as red as the sun.",
    "A peculiar stone that makes certain species of Pokemon evolve. It is as black as the night sky.",
    "A peculiar stone that makes certain species of Pokemon evolve. It is colored orange.",
    "A peculiar stone that makes certain species of Pokemon evolve. It has a thunderbolt pattern.",
    "A peculiar stone that makes certain species of Pokemon evolve. It is a clear light blue.",
    "A peculiar stone that makes certain species of Pokemon evolve. It has a leaf pattern.",
    "A peculiar stone that makes certain species of Pokemon evolve. It shines with a dazzling light.",
    "A peculiar stone that makes certain species of Pokemon evolve. It is as dark as dark can be.",
    "A peculiar stone that makes certain species of Pokemon evolve. It sparkles like eyes.",
    "A stone that can make certain species of Pokemon evolve. It has a snowflake pattern.",
    "A small and rare mushroom. It is quite popular among certain people.",
    "A large and rare mushroom. It is very popular among certain people.",
    "A rare mushroom that gives off a nice fragrance. It can be sold at a high price to shops.",
    "A relatively small pearl that sparkles in a pretty silver color. It can be sold cheaply.",
    "A quite-large pearl that sparkles in a pretty silver color. It can be sold at a high price.",
    "A pretty red sand with a loose, silky feel. It can be sold at a high price.",
    "A shard of a pretty gem that sparkles in a red color. It can be sold at a high price.",
    "A nugget of pure gold that gives off a lustrous gleam. It can be sold at a high price.",
    "A pretty, heart-shaped scale that is extremely rare. It glows faintly in the colors of a rainbow.",
    "A bone that is extremely valuable for archaeology. It can be sold for a high price to shops.",
    "Very large pearls that sparkle in a pretty silver color. They can be sold at a high price to shops.",
    "A shard that fell to the ground when a comet approached. It can be sold at a high price to shops.",
    "A big nugget of pure gold that gives off a lustrous gleam. It can be sold at a high price to shops.",
    "A sweet honey collected by a Pokemon. It has a lush aroma and can be sold for a low price at shops.",
    "Though this feather is beautiful, it's just a regular feather and has no effect on Pokemon.",
    "A peculiar stone that makes a certain species of Pokemon evolve. It's shaped like an egg.",
    "An item to be held by a Pokemon. It is a sharply hooked claw that ups the holder's critical-hit ratio.",
    "An item to be held by a Pokemon. It may cause the foe to flinch when the holder inflicts damage.",
    "A piece of Mail featuring a cute Zigzagoon print. It is to be held by a Pokemon.",
    "A piece of Mail featuring a cute Wingull print. It is to be held by a Pokemon.",
    "A piece of Mail featuring a cute Pikachu print. It is to be held by a Pokemon.",
    "A piece of Mail featuring a cute Magnemite print. It is to be held by a Pokemon.",
    "A piece of Mail featuring a cute Slakoth print. It is to be held by a Pokemon.",
    "A piece of Mail featuring a cute Wailmer print. It is to be held by a Pokemon.",
    "A piece of Mail to be held by a Pokemon. It will bear the print of the Pokemon holding it.",
    "A piece of Mail featuring a cute Duskull print. It is to be held by a Pokemon.",
    "A piece of Mail featuring a cute Bellossom print. It is to be held by a Pokemon.",
    "A piece of Mail to be held by a Pokemon. It will bear the print of the Pokemon holding it.",
    "A piece of Mail featuring a gorgeous, extravagant print. It is to be held by a Pokemon.",
    "A piece of Mail featuring a print of three cute Pokemon. It is to be held by a Pokemon.",
    "When held by a Pokemon, it will be used in battle to heal paralysis.",
    "When held by a Pokemon, it will be used in battle to wake up.",
    "When held by a Pokemon, it will be used in battle to cure poison.",
    "When held by a Pokemon, it will be used in battle to heal a burn.",
    "When held by a Pokemon, it will be used in battle for defrosting.",
    "When held by a Pokemon, it will be used in battle to restore 10 PP.",
    "When held by a Pokemon, it will be used in battle to restore 10 HP.",
    "When held by a Pokemon, it will be used in battle to lift confusion.",
    "When held by a Pokemon, it will be used in battle to heal any problem.",
    "When held by a Pokemon, it will be used in battle to restore 25% HP.",
    "A hold item that restores HP but may cause confusion when used.",
    "A hold item that restores HP but may cause confusion when used.",
    "A hold item that restores HP but may cause confusion when used.",
    "A hold item that restores HP but may cause confusion when used.",
    "A hold item that restores HP but may cause confusion when used.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Using it on a Pokemon makes it friendlier, but also lowers HP.",
    "Using it on a Pokemon makes it friendlier, but also lowers Attack.",
    "Using it on a Pokemon makes it friendlier, but also lowers Defense.",
    "Using it on a Pokemon makes it friendlier, but also lowers Sp. Atk.",
    "Using it on a Pokemon makes it friendlier, but also lowers Sp. Def.",
    "Using it on a Pokemon makes it friendlier, but also lowers Speed.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "When held by a Pokemon, it raises the Attack stat in a pinch.",
    "When held by a Pokemon, it raises the Defense stat in a pinch.",
    "When held by a Pokemon, it raises the Speed stat in a pinch.",
    "When held by a Pokemon, it raises the Sp. Atk stat in a pinch.",
    "When held by a Pokemon, it raises the Sp. Def stat in a pinch.",
    "When held by a Pokemon, it raises the critical-hit ratio in a pinch.",
    "When held by a Pokemon, it sharply raises one stat in a pinch.",
    "Can be ground up into a powder as an ingredient for medicine.",
    "A mysterious scale that evolves certain Pokemon. It shines in rainbow colors.",
    "A sachet filled with fragrances that are slightly overwhelming. It is loved by a certain Pokemon.",
    "A soft and sweet treat made of whipped and whirled cream. It is loved by a certain Pokemon.",
    "An item to be held by a Pokemon. It casts a tricky glare that lowers the opponent's accuracy.",
    "An item to be held by a Pokemon. It restores any lowered stat in battle. It can be used only once.",
    "An item to be held by a Pokemon. It promotes strong growth but lowers Speed while it is held.",
    "Turning on this special device will allow all Pokemon in your party to receive Exp. from battles.",
    "An item to be held by a Pokemon. A light and sharp claw. The holder may be able to strike first.",
    "An item to be held by a Pokemon. A bell with a comforting chime that makes the holder calm and friendly.",
    "An item to be held by a Pokemon. It snaps the holder out of infatuation. It can be used once.",
    "An item to be held by a Pokemon. This headband ups Attack, but allows the use of only one move.",
    "A peculiar stone that makes certain species of Pokemon evolve. Real king stuff.",
    "An item to be held by a Pokemon. A shiny silver powder that boosts the power of Bug-type moves.",
    "A held item that doubles battle money if the holding Pokemon is in the party.",
    "An item to be held by a Pokemon. It repels wild Pokemon if the holder is first in the party.",
    "An orb to be held by a Latios or Latias. Raises the power of Psychic and Dragon-type moves.",
    "An item to be held by a Pokemon. A fang that gleams a sharp silver. It raises the Sp. Atk stat.",
    "An item to be held by a Pokemon. A scale that shines a faint pink. It raises the Sp. Def stat.",
    "An item to be held by a Pokemon. The holding Pokemon can flee from any wild Pokemon for sure.",
    "An item to be held by a Pokemon. The holding Pokemon is prevented from evolving.",
    "An item to be held by a Pokemon. The holding Pokemon may endure an attack, leaving just 1 HP.",
    "An item to be held by a Pokemon. An egg filled with happiness that earns extra Exp. points in battle.",
    "An item to be held by a Pokemon. A lens that boosts the critical-hit ratio of the holding Pokemon.",
    "An item to be held by a Pokemon. A special metallic film that boosts the power of Steel-type moves.",
    "An item to be held by a Pokemon. The holding Pokemon gradually regains HP during battle.",
    "A thick and tough scale. A Dragon-type Pokemon may be holding it.",
    "An orb to be held by a Pikachu that raises offensive stats. Touching it may cause a shock.",
    "An item to be held by a Pokemon. A loose, silky sand that boosts the power of Ground-type moves.",
    "An item to be held by a Pokemon. An unbreakable stone that boosts the power of Rock-type moves.",
    "An item to be held by a Pokemon. A seed imbued with life that boosts the power of Grass-type moves.",
    "An item to be held by a Pokemon. A shady-looking pair of glasses that boosts Dark-type moves.",
    "An item to be held by a Pokemon. A belt that boosts determination and Fighting-type moves.",
    "An item to be held by a Pokemon. A powerful magnet that boosts the power of Electric-type moves.",
    "An item to be held by a Pokemon. A teardrop-shaped gem that boosts the power of Water-type moves.",
    "An item to be held by a Pokemon. A long, sharp beak that boosts the power of Flying-type moves.",
    "An item to be held by a Pokemon. A small, poisonous barb that boosts the power of Poison-type moves.",
    "An item to be held by a Pokemon. A piece of ice that repels heat and boosts Ice-type moves.",
    "An item to be held by a Pokemon. A sinister, eerie tag that boosts Ghost-type moves.",
    "An item to be held by a Pokemon. A spoon imbued with telekinetic power boosts Psychic-type moves.",
    "An item to be held by a Pokemon. A combustible fuel that boosts the power of Fire-type moves.",
    "An item to be held by a Pokemon. A hard and sharp fang that boosts the power of Dragon-type moves.",
    "An item to be held by a Pokemon. A sumptuous scarf that boosts the power of Normal-type moves.",
    "A transparent device filled with all sorts of data. It is made by Silph Co.",
    "An item to be held by a Pokemon. The holding Pokemon regains some HP upon striking the foe.",
    "An item to be held by a Pokemon. It slightly boosts the power of Water-type moves.",
    "An item to be held by a Pokemon. Its tricky aroma slightly reduces the foe's accuracy.",
    "A glove to be held by a Chansey. It raises Chansey's critical-hit ratio.",
    "A fine, hard powder to be held by a Ditto. It raises Ditto's Defense stat.",
    "A hard bone of some sort to be held by a Cubone or Marowak. It raises the Attack stat.",
    "A held item for Farfetch'd. It raises its critical-hit ratio and speed.",
    "A strawberry-shaped sweet. When a Milcery holds this, it will spin around happily.",
    "A berry-shaped sweet. When a Milcery holds this, it will spin around happily.",
    "A heart-shaped sweet. When a Milcery holds this, it will spin around happily.",
    "A clover-shaped sweet. When a Milcery holds this, it will spin around happily.",
    "A flower-shaped sweet. When a Milcery holds this, it will spin around happily.",
    "A ribbon-shaped sweet. When a Milcery holds this, it will spin around happily.",
    "A star-shaped sweet. When a Milcery holds this, it will spin around happily.",
    "A peculiar apple that can make a certain species of Pokemon evolve. It's exceptionally sweet.",
    "A peculiar apple that can make a certain species of Pokemon evolve. It's exceptionally tart.",
    "A cracked teapot that can make a certain species of Pokemon evolve. Tea poured from it is delicious.",
    "A chipped teapot that can make a certain species of Pokemon evolve. Tea poured from it is delicious.",
    "A cuff made from woven-together Galarica Twigs. Giving it to certain Pokemon will make them happy.",
    "A crown made from woven-together Galarica Twigs. Giving it to certain Pokemon will make them happy.",
    "A quite rare Ball that has been specially crafted to commemorate an ocassion of some sort.",
    "A Ball that makes it easier to catch wild Pokemon at night or in dark places such as caves.",
    "A Ball that restores the caught Pokemon's HP and eliminates any status problem.",
    "A Ball that provides a better catch rate if it is used at the start of a wild encounter.",
    "A Ball that makes it easier to catch Pokemon which are quick to run away.",
    "A Ball that makes it easier to catch Pokemon that are a lower level than your own.",
    "A Ball that is good for catching Pokemon that you reel in with a Rod while out fishing.",
    "A Ball that is better than usual at catching very large and heavy Pokemon.",
    "A Ball for catching Pokemon that are the opposite gender of your Pokemon.",
    "A Ball that will make the wild Pokemon caught with it more friendly toward you.",
    "A Ball that will make it easier to catch Pokemon that can evolve using a Moon Stone.",
    "A special Poke Ball that is used during the Bug-Catching Contest.",
    "A Ball designed to catch Ultra Beasts. It has a low success rate for catching others.",
    "A Ball that activates a Pokemon's hidden ability when caught.",
    "A special Poke Ball for the Pal Park.",
    "An item to be held by a Pokemon. It boosts the holding Pokemon's Cool condition in Contests.",
    "An item to be held by a Pokemon. It boosts the holding Pokemon's Beauty condition in Contests.",
    "An item to be held by a Pokemon. It boosts the holding Pokemon's Cute condition in Contests.",
    "An item to be held by a Pokemon. It boosts the holding Pokemon's Smart condition in Contests.",
    "An item to be held by a Pokemon. It boosts the holding Pokemon's Tough condition in Contests.",
    "A folding bicycle that is at least twice as fast as walking.",
    "A case for holding Coins obtained at the Game Corner. It holds up to 9,999 Coins.",
    "A device used for finding items. If there is a hidden item nearby when it is used, it emits a signal.",
    "An old and beat-up fishing rod. Use it by any body of water to  fish for wild Pokemon.",
    "A new, good-quality fishing rod. Use it by any body of water to  fish for wild Pokemon.",
    "An awesome, high-tech fishing rod. Use it by any body of water to fish for wild Pokemon.",
    "The ticket required for sailing on the ferry S.S. Anne. It has a drawing of a ship on it.",
    "The pass required for entering Pokemon Contests. It has a drawing of an award ribbon on it.",
    "A mysterious ring that enables the use of Z-Power. It requires the willpower of the trainer wearing it.",
    "A nifty watering pail. Use it to promote strong growth in Berries planted in soft soil.",
    "A package that contains mechanical parts of some sort made by the Devon Corporation.",
    "A sack used to collect volcanic ash automatically during walks over deep ash.",
    "The key to New Mauville, which was constructed beneath Mauville City.",
    "A folding bicycle that is capable of stunts like jumps and wheelies.",
    "Unimplemented.",
    "An extremely important letter to Steven from the President of the Devon Corporation.",
    "The ticket required for sailing on a ferry to a distant southern island. It features a drawing of an island.",
    "An orb that glows red. It is said to contain an incredible power from ancient times.",
    "An orb that glows blue. It is said to contain an incredible power from ancient times.",
    "A device used to search for life-forms in water. It looks too difficult to use.",
    "A pair of protective goggles. They enable a Trainer to travel through even desert sandstorms.",
    "A meteorite that fell from space onto Mt. Moon long ago. It is very lumpy and hard.",
    "A key that opens the door to Room 1 inside the Abandoned Ship. It is old and looks easily broken.",
    "A key that opens the door to Room 2 inside the Abandoned Ship. It is old and looks easily broken.",
    "A key that opens the door to Room 4 inside the Abandoned Ship. It is old and looks easily broken.",
    "A key that opens the door to Room 6 inside the Abandoned Ship. It is old and looks easily broken.",
    "A key that opens the storage hold inside the Abandoned Ship. It is old and looks easily broken.",
    "A fossil of an ancient, seafloor- dwelling Pokemon. It appears to be part of a plant root.",
    "A fossil of an ancient, seafloor- dwelling Pokemon. It appears to be part of a claw.",
    "A scope that signals the presence of any unseeable Pokemon. It is made by the Devon Corp.",
    "The foe is fought up close. This cuts the user's Defense and Sp. Def.",
    "Sharp, huge claws hook and slash the foe quickly and with great power.",
    "After attacking, the user switches places with a party Pokemon.",
    "The user shoots a barrage of hard seeds at the foe.",
    "The foe is made to switch out with an ally. In the wild, the battle ends.",
    "A move that badly poisons the foe. Its poison damage worsens every turn.",
    "The user exhales a heated breath to attack. It may also inflict a burn.",
    "The user focuses and rams the foe. It may also make the foe flinch.",
    "The user shoots seeds at the foe. Two to five seeds are shot at once.",
    "An attack that varies in type and intensity depending on the user.",
    "The user electrifies and slams the target. If it misses, the user takes damage instead.",
    "The foe is taunted into a rage that allows it to use only attack moves.",
    "The foe is struck with an icy beam. It may leave the target frostbitten.",
    "The foe is blasted with a blizzard. It may leave the target frostbitten.",
    "The user traps the foe in an electric net. It also lowers the foe's Speed.",
    "A wall of light cuts damage from Sp. Atk attacks for five turns.",
    "Enables the user to evade all attacks. It may fail if used in succession.",
    "A high volume of water is blasted at the foe under great pressure.",
    "A harsh attack that absorbs half the damage it inflicted to restore HP.",
    "The user lets loose a horribly loud shout with the power to damage.",
    "A chilling wind is used to attack. It also lowers the Speed stat.",
    "An attack that varies in power and type depending on the weather.",
    "The foe is slammed with its hard head. It may also make the foe flinch.",
    "A strong electrical attack that may also leave the foe paralyzed.",
    "A brutal lightning attack that may also leave the foe paralyzed.",
    "An earthquake that strikes all Pokemon in battle excluding the user.",
    "This attack move grows more powerful the more the user likes its Trainer.",
    "An attack that hits on the 2nd turn. Can also be used to exit dungeons.",
    "A strong telekinetic attack. It may also lower the foe's Sp. Def stat.",
    "A shadowy blob is hurled at the foe. May also lower the foe's Sp. Def.",
    "An attack that also breaks any barrier like Light Screen and Reflect.",
    "A blast of aura power is let loose at the foe. It is sure to hit.",
    "A wall of light cuts damage from physical attacks for five turns.",
    "Use it to flee from any wild Pokemon. Also warps to the last Poke Center.",
    "The foe is scorched with intense flames. The foe may suffer a burn.",
    "Filthy sludge is hurled at the foe. It may poison the target.",
    "The user fiercely attacks the target using its entire body.",
    "The foe is hit with an intense flame. It may leave the target with a burn.",
    "Boulders are hurled at the foe. It also lowers the foe's Speed if it hits.",
    "A low, tripping kick that inflicts more damage on heavier foes.",
    "The user slams with a forceful water blast. It may lower the foe's Defense.",
    "An attack that is boosted if user is burned, poisoned, or paralyzed.",
    "A strong wind blows away the target's obstacles. It also lowers evasiveness.",
    "The user sleeps for two turns to fully restore HP and heal any status problem.",
    "A sweet kiss that absorbs over half the damage inflicted to restore HP.",
    "An attack that may take the foe's held item if the user isn't holding one.",
    "The foe is hit with wings of steel. It may also raise the user's Defense.",
    "The foe is caught in a fierce wind. It may also confuse the foe.",
    "An attack that absorbs half the damage it inflicted to restore HP.",
    "An intense attack that also sharply reduces the user's Sp. Atk stat.",
    "A basic attack. It can be used to cut down thin trees and grass.",
    "A 2-turn move that hits on the 2nd turn.",
    "A big wave crashes down on the foe. Can also be used for crossing water.",
    "The foe is slugged at maximum power. Can also be used to move boulders.",
    "The user flashes a bright light, which may lower its Attack.",
    "An attack that may also cut Defense. It can also smash cracked boulders.",
    "A powerful charge attack. It can also be used to climb a waterfall.",
    "The user dives underwater on the first turn and strikes next turn.",
    "A Wishing Star has been affixed to it. It lets out a light that allows Pokemon to Dynamax.",
    "A set of false teeth lost by the Safari Zone's Warden. It makes his smile sparkle.",
    "A parcel to be delivered to Prof. Oak from Viridian City's Pokemon Mart.",
    "A flute that is said to instantly awaken any Pokemon. It has a lovely tone.",
    "The key to Cinnabar Island Gym's front door. It is colored red and decorated.",
    "Take this voucher to the Bike Shop in Cerulean City and exchange it for a bicycle.",
    "A ring which enables Pokemon holding a Mega Stone to Mega Evolve in battle.",
    "A piece of amber that contains the genes of an ancient Pokemon. It is clear with a reddish tint.",
    "A card-type key that unlocks doors in Silph Co.'s Head Office in Saffron City.",
    "A key that operates the elevator in Team Rocket's Hideout. It bears the Team Rocket logo.",
    "A fossil of an ancient, seafloor- dwelling Pokemon. It appears to be part of a seashell.",
    "A fossil of an ancient, seafloor- dwelling Pokemon. It appears to be part of a shell.",
    "A scope that makes unseeable Pokemon visible. It is made by Silph Co.",
    "A folding bicycle that allows faster movement than the Running Shoes.",
    "A very convenient map that can be viewed anytime. It even shows your  present location.",
    "This special device can analyze the EVs and IVs of a Pokemon in your party.",
    "A device that enables you to fly to locations you've already visited.",
    "A case that holds TMs and HMs. It is attached to the Bag's compartment for important items.",
    "A pouch for carrying Berries. It is attached to the Bag's compartment for important items.",
    "A television set that is tuned to a program with useful tips for novice Trainers.",
    "A pass for ferries between One, Two, and Three Island. It has a drawing of three islands.",
    "A pass for ferries between Vermilion and the Sevii Islands. It features a drawing of a rainbow.",
    "An aromatic tea prepared by an old lady. It will slake even the worst thirst.",
    "A ticket required to board the ship to Navel Rock. It glows with a mystic light.",
    "A ticket required to board the ship to Birth Island. It glows beautifully.",
    "A device that sends Officer Jenny your current location when used.",
    "An exquisitely beautiful gem that has a red glow. It symbolizes passion.",
    "An exquisitely beautiful gem that has a blue glow. It symbolizes honesty.",
    "?????",
    "A self-healing move that restores HP by up to half of the user's maximum HP.",
    "The user unleashes its power. It may also lower the foe's Sp. Def.",
    "The foe is blasted with natural energy. It may also lower the foe's Sp. Def.",
    "The user glides on the ground to attack. Moves first on Grassy Terrain.",
    "The move's power increases and damages all opposing targets in Psychic Terrain.",
    "The foe is sliced by a blade of air. It may also make the foe flinch.",
    "If the user's previous move failed, power of this move doubles.",
    "The user attacks with voltage that doubles its power on Electric Terrain.",
    "The foe is attacked with a shock wave generated by the user's gaping mouth.",
    "A harsh punch that absorbs half the damage it inflicted to restore HP.",
    "A sinister, bluish white flame is shot at the foe to inflict a burn.",
    "An attack with a steel-hard tail. It may lower the foe's Defense stat.",
    "The foe is soaked by a special acid. Its power doubles if the foe is poisoned.",
    "The user explodes to inflict terrible damage even while fainting itself.",
    "Claws made of shadows rake the foe. It has a high critical-hit ratio.",
    "It fires a beam of steel from its body, which also hurts the user.",
    "The user controls the target's item to attack. Fails if the target has no item.",
    "The user hits the foe with two brutal strikes in one turn.",
    "If the user's previous move failed, power of this move doubles.",
    "A 3-kick attack that becomes more powerful with each successive hit.",
    "The foe is stabbed by sharpened stones. It has a high critical-hit ratio.",
    "The user attacks with a blast that beats fairy immunities but hurts the user.",
    "A weak electric shock that is sure to cause paralysis if it hits.",
    "A high-speed spin. The slower the user is than the foe, the greater the damage.",
    "If foe has a held item, it's knocked off and is dealt extra damage.",
    "The ground under the foe erupts. It may also lower the foe's Sp. Def.",
    "The foe is punched with an electrified fist. It may leave the foe paralyzed.",
    "The user attacks the foe's legs, lowering its Speed stat.",
    "The user releases a horrible aura that may also make the foe flinch.",
    "Large boulders are hurled at the foe. It may make the foe flinch.",
    "The user slashes the foe with crossed claws as if they were scissors.",
    "While asleep, the user randomly uses one of the moves it knows.",
    "Boiling water is shot at the foe. It may also cause a burn.",
    "The foe is stabbed by an arm steeped in poison. It may also poison the foe.",
    "Two turns after this move is used, the foe is attacked psychically.",
    "Grass snares and trips the foe. It does more damage to heavier foes.",
    "An extremely fast attack against one target. It can't be evaded.",
    "The user pecks the foe, plucking its berry if it is holding one.",
    "After attacking, the user switches places with a party Pokemon.",
    "Filthy garbage is shot at the foe. It may also poison the target.",
    "Light energy is shot at the foe. It may also lower the foe's Sp. Def.",
    "After attacking, the user switches places with a party Pokemon.",
    "The foe is made to switch out with an ally. In the wild, the battle ends.",
    "It hits two to five times in a row. Raises Speed, but lowers Defense.",
    "The user absorbs a mystic power to raise its Defense and Sp. Def.",
    "The user hits all Pokemon in battle by stomping. Lowers Speed of those hit.",
    "The user blows cold air that always lands a critical hit. It can also freeze.",
    "The foe is punched with a fiery fist. It may leave the foe with a burn.",
    "The user throws an electrified tackle. It hurts the user a little.",
    "The user slams the target with its wings. The target is hit twice in a row.",
    "The foe is punched with an icy fist. It may leave the foe frostbitten.",
    "The user damages opposing Pokemon by emitting a powerful flash.",
    "The area around the user is swamped by a giant sludge wave. May poison.",
    "An odd psychic wave attacks the target. This attack does physical damage.",
    "The user damages and also blocks the target from heal moves for 3 turns.",
    "A nimble attack that does double damage if the user has no held item.",
    "The move's type and power depends on the terrain currently used in battle.",
    "The user barks menacingly. It also lowers the foe's Sp. Atk.",
    "A powerful attack, but it also lowers the user's Attack and Defense stats.",
    "The user throws scorching sand at the target. It may also inflict burn.",
    "The user sends a wave of vacuum at the foe. It will strike first.",
    "The user explodes. It halves SpecDef, and becomes stronger in Misty Terrain.",
    "The foe is roughed up by the user. This may lower the foe's Attack.",
    "The more the user outweighs the foe, the greater the damage.",
    "The higher the user's Defense, the more damage it will inflict.",
    "The user creates a bizarre area in which slower Pokemon get to move first.",
    "The user tucks in its wings and charges. It also hurts the user.",
    "The user attacks and removes terrain. The move fails if there's no terrain.",
    "An intense attack that also sharply reduces the user's Sp. Atk stat.",
    "The user spins with ice, dealing damage and destroying terrain.",
    "If held, reduces damage taken from one super effective Fire-move.",
    "If held, reduces damage taken from one super effective Water-move.",
    "If held, reduces damage taken from one super effective Electric-move.",
    "If held, reduces damage taken from one super effective Grass-move.",
    "If held, reduces damage taken from one super effective Ice-move.",
    "If held, reduces damage taken from one super effective Fighting-move.",
    "If held, reduces damage taken from one super effective Poison-move.",
    "If held, reduces damage taken from one super effective Ground-move.",
    "If held, reduces damage taken from one super effective Flying-move.",
    "If held, reduces damage taken from one super effective Psychic-move.",
    "If held, reduces damage taken from one super effective Bug-move.",
    "If held, reduces damage taken from one super effective Rock-move.",
    "If held, reduces damage taken from one super effective Ghost-move.",
    "If held, reduces damage taken from one super effective Dragon-move.",
    "If held, reduces damage taken from one super effective Dark-move.",
    "If held, reduces damage taken from one super effective Steel-move.",
    "If held, reduces damage taken from one Normal-move.",
    "If held by a Pokemon, it increases Accuracy just once in a pinch.",
    "If held by a Pokemon, it gets to move first just once in a pinch.",
    "When the holder is hit with a physical move, the attacker is hurt.",
    "When the holder is hit with a special move, the attacker is hurt.",
    "If held, reduces damage taken from one super effective Fairy-move.",
    "When the holder is hit by a physical attack, its Defense will increase.",
    "When the holder is hit by a special attack, its Sp. Def will increase.",
    "An oval charm said to increase the chance of Eggs being found at the Day Care.",
    "A shiny charm said to increase the chance of finding a Shiny Pokemon.",
    "A mystical rainbow feather that sparkles.",
    "A strange, silvery feather that sparkles.",
    "A stone formed by boulders that melted in hot magma, and hardened. Magma still remains inside it.",
    "Reshiram's body was destroyed and changed into this stone. It is said to be waiting for a hero.",
    "Zekrom's body was destroyed and changed into this stone. It is said to be waiting for a hero.",
    "It is said that the tones it produces were offered up as an expression of gratitude.",
    "It is said that the tones it produces were offered up as an expression of gratitude.",
    "A flower bundled in bouquets to convey gratitude on nice occasions. It allows Shaymin to change forme.",
    "A splicer that fuses or separates Kyurem and Reshiram or Zekrom.",
    "A glass that reveals the truth. It's a mysterious glass that returns a Pokemon to its original shape.",
    "A bottle believed to have been used to seal away the power of a certain Pokemon long, long ago.",
    "A machine to fuse or separate Necrozma, which needs light, and Solgaleo.",
    "A machine to fuse or separate Necrozma and Lunala or Solgaleo.",
    "It is said that a hero used this sword to halt a disaster in ancient times, but it has since worn out.",
    "It is said that a hero used this shield to halt a disaster in ancient times, but it has since worn out.",
    "A gleaming orb to be held by Dialga. It boosts the power of Dragon- and Steel-type moves when held.",
    "A glowing orb to be held by Palkia. It boosts the power of Dragon- and Water-type moves when held.",
    "A glowing orb to be held by Giratina. It boosts the power of Dragon- and Ghost-type moves when held.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Fighting-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Flying-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Poison-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Ground-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Rock-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Bug-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Ghost-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Steel-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Fire-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Water-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Grass-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Electric-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Psychic-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Ice-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Dragon-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Dark-type moves.",
    "An item to be held by a Pokemon. It is a stone tablet that boosts the power of Fairy-type moves.",
    "A memory disc that contains Fighting-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Flying-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Poison-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Ground-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Rock-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Bug-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Ghost-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Steel-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Fire-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Water-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Grass-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Electric-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Psychic-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Ice-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Dragon-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Dark-type data. It changes the type of Silvally if held.",
    "A memory disc that contains Fairy-type data. It changes the type of Silvally if held.",
    "A cassette to be held by Genesect. It changes Techno Blast to a Fire-type move.",
    "A cassette to be held by Genesect. It changes Techno Blast to a Water-type move.",
    "A cassette to be held by Genesect. It changes Techno Blast to a Electric-type move.",
    "A cassette to be held by Genesect. It changes Techno Blast to a Ice-type move.",
    "A flower nectar obtained at Ula'ula Meadow. It changes the form of certain species of Pokemon.",
    "A flower nectar obtained at Melemele Meadow. It changes the form of certain species of Pokemon.",
    "A flower nectar obtained at Royal Avenue. It changes the form of certain species of Pokemon.",
    "A flower nectar obtained at Poni Meadow. It changes the form of certain species of Pokemon.",
    "Have Necrozma hold this, and this stone will enable it to Ultra Burst during battle.",
    "Have Venusaur hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Charizard hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Charizard hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Blastoise hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Beedrill hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Pidgeot hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Alakazam hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Slowbro hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Gengar hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Kangaskhan hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Pinsir hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Gyarados hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Aerodactyl hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Mewtwo hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Mewtwo hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Ampharos hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Steelix hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Scizor hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Heracross hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Houndoom hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Tyranitar hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Sceptile hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Blaziken hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Swampert hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Gardevoir hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Sableye hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Mawile hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Aggron hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Medicham hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Manectric hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Sharpedo hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Camerupt hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Altaria hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Banette hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Absol hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Glalie hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Salamence hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Metagross hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Latias hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Latios hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Lopunny hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Garchomp hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Lucario hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Abomasnow hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Gallade hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Audino hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Diancie hold this, and this stone will enable it to Mega Evolve during battle.",
    "This is a crystallized form of Z-Power. It upgrades Normal-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Fighting-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Flying-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Poison-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Ground-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Rock-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Bug-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Ghost-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Steel-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Fire-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Water-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Grass-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Electric-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Psychic-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Ice-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Dragon-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Dark-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Fairy-type moves to Z-Moves.",
    "This is a crystallized form of Z-Power. It upgrades Alolan Raichu's Thunderbolt to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Decidueye's Spirit Lock to a Z-Move.",
    "A special form of Z-Power that upgrades an Eeveelution's Last Resort to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Incineroar's Dark Lariat to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Kommo-o's Clang Scales to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Lunala's Geist Beam to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Lycanroc's Stone Edge to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Marshadow's Spect Thief to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Mew's Psychic to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Mimikyu's Play Rough to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Pikachu's Volt Tackle to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades a Thunderbolt by Pikachu in a cap to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Primarina's Sparkle Aria to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Snorlax's Giga Impact to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades Solgaleo's Sunsteel Strike to a Z-Move.",
    "This is a crystallized form of Z-Power. It upgrades the tapu's Nature's Mad to a Z-Move.",
    "A item to be held by a Pokemon. It strengthens Pokemon that have certain abilities.",
    "A item to be held by a Pokemon. It ensures the holder's multistrike moves hit more times.",
    "A green Apricorn. It has a mysterious, aromatic scent.",
    "A pink Apricorn. It has a nice, sweet scent.",
    "A red Apricorn. It assails your nostrils.",
    "A held item that boosts speed when held by Porygon-Z, but prevents same move used twice in a row.",
    "An item that evokes memories of its past selves. Boosts Fighting moves when held by Electivire.",
    "A carved mask that when held by Ogerpon allows it to wield the Rock type and boosts its power by 20%.",
    "A carved mask that when held by Ogerpon allows it to wield the Fire type and boosts its power by 20%.",
    "A carved mask that when held by Ogerpon allows it to wield the Water type and boosts its power by 20%.",
    "A carved mask that when held by Ogerpon allows it to return to its default form.",
    "An item that evokes memories of its past selves. Boosts Fire moves when held by Sunflora.",
    "When held by Magmortar, it lowers target's Speed and afflicts it with tar after hitting a Fire move.",
    "A heavy crown made by an ancient civilization about 3000 years ago.",
    "A fossil from a prehistoric Pokemon that lived on the land. It appears to be part of a head.",
    "A fossil from a prehistoric Pokemon that lived on the land. It appears to be part of a collar.",
    "A fossil of an ancient Pokemon that lived in the sea. It appears to be part of its back.",
    "A fossil of an ancient Pokemon that flew in the sky. It appears to be part of its wing.",
    "A fossil from an ancient Pokemon that once lived on the land. It looks like a piece of large jaw.",
    "A fossil from an ancient Pokemon that once lived on land. It looks like the impression from a skin sail.",
    "A fossil of an ancient Pokemon that soared through the sky. What it looked like is a mystery.",
    "A fossil of an ancient Pokemon that once lived in the sea. What it looked like is a mystery.",
    "A fossil of an ancient Pokemon that once roamed the land. What it looked like is a mystery.",
    "A fossil of an ancient Pokemon that once lived in the sea. What it looked like is a mystery.",
    "An item needed to keep a stone tower from collapsing. Voices can be heard from it occasionally.",
    "A bottle cap that gives off a silver gleam. Some people are happy to receive one.",
    "A bottle cap that gives off a golden gleam. Some people are happy to receive one.",
    "Throw one into a Pokemon Den to attract a wild Dynamax Pokemon.",
    "A Pokemon held item that promotes Attack gain on leveling, but reduces the Speed stat.",
    "A Pokemon held item that promotes Defense gain on leveling, but reduces the Speed stat.",
    "A Pokemon held item that promotes Special Attack gain on leveling, but reduces the Speed stat.",
    "A Pokemon held item that promotes Special Defense gain on leveling, but reduces the Speed stat.",
    "A Pokemon held item that promotes Speed gain on leveling, but reduces the Speed stat.",
    "A Pokemon held item that promotes HP gain on leveling, but reduces the Speed stat.",
    "An item to be held by a Pokemon. It doubles the battle money if the holding Pokemon takes part.",
    "An item to be held by a Pokemon. An exotic incense that makes the holder bloated and slow moving.",
    "An item to be held by a Pokemon. This exotic incense boosts the power of Psychic-type moves.",
    "An item to be held by a Pokemon. It repels wild Pokemon if the holder is first in the party.",
    "An item to be held by a Pokemon. It is an exotic incense that boosts the power of Rock-type moves.",
    "An item to be held by a Pokemon. It is an exotic incense that boosts the power of Grass-type moves.",
    "An item to be held by a Pokemon. It is an exotic incense that boosts the power of Water-type moves.",
    "A gem with an ordinary essence. When held, it strengthens the power of a Normal-type move once.",
    "A gem with an essence of combat. When held, it strengthens the power of a Fighting-type move once.",
    "A gem with an essence of air. When held, it strengthens the power of a Flying-type move once.",
    "A gem with an essence of poison. When held, it strengthens the power of a Poison-type move once.",
    "A gem with an essence of land. When held, it strengthens the power of a Ground-type move once.",
    "A gem with an essence of rock. When held, it strengthens the power of a Rock-type move once.",
    "A gem with an insect-like essence. When held, it strengthens the power of a Bug-type move once.",
    "A gem with a spectral essence. When held, it strengthens the power of a Ghost-type move once.",
    "A gem with an essence of steel. When held, it strengthens the power of a Steel-type move once.",
    "A gem with an essence of fire. When held, it strengthens the power of a Fire-type move once.",
    "A gem with an essence of water. When held, it strengthens the power of a Water-type move once.",
    "A gem with an essence of nature. When held, it strengthens the power of a Grass-type move once.",
    "A gem with an essence of electricity. When held, it strengthens the power of an Electric-type move once.",
    "A gem with an essence of the mind. When held, it strengthens the power of a Psychic-type move once.",
    "A gem with an essence of ice. When held, it strengthens the power of an Ice-type move once.",
    "A gem with a draconic essence. When held, it strengthens the power of a Dragon-type move once.",
    "A gem with an essence of darkness. When held, it strengthens the power of a Dark-type move once.",
    "A gem with an essence of the fey. When held, it strengthens the power of a Fairy-type move once.",
    "An item to be held by a Pokemon. It is a magnifying lens that boosts the accuracy of moves.",
    "An item to be held by a Pokemon. It is a headband that slightly boosts the power of physical moves.",
    "An item to be held by a Pokemon. This thick pair of glasses slightly boosts the power of special moves.",
    "An item to be held by a Pokemon. It's a well-worn belt that boosts the power of super effective moves.",
    "A hold item that extends the duration of moves like Reflect and Light Screen used by the holder.",
    "An item to be held by a Pokemon. It boosts the power of moves, at the cost of some HP on each hit.",
    "A single-use item to be held by a Pokemon. It allows a charging move on the first turn immediate usage.",
    "An item to be held by a Pokemon. It is a bizzare orb that badly poisons the holder in battle.",
    "An item to be held by a Pokemon. It is a bizarre orb that inflicts a burn on the holder in battle.",
    "An item to be held by Ditto. Extremely fine yet hard, this odd powder boosts the Speed stat.",
    "An item to be held by a Pokemon. If holder has full HP, it will endure a KO attack with 1 HP.",
    "An item to be held by a Pokemon. If the holder moves after the foe, its accuracy will be boosted.",
    "An item to be held by a Pokemon. It boosts moves used consecutively until a different move is used.",
    "A Pokemon held item that cuts Speed. It allows Ground-type moves to hit Flying and levitating Pokemon.",
    "An item to be held by a Pokemon. It is tremendously heavy and makes the holder move slower than usual.",
    "An item to be held by a Pokemon. If the holder becomes infatuated, the opposing Pokemon will be, too.",
    "An item to be held by a Pokemon. Poison-type Pokemon regain HP, but it damages any other type.",
    "An item to be held by a Pokemon. It extends the duration of the move Hail when used by the holder.",
    "An item to be held by a Pokemon. It extends the duration of the move Sandstorm when used by the holder.",
    "An item to be held by a Pokemon. It extends the duration of the move Sunny Day when used by the holder.",
    "An item to be held by a Pokemon. It extends the duration of the move Rain Dance when used by the holder.",
    "An item to be held by a Pokemon. It extends the duration of multi- turn attacks like Bind or Wrap.",
    "An item to be held by a Pokemon. This scarf boosts Speed, but allows the use of only one move.",
    "An item to be held by a Pokemon. These glasses raise Sp. Atk, but allows the use of only one move.",
    "A held item that damages the holder every turn and latches on to Pokemon that touch the holder.",
    "An item to be held by a Pokemon. This carapace enables the holder to switch out of battle without fail.",
    "An item to be held by a Pokemon. It boosts the amount of HP the holder recovers from HP-stealing moves.",
    "An item that raises the defenses of Pokemon that are capable of evolution.",
    "An item to be held by a Pokemon. This very light stone reduces the weight of a Pokemon when held.",
    "An item to be held by a Pokemon. If the holder is hit, the attacker will also be damaged upon contact.",
    "An item to be held by a Pokemon. The holder floats in the air until hit. Once hit, this item will burst.",
    "An item to be held by a Pokemon. If the holder is hit by an attack, the attacker is removed from battle.",
    "An item to be held by a Pokemon. Moves that normally have no effect will land on a Pokemon holding it.",
    "An item to be held by a Pokemon. A band that increases the power of binding moves used by the holder.",
    "An item to be held by a Pokemon. It boosts Sp. Atk if hit with a Water-type attack once.",
    "An item to be held by a Pokemon. It boosts Attack if hit with an Electric-type attack once.",
    "An item to be held by a Pokemon. If the holder is hit by an attack, it will be switched out of battle.",
    "An item to be held by a Pokemon.  Atk and Sp. Atk. increase if it is hit with a move it's weak to.",
    "An item to be held by a Pokemon. This vest raises Sp. Def but prevents the use of status moves.",
    "An item to be held by a Pokemon. It boosts Sp. Def if hit with a Water-type attack once.",
    "An item to be held by a Pokemon. It boosts Attack if hit with an Ice-type attack once.",
    "These goggles protect the holder  from both weather-related damage and powder.",
    "An item to be held by a Pokemon. It boosts Speed if the holder is intimidated.",
    "An item to be held by a Pokemon. It extends the terrain duration of the holder's move or ability.",
    "An item that protects the holder from effects caused by making direct contact with the enemy.",
    "An item to be held by a Pokemon. It boosts Defense on Electric Terrain. It can only be used once.",
    "An item to be held by a Pokemon. It boosts Defense on Grassy Terrain. It can only be used once.",
    "An item to be held by a Pokemon. It boosts Sp. Defense on Misty Terrain. It can only be used once.",
    "An item to be held by a Pokemon. It boosts Sp. Defense on Psychic Terrain. It can only be used once.",
    "An item to be held by a Pokemon. When stats are lowered, the holder will be switched out of battle.",
    "An item to be held by a Pokemon. It lower's the holder's Speed when Trick Room takes effect.",
    "An item to be held by a Pokemon. It raises Speed when a Pokemon misses a move due to accuracy.",
    "An item to be held by a Pokemon. These boots prevent the effects of traps set on the battlefield.",
    "An item to be held by a Pokemon. This sturdy umbrella protects the holder from the effects of weather.",
    "An item to be held by a Pokemon. It raises Sp. Atk when a Pokemon uses a sound-based move.",
    "Have Machamp hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Lapras hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Butterfree hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Garbodor hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Snorlax hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Kingler hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Toxtricity hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Coalossal hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Duraludon hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Drednaw hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Copperajah hold it, and this stone will enable it to Mega Evolve during battle.",
    "Have Flapple or Appletun hold it to enable them to Mega Evolve during battle.",
    "Have Orbeetle hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Grimmsnarl hold it, and this stone will enable it to Mega Evolve during battle.",
    "A specially crafted medicine made by Nurse Joy.",
    "Have Centiskorch hold it, and this stone will enable it to Mega Evolve during battle.",
    "Have Sandaconda hold this, and this stone will enable it to Mega Evolve during battle.",
    "Have Alcremy hold this, and this stone will enable it to Mega Evolve during battle.",
    "?????",
    "A held item that boosts the power of punching moves and prevents direct contact with targets.",
    "?????",
    "?????"
  ]
};
});

;
/* eslint-disable */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
    return;
  }

  var api = factory();
  root.radicalRedRandomizerConstants = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  return {"restrictedAbilityPool":[1,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,26,27,28,29,30,31,32,33,34,37,38,39,40,41,42,43,44,46,47,48,49,50,51,52,53,54,55,56,57,58,60,61,62,63,64,65,66,67,68,69,70,71,72,73,75,77,78,79,81,82,83,84,85,86,87,88,89,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,112,113,114,115,116,119,121,122,123,124,125,126,127,128,129,130,132,133,135,136,137,138,139,140,141,144,145,146,147,148,149,150,151,152,153,154,158,160,161,162,163,166,167,169,171,175,177,178,179,185,186,187,188,189,190,192,193,194,195,196,198,199,200,201,202,203,204,206,208,209,210,215,216,217,218,220,221,222,223,224,225,226,227,228,229,230,231,233,234,235,236,237,238,239,240,241,242,243,244,245,246,248,249,251,74,254,255,253],"normalAbilityPool":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,26,27,28,29,30,31,32,33,34,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,61,62,63,64,65,66,67,68,69,70,71,72,73,75,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,157,158,160,161,162,163,166,167,169,171,172,173,175,176,177,178,179,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,206,207,208,209,210,212,213,214,215,216,217,218,220,221,222,223,224,225,226,227,228,229,230,231,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,251,252,74,254,255,253]};
});

;
/* eslint-disable */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(
      require("./save_constants/radical_red_constants.js"),
      require("./save_constants/radical_red_randomizer_constants.js"),
      require("./save_constants/radical_red_dex_ability_constants.js"),
      require("./save_constants/radical_red_item_constants.js"),
      require("./save_constants/radical_red_growth_rate_constants.js")
    );
    return;
  }

  var api = factory(
    root.radicalRedSaveConstants || null,
    root.radicalRedRandomizerConstants || null,
    root.radicalRedDexAbilityConstants || null,
    root.radicalRedItemConstants || null,
    root.radicalRedGrowthRateConstants || null
  );
  root.radicalRedSaveReader = api;
  root.parseRadicalRedSaveFile = api.parseRadicalRedSaveFile;
})(typeof globalThis !== "undefined" ? globalThis : this, function (constants, randomizerConstants, dexAbilityConstants, itemConstants, growthRateConstants) {
  "use strict";

  if (!constants) {
    throw new Error("Radical Red save constants are required.");
  }
  if (!randomizerConstants) {
    throw new Error("Radical Red randomizer constants are required.");
  }
  if (!dexAbilityConstants) {
    throw new Error("Radical Red dex ability constants are required.");
  }
  if (!itemConstants) {
    throw new Error("Radical Red item constants are required.");
  }
  if (!growthRateConstants) {
    throw new Error("Radical Red growth-rate constants are required.");
  }

  var RR_SAVE_BLOCK_SIZE = 0xE000;
  var RR_CORE_SAVE_SIZE = 131072;
  var RR_MGBA_RTC_SAVE_SIZE = RR_CORE_SAVE_SIZE + 16;
  var RR_ACTIVE_SLOT_SIZE = 57344;
  var RR_SAVE_INDEX_A_OFFSET = 0x0FFC;
  var RR_SAVE_INDEX_B_OFFSET = RR_SAVE_BLOCK_SIZE + RR_SAVE_INDEX_A_OFFSET;
  var RR_MAGIC_A = 0x02;
  var RR_MAGIC_B = 0x02;
  var RR_PARTY_STRUCT_SIZE = 100;
  var RR_BOX_STRUCT_SIZE = 58;
  var RR_PARTY_DATA_LENGTH = 600;
  var RR_BOX_COUNT = 9;
  var RR_BOX_DATA_LENGTH = 4096;
  var RR_PARTY_OFFSET_BASE = 4096 + 0x38;
  var RR_BOX_OFFSET_BASE = 20480 + 4;
  var RR_MAX_LEVEL = 100;

  var RR_FIND_SECTOR_LIMIT = 0x1C000;
  var RR_SECTOR_SIZE = 0x1000;
  var RR_TRAINER_ID_OFFSET = 0x00A;
  var RR_HARDMODE_BITFLAG = 0xDB2;
  var RR_RESTRICTED_BITFLAG = 0xDC3;
  var RR_SCALED_SPECIES_BITFLAG = 0xF2B;
  var RR_RANDOMIZATION_BITFLAG = 0xF2C;

  var rrMons = constants.mons || [];
  // This is the Fairy Arceus slot in Radical Red 4.1.
  // Naming it here also keeps later party and box entries lined up.
  rrMons[834] = "Arceus-Fairy";
  var rrMoves = constants.moves || [];
  var rrAbilitiesBySpecies = constants.abilitiesBySpecies || {};
  var rrNormalAbilityPool = randomizerConstants.normalAbilityPool || [];
  var rrRestrictedAbilityPool = randomizerConstants.restrictedAbilityPool || [];
  var rrAbilityIdsBySpeciesId = dexAbilityConstants.abilityIdsBySpeciesId || [];
  var rrItems = itemConstants.items || [];
  var rrGrowthRatesBySpeciesId = growthRateConstants.growthRatesBySpeciesId || [];
  // Radical Red 4.1 changes how quickly a few Pokémon level up.
  // Use the game's values here so boxed Pokémon show the right level.
  var RR_41_GROWTH_RATE_OVERRIDES = {
    482: 4, // Mismagius
    494: 0, // Chatot
    776: 3, // Pyroar
    831: 3, // Pyroar
    835: 4, // Varoom
    836: 4, // Revavroom
    840: 0, // Tinkatink
    841: 0, // Tinkatuff
    842: 0, // Tinkaton
    843: 5, // Pawmi
    844: 5, // Pawmo
    845: 5, // Pawmot
    850: 0, // Gimmighoul
    851: 0, // Gimmighoul-Roaming
    852: 0, // Gholdengo
    859: 5, // Greavard
    860: 5, // Houndstone
    861: 5, // Tadbulb
    862: 5, // Bellibolt
    863: 4, // Finizen
    864: 4, // Palafin
    865: 4, // Palafin-Hero
    934: 0, // Ceruledge
    935: 0, // Armarouge
    938: 0, // Charcadet
    990: 5, // Silvally
    994: 4, // Togedemaru
    996: 3, // Bruxish
    1101: 0, // Cyclizar
    1186: 4, // Lokix-Sevii
    1198: 5, // Toedscool
    1199: 5, // Toedscruel
    1200: 4, // Nymble-Sevii
    1230: 0, // Iron Thorns
    1231: 0, // Iron Bundle
    1232: 0, // Iron Valiant
    1237: 0, // Great Tusk
    1243: 0, // Brute Bonnet
    1244: 0, // Sandy Shocks
    1245: 0, // Scream Tail
    1246: 0, // Flutter Mane
    1247: 0, // Iron Moth
    1255: 0, // Slither Wing
    1257: 0, // Roaring Moon
    1258: 0, // Iron Treads
    1262: 0, // Iron Hands
    1263: 0, // Iron Jugulis
    1314: 4, // Tarountula
    1315: 4, // Spidops
    1316: 4, // Nymble
    1317: 4, // Lokix
    1318: 0, // Rellor
    1319: 0, // Rabsca
    1320: 0, // Flittle
    1321: 0, // Espathra
    1322: 2, // Dondozo
    1323: 2, // Veluza
    1327: 3, // Capsakid
    1328: 3, // Scovillain
    1332: 0, // Cetoddle
    1333: 0, // Cetitan
    1334: 0, // Tatsugiri
    1335: 5, // Wattrel
    1336: 5, // Kilowattrel
    1338: 5, // Squawkabilly
    1339: 5, // Flamigo
    1343: 0, // Glimmet
    1344: 0, // Glimmora
    1345: 0, // Shroodle
    1346: 0, // Grafaiai
    1347: 4, // Fidough
    1348: 4, // Dachsbun
    1349: 4, // Maschiff
    1350: 4, // Mabosstiff
    1355: 5, // Squawkabilly-White
    1357: 0, // Ogerpon
    1358: 0, // Ogerpon-Wellspring
    1359: 0, // Ogerpon-Hearthflame
    1360: 0, // Ogerpon-Cornerstone
    1364: 0, // Fezandipiti
    1365: 0, // Munkidori
    1366: 0, // Okidogi
  };

  // Some held items change a Pokémon as soon as battle starts.
  // Import that battle form while keeping the item shown from the save.
  var RR_ITEM_BATTLE_FORMES = {
    "Dialga|Adamant Orb": "Dialga-Primal",
    "Palkia|Lustrous Orb": "Palkia-Origin",
    "Giratina|Griseous Orb": "Giratina-Origin",
    "Groudon|Red Orb": "Groudon-Primal",
    "Kyogre|Blue Orb": "Kyogre-Primal",
    "Zacian|Rusty Sword": "Zacian-Crowned",
    "Zacian|Rusted Sword": "Zacian-Crowned",
    "Zamazenta|Rusty Shield": "Zamazenta-Crowned",
    "Zamazenta|Rusted Shield": "Zamazenta-Crowned"
  };
  Object.keys(RR_41_GROWTH_RATE_OVERRIDES).forEach(function (speciesId) {
    rrGrowthRatesBySpeciesId[speciesId] = RR_41_GROWTH_RATE_OVERRIDES[speciesId];
  });
  var rrAbilityIdNameMapCache = null;
  var rrAbilityNameIdMapCache = null;
  var rrWatchTimer = null;
  var rrWatchHandle = null;
  var rrLastWatchedSignature = null;
  var RR_ABILITY_DISPLAY_NAME_ALIASES = {
    "As One (Glastrier)": "As One",
    "As One (Spectrier)": "As One"
  };
  var RR_ABILITY_NAME_ALIASES = {
    airlock: "cloudnine",
    asoneglastrier: "asone",
    asonespectrier: "asone",
    clearbody: "clearbody",
    dazzling: "dazzling",
    emergencyexit: "emergencyexit",
    gooey: "gooey",
    grimneigh: "moxie",
    hugepower: "hugepower",
    insomnia: "insomnia",
    ironbarbs: "roughskin",
    libero: "protean",
    moldbreaker: "moldbreaker",
    powerofalchemy: "receiver",
    propellertail: "stalwart",
    propellortail: "stalwart",
    protean: "protean",
    purepower: "hugepower",
    queenlymajesty: "dazzling",
    receiver: "receiver",
    roughskin: "roughskin",
    solidrock: "filter",
    stalwart: "stalwart",
    tanglinghair: "gooey",
    teravolt: "moldbreaker",
    turboblaze: "moldbreaker",
    vitalspirit: "insomnia",
    whitesmoke: "clearbody",
    wimpout: "emergencyexit"
  };
  var rrNatures = [
    "Hardy", "Lonely", "Brave", "Adamant", "Naughty",
    "Bold", "Docile", "Relaxed", "Impish", "Lax",
    "Timid", "Hasty", "Serious", "Jolly", "Naive",
    "Modest", "Mild", "Quiet", "Bashful", "Rash",
    "Calm", "Gentle", "Sassy", "Careful", "Quirky"
  ];

  function rrReadU8(bytes, offset) {
    return bytes[offset] >>> 0;
  }

  function rrReadU16LE(bytes, offset) {
    return ((bytes[offset] || 0) | ((bytes[offset + 1] || 0) << 8)) >>> 0;
  }

  function rrReadU32LE(bytes, offset) {
    return (((bytes[offset] || 0))
      | ((bytes[offset + 1] || 0) << 8)
      | ((bytes[offset + 2] || 0) << 16)
      | ((bytes[offset + 3] || 0) << 24)) >>> 0;
  }

  function rrGetGlobalValue(name) {
    if (typeof globalThis !== "undefined" && typeof globalThis[name] !== "undefined") {
      return globalThis[name];
    }
    if (typeof window !== "undefined" && typeof window[name] !== "undefined") {
      return window[name];
    }
    return undefined;
  }

  function rrGetLearnsets(options) {
    if (options && options.learnsets) {
      return options.learnsets;
    }
    return rrGetGlobalValue("learnsets");
  }

  function rrGetExpTables(options) {
    if (options && options.expTables) {
      return options.expTables;
    }
    return rrGetGlobalValue("expTables");
  }

  function rrGetLevelFunction(options) {
    if (options && typeof options.getLevelFn === "function") {
      return options.getLevelFn;
    }
    var getLevelFn = rrGetGlobalValue("get_level");
    return typeof getLevelFn === "function" ? getLevelFn : null;
  }

  function rrLocalStorageFlag(key) {
    if (typeof localStorage === "undefined") {
      return false;
    }
    try {
      return localStorage.getItem(key) === "1";
    } catch (_err) {
      return false;
    }
  }

  function rrRandomizedAbilitiesEnabled(options, saveInfo) {
    if (saveInfo && saveInfo.randomAbilities) {
      return true;
    }
    if (options && typeof options.randomizedAbilitiesEnabled === "boolean") {
      return options.randomizedAbilitiesEnabled;
    }
    return rrLocalStorageFlag("randomized");
  }

  function rrNormalizeLookupCandidates(name) {
    if (!name) {
      return [];
    }

    var candidates = [String(name)];
    candidates.push(candidates[0].replace(/'/g, "\u2019"));
    candidates.push(candidates[0].replace(/\u2019/g, "'"));

    if (candidates[0].indexOf("-") >= 0) {
      candidates.push(candidates[0].split("-").slice(0, 2).join("-"));
      candidates.push(candidates[0].split("-")[0]);
    }

    var seen = Object.create(null);
    return candidates.filter(function (candidate) {
      if (!candidate || seen[candidate]) {
        return false;
      }
      seen[candidate] = true;
      return true;
    });
  }

  function rrGetAbilityList(speciesName) {
    var candidates = rrNormalizeLookupCandidates(speciesName);
    for (var i = 0; i < candidates.length; i++) {
      var abilityList = rrAbilitiesBySpecies[candidates[i]];
      if (Array.isArray(abilityList) && abilityList.length) {
        return abilityList;
      }
    }
    return [];
  }

  function rrGetAbilityIdsForSpeciesId(speciesId) {
    var abilityIds = rrAbilityIdsBySpeciesId[speciesId];
    return Array.isArray(abilityIds) ? abilityIds : [];
  }

  function rrNormalizeAbilityNameKey(abilityName) {
    if (!abilityName) {
      return "";
    }

    var normalized = String(abilityName)
      .replace(/[^a-zA-Z0-9]/g, "")
      .toLowerCase();

    return RR_ABILITY_NAME_ALIASES[normalized] || normalized;
  }

  function rrBuildAbilityNameMaps() {
    if (rrAbilityIdNameMapCache && rrAbilityNameIdMapCache) {
      return {
        idToName: rrAbilityIdNameMapCache,
        nameToId: rrAbilityNameIdMapCache
      };
    }

    var candidatesById = Object.create(null);
    var frequenciesById = Object.create(null);
    var speciesCount = Math.min(rrMons.length, rrAbilityIdsBySpeciesId.length);

    for (var speciesId = 1; speciesId < speciesCount; speciesId++) {
      var speciesName = rrMons[speciesId];
      if (!rrIsValidSpeciesName(speciesName)) {
        continue;
      }

      var abilityNames = rrGetAbilityList(speciesName).filter(function (abilityName) {
        return Boolean(abilityName && abilityName !== "None");
      });
      var abilityIds = rrGetAbilityIdsForSpeciesId(speciesId).filter(function (abilityId) {
        return Boolean(abilityId);
      });

      if (!abilityNames.length || !abilityIds.length) {
        continue;
      }

      var uniqueNames = Array.from(new Set(abilityNames));
      var uniqueIds = Array.from(new Set(abilityIds));

      for (var idIndex = 0; idIndex < uniqueIds.length; idIndex++) {
        var abilityId = uniqueIds[idIndex];
        if (!candidatesById[abilityId]) {
          candidatesById[abilityId] = new Set(uniqueNames);
        } else {
          candidatesById[abilityId] = new Set(uniqueNames.filter(function (name) {
            return candidatesById[abilityId].has(name);
          }));
        }

        if (!frequenciesById[abilityId]) {
          frequenciesById[abilityId] = Object.create(null);
        }
        for (var nameIndex = 0; nameIndex < uniqueNames.length; nameIndex++) {
          var abilityName = uniqueNames[nameIndex];
          frequenciesById[abilityId][abilityName] = (frequenciesById[abilityId][abilityName] || 0) + 1;
        }
      }
    }

    var idToName = Object.create(null);
    var nameToId = Object.create(null);

    var unresolved = Object.keys(candidatesById).map(function (id) {
      return Number(id);
    });
    var keepResolving = true;

    while (keepResolving) {
      keepResolving = false;
      for (var unresolvedIndex = 0; unresolvedIndex < unresolved.length; unresolvedIndex++) {
        var unresolvedId = unresolved[unresolvedIndex];
        if (idToName[unresolvedId]) {
          continue;
        }

        var candidateSet = candidatesById[unresolvedId];
        if (!candidateSet || candidateSet.size !== 1) {
          continue;
        }

        var onlyName = Array.from(candidateSet)[0];
        if (nameToId[onlyName] && nameToId[onlyName] !== unresolvedId) {
          continue;
        }

        idToName[unresolvedId] = onlyName;
        nameToId[onlyName] = unresolvedId;
        keepResolving = true;

        for (var otherIndex = 0; otherIndex < unresolved.length; otherIndex++) {
          var otherId = unresolved[otherIndex];
          if (otherId !== unresolvedId && candidatesById[otherId]) {
            candidatesById[otherId].delete(onlyName);
          }
        }
      }
    }

    for (var frequencyIdText in frequenciesById) {
      if (!Object.prototype.hasOwnProperty.call(frequenciesById, frequencyIdText)) {
        continue;
      }

      var frequencyId = Number(frequencyIdText);
      if (idToName[frequencyId]) {
        continue;
      }

      var entries = Object.entries(frequenciesById[frequencyId]).sort(function (left, right) {
        if (right[1] !== left[1]) {
          return right[1] - left[1];
        }
        return left[0].localeCompare(right[0]);
      });

      for (var entryIndex = 0; entryIndex < entries.length; entryIndex++) {
        var candidateName = entries[entryIndex][0];
        if (nameToId[candidateName] && nameToId[candidateName] !== frequencyId) {
          continue;
        }
        idToName[frequencyId] = candidateName;
        nameToId[candidateName] = frequencyId;
        break;
      }
    }

    rrAbilityIdNameMapCache = idToName;
    rrAbilityNameIdMapCache = nameToId;
    return {
      idToName: idToName,
      nameToId: nameToId
    };
  }

  function rrResolveAbilityNameById(abilityId) {
    if (!abilityId) {
      return null;
    }
    var maps = rrBuildAbilityNameMaps();
    var resolvedName = maps.idToName[abilityId] || null;
    return RR_ABILITY_DISPLAY_NAME_ALIASES[resolvedName] || resolvedName;
  }

  function rrResolveAbilityIdByName(abilityName) {
    if (!abilityName) {
      return -1;
    }
    var maps = rrBuildAbilityNameMaps();
    if (Number.isFinite(maps.nameToId[abilityName])) {
      return maps.nameToId[abilityName];
    }

    var targetKey = rrNormalizeAbilityNameKey(abilityName);
    var knownNames = Object.keys(maps.nameToId);
    for (var i = 0; i < knownNames.length; i++) {
      if (rrNormalizeAbilityNameKey(knownNames[i]) === targetKey) {
        return maps.nameToId[knownNames[i]];
      }
    }
    return -1;
  }

  function rrResolveBaseAbilityName(speciesName, abilitySlot) {
    var abilityList = rrGetAbilityList(speciesName);
    if (!abilityList.length) {
      return null;
    }

    var slot = Number.isInteger(abilitySlot) ? abilitySlot : 0;
    if (!abilityList[slot] || abilityList[slot] === "None") {
      slot = 0;
    }
    return abilityList[slot] || abilityList[0] || null;
  }

  function rrResolveBaseAbilityId(speciesName, speciesId, abilitySlot) {
    var baseAbilityName = rrResolveBaseAbilityName(speciesName, abilitySlot);
    var abilityIds = rrGetAbilityIdsForSpeciesId(speciesId);
    var slot = Number.isInteger(abilitySlot) ? abilitySlot : 0;

    if (abilityIds.length) {
      // The dex and save list ability slots in different orders.
      // Match them here so randomized abilities and Ability Pills stay correct.
      var dexSlot = slot === 2 ? 0 : slot + 1;
      var slotAbilityId = abilityIds[dexSlot] || 0;
      if (slotAbilityId) {
        return slotAbilityId;
      }

      // If that slot is empty, use the main ability instead.
      if (abilityIds[1]) {
        return abilityIds[1];
      }

      for (var fallbackIndex = 0; fallbackIndex < abilityIds.length; fallbackIndex++) {
        if (abilityIds[fallbackIndex]) {
          return abilityIds[fallbackIndex];
        }
      }
    }

    return rrResolveAbilityIdByName(baseAbilityName);
  }

  function rrResolveFallbackAbilitySlot(monStruct, hiddenAbilityOffset) {
    var abilitySlot = ((rrReadU32LE(monStruct, 0) & 0x1) === 0) ? 0 : 1;
    if (rrReadU8(monStruct, hiddenAbilityOffset) === 191) {
      abilitySlot = 2;
    }
    return abilitySlot;
  }

  function rrResolvePartyAbilitySlot(monStruct) {
    if ((rrReadU32LE(monStruct, 72) & 0x80000000) !== 0) {
      return 2;
    }
    return rrResolveFallbackAbilitySlot(monStruct, 74);
  }

  function rrResolveBoxAbilitySlot(monStruct) {
    if ((rrReadU32LE(monStruct, 54) & 0x80000000) !== 0) {
      return 2;
    }
    return rrResolveFallbackAbilitySlot(monStruct, 57);
  }

  function rrRandomizeAbilityId(trainerIdSecret, restricted, abilityId, speciesId) {
    if (!abilityId) {
      return 0;
    }

    var trainerId = Math.max(1, Number(trainerIdSecret) || 0) >>> 0;
    var pool = restricted ? rrRestrictedAbilityPool : rrNormalAbilityPool;
    if (!pool.length) {
      return abilityId >>> 0;
    }

    var abilityCount = pool.length;
    var secretIdLowerByte = (((trainerId >>> 16) & 0xFFFF) % 0xFF) >>> 0;
    var newAbilityIndex = ((trainerId & 0xFFFF) % abilityCount) >>> 0;
    newAbilityIndex = (newAbilityIndex + (speciesId >>> 0) + (abilityId >>> 0)) & 0xFFFF;
    if (newAbilityIndex > abilityCount) {
      newAbilityIndex = (newAbilityIndex - abilityCount + 2) & 0xFFFF;
    }
    newAbilityIndex = (newAbilityIndex ^ (secretIdLowerByte & 0xFFFF)) % abilityCount;
    return pool[newAbilityIndex] >>> 0;
  }

  function rrResolveAbilityName(speciesName, speciesId, abilitySlot, saveInfo, options) {
    var baseAbilityName = rrResolveBaseAbilityName(speciesName, abilitySlot);
    if (!baseAbilityName) {
      return "Unknown";
    }

    if (!rrRandomizedAbilitiesEnabled(options, saveInfo) || !saveInfo || !saveInfo.randomAbilities) {
      return baseAbilityName;
    }

    var baseAbilityId = rrResolveBaseAbilityId(speciesName, speciesId, abilitySlot);
    if (baseAbilityId < 1) {
      return baseAbilityName;
    }

    var randomizedAbilityId = rrRandomizeAbilityId(
      saveInfo.trainerIdSecret,
      saveInfo.restricted,
      baseAbilityId,
      speciesId
    );
    return rrResolveAbilityNameById(randomizedAbilityId) || baseAbilityName;
  }

  function rrResolveGrowthRate(speciesName, options) {
    var learnsets = rrGetLearnsets(options);
    if (!learnsets || !speciesName) {
      return null;
    }

    var candidates = rrNormalizeLookupCandidates(speciesName).map(function (candidate) {
      return candidate.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    });

    for (var i = 0; i < candidates.length; i++) {
      var learnset = learnsets[candidates[i]];
      if (learnset && Number.isFinite(learnset.gr)) {
        return learnset.gr;
      }
    }
    return null;
  }

  function rrResolveLevelFromExpTable(expTable, exp, getLevelFn) {
    if (!Array.isArray(expTable) || typeof getLevelFn !== "function") {
      return null;
    }
    try {
      var level = getLevelFn(expTable, exp);
      return (level >= 1 && level <= RR_MAX_LEVEL) ? level : null;
    } catch (_err) {
      return null;
    }
  }

  function rrNormalizeLevel(level) {
    var normalized = parseInt(level, 10);
    return (Number.isFinite(normalized) && normalized >= 1 && normalized <= RR_MAX_LEVEL)
      ? normalized
      : null;
  }

  function rrResolveLevelCap(fallbackLevel, options) {
    if (options && typeof options.levelCap !== "undefined") {
      var optionCap = rrNormalizeLevel(options.levelCap);
      if (optionCap) {
        return optionCap;
      }
    }

    var getActiveLevelCap = rrGetGlobalValue("getActiveLevelCap");
    if (typeof getActiveLevelCap === "function") {
      var activeCap = rrNormalizeLevel(getActiveLevelCap(fallbackLevel));
      if (activeCap) {
        return activeCap;
      }
    }

    var globalCap = rrNormalizeLevel(rrGetGlobalValue("lvlCap"));
    if (globalCap) {
      return globalCap;
    }

    if (typeof document !== "undefined") {
      var levelCapInput = document.getElementById("lvl-cap");
      if (levelCapInput) {
        var inputCap = rrNormalizeLevel(levelCapInput.value);
        if (inputCap) {
          return inputCap;
        }
      }
    }

    if (typeof localStorage !== "undefined") {
      var storageCap = rrNormalizeLevel(localStorage.lvlCap);
      if (storageCap) {
        return storageCap;
      }
    }

    return rrNormalizeLevel(fallbackLevel);
  }

  function rrExperienceForLevel(growthRate, level) {
    var cube = level * level * level;

    switch (growthRate) {
    case 0: // Medium Fast
      return cube;
    case 1: // Erratic
      if (level <= 50) return Math.floor(cube * (100 - level) / 50);
      if (level <= 68) return Math.floor(cube * (150 - level) / 100);
      if (level <= 98) return Math.floor(cube * Math.floor((1911 - (10 * level)) / 3) / 500);
      return Math.floor(cube * (160 - level) / 100);
    case 2: // Fluctuating
      if (level <= 15) return Math.floor(cube * (Math.floor((level + 1) / 3) + 24) / 50);
      if (level <= 35) return Math.floor(cube * (level + 14) / 50);
      return Math.floor(cube * (Math.floor(level / 2) + 32) / 50);
    case 3: // Medium Slow
      return Math.floor(((6 * cube) / 5) - (15 * level * level) + (100 * level) - 140);
    case 4: // Fast
      return Math.floor(4 * cube / 5);
    case 5: // Slow
      return Math.floor(5 * cube / 4);
    default:
      return null;
    }
  }

  function rrResolveLevel(speciesId, exp, fallbackLevel) {
    var growthRate = rrGrowthRatesBySpeciesId[speciesId];
    if (exp === 0 && fallbackLevel == null) return 1;
    if (Number.isInteger(growthRate)) {
      for (var level = RR_MAX_LEVEL; level >= 1; level--) {
        if (exp >= rrExperienceForLevel(growthRate, level)) {
          return level;
        }
      }
    }

    return rrNormalizeLevel(fallbackLevel) || RR_MAX_LEVEL;
  }

  function rrDecodePackedMoveIds(packedBytes) {
    if (!packedBytes || packedBytes.length < 5) {
      return [];
    }

    var moveIds = [];
    for (var moveIndex = 0; moveIndex < 4; moveIndex++) {
      var moveId = 0;
      for (var bit = 0; bit < 10; bit++) {
        var absoluteBit = (moveIndex * 10) + bit;
        var byteIndex = Math.floor(absoluteBit / 8);
        var bitIndex = absoluteBit % 8;
        moveId |= (((packedBytes[byteIndex] >>> bitIndex) & 0x1) << bit);
      }
      moveIds.push(moveId >>> 0);
    }
    return moveIds;
  }

  function rrMapMoveIdsToNames(moveIds) {
    return moveIds.map(function (moveId) {
      return rrMoves[moveId] || null;
    });
  }

  function rrResolveItemName(itemId) {
    if (!itemId) {
      return null;
    }

    var itemName = rrItems[itemId];
    if (!itemName) {
      return null;
    }

    itemName = String(itemName).trim();
    if (!itemName || itemName === "None" || /^Free Space/i.test(itemName)) {
      return null;
    }

    return itemName;
  }

  function rrResolveItemBattleForm(speciesName, itemName) {
    if (!speciesName || !itemName) {
      return null;
    }

    var battleForm = RR_ITEM_BATTLE_FORMES[speciesName + "|" + itemName] || null;
    if (!battleForm || rrMons.indexOf(battleForm) < 1) {
      return null;
    }
    return battleForm;
  }

  function rrApplyItemBattleForm(mon, saveInfo, options) {
    var battleForm = rrResolveItemBattleForm(mon.speciesName, mon.itemName);
    if (!battleForm) {
      return mon;
    }

    var baseAbilityName = mon.abilityName;
    var battleFormSpeciesId = rrMons.indexOf(battleForm);
    mon.baseSpeciesId = mon.speciesId;
    mon.baseSpeciesName = mon.speciesName;
    mon.speciesId = battleFormSpeciesId;
    mon.speciesName = battleForm;
    // Item-based forms swap to the new form's main ability.
    mon.abilitySlot = 0;
    mon.abilityName = rrResolveAbilityName(
      battleForm,
      battleFormSpeciesId,
      mon.abilitySlot,
      saveInfo,
      options
    );
    if (rrRandomizedAbilitiesEnabled(options, saveInfo)) {
      mon.formeAbilities = {};
      mon.formeAbilities[mon.baseSpeciesName] = baseAbilityName;
      mon.formeAbilities[battleForm] = mon.abilityName;
    }
    return mon;
  }

  function rrAttachMegaFormAbilities(mon, saveInfo, options) {
    if (!mon || !rrRandomizedAbilitiesEnabled(options, saveInfo)) {
      return mon;
    }

    var baseSpeciesName = mon.baseSpeciesName || mon.speciesName;
    var megaPrefix = baseSpeciesName + "-Mega";
    var formeAbilities = mon.formeAbilities || {};
    var hasAlternateForm = Object.keys(formeAbilities).some(function (speciesName) {
      return speciesName !== mon.speciesName;
    });
    for (var speciesId = 1; speciesId < rrMons.length; speciesId++) {
      var speciesName = rrMons[speciesId];
      if (speciesName !== megaPrefix && speciesName.indexOf(megaPrefix + "-") !== 0) {
        continue;
      }
      formeAbilities[speciesName] = rrResolveAbilityName(
        speciesName,
        speciesId,
        0,
        saveInfo,
        options
      );
      hasAlternateForm = true;
    }
    if (!hasAlternateForm) {
      delete mon.formeAbilities;
      return mon;
    }
    formeAbilities[mon.speciesName] = mon.abilityName;
    mon.formeAbilities = formeAbilities;
    return mon;
  }

  function rrIsValidSpeciesName(speciesName) {
    return Boolean(speciesName && speciesName !== "-----" && speciesName !== "None");
  }

  function rrResolveJellicentGender(speciesId, pid) {
    if (speciesId === 705) {
      return "F";
    }
    return ((pid >>> 0) & 0xFF) < 127 ? "F" : "M";
  }

  function rrResolveGenderedSpeciesName(speciesName, speciesId, pid) {
    if (speciesName === "Jellicent" && rrResolveJellicentGender(speciesId, pid) === "F") {
      return "Jellicent-F";
    }
    return speciesName;
  }

  function rrResolveGender(speciesName, pid) {
    if (/-F$/.test(speciesName) || speciesName === "Nidoran-F") {
      return "F";
    }
    if (/-M$/.test(speciesName) || speciesName === "Nidoran-M") {
      return "M";
    }

    // Gen III works gender out from the personality value.
    // Only show it for regular gendered Pokémon.
    return ((pid >>> 0) & 0xFF) < 127 ? "F" : "M";
  }

  function rrWrappedSlice(bytes, start, length) {
    var out = new Uint8Array(length);
    for (var i = 0; i < length; i++) {
      out[i] = bytes[(start + i) % bytes.length] || 0;
    }
    return out;
  }

  function rrResolveActiveLayout(rawBytes) {
    var bytes = rawBytes instanceof Uint8Array ? rawBytes : new Uint8Array(rawBytes || 0);
    if (bytes.length < RR_SAVE_INDEX_B_OFFSET + 2) {
      throw new Error("Radical Red save is too small.");
    }

    var saveIndexA = rrReadU16LE(bytes, RR_SAVE_INDEX_A_OFFSET);
    var saveIndexB = rrReadU16LE(bytes, RR_SAVE_INDEX_B_OFFSET);
    var hasValidA = saveIndexA !== 65535;
    var hasValidB = saveIndexB !== 65535;
    var blockOffset = 0;

    if (!hasValidA && hasValidB) {
      blockOffset = RR_SAVE_BLOCK_SIZE;
    } else if (hasValidA && hasValidB && saveIndexB > saveIndexA) {
      blockOffset = RR_SAVE_BLOCK_SIZE;
    }

    var activeSave = bytes.subarray(blockOffset, blockOffset + RR_ACTIVE_SLOT_SIZE);

    var saveIndex = Math.max(saveIndexA, saveIndexB);
    if (saveIndexB === 65535) {
      saveIndex = saveIndexA;
    } else if (saveIndexA === 65535) {
      saveIndex = saveIndexB;
    }

    var adjustment = (saveIndexA + saveIndexB >= 65535) ? 0 : 53248;
    var rotation = saveIndex % 14;
    var totalOffset = ((rotation * 4096) + adjustment) % RR_ACTIVE_SLOT_SIZE;
    var partyOffset = (totalOffset + RR_PARTY_OFFSET_BASE) % RR_ACTIVE_SLOT_SIZE;
    var partyCount = rrReadU8(activeSave, partyOffset - 4);

    if (partyCount === 0) {
      adjustment = 0;
      totalOffset = ((rotation * 4096) + adjustment) % RR_ACTIVE_SLOT_SIZE;
      partyOffset = (totalOffset + RR_PARTY_OFFSET_BASE) % RR_ACTIVE_SLOT_SIZE;
      partyCount = rrReadU8(activeSave, partyOffset - 4);
    }

    var boxOffset = (RR_BOX_OFFSET_BASE + totalOffset) % RR_ACTIVE_SLOT_SIZE;
    var boxData = new Uint8Array(RR_PARTY_DATA_LENGTH + (RR_BOX_COUNT * RR_BOX_DATA_LENGTH));
    boxData.set(rrWrappedSlice(activeSave, partyOffset, RR_PARTY_DATA_LENGTH), 0);
    for (var boxIndex = 0; boxIndex < RR_BOX_COUNT; boxIndex++) {
      var sourceOffset = ((boxIndex * RR_BOX_DATA_LENGTH) + boxOffset) % RR_ACTIVE_SLOT_SIZE;
      boxData.set(
        rrWrappedSlice(activeSave, sourceOffset, RR_BOX_DATA_LENGTH),
        RR_PARTY_DATA_LENGTH + (boxIndex * RR_BOX_DATA_LENGTH)
      );
    }

    return {
      blockOffset: blockOffset,
      saveIndexA: saveIndexA,
      saveIndexB: saveIndexB,
      saveIndex: saveIndex >>> 0,
      rotation: rotation >>> 0,
      adjustment: adjustment >>> 0,
      totalOffset: totalOffset >>> 0,
      partyOffset: partyOffset >>> 0,
      partyCount: partyCount >>> 0,
      boxOffset: boxOffset >>> 0,
      boxData: boxData
    };
  }

  function rrFindSector(bytes, sectorId) {
    var latestOffset = -1;
    var latestSaveIndex = -1;
    var limit = Math.min(bytes.length, RR_FIND_SECTOR_LIMIT);
    for (var offset = 0; offset < limit; offset += RR_SECTOR_SIZE) {
      var currentSectorId = rrReadU16LE(bytes, offset + 0xFF4);
      var currentSaveIndex = rrReadU32LE(bytes, offset + 0xFFC);
      if (currentSectorId === sectorId && currentSaveIndex > latestSaveIndex) {
        latestOffset = offset;
        latestSaveIndex = currentSaveIndex;
      }
    }
    return latestOffset;
  }

  function rrReadRandomizerSaveInfo(rawBytes) {
    var bytes = rawBytes instanceof Uint8Array ? rawBytes : new Uint8Array(rawBytes || 0);
    var trainerSector = rrFindSector(bytes, 0);
    var gameSector = rrFindSector(bytes, 4);

    if (trainerSector < 0 || gameSector < 0) {
      return {
        valid: false,
        trainerIdSecret: 0,
        restricted: false,
        hardmode: false,
        scaledSpecies: false,
        normalSpecies: false,
        randomLearnset: false,
        randomAbilities: false
      };
    }

    return rrReadRandomizerInfo(bytes, trainerSector, gameSector);
  }

  function rrReadRandomizerInfo(bytes, trainerSector, gameSector) {
    var randomizationFlags = rrReadU8(bytes, trainerSector + RR_RANDOMIZATION_BITFLAG);
    return {
      valid: true,
      trainerIdSecret: rrReadU32LE(bytes, trainerSector + RR_TRAINER_ID_OFFSET) >>> 0,
      restricted: (rrReadU8(bytes, gameSector + RR_RESTRICTED_BITFLAG) & 0x40) > 0,
      hardmode: (rrReadU8(bytes, gameSector + RR_HARDMODE_BITFLAG) & 0x10) > 0,
      scaledSpecies: (rrReadU8(bytes, trainerSector + RR_SCALED_SPECIES_BITFLAG) & 0x4) > 0,
      normalSpecies: (randomizationFlags & 0x1) > 0,
      randomLearnset: (randomizationFlags & 0x2) > 0,
      randomAbilities: (randomizationFlags & 0x4) > 0
    };
  }

  function rrParsePartyMon(monStruct, slot, saveInfo, options) {
    if (!monStruct || monStruct.length < RR_PARTY_STRUCT_SIZE) {
      return null;
    }

    var speciesId = rrReadU16LE(monStruct, 32);
    var speciesName = rrMons[speciesId];
    if (!rrIsValidSpeciesName(speciesName)) {
      return null;
    }

    var pid = rrReadU32LE(monStruct, 0);
    speciesName = rrResolveGenderedSpeciesName(speciesName, speciesId, pid);
    var abilitySlot = rrResolvePartyAbilitySlot(monStruct);
    var itemId = rrReadU16LE(monStruct, 34);

    var moveIds = [
      rrReadU16LE(monStruct, 44),
      rrReadU16LE(monStruct, 46),
      rrReadU16LE(monStruct, 48),
      rrReadU16LE(monStruct, 50)
    ];
    var moveNames = rrMapMoveIdsToNames(moveIds).filter(function (moveName) {
      return Boolean(moveName && moveName !== "(No Move)");
    });

    return rrAttachMegaFormAbilities(rrApplyItemBattleForm({
      slot: slot,
      isParty: true,
      pid: pid >>> 0,
      speciesId: speciesId >>> 0,
      speciesName: speciesName,
      gender: rrResolveGender(speciesName, pid),
      exp: rrReadU32LE(monStruct, 36) >>> 0,
      level: rrResolveLevel(speciesId, rrReadU32LE(monStruct, 36) >>> 0, rrReadU8(monStruct, 84)),
      natureName: rrNatures[pid % 25] || "Hardy",
      abilitySlot: abilitySlot,
      abilityName: rrResolveAbilityName(speciesName, speciesId, abilitySlot, saveInfo, options),
      itemId: itemId >>> 0,
      itemName: rrResolveItemName(itemId),
      moveIds: moveIds,
      moveNames: moveNames
    }, saveInfo, options), saveInfo, options);
  }

  function rrParseBoxMon(monStruct, slot, saveInfo, options) {
    if (!monStruct || monStruct.length < RR_BOX_STRUCT_SIZE) {
      return null;
    }

    var speciesId = rrReadU16LE(monStruct, 28);
    var speciesName = rrMons[speciesId];
    if (!rrIsValidSpeciesName(speciesName)) {
      return null;
    }

    var pid = rrReadU32LE(monStruct, 0);
    speciesName = rrResolveGenderedSpeciesName(speciesName, speciesId, pid);
    var abilitySlot = rrResolveBoxAbilitySlot(monStruct);
    var itemId = rrReadU16LE(monStruct, 30);

    var moveIds = rrDecodePackedMoveIds(monStruct.subarray(39, 45));
    var moveNames = rrMapMoveIdsToNames(moveIds).filter(function (moveName) {
      return Boolean(moveName && moveName !== "(No Move)");
    });

    return rrAttachMegaFormAbilities(rrApplyItemBattleForm({
      slot: slot,
      isParty: false,
      pid: pid >>> 0,
      speciesId: speciesId >>> 0,
      speciesName: speciesName,
      gender: rrResolveGender(speciesName, pid),
      exp: rrReadU32LE(monStruct, 32) >>> 0,
      level: rrResolveLevel(speciesId, rrReadU32LE(monStruct, 32) >>> 0, null),
      natureName: rrNatures[pid % 25] || "Hardy",
      abilitySlot: abilitySlot,
      abilityName: rrResolveAbilityName(speciesName, speciesId, abilitySlot, saveInfo, options),
      itemId: itemId >>> 0,
      itemName: rrResolveItemName(itemId),
      moveIds: moveIds,
      moveNames: moveNames
    }, saveInfo, options), saveInfo, options);
  }

  function rrMonToShowdown(mon) {
    if (!mon) {
      return "";
    }

    var output = [];
    var header = mon.speciesName + (mon.gender ? " (" + mon.gender + ")" : "");
    if (mon.itemName) {
      header += " @ " + mon.itemName;
    }
    output.push(header);
    output.push("Level: " + mon.level);
    output.push(mon.natureName + " Nature");
    output.push("Ability: " + mon.abilityName);
    mon.moveNames.forEach(function (moveName) {
      output.push("- " + moveName);
    });
    output.push("");
    // Leave a blank row between sets so the next Level line cannot overwrite this one.
    return output.join("\n") + "\n";
  }

  function rrScanPcData(pcData, saveInfo, options) {
    var parsedBoxes = [];

    for (var offset = 0; offset < pcData.length - 1;) {
      if (pcData[offset] !== RR_MAGIC_A || pcData[offset + 1] !== RR_MAGIC_B) {
        offset += 2;
        continue;
      }

      var structStart = offset - 18;
      if (structStart < 0 || (structStart + RR_BOX_STRUCT_SIZE) > pcData.length) {
        offset += 2;
        continue;
      }

      var monStruct = pcData.subarray(structStart, structStart + RR_BOX_STRUCT_SIZE);
      var mon = rrParseBoxMon(monStruct, parsedBoxes.length + 1, saveInfo, options);
      if (!mon) {
        offset += 2;
        continue;
      }

      parsedBoxes.push(mon);
      offset += RR_BOX_STRUCT_SIZE;
    }

    return parsedBoxes;
  }

  function rrScanBoxData(boxData, partyCount, saveInfo, options) {
    var parsedParty = [];
    var physicalPartyCount = Math.min(partyCount, RR_PARTY_DATA_LENGTH / RR_PARTY_STRUCT_SIZE);

    // Party slots are always 100 bytes, even when one is invalid.
    // Moving by the full slot keeps the PC data lined up.
    for (var slot = 0; slot < physicalPartyCount; slot++) {
      var structStart = slot * RR_PARTY_STRUCT_SIZE;
      var monStruct = boxData.subarray(structStart, structStart + RR_PARTY_STRUCT_SIZE);
      var mon = rrParsePartyMon(monStruct, slot + 1, saveInfo, options);
      if (mon) {
        parsedParty.push(mon);
      }
    }

    return {
      parsedParty: parsedParty,
      parsedBoxes: rrScanPcData(boxData.subarray(RR_PARTY_DATA_LENGTH), saveInfo, options)
    };
  }

  function parseRadicalRedSaveFile(arrayBuffer, options) {
    var bytes = arrayBuffer instanceof Uint8Array ? arrayBuffer : new Uint8Array(arrayBuffer || 0);
    if (bytes.length !== RR_CORE_SAVE_SIZE && bytes.length !== RR_MGBA_RTC_SAVE_SIZE) {
      throw new Error(
        "Invalid Radical Red save size: expected 131,072 bytes or 131,088 bytes, got " + bytes.length + "."
      );
    }
    // mGBA may add a small RTC footer, so ignore it while reading the save layout.
    bytes = bytes.subarray(0, RR_CORE_SAVE_SIZE);
    var layout = rrResolveActiveLayout(bytes);
    var saveInfo = rrReadRandomizerSaveInfo(bytes);
    var parsed = rrScanBoxData(layout.boxData, layout.partyCount, saveInfo, options || {});
    var showdownImport = "";

    parsed.parsedParty.forEach(function (mon) {
      showdownImport += rrMonToShowdown(mon);
    });
    parsed.parsedBoxes.forEach(function (mon) {
      showdownImport += rrMonToShowdown(mon);
    });

    return {
      showdownImport: showdownImport,
      parsedParty: parsed.parsedParty,
      parsedBoxes: parsed.parsedBoxes,
      deadMons: [],
      partyCount: layout.partyCount,
      rrSaveInfo: saveInfo,
      layout: {
        blockOffset: layout.blockOffset,
        saveIndexA: layout.saveIndexA,
        saveIndexB: layout.saveIndexB,
        saveIndex: layout.saveIndex,
        rotation: layout.rotation,
        adjustment: layout.adjustment,
        totalOffset: layout.totalOffset,
        partyOffset: layout.partyOffset,
        boxOffset: layout.boxOffset
      }
    };
  }

  return {
    parseParty: rrParsePartyMon,
    parseBox: rrParseBoxMon,
    readRandomizerInfo: rrReadRandomizerInfo,
    parseRadicalRedSaveFile: parseRadicalRedSaveFile,
    __test: {
      decodePackedMoveIds: rrDecodePackedMoveIds,
      randomizeAbilityId: rrRandomizeAbilityId,
      readRandomizerSaveInfo: rrReadRandomizerSaveInfo,
      resolveActiveLayout: rrResolveActiveLayout,
      resolveLevelFromExpTable: rrResolveLevelFromExpTable,
      experienceForLevel: rrExperienceForLevel,
      resolveLevel: rrResolveLevel,
      resolveLevelCap: rrResolveLevelCap,
      resolveAbilityNameById: rrResolveAbilityNameById,
      resolveBaseAbilityId: rrResolveBaseAbilityId,
      resolveGenderedSpeciesName: rrResolveGenderedSpeciesName,
      resolveGender: rrResolveGender,
      resolveItemName: rrResolveItemName,
      resolveItemBattleForm: rrResolveItemBattleForm,
      randomizedAbilitiesEnabled: rrRandomizedAbilitiesEnabled,
      resolvePartyAbilitySlot: rrResolvePartyAbilitySlot,
      resolveBoxAbilitySlot: rrResolveBoxAbilitySlot,
      parsePartyMon: rrParsePartyMon,
      parseBoxMon: rrParseBoxMon,
      scanBoxData: rrScanBoxData,
      monToShowdown: rrMonToShowdown
    }
  };
});
