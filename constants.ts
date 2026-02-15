
import { Persona, Tone } from './types';

export const PERSONAS: Persona[] = [
  {
    id: 'senior',
    name: 'Väärikas eakas',
    role: 'Pensionär Rein (72)',
    icon: 'fa-person-cane',
    defaultTone: Tone.EMPATHETIC,
    demographics: 'Vanus 65+, elab väikelinnas, väärtustab stabiilsust.',
    interests: 'Tervis, aiandus, lapselapsed, ajalugu.',
    needs: 'Selgus, usaldusväärsus, abi tehnoloogiaga, austav suhtumine.',
    communicationStyle: 'Rahulik, selge emakeel, väldib võõrsõnu ja slängi, hindab viisakusvormeleid (Teie).',
    description: 'Selge, rahulik ja lugupidav keel. Väldi keerulist slaängi, kasuta suuremat selgust selgitustes.'
  },
  {
    id: 'techie',
    name: 'Tehnikaguru',
    role: 'Arendaja Laura (26)',
    icon: 'fa-microchip',
    defaultTone: Tone.EXCITED,
    demographics: 'Vanus 20-35, kõrgharitud, elab suurlinnas.',
    interests: 'Tehisintellekt, vidinad, mängimine, innovatsioon.',
    needs: 'Kiirus, funktsionaalsus, tehnilised andmed, efektiivsus.',
    communicationStyle: 'Otsekohene, täis erialatermineid, dünaamiline, ingliskeelsete laenudega (nt "workflow", "setup").',
    description: 'Kasuta tehnilist žargooni, räägi funktsioonidest, efektiivsusest ja innovatsioonist.'
  },
  {
    id: 'professional',
    name: 'Ärijuht',
    role: 'Ettevõtja Marko (45)',
    icon: 'fa-briefcase',
    defaultTone: Tone.FORMAL,
    demographics: 'Vanus 35-55, kesk- või tippjuht.',
    interests: 'Investeeringud, majandus, võrgustumine, golf.',
    needs: 'ROI, konkreetsed faktid, aja kokkuhoid, professionaalne kasv.',
    communicationStyle: 'Lakooniline, faktipõhine, autoriteetne, viisakas aga distantsi hoidev.',
    description: 'Keskendu ROI-le, efektiivsusele ja professionaalsetele tulemustele. Otsene ja lakooniline.'
  },
  {
    id: 'genz',
    name: 'Gen Z Noored',
    role: 'Õpilane Kertu (19)',
    icon: 'fa-mobile-screen-button',
    defaultTone: Tone.INFORMAL,
    demographics: 'Vanus 14-24, sotsiaalmeedia natiiv.',
    interests: 'TikTok, meemid, jätkusuutlikkus, vaimne tervis.',
    needs: 'Meelelahutus, autentsus, kogukonnatunne, visuaalsus.',
    communicationStyle: 'Väga vaba, emotsiooniderohke, kasutab slängi ja emojid-sid, lühikesed laused.',
    description: 'Vaba keel, trendikas, lühike ja kaasahaarav. Võib sisaldada emotsioone ja kaasaegset kõnepruuki.'
  },
  {
    id: 'parent',
    name: 'Hooliv lapsevanem',
    role: 'Ema Mari (34)',
    icon: 'fa-baby-carriage',
    defaultTone: Tone.FRIENDLY,
    demographics: 'Vanus 25-45, lastega pere.',
    interests: 'Lastehoid, tervislik toit, haridus, sisustus.',
    needs: 'Turvalisus, mugavus, aja leidmine iseendale, laste heaolu.',
    communicationStyle: 'Soe, toetav, empaatiline, jagab kogemusi, väldib agressiivset müügikeelt.',
    description: 'Keskendu turvalisusele, mugavusele ja lapse heaolule. Soe ja toetav toon.'
  },
  {
    id: 'student',
    name: 'Säästlik üliõpilane',
    role: 'Tudeng Artur (21)',
    icon: 'fa-graduation-cap',
    defaultTone: Tone.INFORMAL,
    demographics: 'Vanus 19-25, piiratud eelarvega.',
    interests: 'Peod, õppimine, reisimine, sooduspakkumised.',
    needs: 'Soodne hind, praktilisus, vastupidavus, sotsiaalne staatus.',
    communicationStyle: 'Sõbralik, humoorikas, praktiline, hindab otsekohesust soodustuste kohta.',
    description: 'Keskendu väärtusele, hinnale ja praktilistele eelistele. Sõbralik ja asjalik.'
  }
];

export const SAMPLE_TEXTS = [
  { title: "Uus pood", text: "Uus pood avatakse reedel kell 10:00. Kõik on oodatud." },
  { title: "Tarkvara uuendus", text: "Meie tarkvara on nüüd 20% kiirem ja turvalisem. Laadi alla uusim versioon." },
  { title: "Arve teavitus", text: "Täname, et valisite meie teenuse. Teie arve on manuses." },
  { title: "Hommikusöök", text: "Tervislik toitumine algab hommikusöögist. Proovi meie uut kaeraputru värskete marjadega." },
  { title: "Konverents", text: "Konverents toimub Tallinna kesklinnas. Registreerumine lõppeb homme südaööl." },
  { title: "Töökuulutus", text: "Otsime oma meeskonda uusi ja säravaid talente. Kandideeri kohe ja liitu meiega!" },
  { title: "Turvalisus", text: "Värskendage oma parooli iga 3 kuu tagant, et tagada oma andmete turvalisus." },
  { title: "Soodusmüük", text: "Suvine soodusmüük kestab vaid pühapäevani. Hinnad on all kuni 50%!" },
  { title: "Progemise kursus", text: "See kursus õpetab sulle baasteadmisi programmeerimisest täiesti nullist." },
  { title: "Hotelli pakkumine", text: "Meie hotell asub ranna lähedal ja pakub rikkalikku hommikusööki igal hommikul." },
  { title: "Tervise nõuanne", text: "Ära unusta oma vitamiine võtta. Need toetavad sinu immuunsüsteemi sügisel." },
  { title: "Asukoha luba", text: "Rakendus vajab juurdepääsu sinu asukohale, et pakkuda sulle asjakohasemat teenust." },
  { title: "Uuring", text: "Kutsume teid osalema kliendirahulolu uuringus. See võtab vaid 2 minutit teie ajast." },
  { title: "Uus telefon", text: "Uus nutitelefon on varustatud tipptasemel 108MP kaameraga ja kestab kauem." },
  { title: "Säästmine", text: "Säästmine on oluline tuleviku kindlustamiseks. Alusta väikeste summade kogumist juba täna." },
  { title: "Taimne piim", text: "Hea uudis! Meie kohvikus on nüüd saadaval ka kaera-, mandli- ja sojapiim." },
  { title: "Pakiautomaat", text: "Teie pakiautomaadi kood on 123456. Paki hoiustamise aeg on 7 päeva kättesaamisest." },
  { title: "Koolitus", text: "Koolitus algab teoreetilise sissejuhatusega ja lõppeb põneva praktilise ülesandega." },
  { title: "Roheline eluviis", text: "Vali jätkusuutlik eluviis ja vähenda oma ökoloogilist jalajälge iga päev." },
  { title: "Raamatu tutvustus", text: "See raamat räägib sellest, kuidas leida kiire elutempo juures sisemine rahu." },
  { title: "Pühade teade", text: "Pühade ajal on meie kontor suletud. Hädaabi korral helistage palun numbril 112." },
  { title: "Treeningkava", text: "Uus personaalne treeningkava aitab sul saavutada soovitud vormi kiiremini ja tervislikult." },
  { title: "Päikesekaitse", text: "Kasutage rannas alati päikesekaitsekreemi, et vältida ohtlikke põletusi ja nahakahjustusi." },
  { title: "Veebi tagasiside", text: "Meie veebileht on läbinud uuenduskuuri. Anna meile teada, mida sa uuest disainist arvad!" },
  { title: "Kontserdi piletid", text: "Kaupmehe kontserdi piletid on nüüd müügil Piletilevi veebipoes ja kassades." }
];
