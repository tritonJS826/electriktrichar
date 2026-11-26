(() => {
  "use strict";

  const WHATSAPP_NUMBER = "381601234567";
  const SITE_URL = "https://electrichar.rs/";
  const SERVICES = {
    power: {
      estimate: 1500,
      works: ["diagnostics", "socket", "light", "breaker", "partial", "cable", "urgent"],
      workPrices: {}
    },
    sockets: {
      estimate: 1500,
      works: ["replaceSocket", "moveSocket", "addSocket", "replaceSwitch", "repairSocket", "boilerLine", "washerLine"],
      workPrices: { boilerLine: 2500, washerLine: 2500 }
    },
    lighting: {
      estimate: 1500,
      works: ["bulbs", "chandelier", "ceiling", "move", "add", "led", "strips"],
      workPrices: {}
    },
    breakers: {
      estimate: 2000,
      works: ["replaceBreaker", "replaceRcd", "notTrip", "boilerConnect", "washerConnect"],
      workPrices: {}
    },
    panel: {
      estimate: 0,
      works: ["install", "replace", "modernize", "reorganize"],
      workPrices: {}
    },
    wiring: {
      estimate: 0,
      works: ["fullApartment", "fullHouse", "newWiring", "repairOld", "addLines", "acLine"],
      workPrices: {}
    }
  };

  const I18N = {
    ru: {
      meta: {
        title: "Электрик Ниш | Ремонт неисправностей, розеток, освещения и электрощитов",
        description: "Электрик в Нишу: ремонт неисправностей, замена розеток, освещения, автоматов и электрощитов. Понятная ориентировочная цена и быстрая заявка через WhatsApp.",
        ogTitle: "Электрик в Нишу — быстрая диагностика, понятная цена, заявка за 30 секунд",
        ogDescription: "Ремонт неисправностей, розеток, освещения, автоматов и электрощитов. Выезд по Нишу и окрестностям."
      },
      a11y: { skip: "Перейти к содержанию" },
      brand: {
        tagline: "Электрик в Нишу",
        homeAria: "Elektro Niš — на главную"
      },
      nav: {
        aria: "Основная навигация",
        services: "Услуги",
        prices: "Цены",
        work: "Работы",
        reviews: "Отзывы",
        faq: "FAQ"
      },
      lang: { aria: "Язык сайта" },
      header: {
        call: "Позвонить",
        callAria: "Позвонить сейчас"
      },
      hero: {
        eyebrow: "Электрик в Нише · выезд по городу",
        title1: "Электрик в Нишу —",
        title2: "быстрая диагностика,",
        title3: "понятная цена,",
        title4: "заявка за 30 секунд.",
        subtitle: "Ремонт неисправностей, розеток, освещения, автоматов и электрощитов.",
        ctaPrimary: "Рассчитать цену и отправить заявку",
        ctaSecondary: "Позвонить сейчас",
        trust1: "Выезд в Ниш и окрестности",
        trust2: "Понятная ориентировочная цена до выезда",
        trust3: "Фото реальных работ",
        trust4: "Быстрый ответ в WhatsApp",
        note: "Отвечаю в WhatsApp в рабочее время — обычно 5–10 минут.",
        badgeTitle: "Ниш и окрестности",
        badgeText: "Пн–Сб · срочные вызовы",
        imageAlt: "Электрик проверяет электрощит в квартире в Нишу"
      },
      services: {
        eyebrow: "Выберите задачу",
        title: "Что вам нужно?",
        intro: "Нажмите на свою ситуацию — цена появится сразу в конструкторе заявки.",
        cta: "Рассчитать цену"
      },
      serviceGroups: {
        power: {
          title: "Нет электричества / неисправность",
          desc: "Диагностика, поиск причины, срочный вызов.",
          price: "Диагностика и выезд от 1.500 RSD",
          works: {
            diagnostics: "Диагностика неисправности",
            socket: "Не работает розетка",
            light: "Не работает свет",
            breaker: "Выбивает автомат",
            partial: "Пропало электричество в части квартиры",
            cable: "Ремонт повреждённого кабеля",
            urgent: "Срочный вызов"
          }
        },
        sockets: {
          title: "Розетки и выключатели",
          desc: "Замена, перенос и добавление розеток и выключателей.",
          price: "От 1.500 RSD за единицу",
          works: {
            replaceSocket: "Замена розетки",
            moveSocket: "Перенос розетки",
            addSocket: "Добавление розетки",
            replaceSwitch: "Замена выключателя",
            repairSocket: "Ремонт повреждённой розетки",
            boilerLine: "Новая линия для бойлера",
            washerLine: "Новая линия для стиральной машины"
          }
        },
        lighting: {
          title: "Освещение и LED",
          desc: "Люстры, светильники, LED-ленты и новые точки света.",
          price: "Простое освещение от 1.500 RSD",
          works: {
            bulbs: "Замена лампочек",
            chandelier: "Монтаж люстры",
            ceiling: "Замена потолочного светильника",
            move: "Перенос светильника",
            add: "Добавление нового света",
            led: "Установка LED-освещения",
            strips: "LED-ленты"
          }
        },
        breakers: {
          title: "Автоматы и УЗО",
          desc: "Замена автоматов и УЗО, поиск причин отключений.",
          price: "От 2.000 RSD за работу",
          works: {
            replaceBreaker: "Замена автоматических выключателей",
            replaceRcd: "Замена УЗО / FID",
            notTrip: "Автомат не отключается",
            boilerConnect: "Подключение бойлера",
            washerConnect: "Подключение стиральной машины"
          }
        },
        panel: {
          title: "Электрощит",
          desc: "Монтаж, замена и модернизация электрощита.",
          price: "Бесплатная оценка до начала работ",
          works: {
            install: "Монтаж нового электрощита",
            replace: "Замена электрощита",
            modernize: "Модернизация электрощита",
            reorganize: "Реорганизация автоматов"
          }
        },
        wiring: {
          title: "Новая проводка",
          desc: "Новая проводка в квартире или доме, отдельные линии.",
          price: "Бесплатная оценка и подробная смета",
          works: {
            fullApartment: "Полная замена проводки в квартире",
            fullHouse: "Полная замена проводки в доме",
            newWiring: "Новая электропроводка",
            repairOld: "Ремонт старой проводки",
            addLines: "Добавление новых линий",
            acLine: "Линия для кондиционера"
          }
        }
      },
      calc: {
        eyebrow: "Заявка за 30 секунд",
        title: "Соберите заявку — цену увидите сразу",
        intro: "Выберите услугу, проверьте ориентировочную стоимость и отправьте заявку в WhatsApp.",
        step1: "Выберите услугу",
        step1Text: "Группа и конкретная работа.",
        step2: "Проверьте цену",
        step2Text: "Ориентир виден до отправки.",
        step3: "Отправьте в WhatsApp",
        step3Text: "Сообщение заполнится автоматически.",
        priceLabel: "Ориентировочная стоимость",
        priceNote: "Точную цену подтвердим до начала работ.",
        priceFree: "Бесплатная оценка",
        from: "от",
        groupLabel: "Группа услуги",
        workLabel: "Конкретная работа",
        selected: "Выбрано:",
        nameLabel: "Имя",
        namePlaceholder: "Как к вам обращаться",
        phoneLabel: "Телефон",
        phonePlaceholder: "+381 6X XXX XXXX",
        districtLabel: "Район / локация",
        districtPlaceholder: "Например, Медиана",
        urgencyLabel: "Срочность",
        urgency: {
          today: "Сегодня",
          tomorrow: "Завтра",
          week: "На этой неделе",
          plan: "Планирую ремонт"
        },
        submit: "Отправить заявку в WhatsApp",
        privacy: "Нажимая кнопку, вы соглашаетесь на обработку данных для ответа на заявку.",
        success: "Заявка сформирована. Открываем WhatsApp — отправьте готовое сообщение.",
        fallback: "Если WhatsApp не открылся, нажмите здесь.",
        error: "Проверьте поля формы.",
        nameError: "Введите имя.",
        phoneError: "Введите телефон.",
        phoneInvalid: "Проверьте номер телефона.",
        districtError: "Укажите район.",
        serviceError: "Выберите работу.",
        urgencyError: "Выберите срочность."
      },
      prices: {
        eyebrow: "Прозрачные ориентиры",
        title: "Ориентировочные цены",
        intro: "Стоимость работ без материалов. Точную сумму согласуем до начала.",
        colService: "Услуга",
        colPrice: "Ориентировочно",
        row1: "Диагностика и выезд",
        value1: "от 1.500 RSD",
        row2: "Замена розетки / выключателя",
        value2: "от 1.500 RSD",
        row3: "Новая линия для прибора",
        value3: "от 2.500 RSD",
        row4: "Замена автомата / УЗО",
        value4: "от 2.000 RSD",
        row5: "Монтаж освещения",
        value5: "от 1.500 RSD",
        row6: "Электрощит",
        value6: "бесплатная оценка",
        row7: "Полная проводка",
        value7: "бесплатная оценка",
        note: "Цены ориентировочные, только за работу. Материалы, доступ к месту и сложность работ влияют на итоговую стоимость. Точную цену подтверждаем до начала работ.",
        cta: "Рассчитать мою задачу"
      },
      work: {
        eyebrow: "Фото с объектов",
        title: "Работы в Нише",
        intro: "Несколько примеров задач: от замены розетки до полной проводки.",
        caption1: "Замена электрощита — Ниш",
        caption2: "Новая линия для бойлера — Медиана",
        caption3: "LED-освещение — Палилула",
        caption4: "Замена розеток — Пантелей",
        caption5: "Новая проводка — Црвени Крст",
        alt1: "Новый электрощит с аккуратно подключёнными автоматами",
        alt2: "Подключение бойлера отдельной линией",
        alt3: "Современное LED-освещение в потолке",
        alt4: "Новые розетки и выключатель на стене",
        alt5: "Новая электропроводка в стене во время ремонта"
      },
      reviews: {
        eyebrow: "Отзывы клиентов",
        title: "Что говорят клиенты",
        intro: "Коротко: район, тип работы и результат.",
        rating: "5 из 5",
        typeLabel: "Работа",
        resultLabel: "Результат",
        one: {
          name: "Милан Йованович",
          district: "Медиана",
          type: "Замена электрощита",
          result: "Щиток заменён за один визит, все автоматы подписаны.",
          quote: "«Приехал в тот же день, заранее назвал цену и всё сделал аккуратно.»"
        },
        two: {
          name: "Елена Петрович",
          district: "Палилула",
          type: "LED-освещение",
          result: "Свет стал ярче, провода спрятаны.",
          quote: "«Понятно объяснил варианты и не навязывал лишнего.»"
        },
        three: {
          name: "Никола Илич",
          district: "Пантелей",
          type: "Новая линия для бойлера",
          result: "Бойлер подключён отдельной линией, всё проверено.",
          quote: "«Работа заняла пару часов, после себя всё убрал.»"
        },
        four: {
          name: "Ана Станкович",
          district: "Црвени Крст",
          type: "Ремонт неисправности",
          result: "Нашёл причину и восстановил питание в комнатах.",
          quote: "«Ответил в WhatsApp за несколько минут и приехал в удобное время.»"
        }
      },
      faq: {
        eyebrow: "Перед вызовом",
        title: "Частые вопросы",
        intro: "Всё, что важно знать до вызова электрика.",
        cta: "Рассчитать цену",
        q1: "Выезжаете ли вы в мой район?",
        a1: "Работаю по всему Нишу и окрестностям: Медиана, Палилула, Пантелей, Црвени Крст, Нишка Баня и ближайшие населённые пункты. Уточните район в заявке — подтвержу время выезда.",
        q2: "Сколько стоит выезд?",
        a2: "Диагностика и выезд — от 1.500 RSD. Если работа выполняется в тот же визит, стоимость выезда учитывается в общей смете. Точную сумму согласуем до начала работ.",
        q3: "Входит ли материал в цену?",
        a3: "Нет, в таблице указана стоимость только работ. Материалы можно купить вместе или использовать ваши. Перед началом работ согласуем список и итоговую сумму.",
        q4: "Можете ли дать оценку до выезда?",
        a4: "Да. Опишите проблему в WhatsApp, пришлите фото и район — дам ориентировочную цену. Точную стоимость подтвержу после осмотра, до начала работ.",
        q5: "Делаете ли срочные вызовы?",
        a5: "Да, срочные вызовы возможны в рабочее время при наличии свободного окна. Отметьте «Сегодня» в заявке — отвечу с ближайшим доступным временем.",
        q6: "Работаете ли в выходные?",
        a6: "В субботу — по договорённости. В воскресенье выезжаю только на срочные случаи. Напишите в WhatsApp, и я подтвержу возможность выезда.",
        q7: "Выдаёте ли счёт?",
        a7: "Да, выдаю счёт. Для оплаты подойдут наличные или перевод. Все суммы согласуем до начала работ."
      },
      cta: {
        eyebrow: "Ближайшее время",
        title: "Отправьте заявку или позвоните прямо сейчас.",
        subtitle: "Опишите задачу в WhatsApp — отвечу с ценой и ближайшим временем.",
        whatsapp: "Отправить заявку в WhatsApp",
        call: "Позвонить сейчас"
      },
      footer: {
        tagline: "Электрик в Нишу. Ремонт, подключение и монтаж. Понятная цена до начала работ.",
        contacts: "Контакты",
        hoursTitle: "Рабочее время",
        hours: "Пн–Пт: 08:00–20:00<br>Сб: 09:00–18:00<br>Вс: срочные вызовы",
        areaTitle: "Зона обслуживания",
        area: "Ниш и окрестности: Медиана, Палилула, Пантелей, Црвени Крст, Нишка Баня.",
        copyright: "© 2026 Elektro Niš. Все права защищены.",
        legal: "Цены ориентировочные и не являются публичной офертой."
      },
      sticky: {
        aria: "Быстрые действия",
        call: "Позвонить",
        whatsapp: "WhatsApp"
      },
      wa: {
        general: "Здравствуйте! Нужен электрик в Нишу. Помогите с расчётом стоимости."
      }
    },

    sr: {
      meta: {
        title: "Električar Niš | Popravke kvarova, utičnica, osvetljenja i elektro ormara",
        description: "Električar u Nišu: popravke kvarova, zamena utičnica, osvetljenja, automatskih prekidača i elektro ormara. Jasna okvirna cena i brza prijava preko WhatsApp-a.",
        ogTitle: "Električar u Nišu — brza dijagnostika, jasna cena, prijava za 30 sekundi",
        ogDescription: "Popravke kvarova, utičnica, osvetljenja, automatskih prekidača i elektro ormara. Izlazak u Nišu i okolini."
      },
      a11y: { skip: "Pređi na sadržaj" },
      brand: {
        tagline: "Električar u Nišu",
        homeAria: "Elektro Niš — na početnu"
      },
      nav: {
        aria: "Glavna navigacija",
        services: "Usluge",
        prices: "Cene",
        work: "Radovi",
        reviews: "Recenzije",
        faq: "FAQ"
      },
      lang: { aria: "Jezik sajta" },
      header: {
        call: "Pozovi",
        callAria: "Pozovi odmah"
      },
      hero: {
        eyebrow: "Električar u Nišu · izlazak po gradu",
        title1: "Električar u Nišu —",
        title2: "brza dijagnostika,",
        title3: "jasna cena,",
        title4: "prijava za 30 sekundi.",
        subtitle: "Popravke kvarova, utičnica, osvetljenja, automatskih prekidača i elektro ormara.",
        ctaPrimary: "Izračunaj cenu i pošalji prijavu",
        ctaSecondary: "Pozovi odmah",
        trust1: "Izlazak u Nišu i okolini",
        trust2: "Jasna okvirna cena pre izlaska",
        trust3: "Fotografije stvarnih radova",
        trust4: "Brz odgovor na WhatsApp-u",
        note: "Odgovaram na WhatsApp-u radnim danima — obično 5–10 minuta.",
        badgeTitle: "Niš i okolina",
        badgeText: "Pon–Sub · hitni izlasci",
        imageAlt: "Električar proverava elektro ormar u stanu u Nišu"
      },
      services: {
        eyebrow: "Izaberite problem",
        title: "Šta vam je potrebno?",
        intro: "Kliknite na svoju situaciju — cena se odmah pojavljuje u konstruktoru prijave.",
        cta: "Izračunaj cenu"
      },
      serviceGroups: {
        power: {
          title: "Nema struje / kvar",
          desc: "Dijagnostika, pronalaženje uzroka, hitan izlazak.",
          price: "Dijagnostika i izlazak od 1.500 RSD",
          works: {
            diagnostics: "Dijagnostika kvara",
            socket: "Ne radi utičnica",
            light: "Ne radi svetlo",
            breaker: "Isključuje automat",
            partial: "Nema struje u delu stana",
            cable: "Popravka oštećenog kabla",
            urgent: "Hitan izlazak"
          }
        },
        sockets: {
          title: "Utičnice i prekidači",
          desc: "Zamena, premeštanje i dodavanje utičnica i prekidača.",
          price: "Od 1.500 RSD po komadu",
          works: {
            replaceSocket: "Zamena utičnice",
            moveSocket: "Premeštanje utičnice",
            addSocket: "Dodavanje utičnice",
            replaceSwitch: "Zamena prekidača",
            repairSocket: "Popravka oštećene utičnice",
            boilerLine: "Nova linija za bojler",
            washerLine: "Nova linija za veš mašinu"
          }
        },
        lighting: {
          title: "Osvetljenje i LED",
          desc: "Lusteri, svetiljke, LED trake i nove svetlosne tačke.",
          price: "Jednostavno osvetljenje od 1.500 RSD",
          works: {
            bulbs: "Zamena sijalica",
            chandelier: "Montaža lustera",
            ceiling: "Zamena plafonske svetiljke",
            move: "Premeštanje svetiljke",
            add: "Dodavanje novog svetla",
            led: "Ugradnja LED osvetljenja",
            strips: "LED trake"
          }
        },
        breakers: {
          title: "Automatski prekidači i FID",
          desc: "Zamena automatskih prekidača i FID-a, pronalaženje uzroka isključivanja.",
          price: "Od 2.000 RSD po poslu",
          works: {
            replaceBreaker: "Zamena automatskih prekidača",
            replaceRcd: "Zamena FID / zaštitnog prekidača",
            notTrip: "Automat se ne isključuje",
            boilerConnect: "Priključivanje bojlera",
            washerConnect: "Priključivanje veš mašine"
          }
        },
        panel: {
          title: "Elektro ormar",
          desc: "Montaža, zamena i modernizacija elektro ormara.",
          price: "Besplatna procena pre početka radova",
          works: {
            install: "Montaža novog elektro ormara",
            replace: "Zamena elektro ormara",
            modernize: "Modernizacija elektro ormara",
            reorganize: "Reorganizacija automatskih prekidača"
          }
        },
        wiring: {
          title: "Nova instalacija",
          desc: "Nova instalacija u stanu ili kući, posebne linije.",
          price: "Besplatna procena i detaljna ponuda",
          works: {
            fullApartment: "Kompletna zamena instalacije u stanu",
            fullHouse: "Kompletna zamena instalacije u kući",
            newWiring: "Nova elektroinstalacija",
            repairOld: "Popravka stare instalacije",
            addLines: "Dodavanje novih linija",
            acLine: "Linija za klima uređaj"
          }
        }
      },
      calc: {
        eyebrow: "Prijava za 30 sekundi",
        title: "Sastavite prijavu — cenu vidite odmah",
        intro: "Izaberite uslugu, proverite okvirnu cenu i pošaljite prijavu na WhatsApp.",
        step1: "Izaberite uslugu",
        step1Text: "Grupa i konkretan posao.",
        step2: "Proverite cenu",
        step2Text: "Okvirna cena je vidljiva pre slanja.",
        step3: "Pošaljite na WhatsApp",
        step3Text: "Poruka se popunjava automatski.",
        priceLabel: "Okvirna cena",
        priceNote: "Tačnu cenu potvrđujemo pre početka radova.",
        priceFree: "Besplatna procena",
        from: "od",
        groupLabel: "Grupa usluge",
        workLabel: "Konkretan posao",
        selected: "Izabrano:",
        nameLabel: "Ime",
        namePlaceholder: "Kako da vas oslovljavamo",
        phoneLabel: "Telefon",
        phonePlaceholder: "+381 6X XXX XXXX",
        districtLabel: "Reon / lokacija",
        districtPlaceholder: "Na primer, Medijana",
        urgencyLabel: "Hitnost",
        urgency: {
          today: "Danas",
          tomorrow: "Sutra",
          week: "Ove nedelje",
          plan: "Planiram renoviranje"
        },
        submit: "Pošalji prijavu na WhatsApp",
        privacy: "Klikom na dugme pristajete na obradu podataka radi odgovora na prijavu.",
        success: "Prijava je sastavljena. Otvaramo WhatsApp — pošaljite gotovu poruku.",
        fallback: "Ako se WhatsApp nije otvorio, kliknite ovde.",
        error: "Proverite polja u formi.",
        nameError: "Unesite ime.",
        phoneError: "Unesite telefon.",
        phoneInvalid: "Proverite broj telefona.",
        districtError: "Navedite reon.",
        serviceError: "Izaberite posao.",
        urgencyError: "Izaberite hitnost."
      },
      prices: {
        eyebrow: "Jasni okviri",
        title: "Okvirne cene",
        intro: "Cena radova bez materijala. Tačan iznos dogovaramo pre početka.",
        colService: "Usluga",
        colPrice: "Okvirno",
        row1: "Dijagnostika i izlazak",
        value1: "od 1.500 RSD",
        row2: "Zamena utičnice / prekidača",
        value2: "od 1.500 RSD",
        row3: "Nova linija za uređaj",
        value3: "od 2.500 RSD",
        row4: "Zamena automatskog prekidača / FID-a",
        value4: "od 2.000 RSD",
        row5: "Montaža osvetljenja",
        value5: "od 1.500 RSD",
        row6: "Elektro ormar",
        value6: "besplatna procena",
        row7: "Kompletna instalacija",
        value7: "besplatna procena",
        note: "Cene su okvirne, samo za rad. Materijal, pristup mestu i složenost radova utiču na konačnu cenu. Tačnu cenu potvrđujemo pre početka radova.",
        cta: "Izračunaj moj posao"
      },
      work: {
        eyebrow: "Fotografije sa terena",
        title: "Radovi u Nišu",
        intro: "Nekoliko primera poslova: od zamene utičnice do kompletne instalacije.",
        caption1: "Zamena elektro ormara — Niš",
        caption2: "Nova linija za bojler — Medijana",
        caption3: "LED osvetljenje — Palilula",
        caption4: "Zamena utičnica — Pantelej",
        caption5: "Nova instalacija — Crveni Krst",
        alt1: "Novi elektro ormar sa uredno priključenim automatskim prekidačima",
        alt2: "Priključivanje bojlera posebnom linijom",
        alt3: "Moderno LED osvetljenje na plafonu",
        alt4: "Nove utičnice i prekidač na zidu",
        alt5: "Nova elektroinstalacija u zidu tokom renoviranja"
      },
      reviews: {
        eyebrow: "Recenzije klijenata",
        title: "Šta kažu klijenti",
        intro: "Kratko: reon, vrsta posla i rezultat.",
        rating: "5 od 5",
        typeLabel: "Posao",
        resultLabel: "Rezultat",
        one: {
          name: "Milan Jovanović",
          district: "Medijana",
          type: "Zamena elektro ormara",
          result: "Ormar zamenjen u jednom dolasku, svi automati su označeni.",
          quote: "„Došao je istog dana, unapred rekao cenu i sve uradio uredno.“"
        },
        two: {
          name: "Jelena Petrović",
          district: "Palilula",
          type: "LED osvetljenje",
          result: "Svetlo je svetlije, kablovi su sakriveni.",
          quote: "„Jasno je objasnio opcije i nije ništa dodatno nametao.“"
        },
        three: {
          name: "Nikola Ilić",
          district: "Pantelej",
          type: "Nova linija za bojler",
          result: "Bojler priključen posebnom linijom, sve provereno.",
          quote: "„Posao je trajao par sati, posle sebe je sve počistio.“"
        },
        four: {
          name: "Ana Stanković",
          district: "Crveni Krst",
          type: "Popravka kvara",
          result: "Našao uzrok i vratio struju u sobama.",
          quote: "„Odgovorio je na WhatsApp za nekoliko minuta i došao u zgodno vreme.“"
        }
      },
      faq: {
        eyebrow: "Pre poziva",
        title: "Česta pitanja",
        intro: "Sve što je važno pre poziva električara.",
        cta: "Izračunaj cenu",
        q1: "Da li izlazite u moj reon?",
        a1: "Radim po celom Nišu i okolini: Medijana, Palilula, Pantelej, Crveni Krst, Niška Banja i obližnja mesta. Navedite reon u prijavi — potvrdiću vreme izlaska.",
        q2: "Koliko košta izlazak?",
        a2: "Dijagnostika i izlazak — od 1.500 RSD. Ako se radovi izvode tokom istog dolaska, cena izlaska se uračunava u ukupnu ponudu. Tačan iznos potvrđujemo pre početka radova.",
        q3: "Da li je materijal uključen u cenu?",
        a3: "Ne, u tabeli je navedena samo cena radova. Materijal možemo kupiti zajedno ili koristiti vaš. Pre početka radova dogovaramo spisak i konačan iznos.",
        q4: "Možete li dati procenu pre izlaska?",
        a4: "Da. Opišite problem na WhatsApp-u, pošaljite fotografiju i reon — daću vam okvirnu cenu. Tačnu cenu potvrđujem posle pregleda, pre početka radova.",
        q5: "Radite li hitne izlaske?",
        a5: "Da, hitni izlasci su mogući u radno vreme ako ima slobodnog termina. Označite „Danas“ u prijavi — odgovoriću sa najbližim dostupnim vremenom.",
        q6: "Radite li vikendom?",
        a6: "Subotom — po dogovoru. Nedeljom izlazim samo za hitne slučajeve. Pišite na WhatsApp i potvrdiću da li je izlazak moguć.",
        q7: "Izdajete li račun?",
        a7: "Da, izdajem račun. Plaćanje je moguće u gotovini ili preko računa. Sve iznose dogovaramo pre početka radova."
      },
      cta: {
        eyebrow: "Najbliži termin",
        title: "Pošaljite prijavu ili pozovite odmah.",
        subtitle: "Opišite posao na WhatsApp-u — odgovoriću sa cenom i najbližim terminom.",
        whatsapp: "Pošalji prijavu na WhatsApp",
        call: "Pozovi odmah"
      },
      footer: {
        tagline: "Električar u Nišu. Popravke, priključci i montaža. Jasna cena pre početka radova.",
        contacts: "Kontakt",
        hoursTitle: "Radno vreme",
        hours: "Pon–Pet: 08:00–20:00<br>Sub: 09:00–18:00<br>Ned: hitni izlasci",
        areaTitle: "Zona usluge",
        area: "Niš i okolina: Medijana, Palilula, Pantelej, Crveni Krst, Niška Banja.",
        copyright: "© 2026 Elektro Niš. Sva prava zadržana.",
        legal: "Cene su okvirne i ne predstavljaju javnu ponudu."
      },
      sticky: {
        aria: "Brze akcije",
        call: "Pozovi",
        whatsapp: "WhatsApp"
      },
      wa: {
        general: "Zdravo! Potreban mi je električar u Nišu. Molim vas za procenu cene."
      }
    }
  };

  const state = {
    lang: "ru",
    group: "power",
    work: "diagnostics"
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const getPath = (object, path) => path.split(".").reduce((value, key) => (value && value[key] !== undefined ? value[key] : undefined), object);

  const currentT = () => I18N[state.lang];

  const formatPrice = (value) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  const buildWhatsAppLink = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const track = (event, props = {}) => {
    if (typeof window.plausible === "function") {
      window.plausible(event, { props });
    }
  };

  function updateMeta() {
    const t = currentT();
    document.title = t.meta.title;
    const description = $('meta[name="description"]');
    if (description) description.setAttribute("content", t.meta.description);
    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", t.meta.ogTitle);
    const ogDescription = $('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", t.meta.ogDescription);
    const twitterTitle = $('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute("content", t.meta.ogTitle);
    const twitterDescription = $('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute("content", t.meta.ogDescription);
    const ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", state.lang === "sr" ? "sr_RS" : "ru_RU");
    const ogImageAlt = $('meta[property="og:image:alt"]');
    if (ogImageAlt) ogImageAlt.setAttribute("content", t.hero.imageAlt);
    const canonical = $('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", state.lang === "sr" ? `${SITE_URL}?lang=sr` : SITE_URL);
    const ogUrl = $('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", state.lang === "sr" ? `${SITE_URL}?lang=sr` : SITE_URL);
    document.documentElement.lang = state.lang === "sr" ? "sr-Latn" : "ru";
    document.documentElement.dataset.lang = state.lang;
  }

  function applyTranslations() {
    const t = currentT();

    $$("[data-i18n]").forEach((element) => {
      const value = getPath(t, element.dataset.i18n);
      if (typeof value === "string") element.textContent = value;
    });

    $$("[data-i18n-html]").forEach((element) => {
      const value = getPath(t, element.dataset.i18nHtml);
      if (typeof value === "string") element.innerHTML = value;
    });

    $$("[data-i18n-placeholder]").forEach((element) => {
      const value = getPath(t, element.dataset.i18nPlaceholder);
      if (typeof value === "string") element.setAttribute("placeholder", value);
    });

    $$("[data-i18n-aria-label]").forEach((element) => {
      const value = getPath(t, element.dataset.i18nAriaLabel);
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });

    $$("[data-i18n-alt]").forEach((element) => {
      const value = getPath(t, element.dataset.i18nAlt);
      if (typeof value === "string") element.setAttribute("alt", value);
    });

    $$(".lang-btn").forEach((button) => {
      const active = button.dataset.lang === state.lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    updateMeta();
  }

  function renderGroupOptions(selectedGroup) {
    const select = $("#serviceGroup");
    if (!select) return;
    const t = currentT();
    select.replaceChildren();
    Object.keys(SERVICES).forEach((key) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = t.serviceGroups[key].title;
      select.appendChild(option);
    });
    select.value = SERVICES[selectedGroup] ? selectedGroup : "power";
  }

  function renderWorkOptions(group, selectedWork) {
    const select = $("#serviceWork");
    if (!select) return;
    const groupData = SERVICES[group] || SERVICES.power;
    const t = currentT();
    select.replaceChildren();
    groupData.works.forEach((key) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = t.serviceGroups[group].works[key];
      select.appendChild(option);
    });
    select.value = groupData.works.includes(selectedWork) ? selectedWork : groupData.works[0];
  }

  function updatePrice() {
    const t = currentT();
    const groupData = SERVICES[state.group] || SERVICES.power;
    const groupT = t.serviceGroups[state.group] || t.serviceGroups.power;
    const workTitle = groupT.works[state.work] || groupT.works[groupData.works[0]];
    const estimate = groupData.workPrices && groupData.workPrices[state.work] !== undefined
      ? groupData.workPrices[state.work]
      : groupData.estimate;

    const priceMain = $("#priceMain");
    const priceDetail = $("#priceDetail");
    const selectedServiceText = $("#selectedServiceText");
    const serviceHidden = $("#service");

    if (priceMain) {
      priceMain.textContent = estimate > 0
        ? `${t.calc.from} ${formatPrice(estimate)} RSD`
        : t.calc.priceFree;
    }
    if (priceDetail) {
      const hasWorkPrice = groupData.workPrices && groupData.workPrices[state.work] !== undefined;
      priceDetail.textContent = hasWorkPrice && estimate > 0
        ? `${workTitle} · ${t.calc.from} ${formatPrice(estimate)} RSD`
        : groupT.price;
    }
    if (selectedServiceText) selectedServiceText.textContent = `${groupT.title} — ${workTitle}`;
    if (serviceHidden) serviceHidden.value = `${workTitle} (${groupT.title})`;
  }

  function updateGeneralLinks() {
    const t = currentT();
    const link = buildWhatsAppLink(t.wa.general);
    $$("[data-wa-general]").forEach((anchor) => {
      anchor.setAttribute("href", link);
    });
  }

  function updateUrl(lang) {
    const url = new URL(window.location.href);
    if (lang === "sr") {
      url.searchParams.set("lang", "sr");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }

  function setLanguage(lang, updateAddressBar = true) {
    state.lang = I18N[lang] ? lang : "ru";
    applyTranslations();
    renderGroupOptions(state.group);
    renderWorkOptions(state.group, state.work);
    updatePrice();
    updateGeneralLinks();
    const status = $("#formStatus");
    if (status) {
      status.textContent = "";
      status.classList.remove("is-error");
    }
    ["name", "phone", "district", "urgency", "serviceGroup", "serviceWork"].forEach((id) => {
      const field = document.getElementById(id);
      if (field) field.setCustomValidity("");
    });
    if (updateAddressBar) updateUrl(state.lang);
  }

  function getLanguageFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("lang") === "sr" ? "sr" : "ru";
  }

  function selectService(group) {
    if (!SERVICES[group]) return;
    state.group = group;
    state.work = SERVICES[group].works[0];
    const groupSelect = $("#serviceGroup");
    if (groupSelect) groupSelect.value = group;
    renderWorkOptions(state.group, state.work);
    updatePrice();
    track("Service Select", { service: group, lang: state.lang });
  }

  function validateForm() {
    const t = currentT();
    const name = $("#name");
    const phone = $("#phone");
    const district = $("#district");
    const urgency = $("#urgency");
    const status = $("#formStatus");

    [name, phone, district, urgency, $("#serviceWork")].forEach((field) => {
      if (field) field.setCustomValidity("");
    });

    if (!name || name.value.trim().length < 2) {
      if (name) name.setCustomValidity(t.calc.nameError);
    }
    if (!phone || phone.value.trim() === "") {
      if (phone) phone.setCustomValidity(t.calc.phoneError);
    } else if (phone.value.replace(/\D/g, "").length < 6) {
      phone.setCustomValidity(t.calc.phoneInvalid);
    }
    if (!district || district.value.trim() === "") {
      if (district) district.setCustomValidity(t.calc.districtError);
    }
    if (!urgency || urgency.value === "") {
      if (urgency) urgency.setCustomValidity(t.calc.urgencyError);
    }
    if (!state.group || !state.work) {
      const serviceWork = $("#serviceWork");
      if (serviceWork) serviceWork.setCustomValidity(t.calc.serviceError);
    }

    const form = $("#leadForm");
    if (form && !form.reportValidity()) {
      if (status) {
        status.textContent = t.calc.error;
        status.classList.add("is-error");
      }
      return false;
    }
    return true;
  }

  function buildLeadMessage(data) {
    const t = currentT();
    const groupT = t.serviceGroups[state.group];
    const workTitle = groupT.works[state.work];
    const service = `${workTitle} (${groupT.title})`;
    if (state.lang === "sr") {
      return `Zdravo, potrebno mi je: ${service}. Reon: ${data.district}. Rok: ${data.urgencyLabel}. Molim vas da mi procenite cenu.`;
    }
    return `Здравствуйте, мне нужно: ${service}. Район: ${data.district}. Срок: ${data.urgencyLabel}. Прошу рассчитать стоимость.`;
  }

  function showSuccess(waLink) {
    const t = currentT();
    const status = $("#formStatus");
    if (!status) return;
    status.replaceChildren();
    status.classList.remove("is-error");
    status.append(document.createTextNode(`${t.calc.success} `));
    const fallback = document.createElement("a");
    fallback.href = waLink;
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    fallback.textContent = t.calc.fallback;
    status.appendChild(fallback);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = $("#leadForm");
    if (!form) return;

    const honeypot = $("#website");
    if (honeypot && honeypot.value.trim() !== "") return;
    if (!validateForm()) return;

    const t = currentT();
    const name = $("#name").value.trim();
    const phone = $("#phone").value.trim();
    const district = $("#district").value.trim();
    const urgency = $("#urgency").value;
    const urgencyLabel = t.calc.urgency[urgency] || urgency;
    const groupT = t.serviceGroups[state.group];
    const workTitle = groupT.works[state.work];
    const estimate = SERVICES[state.group].workPrices && SERVICES[state.group].workPrices[state.work] !== undefined
      ? SERVICES[state.group].workPrices[state.work]
      : SERVICES[state.group].estimate;
    const price = estimate > 0 ? `${t.calc.from} ${formatPrice(estimate)} RSD` : t.calc.priceFree;
    const service = `${workTitle} (${groupT.title})`;
    const message = buildLeadMessage({ district, urgencyLabel });
    const waLink = buildWhatsAppLink(message);

    const waWindow = window.open(waLink, "_blank");
    if (waWindow) waWindow.opener = null;

    showSuccess(waLink);
    track("Lead", {
      service: state.group,
      work: state.work,
      urgency,
      lang: state.lang
    });

    const payload = {
      name,
      phone,
      district,
      urgency,
      urgencyLabel,
      service,
      serviceGroup: groupT.title,
      serviceWork: workTitle,
      price,
      lang: state.lang,
      page: window.location.href,
      website: ""
    };

    fetch("/.netlify/functions/telegram", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => {
      // WhatsApp remains the primary channel if Telegram is not configured.
    });
  }

  function init() {
    const groupSelect = $("#serviceGroup");
    const workSelect = $("#serviceWork");
    const form = $("#leadForm");

    if (groupSelect && SERVICES[groupSelect.value]) state.group = groupSelect.value;
    if (workSelect && SERVICES[state.group].works.includes(workSelect.value)) {
      state.work = workSelect.value;
    } else {
      state.work = SERVICES[state.group].works[0];
    }

    setLanguage(getLanguageFromUrl(), false);

    groupSelect?.addEventListener("change", () => {
      state.group = groupSelect.value;
      state.work = SERVICES[state.group].works[0];
      renderWorkOptions(state.group, state.work);
      updatePrice();
      track("Calculator Group", { group: state.group, lang: state.lang });
    });

    workSelect?.addEventListener("change", () => {
      state.work = workSelect.value;
      updatePrice();
      track("Calculator Work", { work: state.work, lang: state.lang });
    });

    $$(".service-card").forEach((card) => {
      card.addEventListener("click", () => selectService(card.dataset.service));
    });

    $$(".lang-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const nextLang = button.dataset.lang;
        if (nextLang === state.lang) return;
        setLanguage(nextLang);
        track("Language Switch", { lang: nextLang });
      });
    });

    ["name", "phone", "district", "urgency", "serviceGroup", "serviceWork"].forEach((id) => {
      const field = document.getElementById(id);
      if (!field) return;
      const clear = () => field.setCustomValidity("");
      field.addEventListener("input", clear);
      field.addEventListener("change", clear);
    });

    form?.addEventListener("submit", handleSubmit);

    $$("[data-analytics]").forEach((element) => {
      element.addEventListener("click", () => {
        track(element.dataset.analytics, { lang: state.lang });
      });
    });

    window.addEventListener("popstate", () => setLanguage(getLanguageFromUrl(), false));
  }

  init();
})();
