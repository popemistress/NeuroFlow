'use client';

import { Header } from '@/components/layout/header';
import Image from 'next/image';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

const numberCodes = [
  { number: '1', letters: 'N' },
  { number: '2', letters: 'THZ' },
  { number: '3', letters: 'B' },
  { number: '4', letters: 'WVK' },
  { number: '5', letters: 'FR' },
  { number: '6', letters: 'JPX' },
  { number: '7', letters: 'SD' },
  { number: '8', letters: 'GQL' },
  { number: '9', letters: 'C' },
  { number: '0', letters: 'M' },
];

const codeExamples = [
    { code: "35 = B FR = B fR = BR = BeeR" },
    { code: "228 = THZ-THZ-GQL = tHz thZ gqL = HaZeLnut" },
    { code: "238 = THZ-B-GQL = Thz B gqL = TaBLe" },
    { code: "612 = JPX-N-THZ = jPx N Thz = PaNTies" },
    { code: "342 - B-WVK-THZ - Bronze KiTten" },
];

const alphaCodes0to49 = {
    "0": "Tag", "10": "aNiMal", "20": "HaM", "30": "BeaM", "40": "KiMono",
    "01": "Nose", "11": "oNioN", "21": "HaNd", "31": "BaNdana", "41": "KaNgaroo",
    "02": "Hair", "12": "aNTeater", "22": "HaT", "32": "BaTh", "42": "WaTermelon",
    "03": "Bull", "13": "NiB or NiBlick", "23": "TaBlet", "33": "BaBy", "43": "ViBrator",
    "04": "Whale", "14": "aNVil", "24": "ToWel", "34": "Beak or BoWel", "44": "KiWi",
    "05": "aiRplane", "15": "NaRcissus", "25": "HaRe", "35": "BeeR", "45": "WeRewolf",
    "06": "aXe", "16": "NiPpers", "26": "TaPe", "36": "BoX", "46": "ViPer or VaPour",
    "07": "Deer", "17": "NeeDle", "27": "HeaD", "37": "BeD", "47": "VaSe",
    "08": "Lid", "18": "aNGel", "28": "HeLmet", "38": "BaG", "48": "aWL",
    "09": "Cookie", "19": "NeCktie", "29": "HaCksaw", "39": "BiCycle", "49": "WiCket or WiCk"
};

const alphaCodes50to99 = {
    "50": "MeRMaid", "60": "PuMa", "70": "DoMino", "80": "GuM", "90": "CaMera",
    "51": "FiN", "61": "JeaNs", "71": "DiNosaur", "81": "GauNtlet", "91": "CaNdle",
    "52": "FooT", "62": "PiZza", "72": "SHark", "82": "GoaT", "92": "CaTerpillar",
    "53": "RuBber-band", "63": "PoBox", "73": "SaBre-toothed tiger", "83": "GoBlet", "93": "CaB",
    "54": "RaKe", "64": "JuKebox", "74": "SaW", "84": "oLiVe", "94": "CaViar",
    "55": "eaRRing", "65": "JaR", "75": "DRagon", "85": "GiRaffe", "95": "aCoRn",
    "56": "eaRPiece", "66": "PaPaya", "76": "SPider", "86": "eLePhant", "96": "CuP",
    "57": "aiRShip", "67": "PiStol", "77": "DiSh", "87": "GoSling", "97": "CaSket",
    "58": "FiLm", "68": "PaLm-tree", "78": "DoG", "88": "GeL", "98": "CaLculator",
    "59": "RaCket", "69": "JuiCe", "79": "SauCe", "89": "LoCket", "99": "CoCoa"
};

const alphaCodes100Plus = {
    "000": "Marble MeMorial", "001": "eMblem of MaNdarin", "002": "iMage of MeaT", "003": "Maid with uMBrella", "004": "Mangy uMiaK", "005": "Mini MeRcedes", "006": "Marble MaPle", "007": "Martini (James Bond)", "008": "Muddy MaLlet", "009": "Multicolored MiCrowave",
    "010": "MaNoMeter", "011": "MaNNequin", "012": "MaNHole", "013": "oMNiBus", "014": "MoNKey", "015": "MiNeRal", "016": "MaNiPle", "017": "MaNuScript", "018": "MaNGo", "019": "MoNoCle",
    "020": "MeaTMan", "021": "aMaZoN", "022": "MaTTress", "023": "MeaTBalls", "024": "MoHaWk", "025": "MeTeoR", "026": "MeTaXa", "027": "MiTSubishi", "028": "MeaTLoaf", "029": "MaTChbox",
    "030": "Metal BaMbi", "031": "eMBaNkment", "032": "eMerald BaThrobe", "033": "eMbroidered BaoBab", "034": "Macaroni in the BoWl", "035": "aMBeR", "036": "Metal BiPlane", "037": "MoBSter", "038": "aMBuLance", "039": "eMBouChure",
    "040": "MeKoMeter", "041": "Meaty WieNer", "042": "Melted KeTtle", "043": "Metal WeB", "044": "Metal KiWi", "045": "MoWeR", "046": "MaKeuP", "047": "MoVieS", "048": "Metal KoaLa", "049": "Metal WiCket",
    "050": "MeRMaid", "051": "MaRiNe", "052": "MaRTian", "053": "MaRaBou", "054": "MaRKer", "055": "MuFFin", "056": "MaRiJuana", "057": "MaRShmallow", "058": "MaRGarine", "059": "MeRCury",
    "060": "MaXiMa", "061": "iMPiNger", "062": "MiXTure", "063": "MoPBoard", "064": "MaXWell", "065": "MiXeR", "066": "MaPPer", "067": "MoPeD", "068": "aMPuLe", "069": "aMPiCillin",
    "070": "Metal SMiths", "071": "MaDoNna", "072": "MouSeTrap", "073": "Metal DiaBlo", "074": "MaSK", "075": "MauSeR", "076": "MiSPickel", "077": "MuSSel", "078": "MeDaL", "079": "MaSCara",
    "080": "MaiLMan", "081": "MaGNet", "082": "oMeLeT", "083": "MuLBerry", "084": "MiLK", "085": "MoLaR", "086": "MaGPie", "087": "MouLD", "088": "MaGGot", "089": "MoLeCule",
    "090": "Metal CoMputer", "091": "MeCoNium", "092": "MoCHa", "093": "Metal CoBra", "094": "MaCKintosh", "095": "MaCaRoni", "096": "Metal CuPboard", "097": "MCDonalds", "098": "MuCiLage", "099": "MaCaCo",
    "100": "aNeMoMeter", "101": "aNeMoNe", "102": "aNiMaTed lion", "103": "NiMBus", "104": "aNcient MoVing truck", "105": "NuMeRal", "106": "NaMePlate", "107": "NeMeSis", "108": "eNaMeL", "109": "aNtiquarian MiCroscope",
    "110": "New oNoMasticon", "111": "aNNuNciator", "112": "NeoNaTe", "113": "New pack of aNaBolic steroids", "114": "NaNKin", "115": "NoNFat brownie", "116": "iNflatable NaPoleon", "117": "NaNDu", "118": "aNNeLid", "119": "iNflatable uNiCycle",
    "120": "oiNTMent", "121": "aNTeNna", "122": "aNTHill", "123": "NoTeBook", "124": "NeTWork cable", "125": "eNTRapment", "126": "NoTePad", "127": "aNTS", "128": "aNTLer", "129": "NuTCracker",
    "130": "NioBiuM", "131": "iNky BaNdaid", "132": "iNflatable BoaT", "133": "NuBBle", "134": "iNflatable BiKe", "135": "iNflatable BaRbell", "136": "iNflatable BoXing-glove", "137": "Inky BeaD", "138": "NoBeL medal", "139": "Inky BuCk",
    "150": "iNky aRMrest", "151": "iNFaNtry", "152": "iNflatable FiTch", "153": "iNky FaBric", "154": "NaRWhal", "155": "iNFRared mouse", "156": "iNflatable FoX", "157": "NuRSe", "158": "eNeRGizer", "159": "NaRCotic",
    "160": "uNcooked oPiuM", "161": "uNcooked PaNcake", "162": "NePTune", "163": "iNky PeBble", "164": "NaPKin", "165": "NeoPRene", "166": "NiPPle", "167": "uNcooked PaSta", "168": "NaPaLm", "169": "iNJeCtor",
    "170": "iNSoMnia pills", "171": "iNDiaN", "172": "NeST", "173": "NoSeBleed", "174": "aNSWering machine", "175": "uNDeRwear", "176": "iNky DiPloma", "177": "uNDieS", "178": "NooDLes", "179": "iNSeCt",
    "180": "eNiGMa", "181": "eNGiNe", "182": "iNGoT", "183": "eNGoBe", "184": "iNflatable eLK", "185": "eNGRaver", "186": "iNflatable LeoPard", "187": "iNky GooSe", "188": "NuGGet", "189": "iNflatable LeeCh",
    "190": "eNCaMpment", "191": "aNaCoNda", "192": "aNCHor", "193": "iNCuBator", "194": "NeCKlace", "195": "uNiCoRn", "196": "eNCiPherer", "197": "iNCiSor", "198": "NuCLear bomb", "199": "iNflatable CoCk",
    "200": "HaMMerhead", "201": "HoMiNy", "202": "ToMaTo", "203": "HuMBle-bee", "204": "HoMe-Work", "205": "TaMaRack", "206": "TaMPon", "207": "HaMSter", "208": "oaTMeaL", "209": "aToMiC pile",
    "210": "TeNeMent house", "211": "TuNNel", "212": "TeNT", "213": "HeNBane", "214": "TaNK", "215": "TiNFoil", "216": "TeNPin", "217": "HaNDgun", "218": "HaNGar", "219": "ToNiC",
    "220": "THiMble", "221": "THoNg", "222": "HoTHouse", "223": "HoTBed", "224": "Hornet HiVe", "225": "THoRn", "226": "HaTPin", "227": "THiStle-down", "228": "HaZeLnut", "229": "HaTChway",
    "230": "Tall BuM", "231": "TuBiNg", "232": "auToBaHn", "233": "HoBByhorse", "234": "Huge BoWl", "235": "TaBoR", "236": "TeaBoX", "237": "auToBuS", "238": "TaBLe", "239": "HuBCap",
    "240": "Huge KiMono", "241": "TWiNkler", "242": "HoWiTzer", "243": "ToWBar", "244": "HaWK", "245": "HoVeRcraft", "246": "TWo-Pence", "247": "TWeeD", "248": "HoVeL", "249": "Tall WiCker chair",
    "250": "HaRMonica", "251": "TouRNiquet", "252": "HeaRT", "253": "TuRBine", "254": "TuRKey", "255": "TRuFfle", "256": "HaRPoon", "257": "TRaSh", "258": "TRoLley", "259": "ToRCh",
    "260": "TaXiMeter", "261": "Tie-PiN", "262": "TeaPoT", "263": "HiPBone", "264": "ToPKnot", "265": "TaPiR", "266": "HiPPopotamus", "267": "TuXeDo", "268": "ToPGallant", "269": "ToPCoat",
    "270": "HoDoMeter", "271": "TSuNami", "272": "ToaSTer", "273": "HouSeBoat", "274": "TuSK", "275": "HaDRosaur", "276": "TaDPole", "277": "TaSSel", "278": "HeaDLight", "279": "HouSeCoat",
    "280": "HeLM", "281": "TaLoN", "282": "ToiLeT", "283": "HaLiBut", "284": "HuLK", "285": "TiGeR", "286": "TuLiP", "287": "aTLaS", "288": "TeQuiLa", "289": "HeLiCopter",
    "290": "Triple CoMet", "291": "TouCaN", "292": "Three CHampagne", "293": "Thaw iCeBerg", "294": "HuCKleberry", "295": "Three CaRds", "296": "TeaCuP", "297": "Triple CaSper", "298": "Tiny CauLdron", "299": "Huge aCCumulator",
    "300": "Big MuMmy", "301": "Bronze MaNdarin", "302": "BioMeTer", "303": "BoMB", "304": "Broken MiKe", "305": "BooMeRang", "306": "BuMPer", "307": "Bronze MaScot", "308": "Broken MeLon", "309": "Bronze MiCe",
    "310": "Burned eNeMa", "311": "BaNaNa", "312": "BouNTy", "313": "BoNBon", "314": "BuNK", "315": "BoNFire", "316": "BaNJo", "317": "BuNDle", "318": "BoeiNG", "319": "BeNCh",
    "320": "BeHeMoth", "321": "BaToN", "322": "BaTTery", "323": "Bronze ZeBra", "324": "BaZooKa", "325": "BaTFish", "326": "BooTJack", "327": "BooTS", "328": "BeeTLe", "329": "Barbed TeaCup",
    "330": "Broken BooMerang", "331": "BaBooN", "332": "BoBTail", "333": "BuBBle", "334": "BoBWhite", "335": "Bronze BeRry", "336": "Barbed BeePer", "337": "BoB-Sleigh", "338": "BiBLe", "339": "BoBCat",
    "340": "Bronze VaMpire", "341": "BooKeNd", "342": "Bronze KiTten", "343": "Barbed ViBrator", "344": "BoWKnot", "345": "BeaVeR", "346": "Bronze ViPer", "347": "BooK-Stack", "348": "BooKLet", "349": "BooKCase",
    "350": "BRooM", "351": "BRaiN", "352": "BRoTh", "353": "BaRBell", "354": "BRoW", "355": "BuFFalo", "356": "Blue RoPe", "357": "BeeFSteak", "358": "BaRGe", "359": "BRiCk",
    "360": "Bronze PiMento", "361": "Bronze JeaNs", "362": "Big PHallus", "363": "Barbed PeBble", "364": "BoXWood", "365": "BeePeR", "366": "Broken aPPle", "367": "Blue PooDle", "368": "BiPLane", "369": "BoXCar",
    "370": "BeSoM", "371": "BiSoN", "372": "BuSH", "373": "BeDBug", "374": "BaSKet", "375": "Bronze DeeR", "376": "BeDPost", "377": "BeD-Spread", "378": "BaDGer", "379": "BiSCuit",
    "380": "BLiMp", "381": "BLaNket", "382": "BeLT", "383": "BuLB", "384": "BaLK", "385": "BuLRush", "386": "BaGPipe", "387": "BouLDer", "388": "BaLL", "389": "BLaCkberry",
    "390": "Bronze CaMpanula", "391": "BaCoN", "392": "BeeCHnut", "393": "Blue CoBra", "394": "BuCKwheat", "395": "Blue CaRrot", "396": "Broken CaPsule", "397": "aBaCuS", "398": "Blue CeLery", "399": "Black CaCtus",
    "400": "Wood MiMeograph", "401": "WoMaN", "402": "VoMiT", "403": "WiMBle", "404": "Wood MaKeup", "405": "Wood eMeRald", "406": "WiMPle", "407": "Wood MauSer", "408": "Wood MaLlard", "409": "Wood MaCe",
    "410": "VeNoM", "411": "aWNiNg", "412": "VeNTilator", "413": "WiNeBerry", "414": "WiNKer", "415": "VeNeeR", "416": "Wood aNoPheles", "417": "WiNDow", "418": "ViNiGar", "419": "WiNCh",
    "420": "ViTaMins", "421": "Wood HaNgar", "422": "WHeaT", "423": "Wood TuBule", "424": "Varicolored HiWay", "425": "WaTeR", "426": "WHiPping-top", "427": "WHiSkey", "428": "WHeeL", "429": "WaTCh",
    "430": "Wood BuMper", "431": "Wood BaNana", "432": "Wood BaTh", "433": "Wood BaBoon", "434": "Wood BooK", "435": "ViBuRnum", "436": "Wood BoX", "437": "Wood BaSs", "438": "White BaLcony", "439": "oVal BuCkle",
    "440": "WaVeMeter", "441": "ViKiNg", "442": "Writer’s KiT", "443": "Varicolored KaBuki mask", "444": "Wood WaVe", "445": "ViVaRium", "446": "Wood WeaPon", "447": "Wood KiDney", "448": "WeeViL", "449": "White VoCoder",
    "450": "VeRMouth", "451": "WRaNgler", "452": "WReaTh", "453": "VeRBena", "454": "WoRKbook", "455": "WaFFle", "456": "WaRPlane", "457": "oVeRShoe", "458": "WRiGgler", "459": "WiReCutters",
    "460": "Woolen JuMpsuit", "461": "WeaPoN", "462": "WaPiTi", "463": "WaXBerry", "464": "WaXWing", "465": "WiPeR", "466": "Wood aPPle-cart", "467": "Wood JeSus", "468": "Viscous JeLly", "469": "Wood aPaChe",
    "470": "Wood SaMurai", "471": "WiSeNt", "472": "WaSHboard", "473": "WooDBlock", "474": "VoDKa", "475": "ViSoR", "476": "WaSP", "477": "VeSSel", "478": "WeDGe", "479": "WooDChip",
    "480": "Vitreous eLiMinator", "481": "VioLiN", "482": "VuLTure", "483": "oVal aLBum", "484": "VaLVe", "485": "WaLRus", "486": "Varicolored LiPs", "487": "VaLiSe", "488": "WaLLpaper", "489": "VoLCano",
    "490": "VaCuuM-bottle", "491": "ViCuNa", "492": "ViCTual", "493": "VoCaBulary", "494": "WiCKiup", "495": "VCR", "496": "White CaPybara", "497": "aVoCaDo", "498": "VoCaLizer", "499": "VaCCine",
    "500": "RaMMer", "501": "Red MaNtis", "502": "ReMoTe/aRoMaTic water", "503": "aRMBand", "504": "RaMeKin", "505": "ReaMeR", "506": "RaMP", "507": "aRMS", "508": "Rusty MaGnum", "509": "aRMChair",
    "510": "oRNaMent", "511": "FuNNel", "512": "FouNTain", "513": "RaiNBow", "514": "RiNK", "515": "FaNFare", "516": "RaiNProof hat", "517": "RaiNDrop", "518": "FaNG", "519": "RaiNCoat or FiNCh",
    "520": "RHoMbus", "521": "RHiNoceros", "522": "FeaTHer", "523": "RuTaBaga", "524": "FooTWear", "525": "RaZoR", "526": "FooTPrint", "527": "FooTStool", "528": "RooTLet", "529": "RaTCh",
    "530": "Red BeaMer", "531": "ReuBeN", "532": "RoBoT", "533": "RiBBon", "534": "ReeBoK", "535": "aiRBRush", "536": "Rusty BoXcar", "537": "Fresh BaSil (Red BaSil)", "538": "aRBaLest", "539": "RuBiC or ReBeCk",
    "540": "Red WaMpum", "541": "RaVeN", "542": "RiVeT", "543": "RoWBoat", "544": "Four WeeVils", "545": "RiVieRe", "546": "Frozen KiPper", "547": "Red KioSk", "548": "ReVoLver", "549": "Fluffy aVoCado",
    "550": "FaRM", "551": "FuRNiture", "552": "FReeZer", "553": "FiReBird", "554": "aRRoW", "555": "ReFRigerator", "556": "FiRePlace", "557": "FReSco", "558": "FRoG", "559": "FiReCracker",
    "560": "Four JuMpers", "561": "Fat JiNn", "562": "RePTile", "563": "FoXBerry", "564": "RoPeWay", "565": "RaPieR", "566": "Four aJaX containers", "567": "RiPSaw", "568": "Fat aPoLlo", "569": "eaR-PiCk",
    "570": "RoaDMap", "571": "RaiSiN", "572": "FiSH", "573": "Rusty SuBmarine", "574": "RuSK", "575": "RaDaR", "576": "RaSPberry", "577": "RaDDish", "578": "FuSiL", "579": "RaDioaCtive container",
    "580": "FLaMingo", "581": "FLouNder", "582": "FiLTer", "583": "FiLBert", "584": "FLaKes", "585": "FLouR", "586": "FLoPpy-drive", "587": "FLaShlight", "588": "RoLLer-skate", "589": "oaRLoCk",
    "590": "Fluffy CoMmode", "591": "RaCooN", "592": "RoaCH", "593": "Rusty CaBin", "594": "RoCKing-chair", "595": "ReCoRd", "596": "ReCeiPt-book", "597": "aRCaDe", "598": "FaCeGuard", "599": "Frosty CoCktail",
    "600": "PoMMel", "601": "PiMeNto", "602": "PoMaTum", "603": "JuMBle", "604": "Pink MaVerick", "605": "Petrified MiRror", "606": "PuMPkin", "607": "aPple MaShed-potato", "608": "PoMeGranate", "609": "PuMiCe",
    "610": "PaNaMa", "611": "PeNNant", "612": "PaNTies", "613": "PiNBall", "614": "PeNKnife", "615": "oPeNeR", "616": "PiNeaPple", "617": "PeNiS", "618": "PeNGuin", "619": "PeNCil",
    "620": "PiTMan", "621": "PHoeNix", "622": "PHoTo", "623": "Pink HuB", "624": "Putrid HaWser", "625": "PeTaRd", "626": "PoTPie", "627": "PHeaSant", "628": "PHiaL", "629": "PaTChcord",
    "630": "Petrified BuMblebee", "631": "Putrid BaNister", "632": "Putrid BeeT", "633": "Pellucid BoBbin", "634": "Pink BeVerage", "635": "Pink BeaRd", "636": "Petrified BoXer", "637": "Plumy BeD", "638": "Petrified BaLlerina", "639": "Pellucid BuCkram",
    "640": "PaVeMent", "641": "PaWN", "642": "Pink KiTe", "643": "JaWBone", "644": "Petrified WeaKfish", "645": "PoWeR-line", "646": "Porcelain ViXen", "647": "PoWDer-milk", "648": "JaVeLin", "649": "Putrid WiCker demijohn",
    "650": "PaRMesan", "651": "aPRoN", "652": "PoRTmanteau", "653": "PooR-Box", "654": "PeRiWig", "655": "PaRRot", "656": "PRoPeller", "657": "PuRSe", "658": "PeaRL", "659": "PaRaChute",
    "660": "aPple JaM", "661": "Petrified PaNgolin", "662": "PiPeTte", "663": "Pink PuBes", "664": "PiPKin", "665": "PaPeR", "666": "PePPer", "667": "PePSi", "668": "aPPLe", "669": "PoPCorn",
    "670": "PoDiuM", "671": "PoiSoN", "672": "PoSTer", "673": "Pink aDoBe", "674": "Porcelain SKillet", "675": "Pellucid DooR", "676": "Pink SPacecraft", "677": "PuDDing", "678": "PaDLock", "679": "Pink DiCtaphone",
    "680": "PLuM", "681": "PLiNth", "682": "PLaTypus", "683": "PeGBoard", "684": "PLoW", "685": "PLieRs", "686": "Pink LiPstick", "687": "PeGaSus", "688": "JeLLyfish", "689": "PeLiCan",
    "690": "Porcelain CoMma", "691": "PeCaN", "692": "PeaCH", "693": "Porcelain CuBe", "694": "JaCKet", "695": "JaCaRe", "696": "Pink CoaXial cable", "697": "Pink CaSh", "698": "Pink CaLendar", "699": "PeaCoCk",
    "700": "DuMMy", "701": "DiaMoNd", "702": "SeMiTrailer", "703": "DuMBbell", "704": "SaMoVar", "705": "SeaMeR", "706": "DuMP or DuMPster", "707": "DaMaSk", "708": "SMoG", "709": "SMoCk",
    "710": "DyNaMite", "711": "DiNNer", "712": "SaNTa", "713": "SuNBeam or SuNBurn", "714": "SNoW", "715": "SNuFfbox or SNaRe", "716": "SNiPer", "717": "SaNDal", "718": "SNaiL", "719": "SNiCkers",
    "720": "STeaMer", "721": "STaiN", "722": "SHiT", "723": "STuB", "724": "SHaVer", "725": "SHaRpie", "726": "STePladder", "727": "SHoeString", "728": "STiLts", "729": "SHaCkle",
    "730": "SuBMarine", "731": "Silver BeaN", "732": "SuBZero", "733": "DiBBer", "734": "SuBWay", "735": "SaBRe", "736": "Small BoX-office", "737": "Silver BaSeball", "738": "SaBLe", "739": "Silver BuCkshot",
    "740": "SWiMsuit", "741": "SKeiN", "742": "SKaTeboard", "743": "SaWBuck", "744": "SKeWer", "745": "SKiRt", "746": "SKeP", "747": "SKiS", "748": "SKuLl", "749": "Small VaCuum cleaner",
    "750": "DRuM", "751": "DRaiNpipe", "752": "SiFTer", "753": "DooRBell", "754": "SaueRKraut", "755": "SuRFboard", "756": "DRaPe", "757": "SeaFooD", "758": "DRaGonfly", "759": "SaRCophagus",
    "760": "SPuMe", "761": "SPaNner", "762": "SPHinx", "763": "SoaPBox", "764": "SPoKe", "765": "SPaRk", "766": "SaPPhire", "767": "SPaDe", "768": "SPiGot", "769": "SPeCtacles",
    "770": "SeSaMe", "771": "DiSNeyland", "772": "DiSTaff", "773": "SiDeBurns", "774": "SeeSaW", "775": "DeoDoRant", "776": "DiSPenser", "777": "SaDDle", "778": "SauSaGe", "779": "Small SCanner",
    "780": "SaLaMi", "781": "iSLaNd", "782": "DoGHouse", "783": "SaiLBoat", "784": "SaLVer", "785": "SoLaRium", "786": "DoLPhin", "787": "SaLaD", "788": "SLeiGhs", "789": "SLiCer",
    "790": "SCiMitar", "791": "DeCaNter", "792": "SCHnauzer", "793": "SCuBa", "794": "SoCK", "795": "SCoRpion", "796": "SCePter", "797": "SCiSsors", "798": "SCaLes", "799": "SoCCer-ball",
    "800": "GaMMon", "801": "Leather MaNtle", "802": "GeoMeTry", "803": "GuMBo", "804": "Golden MiKe", "805": "aQuaMaRine", "806": "Long MiXer", "807": "Gold MoDem", "808": "GiMLet", "809": "Golden MiCrometer",
    "810": "GNoMe", "811": "Gold oNioN", "812": "GNaT", "813": "GuNBoat", "814": "Golden NeWfoundland", "815": "GeNeRator", "816": "GuNPowder", "817": "GoNDola", "818": "GiNGerbread", "819": "Leather aNChor",
    "820": "oGHaM", "821": "oLd HoNey", "822": "GuTTer", "823": "Gold TaBle-spoon", "824": "GaTeWay", "825": "GuiTaR", "826": "Golden HooP", "827": "GHoSt or GaTeS", "828": "GaZeLle", "829": "Green TouChpad",
    "830": "Golden BoM", "831": "GaBioN", "832": "Green BaT", "833": "GiBBet", "834": "Golden BaKe", "835": "GooBeR", "836": "Golden oBJect", "837": "GiBuS", "838": "GoBLin", "839": "oLd BaCkgammon",
    "840": "oLd oaKuM", "841": "GoWN", "842": "Long VeHicle", "843": "Golden ViBrator", "844": "Grey KaVa", "845": "QuiVeR", "846": "Old VaPorizer", "847": "Gold WaSh-basin", "848": "GaVeL", "849": "Green WiCker bird",
    "850": "aQuaRiuM", "851": "GReNade", "852": "GRaTer", "853": "GaRBage", "854": "GRaVy", "855": "GRiFfon", "856": "GRaPe", "857": "GRaSs", "858": "GRiLl", "859": "GRoCer's bag",
    "860": "Gray PiMple", "861": "oLd PaNasonic", "862": "QuiXoTe", "863": "aLuminum XeBec", "864": "oLd JeWel", "865": "Gold aPRicot", "866": "GuPPy", "867": "Golden PaDdle", "868": "aQuaPLane", "869": "oLd eXCavator",
    "870": "Golden DiMe", "871": "GuiDoN", "872": "GuSHer", "873": "GooSeBerry", "874": "GaSKet", "875": "QuaDRate", "876": "GuiDePost", "877": "eLectric aDDing machine", "878": "GaSoLine", "879": "aQueDuCt",
    "880": "GoLeM", "881": "aQuaLuNg", "882": "eaGLeT", "883": "GLoBe", "884": "GLoVe", "885": "GoLF", "886": "eGGPlant", "887": "GaLoSh or GoLD", "888": "GiLLette or GaLLey", "889": "eGG-Cup",
    "900": "CaMoMile", "901": "CeMeNt", "902": "CeMeTery", "903": "CoMBine", "904": "Chocolate MaKi", "905": "CaMouFlage", "906": "CoMPass", "907": "Colored MauSoleum", "908": "CaMeL", "909": "CoMiCs",
    "910": "Colorful NuMdah", "911": "CaNNon", "912": "CeNTaur", "913": "CaNe-Brake", "914": "CaNVas", "915": "CaNaPe", "916": "CaNaRy", "917": "CaNDy", "918": "CoNGer", "919": "CoNCrete",
    "920": "CHaMeleon", "921": "CHaNdelier", "922": "CuTTlefish", "923": "CaTBird", "924": "CHeVron", "925": "CHaRiot", "926": "CHoPsticks", "927": "CHeSsboard", "928": "CHaLk", "929": "CHoColate",
    "930": "Chocolate BaM", "931": "CaBaNa", "932": "iCeBoaT", "933": "CoBBlestone", "934": "CoBWeb", "935": "CaBRiolet", "936": "CeBoX", "937": "CaBooSe", "938": "CaBLe", "939": "Convex BaCk",
    "940": "Chocolate WoMbat", "941": "Chocolate KeNnel", "942": "CoWHide", "943": "CoWBoy", "944": "CooKWare", "945": "CoVeR", "946": "Convex WiPer", "947": "CoWS", "948": "CoWL", "949": "CoWCatcher",
    "950": "CaRaMel", "951": "CoRoNa", "952": "CRuTch", "953": "CRaB", "954": "CRaWfish", "955": "CoFFee", "956": "CaRPet", "957": "CuRD", "958": "CuRLer", "959": "CRiCket",
    "960": "Colored JaMb", "961": "CouPoNs", "962": "CaPoTe", "963": "Colored JaBot", "964": "Colored JoKer", "965": "CaPeRs", "966": "CoPPer", "967": "CaPS", "968": "CuPoLa", "969": "CuPCake",
    "970": "CoSMonaut", "971": "CaSiNo", "972": "CuSTard", "973": "CaSaBa", "974": "CaDaVer", "975": "CeDaR", "976": "Colored SPatula", "977": "CaSSette", "978": "CaSQue", "979": "Colored SCabbard",
    "980": "CouLoMb", "981": "CoLaNder", "982": "CoLT", "983": "Colored LaBel", "984": "CLoVer", "985": "CiGaR", "986": "CaLiPer", "987": "CoLiSeum", "988": "CeLLo", "989": "CLoCk",
    "990": "CuCuMber", "991": "CoCoNut", "992": "CouCH", "993": "Colored CaBbage", "994": "CoCKade", "995": "aCCoRdion", "996": "Colored CaPacitor", "997": "CiCaDa", "998": "iCiCLe", "999": "CoCCyx",
};

const alphabetCodes = {
    "A": "Arch or Ark", "B": "Binocular", "C": "Cigarette", "D": "Diskette", "E": "Éclair", "F": "Fork", "G": "Garland", "H": "Horseshoe", "I": "Iguana",
    "J": "Joystick", "K": "Keyboard", "L": "Lemon", "M": "Mayonnaise or Moustache", "N": "Nail File or Nestling", "O": "Octopus", "P": "Pyramid",
    "Q": "eQualiser", "R": "Rice", "S": "Scooter", "T": "Tornado", "U": "Urinal", "V": "Volley-ball", "W": "Wallet", "X": "Xerox", "Y": "Yogurt", "Z": "Zombie"
};

const monthCodes = {
    "01 January": "Champagne (31 December)", "02 February": "Polar Bear (National Polar Bear Day)", "03 March": "Eggs (Easter)", "04 April": "Drop of water (thawing, spring)",
    "05 May": "Civil War Memorial (Memorial Day)", "06 June": "American Flag (Flag Day)", "07 July": "Firework (Independence Day)", "08 August": "Mustard (National Mustard Day)",
    "09 September": "Protractor (1 September, school)", "10 October": "Ice (first ice appears)", "11 November": "Snowman (first snow falls)", "12 December": "Christmas tree"
};

const weekdayCodes = {
    "MoNday": "MN MoNitor", "TueSday": "TS ToaSt", "WeDnesday": "WD WooDpile", "THursday": "TH THermos",
    "FRiday": "FR FRuit (for example: dragon fruit)", "SaTurday": "ST STarfish", "SuNday": "SN SNowmobile"
};

export default function AlphaCodePage() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Alpha Codes" />
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex justify-end print:hidden">
            <Button variant="outline" onClick={() => window.print()}>
              <Printer className="h-4 w-4 mr-2" /> Print Reference Card
            </Button>
          </div>
          <Card className="shadow-2xl">
            <CardHeader>
              <CardTitle className='font-headline'>The Alpha Code</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Each cipher from 0 to 9 has corresponding consonant letters from the English alphabet. In the “NeuroFlow” system, the following alpha code is used and you will have to learn it by heart:
              </p>
              <p className="text-sm text-muted-foreground italic">
                Note: this is NeuroFlow's own consonant-code variant, not the classic "Major System" used by competitive mnemonists — the two share the same idea (digits map to consonant sounds) but use different letter groupings.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {numberCodes.map((code) => (
                  <div key={code.number} className="flex items-center gap-2 p-2 bg-secondary/50 rounded-md">
                    <span className="font-bold text-primary text-lg">{code.number}</span>
                    <span className="text-lg">–</span>
                    <span className="font-semibold">{code.letters}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-2xl">
            <CardHeader>
              <CardTitle className='font-headline'>Examples</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {codeExamples.map((example, i) => <p key={i} className='p-2 bg-secondary/50 rounded-md font-mono text-sm'>{example.code}</p>)}
                </div>
                <p className='text-muted-foreground text-sm pt-4'>In most cases an adjective + a noun are used. In some cases, when it is hard to make a word this rule can be ignored. You are permitted to change all unknown words and make your own.</p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle className='font-headline'>Alpha Codes 0-49</CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-2">
                  {Object.entries(alphaCodes0to49).sort(([a], [b]) => parseInt(a) - parseInt(b)).map(([key, value]) => {
                    const numKey = parseInt(key);
                    const hasImage = numKey >= 0 && numKey <= 49;
                    
                    return (
                      <div key={key} className="grid grid-cols-[auto,1fr] gap-x-4 text-sm border-b pb-2">
                        <dt className="font-semibold text-primary">{key}</dt>
                        <dd className="flex flex-col gap-2">
                          <span className="text-muted-foreground">{value}</span>
                          {hasImage && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <div className="relative w-full h-24 rounded-md overflow-hidden bg-secondary/30 cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                                  <Image
                                    src={`/alpha-codes/${numKey}.png`}
                                    alt={`${key} - ${value}`}
                                    fill
                                    className="object-contain p-1"
                                  />
                                </div>
                              </DialogTrigger>
                              <DialogContent className="max-w-3xl">
                                <div className="relative w-full h-[600px]">
                                  <Image
                                    src={`/alpha-codes/${numKey}.png`}
                                    alt={`${key} - ${value}`}
                                    fill
                                    className="object-contain"
                                  />
                                </div>
                                <p className="text-center text-lg font-semibold">
                                  {key} - {value}
                                </p>
                              </DialogContent>
                            </Dialog>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle className='font-headline'>Alpha Codes 50-99</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-2">
                  {Object.entries(alphaCodes50to99).sort(([a], [b]) => parseInt(a) - parseInt(b)).map(([key, value]) => {
                    const numKey = parseInt(key);
                    const hasImage = numKey >= 50 && numKey <= 99;
                    
                    return (
                      <div key={key} className="grid grid-cols-[auto,1fr] gap-x-4 text-sm border-b pb-2">
                        <dt className="font-semibold text-primary">{key}</dt>
                        <dd className="flex flex-col gap-2">
                          <span className="text-muted-foreground">{value}</span>
                          {hasImage && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <div className="relative w-full h-24 rounded-md overflow-hidden bg-secondary/30 cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                                  <Image
                                    src={`/alpha-codes/${numKey}.png`}
                                    alt={`${key} - ${value}`}
                                    fill
                                    className="object-contain p-1"
                                  />
                                </div>
                              </DialogTrigger>
                              <DialogContent className="max-w-3xl">
                                <div className="relative w-full h-[600px]">
                                  <Image
                                    src={`/alpha-codes/${numKey}.png`}
                                    alt={`${key} - ${value}`}
                                    fill
                                    className="object-contain"
                                  />
                                </div>
                                <p className="text-center text-lg font-semibold">
                                  {key} - {value}
                                </p>
                              </DialogContent>
                            </Dialog>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-2xl">
            <CardHeader>
                <CardTitle className='font-headline'>Alpha Codes 0-999</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-2">
                    {Object.entries(alphaCodes100Plus).sort(([a], [b]) => parseInt(a) - parseInt(b)).map(([key, value]) => (
                        <div key={key} className="grid grid-cols-[auto,1fr] gap-x-4 text-sm border-b pb-2">
                            <dt className="font-semibold text-primary">{key.padStart(3, '0')}</dt>
                            <dd className="text-muted-foreground">{value}</dd>
                        </div>
                    ))}
                </div>
            </CardContent>
          </Card>

          <Card className="shadow-2xl">
            <CardHeader>
              <CardTitle className='font-headline'>Alphabet</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2">
                {Object.entries(alphabetCodes).map(([key, value]) => (
                   <div key={key} className="grid grid-cols-[auto,1fr] gap-x-4 text-sm border-b pb-2">
                     <dt className="font-semibold text-primary">{key}.</dt>
                     <dd className="text-muted-foreground">{value}</dd>
                   </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle className='font-headline'>Months</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(monthCodes).map(([key, value]) => (
                     <div key={key} className="grid grid-cols-[auto,1fr] gap-x-4 text-sm border-b pb-2">
                       <dt className="font-semibold text-primary whitespace-nowrap">{key.split(' ')[1]}</dt>
                       <dd className="text-muted-foreground">{value}</dd>
                     </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle className='font-headline'>Weekdays</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(weekdayCodes).map(([key, value]) => (
                     <div key={key} className="grid grid-cols-[auto,1fr] gap-x-4 text-sm border-b pb-2">
                       <dt className="font-semibold text-primary">{key}</dt>
                       <dd className="text-muted-foreground">{value}</dd>
                     </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}

    