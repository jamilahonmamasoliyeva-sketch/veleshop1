const bikes = [
 {id:1,cat:"sport",price:"2 450 000",badge:"SPORT"},
 {id:2,cat:"city",price:"1 890 000",badge:"CITY"},
 {id:3,cat:"mountain",price:"3 150 000",badge:"MOUNTAIN"},
 {id:4,cat:"sport",price:"2 780 000",badge:"SPORT"},
 {id:5,cat:"city",price:"1 650 000",badge:"CITY"},
 {id:6,cat:"mountain",price:"3 420 000",badge:"MOUNTAIN"},
 {id:7,cat:"sport",price:"2 990 000",badge:"SPORT"},
 {id:8,cat:"city",price:"1 720 000",badge:"CITY"},
 {id:9,cat:"mountain",price:"3 250 000",badge:"MOUNTAIN"},
 {id:10,cat:"city",price:"1 950 000",badge:"CITY"},
 {id:11,cat:"sport",price:"2 680 000",badge:"SPORT"},
 {id:12,cat:"mountain",price:"3 590 000",badge:"MOUNTAIN"},
 {id:13,cat:"city",price:"1 840 000",badge:"CITY"},
 {id:14,cat:"mountain",price:"3 090 000",badge:"MOUNTAIN"},
 {id:15,cat:"sport",price:"2 850 000",badge:"SPORT"},
 {id:16,cat:"city",price:"1 790 000",badge:"CITY"}
];
const languages = {
 uz:{name:"O‘zbekcha",catalog:"Katalog",about:"Biz haqimizda",join:"Ro‘yxatdan o‘tish",eyebrow:"YANGI AVLOD VELOSIPEDLARI",heroTitle:"Harakatni his et.<br><em>Erkinlikni tanla.</em>",heroText:"Shaharda, tabiat qo‘ynida yoki kundalik yo‘lingizda — sizga mos velosiped shu yerda.",explore:"Katalogni ko‘rish",models:"maxsus model",languages:"til mavjud",curated:"SIZ UCHUN TANLANDI",catalogTitle:"Velosipedlar <span>kolleksiyasi</span>",catalogSub:"O‘zingizga mos uslubni toping va keyingi sarguzashtga tayyorlaning.",all:"Barchasi",city:"Shahar",mountain:"Tog‘",sport:"Sport",items:"ta model",why:"NEGA AUKSION?",aboutTitle:"Har bir yo‘l — yangi imkoniyat.",aboutText:"AUKSION — sizning keyingi sayohatingiz uchun zamonaviy velosipedlar tanlovi. Modelni tanlang, ro‘yxatdan o‘ting va biz bilan bog‘laning.",chooseBike:"Velosiped tanlash",footer:"© 2026 AUKSION. Barcha huquqlar himoyalangan.",backTop:"Yuqoriga ↑",modalKicker:"AUKSION JAMOASIGA QO‘SHILING",modalTitle:"Ro‘yxatdan o‘tish",modalIntro:"Tanlangan velosiped bo‘yicha siz bilan bog‘lanishimiz uchun ma’lumotlaringizni kiriting.",fullName:"Ism-familiya",phone:"Telefon raqam",email:"Elektron pochta",submit:"Yuborish",privacy:"Ma’lumotlaringiz faqat murojaatingizga javob berish uchun ishlatiladi.",successTitle:"So‘rovingiz qabul qilindi!",successText:"Rahmat. Tez orada siz bilan bog‘lanamiz.",close:"Yopish",buy:"Sotib olish",selected:"Tanlangan model",quick:"Batafsil",category:{city:"Shahar",mountain:"Tog‘",sport:"Sport"}},
 en:{name:"English",catalog:"Catalog",about:"About us",join:"Register",eyebrow:"NEXT-GENERATION BICYCLES",heroTitle:"Feel the motion.<br><em>Choose freedom.</em>",heroText:"For the city, the outdoors, or your everyday route — find the bike that fits you.",explore:"Explore catalog",models:"unique models",languages:"languages",curated:"CURATED FOR YOU",catalogTitle:"Bicycle <span>collection</span>",catalogSub:"Find your style and get ready for your next adventure.",all:"All",city:"City",mountain:"Mountain",sport:"Sport",items:"models",why:"WHY AUKSION?",aboutTitle:"Every road is a new opportunity.",aboutText:"AUKSION is a curated selection of modern bikes for your next ride. Choose a model, register, and get in touch.",chooseBike:"Choose a bike",footer:"© 2026 AUKSION. All rights reserved.",backTop:"Back to top ↑",modalKicker:"JOIN THE AUKSION COMMUNITY",modalTitle:"Create your account",modalIntro:"Enter your details so we can contact you about your selected bicycle.",fullName:"Full name",phone:"Phone number",email:"Email address",submit:"Submit",privacy:"Your details are used only to respond to your enquiry.",successTitle:"Your request has been received!",successText:"Thank you. We will contact you soon.",close:"Close",buy:"Buy now",selected:"Selected model",quick:"Details",category:{city:"City",mountain:"Mountain",sport:"Sport"}},
 ru:{name:"Русский",catalog:"Каталог",about:"О нас",join:"Регистрация",eyebrow:"ВЕЛОСИПЕДЫ НОВОГО ПОКОЛЕНИЯ",heroTitle:"Почувствуй движение.<br><em>Выбирай свободу.</em>",heroText:"Для города, природы и повседневных поездок — найдите свой велосипед.",explore:"Смотреть каталог",models:"уникальных моделей",languages:"языков",curated:"ПОДОБРАНО ДЛЯ ВАС",catalogTitle:"Коллекция <span>велосипедов</span>",catalogSub:"Найдите свой стиль и приготовьтесь к новым приключениям.",all:"Все",city:"Город",mountain:"Горы",sport:"Спорт",items:"моделей",why:"ПОЧЕМУ AUKSION?",aboutTitle:"Каждая дорога — новая возможность.",aboutText:"AUKSION — подборка современных велосипедов для ваших поездок. Выберите модель, зарегистрируйтесь и свяжитесь с нами.",chooseBike:"Выбрать велосипед",footer:"© 2026 AUKSION. Все права защищены.",backTop:"Наверх ↑",modalKicker:"ПРИСОЕДИНЯЙТЕСЬ К AUKSION",modalTitle:"Регистрация",modalIntro:"Оставьте данные, чтобы мы могли связаться с вами по выбранному велосипеду.",fullName:"Имя и фамилия",phone:"Номер телефона",email:"Электронная почта",submit:"Отправить",privacy:"Данные используются только для ответа на ваш запрос.",successTitle:"Заявка принята!",successText:"Спасибо. Скоро мы с вами свяжемся.",close:"Закрыть",buy:"Купить",selected:"Выбрана модель",quick:"Подробнее",category:{city:"Город",mountain:"Горы",sport:"Спорт"}},
 tr:{name:"Türkçe",catalog:"Katalog",about:"Hakkımızda",join:"Kayıt ol",eyebrow:"YENİ NESİL BİSİKLETLER",heroTitle:"Hareketi hisset.<br><em>Özgürlüğü seç.</em>",heroText:"Şehirde, doğada veya günlük yolculuğunuzda size uygun bisikleti bulun.",explore:"Kataloğu keşfet",models:"özel model",languages:"dil",curated:"SİZİN İÇİN SEÇİLDİ",catalogTitle:"Bisiklet <span>koleksiyonu</span>",catalogSub:"Tarzınızı bulun ve yeni maceranıza hazırlanın.",all:"Tümü",city:"Şehir",mountain:"Dağ",sport:"Spor",items:"model",why:"NEDEN AUKSION?",aboutTitle:"Her yol yeni bir fırsattır.",aboutText:"AUKSION, yolculuğunuz için modern bisikletlerden oluşan bir seçkidir. Modeli seçin, kaydolun ve bize ulaşın.",chooseBike:"Bisiklet seç",footer:"© 2026 AUKSION. Tüm hakları saklıdır.",backTop:"Yukarı ↑",modalKicker:"AUKSION TOPLULUĞUNA KATILIN",modalTitle:"Kayıt ol",modalIntro:"Seçtiğiniz bisiklet hakkında size ulaşabilmemiz için bilgilerinizi girin.",fullName:"Ad soyad",phone:"Telefon numarası",email:"E-posta",submit:"Gönder",privacy:"Bilgileriniz yalnızca talebinize yanıt vermek için kullanılır.",successTitle:"Talebiniz alındı!",successText:"Teşekkürler. Yakında sizinle iletişime geçeceğiz.",close:"Kapat",buy:"Satın al",selected:"Seçilen model",quick:"Detaylar",category:{city:"Şehir",mountain:"Dağ",sport:"Spor"}},
 kk:{name:"Қазақша",catalog:"Каталог",about:"Біз туралы",join:"Тіркелу",eyebrow:"ЖАҢА БУЫН ВЕЛОСИПЕДТЕРІ",heroTitle:"Қозғалысты сезін.<br><em>Еркіндікті таңда.</em>",heroText:"Қалада, табиғатта немесе күнделікті жолда — өз велосипедіңізді табыңыз.",explore:"Каталогты көру",models:"ерекше модель",languages:"тіл",curated:"СІЗ ҮШІН ТАҢДАЛДЫ",catalogTitle:"Велосипедтер <span>топтамасы</span>",catalogSub:"Өз стиліңізді тауып, жаңа сапарға дайындалыңыз.",all:"Барлығы",city:"Қала",mountain:"Тау",sport:"Спорт",items:"модель",why:"НЕГЕ AUKSION?",aboutTitle:"Әр жол — жаңа мүмкіндік.",aboutText:"AUKSION — келесі сапарыңызға арналған заманауи велосипедтер таңдауы. Модельді таңдап, тіркеліңіз.",chooseBike:"Велосипед таңдау",footer:"© 2026 AUKSION. Барлық құқықтар қорғалған.",backTop:"Жоғары ↑",modalKicker:"AUKSION ҚАУЫМДАСТЫҒЫНА ҚОСЫЛЫҢЫЗ",modalTitle:"Тіркелу",modalIntro:"Таңдалған велосипед туралы сізбен байланысу үшін деректеріңізді енгізіңіз.",fullName:"Аты-жөні",phone:"Телефон нөмірі",email:"Электрондық пошта",submit:"Жіберу",privacy:"Деректеріңіз тек сұрауыңызға жауап беру үшін қолданылады.",successTitle:"Сұрауыңыз қабылданды!",successText:"Рақмет. Жақында хабарласамыз.",close:"Жабу",buy:"Сатып алу",selected:"Таңдалған модель",quick:"Толығырақ",category:{city:"Қала",mountain:"Тау",sport:"Спорт"}}
};
const extraLanguages = [
 ["ar","العربية"],["zh","中文"],["fr","Français"],["de","Deutsch"],["es","Español"],["it","Italiano"],["pt","Português"],["ja","日本語"],["ko","한국어"],["hi","हिन्दी"],["fa","فارسی"],["az","Azərbaycanca"],["ky","Кыргызча"],["tg","Тоҷикӣ"],["uk","Українська"]
];
extraLanguages.forEach(([code,name])=>{if(!languages[code]) languages[code]={...languages.en,name};});
const select=document.getElementById("languageSelect");
Object.entries(languages).forEach(([code,dict])=>{const opt=document.createElement("option");opt.value=code;opt.textContent=dict.name;select.appendChild(opt);});
select.value="uz";
let currentFilter="all";
const grid=document.getElementById("bikeGrid");
const modal=document.getElementById("registerModal");
const form=document.getElementById("registerForm");
const success=document.getElementById("successState");
function t(key){return languages[select.value][key] ?? languages.en[key] ?? key;}
function renderCards(){
 const shown=bikes.filter(b=>currentFilter==="all"||b.cat===currentFilter);
 document.getElementById("resultCount").textContent=shown.length;
 grid.innerHTML=shown.map((b,index)=>`<article class="bike-card" style="animation-delay:${index*35}ms">
  <div class="bike-image"><img loading="lazy" src="assets/bike-${String(b.id).padStart(2,"0")}.svg" alt="AUKSION ${t("category")[b.cat]} velosipedi">
   <span class="card-number">${String(b.id).padStart(2,"0")} / 16</span>
   <div class="card-hover"><span>${t("quick")} ↗</span><button class="quick-view" data-buy="${b.id}" aria-label="${t("quick")}">↗</button></div>
  </div>
  <div class="card-bottom"><span class="card-category">${t("category")[b.cat]}</span><strong class="card-price">${b.price} <small>UZS</small></strong></div>
  <button class="buy-button" data-buy="${b.id}"><span>${t("buy")}</span><span>↗</span></button>
 </article>`).join("");
 grid.querySelectorAll("[data-buy]").forEach(btn=>btn.addEventListener("click",()=>openModal(Number(btn.dataset.buy))));
}
function applyLanguage(){
 const dict=languages[select.value];
 document.documentElement.lang=select.value;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(dict[key]!==undefined)el.innerHTML=dict[key];});
 document.querySelectorAll(".filter").forEach(btn=>btn.classList.toggle("active",btn.dataset.filter===currentFilter));
 renderCards();
}
function openModal(id=null){
 document.getElementById("selectedBike").value=id?`AUKSION #${String(id).padStart(2,"0")}`:"";
 document.getElementById("modalTitle").textContent=id?`${t("modalTitle")} · #${String(id).padStart(2,"0")}`:t("modalTitle");
 form.hidden=false;success.hidden=true;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
 setTimeout(()=>modal.querySelector("input[name=name]").focus(),150);
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.getElementById("topRegister").addEventListener("click",()=>openModal());
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("successClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))closeModal();});
form.addEventListener("submit",e=>{
 e.preventDefault();
 // Front-end demo: no data is transmitted to a server.
 form.hidden=true;success.hidden=false;
});
select.addEventListener("change",applyLanguage);
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 currentFilter=btn.dataset.filter;
 document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));
 renderCards();
}));
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".nav-links").classList.toggle("show"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav-links").classList.remove("show")));
applyLanguage();
