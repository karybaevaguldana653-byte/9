const PAGES=[["home","Главная"],["about","Об университете"],["faculties","Факультеты"],["departments","Кафедры"],["applicants","Абитуриентам"],["students","Студентам"],["news","Новости"],["gallery","Галерея"],["international","Международное сотрудничество"],["contacts","Контакты"]];
const FAC=[["Экономики и финансов","Экономика, финансы и кредит, налогообложение.","Бакалавриат: Экономика; Финансы и кредит"],["Менеджмента и бизнеса","Управление организациями, маркетинг, предпринимательство.","Бакалавриат: Менеджмент; Маркетинг"],["Учёта и аудита","Бухгалтерский учёт, аудит, анализ.","Бакалавриат: Учёт, анализ и аудит"],["Информационных технологий","Цифровая экономика и информационные системы.","Бакалавриат: Информационные системы"]];
const DEP=[["Экономическая теория","Курсы микро- и макроэкономики."],["Финансы и банковское дело","Финансовые рынки, банки, страхование."],["Менеджмент","Организация и управление."],["Бухгалтерский учёт и аудит","Учёт, отчётность, аудит."],["Информационные технологии","Программирование, анализ данных."],["Иностранные языки","Английский, русский, кыргызский."]];
const ADV=[["Практика","Стажировки и проекты с работодателями."],["Наука","Конференции, студенческие кружки."],["Международные связи","Обмены и совместные программы."],["Современная среда","Библиотека, аудитории, цифровые сервисы."]];
const STUD=[["Расписание","Ссылка на расписание занятий."],["Библиотека","Электронный каталог и читальные залы."],["Стипендии","Информация о стипендиальных программах."],["Студенческая жизнь","Клубы, спорт, творчество."],["Практика","Сроки и порядок прохождения практики."],["Поддержка","Куда обратиться за помощью."]];
const NEWS=[["2026-09-01","Объявление","Начало учебного года","Торжественная линейка для студентов первого курса.","Подробности о программе мероприятия будут опубликованы здесь."],["2026-09-15","Конференция","Студенческая научная конференция","Приём тезисов докладов по экономике и управлению.","Требования к оформлению и сроки подачи — демонстрационный текст."],["2026-10-03","Мероприятие","День открытых дверей","Приглашаем абитуриентов и родителей познакомиться с факультетами.","Расписание встреч и экскурсий уточняется."],["2026-10-20","Объявление","Расписание зимней сессии","Опубликован предварительный график экзаменов.","Следите за изменениями на странице «Студентам»."],["2026-11-05","Международное","Визит делегации университета-партнёра","Обсуждение программ академической мобильности.","Детали визита — редактируемый текст."],["2026-11-25","Событие","Выставка студенческих проектов","Лучшие работы по бизнес-планированию и аналитике.","Состав участников и программа — демонстрационные."]];
const GAL=["Главное здание","Учебный корпус","Студенты","Преподаватели","Аудитория","Библиотека","Университетское мероприятие","Актовый зал"];
const GALF=["building","campus","students","teachers","classroom","library","event","hall"].map(x=>x+".jpg");
NEWS.forEach((n,i)=>n[5]=`news${i+1}.jpg`);FAC.forEach((f,i)=>f[3]=`fac${i+1}.jpg`);
const $=id=>document.getElementById(id);
const ph=(t,f)=>`<div class="ph"><span>Фото: ${t}<br>(заменить реальным)</span>${f?`<img src="photos/${f}" alt="${t}" loading="lazy" onerror="this.remove()">`:""}</div>`;
const cards=(a,f)=>a.map(f).join("");
const fmt=d=>new Date(d).toLocaleDateString("ru-RU",{day:"numeric",month:"long",year:"numeric"});
const newsCard=(n,i)=>`<article class="card">${ph(n[2],n[5])}<div class="in"><div class="date">${fmt(n[0])}</div><span class="tag">${n[1]}</span><h3>${n[2]}</h3><p>${n[3]}</p><details><summary>Подробнее</summary><p>${n[4]}</p></details></div></article>`;
const facCard=f=>`<article class="card">${ph(f[0],f[3])}<div class="in"><h3>Факультет ${f[0]}</h3><p>${f[1]}</p><p><small>${f[2]}</small></p><p><small>Преподаватели: [редактируемый блок]</small></p></div></article>`;
$("menu").innerHTML=cards(PAGES,p=>`<li><a href="#${p[0]}" data-p="${p[0]}">${p[1]}</a></li>`);
$("fmenu").innerHTML=cards(PAGES,p=>`<a href="#${p[0]}">${p[1]}</a>`);
$("adv").innerHTML=cards(ADV,a=>`<div class="card"><div class="in"><h3>${a[0]}</h3><p>${a[1]}</p></div></div>`);
$("homeFac").innerHTML=cards(FAC.slice(0,3),facCard);
$("facs").innerHTML=cards(FAC,facCard);
$("deps").innerHTML=cards(DEP,(d,i)=>`<article class="card">${ph(d[0],`dep${i+1}.jpg`)}<div class="in"><h3>Кафедра: ${d[0]}</h3><p>${d[1]}</p><p><small>Заведующий и преподаватели: [добавить]</small></p></div></article>`);
$("stud").innerHTML=cards(STUD,a=>`<div class="card"><div class="in"><h3>${a[0]}</h3><p>${a[1]}</p></div></div>`);
$("homeNews").innerHTML=cards(NEWS.slice(-3).reverse(),newsCard);
$("news").innerHTML=cards(NEWS.slice().reverse(),newsCard);
$("homeGal").innerHTML=cards(GAL.slice(0,4),(g,i)=>`<div class="card">${ph(g,GALF[i])}</div>`);
$("gal").innerHTML=cards(GAL,(g,i)=>`<div class="card">${ph(g,GALF[i])}<div class="in"><p>${g}</p></div></div>`);


function route(){
  let h=(location.hash||"#home").slice(1);
  if(!PAGES.some(p=>p[0]===h))h="home";
  document.querySelectorAll(".page").forEach(e=>e.classList.toggle("on",e.id==="p-"+h));
  document.querySelectorAll("#menu a").forEach(a=>a.classList.toggle("on",a.dataset.p===h));
  $("nav").classList.remove("open");$("burger").setAttribute("aria-expanded","false");
  window.scrollTo(0,0);
}
addEventListener("hashchange",route);route();
$("burger").onclick=()=>{const o=$("nav").classList.toggle("open");$("burger").setAttribute("aria-expanded",o)};
document.querySelector("[data-topic]").addEventListener("click",()=>{setTimeout(()=>{document.querySelector("[name=t]").value="Поступление"},0)});

$("f").addEventListener("submit",e=>{
  e.preventDefault();const f=e.target,v=n=>f.elements[n].value.trim();let ok=true;
  const set=(n,msg)=>{f.elements[n].nextElementSibling.textContent=msg;if(msg)ok=false};
  set("n",v("n")?"":"Введите имя");set("s",v("s")?"":"Введите фамилию");
  set("e",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("e"))?"":"Введите корректный e-mail");
  set("p",/^[+\d][\d\s()-]{6,}$/.test(v("p"))?"":"Введите телефон");
  set("t",v("t")?"":"Выберите тему");set("m",v("m").length>=10?"":"Минимум 10 символов");
  const r=$("res");
  if(!ok){r.innerHTML="";return}
  const body=encodeURIComponent(`${v("m")}\n\n${v("n")} ${v("s")}, ${v("p")}, ${v("e")}`);
  r.innerHTML=`<p class="ok">Форма заполнена верно. <b>Сообщение пока не отправлено на сервер</b> — обработчик формы не подключён. Вы можете отправить его через почтовую программу: <a href="mailto:info@example.kg?subject=${encodeURIComponent(v("t"))}&body=${body}"><b>открыть письмо</b></a>.</p>`;
});
