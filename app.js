/* Trattoria Luca Cinì · app.js */
(function(){
'use strict';
const WA='66922750638';
const M={
starters:{en:"Starters",ru:"Закуски",groups:[
{en:"Bruschette",ru:"Брускетты",items:[
["Classica","","","Fresh tomatoes and basil, extra virgin olive oil.","Свежие томаты и базилик, оливковое масло extra virgin.","290","v"],
["Mediterranea","","","Sautéed cherry tomatoes, capers, black olives and anchovies.","Обжаренные томаты черри, каперсы, чёрные оливки и анчоусы.","350","v"]]},
{en:"Insalate",ru:"Салаты",items:[
["Niçoise","Niçoise Salad","Салат нисуаз","Chef Bruna's Ligurian classic: greens, cheese, green olives, tomato, tuna, anchovies, egg, potatoes, green beans.","Ligurian-классика от шефа Бруны: зелень, сыр, оливки, томаты, тунец, анчоусы, яйцо, картофель, зелёная фасоль.","390",""],
["Caprese","","","Created on the island of Capri in the '50s. Fresh mozzarella, tomato, basil, extra virgin olive oil, oregano.","Придумана на Капри в 50-х. Свежая моцарелла, томаты, базилик, оливковое масло, орегано.","390","v"],
["Bruna","","","Chef Bruna's recipe: greens, fresh burrata, artichokes, cherry tomatoes, rocket, pesto, Parma ham.","Рецепт шефа Бруны: зелень, свежая бурата, артишоки, томаты черри, руккола, песто, пармская ветчина.","690","s"],
["Tonno","Tuna Salad","Салат с тунцом","Fresh tuna, greens, onion, cherry tomatoes, black olives.","Свежий тунец, зелень, лук, томаты черри, чёрные оливки.","590",""],
["Mista","Mix Salad","Микс-салат","Mixed greens with cherry tomatoes, cucumber and onion.","Зелёный микс с томатами черри, огурцом и луком.","190","v"]]},
{en:"Antipasti",ru:"Антипасти",items:[
["Carpaccio di Manzo","Beef Carpaccio","Карпаччо из говядины","Thin slices of premium beef, rocket and Parmigiano flakes.","Тонкие ломтики мраморной говядины, руккола и стружка пармезана.","390",""],
["Tagliere misto","Cold cuts &amp; cheeses","Ассорти сыров и мясных нарезок","Italian cold cuts and cheeses: mixed (3 of each), or 4 kinds of cold cuts, or 4 cheeses.","Итальянские сыры и мясные деликатесы: микс (по 3), или 4 вида нарезки, или 4 сыра.","590 / pp",""],
["Vitello Tonnato","Tuna Veal","Телятина под соусом из тунца","Traditional Piemonte recipe. Thin slices of veal, creamy tuna sauce and capers.","Традиционный рецепт Пьемонта. Тонкие ломтики телятины, сливочный тунцовый соус и каперсы.","590",""],
["Parmigiana di Melanzane","Eggplant Parmigiana","Пармиджана из баклажанов","From Sicily and Campania. Oven-baked eggplant, mozzarella, Parmigiano, tomato sauce.","Из Сицилии и Кампании. Запечённые баклажаны, моцарелла, пармезан, томатный соус.","490","v"],
["Minestrone di Verdure","Vegetable Minestrone","Минестроне","Fresh vegetable soup in a clear broth with a hint of pesto. A real healing potion.","Свежий овощной суп на прозрачном бульоне с ноткой песто.","390","v"],
["Impepata di Cozze","Mussels, tomato sauce","Мидии в томатном соусе","Sautéed mussels marinara style, slightly spicy, with sourdough bread.","Мидии по-маринарски, слегка острые, с хлебом на закваске.","450",""]]}]},
pasta:{en:"Pasta &amp; Risotto",ru:"Паста и ризотто",groups:[
{en:"Risotti",ru:"Ризотто",items:[
["Funghi","","","Mixed premium Italian mushrooms, parsley. Elegantly creamy. Signature dish.","Отборные итальянские грибы, петрушка. Нежное и сливочное. Фирменное блюдо.","690","vs"],
["Frutti di Mare","","","Clams, mussels, squid, shrimp and tomato sauce. Want it spicy? Just ask.","Моллюски, мидии, кальмары, креветки и томатный соус. Острее? Просто скажите.","690",""],
["Pomodoro e Burrata","","","Tomato sauce with our premium burrata on top.","Томатный соус и наша бурата сверху.","590","v"]]},
{en:"Pasta Fresca",ru:"Свежая паста",items:[
["Lasagne al forno","","","Oven-baked lasagna with pork ragù. One of our signatures.","Запечённая лазанья с ragù из свинины. Одно из наших фирменных блюд.","550","s"],
["Tagliatelle al Ragù Bolognese","","","The traditional ragù, slow cooked for at least 3 hours, with pork.","Традиционный рагу, томлёное минимум 3 часа, со свининой.","550",""],
["Tagliatelle Frutti di Mare","Seafood Tagliatelle","Тальятелле с морепродуктами","Clams, mussels, squid, shrimp and tomato sauce.","Моллюски, мидии, кальмары, креветки и томатный соус.","690",""],
["Tagliatelle ai Funghi Porcini","","","Porcini mushrooms. Elegantly creamy and full of flavor.","Белые грибы. Нежный сливочный вкус.","590","v"],
["Ravioli Ricotta e Spinaci","","","Ricotta and spinach filling, tomato sauce.","Начинка из рикотты и шпината, томатный соус.","590","v"],
["Ravioli di Manzo","Beef Ravioli, butter &amp; sage","Равиоли с говядиной, масло и шалфей","Beef-filled ravioli with butter and sage sauce.","Равиоли с говядиной в соусе из масла и шалфея.","590",""],
["Gnocchi","Cheese, tomato or ragù","Ньокки: сыр, томат или ragù","Choose cheese sauce, tomato sauce or Bolognese ragù.","На выбор: сырный соус, томатный или болоньезе.","490",""],
["Tagliolini alla Puttanesca","","","Tomato sauce with black olives, capers and a hint of melted anchovy.","Томатный соус с чёрными оливками, каперсами и нотой анчоуса.","550","v"],
["Tagliolini Speck e Gorgonzola","","","Alpine smoked ham with Italian blue cheese.","Альпийская копчёная ветчина и итальянский голубой сыр.","690",""],
["Tagliolini Gamberi e Zucchine","Shrimp &amp; Zucchini","С креветками и цукини","Tagliolini with shrimp and zucchini.","Тальолини с креветками и цукини.","690",""]]},
{en:"Pasta Secca",ru:"Сухая паста",items:[
["Spaghetti Pomodoro Fresco","","","Tomato sauce, Italian basil, extra virgin olive oil.","Томатный соус, итальянский базилик, оливковое масло.","420","v"],
["Spaghetti alle Vongole","Spaghetti with Clams","Спагетти с моллюсками","Traditional clam sauce sautéed in white wine.","Классический соус из моллюсков в белом вине.","690",""],
["Spaghetti alla Carbonara","","","Amatrice pork cheek, egg yolk, Pecorino Romano, black pepper. Nothing else.","Свиные щёчки из Аматриче, желток, пекорино романо, чёрный перец. Больше ничего.","490","s"],
["Penne all'Arrabbiata","","","Tomato, garlic, chili. Mild Italian spicy, or tell us for HOT.","Томат, чеснок, чили. Мягкая острота, или скажите, если хотите ОЧЕНЬ остро.","420","v"],
["Penne alla Puttanesca","","","Tomato, garlic, capers, black olives and melted anchovies.","Томаты, чеснок, каперсы, чёрные оливки и анчоусы.","490",""],
["Linguine al Pesto","","","Basil, pine nuts, Parmigiano, olive oil. The original Ligurian recipe.","Базилик, кедровые орехи, пармезан, оливковое масло. Оригинальный лигурийский рецепт.","450","v"]]}]},
mains:{en:"Mains",ru:"Горячее",groups:[
{en:"Secondi",ru:"Основные блюда",items:[
["Branzino alla Mediterranea","Sea Bass","Сибас по-средиземноморски","Oven-baked fillet with olives and cherry tomatoes on thin potato slices.","Запечённое филе с оливками и томатами черри на картофельной подушке.","950",""],
["Zuppa di Pesce","Fish Soup","Рыбный суп","Chef Bruna's version: clams, mussels, squid, shrimp, parsley, tomato.","Версия шефа Бруны: моллюски, мидии, кальмары, креветки, петрушка, томаты.","550",""],
["Scaloppine di Vitello","Veal Scaloppine","Телячьи скалопини","Tender veal with lemon, Marsala or white wine sauce, served with mixed salad.","Нежная телятина в соусе на выбор: лимон, марсала или белое вино, с салатом.","750",""],
["Scaloppine di Pollo ai Funghi","","","Chicken breast in mixed mushroom sauce, with oven-baked potatoes.","Куриная грудка в грибном соусе с запечённым картофелем.","550",""],
["Cotoletta alla Milanese","","","Breaded chicken breast with lemon and fries.","Куриная грудка в панировке с лимоном и картофелем фри.","550",""],
["Filetto","Beef Tenderloin","Говяжья вырезка","Australian tenderloin with green pepper or porcini sauce, with salad.","Австралийская вырезка с соусом из зелёного перца или белых грибов, с салатом.","1,100",""],
["Polpette al Sugo con Purè","Meatballs &amp; Mash","Фрикадельки с пюре","Mama-style meatballs in rich tomato sauce on mashed potatoes.","Фрикадельки «как у мамы» в насыщенном томатном соусе на картофельном пюре.","490",""]]}],
sides:{en:"Contorni · Side dishes · 150",ru:"Гарниры · 150",list:{en:["Mashed Potatoes","Sautéed Spinach","Fries","Grilled Vegetables","Sun-dried Tomatoes","Oven-baked Potatoes","Grilled Artichokes","Cerignola Olives"],ru:["Картофельное пюре","Шпинат","Картофель фри","Овощи гриль","Вяленые томаты","Запечённый картофель","Артишоки гриль","Оливки Черньола"]}}},
pizza:{en:"Pizza",ru:"Пицца",groups:[
{en:"Rossa <em>· with tomato</em>",ru:"Rossa <em>· с томатами</em>",items:[
["Margherita","","","Tomato, fior di latte mozzarella, Italian basil.","Томаты, моцарелла фиор ди латте, итальянский базилик.","420","v"],
["Diavola","","","Tomato, mozzarella, spicy salame.","Томаты, моцарелла, острая салями.","490",""],
["Vegetariana","","","Tomato, mozzarella, grilled vegetables, oregano.","Томаты, моцарелла, овощи гриль, орегано.","490","v"],
["Capricciosa","","","Tomato, mozzarella, mushrooms, cooked ham, artichokes, black olives.","Томаты, моцарелла, грибы, ветчина, артишоки, чёрные оливки.","490",""],
["Parma e Burrata","","","Tomato, mozzarella, Parma ham, burrata.","Томаты, моцарелла, пармская ветчина, бурата.","590","s"],
["Napoli","","","Tomato, mozzarella, capers, anchovies, black olives, oregano.","Томаты, моцарелла, каперсы, анчоусы, чёрные оливки, орегано.","490",""]]},
{en:"Bianca <em>· no tomato</em>",ru:"Bianca <em>· без томатов</em>",items:[
["Bianca","","","Mozzarella, stracciatella, anchovies, confit cherry tomatoes.","Моцарелла, страчателла, анчоусы, конфи из томатов черри.","590",""],
["4 Formaggi","","","Mozzarella fior di latte and a selection of cheeses.","Моцарелла и подборка сыров.","590","v"],
["Speck e Gorgonzola","","","Mozzarella, gorgonzola, smoked speck ham.","Моцарелла, горгонзола, копчёная ветчина спек.","590",""],
["Pizza SCP","","","Mozzarella, Italian sausage, onion, potatoes, oregano.","Моцарелла, итальянская колбаса, лук, картофель, орегано.","490",""]]}]},
dolci:{en:"Desserts",ru:"Десерты",groups:[
{en:"Dolci <em>· homemade</em>",ru:"Dolci <em>· домашние</em>",items:[
["Tiramisù","","","A must. Our traditional best-selling dessert.","Обязательно к заказу. Наш самый популярный десерт.","290","s"],
["Pannacotta","","","Homemade pannacotta with wild berry sauce.","Домашняя панна-котта с соусом из лесных ягод.","250",""],
["Torta di Mele","Apple Cake","Яблочный пирог","Mama-style apple cake, highly suggested.","Яблочный пирог «как у мамы». Очень рекомендуем.","290",""],
["Torta del Giorno","Cake of the day","Торт дня","See what Chef Bruna baked today: Caprese, lemon crostata, ricotta cake or Torta della Nonna.","Спросите, что испекла шеф Бруна: капрезе, лимонная кростата, ромовая баба или торта делла нонна.","290",""],
["Gelato","Homemade Italian Gelato","Домашнее джелато","Fresh flavors made daily. Ask our staff for today's selection.","Свежие вкусы каждый день. Уточните у официанта.","100",""]]}]}};
const ORDER=["starters","pasta","mains","pizza","dolci"];
const T={
en:{n_by:"by Chef Bruna",n_story:"Story",n_menu:"Menu",n_events:"Events",n_gal:"Gallery",n_visit:"Visit",reserve:"Reserve",reserve_t:"Reserve a table",see_menu:"Discover the menu",
h_pre:"Blue Tree · Phuket",h1:"Benvenuti,<br><em>real Italian</em><br>in Phuket.",h_sub:"Fresh homemade pasta, Roman-style pizza and a serious Italian wine list, cooked by Chef Bruna.",h_cl:"Pasta · Pizza · Vino",h_cr:"Open daily · 10 AM to 10 PM",
s_cap:"Fresh pasta, made daily",s_eye:"Our story",s_h:"Italian food is about <em>sharing moments.</em>",s_l:"Classic Italian cuisine, prepared the way it should be. Fresh pasta, homemade sauces and recipes shared around Italian family tables for <em>generations.</em>",
s_p1:"Our kitchen is led by Chef Bruna, whose passion for authentic cooking can be felt in every dish. Her approach is simple: quality ingredients, respect for tradition, and cooking with heart.",
s_p2:"Luca and Chef Bruna have moved to Blue Tree, opening a new chapter: a wood-fired pizza oven with Pizza Chef Alex making thin, crispy Roman-style pizzas, and a green outdoor terrace, away from the traffic, with parking always available.",
s_p3:"With over 25 years in the wine industry, Luca presents a wide selection of Italian wines from the finest regions and producers across Italy.",
f1:"Years in wine",f2:"Slow-cooked ragù",f3:"Fresh homemade pasta",
c1h:"Fresh <em>pasta</em>",c1p:"Tagliatelle, ravioli and gnocchi made by hand every day.",c2h:"Roman <em>pizza</em>",c2p:"Thin and crispy, from our new pizza oven.",c3h:"Italian <em>wines</em>",c3p:"A wide selection from the finest regions of Italy.",
m_eye:"The menu",m_h:"Classic, <em>done properly.</em>",m_p:"Fresh pasta, homemade sauces and traditional specialties. Ask us about gluten-free and nut-free options.",m_note:"All prices are in THB and include VAT · A 10% service charge will be added",v:"Veg",s:"Signature",
e_eye:"What's on",e_h:"Every week, <em>a reason to come.</em>",e_p:"Champagne on Saturdays, live jazz on Sundays and wine dinners with the producers themselves.",
e_sat:"Every Saturday · 6 – 8 PM",e1h:"The Champagne <em>Affair</em>",e1p:"Drappier Carte d'Or by the glass (390 ฿) or bottle (1,900 ฿). Second cocktail on the house, with a complimentary canapé plate.",
e_sun:"Every Sunday · 7 – 9 PM",e2h:"Live <em>Jazz</em>",e2p:"Live jazz, handcrafted cocktails and a happy hour to end your weekend on a high note.",
nov:"Nov",zoom:"View poster",pp:"person",
ev1m:"Thursday · 6:30 PM",ev1h:"Expat Night · Una Serata Italiana",ev1p:"A relaxed Italian evening at Blue Tree. Free entrance and a welcome drink.",ev1pr:"Free entrance",
ev2m:"Saturday · 7:00 PM",ev2h:"Massolino Wine Dinner",ev2p:"Six wines, six traditional Piedmont dishes with Franco Massolino, owner and winemaker. Limited seats.",
ev3m:"Wednesday · 6 – 8 PM",ev3h:"Wine & Jazz · Borgogno & Petra",ev3p:"A tasting of Borgogno and Petra wines with premium canapés, live sax and guitar.",
g_eye:"A look inside",g_h:"From the oven, <em>to the table.</em>",
r_eye:"Reservations",r_h:"Prenota",r_p:"Book on WhatsApp in seconds. Walk-ins are welcome when there is room.",r_btn:"Book on WhatsApp",r_h1:"Monday to Saturday · 10 AM to 10 PM",r_h2:"Sunday · 12 PM to 10 PM",
q_eye:"FAQ",q_h:"Questions, <em>answered.</em>",
f_big:"Benvenuti alla <em>Trattoria.</em>",f_visit:"Visit",f_maps:"Open in Maps",f_contact:"Contact",f_hours:"Hours",f_h:"Mon – Sat · 10 AM – 10 PM<br>Sunday · 12 PM – 10 PM",f_tag:"Traditional Italian restaurant & wines · Blue Tree Phuket",
mq:["Trattoria Luca Cinì","Fresh homemade pasta","Roman-style pizza","Italian wines","The Champagne Affair","Live jazz every Sunday","Wine dinners","Benvenuti"],
msg:"Hello, I would like to book a table",h_r1:"Pizza",h_r2:"Pasta",h_r3:"Amici",scroll:"Scroll",p_eye:"The house",e_upcoming:"Upcoming dates",g_hint:"Keep scrolling",r_now:"Right now",top:"Back to top ↑",st_open:"Open now · until 10 PM",st_closed:"Closed · opens ",st_10:"10 AM",st_12:"12 PM",st_tom:" tomorrow",msgFor:"Hello, I would like to book a table for ",
faq:[["Do you have parking?","Yes. Convenient parking is always available at Blue Tree, and our outdoor terrace is away from the traffic."],["Do you have gluten-free, nut-free or clean menu options?","Yes, absolutely. Please let our staff know your needs and we'll guide you to the right dishes."],["Do I need to make a reservation?","Booking is recommended, especially for events and weekend evenings. Send us a message on WhatsApp. Walk-ins are welcome when there is room."],["Do you host private events?","Yes. Message us with your group size and date and we will propose a format, from a family dinner to a wine evening."],["Is your menu seasonal?","Along with our year-round favorites, we create seasonal specials with fresh local ingredients. Ask our staff for recommendations."]]},
ru:{n_by:"от шефа Бруны",n_story:"История",n_menu:"Меню",n_events:"События",n_gal:"Галерея",n_visit:"Адрес",reserve:"Бронь",reserve_t:"Забронировать стол",see_menu:"Смотреть меню",
h_pre:"Blue Tree · Пхукет",h1:"Benvenuti,<br><em>настоящая Италия</em><br>на Пхукете.",h_sub:"Свежая домашняя паста, римская пицца и серьёзная итальянская винная карта от шефа Бруны.",h_cl:"Паста · Пицца · Вино",h_cr:"Ежедневно · с 10:00 до 22:00",
s_cap:"Свежая паста каждый день",s_eye:"Наша история",s_h:"Итальянская кухня, это <em>общие моменты.</em>",s_l:"Классическая итальянская кухня так, как и должно быть. Свежая паста, домашние соусы и рецепты, которые передавались за семейным столом <em>из поколения в поколение.</em>",
s_p1:"Кухню возглавляет шеф Бруна, чья любовь к настоящей итальянской кухне чувствуется в каждом блюде. Её подход прост: хорошие продукты, уважение к традициям и готовка от души.",
s_p2:"Лука и шеф Бруна переехали в Blue Tree и открыли новую главу: дровяная печь для пиццы, где пицца-шеф Алекс печёт тонкую хрустящую римскую пиццу, и зелёная терраса вдали от шума и пробок, с удобной парковкой.",
s_p3:"Более 25 лет в винной индустрии: Лука представляет широкий выбор итальянских вин лучших регионов и производителей Италии.",
f1:"Лет в винном деле",f2:"Томлёное рагу",f3:"Домашняя свежая паста",
c1h:"Свежая <em>паста</em>",c1p:"Тальятелле, равиоли и ньокки ручной работы каждый день.",c2h:"Римская <em>пицца</em>",c2p:"Тонкая и хрустящая, из нашей новой печи.",c3h:"Итальянские <em>вина</em>",c3p:"Большой выбор из лучших регионов Италии.",
m_eye:"Меню",m_h:"Классика, <em>как надо.</em>",m_p:"Свежая паста, домашние соусы и традиционные блюда. Спросите нас о вариантах без глютена и орехов.",m_note:"Все цены в батах и включают НДС · К счёту добавляется 10% за обслуживание",v:"Вег.",s:"Фирменное",
e_eye:"Афиша",e_h:"Каждую неделю <em>повод прийти.</em>",e_p:"Шампанское по субботам, живой джаз по воскресеньям и винные ужины с самими производителями.",
e_sat:"Каждую субботу · 18:00 – 20:00",e1h:"The Champagne <em>Affair</em>",e1p:"Drappier Carte d'Or бокалом (390 ฿) или бутылкой (1 900 ฿). Второй коктейль за счёт заведения и бесплатная тарелка канапе.",
e_sun:"Каждое воскресенье · 19:00 – 21:00",e2h:"Живой <em>джаз</em>",e2p:"Живой джаз, авторские коктейли и счастливые часы, чтобы красиво завершить выходные.",
nov:"Ноя",zoom:"Смотреть афишу",pp:"чел.",
ev1m:"Четверг · 18:30",ev1h:"Expat Night · Una Serata Italiana",ev1p:"Расслабленный итальянский вечер в Blue Tree. Вход свободный и приветственный напиток.",ev1pr:"Вход свободный",
ev2m:"Суббота · 19:00",ev2h:"Винный ужин Massolino",ev2p:"Шесть вин и шесть традиционных блюд Пьемонта вместе с Франко Массолино, владельцем и виноделом. Места ограничены.",
ev3m:"Среда · 18:00 – 20:00",ev3h:"Wine & Jazz · Borgogno & Petra",ev3p:"Дегустация вин Borgogno и Petra, изысканные канапе, живой саксофон и гитара.",
g_eye:"Заглянем внутрь",g_h:"Из печи <em>на стол.</em>",
r_eye:"Бронирование",r_h:"Prenota",r_p:"Забронируйте в WhatsApp за пару секунд. Без брони тоже ждём, если есть места.",r_btn:"Забронировать в WhatsApp",r_h1:"Пн – Сб · с 10:00 до 22:00",r_h2:"Воскресенье · с 12:00 до 22:00",
q_eye:"Вопросы",q_h:"Вопросы <em>и ответы.</em>",
f_big:"Benvenuti alla <em>Trattoria.</em>",f_visit:"Адрес",f_maps:"Открыть на карте",f_contact:"Контакты",f_hours:"Часы работы",f_h:"Пн – Сб · 10:00 – 22:00<br>Воскресенье · 12:00 – 22:00",f_tag:"Традиционный итальянский ресторан и вина · Blue Tree Пхукет",
mq:["Trattoria Luca Cinì","Свежая домашняя паста","Римская пицца","Итальянские вина","The Champagne Affair","Живой джаз по воскресеньям","Винные ужины","Benvenuti"],
msg:"Здравствуйте, хочу забронировать стол",msgFor:"Здравствуйте, хочу забронировать стол на ",h_r1:"Пицца",h_r2:"Паста",h_r3:"Amici",scroll:"Вниз",p_eye:"Наш дом",e_upcoming:"Ближайшие даты",g_hint:"Листайте дальше",r_now:"Сейчас",top:"Наверх ↑",st_open:"Открыто · до 22:00",st_closed:"Закрыто · откроемся в ",st_10:"10:00",st_12:"12:00",st_tom:" завтра",
faq:[["Есть ли парковка?","Да. В Blue Tree всегда есть удобная парковка, а наша терраса находится вдали от шума и пробок."],["Есть ли блюда без глютена, без орехов или «чистое» меню?","Да, конечно. Сообщите об этом персоналу, и мы подберём подходящие блюда."],["Нужно ли бронировать столик?","Рекомендуем бронировать, особенно на мероприятия и вечера выходных. Напишите нам в WhatsApp. Если есть места, ждём и без брони."],["Проводите ли вы частные мероприятия?","Да. Напишите количество гостей и дату, и мы предложим формат: от семейного ужина до винного вечера."],["Меню сезонное?","Помимо любимых блюд на весь год мы готовим сезонные специальные блюда из свежих местных продуктов. Спросите у официанта, что порекомендуют."]]}
};


/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
const hasGsap=!!(window.gsap&&window.ScrollTrigger);
const motion=hasGsap&&!reduce;
if(motion){root.classList.add('motion');gsap.registerPlugin(ScrollTrigger)}
const wa=m=>`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
let lang='en',tab='starters',lenis=null,booted=false;
try{const s=localStorage.getItem('luca-lang');if(s&&T[s])lang=s;else if((navigator.language||'').toLowerCase().startsWith('ru'))lang='ru'}catch(e){}

/* split text into masked words, keeping inline elements (em, br) */
function split(el){
  const walk=node=>{
    const out=document.createDocumentFragment();
    node.childNodes.forEach(n=>{
      if(n.nodeType===3){
        n.textContent.split(/(\s+)/).forEach(p=>{
          if(!p)return;
          if(/^\s+$/.test(p)){out.appendChild(document.createTextNode(' '));return}
          const w=document.createElement('span');w.className='w';
          const i=document.createElement('span');i.className='wi';i.textContent=p;
          w.appendChild(i);out.appendChild(w);
        });
      }else if(n.nodeName==='BR'){out.appendChild(document.createElement('br'))}
      else if(n.nodeType===1){const c=n.cloneNode(false);c.appendChild(walk(n));out.appendChild(c)}
    });
    return out;
  };
  const f=walk(el);el.innerHTML='';el.appendChild(f);
}

/* ---------- open / closed status (Phuket, UTC+7) ---------- */
function status(){
  const now=new Date(),p=new Date(now.getTime()+now.getTimezoneOffset()*6e4+7*36e5);
  const d=p.getDay(),m=p.getHours()*60+p.getMinutes();
  const start=d===0?720:600,end=1320,t=T[lang];
  let open=m>=start&&m<end,txt;
  if(open)txt=t.st_open;
  else if(m<start)txt=t.st_closed+(start===720?t.st_12:t.st_10);
  else txt=t.st_closed+(d===6?t.st_12:t.st_10)+t.st_tom;
  $$('[data-status]').forEach(el=>{el.textContent=txt;el.classList.toggle('closed',!open)});
}

/* ---------- menu ---------- */
function renderTabs(){
  const tabs=$('#tabs');
  tabs.innerHTML=ORDER.map(k=>`<button class="tab${k===tab?' is-on':''}" role="tab" aria-selected="${k===tab}" data-k="${k}">${M[k][lang]}</button>`).join('')+'<span class="tab-ind" id="tabInd"></span>';
  $$('.tab',tabs).forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.k)));
  moveInd(true);
}
function moveInd(instant){
  const ind=$('#tabInd'),b=$('#tabs .tab.is-on');if(!ind||!b)return;
  if(instant)ind.style.transition='none';
  ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft}px)`;
  if(instant){void ind.offsetWidth;ind.style.transition=''}
  const tabs=$('#tabs');if(tabs.scrollWidth>tabs.clientWidth)tabs.scrollTo({left:b.offsetLeft-tabs.clientWidth/2+b.offsetWidth/2,behavior:instant?'auto':'smooth'});
}
function renderMenu(){
  const d=M[tab],t=T[lang];
  let h=d.groups.map(g=>`<div class="mgrp"><div class="mgrp-head"><h3>${g[lang]}</h3><span class="line"></span></div><div class="items">${g.items.map(it=>{
    const [name,se,sr,de,dr,pr,fl]=it;const sub=lang==='ru'?sr:se,desc=lang==='ru'?dr:de;
    const price=pr.includes('/')?pr.replace(/ \/ pp/,' <small>/ '+(lang==='ru'?'чел.':'pp')+'</small>'):pr;
    const bd=(fl.includes('s')?`<span class="bd s">${t.s}</span>`:'')+(fl.includes('v')?`<span class="bd v">${t.v}</span>`:'');
    return `<div class="it"><div class="it-top"><h4>${name}${bd}</h4><span class="lead"></span><span class="pr">${price}</span></div>${sub?`<p class="sub">${sub}</p>`:''}<p class="desc">${desc}</p></div>`}).join('')}</div></div>`).join('');
  if(d.sides){const parts=d.sides[lang].split(' · ');h+=`<div class="mgrp"><div class="mgrp-head"><h3>${parts[0]}</h3><span class="line"></span><small>${parts.slice(1).join(' · ')}</small></div><div class="sides">${d.sides.list[lang].map(s=>`<span>${s}</span>`).join('')}</div></div>`}
  $('#menuBody').innerHTML=h;
}
function setTab(k){
  if(k===tab)return;tab=k;
  $$('#tabs .tab').forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('is-on',on);b.setAttribute('aria-selected',on)});
  moveInd(false);
  const sec=$('#menu'),top=sec.getBoundingClientRect().top;
  if(top<-10){lenis?lenis.scrollTo(sec,{offset:-20,duration:1}):sec.scrollIntoView({behavior:'smooth'})}
  if(!motion){renderMenu();return}
  const body=$('#menuBody');
  gsap.to(body,{opacity:0,y:16,duration:.28,ease:'power2.in',onComplete:()=>{
    renderMenu();gsap.set(body,{opacity:1,y:0});
    gsap.from($$('.mgrp-head,.it,.sides span',body),{opacity:0,y:28,duration:.9,ease:'expo.out',stagger:.025,clearProps:'all'});
    ScrollTrigger.refresh();
  }});
}

/* ---------- language ---------- */
function apply(l){
  lang=l;const d=T[l];root.lang=l;
  $$('[data-i]').forEach(el=>{const v=d[el.dataset.i];if(v==null)return;if('h' in el.dataset||/<|&/.test(v))el.innerHTML=v;else el.textContent=v});
  $$('[data-split]').forEach(split);
  buildManifesto();
  const one=d.mq.map(x=>`<span>${x}</span><i>✦</i>`).join('');$('#marquee').innerHTML=one+one;
  $('#faqList').innerHTML=d.faq.map(([q,a],k)=>`<div class="q" data-reveal-faq><button aria-expanded="false" aria-controls="qa${k}"><span>${q}</span><span class="pl" aria-hidden="true"></span></button><div class="a" id="qa${k}"><div><p>${a}</p></div></div></div>`).join('');
  $$('.q button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentElement,o=q.classList.toggle('is-open');b.setAttribute('aria-expanded',o);setTimeout(()=>hasGsap&&ScrollTrigger.refresh(),750)}));
  $$('.wa').forEach(a=>{a.href=a.dataset.m?wa(d.msgFor+a.dataset.m+'.'):wa(d.msg+'.')});
  $$('[data-lang] button').forEach(b=>b.classList.toggle('is-on',b.dataset.l===l));
  renderTabs();renderMenu();status();
  if(booted&&motion){buildMarquee();ScrollTrigger.refresh()}
  try{localStorage.setItem('luca-lang',l)}catch(e){}
}
$$('[data-lang] button').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.l!==lang)apply(b.dataset.l)}));

/* ---------- manifesto (scrubbed word reveal) ---------- */
let manST=null;
function buildManifesto(){
  const el=$('#manifesto');split(el);
  if(!motion)return;
  if(manST){manST.scrollTrigger&&manST.scrollTrigger.kill();manST.kill()}
  manST=gsap.fromTo($$('.wi',el),{opacity:.13},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:el,start:'top 82%',end:'bottom 45%',scrub:.6}});
}

/* ---------- hero films ---------- */
const small=innerWidth<768;
const clips=$$('.clip'),reelBtns=$$('#heroReel button');
let cur=0,heroTimer=null,heroVisible=true;
const srcFor=v=>`assets/${v.dataset.src}${small?'-m':''}.mp4`;
clips.forEach((v,k)=>{if(k===0)v.src=srcFor(v)});
function showClip(n){
  const v=clips[n];
  if(!v.getAttribute('src')){v.src=srcFor(v);v.load()}
  clips.forEach((c,k)=>{
    c.classList.toggle('is-on',k===n);
    if(k===n){try{c.currentTime=0}catch(e){}c.play().catch(()=>{})}
    else setTimeout(()=>{if(!c.classList.contains('is-on'))c.pause()},1500);
  });
  reelBtns.forEach((b,k)=>{b.classList.remove('is-on');void b.offsetWidth;if(k===n)b.classList.add('is-on')});
  cur=n;
  const nx=clips[(n+1)%clips.length];if(!nx.getAttribute('src')){nx.preload='auto';nx.src=srcFor(nx)}
  clearTimeout(heroTimer);heroTimer=setTimeout(()=>heroVisible&&showClip((cur+1)%clips.length),5000);
}
reelBtns.forEach((b,k)=>b.addEventListener('click',()=>showClip(k)));
new IntersectionObserver(([e])=>{heroVisible=e.isIntersecting;if(heroVisible){showClip(cur)}else{clearTimeout(heroTimer);clips.forEach(c=>c.pause())}},{threshold:.05}).observe($('#hero'));

/* gallery films: lazy load + play only on screen */
const gio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;
  if(e.isIntersecting){if(!v.getAttribute('src')){v.src=srcFor(v)}v.play().catch(()=>{})}else v.pause()}),{rootMargin:'0px 200px 200px 200px',threshold:.01});
$$('.g video').forEach(v=>gio.observe(v));

/* ---------- nav, burger, mobile bar ---------- */
const nav=$('#nav'),mbar=$('#mbar'),body=document.body;
let lastY=0;
function onScroll(){
  const y=scrollY,h=innerHeight;
  nav.classList.toggle('is-solid',y>h*.75);
  const hide=y>h*.9&&y>lastY+2&&!body.classList.contains('menu-open');
  if(y<lastY-2||y<h*.9)nav.classList.remove('is-hidden');else if(hide)nav.classList.add('is-hidden');
  body.classList.toggle('nav-hidden',nav.classList.contains('is-hidden'));
  mbar.classList.toggle('is-on',y>h*.8&&y<document.body.scrollHeight-h*1.4);
  lastY=y;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
function setMenu(open){
  body.classList.toggle('menu-open',open);
  $('#burger').setAttribute('aria-expanded',open);$('#mnav').setAttribute('aria-hidden',!open);
  if(lenis)open?lenis.stop():lenis.start();
}
$('#burger').addEventListener('click',()=>setMenu(!body.classList.contains('menu-open')));
addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);closeLb()}});

/* anchors */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href'),t=id.length>1?$(id):null;
  e.preventDefault();
  const wasOpen=body.classList.contains('menu-open');setMenu(false);
  const go=()=>{if(lenis)lenis.scrollTo(t||0,{offset:0,duration:1.6,easing:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2});else(t||document.body).scrollIntoView({behavior:reduce?'auto':'smooth'})};
  wasOpen?setTimeout(go,350):go();
}));

/* ---------- lightbox ---------- */
const lb=$('#lb'),lbi=$('img',lb);
$$('[data-zoom]').forEach(z=>z.addEventListener('click',()=>{lbi.src=z.dataset.zoom;lbi.alt=$('img',z).alt;lb.classList.add('is-on');lenis&&lenis.stop()}));
function closeLb(){if(!lb.classList.contains('is-on'))return;lb.classList.remove('is-on');lenis&&lenis.start()}
lb.addEventListener('click',closeLb);

/* ---------- boot ---------- */
apply(lang);
booted=true;

if(!motion){
  const l=$('#loader');if(l)l.remove();
  showClip(0);
  return;
}

/* ======================= MOTION ======================= */
gsap.registerPlugin(ScrollTrigger);
gsap.config({force3D:true});

/* smooth scroll */
if(window.Lenis){
  lenis=new Lenis({duration:1.2,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}

/* loader → intro */
const intro=gsap.timeline({paused:true});
intro
  .to('#loader',{yPercent:-100,duration:1.1,ease:'expo.inOut'},0)
  .from('#heroMedia',{scale:1.2,duration:1.8,ease:'expo.out'},.45)
  .to('.hero-title .wi',{y:0,duration:1.3,ease:'expo.out',stagger:.06},.55)
  .to('[data-hero-fade]',{opacity:1,y:0,duration:1.1,ease:'expo.out',stagger:.1},.9)
  .from('#nav',{yPercent:-100,opacity:0,duration:1,ease:'expo.out',clearProps:'transform,opacity'},.9)
  .add(()=>{lenis&&lenis.start()},1)
  .add(()=>{$('.hero-title').dataset.shown='1';$('#loader').remove()});

const lt=gsap.timeline();
lt.to('#loader img',{opacity:1,y:0,duration:.9,ease:'expo.out'})
  .to('#loaderBar',{scaleX:.7,duration:1.1,ease:'power2.out'},0);
const firstReady=new Promise(r=>{const v=clips[0];if(v.readyState>=2)r();else{v.addEventListener('loadeddata',r,{once:true});v.addEventListener('error',r,{once:true})}});
Promise.race([Promise.all([document.fonts?document.fonts.ready:0,firstReady,new Promise(r=>setTimeout(r,700))]),new Promise(r=>setTimeout(r,2200))]).then(()=>{
  gsap.to('#loaderBar',{scaleX:1,duration:.45,ease:'power2.inOut',onComplete:()=>{showClip(0);intro.play()}});
});

/* hero on scroll */
gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}})
  .fromTo('#heroMedia',{clipPath:'inset(0% 0% 0% 0% round 0px)'},{clipPath:'inset(7% 4% 0% 4% round 18px)',yPercent:18,ease:'none'},0)
  .to('#heroContent',{yPercent:-35,opacity:0,ease:'none'},0)
  .to('.hero-bottom',{opacity:0,ease:'none',duration:.4},0);

/* split headings */
$$('[data-split]').forEach(el=>{
  if(el.classList.contains('hero-title'))return;
  ScrollTrigger.create({trigger:el,start:'top 86%',once:true,onEnter:()=>{
    gsap.to($$('.wi',el),{y:0,duration:1.4,ease:'expo.out',stagger:.05,onComplete:()=>{el.dataset.shown='1'}});
  }});
});

/* generic reveals */
ScrollTrigger.batch('[data-reveal]',{start:'top 90%',once:true,
  onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:1.3,ease:'expo.out',stagger:.09,overwrite:true})});

/* faq rows */
ScrollTrigger.create({trigger:'#faqList',start:'top 85%',once:true,onEnter:()=>gsap.from('#faqList .q',{opacity:0,y:30,duration:1.1,ease:'expo.out',stagger:.08,clearProps:'all'})});

/* image clip reveal + parallax */
$$('.img-reveal').forEach(f=>{
  const box=$('.img-in',f),img=$('img',f);
  gsap.timeline({scrollTrigger:{trigger:f,start:'top 85%',once:true}})
    .to(box,{clipPath:'inset(0% 0 0 0)',duration:1.6,ease:'expo.inOut'})
    .from(img,{scale:1.35,duration:2,ease:'expo.out'},.15);
});
$$('[data-parallax]').forEach(img=>gsap.fromTo(img,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));

/* counters */
$$('[data-count]').forEach(el=>{
  const n=+el.dataset.count,o={v:0};
  el.textContent='0';
  ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:2.2,ease:'expo.out',onUpdate:()=>el.textContent=Math.round(o.v)})});
});

/* pillars: image follows cursor */
if(fine){
  const fl=$('#pillarFloat'),fli=$('img',fl);
  gsap.set(fl,{xPercent:-50,yPercent:-50});
  const qx=gsap.quickTo(fl,'x',{duration:.7,ease:'power3'}),qy=gsap.quickTo(fl,'y',{duration:.7,ease:'power3'}),qr=gsap.quickTo(fl,'rotation',{duration:.9,ease:'power3'});
  let px=0;
  const list=$('.pillar-list');
  list.addEventListener('mousemove',e=>{qx(e.clientX);qy(e.clientY);qr(gsap.utils.clamp(-12,12,(e.clientX-px)*.6));px=e.clientX});
  $$('.pillar').forEach(p=>p.addEventListener('mouseenter',()=>{
    if(fli.getAttribute('src')!==p.dataset.img){fli.src=p.dataset.img;gsap.fromTo(fli,{scale:1.25},{scale:1,duration:.9,ease:'expo.out'})}
    gsap.to(fl,{opacity:1,scale:1,duration:.6,ease:'expo.out'});
  }));
  list.addEventListener('mouseleave',()=>gsap.to(fl,{opacity:0,scale:.6,duration:.5,ease:'expo.out'}));
}

/* marquee, reacts to scroll velocity and direction */
let mq=null;
function buildMarquee(){
  if(mq)mq.kill();
  gsap.set('#marquee',{xPercent:0});
  mq=gsap.to('#marquee',{xPercent:-50,duration:28,ease:'none',repeat:-1});
}
buildMarquee();
if(lenis){
  let dir=1;
  lenis.on('scroll',e=>{
    if(e.direction)dir=e.direction;
    const boost=1+Math.min(Math.abs(e.velocity)*.12,5);
    gsap.to(mq,{timeScale:dir*boost,duration:.2,overwrite:true});
    gsap.to(mq,{timeScale:dir,duration:1.2,delay:.2,ease:'power2.out'});
  });
}

/* gallery: pinned horizontal scroll on large screens */
const mm=gsap.matchMedia();
mm.add('(min-width: 901px)',()=>{
  const track=$('#galleryTrack');
  const dist=()=>Math.max(0,track.scrollWidth-innerWidth);
  const tw=gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#galleryPin',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.8,anticipatePin:1,invalidateOnRefresh:true}});
  $$('.g').forEach(g=>{
    const m=$('video,img',g);
    gsap.fromTo(m,{scale:1.3},{scale:1,ease:'none',scrollTrigger:{trigger:g,containerAnimation:tw,start:'left right',end:'center center',scrub:true}});
  });
});
mm.add('(max-width: 900px)',()=>{
  $$('.g').forEach(g=>gsap.from(g,{opacity:0,y:40,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:g,start:'top 92%',once:true}}));
});

/* reserve: soft glow drift */
gsap.fromTo('.reserve-title',{scale:.9},{scale:1,ease:'none',scrollTrigger:{trigger:'.reserve',start:'top bottom',end:'center center',scrub:true}});

/* footer wordmark letters */
(function(){
  const w=$('#footWord');w.innerHTML=[...w.textContent].map(c=>`<span class="ch">${c===' '?'&nbsp;':c}</span>`).join('');
  gsap.from($$('.ch',w),{yPercent:105,duration:1.4,ease:'expo.out',stagger:.05,scrollTrigger:{trigger:w,start:'top 98%',once:true}});
})();

/* scroll progress */
gsap.to('#progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});

/* active nav link */
$$('.nav-links a').forEach(a=>{const s=$(a.getAttribute('href'));if(!s)return;
  ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',onToggle:st=>a.classList.toggle('is-active',st.isActive)});
});

/* magnetic buttons + cursor (desktop only) */
if(fine){
  $$('[data-magnetic]').forEach(el=>{
    const qx=gsap.quickTo(el,'x',{duration:.6,ease:'power3'}),qy=gsap.quickTo(el,'y',{duration:.6,ease:'power3'});
    el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.3);qy((e.clientY-r.top-r.height/2)*.4)});
    el.addEventListener('mouseleave',()=>{gsap.to(el,{x:0,y:0,duration:1,ease:'elastic.out(1,.4)'})});
  });
  const c=$('#cursor'),lab=$('#cursorLabel');
  const cx=gsap.quickTo(c,'x',{duration:.35,ease:'power3'}),cy=gsap.quickTo(c,'y',{duration:.35,ease:'power3'});
  addEventListener('mousemove',e=>{cx(e.clientX);cy(e.clientY)},{passive:true});
  document.addEventListener('mouseover',e=>{
    const lbl=e.target.closest('[data-cursor]'),lnk=e.target.closest('a,button,.pillar');
    c.classList.toggle('is-label',!!lbl);if(lbl)lab.textContent=lbl.dataset.cursor;
    c.classList.toggle('is-link',!lbl&&!!lnk);
  });
  document.addEventListener('mouseleave',()=>c.classList.add('is-hidden'));
  document.addEventListener('mouseenter',()=>c.classList.remove('is-hidden'));
}

/* re-measure once everything (fonts, images) has settled */
addEventListener('load',()=>ScrollTrigger.refresh());
if(document.fonts)document.fonts.ready.then(()=>{moveInd(true);ScrollTrigger.refresh()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>moveInd(true),150)});
})();
