/* ===== Álbum de cartas (recuperado del historial) ===== */
const ALB=[
{id:"acertijo",n:"Acertijo",r:'rar',p:"Chile",img:"img/alb_20c_00.jpg"},
{id:"aczino",n:"Aczino",r:'leg',p:"México",img:"img/alb_19m_00.jpg"},
{id:"arkano",n:"Arkano",r:'epi',p:"España",img:"img/alb_base_01.jpg"},
{id:"bone",n:"B-one",r:'com',p:"México",img:"img/alb_20m_00.jpg"},
{id:"blon",n:"Blon",r:'rar',p:"España",img:"img/alb_19_00.jpg"},
{id:"bnet",n:"Bnet",r:'leg',p:"España",img:"img/alb_20_01.jpg"},
{id:"bta",n:"BTA",r:'rar',p:"España",img:"img/alb_19_04.jpg"},
{id:"cacha",n:"Cacha",r:'rar',p:"Argentina",img:"img/alb_18_00.jpg"},
{id:"choque",n:"Choque",r:'rar',p:"Perú",img:"img/alb_20p_00.jpg"},
{id:"chuty",n:"Chuty",r:'leg',p:"España",img:"img/alb_base_00.jpg"},
{id:"dani",n:"Dani",r:'epi',p:"Argentina",img:"img/alb_18_01.jpg"},
{id:"drose",n:"Drose",r:'epi',p:"Chile",img:"img/alb_19c_01.jpg"},
{id:"dtoke",n:"Dtoke",r:'leg',p:"Argentina",img:"img/alb_18_02.jpg"},
{id:"elmenor",n:"El Menor",r:'leg',p:"Chile",img:"img/alb_19c_09.jpg"},
{id:"errece",n:"Errece",r:'rar',p:"España",img:"img/alb_18e_06.jpg"},
{id:"esezeta",n:"Esezeta",r:'com',p:"Chile",img:"img/alb_20c_02.jpg"},
{id:"force",n:"Force",r:'epi',p:"España",img:"img/alb_19_05.jpg"},
{id:"garza",n:"Garza",r:'rar',p:"México",img:"img/alb_20m_01.jpg"},
{id:"gazir",n:"Gazir",r:'leg',p:"España",img:"img/alb_20_00.jpg"},
{id:"hander",n:"Hander",r:'rar',p:"España",img:"img/alb_18e_08.jpg"},
{id:"invert",n:"Invert",r:'epi',p:"España",img:"img/alb_base_04.jpg"},
{id:"jackadrenalina",n:"Jack Adrenalina",r:'epi',p:"México",img:"img/alb_19m_01.jpg"},
{id:"jaze",n:"Jaze",r:'leg',p:"Perú",img:"img/alb_20p_01.jpg"},
{id:"jokker",n:"Jokker",r:'rar',p:"Chile",img:"img/alb_20c_03.jpg"},
{id:"jonybeltran",n:"Jony Beltrán",r:'epi',p:"México",img:"img/alb_19m_02.jpg"},
{id:"joqqer",n:"Joqqer",r:'rar',p:"Chile",img:"img/alb_20c_04.jpg"},
{id:"jota",n:"Jota",r:'epi',p:"Perú",img:"img/alb_20p_02.jpg"},
{id:"kaiser",n:"Kaiser",r:'epi',p:"Chile",img:"img/alb_19c_07.jpg"},
{id:"khan",n:"Khan",r:'com',p:"España",img:"img/alb_20_03.jpg"},
{id:"klan",n:"Klan",r:'rar',p:"Argentina",img:"img/alb_20a_09.jpg"},
{id:"litzen",n:"Litzen",r:'rar',p:"Perú",img:"img/alb_20p_03.jpg"},
{id:"loboestepario",n:"Lobo Estepario",r:'epi',p:"México",img:"img/alb_20m_03.jpg"},
{id:"mcklopedia",n:"Mcklopedia",r:'his',p:"Venezuela",img:"img/alb_19m_05.jpg"},
{id:"mecha",n:"Mecha",r:'epi',p:"Argentina",img:"img/alb_20a_05.jpg"},
{id:"mks",n:"Mks",r:'rar',p:"Argentina",img:"img/alb_20a_03.jpg"},
{id:"mnak",n:"Mnak",r:'rar',p:"España",img:"img/alb_20_09.jpg"},
{id:"mrego",n:"Mr Ego",r:'com',p:"España",img:"img/alb_20_07.jpg"},
{id:"nacho",n:"Nacho",r:'rar',p:"Argentina",img:"img/alb_20a_08.jpg"},
{id:"nekroos",n:"Nekroos",r:'epi',p:"Perú",img:"img/alb_20p_04.jpg"},
{id:"vijaykesh",n:"Vijay Kesh",r:'rar',p:"Perú",img:"img/alb_20p_05.jpg"},
{id:"nitro",n:"Nitro",r:'epi',p:"Chile",img:"img/alb_20c_05.jpg"},
{id:"papo",n:"Papo",r:'epi',p:"Argentina",img:"img/alb_18_05.jpg"},
{id:"pepegrillo",n:"Pepe Grillo",r:'rar',p:"Chile",img:"img/alb_20c_06.jpg"},
{id:"potencia",n:"Potencia",r:'rar',p:"México",img:"img/alb_19m_06.jpg"},
{id:"ramset",n:"Ramset",r:'com',p:"Perú",img:"img/alb_20p_06.jpg"},
{id:"rapder",n:"Rapder",r:'epi',p:"México",img:"img/alb_20m_05.jpg"},
{id:"rc",n:"RC",r:'epi',p:"México",img:"img/alb_20m_06.jpg"},
{id:"replik",n:"Replik",r:'epi',p:"Argentina",img:"img/alb_19a_03.jpg"},
{id:"ricto",n:"Ricto",r:'epi',p:"Chile",img:"img/alb_19c_03.jpg"},
{id:"skill",n:"Skill",r:'epi',p:"Perú",img:"img/alb_20p_07.jpg"},
{id:"skiper",n:"Skiper",r:'rar',p:"México",img:"img/alb_20m_07.jpg"},
{id:"skone",n:"Skone",r:'leg',p:"España",img:"img/alb_base_09.jpg"},
{id:"stick",n:"Stick",r:'rar',p:"Perú",img:"img/alb_20p_08.jpg"},
{id:"stigma",n:"Stigma",r:'rar',p:"Chile",img:"img/alb_19c_06.jpg"},
{id:"strike",n:"Strike",r:'com',p:"Perú",img:"img/alb_20p_09.jpg"},
{id:"stuart",n:"Stuart",r:'epi',p:"Argentina",img:"img/alb_19a_05.jpg"},
{id:"sub",n:"Sub",r:'com',p:"Argentina",img:"img/alb_20a_07.jpg"},
{id:"sweetpain",n:"Sweet Pain",r:'epi',p:"España",img:"img/alb_20_02.jpg"},
{id:"teorema",n:"Teorema",r:'leg',p:"Chile",img:"img/alb_19c_02.jpg"},
{id:"tirpa",n:"Tirpa",r:'rar',p:"España",img:"img/alb_20_05.jpg"},
{id:"tomcrowley",n:"Tom Crowley",r:'rar',p:"Chile",img:"img/alb_19c_04.jpg"},
{id:"trueno",n:"Trueno",r:'leg',p:"Argentina",img:"img/alb_19a_02.jpg"},
{id:"walls",n:"Walls",r:'epi',p:"España",img:"img/alb_19_06.jpg"},
{id:"wolf",n:"Wolf",r:'com',p:"Argentina",img:"img/alb_20a_06.jpg"},
{id:"wos",n:"Wos",r:'leg',p:"Argentina",img:"img/alb_18_04.jpg"},
{id:"yoiker",n:"Yoiker",r:'rar',p:"México",img:"img/alb_20m_08.jpg"},
{id:"zasko",n:"Zasko",r:'epi',p:"España",img:"img/alb_19_08.jpg"},
{id:"zticma",n:"Zticma",r:'rar',p:"México",img:"img/alb_19m_09.jpg"},
{id:"sarasocas",n:"Sara Socas",r:'epi',p:"España",img:""},
{id:"sawielekipo",n:"Sawi Elekipo",r:'rar',p:"España",img:""},
{id:"mounts",n:"Mounts",r:'com',p:"España",img:""},
{id:"le33",n:"Le33",r:'rar',p:"España",img:""},
{id:"jesuslc",n:"Jesús LC",r:'com',p:"España",img:""},
{id:"kmbra",n:"Kmbra",r:'rar',p:"España",img:""},
{id:"michu",n:"Michu",r:'com',p:"España",img:""},
{id:"alek",n:"Alek",r:'rar',p:"España",img:""},
{id:"baron",n:"Barón",r:'rar',p:"España",img:""},
{id:"nez",n:"Nez",r:'com',p:"España",img:""},
{id:"danivk",n:"Dani VK",r:'com',p:"España",img:""},
{id:"fabiuki",n:"Fabiuki",r:'rar',p:"España",img:""},
{id:"navas",n:"Navas",r:'rar',p:"España",img:""},
{id:"marithea",n:"Marithea",r:'epi',p:"Colombia",img:""},
{id:"iban",n:"Iban",r:'rar',p:"España",img:""},
{id:"belico",n:"Bélico",r:'rar',p:"España",img:""},
{id:"babi",n:"Babi",r:'rar',p:"España",img:""},
{id:"larrix",n:"Larrix",r:'epi',p:"Argentina",img:""},
{id:"naista",n:"Naista",r:'com',p:"Argentina",img:""},
{id:"mp",n:"MP",r:'rar',p:"Argentina",img:""},
{id:"zaina",n:"Zaina",r:'rar',p:"Argentina",img:""},
{id:"katra",n:"Katra",r:'com',p:"Argentina",img:""},
{id:"tata",n:"Tata",r:'epi',p:"Argentina",img:""},
{id:"frescolate",n:"Frescolate",r:'his',p:"Argentina",img:""},
{id:"rayden",n:"Rayden",r:'his',p:"España",img:""},
{id:"noult",n:"Noult",r:'his',p:"España",img:""},
{id:"piezas",n:"Piezas",r:'his',p:"España",img:""},
{id:"ctz",n:"CTZ",r:'rar',p:"Argentina",img:""},
{id:"dybbuk",n:"Dybbuk",r:'rar',p:"Argentina",img:""},
{id:"gsony",n:"G Sony",r:'epi',p:"Argentina",img:""},
{id:"dac",n:"Dac",r:'com',p:"Argentina",img:""},
{id:"jaff",n:"Jaff",r:'com',p:"Argentina",img:""},
{id:"mito",n:"Mito",r:'com',p:"Argentina",img:""},
{id:"jessepungaz",n:"Jesse Pungaz",r:'rar',p:"Argentina",img:""},
{id:"nasircatriel",n:"Nasir Catriel",r:'com',p:"Argentina",img:""},
{id:"barto",n:"Barto",r:'com',p:"Argentina",img:""},
{id:"sophia",n:"Sophia",r:'rar',p:"Argentina",img:""},
{id:"facuhdr",n:"Facu HDR",r:'rar',p:"Argentina",img:""},
{id:"abel",n:"Abel",r:'rar',p:"Argentina",img:""},
{id:"exebb",n:"Exe BB",r:'rar',p:"Argentina",img:""},
{id:"rife",n:"Rife",r:'com',p:"Argentina",img:""},
{id:"tobi",n:"Tobi",r:'com',p:"Argentina",img:""},
{id:"basek",n:"Basek",r:'rar',p:"Chile",img:""},
{id:"rodamiento",n:"Rodamiento",r:'rar',p:"Chile",img:""},
{id:"metalinguistica",n:"Metalingüística",r:'rar',p:"Chile",img:""},
{id:"anubis",n:"Anubis",r:'rar',p:"Chile",img:""},
{id:"jno",n:"JNO",r:'com',p:"Chile",img:""},
{id:"erreka",n:"Erreka",r:'com',p:"Chile",img:""},
{id:"jairwong",n:"Jair Wong",r:'com',p:"Perú",img:""},
{id:"satim",n:"Satim",r:'com',p:"Chile",img:""},
{id:"nasho",n:"Nasho",r:'com',p:"Chile",img:""},
{id:"99",n:"99",r:'com',p:"Chile",img:""},
{id:"racso",n:"Racso",r:'com',p:"Chile",img:""},
{id:"blade",n:"Blade",r:'com',p:"Chile",img:""},
{id:"kodigo",n:"Kodigo",r:'rar',p:"Argentina",img:""},
{id:"elemece",n:"Elemece",r:'com',p:"Chile",img:""},
{id:"animus",n:"Animus",r:'com',p:"Chile",img:""},
{id:"destello",n:"Destello",r:'rar',p:"Chile",img:""},
{id:"bti",n:"BTI",r:'rar',p:"Chile",img:""},
{id:"fusok",n:"Fusok",r:'com',p:"Chile",img:""},
{id:"dante",n:"Dante",r:'com',p:"México",img:""},
{id:"lancerlirical",n:"Lancer Lirical",r:'rar',p:"Venezuela",img:""},
{id:"dominic",n:"Dominic",r:'rar',p:"México",img:""},
{id:"chang",n:"Chang",r:'epi',p:"Venezuela",img:""},
{id:"aricarrillo",n:"Ari Carrillo",r:'com',p:"México",img:""},
{id:"majestic",n:"Majestic",r:'com',p:"México",img:""},
{id:"lobolopez",n:"Lobo López",r:'epi',p:"México",img:""},
{id:"azuky",n:"Azuky",r:'epi',p:"México",img:""},
{id:"vallest",n:"Valles-T",r:'epi',p:"Colombia",img:""},
{id:"danger",n:"Danger",r:'com',p:"México",img:""},
{id:"maquiavelico",n:"Maquiavelico",r:'com',p:"México",img:""},
{id:"kg",n:"KG",r:'rar',p:"Perú",img:""},
{id:"artil",n:"Artil",r:'com',p:"México",img:""},
{id:"xhavez",n:"Xhavez",r:'rar',p:"México",img:""},
{id:"notaroja",n:"Nota Roja",r:'com',p:"México",img:""},
{id:"daliacastella",n:"Dalia Castella",r:'com',p:"México",img:""},
{id:"blackcode",n:"Black Code",r:'rar',p:"Perú",img:""},
{id:"kian",n:"Kian",r:'rar',p:"Perú",img:""},
{id:"diegomc",n:"Diego MC",r:'com',p:"Perú",img:""},
{id:"ghost",n:"Ghost",r:'com',p:"Perú",img:""},
{id:"filosofo",n:"Filósofo",r:'rar',p:"Colombia",img:""},
{id:"pieropistas",n:"Piero Pistas",r:'com',p:"Perú",img:""},
{id:"xplain",n:"Xplain",r:'rar',p:"Perú",img:""},
{id:"letras",n:"Letras",r:'com',p:"Perú",img:""},
{id:"sumeria",n:"Sumeria",r:'com',p:"Perú",img:""},
{id:"almendrades",n:"Almendrades",r:'epi',p:"Perú",img:""},
{id:"problemas",n:"Problemas",r:'rar',p:"Perú",img:""},
{id:"necia",n:"Necia",r:'rar',p:"Perú",img:""},
{id:"papicha",n:"Papicha",r:'com',p:"Perú",img:""},
{id:"clyphonebeat",n:"Clyphone Beat",r:'com',p:"Venezuela",img:""},
{id:"katacrist",n:"Katacrist",r:'com',p:"Perú",img:""},
{id:"blaxo",n:"Blaxo",r:'com',p:"Perú",img:""},
{id:"fox",n:"Fox",r:'com',p:"Perú",img:""},
{id:"jcsnake",n:"JC Snake",r:'com',p:"Perú",img:""},
{id:"lokillo",n:"Lokillo",r:'leg',p:"Colombia",img:""},
{id:"airon",n:"Airon",r:'rar',p:"Colombia",img:""},
{id:"letras_venezuela",n:"Letra",r:'epi',p:"Venezuela",img:""},
{id:"rbn",n:"RBN",r:'com',p:"Colombia",img:""},
{id:"carpediem",n:"Carpediem",r:'epi',p:"Colombia",img:""},
{id:"elevn",n:"Elevn",r:'rar',p:"Colombia",img:""},
{id:"bigkilla",n:"Big Killa",r:'rar',p:"Colombia",img:""},
{id:"nko",n:"Ñko",r:'com',p:"Colombia",img:""},
{id:"gaviria",n:"Gaviria",r:'rar',p:"Venezuela",img:""},
{id:"coloso",n:"Coloso",r:'com',p:"Colombia",img:""},
{id:"puppy",n:"Puppy",r:'rar',p:"Colombia",img:""},
{id:"kenzingle",n:"Ken Zingle",r:'com',p:"Venezuela",img:""},
{id:"fatn",n:"Fat N",r:'epi',p:"Colombia",img:""},
{id:"pandora",n:"Pandora",r:'rar',p:"Colombia",img:""},
{id:"lilwhite",n:"Lil White",r:'com',p:"Colombia",img:""},
{id:"visionario",n:"Visionario",r:'epi',p:"Colombia",img:""},
{id:"urko",n:"Urko",r:'rar',p:"Colombia",img:""},
{id:"dima",n:"Dima",r:'com',p:"Colombia",img:""},
{id:"reverse",n:"Reverse",r:'rar',p:"Cuba",img:""},
{id:"exodolirical",n:"Éxodo Lirical",r:'epi',p:"Rep. Dominicana",img:""},
{id:"aldahir",n:"Aldahir",r:'rar',p:"Panamá",img:""},
{id:"snk",n:"SNK",r:'rar',p:"Costa Rica",img:""},
{id:"switch",n:"Switch",r:'com',p:"Ecuador",img:""},
{id:"ritmodelia",n:"Ritmodelia",r:'rar',p:"Guatemala",img:""},
{id:"zaki",n:"Zaki",r:'com',p:"El Salvador",img:""},
{id:"yartzi",n:"Yartzi",r:'rar',p:"Puerto Rico",img:""},
{id:"g5",n:"G5",r:'rar',p:"Argentina",img:""},
{id:"ghetto",n:"Ghetto",r:'epi',p:"Guatemala",img:""},
{id:"eros",n:"Eros",r:'com',p:"Costa Rica",img:""},
{id:"hadrian",n:"Hadrian",r:'his',p:"México",img:""},
{id:"jaloner",n:"Jaloner",r:'his',p:"España",img:""},
{id:"segrelles",n:"Segrelles",r:'com',p:"España",img:""},
{id:"nqp",n:"NQP",r:'com',p:"España",img:""},
{id:"mikeshinobi",n:"Mike Shinobi",r:'com',p:"España",img:""},
{id:"nocre",n:"Nocre",r:'com',p:"España",img:""},
{id:"ander2k",n:"Ander 2K",r:'com',p:"España",img:""}
];
/* Fuera de los 7 países principales, todo va a «Internacional» */
const ALB_MAINP=['España','Argentina','Chile','México','Perú','Colombia','Venezuela'];ALB.forEach(c=>{c.p0=c.p;if(!ALB_MAINP.includes(c.p))c.p='Internacional'});
const ALB_OLD={"cl20_acertijo": "acertijo", "cl19_acertijo": "acertijo", "mx19_aczino": "aczino", "es18_arkano": "arkano", "es17_arkano": "arkano", "mx20_bone": "bone", "es20_blon": "blon", "es19_blon": "blon", "es18_blon": "blon", "es17_blon": "blon", "es20_bnet": "bnet", "es19_bnet": "bnet", "es19_bta": "bta", "es18_bta": "bta", "es17_bta": "bta", "ar20_cacha": "cacha", "ar19_cacha": "cacha", "ar18_cacha": "cacha", "pe20_choque": "choque", "es19_chuty": "chuty", "es18_chuty": "chuty", "es17_chuty": "chuty", "ar18_dani": "dani", "cl19_drose": "drose", "ar20_dtoke": "dtoke", "ar19_dtoke": "dtoke", "ar18_dtoke": "dtoke", "cl20_elmenor": "elmenor", "cl19_elmenor": "elmenor", "es20_errece": "errece", "es19_errece": "errece", "es18_errece": "errece", "es17_errece": "errece", "cl20_esezeta": "esezeta", "es19_force": "force", "es18_force": "force", "mx20_garza": "garza", "es20_gazir": "gazir", "es18_hander": "hander", "es17_hander": "hander", "es17_invert": "invert", "mx19_jack": "jackadrenalina", "pe20_jaze": "jaze", "cl20_jokker": "jokker", "mx20_jonybeltran": "jonybeltran", "mx19_jony": "jonybeltran", "cl20_joqqer": "joqqer", "pe20_jota": "jota", "cl19_kaiser": "kaiser", "es20_khan": "khan", "ar20_klan": "klan", "ar19_klan": "klan", "ar18_klan": "klan", "pe20_litzen": "litzen", "mx20_loboestepario": "loboestepario", "mx19_lobo": "loboestepario", "mx19_mcklopedia": "mcklopedia", "ar20_mecha": "mecha", "ar20_mks": "mks", "ar19_mks": "mks", "ar18_mks": "mks", "es20_mnak": "mnak", "es20_mrego": "mrego", "es19_mrego": "mrego", "es17_mrego": "mrego", "ar20_nacho": "nacho", "ar19_nacho": "nacho", "pe20_nekroos": "nekroos", "cl20_nitro": "nitro", "cl19_nitro": "nitro", "ar20_papo": "papo", "ar19_papo": "papo", "ar18_papo": "papo", "cl20_pepegrillo": "pepegrillo", "cl19_pepegrillo": "pepegrillo", "mx20_potencia": "potencia", "mx19_potencia": "potencia", "pe20_ramset": "ramset", "mx20_rapder": "rapder", "mx19_rapder": "rapder", "mx20_rc": "rc", "mx19_rc": "rc", "ar19_replik": "replik", "ar18_replik": "replik", "cl20_ricto": "ricto", "cl19_ricto": "ricto", "pe20_skill": "skill", "mx20_skiper": "skiper", "es19_skone": "skone", "es18_skone": "skone", "es17_skone": "skone", "pe20_stick": "stick", "cl19_stigma": "stigma", "pe20_strike": "strike", "ar20_stuart": "stuart", "ar19_stuart": "stuart", "ar18_stuart": "stuart", "ar20_sub": "sub", "ar19_sub": "sub", "es20_sweetpain": "sweetpain", "cl20_teorema": "teorema", "cl19_teorema": "teorema", "es20_tirpa": "tirpa", "cl20_tomcrowley": "tomcrowley", "cl19_tomcrowley": "tomcrowley", "ar19_trueno": "trueno", "ar18_trueno": "trueno", "es19_walls": "walls", "es18_walls": "walls", "ar20_wolf": "wolf", "ar18_wos": "wos", "mx20_yoiker": "yoiker", "mx19_yoiker": "yoiker", "es20_zasko": "zasko", "es19_zasko": "zasko", "es18_zasko": "zasko", "es17_zasko": "zasko", "mx20_zticma": "zticma", "mx19_zticma": "zticma"};
/* las cartas se ordenan por nombre (los números primero), no por id */
const albByName=(a,b)=>a.n.localeCompare(b.n,'es',{numeric:true});
ALB.sort(albByName);
const ALBP=ALB.filter(c=>!c.x);
const ALB_RAR={com:['Común','#9aa4b2'],rar:['Raro','#3b82f6'],esp:['Especial','#14b8a6'],epi:['Épico','#a855f7'],leg:['Legendario','#f5b301'],his:['Histórico','#cdbd86']};
let ALB_P=100,ALB_P10=800;const ALB_P0=100,ALB_P10_0=800;const albCost=n=>n===10?ALB_P10:ALB_P*n;
/* Precio de venta de repetidas: siempre proporcional al precio del sobre (ALB_P). Con el sobre a 100: 25 · 50 · 125 · 250 · 500 */
const ALB_RAT={com:.25,rar:.5,esp:.8,epi:1.25,leg:2.5,his:5};const ALB_SELL={},ALB_SELL0={};
Object.keys(ALB_RAT).forEach(k=>{Object.defineProperty(ALB_SELL,k,{enumerable:true,get:()=>Math.max(1,Math.round(ALB_P*ALB_RAT[k]))});Object.defineProperty(ALB_SELL0,k,{enumerable:true,get:()=>Math.max(1,Math.round(ALB_P0*ALB_RAT[k]))})});
const ALB_ST={com:1,rar:2,esp:3,epi:4,leg:5,his:5};
const ALB_PAIS={'Internacional':['🌎','#475569','#1e293b'],'España':['🇪🇸','#c60b1e','#7a0610'],'Argentina':['🇦🇷','#3b9ddb','#1a5a8a'],'Chile':['🇨🇱','#d52b1e','#0039a6'],'Perú':['🇵🇪','#d91023','#7a0812'],'México':['🇲🇽','#0a8f4b','#b8101f'],'Colombia':['🇨🇴','#f2c200','#1d3f8c'],'Venezuela':['🇻🇪','#f2c200','#c8102e'],'Costa Rica':['🇨🇷','#1d3f8c','#c8102e'],'Guatemala':['🇬🇹','#4997d0','#1b5a86'],'Cuba':['🇨🇺','#1d3f8c','#c8102e'],'Rep. Dominicana':['🇩🇴','#1d3f8c','#c8102e'],'Panamá':['🇵🇦','#c8102e','#1d3f8c'],'Ecuador':['🇪🇨','#f2c200','#1d3f8c'],'El Salvador':['🇸🇻','#1d3f8c','#0b2a6b'],'Puerto Rico':['🇵🇷','#c8102e','#1d3f8c'],'Bolivia':['🇧🇴','#d52b1e','#007934'],'Uruguay':['🇺🇾','#4aa3df','#1b5a86'],'Paraguay':['🇵🇾','#d52b1e','#0038a8'],'Honduras':['🇭🇳','#0073cf','#0b3d7a'],'Nicaragua':['🇳🇮','#0067c6','#0b3d7a'],'Guinea Ecuatorial':['🇬🇶','#3e9a00','#e32118']};
/* Banderas planas (img/flags) en vez del emoji. */
const ALB_FLG={'España':'es','Argentina':'ar','Chile':'cl','Perú':'pe','México':'mx','Colombia':'co','Venezuela':'ve','Costa Rica':'cr','Guatemala':'gt','Cuba':'cu','Rep. Dominicana':'do','Panamá':'pa','Ecuador':'ec','El Salvador':'sv','Puerto Rico':'pr','Bolivia':'bo','Uruguay':'uy','Paraguay':'py','Honduras':'hn','Nicaragua':'ni','Guinea Ecuatorial':'gq','Internacional':'int'};
const albFlag=(p,cls)=>ALB_FLG[p]?`<img class="${cls||'flg'}" src="img/flags/${ALB_FLG[p]}.svg?v=${APP_VERSION}" alt="" loading="lazy" draggable="false">`:`<span class="${cls||'flg'}">🏳️</span>`;
const albPs=c=>ALB_PAIS[c.p]||['🏳️','#64748b','#334155'];
const albOwn=()=>{const a=shopS().alb;if(!a||typeof a!=='object')return {};const r={};Object.keys(a).forEach(k=>{const id=ALB.some(c=>c.id===k)?k:ALB_OLD[k.replace('es17_walls','es17_bta')];if(id)r[id]=(r[id]||0)+a[k]});return r};
function albFix(){const s=shopS();if(!S.me||S.albFixed||!s.alb)return;if(Object.keys(s.alb).every(k=>ALB.some(c=>c.id===k)))return;S.albFixed=true;setTimeout(()=>{shopSave({...shopS(),alb:albOwn()},'No se pudo actualizar tu álbum.')},300)}
const albFms=c=>c.p;
function albPhoto(c){const pos=c.pos;if(Array.isArray(pos)&&pos.length===3){const src=c.img||'img/cartas/'+c.id+'.jpg?v='+APP_VERSION;return `<div class="alk-ph pos"><img class="alk-im" src="${esc(src)}" alt="" draggable="false" style="object-position:${pos[0]}% ${pos[1]}%;transform-origin:${pos[0]}% ${pos[1]}%;transform:scale(${pos[2]})" onerror="this.remove()"><i class="alk-foil"></i><i class="alk-holo"></i><i class="alk-shine"></i></div>`}
 return `<div class="alk-ph${c.img?'':' noimg'}" ${c.img?`style="background-image:url(${c.img})"`:''}>${c.img?'':`<span class="alk-ini">${esc(c.n.slice(0,2))}</span><img class="alk-pic" src="img/cartas/${c.id}.jpg?v=${APP_VERSION}" alt="" loading="lazy" onerror="this.remove()">`}<i class="alk-foil"></i><i class="alk-holo"></i><i class="alk-shine"></i></div>`}
function albCard(c,n,o){o=o||{};const [fl,a,b]=albPs(c);
 if(o.locked)return `<div class="alk lock" style="--c1:${a};--c2:${b}"><div class="alk-in"><div class="alk-ph"><span class="alk-q">?</span></div>${albFlag(c.p0||c.p,'alk-fl')}<div class="alk-bar"><b class="alk-nmb">???</b></div></div></div>`;
 const [rn,rc]=ALB_RAR[c.r],st=ALB_ST[c.r],stars='★'.repeat(st)+'<u>'+'★'.repeat(5-st)+'</u>';
 return `<div class="alk k-${c.r}${o.big?' big':''}" style="--c1:${a};--c2:${b};--rc:${rc}"><div class="alk-in">${albPhoto(c)}${albFlag(c.p0||c.p,'alk-fl')}<span class="alk-rr">${rn}</span>${n>1?`<b class="alk-x">x${n}</b>`:''}<div class="alk-bar"><b class="alk-nmb">${esc(c.n)}</b><span class="alk-st">${stars}</span></div></div></div>`}
async function albSell(id,fromRev){if(!S.me||S.albBusy)return;const c=ALB.find(x=>x.id===id),s=shopS(),al={...albOwn()};if(!c||(al[id]||0)<2)return;const k=al[id]-1,pr=penAmt(ALB_SELL[c.r])*k;
 if(!confirm('¿Vender '+(k===1?'1 copia repetida':'las '+k+' copias repetidas')+' de '+c.n+' ('+albFms(c)+') por '+pr+' monedas? Te quedas con 1.'))return;
 al[id]=1;S.albBusy=true;const bal=coinBal();
 const ok=await shopSave({...s,alb:al,bonus:Math.max(0,+(s.bonus)||0)+pr},'No se pudo vender la carta.');S.albBusy=false;
 if(ok){try{coinCount(bal,coinBal())}catch(e){}try{SFX.coin()}catch(e){}if(fromRev){const o=document.getElementById('alov');if(o)o.remove()}}}
function albReps(){const own=albOwn();let k=0,pr=0;ALB.forEach(c=>{const x=(own[c.id]||0)-1;if(x>0){k+=x;pr+=penAmt(ALB_SELL[c.r])*x}});return {k,pr}}
async function albSellAll(){if(!S.me||S.albBusy)return;const {k,pr}=albReps();if(!k)return;
 if(!confirm('¿Vender TODAS tus repetidas ('+k+(k===1?' carta':' cartas')+') por '+pr+' monedas? Te quedas con 1 de cada una.'))return;
 const s=shopS(),al={...albOwn()};ALB.forEach(c=>{if((al[c.id]||0)>1)al[c.id]=1});S.albBusy=true;const bal=coinBal();
 const ok=await shopSave({...s,alb:al,bonus:Math.max(0,+(s.bonus)||0)+pr},'No se pudieron vender las cartas.');S.albBusy=false;
 if(ok){try{coinCount(bal,coinBal())}catch(e){}try{SFX.coin()}catch(e){}}}
function albSellBar(){const {k,pr}=albReps();return k?`<button class="alsell" style="width:100%;margin:0 0 10px;padding:13px;font-size:14px" onclick="albSellAll()">Vender todas las repetidas (${k}) · <i class="coin"></i>${pr}</button>`:''}
async function albBuy(){if(!S.me||S.albBusy)return;const bal=coinBal();if(bal<ALB_P){try{achFail('Te faltan '+(ALB_P-bal)+' monedas.')}catch(e){}return}
 const s=shopS(),al={...albOwn()},c=albPick(al),had=al[c.id]||0;al[c.id]=had+1;S.albBusy=true;
 const ok=await shopSave({...s,alb:al,spent:(s.spent||0)+ALB_P},'No se pudo abrir el sobre.');S.albBusy=false;if(ok){coinCount(bal,coinBal());albReveal(c,had+1)}}
function albReveal(c,n){const rich=!(window.VCFG&&window.VCFG.noAnim),old=document.getElementById('alov');if(old)old.remove();const el=document.createElement('div');el.id='alov';el.className='alov '+(rich?'rich':'simple')+' t-'+c.r;
 const k=c.r==='his'?40:c.r==='leg'?30:c.r==='epi'?22:c.r==='esp'?18:14,bal=coinBal();
 el.onclick=e=>{if(e.target===el)el.remove()};setTimeout(()=>el.classList.add('ready'),2900);el.innerHTML=`<button class="alxc" onclick="document.getElementById('alov').remove()" aria-label="Cerrar">✕</button><div class="alst">${rich?`<div class="alpk"><span>?</span></div><div class="alfl"></div><div class="alburst">${Array.from({length:k},(_,i)=>{const a=i/k*Math.PI*2,r=110+(i%4)*40;return `<i style="--x:${Math.round(Math.cos(a)*r)}px;--y:${Math.round(Math.sin(a)*r)}px;animation-delay:${1.25+(i%5)*.03}s"></i>`}).join('')}</div>${c.r==='leg'||c.r==='epi'?'<div class="alray"></div>':''}`:''}<div class="alrev">${albCard(c,n,{big:1})}<div class="altag">${n>1?'Repetida · ya tienes '+n:'¡Nueva en tu álbum!'}</div>${n>1?`<button class="btn s alsv" onclick="albSell('${c.id}',1)">Vender ${n>2?'repetidas ('+(n-1)+')':'repetida'} · <i class="coin"></i>${penAmt(ALB_SELL[c.r])*(n-1)}</button>`:''}</div><div class="alact"><button class="btn" onclick="document.getElementById('alov').remove()">Aceptar</button><button class="btn s" ${bal>=ALB_P?'':'disabled'} onclick="document.getElementById('alov').remove();albBuy()">Abrir otro · <i class="coin"></i>${ALB_P}</button></div></div>`;
 document.body.appendChild(el);try{SFX.notif()}catch(e){}if(rich&&(c.r==='his'||c.r==='leg'||c.r==='epi'))setTimeout(()=>{try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}},1300)}
function albTile(){const bal=coinBal(),ok=bal>=ALB_P,ok10=bal>=ALB_P10;return `<div class="alt"><div class="alth"><div class="altp"><i></i><i></i><span>?</span></div><div class="alti"><b>Sobre de freestylers</b><div class="mu">1 carta al azar · en el pack de 10, una épica o mejor garantizada.</div></div></div><div class="albb"><button class="shbuy alby${ok?'':' no'}" ${ok?'onclick="albBuy()"':'disabled'}>${ok?`Abrir 1 · <i class="coin"></i>${ALB_P}`:`Te faltan ${ALB_P-bal}`}</button><button class="shbuy alby${ok10?'':' no'}" ${ok10?'onclick="albBuyN(10)"':'disabled'}>${ok10?`Abrir 10 · <i class="coin"></i>${ALB_P10}`:`10 sobres · ${ALB_P10}`}</button></div></div>`}
function albRoll(n,al){const got=[];
 for(let k=0;k<n;k++){const c=albPick(al),had=al[c.id]||0;al[c.id]=had+1;got.push({c,nw:had===0})}
 if(n>=10&&!got.some(g=>ALB_ST[g.c.r]>=4)){/* garantizada al menos 1 épica o mejor por cada 10 sobres */
  const k=Math.floor(Math.random()*got.length),o=got[k];al[o.c.id]--;
  const pool=ALBP.filter(c=>ALB_ST[c.r]>=4),w=pool.map(c=>c.r==='his'?.5:c.r==='leg'?1:2),t=w.reduce((a,b)=>a+b,0);let r=Math.random()*t,c=pool[0];for(let i=0;i<pool.length;i++){if((r-=w[i])<0){c=pool[i];break}}
  const had=al[c.id]||0;al[c.id]=had+1;got[k]={c,nw:had===0}
  /* si la carta quitada no estaba antes, recalcular 'nueva' del resto no hace falta: solo se quitó una copia de este mismo sobre */
  ;got.forEach((g,i)=>{if(i!==k&&g.c.id===o.c.id&&(al[o.c.id]||0)===1)g.nw=true})}
 return got}
async function albBuyN(n){if(!S.me||S.albBusy)return;const cost=albCost(n),bal=coinBal();if(bal<cost){try{achFail('Te faltan '+(cost-bal)+' monedas.')}catch(e){}return}
 const s=shopS(),al={...albOwn()},got=albRoll(n,al);
 S.albBusy=true;const ok=await shopSave({...s,alb:al,spent:(s.spent||0)+cost},'No se pudo abrir los sobres.');S.albBusy=false;
 if(ok){try{coinCount(bal,coinBal())}catch(e){}albReveal10(got,al)}}
function albReveal10(got,al,lab){lab=lab||['Sobre','sobres'];const old=document.getElementById('alov');if(old)old.remove();const o10=document.getElementById('al10');if(o10)o10.remove();
 const ord={com:0,rar:1,esp:2,epi:3,leg:4,his:5},list=got.map((g,i)=>({...g,i})).sort((a,b)=>ord[a.c.r]-ord[b.c.r]||a.i-b.i);
 S._r10={got,al,list,i:0,lab};const el=document.createElement('div');el.id='al10s';el.className='r10';document.body.appendChild(el);albStep()}
function albStep(){const R10=S._r10,el=document.getElementById('al10s');if(!R10||!el)return;
 if(R10.i>=R10.list.length){el.remove();S._r10=null;return albSum10(R10.got,R10.al,R10.lab)}
 const g=R10.list[R10.i],c=g.c,rc=ALB_RAR[c.r][1],hi=ALB_ST[c.r]>=4,left=R10.list.length-R10.i-1;
 el.className='r10 t-'+c.r;el.style.setProperty('--rc',rc);
 el.innerHTML=`<div class="r10h"><b>${(R10.lab||['Sobre'])[0]} ${R10.i+1} de ${R10.list.length}</b><button class="r10sk" onclick="event.stopPropagation();albSkip()">Saltar ›</button></div><div class="r10st" onclick="albNext()"><div class="r10pile">${left>1?'<i></i>':''}${left>0?'<i></i>':''}</div><div class="r10c${hi?' hi':''}">${albCard(c,R10.al[c.id],{big:1})}</div><div class="altag r10t${g.nw?' nw':''}">${g.nw?'¡Nueva en tu álbum!':'Repetida · ya tienes '+R10.al[c.id]}</div>${hi?'<div class="r10fx"></div>':''}</div><div class="r10f">Toca para ${left?'abrir el siguiente':'ver el resumen'}</div>`;
 try{if(hi){SFX.notif();navigator.vibrate&&navigator.vibrate([50,30,90])}else SFX.tick&&SFX.tick()}catch(e){}}
function albNext(){if(!S._r10)return;S._r10.i++;albStep()}
function albSkip(){if(!S._r10)return;S._r10.i=S._r10.list.length;albStep()}
function albSum10(got,al,lab){lab=lab||['Sobre','sobres'];const old=document.getElementById('alov');if(old)old.remove();const o10=document.getElementById('al10');if(o10)o10.remove();
 const ord={his:0,leg:1,epi:2,esp:3,rar:4,com:5},list=got.map((g,i)=>({...g,i})).sort((a,b)=>ord[a.c.r]-ord[b.c.r]||a.i-b.i),nw=got.filter(g=>g.nw).length,bal=coinBal(),best=list[0].c.r;
 const el=document.createElement('div');el.id='al10';el.className='al10';el.onclick=e=>{if(e.target===el)el.remove()};
 el.innerHTML=`<div class="al10in"><div class="al10h"><b>${got.length>1?'Abriste '+got.length+' '+lab[1]:'Tu sobre'}</b><span>${nw} nueva${nw===1?'':'s'} · ${got.length-nw} repetida${got.length-nw===1?'':'s'}</span></div><div class="al10g">${list.map(g=>`<div class="al10c">${albCard(g.c,al[g.c.id])}<div class="altag al10t${g.nw?' nw':''}">${g.nw?'¡Nueva!':'Repetida'}</div></div>`).join('')}</div><div class="alact" style="opacity:1;position:sticky;bottom:0"><button class="btn" onclick="document.getElementById('al10').remove()">Aceptar</button><button class="btn s" ${bal>=ALB_P*10?'':'disabled'} onclick="document.getElementById('al10').remove();albBuyN(10)">Abrir 10 más · <i class="coin"></i>${ALB_P*10}</button></div></div>`;
 document.body.appendChild(el);try{SFX.notif()}catch(e){}if(best==='his'||best==='leg'||best==='epi')setTimeout(()=>{try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}},200)}
function albGrid(){const own=albOwn(),f=S.alF||'all',q=(S.alQ||'').trim().toLowerCase();
 const l=ALB.filter(c=>(f==='all'||c.p===f)).filter(c=>!q||(own[c.id]&&c.n.toLowerCase().includes(q))).filter(c=>!S.alR||c.r===S.alR).filter(c=>!S.alOwn||own[c.id]);
 if(S.alR)l.sort(cardSort);
 return l.length?l.map(c=>own[c.id]?`<div class="alw">${albCard(c,own[c.id])}${own[c.id]>1?`<button class="alsell" onclick="albSell('${c.id}')">Vender ${own[c.id]>2?'repetidas ('+(own[c.id]-1)+')':'repetida'} · <i class="coin"></i>${penAmt(ALB_SELL[c.r])*(own[c.id]-1)}</button>`:''}</div>`:(q?'':`<div class="alw">${albCard(c,0,{locked:1})}</div>`)).join(''):'<div class="mu" style="grid-column:1/-1">No hay cartas con ese filtro.</div>'}
const cardSort=(a,b)=>a.p.localeCompare(b.p,'es')||a.n.localeCompare(b.n,'es');
function rarH(sel,open,tog,pick){const v=ALB_RAR[sel];return `<div class="rarf"><button type="button" class="rarb" data-t="1" onclick="${tog}" style="--rc:${v?v[1]:'var(--bd)'}">${v?v[0]:'Buscar rareza'} ${open?'▴':'▾'}</button>${open?`<div class="raro">${[['',['Todas','var(--mu)']],...Object.entries(ALB_RAR)].map(([k,r])=>`<button type="button" class="${(sel||'')===k?'on':''}" data-r="${k}" onclick="${pick(k)}" style="--rc:${r[1]}">${r[0]}</button>`).join('')}</div>`:''}</div>`}
function albF(k,v){S[k]=v;R()}
function albumV(){albFix();if(!S.me)return `<div class="hero"><span class="kicker">Álbum</span><h1>Colecciona freestylers</h1><p>Crea una cuenta para abrir sobres y completar tu álbum.</p></div><div style="height:14px"></div><button class="btn" onclick="openAuth('create')">Crear cuenta</button>`;
 const own=albOwn(),fl=[...new Set(ALB.map(c=>c.p))].sort((a,b)=>ALB.filter(c=>c.p===b).length-ALB.filter(c=>c.p===a).length),f=fl.includes(S.alF)?S.alF:'all',
 inS=ALB.filter(c=>f==='all'||c.p===f),have=inS.filter(c=>own[c.id]).length,chip=(k,v,t,on)=>`<button class="${on?'on':''}" onclick="albF('${k}','${v}')">${t}</button>`;
 return `<h1 class="pg">${ALBIC(34)} Álbum</h1>${albTile()}
 <div class="alcn"><b>${have}/${inS.length}</b> cartas${f==='all'?'':' · '+esc(f)}<span class="alpb"><i style="width:${inS.length?Math.round(have*100/inS.length):0}%"></i></span></div>
 <div class="alch">${chip('alF','all','Todos los países',f==='all')}${fl.map(p=>chip('alF',p,albFlag(p)+' '+esc(p),f===p)).join('')}</div>

 ${albSellBar()}
 <input class="alq" placeholder="Buscar freestyler…" value="${esc(S.alQ||'')}" oninput="S.alQ=this.value;document.getElementById('algrid').innerHTML=albGrid()">
 ${rarH(S.alR,S.alRo,'S.alRo=!S.alRo;R()',k=>`S.alR='${k}';S.alRo=false;R()`)}
 <label class="alow"><span>Solo las que ya tengo</span><button type="button" role="switch" aria-checked="${!!S.alOwn}" class="alsw${S.alOwn?' on':''}" onclick="S.alOwn=!S.alOwn;R()"><i></i></button></label>
 <div class="algr" id="algrid">${albGrid()}</div>`}
VIEW.album=albumV;
{const st=document.createElement('style');st.textContent=`.alc{position:relative;aspect-ratio:1;border-radius:14px;overflow:hidden;background:#111;border:2px solid var(--rc,#444);border-left:9px solid var(--c1);border-right:9px solid var(--c1);box-shadow:0 0 10px -2px var(--rc,transparent)}.alc .alp{position:absolute;inset:0;background-size:cover;background-position:center}.alc.lock{border-color:#333;box-shadow:none;filter:grayscale(1) brightness(.55)}.alc.lock .alp{display:flex;align-items:center;justify-content:center;font:900 44px inherit;color:#888;background:#1a1a1a}.aln{position:absolute;left:0;right:0;bottom:0;padding:18px 8px 6px;background:linear-gradient(transparent,rgba(0,0,0,.88));color:#fff;text-align:center;display:flex;flex-direction:column;line-height:1.15}.aln b{font-size:14px}.aln span{font-size:11px;opacity:.8}.alr{position:absolute;top:5px;left:5px;font:800 9px inherit;background:var(--rc);color:#000;border-radius:6px;padding:2px 6px}.alx{position:absolute;top:5px;right:5px;font-size:11px;background:#000a;color:#fff;border-radius:6px;padding:1px 6px}.r-epi,.r-leg{animation:alglow 2.4s ease-in-out infinite}@keyframes alglow{50%{box-shadow:0 0 22px 2px var(--rc)}}.alc.big{width:min(72vw,300px)}.algr{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:12px}.alch{display:flex;gap:6px;overflow-x:auto;padding:6px 0;scrollbar-width:none}.alch button{flex:none;border:1px solid var(--bd);background:var(--bg2);color:var(--tx);border-radius:999px;padding:8px 14px;font:700 13px inherit;cursor:pointer}.alch button.on{background:var(--ac);color:#fff;border-color:var(--ac)}.rarf{margin:6px 0}
.rarb{width:100%;display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);border-left:6px solid var(--rc,var(--bd));font:700 14px inherit;cursor:pointer}
.raro{display:flex;flex-wrap:wrap;gap:6px;padding:8px 0 2px}
.raro button{border:1px solid var(--rc,var(--bd));background:var(--bg2);color:var(--tx);border-radius:999px;padding:8px 14px;font:700 13px inherit;cursor:pointer}
.raro button.on{background:var(--rc,var(--ac));color:#111;border-color:var(--rc,var(--ac))}
.alow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 0 12px;padding:10px 14px;border-radius:14px;background:var(--bg2);border:1px solid var(--bd);font:700 14px inherit;color:var(--tx)}
.alsw{position:relative;flex:none;width:48px;height:28px;border-radius:999px;border:1px solid var(--bd);background:rgba(148,163,184,.35);cursor:pointer;padding:0;transition:background .2s}
.alsw i{position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.4);transition:transform .2s}
.alsw.on{background:var(--ac)}.alsw.on i{transform:translateX(20px)}
.alq{width:100%;margin:6px 0;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit}.alcn{margin:10px 0 2px}.alt{display:flex;gap:12px;align-items:center;background:var(--cd);border:1px solid var(--bd);border-radius:16px;padding:12px;margin:10px 0}.altp{width:52px;height:64px;border-radius:10px;background:linear-gradient(145deg,#e53935,#7f1d1d);color:#fff;font:900 28px/64px inherit;text-align:center;flex:none}.alov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;overflow:hidden}.alst{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px}.alrev{display:flex;flex-direction:column;align-items:center;gap:10px}.altag{font-weight:800;color:#fff}.alact{display:flex;gap:8px;width:min(86vw,320px)}.alact .btn{margin:0;flex:1}.alov.simple .alrev{animation:alfi .45s ease both}.alov.simple .alact{animation:alfi .45s .2s both}@keyframes alfi{from{opacity:0;transform:scale(.92)}}.alov.rich .alpk{position:absolute;top:50%;left:50%;width:150px;height:190px;margin:-95px 0 0 -75px;border-radius:16px;background:linear-gradient(145deg,#e53935,#7f1d1d);color:#fff;font:900 80px/190px inherit;text-align:center;box-shadow:0 0 40px #e53935;animation:alsh 1.2s ease-in-out both,alout .2s 1.2s forwards}@keyframes alsh{0%{transform:scale(.3) rotate(0)}15%{transform:scale(1)}30%{transform:rotate(-8deg)}45%{transform:rotate(8deg)}60%{transform:rotate(-12deg) scale(1.08)}80%{transform:rotate(12deg) scale(1.14)}100%{transform:rotate(0) scale(1.2)}}@keyframes alout{to{opacity:0;transform:scale(2)}}.alfl{position:fixed;inset:0;background:#fff;opacity:0;animation:alflash .5s 1.15s ease-out}@keyframes alflash{30%{opacity:.95}100%{opacity:0}}.alburst i{position:absolute;top:50%;left:50%;width:10px;height:10px;border-radius:50%;background:var(--rcb,#fc0);opacity:0;animation:alb 1s ease-out forwards}.t-leg .alburst i{background:#f5b301}.t-epi .alburst i{background:#a855f7}.t-rar .alburst i{background:#3b82f6}.t-com .alburst i{background:#cbd5e1}@keyframes alb{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.4)}}.alray{position:absolute;top:50%;left:50%;width:560px;height:560px;margin:-280px 0 0 -280px;background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.22) 0 8deg,transparent 8deg 24deg);border-radius:50%;opacity:0;animation:alrs 8s 1.3s linear infinite,alfi .6s 1.3s forwards;-webkit-mask:radial-gradient(circle,#000 20%,transparent 70%);mask:radial-gradient(circle,#000 20%,transparent 70%)}.t-epi .alray{background:repeating-conic-gradient(rgba(168,85,247,.4) 0 8deg,transparent 8deg 24deg)}@keyframes alrs{to{transform:rotate(360deg)}}.alov.rich .alrev{position:relative;opacity:0;animation:alflip .9s 1.3s cubic-bezier(.2,1.3,.4,1) forwards}@keyframes alflip{0%{opacity:0;transform:perspective(700px) rotateY(180deg) scale(.4)}100%{opacity:1;transform:perspective(700px) rotateY(0) scale(1)}}.alov.rich .alact{opacity:0;animation:alfi .5s 2.3s forwards}`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent='.alt{display:flex;flex-direction:column;align-items:stretch;gap:12px}.alt .alth{display:flex;flex-direction:row;align-items:center;gap:12px}.alt .alti{flex:1 1 auto;min-width:0;display:block}.alt .alti b{display:block;font-size:16px;line-height:1.25;white-space:normal;word-break:normal;overflow-wrap:normal}.alt .alti .mu{margin:4px 0 0;font-size:12px;line-height:1.4;white-space:normal;word-break:normal;overflow-wrap:normal}.alt .altp{display:flex;align-items:center;justify-content:center;flex:0 0 52px;width:52px;height:64px;line-height:1;font-size:28px}.alt .alby{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin:0;flex:none;position:static}';document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`.alov.ready .alact,.alov.ready .alrev{opacity:1!important;animation:none!important;transform:none!important}.alov .alxc{position:fixed;top:max(14px,env(safe-area-inset-top));right:14px;z-index:3;width:42px;height:42px;border-radius:50%;border:0;background:#fff2;color:#fff;font:700 20px inherit;cursor:pointer}.shs{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0;padding:10px 14px 10px 8px;border-radius:20px;border:1px solid var(--bd);background:radial-gradient(120% 140% at 0% 100%,rgba(var(--acr,34,197,94),.28),transparent 60%),var(--cd);color:var(--tx);text-align:left;cursor:pointer;overflow:hidden;position:relative}.shs:active{transform:scale(.985)}.shs-svg{flex:0 0 156px;width:156px;height:auto;overflow:visible}.shs-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.shs-t b{font-size:17px;line-height:1.2}.shs-t span{font-size:12px;color:var(--mu);line-height:1.35}.shs-t em{font-style:normal;font-weight:800;color:var(--ac);margin-top:4px}.shs-aw{transform-origin:50% 0;animation:shsaw 3.2s ease-in-out infinite}@keyframes shsaw{50%{transform:skewX(-2.2deg) scaleY(1.03)}}.shs-neon{animation:shsneon 2.6s steps(1) infinite}@keyframes shsneon{0%,100%{opacity:1}46%{opacity:1}48%{opacity:.25}50%{opacity:1}52%{opacity:.35}54%{opacity:1}}.shs-bob{animation:shsbob 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes shsbob{50%{transform:translateY(-4px) rotate(3deg)}}.shs-coin{animation:shscoin 1.6s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes shscoin{0%{transform:scaleX(1)}50%{transform:scaleX(.12)}100%{transform:scaleX(1)}}.shs-tw{animation:shstw 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes shstw{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.2)}}.shs-door{animation:shsdoor 5s ease-in-out infinite;transform-box:fill-box;transform-origin:left center}@keyframes shsdoor{0%,55%,100%{transform:scaleX(1)}68%,86%{transform:scaleX(.28)}}.shs-glow{animation:shsgl 3s ease-in-out infinite}@keyframes shsgl{50%{opacity:.55}}`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`
.algr{grid-template-columns:repeat(auto-fill,minmax(138px,1fr))!important;gap:14px 12px!important}
.alw{display:flex;flex-direction:column;gap:6px;min-width:0}
.alk{--f1:#cbd5e1;--f2:#475569;position:relative;aspect-ratio:5/7;border-radius:16px;padding:5px;background:linear-gradient(150deg,var(--f1),var(--f2) 55%,var(--f1));box-shadow:0 6px 16px rgba(0,0,0,.4),0 0 0 1px rgba(255,255,255,.18) inset;isolation:isolate}
.alk.k-rar{--f1:#93c5fd;--f2:#1d4ed8;box-shadow:0 6px 18px rgba(29,78,216,.45),0 0 0 1px rgba(255,255,255,.25) inset}
.alk.k-esp{--f1:#99f6e4;--f2:#0f766e;box-shadow:0 7px 20px rgba(15,118,110,.5),0 0 0 1px rgba(255,255,255,.28) inset}
.alk.k-epi{--f1:#e9d5ff;--f2:#7e22ce;box-shadow:0 8px 22px rgba(126,34,206,.55),0 0 0 1px rgba(255,255,255,.3) inset}
.alk.k-leg{--f1:#fef08a;--f2:#b45309;box-shadow:0 8px 26px rgba(245,179,1,.6),0 0 0 1px rgba(255,255,255,.4) inset}
.alk.k-epi,.alk.k-leg{animation:alkglow 2.6s ease-in-out infinite}
@keyframes alkglow{50%{box-shadow:0 8px 30px 3px var(--rc),0 0 0 1px rgba(255,255,255,.45) inset}}
.alk-in{position:relative;height:100%;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;background:linear-gradient(170deg,var(--c1),#0b0b12 55%,var(--c2));padding:5px;gap:4px}
.alk-in:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 2px,transparent 2px 9px);pointer-events:none}
.alk-top{position:relative;display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:20px;min-width:0}
.alk-lgi{flex:0 0 auto;height:20px;width:auto;max-width:34px;object-fit:contain;background:#fff;border-radius:6px;padding:2px 3px}
.alk-rr{font:900 7px/1 inherit;letter-spacing:.07em;text-transform:uppercase;color:#0b0b12;background:linear-gradient(90deg,var(--f1),var(--rc));padding:3px 6px;border-radius:999px;box-shadow:0 1px 4px rgba(0,0,0,.4);flex:0 1 auto;min-width:0;max-width:100%;overflow:hidden;white-space:nowrap}
.alk:not(.big) .alk-lgi{height:18px;max-width:28px}.alk:not(.big) .alk-rr{letter-spacing:.03em;padding:3px 5px}.alk.k-leg:not(.big) .alk-rr{font-size:6px;letter-spacing:.015em;padding:3px 4px}
.alk-ph{position:relative;flex:1;min-height:0;border-radius:9px;background-size:cover;background-position:center 22%;box-shadow:0 0 0 2px rgba(255,255,255,.55),0 0 0 3px rgba(0,0,0,.5),inset 0 -26px 24px -10px rgba(0,0,0,.55);overflow:hidden}
.alk-foil{position:absolute;inset:0;mix-blend-mode:screen;opacity:0;pointer-events:none}
.alk.k-rar .alk-foil{opacity:.35;background:linear-gradient(115deg,transparent 35%,rgba(147,197,253,.7) 50%,transparent 65%);background-size:260% 100%;animation:alkfoil 4.5s linear infinite}
.alk.k-epi .alk-foil{opacity:.5;background:linear-gradient(115deg,transparent 30%,rgba(216,180,254,.85) 48%,rgba(244,114,182,.5) 55%,transparent 70%);background-size:260% 100%;animation:alkfoil 3.6s linear infinite}
.alk.k-leg .alk-foil{opacity:.6;background:linear-gradient(115deg,rgba(255,0,128,.25),rgba(255,220,0,.45),rgba(0,220,255,.35),rgba(160,80,255,.35),rgba(255,0,128,.25));background-size:300% 100%;animation:alkfoil 3s linear infinite}
@keyframes alkfoil{from{background-position:130% 0}to{background-position:-130% 0}}
.alk-shine{position:absolute;inset:0;pointer-events:none;background:linear-gradient(160deg,rgba(255,255,255,.28),transparent 32%)}
.alk-x{position:absolute;top:5px;right:5px;font:900 11px/1 inherit;color:#fff;background:rgba(0,0,0,.72);border:1px solid rgba(255,255,255,.5);border-radius:999px;padding:4px 7px}
.alk-nm{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;line-height:1.1;padding:2px 2px 0}
.alk-nm b{font:900 15px/1.1 inherit;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.8);letter-spacing:.02em;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.alk-nm span{font:700 10px/1.2 inherit;color:rgba(255,255,255,.72);margin-top:2px}
.alk-ft{position:relative;display:flex;align-items:center;justify-content:center;padding:3px 3px 0;border-top:1px solid rgba(255,255,255,.18)}
.alk-st{font-size:11px;letter-spacing:1px;color:#fde047;text-shadow:0 0 6px rgba(253,224,71,.6)}.alk-st u{text-decoration:none;color:rgba(255,255,255,.22);text-shadow:none}
.alk-pr{font:800 10px/1 inherit;color:#fde68a}
.alk.lock{--f1:#3a3f4b;--f2:#171a21;box-shadow:none;filter:none;opacity:.85}
.alk.lock .alk-in{background:#14161c}
.alk.lock .alk-ph{display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,#1c1f27 0 8px,#171a21 8px 16px);box-shadow:inset 0 0 0 2px #2a2e38}
.alk-q{font:900 44px/1 inherit;color:#4b5263}
.alk.lock .alk-nm b{color:#6b7385;text-shadow:none}
.alk.big{width:min(72vw,290px);padding:7px;border-radius:22px}.alk.big .alk-in{border-radius:16px;padding:8px;gap:6px}
.alk.big .alk-nm b{font-size:24px}.alk.big .alk-nm span{font-size:12px}.alk.big .alk-rr{font-size:9px;padding:4px 8px}.alk.big .alk-lgi{height:28px;max-width:46px}.alk.big .alk-st{font-size:15px}.alk.big .alk-pr{font-size:13px}.alk.big .alk-x{font-size:13px}
.alsell{border:0;cursor:pointer;border-radius:10px;padding:8px 6px;font:800 11px/1.1 inherit;color:#1b1200;background:linear-gradient(180deg,#fde047,#f59e0b);box-shadow:0 2px 0 #92400e}.alsell:active{transform:translateY(1px);box-shadow:none}
.alsv{margin:0!important}
.alcn{display:flex;align-items:center;gap:10px;margin:12px 0 4px!important}.alcn b{font-size:18px}
.alpb{flex:1;height:9px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}.alpb i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--ac),var(--ac2,var(--ac)));box-shadow:0 0 10px var(--ac)}
.alt{background:radial-gradient(120% 140% at 0% 0%,rgba(229,57,53,.3),transparent 60%),radial-gradient(100% 120% at 100% 100%,rgba(245,179,1,.18),transparent 60%),var(--cd)!important;border:1px solid rgba(250,204,21,.4)!important;border-radius:20px!important;padding:14px!important}
.alt .altp{position:relative;flex:0 0 58px!important;width:58px!important;height:78px!important;border-radius:11px!important;background:linear-gradient(150deg,#ff6b5e,#b71c1c 55%,#7f1d1d)!important;border:2px solid #fde68a;box-shadow:0 8px 20px rgba(229,57,53,.55);transform:rotate(-6deg);font-size:32px!important;color:#fff;overflow:visible}
.alt .altp i{position:absolute;inset:0;border-radius:9px;background:linear-gradient(150deg,#ff6b5e,#b71c1c);border:2px solid #fde68a;z-index:-1}.alt .altp i:nth-child(1){transform:translate(7px,-5px) rotate(8deg);opacity:.55}.alt .altp i:nth-child(2){transform:translate(14px,-9px) rotate(16deg);opacity:.3}
.alt .altp span{position:relative;text-shadow:0 2px 6px rgba(0,0,0,.5)}
.alsp{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.alsp span{display:flex;flex-direction:column;align-items:center;gap:2px;font:800 10px/1.1 inherit;border-radius:10px;padding:6px 2px;background:rgba(255,255,255,.06);border:1px solid currentColor}.alsp b{font-size:12px;color:#fde68a}
.alsp .c-com{color:#9aa4b2}.alsp .c-rar{color:#60a5fa}.alsp .c-epi{color:#c084fc}.alsp .c-leg{color:#f5b301}
.alspn{margin:-4px 0 0!important;font-size:11px!important;text-align:center}
.alov .alk.big{box-shadow:0 0 50px 6px var(--rc),0 10px 30px rgba(0,0,0,.6)}
`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`.albb{display:flex;gap:8px}.alsell .coin,.alsv .coin,.btkm .coin,.pfap .coin,.shnote .coin{width:14px;height:14px;vertical-align:-2px}.alsell .coin::after{transform:scale(.8)}.albb .shbuy{flex:1;margin:0!important;white-space:nowrap}
.al10{position:fixed;inset:0;z-index:9999;background:rgba(5,5,10,.92);overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;justify-content:center}
.al10in{width:100%;max-width:520px;padding:18px 14px 0;display:flex;flex-direction:column;gap:14px}
.al10h{display:flex;flex-direction:column;align-items:center;gap:2px}.al10h b{font-size:20px}.al10h span{font-size:13px;opacity:.75}
.al10g{display:grid;grid-template-columns:repeat(2,1fr);gap:14px 12px}
.al10c{display:flex;flex-direction:column;gap:6px;align-items:stretch}
.al10t{position:static!important;text-align:center;font:800 11px/1 inherit;padding:6px;border-radius:999px;background:rgba(255,255,255,.1);color:#cbd5e1}.al10t.nw{background:linear-gradient(90deg,#22c55e,#86efac);color:#052e16}
.al10in .alact{display:flex;gap:10px;padding:12px 0 16px;background:linear-gradient(0deg,rgba(5,5,10,.95) 60%,transparent)}.al10in .alact .btn{flex:1}
`;document.head.appendChild(st)}

{const st=document.createElement('style');st.textContent=`.alk.k-his{--f1:#e6dcb4;--f2:#5f5a48;box-shadow:0 8px 26px rgba(205,189,134,.55),0 0 0 1px rgba(255,255,255,.35) inset;animation:alkglow 2.4s ease-in-out infinite}
.alk.k-his .alk-foil{opacity:.55;background:linear-gradient(115deg,rgba(255,255,255,.05),rgba(255,236,170,.5),rgba(190,190,180,.3),rgba(255,236,170,.5),rgba(255,255,255,.05));background-size:300% 100%;animation:alkfoil 3s linear infinite}
.alsp .c-his{color:#cdbd86}.alk-rr{font-size:7px!important;font-weight:900!important;line-height:1!important}.alk.big .alk-rr{font-size:9px!important}.alk:not(.big) .alk-rr{padding:3px 5px}.alk-ini{text-transform:uppercase}.alk-pic{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 22%}.alk-ph.noimg{position:relative}.alk-fl{font-size:18px;line-height:1}.alk.big .alk-fl{font-size:28px}
.alk-ph.noimg{display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,var(--c1),var(--c2))}.alk-ini{font:900 38px/1 inherit;color:rgba(255,255,255,.85);text-shadow:0 3px 10px rgba(0,0,0,.5)}.alk.big .alk-ini{font-size:72px}`;document.head.appendChild(st)}

/* ===== Foto del MC (la misma del cromo) para el avatar al votar ===== */
const _fn=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const ALB_FOTO_AL={eroseq:'eros',jonyb:'jonybeltran',joqerr:'joqqer',misterego:'mrego',nekro:'nekroos',newera:'vijaykesh',toylokazo:'jaze',toylokazojaze:'jaze',problema:'problemas'};
let _albFotoMap=null;
function mcFoto(name){if(!_albFotoMap){_albFotoMap={};ALB.forEach(c=>{const im=c.img||'img/cartas/'+c.id+'.jpg?v='+APP_VERSION;[c.id,c.n,(typeof CR!=='undefined'&&CR.orig[c.id]||{}).n].forEach(k=>{const f=_fn(k);if(f&&!_albFotoMap[f])_albFotoMap[f]=im})})}
 const f=_fn(name);return _albFotoMap[f]||_albFotoMap[ALB_FOTO_AL[f]]||''}
function mcAv(name,cls=''){const f=mcFoto(name);return f?`<img class="av ${cls}" src="${esc(f)}" alt="${esc(name)}" loading="lazy" onerror="this.outerHTML='<span class=&quot;av ${cls}&quot;>${esc(String(name||'?')[0].toUpperCase())}</span>'">`:av(name,cls)}
