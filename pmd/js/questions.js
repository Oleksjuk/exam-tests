// Автоматично згенерований банк запитань (100 шт.) за таксономією Блума.
// Дисципліна: «Програмування мобільних додатків» (ЧДТУ, 121 ІПЗ).
// ВАЖЛИВО: Цей файл НЕ містить правильних відповідей.
// Перевірка відповідей виконується на сервері (Google Apps Script).

window.EXAM_QUESTIONS = [
  {
    "id": "pmd001",
    "bloom": "knowledge",
    "topic": "Платформа Android",
    "text": "Яке інтегроване середовище розробки (IDE) є офіційним для створення Android-додатків?",
    "options": [
      {
        "id": "a",
        "text": "Android Studio"
      },
      {
        "id": "b",
        "text": "Eclipse WTP"
      },
      {
        "id": "c",
        "text": "Xcode"
      },
      {
        "id": "d",
        "text": "NetBeans PHP"
      }
    ]
  },
  {
    "id": "pmd002",
    "bloom": "knowledge",
    "topic": "AndroidManifest.xml",
    "text": "Яке основне призначення файлу `AndroidManifest.xml` в Android-проєкті?",
    "options": [
      {
        "id": "a",
        "text": "Зберігання стилів та кольорів кнопок"
      },
      {
        "id": "b",
        "text": "Опис структури додатка, його компонентів (Activity, Service тощо), дозволів і мінімальної версії API"
      },
      {
        "id": "c",
        "text": "Зберігання локальних зображень і шрифтів"
      },
      {
        "id": "d",
        "text": "Компіляція Java-байткоду в XML"
      }
    ]
  },
  {
    "id": "pmd003",
    "bloom": "knowledge",
    "topic": "Ресурси Android",
    "text": "У якій підпапці каталогу `res/` зберігаються XML-файли розмітки інтерфейсу екранів?",
    "options": [
      {
        "id": "a",
        "text": "`res/drawable/`"
      },
      {
        "id": "b",
        "text": "`res/values/`"
      },
      {
        "id": "c",
        "text": "`res/layout/`"
      },
      {
        "id": "d",
        "text": "`res/raw/`"
      }
    ]
  },
  {
    "id": "pmd004",
    "bloom": "knowledge",
    "topic": "Ресурси Android",
    "text": "Де в Android-проєкті зазвичай розміщуються текстові рядки (strings), кольори (colors) та стилі (styles)?",
    "options": [
      {
        "id": "a",
        "text": "`res/mipmap/`"
      },
      {
        "id": "b",
        "text": "`res/layout/`"
      },
      {
        "id": "c",
        "text": "`res/menu/`"
      },
      {
        "id": "d",
        "text": "`res/values/`"
      }
    ]
  },
  {
    "id": "pmd005",
    "bloom": "knowledge",
    "topic": "Ресурси Android",
    "text": "Для яких ресурсів призначена папка `res/mipmap/`?",
    "options": [
      {
        "id": "a",
        "text": "Іконок запуску додатка (launcher icons) для різних щільностей екрана"
      },
      {
        "id": "b",
        "text": "Звукових файлів"
      },
      {
        "id": "c",
        "text": "XML-файлів меню"
      },
      {
        "id": "d",
        "text": "Локальної бази даних SQLite"
      }
    ]
  },
  {
    "id": "pmd006",
    "bloom": "knowledge",
    "topic": "Одиниці вимірювання",
    "text": "Яку одиницю вимірювання рекомендується використовувати для задання розміру шрифтів у `TextView`?",
    "options": [
      {
        "id": "a",
        "text": "`px`"
      },
      {
        "id": "b",
        "text": "`sp`"
      },
      {
        "id": "c",
        "text": "`dp`"
      },
      {
        "id": "d",
        "text": "`pt`"
      }
    ]
  },
  {
    "id": "pmd007",
    "bloom": "knowledge",
    "topic": "Одиниці вимірювання",
    "text": "Що означає одиниця вимірювання `dp` (або `dip`) в Android?",
    "options": [
      {
        "id": "a",
        "text": "Абсолютні пікселі екрана"
      },
      {
        "id": "b",
        "text": "Частоту оновлення дисплея"
      },
      {
        "id": "c",
        "text": "Незалежні від щільності екрана пікселі (density-independent pixels)"
      },
      {
        "id": "d",
        "text": "Відсоток від ширини браузера"
      }
    ]
  },
  {
    "id": "pmd008",
    "bloom": "knowledge",
    "topic": "Компоненти Android",
    "text": "Який із перелічених компонентів НЕ належить до чотирьох основних компонентів Android-додатка?",
    "options": [
      {
        "id": "a",
        "text": "`Activity`"
      },
      {
        "id": "b",
        "text": "`Service`"
      },
      {
        "id": "c",
        "text": "`ContentProvider`"
      },
      {
        "id": "d",
        "text": "`RecyclerView`"
      }
    ]
  },
  {
    "id": "pmd009",
    "bloom": "knowledge",
    "topic": "Ізоляція додатків",
    "text": "На рівні якої операційної системи та механізму реалізується базова ізоляція Android-додатків один від одного (application sandbox)?",
    "options": [
      {
        "id": "a",
        "text": "Ядро Linux (окремий UID і власний процес для кожного додатка)"
      },
      {
        "id": "b",
        "text": "Виключно JavaScript-движок браузера"
      },
      {
        "id": "c",
        "text": "Файл `strings.xml`"
      },
      {
        "id": "d",
        "text": "Тільки антивірус у Play Market"
      }
    ]
  },
  {
    "id": "pmd010",
    "bloom": "knowledge",
    "topic": "ContentProvider",
    "text": "Для чого в Android використовується компонент `ContentProvider`?",
    "options": [
      {
        "id": "a",
        "text": "Для відображення спливаючих повідомлень Toast"
      },
      {
        "id": "b",
        "text": "Для структурованого та контрольованого обміну даними між різними додатками"
      },
      {
        "id": "c",
        "text": "Для запуску анімації кнопок"
      },
      {
        "id": "d",
        "text": "Для компіляції проєкту Gradle"
      }
    ]
  },
  {
    "id": "pmd011",
    "bloom": "knowledge",
    "topic": "Intent",
    "text": "Який об’єкт в Android використовується для передачі повідомлень між компонентами та запуску нової `Activity`?",
    "options": [
      {
        "id": "a",
        "text": "`LayoutInflater`"
      },
      {
        "id": "b",
        "text": "`SharedPreferences`"
      },
      {
        "id": "c",
        "text": "`Intent`"
      },
      {
        "id": "d",
        "text": "`ViewHolder`"
      }
    ]
  },
  {
    "id": "pmd012",
    "bloom": "knowledge",
    "topic": "Activity",
    "text": "Який метод життєвого циклу `Activity` викликається найпершим під час її створення?",
    "options": [
      {
        "id": "a",
        "text": "`onResume()`"
      },
      {
        "id": "b",
        "text": "`onStart()`"
      },
      {
        "id": "c",
        "text": "`onDestroy()`"
      },
      {
        "id": "d",
        "text": "`onCreate()`"
      }
    ]
  },
  {
    "id": "pmd013",
    "bloom": "knowledge",
    "topic": "Activity",
    "text": "Який метод життєвого циклу `Activity` викликається безпосередньо перед тим, як вона стає видимою й готовою до взаємодії з користувачем (отримує фокус)?",
    "options": [
      {
        "id": "a",
        "text": "`onResume()`"
      },
      {
        "id": "b",
        "text": "`onPause()`"
      },
      {
        "id": "c",
        "text": "`onStop()`"
      },
      {
        "id": "d",
        "text": "`onRestart()`"
      }
    ]
  },
  {
    "id": "pmd014",
    "bloom": "knowledge",
    "topic": "Activity",
    "text": "Який метод викликається останнім перед повним знищенням `Activity` системою або при закритті через `finish()`?",
    "options": [
      {
        "id": "a",
        "text": "`onCreate()`"
      },
      {
        "id": "b",
        "text": "`onDestroy()`"
      },
      {
        "id": "c",
        "text": "`onPause()`"
      },
      {
        "id": "d",
        "text": "`onStop()`"
      }
    ]
  },
  {
    "id": "pmd015",
    "bloom": "knowledge",
    "topic": "Fragment",
    "text": "Який метод життєвого циклу `Fragment` використовується для створення (inflate) його XML-розмітки інтерфейсу?",
    "options": [
      {
        "id": "a",
        "text": "`onDestroy()`"
      },
      {
        "id": "b",
        "text": "`onStop()`"
      },
      {
        "id": "c",
        "text": "`onCreateView()`"
      },
      {
        "id": "d",
        "text": "`onDetach()`"
      }
    ]
  },
  {
    "id": "pmd016",
    "bloom": "knowledge",
    "topic": "Service",
    "text": "Яке призначення компонента `Service` в Android?",
    "options": [
      {
        "id": "a",
        "text": "Відображення випадаючого списку"
      },
      {
        "id": "b",
        "text": "Перевірка орфографії в `EditText`"
      },
      {
        "id": "c",
        "text": "Стиснення зображень у папці `assets/`"
      },
      {
        "id": "d",
        "text": "Виконання фонових операцій без власного графічного інтерфейсу користувача"
      }
    ]
  },
  {
    "id": "pmd017",
    "bloom": "knowledge",
    "topic": "Service",
    "text": "Чим класичний `IntentService` відрізняється від звичайного `Service`?",
    "options": [
      {
        "id": "a",
        "text": "`IntentService` обробляє запити послідовно у власному робочому потоці та автоматично зупиняється після завершення роботи"
      },
      {
        "id": "b",
        "text": "`IntentService` працює лише у головному потоці UI"
      },
      {
        "id": "c",
        "text": "`Service` не може виконувати мережеві операції"
      },
      {
        "id": "d",
        "text": "Між ними немає жодної відмінності"
      }
    ]
  },
  {
    "id": "pmd018",
    "bloom": "knowledge",
    "topic": "Layouts",
    "text": "Який контейнер розмітки розташовує дочірні елементи послідовно в один рядок (горизонтально) або в один стовпчик (вертикально)?",
    "options": [
      {
        "id": "a",
        "text": "`FrameLayout`"
      },
      {
        "id": "b",
        "text": "`LinearLayout`"
      },
      {
        "id": "c",
        "text": "`TableLayout`"
      },
      {
        "id": "d",
        "text": "`ScrollView`"
      }
    ]
  },
  {
    "id": "pmd019",
    "bloom": "knowledge",
    "topic": "Layouts",
    "text": "Який контейнер розмітки дозволяє позиціонувати елементи за допомогою гнучких зв’язків (constraints) відносно інших елементів і меж екрана зі сплощеною ієрархією?",
    "options": [
      {
        "id": "a",
        "text": "`ScrollView`"
      },
      {
        "id": "b",
        "text": "`ListView`"
      },
      {
        "id": "c",
        "text": "`ConstraintLayout`"
      },
      {
        "id": "d",
        "text": "`RadioGroup`"
      }
    ]
  },
  {
    "id": "pmd020",
    "bloom": "knowledge",
    "topic": "Layouts",
    "text": "Який контейнер призначений для накладання дочірніх елементів один на одного (стопкою) або відображення одного фрагмента?",
    "options": [
      {
        "id": "a",
        "text": "`TableLayout`"
      },
      {
        "id": "b",
        "text": "`LinearLayout`"
      },
      {
        "id": "c",
        "text": "`GridLayout`"
      },
      {
        "id": "d",
        "text": "`FrameLayout`"
      }
    ]
  },
  {
    "id": "pmd021",
    "bloom": "knowledge",
    "topic": "Віджети",
    "text": "Який елемент управління використовується для введення тексту користувачем в Android?",
    "options": [
      {
        "id": "a",
        "text": "`EditText`"
      },
      {
        "id": "b",
        "text": "`TextView`"
      },
      {
        "id": "c",
        "text": "`ImageView`"
      },
      {
        "id": "d",
        "text": "`ProgressBar`"
      }
    ]
  },
  {
    "id": "pmd022",
    "bloom": "knowledge",
    "topic": "Спливаючі повідомлення",
    "text": "Чим `Snackbar` зазвичай відрізняється від `Toast`?",
    "options": [
      {
        "id": "a",
        "text": "`Snackbar` не може відображати текст"
      },
      {
        "id": "b",
        "text": "`Snackbar` підтримує дію користувача (кнопку, наприклад «Скасувати») та свайп для закриття"
      },
      {
        "id": "c",
        "text": "`Toast` працює лише без `Context`"
      },
      {
        "id": "d",
        "text": "`Snackbar` блокує весь екран як модальний діалог"
      }
    ]
  },
  {
    "id": "pmd023",
    "bloom": "knowledge",
    "topic": "Діалогові вікна",
    "text": "Який стандартний клас Android використовується для створення діалогового вікна підтвердження з кнопками «Так / Ні»?",
    "options": [
      {
        "id": "a",
        "text": "`Toast`"
      },
      {
        "id": "b",
        "text": "`SeekBar`"
      },
      {
        "id": "c",
        "text": "`AlertDialog`"
      },
      {
        "id": "d",
        "text": "`Spinner`"
      }
    ]
  },
  {
    "id": "pmd024",
    "bloom": "knowledge",
    "topic": "Списки й адаптери",
    "text": "Який сучасний компонент списків є рекомендованою заміною застарілим `ListView` та `GridView` і обов’язково використовує шаблон `ViewHolder`?",
    "options": [
      {
        "id": "a",
        "text": "`ScrollView`"
      },
      {
        "id": "b",
        "text": "`TableLayout`"
      },
      {
        "id": "c",
        "text": "`ToggleButton`"
      },
      {
        "id": "d",
        "text": "`RecyclerView`"
      }
    ]
  },
  {
    "id": "pmd025",
    "bloom": "knowledge",
    "topic": "Списки й адаптери",
    "text": "Який елемент UI відображає компактний випадаючий список для вибору одного значення?",
    "options": [
      {
        "id": "a",
        "text": "`Spinner`"
      },
      {
        "id": "b",
        "text": "`SeekBar`"
      },
      {
        "id": "c",
        "text": "`CheckBox`"
      },
      {
        "id": "d",
        "text": "`ImageView`"
      }
    ]
  },
  {
    "id": "pmd026",
    "bloom": "knowledge",
    "topic": "Передача даних",
    "text": "Який інтерфейс Android призначений для ефективної передачі складних власних об’єктів між `Activity` через `Intent`?",
    "options": [
      {
        "id": "a",
        "text": "`Runnable`"
      },
      {
        "id": "b",
        "text": "`Parcelable`"
      },
      {
        "id": "c",
        "text": "`Comparable`"
      },
      {
        "id": "d",
        "text": "`Cloneable`"
      }
    ]
  },
  {
    "id": "pmd027",
    "bloom": "knowledge",
    "topic": "Асинхронність",
    "text": "Який пакет стандартної бібліотеки Java використовується для сучасної роботи з пулами потоків (`ExecutorService`, `Future`) в Android?",
    "options": [
      {
        "id": "a",
        "text": "`java.awt.event`"
      },
      {
        "id": "b",
        "text": "`java.sql`"
      },
      {
        "id": "c",
        "text": "`java.util.concurrent`"
      },
      {
        "id": "d",
        "text": "`javax.swing`"
      }
    ]
  },
  {
    "id": "pmd028",
    "bloom": "knowledge",
    "topic": "SQLite",
    "text": "Що таке SQLite в екосистемі Android?",
    "options": [
      {
        "id": "a",
        "text": "Хмарний сервер від Google"
      },
      {
        "id": "b",
        "text": "Бібліотека для анімації зображень"
      },
      {
        "id": "c",
        "text": "Інструмент для компіляції XML-розмітки"
      },
      {
        "id": "d",
        "text": "Вбудована легковага реляційна СУБД для локального зберігання структурованих даних на пристрої"
      }
    ]
  },
  {
    "id": "pmd029",
    "bloom": "knowledge",
    "topic": "Мережа та REST",
    "text": "Який формат обміну даними є найпоширенішим у сучасних REST API для мобільних додатків?",
    "options": [
      {
        "id": "a",
        "text": "JSON"
      },
      {
        "id": "b",
        "text": "BMP"
      },
      {
        "id": "c",
        "text": "PDF"
      },
      {
        "id": "d",
        "text": "MIDI"
      }
    ]
  },
  {
    "id": "pmd030",
    "bloom": "knowledge",
    "topic": "Retrofit і Gson",
    "text": "Яка основна роль бібліотеки Gson (у зв’язці з Retrofit)?",
    "options": [
      {
        "id": "a",
        "text": "Малювання графіків на `Canvas`"
      },
      {
        "id": "b",
        "text": "Автоматична серіалізація та десеріалізація об’єктів Java/Kotlin у JSON і навпаки"
      },
      {
        "id": "c",
        "text": "Управління життєвим циклом `Activity`"
      },
      {
        "id": "d",
        "text": "Компіляція APK-файлу"
      }
    ]
  },
  {
    "id": "pmd031",
    "bloom": "knowledge",
    "topic": "Retrofit",
    "text": "Яка бібліотека використовується в Android для декларативного опису HTTP/REST API-запитів через Java/Kotlin-інтерфейс з анотаціями (`@GET`, `@POST`)?",
    "options": [
      {
        "id": "a",
        "text": "SQLiteOpenHelper"
      },
      {
        "id": "b",
        "text": "MediaController"
      },
      {
        "id": "c",
        "text": "Retrofit"
      },
      {
        "id": "d",
        "text": "Espresso"
      }
    ]
  },
  {
    "id": "pmd032",
    "bloom": "knowledge",
    "topic": "Мультимедіа",
    "text": "Який клас Android надає готову панель елементів керування відтворенням (Play, Pause, перемотування) для відео або аудіо?",
    "options": [
      {
        "id": "a",
        "text": "`LayoutParams`"
      },
      {
        "id": "b",
        "text": "`IntentFilter`"
      },
      {
        "id": "c",
        "text": "`ArrayAdapter`"
      },
      {
        "id": "d",
        "text": "`MediaController`"
      }
    ]
  },
  {
    "id": "pmd033",
    "bloom": "knowledge",
    "topic": "Тестування",
    "text": "Який фреймворк використовується в Android для написання інструментальних UI-тестів, що взаємодіють із кнопками та полями на екрані?",
    "options": [
      {
        "id": "a",
        "text": "Espresso"
      },
      {
        "id": "b",
        "text": "Gson"
      },
      {
        "id": "c",
        "text": "Retrofit"
      },
      {
        "id": "d",
        "text": "Material Components"
      }
    ]
  },
  {
    "id": "pmd034",
    "bloom": "knowledge",
    "topic": "Material Design",
    "text": "Що таке Material Design?",
    "options": [
      {
        "id": "a",
        "text": "Мова програмування для баз даних"
      },
      {
        "id": "b",
        "text": "Дизайн-система Google із набором принципів, компонентів, анімацій і рекомендацій для створення узгодженого інтерфейсу"
      },
      {
        "id": "c",
        "text": "Протокол передачі відеопотоку"
      },
      {
        "id": "d",
        "text": "Тип шифрування файлів у Linux"
      }
    ]
  },
  {
    "id": "pmd035",
    "bloom": "understanding",
    "topic": "Одиниці вимірювання",
    "text": "Чому для задання відступів і розмірів елементів інтерфейсу в Android використовують `dp` замість звичайних пікселів `px`?",
    "options": [
      {
        "id": "a",
        "text": "Тому що `px` не підтримується в XML-файлах"
      },
      {
        "id": "b",
        "text": "Тому що `dp` зменшує розмір APK вдвічі"
      },
      {
        "id": "c",
        "text": "Тому що `dp` автоматично масштабується залежно від щільності екрана (dpi), забезпечуючи приблизно однаковий фізичний розмір на різних пристроях"
      },
      {
        "id": "d",
        "text": "Тому що `px` працює лише в альбомній орієнтації"
      }
    ]
  },
  {
    "id": "pmd036",
    "bloom": "understanding",
    "topic": "Одиниці вимірювання",
    "text": "Чому для шрифтів рекомендують саме `sp`, а не `dp`?",
    "options": [
      {
        "id": "a",
        "text": "Бо `dp` не підтримує кирилицю"
      },
      {
        "id": "b",
        "text": "Бо `sp` автоматично робить текст жирним"
      },
      {
        "id": "c",
        "text": "Бо `sp` працює лише на планшетах"
      },
      {
        "id": "d",
        "text": "Бо `sp` додатково враховує налаштування масштабу шрифту, обрані користувачем у системі (доступність / accessibility)"
      }
    ]
  },
  {
    "id": "pmd037",
    "bloom": "understanding",
    "topic": "Ресурси Android",
    "text": "Чому текстові рядки інтерфейсу слід виносити в `res/values/strings.xml`, а не записувати жорстко (hardcode) у XML або Java-коді?",
    "options": [
      {
        "id": "a",
        "text": "Це спрощує локалізацію на різні мови, централізоване редагування та повторне використання текстів"
      },
      {
        "id": "b",
        "text": "Тому що Java не підтримує тип `String`"
      },
      {
        "id": "c",
        "text": "Це прискорює завантаження відео з Інтернету"
      },
      {
        "id": "d",
        "text": "Без `strings.xml` неможливо запустити `SQLite`"
      }
    ]
  },
  {
    "id": "pmd038",
    "bloom": "understanding",
    "topic": "Activity та життєвий цикл",
    "text": "Яка різниця між станами `Activity`, коли викликається `onPause()` проти `onStop()`?",
    "options": [
      {
        "id": "a",
        "text": "`onStop()` завжди викликається перед `onCreate()`"
      },
      {
        "id": "b",
        "text": "`onPause()` викликається, коли `Activity` частково перекрита (втратила фокус, але ще може бути видимою), а `onStop()` — коли вона повністю прихована від користувача"
      },
      {
        "id": "c",
        "text": "`onPause()` знищує процес додатка назавжди"
      },
      {
        "id": "d",
        "text": "Між ними немає жодної різниці"
      }
    ]
  },
  {
    "id": "pmd039",
    "bloom": "understanding",
    "topic": "Activity та життєвий цикл",
    "text": "Чому під час повороту екрана (зміна конфігурації) Android за замовчуванням знищує та створює `Activity` заново?",
    "options": [
      {
        "id": "a",
        "text": "Через помилку в ядрі Linux"
      },
      {
        "id": "b",
        "text": "Щоб очистити пам’ять SD-карти"
      },
      {
        "id": "c",
        "text": "Щоб автоматично підвантажити ресурси (розмітку, розміри, зображення), відповідні новій орієнтації/конфігурації екрана"
      },
      {
        "id": "d",
        "text": "Щоб вийти з облікового запису користувача"
      }
    ]
  },
  {
    "id": "pmd040",
    "bloom": "understanding",
    "topic": "Fragment vs Activity",
    "text": "У чому головна архітектурна відмінність між `Fragment` і `Activity`?",
    "options": [
      {
        "id": "a",
        "text": "`Activity` може існувати лише всередині `Fragment`"
      },
      {
        "id": "b",
        "text": "`Fragment` не має власного життєвого циклу"
      },
      {
        "id": "c",
        "text": "`Activity` не може відображати XML-розмітку"
      },
      {
        "id": "d",
        "text": "`Fragment` є модульним повторно використовуваним фрагментом інтерфейсу, який існує лише всередині `Activity` і залежить від її життєвого циклу"
      }
    ]
  },
  {
    "id": "pmd041",
    "bloom": "understanding",
    "topic": "Intent",
    "text": "Чим явний (explicit) `Intent` відрізняється від неявного (implicit) `Intent`?",
    "options": [
      {
        "id": "a",
        "text": "Явний вказує точний клас компонента для запуску (зазвичай усередині свого додатка), а неявний описує дію (`ACTION_VIEW`, `ACTION_SEND`), і система сама підбирає відповідний додаток"
      },
      {
        "id": "b",
        "text": "Явний не може передавати дані через `putExtra`"
      },
      {
        "id": "c",
        "text": "Неявний працює лише без Інтернету"
      },
      {
        "id": "d",
        "text": "Неявний використовується тільки для `SQLite`"
      }
    ]
  },
  {
    "id": "pmd042",
    "bloom": "understanding",
    "topic": "Layouts",
    "text": "Чому глибоке вкладення `LinearLayout` (один всередині іншого) погіршує продуктивність інтерфейсу?",
    "options": [
      {
        "id": "a",
        "text": "Бо `LinearLayout` не підтримує кнопки"
      },
      {
        "id": "b",
        "text": "Бо це призводить до багаторазових циклів вимірювання (measure/layout), особливо з `layout_weight`, тоді як плоский `ConstraintLayout` ефективніший"
      },
      {
        "id": "c",
        "text": "Бо вкладені контейнери автоматично вимикають звук"
      },
      {
        "id": "d",
        "text": "Бо `LinearLayout` видаляє текст із `TextView`"
      }
    ]
  },
  {
    "id": "pmd043",
    "bloom": "understanding",
    "topic": "LinearLayout vs RelativeLayout",
    "text": "Яка принципова відмінність між `LinearLayout` і `RelativeLayout`?",
    "options": [
      {
        "id": "a",
        "text": "`RelativeLayout` підтримує лише один дочірній елемент"
      },
      {
        "id": "b",
        "text": "`LinearLayout` не дозволяє задавати `padding`"
      },
      {
        "id": "c",
        "text": "`LinearLayout` вибудовує елементи строго в одну лінію (рядок або стовпчик), а `RelativeLayout` позиціонує елементи відносно батьківського контейнера або один одного"
      },
      {
        "id": "d",
        "text": "Між ними немає різниці"
      }
    ]
  },
  {
    "id": "pmd044",
    "bloom": "understanding",
    "topic": "GridLayout vs TableLayout",
    "text": "Чим `GridLayout` гнучкіший за класичний `TableLayout`?",
    "options": [
      {
        "id": "a",
        "text": "`TableLayout` не може відображати текст"
      },
      {
        "id": "b",
        "text": "`GridLayout` працює лише для зображень"
      },
      {
        "id": "c",
        "text": "`TableLayout` автоматично підключається до REST API"
      },
      {
        "id": "d",
        "text": "`GridLayout` не вимагає обгортати кожен рядок у `TableRow` і зручно підтримує об’єднання як стовпців, так і рядків (`layout_rowSpan`, `layout_columnSpan`)"
      }
    ]
  },
  {
    "id": "pmd045",
    "bloom": "understanding",
    "topic": "ScrollView",
    "text": "Чому в `ScrollView` дозволяється розміщувати лише одного прямого дочірнього елемента (зазвичай контейнер `LinearLayout` чи `ConstraintLayout`)?",
    "options": [
      {
        "id": "a",
        "text": "Бо `ScrollView` призначений для вертикальної прокрутки єдиного контейнера вмісту, який уже всередині містить потрібну кількість віджетів"
      },
      {
        "id": "b",
        "text": "Бо на екрані телефону може бути лише одна кнопка"
      },
      {
        "id": "c",
        "text": "Бо `ScrollView` не підтримує прокрутку тексту"
      },
      {
        "id": "d",
        "text": "Бо інші елементи автоматично видаляються компілятором"
      }
    ]
  },
  {
    "id": "pmd046",
    "bloom": "understanding",
    "topic": "gravity vs layout_gravity",
    "text": "У чому різниця між атрибутами `android:gravity` та `android:layout_gravity`?",
    "options": [
      {
        "id": "a",
        "text": "`layout_gravity` працює лише для шрифтів"
      },
      {
        "id": "b",
        "text": "`gravity` вирівнює вміст усередині самого елемента (наприклад, текст у `TextView`), а `layout_gravity` — положення самого елемента всередині батьківського контейнера"
      },
      {
        "id": "c",
        "text": "`gravity` задає колір фону"
      },
      {
        "id": "d",
        "text": "Це два ідентичні синоніми"
      }
    ]
  },
  {
    "id": "pmd047",
    "bloom": "understanding",
    "topic": "ViewHolder",
    "text": "Яку проблему продуктивності вирішує шаблон `ViewHolder` у `RecyclerView`?",
    "options": [
      {
        "id": "a",
        "text": "Шифрує вміст списку алгоритмом AES"
      },
      {
        "id": "b",
        "text": "Зберігає список автоматично в хмарі"
      },
      {
        "id": "c",
        "text": "Уникає дорогого повторного виклику `findViewById()` при прокручуванні списку, кешуючи посилання на дочірні `View` елемента"
      },
      {
        "id": "d",
        "text": "Видаляє всі елементи поза екраном назавжди"
      }
    ]
  },
  {
    "id": "pmd048",
    "bloom": "understanding",
    "topic": "RecyclerView",
    "text": "Чому `RecyclerView` ефективно відображає списки на тисячі елементів?",
    "options": [
      {
        "id": "a",
        "text": "Бо завантажує одразу всі 10 000 елементів у пам’ять екрана"
      },
      {
        "id": "b",
        "text": "Бо не підтримує зображення в елементах"
      },
      {
        "id": "c",
        "text": "Бо вимикає анімацію прокрутки"
      },
      {
        "id": "d",
        "text": "Бо створює лише обмежену кількість `View` для видимої частини екрана і перевикористовує їх при прокрутці (recycling)"
      }
    ]
  },
  {
    "id": "pmd049",
    "bloom": "understanding",
    "topic": "Багатопоточність",
    "text": "Чому в Android заборонено виконувати мережеві запити або тривалу роботу з БД у головному (UI) потоці?",
    "options": [
      {
        "id": "a",
        "text": "Це блокує малювання кадрів і обробку натискань, спричиняючи «зависання» інтерфейсу та помилку ANR (Application Not Responding) / `NetworkOnMainThreadException`"
      },
      {
        "id": "b",
        "text": "Бо головний потік не має доступу до пам’яті"
      },
      {
        "id": "c",
        "text": "Бо HTTP працює лише у вихідні дні"
      },
      {
        "id": "d",
        "text": "Бо UI-потік не підтримує тип даних `int`"
      }
    ]
  },
  {
    "id": "pmd050",
    "bloom": "understanding",
    "topic": "Багатопоточність",
    "text": "Чому оновлювати елементи інтерфейсу (`TextView.setText(...)` тощо) потрібно саме з головного (UI) потоку?",
    "options": [
      {
        "id": "a",
        "text": "Бо фоновий потік не бачить XML-файли"
      },
      {
        "id": "b",
        "text": "Бо стандартний набір інструментів Android UI не є потокобезпечним (not thread-safe), і зміна `View` з фонового потоку викликає помилки або стан гонитви"
      },
      {
        "id": "c",
        "text": "Бо `TextView` працює лише після перезавантаження телефону"
      },
      {
        "id": "d",
        "text": "Бо фонові потоки не підтримують рядки"
      }
    ]
  },
  {
    "id": "pmd051",
    "bloom": "understanding",
    "topic": "AsyncTask",
    "text": "Чому клас `AsyncTask` вважається застарілим (deprecated) у сучасній Android-розробці?",
    "options": [
      {
        "id": "a",
        "text": "Тому що він не вмів працювати у фоновому потоці"
      },
      {
        "id": "b",
        "text": "Тому що він працював лише на iOS"
      },
      {
        "id": "c",
        "text": "Через ризик витоків пам’яті при зміні конфігурації (повороті екрана), відсутність зручної обробки помилок та проблеми зі скасуванням задач"
      },
      {
        "id": "d",
        "text": "Тому що він підтримував лише SQLite"
      }
    ]
  },
  {
    "id": "pmd052",
    "bloom": "understanding",
    "topic": "REST API",
    "text": "У чому різниця між асинхронним викликом `enqueue()` та синхронним `execute()` у бібліотеці Retrofit?",
    "options": [
      {
        "id": "a",
        "text": "`execute()` працює лише для зображень"
      },
      {
        "id": "b",
        "text": "`enqueue()` не підтримує JSON"
      },
      {
        "id": "c",
        "text": "Між ними немає відмінності"
      },
      {
        "id": "d",
        "text": "`enqueue()` виконує запит у фоновому потоці й повертає результат через callback у головний потік, а `execute()` блокує поточний потік до отримання відповіді"
      }
    ]
  },
  {
    "id": "pmd053",
    "bloom": "understanding",
    "topic": "Parcelable vs Serializable",
    "text": "Чому в Android для передачі об’єктів між `Activity` зазвичай надають перевагу `Parcelable` перед стандартним Java `Serializable`?",
    "options": [
      {
        "id": "a",
        "text": "Бо `Parcelable` спеціально спроєктований для Android, не використовує повільну рефлексію Java і створює значно менше навантаження на пам’ять/GC"
      },
      {
        "id": "b",
        "text": "Бо `Serializable` не підтримує числа"
      },
      {
        "id": "c",
        "text": "Бо `Parcelable` працює лише без `Intent`"
      },
      {
        "id": "d",
        "text": "Бо `Serializable` заборонений у AndroidManifest"
      }
    ]
  },
  {
    "id": "pmd054",
    "bloom": "understanding",
    "topic": "Стилі і теми",
    "text": "У чому відмінність між стилем (`style`) і темою (`theme`) в Android?",
    "options": [
      {
        "id": "a",
        "text": "Тема не може задавати кольори"
      },
      {
        "id": "b",
        "text": "Стиль застосовується до окремого `View` (наприклад, кнопки), а тема — до всієї `Activity` або всього додатка загалом"
      },
      {
        "id": "c",
        "text": "Стиль працює лише для шрифтів у браузері"
      },
      {
        "id": "d",
        "text": "Це повні синоніми без жодної різниці"
      }
    ]
  },
  {
    "id": "pmd055",
    "bloom": "understanding",
    "topic": "Фрагменти",
    "text": "Чому для взаємодії між двома фрагментами на одному екрані рекомендується обмінюватися подіями через спільну `Activity` / спільну модель (а не жорсткими прямими посиланнями)?",
    "options": [
      {
        "id": "a",
        "text": "Бо два фрагменти не можуть існувати в одній `Activity`"
      },
      {
        "id": "b",
        "text": "Бо фрагменти не мають доступу до пам’яті"
      },
      {
        "id": "c",
        "text": "Це зменшує зв’язаність (coupling), робить фрагменти повторно використовуваними на різних екранах (портрет/альбом) і спрощує тестування"
      },
      {
        "id": "d",
        "text": "Бо прямі посилання заборонені в XML"
      }
    ]
  },
  {
    "id": "pmd056",
    "bloom": "understanding",
    "topic": "Доступність і адаптивність",
    "text": "Як `Android` допомагає підтримувати різне компонування екрана для портретної та альбомної орієнтації без складних `if/else` у коді?",
    "options": [
      {
        "id": "a",
        "text": "Через створення двох окремих APK-файлів"
      },
      {
        "id": "b",
        "text": "Через вимкнення `Activity`"
      },
      {
        "id": "c",
        "text": "Через копіювання `AndroidManifest.xml`"
      },
      {
        "id": "d",
        "text": "Через кваліфікатори папок ресурсів, наприклад `res/layout/` та `res/layout-land/` з однаковим іменем XML-файлу"
      }
    ]
  },
  {
    "id": "pmd057",
    "bloom": "understanding",
    "topic": "SQLite",
    "text": "Коли для локального збереження даних в Android варто обрати SQLite замість `SharedPreferences`?",
    "options": [
      {
        "id": "a",
        "text": "Коли потрібно зберігати великі обсяги структурованих, реляційно пов’язаних даних із підтримкою складних запитів, фільтрації та сортування"
      },
      {
        "id": "b",
        "text": "Коли потрібно зберегти один булевий прапорець «темна тема увімкнена»"
      },
      {
        "id": "c",
        "text": "Коли додаток взагалі не працює з даними"
      },
      {
        "id": "d",
        "text": "Коли потрібно відтворити аудіофайл"
      }
    ]
  },
  {
    "id": "pmd058",
    "bloom": "understanding",
    "topic": "Анімація",
    "text": "Яку роль виконує інтерполятор (`Interpolator`) у Tween-анімації Android?",
    "options": [
      {
        "id": "a",
        "text": "Зберігає зображення у папку `assets/`"
      },
      {
        "id": "b",
        "text": "Визначає закон зміни швидкості анімації в часі (рівномірно, з прискоренням, уповільненням, відскоком тощо)"
      },
      {
        "id": "c",
        "text": "Виконує HTTP-запит до сервера"
      },
      {
        "id": "d",
        "text": "Перевіряє синтаксис Java-коду"
      }
    ]
  },
  {
    "id": "pmd059",
    "bloom": "understanding",
    "topic": "Меню",
    "text": "Яку функцію виконує метод `onOptionsItemSelected(MenuItem item)` в `Activity`?",
    "options": [
      {
        "id": "a",
        "text": "Створює нову таблицю SQLite"
      },
      {
        "id": "b",
        "text": "Зберігає файли в зовнішнє сховище"
      },
      {
        "id": "c",
        "text": "Обробляє натискання користувача на конкретний пункт меню у верхній панелі дій (ActionBar/Toolbar)"
      },
      {
        "id": "d",
        "text": "Запускає юніт-тести JUnit"
      }
    ]
  },
  {
    "id": "pmd060",
    "bloom": "understanding",
    "topic": "WebView",
    "text": "У яких випадках доречно використовувати `WebView` у мобільному додатку?",
    "options": [
      {
        "id": "a",
        "text": "Для створення всіх кнопок замість `Button`"
      },
      {
        "id": "b",
        "text": "Для заміни локальної бази даних SQLite"
      },
      {
        "id": "c",
        "text": "Для прискорення роботи `RecyclerView`"
      },
      {
        "id": "d",
        "text": "Коли потрібно вбудувати відображення локального або зовнішнього вебконтенту (наприклад, сторінки умов використання, HTML-звіту) без переходу в зовнішній браузер"
      }
    ]
  },
  {
    "id": "pmd061",
    "bloom": "understanding",
    "topic": "AndroidManifest.xml",
    "text": "Що станеться, якщо створити новий клас `Activity`, але забути зареєструвати його в `AndroidManifest.xml` і спробувати запустити через `Intent`?",
    "options": [
      {
        "id": "a",
        "text": "Система викине виняток `ActivityNotFoundException` під час виконання"
      },
      {
        "id": "b",
        "text": "Android автоматично додасть її до `strings.xml`"
      },
      {
        "id": "c",
        "text": "Додаток запуститься без помилок і покаже порожній екран"
      },
      {
        "id": "d",
        "text": "Станеться автоматичне перевстановлення Android Studio"
      }
    ]
  },
  {
    "id": "pmd062",
    "bloom": "understanding",
    "topic": "Android SDK",
    "text": "Навіщо в Android Studio використовується емулятор (AVD — Android Virtual Device)?",
    "options": [
      {
        "id": "a",
        "text": "Для заміни системи контролю версій Git"
      },
      {
        "id": "b",
        "text": "Для запуску, тестування та налагодження додатків на віртуальних пристроях із різними розмірами екрана та версіями API без потреби мати всі фізичні смартфони"
      },
      {
        "id": "c",
        "text": "Для публікації додатка одразу в Google Play"
      },
      {
        "id": "d",
        "text": "Для конвертації Java у C++"
      }
    ]
  },
  {
    "id": "pmd063",
    "bloom": "understanding",
    "topic": "Тестування",
    "text": "Чим локальні модульні тести (JUnit) відрізняються від інструментальних тестів (Espresso)?",
    "options": [
      {
        "id": "a",
        "text": "JUnit тестують лише колір кнопок"
      },
      {
        "id": "b",
        "text": "Espresso не може запускатися на емуляторі"
      },
      {
        "id": "c",
        "text": "JUnit швидко виконуються на локальній JVM і перевіряють бізнес-логіку без UI, а Espresso запускаються на реальному пристрої/емуляторі та тестують взаємодію з інтерфейсом"
      },
      {
        "id": "d",
        "text": "Обидва типи тестів ідентичні"
      }
    ]
  },
  {
    "id": "pmd064",
    "bloom": "understanding",
    "topic": "Статичний аналіз",
    "text": "Яку користь приносить використання інструмента `Android Lint` у процесі розробки?",
    "options": [
      {
        "id": "a",
        "text": "Запускає сервер баз даних"
      },
      {
        "id": "b",
        "text": "Створює дизайн іконок"
      },
      {
        "id": "c",
        "text": "Видаляє всі коментарі з коду"
      },
      {
        "id": "d",
        "text": "Автоматично виявляє потенційні помилки, проблеми продуктивності, доступності, застарілі API та невикористані ресурси ще до запуску додатка"
      }
    ]
  },
  {
    "id": "pmd065",
    "bloom": "understanding",
    "topic": "Файлове сховище",
    "text": "Чим внутрішнє сховище додатка (internal storage) відрізняється від зовнішнього (external storage)?",
    "options": [
      {
        "id": "a",
        "text": "Внутрішнє сховище за замовчуванням приватне для конкретного додатка й автоматично видаляється при його деінсталяції"
      },
      {
        "id": "b",
        "text": "У внутрішньому сховищі не можна зберігати файли JSON"
      },
      {
        "id": "c",
        "text": "Зовнішнє сховище доступне лише для коду на Kotlin"
      },
      {
        "id": "d",
        "text": "Внутрішнє сховище розташоване в хмарі"
      }
    ]
  },
  {
    "id": "pmd066",
    "bloom": "understanding",
    "topic": "Мультимедіа",
    "text": "Чому після завершення роботи з `MediaPlayer` важливо викликати метод `release()`?",
    "options": [
      {
        "id": "a",
        "text": "Щоб зберегти аудіофайл у `strings.xml`"
      },
      {
        "id": "b",
        "text": "Щоб звільнити апаратні й системні ресурси (кодеки, аудіобуфери, пам’ять) та уникнути витоків і конфліктів відтворення"
      },
      {
        "id": "c",
        "text": "Щоб зменшити яскравість екрана"
      },
      {
        "id": "d",
        "text": "Щоб оновити версію Retrofit"
      }
    ]
  },
  {
    "id": "pmd067",
    "bloom": "understanding",
    "topic": "Зображення з assets",
    "text": "Чим папка `assets/` відрізняється від `res/drawable/`?",
    "options": [
      {
        "id": "a",
        "text": "У `assets/` заборонено зберігати зображення"
      },
      {
        "id": "b",
        "text": "`res/drawable/` не підтримує PNG"
      },
      {
        "id": "c",
        "text": "У `assets/` файли зберігаються з оригінальною структурою підпапок і доступні за ім’ям через `AssetManager`, без автоматичної генерації `R.drawable.*` та адаптації під щільність екрана"
      },
      {
        "id": "d",
        "text": "Файли в `assets/` автоматично перекладаються на всі мови"
      }
    ]
  },
  {
    "id": "pmd068",
    "bloom": "understanding",
    "topic": "Git у мобільній розробці",
    "text": "Чому при командній розробці Android-проєкту папку `build/` та локальний файл `local.properties` додають до `.gitignore`?",
    "options": [
      {
        "id": "a",
        "text": "Бо Git не підтримує бінарні файли"
      },
      {
        "id": "b",
        "text": "Бо інакше не скомпілюється `MainActivity.java`"
      },
      {
        "id": "c",
        "text": "Бо Google Play блокує проєкти з Git"
      },
      {
        "id": "d",
        "text": "Бо `build/` містить згенеровані артефакти збірки, а `local.properties` — індивідуальний шлях до SDK на комп’ютері кожного розробника"
      }
    ]
  },
  {
    "id": "pmd069",
    "bloom": "application",
    "topic": "ЛР1: Android Studio",
    "text": "Ви хочете протестувати додаток на екрані маленького смартфона й великого планшета на різних версіях Android API, але маєте лише один ноутбук. Що слід налаштувати в Android Studio?",
    "options": [
      {
        "id": "a",
        "text": "Створити кілька віртуальних пристроїв у Device Manager (AVD) з різними діагоналями та рівнями API"
      },
      {
        "id": "b",
        "text": "Перевстановити ОС Windows"
      },
      {
        "id": "c",
        "text": "Змінити назву пакета в `build.gradle`"
      },
      {
        "id": "d",
        "text": "Видалити папку `res/layout/`"
      }
    ]
  },
  {
    "id": "pmd070",
    "bloom": "application",
    "topic": "ЛР2: Проєкт Android",
    "text": "Вам потрібно додати до додатку залежність бібліотеки Retrofit. У якому файлі проєкту це робиться в стандартному Android Studio проєкті?",
    "options": [
      {
        "id": "a",
        "text": "У `res/values/strings.xml`"
      },
      {
        "id": "b",
        "text": "У файлі `build.gradle` (або `build.gradle.kts`) модуля `app` у блоці `dependencies`"
      },
      {
        "id": "c",
        "text": "У `AndroidManifest.xml` у тезі `<activity>`"
      },
      {
        "id": "d",
        "text": "У `MainActivity.java`"
      }
    ]
  },
  {
    "id": "pmd071",
    "bloom": "application",
    "topic": "ЛР2: Дозволи",
    "text": "Додаток виконує запити до REST API через Інтернет, але відразу падає через відсутність дозволу мережі. Який рядок потрібно додати в `AndroidManifest.xml`?",
    "options": [
      {
        "id": "a",
        "text": "`<uses-permission android:name=\"android.permission.CAMERA\" />`"
      },
      {
        "id": "b",
        "text": "`<uses-permission android:name=\"android.permission.SEND_SMS\" />`"
      },
      {
        "id": "c",
        "text": "`<uses-permission android:name=\"android.permission.INTERNET\" />`"
      },
      {
        "id": "d",
        "text": "`<uses-permission android:name=\"android.permission.VIBRATE\" />`"
      }
    ]
  },
  {
    "id": "pmd072",
    "bloom": "application",
    "topic": "ЛР3: Інтерфейс",
    "text": "У методі `onCreate()` `Activity` потрібно отримати посилання на кнопку `Button` з ID `@+id/btnSubmit`, оголошену в XML-розмітці. Який виклик є правильним (без ViewBinding)?",
    "options": [
      {
        "id": "a",
        "text": "`Button btn = new Button(R.id.btnSubmit);`"
      },
      {
        "id": "b",
        "text": "`Button btn = findViewById(R.layout.activity_main);`"
      },
      {
        "id": "c",
        "text": "`Button btn = getString(R.id.btnSubmit);`"
      },
      {
        "id": "d",
        "text": "`Button btn = findViewById(R.id.btnSubmit);` (після `setContentView(...)`)"
      }
    ]
  },
  {
    "id": "pmd073",
    "bloom": "application",
    "topic": "ЛР3: Відступи",
    "text": "Потрібно зробити так, щоб текст усередині кнопки не торкався її меж (внутрішній відступ), а сама кнопка відсунулася від сусіднього елемента (зовнішній відступ). Які атрибути задати?",
    "options": [
      {
        "id": "a",
        "text": "`android:padding` для внутрішнього і `android:layout_margin` для зовнішнього"
      },
      {
        "id": "b",
        "text": "`android:layout_margin` для внутрішнього і `android:padding` для зовнішнього"
      },
      {
        "id": "c",
        "text": "`android:textSize` для обох"
      },
      {
        "id": "d",
        "text": "`android:orientation` для обох"
      }
    ]
  },
  {
    "id": "pmd074",
    "bloom": "application",
    "topic": "ЛР3: Розміри",
    "text": "Ви хочете, щоб `TextView` розтягнувся на всю доступну ширину батьківського контейнера, але по висоті займав лише стільки місця, скільки потрібно його тексту. Які значення обрати?",
    "options": [
      {
        "id": "a",
        "text": "`layout_width=\"wrap_content\"`, `layout_height=\"match_parent\"`"
      },
      {
        "id": "b",
        "text": "`layout_width=\"match_parent\"`, `layout_height=\"wrap_content\"`"
      },
      {
        "id": "c",
        "text": "`layout_width=\"0px\"`, `layout_height=\"0px\"`"
      },
      {
        "id": "d",
        "text": "`layout_width=\"1000dp\"`, `layout_height=\"1000dp\"`"
      }
    ]
  },
  {
    "id": "pmd075",
    "bloom": "application",
    "topic": "ЛР4: Обробка подій",
    "text": "Який слухач подій слід прикріпити до `Button`, щоб виконати код при звичайному натисканні користувачем?",
    "options": [
      {
        "id": "a",
        "text": "`button.setOnCheckedChangeListener(...)`"
      },
      {
        "id": "b",
        "text": "`button.setOnSeekBarChangeListener(...)`"
      },
      {
        "id": "c",
        "text": "`button.setOnClickListener(...)`"
      },
      {
        "id": "d",
        "text": "`button.setOnItemSelectedListener(...)`"
      }
    ]
  },
  {
    "id": "pmd076",
    "bloom": "application",
    "topic": "ЛР4: Обробка подій",
    "text": "Вам потрібно реагувати на перемикання прапорця `CheckBox` або `ToggleButton` і знати, чи він увімкнений (`isChecked`). Який слухач підходить?",
    "options": [
      {
        "id": "a",
        "text": "`setOnLongClickListener`"
      },
      {
        "id": "b",
        "text": "`setOnTouchListener`"
      },
      {
        "id": "c",
        "text": "`setOnScrollChangeListener`"
      },
      {
        "id": "d",
        "text": "`setOnCheckedChangeListener`"
      }
    ]
  },
  {
    "id": "pmd077",
    "bloom": "application",
    "topic": "ЛР4: Intent та передача даних",
    "text": "Щоб передати рядок `userName` із `MainActivity` у `ProfileActivity` через явний `Intent`, яку пару методів потрібно використати?",
    "options": [
      {
        "id": "a",
        "text": "`intent.putExtra(\"user_name\", userName)` і в цільовій `Activity` — `getIntent().getStringExtra(\"user_name\")`"
      },
      {
        "id": "b",
        "text": "`intent.setTitle(userName)` і `getTitle()`"
      },
      {
        "id": "c",
        "text": "`Toast.makeText(...)` і `findViewById(...)`"
      },
      {
        "id": "d",
        "text": "`setContentView(userName)` і `finish()`"
      }
    ]
  },
  {
    "id": "pmd078",
    "bloom": "application",
    "topic": "ЛР5: LinearLayout",
    "text": "У горизонтальному `LinearLayout` потрібно розмістити дві кнопки так, щоб перша займала 1/3 ширини, а друга — 2/3 ширини екрана. Як це налаштувати?",
    "options": [
      {
        "id": "a",
        "text": "Обох задати `layout_width=\"match_parent\"` без `layout_weight`"
      },
      {
        "id": "b",
        "text": "Обох задати `layout_width=\"0dp\"`, а `layout_weight=\"1\"` для першої і `layout_weight=\"2\"` для другої"
      },
      {
        "id": "c",
        "text": "Задати `android:orientation=\"vertical\"`"
      },
      {
        "id": "d",
        "text": "Використати `android:textSize=\"33sp\"`"
      }
    ]
  },
  {
    "id": "pmd079",
    "bloom": "application",
    "topic": "ЛР5: ConstraintLayout",
    "text": "У `ConstraintLayout` кнопка після запуску додатка завжди «прилипає» у лівий верхній кут `(0, 0)`, хоча в редакторі ви перетягнули її в центр. Яка найімовірніша причина?",
    "options": [
      {
        "id": "a",
        "text": "У `build.gradle` не підключено Gson"
      },
      {
        "id": "b",
        "text": "Не задано `android:textColor`"
      },
      {
        "id": "c",
        "text": "Для кнопки не задано обмеження (`constraints`) по горизонталі та вертикалі — додано лише позицію редактора (`tools:layout_editor_absolute*`)"
      },
      {
        "id": "d",
        "text": "Для кнопки задано `match_parent`"
      }
    ]
  },
  {
    "id": "pmd080",
    "bloom": "application",
    "topic": "ЛР5: ScrollView",
    "text": "На екрані форми реєстрації 12 полів введення, і на невеликих телефонах нижня кнопка «Зареєструватися» не поміщається. Яке найпростіше правильне рішення?",
    "options": [
      {
        "id": "a",
        "text": "Зменшити розмір шрифту всіх полів до `4sp`"
      },
      {
        "id": "b",
        "text": "Видалити половину полів форми"
      },
      {
        "id": "c",
        "text": "Замінити `EditText` на `ImageView`"
      },
      {
        "id": "d",
        "text": "Обгорнути контейнер форми (наприклад, вертикальний `LinearLayout`) у `ScrollView`"
      }
    ]
  },
  {
    "id": "pmd081",
    "bloom": "application",
    "topic": "ЛР6: RecyclerView",
    "text": "Ви створили `RecyclerView`, підключили `Adapter` з непорожнім списком даних, але екран залишається порожнім. Який обов’язковий компонент, найімовірніше, забули встановити?",
    "options": [
      {
        "id": "a",
        "text": "`recyclerView.setLayoutManager(...)` (наприклад, `new LinearLayoutManager(this)`)"
      },
      {
        "id": "b",
        "text": "`Toast.makeText(...)`"
      },
      {
        "id": "c",
        "text": "`MediaController`"
      },
      {
        "id": "d",
        "text": "`SQLiteDatabase`"
      }
    ]
  },
  {
    "id": "pmd082",
    "bloom": "application",
    "topic": "ЛР6: Adapter",
    "text": "Який метод `RecyclerView.Adapter` визначає загальну кількість елементів у списку?",
    "options": [
      {
        "id": "a",
        "text": "`onCreateViewHolder()`"
      },
      {
        "id": "b",
        "text": "`getItemCount()`"
      },
      {
        "id": "c",
        "text": "`onBindViewHolder()`"
      },
      {
        "id": "d",
        "text": "`notifyItemRemoved()`"
      }
    ]
  },
  {
    "id": "pmd083",
    "bloom": "application",
    "topic": "ЛР6: Adapter",
    "text": "Після додавання нового елемента в колекцію даних `RecyclerView` потрібно оновити інтерфейс списку. Який підхід є найбільш ефективним?",
    "options": [
      {
        "id": "a",
        "text": "Перезапустити всю `Activity` через `recreate()`"
      },
      {
        "id": "b",
        "text": "Очистити `strings.xml`"
      },
      {
        "id": "c",
        "text": "Викликати `adapter.notifyItemInserted(position)` (або `DiffUtil` для складних змін)"
      },
      {
        "id": "d",
        "text": "Закрити додаток через `finish()`"
      }
    ]
  },
  {
    "id": "pmd084",
    "bloom": "application",
    "topic": "ЛР6: Spinner",
    "text": "Ви реалізуєте вибір міста зі списку у `Spinner` і хочете реагувати, коли користувач обрав інший пункт. Який слухач слід використати?",
    "options": [
      {
        "id": "a",
        "text": "`spinner.setOnCheckedChangeListener(...)`"
      },
      {
        "id": "b",
        "text": "`spinner.setOnSeekBarChangeListener(...)`"
      },
      {
        "id": "c",
        "text": "`spinner.setOnDragListener(...)`"
      },
      {
        "id": "d",
        "text": "`spinner.setOnItemSelectedListener(...)`"
      }
    ]
  },
  {
    "id": "pmd085",
    "bloom": "application",
    "topic": "ЛР7: Фрагменти",
    "text": "Потрібно динамічно замінити поточний фрагмент у контейнері `R.id.fragment_container` і дозволити повернутися до попереднього кнопкою «Назад». Яка послідовність правильна?",
    "options": [
      {
        "id": "a",
        "text": "`getSupportFragmentManager().beginTransaction().replace(R.id.fragment_container, newFrag).addToBackStack(null).commit()`"
      },
      {
        "id": "b",
        "text": "`findViewById(R.id.fragment_container).setText(newFrag)`"
      },
      {
        "id": "c",
        "text": "`startActivity(new Intent(this, newFrag))`"
      },
      {
        "id": "d",
        "text": "`newFrag.onDestroy()`"
      }
    ]
  },
  {
    "id": "pmd086",
    "bloom": "application",
    "topic": "ЛР7: Багатопоточність",
    "text": "Ви виконали важке обчислення у фоновому потоці `ExecutorService` і тепер потрібно оновити текст у `TextView`. Як зробити це безпечно?",
    "options": [
      {
        "id": "a",
        "text": "Викликати `textView.setText(result)` напряму з фонового потоку"
      },
      {
        "id": "b",
        "text": "Викликати `runOnUiThread(() -> textView.setText(result))` або використати `Handler(Looper.getMainLooper()).post(...)`"
      },
      {
        "id": "c",
        "text": "Створити ще один фоновий потік і оновити `TextView` з нього"
      },
      {
        "id": "d",
        "text": "Зупинити головний потік через `Thread.sleep(5000)`"
      }
    ]
  },
  {
    "id": "pmd087",
    "bloom": "application",
    "topic": "ЛР7: Багатопоточність",
    "text": "Додаток отримав `NetworkOnMainThreadException`. Яке виправлення є коректним?",
    "options": [
      {
        "id": "a",
        "text": "Видалити дозвіл `INTERNET` із маніфесту"
      },
      {
        "id": "b",
        "text": "Огорнути запит у порожній `try/catch`"
      },
      {
        "id": "c",
        "text": "Винести мережевий запит у фоновий потік (`ExecutorService` / асинхронний `enqueue()` у Retrofit)"
      },
      {
        "id": "d",
        "text": "Перейменувати метод `onCreate`"
      }
    ]
  },
  {
    "id": "pmd088",
    "bloom": "application",
    "topic": "ЛР7: Фрагменти",
    "text": "У альбомному режимі планшета потрібно показати список зліва і деталі справа одночасно, а в портретному режимі телефону — окремо. Яке архітектурне рішення найкраще підходить?",
    "options": [
      {
        "id": "a",
        "text": "Створити 10 однакових `Activity`"
      },
      {
        "id": "b",
        "text": "Записати весь інтерфейс у `Toast`"
      },
      {
        "id": "c",
        "text": "Заборонити користувачу натискати на елементи списку"
      },
      {
        "id": "d",
        "text": "Розділити екран на два незалежні `Fragment` (список і деталі) та використати окремі розмітки `res/layout/` та `res/layout-land/`"
      }
    ]
  },
  {
    "id": "pmd089",
    "bloom": "application",
    "topic": "ЛР8: Мультимедіа",
    "text": "Вам потрібно відтворити короткий вбудований звуковий файл `click.mp3`, збережений локально в додатку. У яку папку `res/` його доречно покласти?",
    "options": [
      {
        "id": "a",
        "text": "`res/raw/` (доступ через `R.raw.click`)"
      },
      {
        "id": "b",
        "text": "`res/values/`"
      },
      {
        "id": "c",
        "text": "`res/layout/`"
      },
      {
        "id": "d",
        "text": "`res/mipmap/`"
      }
    ]
  },
  {
    "id": "pmd090",
    "bloom": "application",
    "topic": "ЛР8: Мультимедіа",
    "text": "Користувач дивиться відео у `VideoView` і просить стандартні кнопки Play/Pause та повзунок перемотування. Що слід прив’язати до `VideoView`?",
    "options": [
      {
        "id": "a",
        "text": "`Spinner`"
      },
      {
        "id": "b",
        "text": "`MediaController` (`videoView.setMediaController(mediaController)`)"
      },
      {
        "id": "c",
        "text": "`ArrayAdapter`"
      },
      {
        "id": "d",
        "text": "`AlertDialog`"
      }
    ]
  },
  {
    "id": "pmd091",
    "bloom": "application",
    "topic": "ЛР8: Мультимедіа",
    "text": "Ви відтворюєте аудіо через `MediaPlayer` і хочете, щоб при згортанні додатка (`onStop()`) або закритті (`onDestroy()`) аудіо не зависало й ресурси кодека звільнялися. Що слід зробити?",
    "options": [
      {
        "id": "a",
        "text": "Створити ще один `MediaPlayer` у `onStop()`"
      },
      {
        "id": "b",
        "text": "Залишити все без змін"
      },
      {
        "id": "c",
        "text": "Викликати `pause()` у `onPause()`/`onStop()` (або зупиняти й викликати `release()` у `onDestroy()` та обнуляти посилання)"
      },
      {
        "id": "d",
        "text": "Викликати `findViewById()` у циклі"
      }
    ]
  },
  {
    "id": "pmd092",
    "bloom": "application",
    "topic": "ЛР9: Retrofit",
    "text": "Вам потрібно описати GET-запит до ендпоінта `users/{id}` у Retrofit-інтерфейсі. Який запис є синтаксично коректним?",
    "options": [
      {
        "id": "a",
        "text": "`@POST(\"users/{id}\") String getUser(int userId);`"
      },
      {
        "id": "b",
        "text": "`@SQL(\"SELECT * FROM users\") User getUser();`"
      },
      {
        "id": "c",
        "text": "`@VIEW(\"users/{id}\") void getUser();`"
      },
      {
        "id": "d",
        "text": "`@GET(\"users/{id}\") Call<User> getUser(@Path(\"id\") int userId);`"
      }
    ]
  },
  {
    "id": "pmd093",
    "bloom": "application",
    "topic": "ЛР9: Retrofit",
    "text": "У відповідь на HTTP-запит через `enqueue()` спрацював метод `onResponse(call, response)`. Чому перед використанням `response.body()` обов’язково слід перевірити `response.isSuccessful() && response.body() != null`?",
    "options": [
      {
        "id": "a",
        "text": "Бо `onResponse` викликається навіть для кодів помилок HTTP (наприклад, `404` або `500`), коли `response.body()` дорівнює `null`"
      },
      {
        "id": "b",
        "text": "Бо `onResponse` викликається лише при відсутності Інтернету"
      },
      {
        "id": "c",
        "text": "Бо `Gson` завжди повертає `null` для коду `200`"
      },
      {
        "id": "d",
        "text": "Бо `isSuccessful()` запускає повторний запит"
      }
    ]
  },
  {
    "id": "pmd094",
    "bloom": "application",
    "topic": "ЛР9: Gson",
    "text": "У JSON від сервера поле називається `\"first_name\"`, а в Java-моделі поле названо у стилі camelCase `firstName`. Яку анотацію Gson слід додати?",
    "options": [
      {
        "id": "a",
        "text": "`@Override`"
      },
      {
        "id": "b",
        "text": "`@SerializedName(\"first_name\")`"
      },
      {
        "id": "c",
        "text": "`@Deprecated`"
      },
      {
        "id": "d",
        "text": "`@SuppressLint`"
      }
    ]
  },
  {
    "id": "pmd095",
    "bloom": "application",
    "topic": "ЛР9: Мережа",
    "text": "Під час тестування запиту через `Retrofit` немає зв’язку з сервером (таймаут або відсутній Wi-Fi). Який метод `Callback<T>` буде викликано?",
    "options": [
      {
        "id": "a",
        "text": "`onResponse(Call<T> call, Response<T> response)`"
      },
      {
        "id": "b",
        "text": "`onCreate()`"
      },
      {
        "id": "c",
        "text": "`onFailure(Call<T> call, Throwable t)`"
      },
      {
        "id": "d",
        "text": "`onDestroy()`"
      }
    ]
  },
  {
    "id": "pmd096",
    "bloom": "application",
    "topic": "ЛР10: SQLite",
    "text": "Ви додаєте нову колонку `email` до таблиці `users` в новій версії локальної бази даних SQLite і піднімаєте `DATABASE_VERSION` з `1` до `2`. Який метод `SQLiteOpenHelper` буде викликано для міграції існуючих користувачів?",
    "options": [
      {
        "id": "a",
        "text": "`onCreate(SQLiteDatabase db)`"
      },
      {
        "id": "b",
        "text": "`onPause()`"
      },
      {
        "id": "c",
        "text": "`onClick()`"
      },
      {
        "id": "d",
        "text": "`onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion)`"
      }
    ]
  },
  {
    "id": "pmd097",
    "bloom": "application",
    "topic": "ЛР10: SQLite",
    "text": "Щоб безпечно вставити рядок користувача в таблицю SQLite і уникнути SQL-ін’єкцій, який спосіб краще використати в Android?",
    "options": [
      {
        "id": "a",
        "text": "Об’єкт `ContentValues` разом із `db.insert(...)` або параметризовані запити з плейсхолдерами `?` (`selectionArgs`)"
      },
      {
        "id": "b",
        "text": "Конкатенацію рядків: `db.execSQL(\"INSERT INTO users VALUES ('\" + name + \"')\")`"
      },
      {
        "id": "c",
        "text": "Збереження SQL-запиту у `strings.xml`"
      },
      {
        "id": "d",
        "text": "Передачу запиту через `Toast`"
      }
    ]
  },
  {
    "id": "pmd098",
    "bloom": "application",
    "topic": "ЛР10: SQLite",
    "text": "Після завершення читання даних із `Cursor`, повернутого методом `db.query(...)`, яку дію потрібно обов’язково виконати?",
    "options": [
      {
        "id": "a",
        "text": "Перезавантажити пристрій"
      },
      {
        "id": "b",
        "text": "Викликати `cursor.close()` (або використати `try-with-resources`), щоб уникнути витоку пам’яті"
      },
      {
        "id": "c",
        "text": "Видалити базу даних"
      },
      {
        "id": "d",
        "text": "Викликати `notifyDataSetChanged()` на `Cursor`"
      }
    ]
  },
  {
    "id": "pmd099",
    "bloom": "application",
    "topic": "ЛР10: Тестування",
    "text": "Вам потрібно перевірити в автоматизованому тесті, що функція валідації email коректно повертає `true/false` для 10 різних рядків без запуску емулятора. Який тип тесту обрати?",
    "options": [
      {
        "id": "a",
        "text": "Інструментальний UI-тест Espresso у теці `src/androidTest/`"
      },
      {
        "id": "b",
        "text": "Ручну перевірку через `Toast`"
      },
      {
        "id": "c",
        "text": "Локальний модульний тест (JUnit) у теці `src/test/`"
      },
      {
        "id": "d",
        "text": "Запис відео екрана"
      }
    ]
  },
  {
    "id": "pmd100",
    "bloom": "application",
    "topic": "ЛР10: Підготовка до релізу",
    "text": "Перед публікацією додатку у Google Play потрібно підписати релізну збірку і зменшити розмір файлу завантаження для різних пристроїв. Який формат публікації рекомендований Google Play?",
    "options": [
      {
        "id": "a",
        "text": "Архів із сирцевим кодом `.zip`"
      },
      {
        "id": "b",
        "text": "Непідписаний debug `.apk`"
      },
      {
        "id": "c",
        "text": "Текстовий файл `AndroidManifest.xml`"
      },
      {
        "id": "d",
        "text": "Підписаний Android App Bundle (`.aab`)"
      }
    ]
  }
];
