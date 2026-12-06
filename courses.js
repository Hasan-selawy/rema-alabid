/* الدورات
   To add a course: copy one { ... } block, paste it at the top of the list, and edit it.

   status:    'open' = التسجيل مفتوح   'soon' = قريبًا   'done' = انتهت
   groupLink: the WhatsApp group invite link (https://chat.whatsapp.com/...).
              While it is empty, "سجّل" opens a WhatsApp message to Rema instead.
   image:     optional poster for the details dialog and default card image.
   cover:     optional photo to show on the course card instead of the poster. */
window.COURSES = [
  {
    id: 'hayat-bewaee',
    status: 'open',
    title: 'حياة بوعي',
    summary: 'رحلة لاكتشاف الذات، وفهم المشاعر، وبناء علاقات أكثر وعيًا.',
    image: 'assets/courses/hayat-bewaee-cover.jpg',
    cover: 'assets/rema-notebook.jpg',
    start: 'السبت 12/12/2026',
    time: '7 مساءً',
    sessions: '6 لقاءات تفاعلية',
    place: 'أونلاين',
    price: 'مجانية',
    topics: [
      'اكتشاف الذات وهويتي الداخلية',
      'مشاعري واحتياجاتي',
      'التواصل.. أفهمك وتفهمني',
      'العلاقات الزوجية بوعي',
      'علاقاتي وحدودي الصحية',
      'أختار حياتي بوعي',
    ],
    groupLink: 'https://chat.whatsapp.com/C8Ax4wJaqQOCF8y8DZOSTY',
  },
];
