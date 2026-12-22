// Конфігурація екзаменаційної платформи.
// Після розгортання gas/Code.gs як Google Apps Script Web App
// вставте отриманий URL виду: https://script.google.com/macros/s/AKfycb.../exec
window.EXAM_CONFIG = {
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbz83PsK6DESUt0UTB92W71U9BE9ltNZ5USyp_-QwLetdpwaRg5GlNMTM1rBuTnDjGkC/exec',
  COURSE_TITLE: 'Технології захисту інформації та безпека ПЗ',
  COURSE_SUBTITLE: 'ЧДТУ • ФІТІС • Кафедра ПЗАС • Спеціальність 121 «Інженерія програмного забезпечення»',
  TEACHER_EMAIL: 'v.oleksiuk@chdtu.edu.ua',
  TOTAL_QUESTIONS: 25,
  TIME_LIMIT_SECONDS: 20 * 60, // 20 хвилин
  // Стратифікована вибірка 25 питань із банку 100 за таксономією Блума:
  BLOOM_QUOTA: {
    knowledge: 9,      // Знання (36%)
    understanding: 8,  // Розуміння (32%)
    application: 8     // Застосування (32%)
  }
};
