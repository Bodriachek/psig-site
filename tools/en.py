"""Складає англійську сторінку en/index.html з української index.html.
Запуск з кореня сайту: python3 tools/en.py. Якщо в index.html з'явився новий текст, додайте переклад у список нижче:
скрипт зупиниться й покаже рядки, які лишилися без перекладу. Назви робіт і тексти з app.js перекладені в en/en.js."""
import re,sys
s=open('index.html',encoding='utf-8').read()
s=re.sub(r'<!--(?!\[).*?-->\n?','',s,flags=re.S);s=re.sub(r'^// .*\n','',s,flags=re.M)
T='''
<html lang="uk">|<html lang="en">
<title>ПСІГ, відео під ключ|<title>PSIG, turnkey video production
Сайт-портфоліо відеоблогера, який робить відео для брендів під ключ. Відвідувач гортає монтажний таймлайн, фільтрує роботи за брендом, збирає бриф і відкриває Telegram. Чорне тло, неоновий блакитний, великі літери. Portfolio, landing page, videographer.|Portfolio of a video creator who makes turnkey videos for brands. Landing page, videographer, video editor, Ukraine.
ПСІГ, Богдан Горбик. Блогер, який робить відео для бізнесу й брендів під ключ: сценарій, зйомка, монтаж, оформлення.|PSIG, Bohdan Horbyk. A video creator who makes turnkey videos for businesses and brands: script, filming, editing, thumbnails.
ПСІГ: відео для брендів під ключ|PSIG: turnkey videos for brands
Сценарій, зйомка, ведучий у кадрі, монтаж і оформлення від однієї людини.|Script, filming, on-camera host, editing and thumbnails, all from one person.
content="https://psig.online/"|content="https://psig.online/en/"
<link rel="canonical" href="https://psig.online/">|<link rel="canonical" href="https://psig.online/en/">
content="uk_UA"|content="en_US"
fonts/onest-cyrillic.woff2|fonts/onest-latin.woff2
<a href="/" lang="uk" hreflang="uk" aria-label="Українською" aria-current="true">|<a href="/" lang="uk" hreflang="uk" aria-label="Українською">
<a href="/en/" lang="en" hreflang="en" aria-label="English">|<a href="/en/" lang="en" hreflang="en" aria-label="English" aria-current="true">
aria-label="Мова"|aria-label="Language"
До робіт|Skip to work
Головне меню|Main menu
>Роботи<|>Work<
>Послуги<|>Services<
>Процес<|>Process<
>Про мене<|>About<
>Питання<|>FAQ<
Ви даєте товар.|Send a product.
Я віддаю|Get back
готове відео|a finished video
Я Богдан Горбик, відеоблогер для бізнесу та брендів. Пишу сценарій, знімаю, стаю в кадр, монтую й оформлюю. Вам лишається опублікувати.|I’m Bohdan Horbyk, a video creator for businesses and brands. I write the script, film, host on camera, edit and design the thumbnail. All you do is hit publish.
Обговорити відео|Discuss a video
Дивитися роботи|See my work
Богдан Горбик у білій футболці й навушниках|Bohdan Horbyk in a white T-shirt and headphones
у кадрі й за кадром|on camera and behind it
Дивитися відео|Watch the video
Ведучий <em>на каналах</em>|I host <em>these channels</em>
</span>Кібернетики</a>|</span>Kibernetyky</a>
Також монтував для <b>Samsung Experience Store</b>, <b>Blackpack</b>, <b>Wander All</b> та <b>It’s a Good Trip</b>|I’ve also edited for <b>Samsung Experience Store</b>, <b>Blackpack</b>, <b>Wander All</b> and <b>It’s a Good Trip</b>
Що я <em>роблю</em>|What <em>I do</em>
Чотири справи, у кожній є приклади. Оберіть, що потрібно вам.|Four things, each with examples. Pick the one you need. The videos are mostly in Ukrainian, their titles here are translated.
aria-label="Що я роблю"|aria-label="What I do"
Фільтр за каналом|Filter by channel
Що можна <em>замовити</em>|What you can <em>order</em>
Оберіть формат, і він одразу потрапить у повідомлення для мене.|Pick a format and it goes straight into your message to me.
<h3>Огляд товару</h3>|<h3>Product review</h3>
Покупець вагається і шукає відео перед покупкою|Buyers hesitate and look for a video before they pay
Показую товар у роботі й чесно кажу, кому він підійде, а кому ні. Сценарій пишу сам.|I show the product in use and say honestly who it suits and who it doesn’t. I write the script myself.
data-f="Огляд товару" aria-label="Обрати: Огляд товару"|data-f="Product review" aria-label="Choose: Product review"
<span style="white-space:nowrap">YouTube-канал</span> під ключ|Turnkey YouTube channel
Відео потрібні постійно, а своєї команди немає|You need videos regularly but have no team
Стаю ведучим вашого каналу. Теми, зйомка, монтаж, графіка, назви, описи й теги теж на мені.|I become the host of your channel. Topics, filming, editing, graphics, titles, descriptions and tags are on me too.
data-f="YouTube-канал під ключ" aria-label="Обрати: YouTube-канал під ключ"|data-f="Turnkey YouTube channel" aria-label="Choose: Turnkey YouTube channel"
<h3>Рекламний ролик</h3>|<h3>Video ad</h3>
Треба зачепити за перші секунди|You have seconds to hook the viewer
Короткий ролик під рекламу. Один товар можу показати як подарунок, як робочий інструмент або як іграшку для гіка.|A short video made for ads. I can show the same product as a gift, a work tool or a geek’s toy.
data-f="Рекламний ролик" aria-label="Обрати: Рекламний ролик"|data-f="Video ad" aria-label="Choose: Video ad"
<h3>Reels і Shorts</h3>|<h3>Reels and Shorts</h3>
Сторінці бракує живих відео|Your page needs real, lively video
Вертикальні відео для соцмереж. Знімаю окремо або роблю з великого огляду.|Vertical videos for social media. Filmed from scratch or cut from a full review.
data-f="Reels або Shorts" aria-label="Обрати: Reels і Shorts"|data-f="Reels or Shorts" aria-label="Choose: Reels and Shorts"
<h3>Зйомка вас або команди</h3>|<h3>Filming you or your team</h3>
Говорити має людина з вашого бізнесу|The voice should come from inside your business
У кадрі ви чи ваш експерт. Допоможу з подачею, зніму, змонтую, а за потреби зроблю ретуш.|You or your expert on camera. I help with delivery, film, edit and retouch if needed.
data-f="Зйомка мене чи команди" aria-label="Обрати: Зйомка вас або команди"|data-f="Filming me or my team" aria-label="Choose: Filming you or your team"
<h3>Монтаж вашого відео</h3>|<h3>Editing your footage</h3>
Відзняли самі, а скласти немає кому|You’ve filmed it but have no one to edit
Надсилаєте матеріал, а назад отримуєте готове відео: темп, звук, титри, графіка.|Send me the footage and get a finished video back: pacing, sound, captions, graphics.
data-f="Монтаж" aria-label="Обрати: Монтаж вашого відео"|data-f="Editing" aria-label="Choose: Editing your footage"
<h3>Зйомка й монтаж</h3>|<h3>Filming and editing</h3>
Є що показати на місці|There’s something to show on location
Кліп, репортаж, інтер’єр або подія. Приїду, зніму і змонтую.|A music video, a report, an interior or an event. I come, film and edit.
data-f="Зйомка й монтаж" aria-label="Обрати: Зйомка й монтаж"|data-f="Filming and editing" aria-label="Choose: Filming and editing"
<h3>Стаття про техніку</h3>|<h3>Tech article</h3>
Треба пояснити товар текстом|The product needs explaining in writing
Пишу новини й статті про гаджети людською мовою. Приклади є на Keddr.com.|I write gadget news and articles in plain language, in Ukrainian. Examples are on Keddr.com.
data-f="Стаття" aria-label="Обрати: Стаття про техніку"|data-f="Article" aria-label="Choose: Tech article"
>Обрати</a>|>Choose</a>
У кадрі можете <em>бути ви</em>|You can be <em>on camera</em>
Досвід перед камерою не потрібен. Підкажу, як говорити й куди дивитися, зніму, за потреби зроблю ретуш і віддам готовий рілз. Ось як це вийшло в інших.|No camera experience needed. I’ll tell you how to speak and where to look, film you, retouch if needed and hand over a finished reel. Here’s how it turned out for others.
Хочу в кадр|Put me on camera
Гортайте, і відео <em>змонтується</em>|Scroll and the video <em>edits itself</em>
<b>ГАЧОК</b>Чому цей товар узагалі вартий уваги?|<b>HOOK</b>Why should anyone care about this product?
<b>ПЛАН 1</b>Розпаковка, крупно, без зайвих слів|<b>SHOT 1</b>Unboxing, close-up, no extra words
<b>ПЛАН 2</b>Тест у реальному житті|<b>SHOT 2</b>A real-life test
<b>ФІНАЛ</b>Кому брати, а кому ні|<b>ENDING</b>Who should buy it and who shouldn’t
Титр з’являється в такт|The caption lands on the beat
Готово до публікації|Ready to publish
Назва, опис, теги й обкладинка вже на місці|Title, description, tags and thumbnail are in place
За що <em>ви платите</em>|What you’re <em>paying for</em>
Одне відео складається з чотирьох шарів роботи. Гортайте, щоб побачити кожен.|One video is made of four layers of work. Scroll to see each one.
Кадр з огляду Motorola Edge 70 Max|A frame from the Motorola Edge 70 Max review
<strong>Богдан Горбик</strong>|<strong>Bohdan Horbyk</strong>
</strong>ПСІГ</span>|</strong>PSIG</span>
<span class="pop">Огляд|<span class="pop">Review
<strong>Кадр</strong><span>Світло, ракурс і людина, якій вірять|<strong>Picture</strong><span>Light, angle and a person people trust
<strong>Колір</strong><span>Товар виглядає так, що його хочеться взяти|<strong>Color</strong><span>The product looks like something you want to pick up
<strong>Графіка</strong><span>Титри й підписи, щоб зрозуміли без звуку|<strong>Graphics</strong><span>Captions and labels, so it works with the sound off
<strong>Звук</strong><span>Чистий голос, музика й акценти там, де треба|<strong>Sound</strong><span>Clean voice, music and accents where they belong
Потягніть, і колір <em>оживе</em>|Drag and the color <em>comes alive</em>
Ліворуч кадр до кольорокорекції, праворуч після.|Before color grading on the left, after on the right.
Межа між сирим і готовим кадром: |Divider between the raw and the graded frame: 
Богдан Горбик тримає колонку HiFuture на плечі|Bohdan Horbyk holding a HiFuture speaker on the shoulder
Богдан Горбик знімає на телефон скляний фасад|Bohdan Horbyk filming a glass facade on a phone
Богдан Горбик у навушниках на помаранчевих сходах|Bohdan Horbyk in headphones on orange stairs
Богдан Горбик у червоних навушниках за робочим столом|Bohdan Horbyk in red headphones at a desk
<b>Сирий</b><b>Готовий</b>|<b>Raw</b><b>Graded</b>
Сирі кадри тут відтворено фільтром для прикладу.|The raw frames here are recreated with a filter as an example.
З глядача <em>в кадр</em>|From viewer <em>to host</em>
У 2012 році я дивився KEDDR і мріяв стати там ведучим. Тепер я веду там огляди. Тому добре пам’ятаю, як це, коли дивишся по той бік екрана.|In 2012 I was watching KEDDR and dreaming of hosting there. Now I host its reviews. So I remember well what it’s like on the other side of the screen.
<dt>14 років</dt><dd>стільки мені було, коли я захопився відео|<dt>Age 14</dt><dd>when I fell in love with video
почав знімати на замовлення|started filming for clients
<dt>Зараз</dt><dd>веду огляди на чотирьох YouTube-каналах|<dt>Now</dt><dd>I host reviews on four YouTube channels
Коротко <em>про головне</em>|The short <em>answers</em>
Скільки коштує відео?|How much does a video cost?
Залежить від формату, кількості відео і місця зйомки. Напишіть, що за товар і яке відео потрібне, і я назву ціну.|It depends on the format, the number of videos and the location. Tell me what the product is and what video you need, and I’ll name a price.
Що потрібно від мене?|What do you need from me?
Товар і кілька слів про те, хто його купує. Сценарій, зйомку, монтаж і оформлення беру на себе.|The product and a few words about who buys it. The script, filming, editing and thumbnail are on me.
Хто буде в кадрі?|Who will be on camera?
Я, ви або людина з вашої команди. Якщо перед камерою незвично, допоможу з подачею.|Me, you or someone from your team. If the camera feels strange, I’ll help with delivery.
А якщо я не знаю, що знімати?|What if I don’t know what to film?
Напишіть просто, що у вас за товар, і придумаємо разом. Або дайте щигля трохи нижче: там уже чекають кілька ідей.|Just tell me what your product is and we’ll come up with something together. Or flick the ball below: a few ideas are already waiting.
Чи можна з огляду зробити рілзи?|Can you turn a review into reels?
Так. Вертикальні відео я роблю з великого огляду або знімаю окремо.|Yes. I cut vertical videos from a full review or film them separately.
Немає ідеї? <em>Дайте щигля</em>|No idea yet? <em>Flick the ball</em>
Куля виб’є сюжет для вашого відео. Не сподобався, бийте ще.|It’ll knock out a story for your video. Don’t like it? Flick again.
<small id="iF">Огляд товару|<small id="iF">Product review
Три причини не купувати цей товар|Three reasons not to buy this product
Дати щигля й отримати нову ідею|Flick the ball and get a new idea
Взяти цю ідею|Use this idea
Розкажіть, <em>що знімаємо</em>|Tell me <em>what we’re filming</em>
Оберіть формат і термін, а повідомлення складеться саме. Надішлете його мені в Telegram, і поговоримо про деталі та ціну.|Pick a format and a deadline, and the message writes itself. Send it to me on Telegram and we’ll talk details and price.
<legend>Формат|<legend>Format
Наскільки терміново|How soon
Що за товар або тема|Product or topic
Наприклад, бездротові навушники|For example, wireless headphones
Відкрити в Telegram|Open in Telegram
Скопіювати текст|Copy text
Пишіть мені: |Message me: 
Богдан Горбик, відео для бізнесу та брендів. Україна.|Bohdan Horbyk, videos for businesses and brands. Ukraine.
>Нагору<|>Back to top<
Розділи сторінки|Page sections
>Закрити<|>Close<
<script src="app.js|<script src="en/en.js?v=0"></script><script src="app.js
'''.strip('\n').split('\n')
src=s  # довші рядки спершу, щоб короткі не псували їх зсередини
for uk,en in sorted((r.split('|',1) for r in T),key=lambda p:-len(p[0])):
    if uk not in src:sys.exit('Немає в index.html: '+uk)
    s=s.replace(uk,en)
v=re.search(r'style\.css\?v=(\w+)',s).group(1);s=s.replace('en.js?v=0','en.js?v='+v)
s=re.sub(r'(href|src)="(img/|fonts/|style\.css|works\.js|app\.js|en/en\.js)',r'\1="../\2',s).replace('../en/en.js','en.js')
left=[l.strip()[:160] for l in re.sub(r'ПСІГ</a>|<b>ПСІГ</b>|<b>П</b><b>С</b><b>І</b><b>Г</b>|aria-label="Українською"','',s).split('\n') if re.search('[а-яіїєґ]',l,re.I)]
if left:sys.exit('Без перекладу:\n'+'\n'.join(left))
open('en/index.html','w',encoding='utf-8').write(s.replace('<head>','<head>\n<!-- Generated from index.html by tools/en.py, do not edit by hand -->',1))
print('en/index.html готово')
