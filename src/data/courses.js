// Content for the two courses: Sorani Kurdish (for non-Kurds) and English (for Kurds).
// Each word pair is { t: target-language text, m: meaning in the learner's language }.

const w = (t, m) => ({ t, m })

export const courses = [
  {
    id: 'sorani',
    name: 'کوردی سۆرانی',
    englishName: 'Kurdish (Sorani)',
    tagline: 'بۆ ئەو کەسانەی کە زمانێکی تر قسە دەکەن و دەیانەوێت کوردی فێربن',
    icon: '📗',
    color: '#58cc02',
    targetLang: 'ckb',
    meaningLang: 'en',
    units: [
      {
        id: 's-u1',
        title: 'سڵاو و ڕێزەکان',
        description: 'لە سڵاوکردن و ڕێزەکان دەست پێدەکەین',
        icon: '👋',
        lessons: [
          {
            id: 's1-l1',
            title: 'سڵاو و وەڵام',
            vocab: [
              w('سڵاو', 'Hello'),
              w('بەڵێ', 'Yes'),
              w('نەخێر', 'No'),
              w('سوپاس', 'Thank you'),
              w('تکایە', 'Please'),
              w('ببورە', 'Sorry'),
            ],
            sentences: [
              w('سڵاو، چۆنیت؟', 'Hello, how are you?'),
              w('باشم، سوپاس.', "I'm fine, thank you."),
              w('بەڵێ، تکایە.', 'Yes, please.'),
            ],
          },
          {
            id: 's1-l2',
            title: 'بەیانی و شەو',
            vocab: [
              w('بەیانیت باش', 'Good morning'),
              w('شەوی باش', 'Good night'),
              w('چۆنیت؟', 'How are you?'),
              w('باشم', "I'm fine"),
              w('تا دووبارە', 'See you'),
              w('خوە باش', 'Goodbye'),
            ],
            sentences: [
              w('بەیانیت باش.', 'Good morning.'),
              w('شەوی باش.', 'Good night.'),
              w('تا دووبارە، هاوڕێم.', 'See you, my friend.'),
            ],
          },
          {
            id: 's1-l3',
            title: 'ڕێز و لێبوردن',
            vocab: [
              w('ببورە', 'Sorry'),
              w('سوپاس', 'Thank you'),
              w('تکایە', 'Please'),
              w('بەڵێ', 'Yes'),
              w('نەخێر', 'No'),
              w('سڵاو', 'Hello'),
            ],
            sentences: [
              w('نەخێر، سوپاس.', 'No, thank you.'),
              w('بەڵێ، تکایە.', 'Yes, please.'),
              w('ببورە، هاوڕێم.', 'Sorry, my friend.'),
            ],
          },
        ],
      },
      {
        id: 's-u2',
        title: 'ژمارەکان',
        description: 'ژمارەکان بۆ ژمێرین و باسکردن',
        icon: '🔢',
        lessons: [
          {
            id: 's2-l1',
            title: 'یەک تا پێنج',
            vocab: [
              w('یەک', 'One'),
              w('دوو', 'Two'),
              w('سێ', 'Three'),
              w('چوار', 'Four'),
              w('پێنج', 'Five'),
            ],
            sentences: [
              w('یەک، دوو، سێ.', 'One, two, three.'),
              w('چوار سێو.', 'Four apples.'),
            ],
          },
          {
            id: 's2-l2',
            title: 'شەش تا دە',
            vocab: [
              w('شەش', 'Six'),
              w('حەوت', 'Seven'),
              w('هەشت', 'Eight'),
              w('نۆ', 'Nine'),
              w('دە', 'Ten'),
            ],
            sentences: [
              w('شەش، حەوت، هەشت.', 'Six, seven, eight.'),
              w('نۆ کتێب.', 'Nine books.'),
            ],
          },
          {
            id: 's2-l3',
            title: 'ژمارە لە ژیاندا',
            vocab: [
              w('یەک', 'One'),
              w('سێ', 'Three'),
              w('پێنج', 'Five'),
              w('هەشت', 'Eight'),
              w('دە', 'Ten'),
            ],
            sentences: [
              w('من پێنج کتێبم هەیە.', 'I have five books.'),
              w('من دە ساڵم.', 'I am ten years old.'),
            ],
          },
        ],
      },
      {
        id: 's-u3',
        title: 'خێزان',
        description: 'ناوی کەسەکان و خێزان',
        icon: '👨‍👩‍👧',
        lessons: [
          {
            id: 's3-l1',
            title: 'خێزانی نزیک',
            vocab: [
              w('باوک', 'Father'),
              w('دایک', 'Mother'),
              w('برای', 'Brother'),
              w('خوشک', 'Sister'),
              w('من', 'I'),
              w('تۆ', 'You'),
            ],
            sentences: [
              w('ئەمە باوکمە.', 'This is my father.'),
              w('ئەمە دایکمە.', 'This is my mother.'),
            ],
          },
          {
            id: 's3-l2',
            title: 'خێزانی گەورە',
            vocab: [
              w('کوڕ', 'Son'),
              w('کچ', 'Daughter'),
              w('باوکی گەورە', 'Grandfather'),
              w('دایکی گەورە', 'Grandmother'),
              w('خێزان', 'Family'),
            ],
            sentences: [
              w('ئەمە خێزانمە.', 'This is my family.'),
              w('باوکی گەورەم لە گوندێکە.', 'My grandfather is in the village.'),
            ],
          },
          {
            id: 's3-l3',
            title: 'من و تۆ',
            vocab: [
              w('من', 'I'),
              w('تۆ', 'You'),
              w('ئەو', 'He / She'),
              w('ئێمە', 'We'),
              w('ئەوان', 'They'),
            ],
            sentences: [
              w('من لە قوتابخانەم.', 'I am at school.'),
              w('ئەو لە ماڵە.', 'He is at home.'),
            ],
          },
        ],
      },
      {
        id: 's-u4',
        title: 'خواردن و خواردنەوە',
        description: 'خواردن و خواردنەوەی ڕۆژانە',
        icon: '🍎',
        lessons: [
          {
            id: 's4-l1',
            title: 'خواردن',
            vocab: [
              w('نان', 'Bread'),
              w('سێو', 'Apple'),
              w('مۆز', 'Banana'),
              w('پرتەقاڵ', 'Orange'),
              w('گۆشت', 'Meat'),
            ],
            sentences: [
              w('من سێو دەخۆم.', 'I eat an apple.'),
              w('ئەو مۆز دەخوات.', 'He eats a banana.'),
            ],
          },
          {
            id: 's4-l2',
            title: 'خواردنەوە',
            vocab: [
              w('ئاو', 'Water'),
              w('شیر', 'Milk'),
              w('چای', 'Tea'),
              w('برنج', 'Rice'),
              w('ماسی', 'Fish'),
            ],
            sentences: [
              w('ئەو ئاو دەخوات.', 'He drinks water.'),
              w('ئێمە برنج دەخۆین.', 'We eat rice.'),
            ],
          },
          {
            id: 's4-l3',
            title: 'لە چێشتخانەدا',
            vocab: [
              w('گۆشت', 'Meat'),
              w('ماسی', 'Fish'),
              w('نان', 'Bread'),
              w('سێو', 'Apple'),
              w('ئاو', 'Water'),
            ],
            sentences: [
              w('تکایە ئاو.', 'Water, please.'),
              w('سوپاس، خواردنەکە باش بوو.', 'Thanks, the food was good.'),
            ],
          },
        ],
      },
      {
        id: 's-u5',
        title: 'ڕەنگەکان',
        description: 'ڕەنگەکان لە ژیاندا',
        icon: '🎨',
        lessons: [
          {
            id: 's5-l1',
            title: 'ڕەنگە سەرەکییەکان',
            vocab: [
              w('سپی', 'White'),
              w('ڕەش', 'Black'),
              w('سوور', 'Red'),
              w('شین', 'Blue'),
              w('سەوز', 'Green'),
              w('زەرد', 'Yellow'),
            ],
            sentences: [
              w('ئەم شتە سوورە.', 'This is red.'),
              w('ئەو کتێبە شینە.', 'That book is blue.'),
            ],
          },
          {
            id: 's5-l2',
            title: 'ڕەنگی زیاتر',
            vocab: [
              w('قاوەیی', 'Brown'),
              w('پەمەیی', 'Pink'),
              w('مۆر', 'Purple'),
              w('نارەنجی', 'Orange'),
              w('سەوز', 'Green'),
              w('شین', 'Blue'),
            ],
            sentences: [
              w('ئەم سێوە سەوزە.', 'This apple is green.'),
              w('پەمەیی بۆ من باشە.', 'I like pink.'),
            ],
          },
          {
            id: 's5-l3',
            title: 'ڕەنگ لە ژیاندا',
            vocab: [
              w('زەرد', 'Yellow'),
              w('سوور', 'Red'),
              w('شین', 'Blue'),
              w('سپی', 'White'),
              w('ڕەش', 'Black'),
            ],
            sentences: [
              w('ئاسمان شینە.', 'The sky is blue.'),
              w('خۆر زەردە.', 'The sun is yellow.'),
            ],
          },
        ],
      },
      {
        id: 's-u6',
        title: 'لە شاردا',
        description: 'شوێنەکان و ڕێنمایی لە شاردا',
        icon: '🏙️',
        lessons: [
          {
            id: 's6-l1',
            title: 'شوێنەکان',
            vocab: [
              w('قوتابخانە', 'School'),
              w('کتێبخانە', 'Library'),
              w('هۆتل', 'Hotel'),
              w('چێشتخانە', 'Restaurant'),
              w('پارک', 'Park'),
            ],
            sentences: [
              w('من لە قوتابخانەم.', 'I am at school.'),
              w('کتێبخانە لەوێیە.', 'The library is there.'),
            ],
          },
          {
            id: 's6-l2',
            title: 'ماڵ و گەشت',
            vocab: [
              w('ماڵ', 'House'),
              w('شەقام', 'Street'),
              w('مۆزە', 'Museum'),
              w('بانک', 'Bank'),
              w('سووپەرمارکێت', 'Supermarket'),
            ],
            sentences: [
              w('ماڵەکەمان لە شەقام.', 'Our house is on the street.'),
              w('بانک لە نزیکەی مۆزە.', 'The bank is near the museum.'),
            ],
          },
          {
            id: 's6-l3',
            title: 'ڕێنمایی',
            vocab: [
              w('قوتابخانە', 'School'),
              w('هۆتل', 'Hotel'),
              w('چێشتخانە', 'Restaurant'),
              w('پارک', 'Park'),
              w('کتێبخانە', 'Library'),
            ],
            sentences: [
              w('هۆتل لە کوێیە؟', 'Where is the hotel?'),
              w('پارک لەوێیە.', 'The park is there.'),
            ],
          },
        ],
      },
      {
        id: 's-u7',
        title: 'پرسیار و وەڵام',
        description: 'پرسیارکردن و وەڵامدان لە ڕێگادا',
        icon: '❓',
        lessons: [
          {
            id: 's7-l1',
            title: 'لە کوێیە؟',
            vocab: [
              w('لە کوێیە؟', 'Where is it?'),
              w('لەوێیە', 'It is there'),
              w('لە نزیکەیە', 'It is near'),
              w('لە دوورە', 'It is far'),
              w('بەڵێ', 'Yes'),
              w('نەخێر', 'No'),
            ],
            sentences: [
              w('هۆتل لە کوێیە؟', 'Where is the hotel?'),
              w('لەوێیە.', 'It is there.'),
            ],
          },
          {
            id: 's7-l2',
            title: 'ڕێنمایی و ڕێگا',
            vocab: [
              w('ڕاست', 'Right'),
              w('چەپ', 'Left'),
              w('بپەڕێنە', 'Turn'),
              w('بنێ', 'Stop'),
              w('بەردەوام بە', 'Continue'),
              w('لێرە', 'Here'),
            ],
            sentences: [
              w('بپەڕێنە بۆ ڕاست.', 'Turn right.'),
              w('بەردەوام بە.', 'Continue straight.'),
            ],
          },
          {
            id: 's7-l3',
            title: 'کات و ڕۆژ',
            vocab: [
              w('بەیانی', 'Morning'),
              w('نیوەڕۆ', 'Noon'),
              w('ئێوارە', 'Evening'),
              w('شەو', 'Night'),
              w('ئەمڕۆ', 'Today'),
              w('سبەی', 'Tomorrow'),
            ],
            sentences: [
              w('بەیانیت باش.', 'Good morning.'),
              w('ئێوارەت باش.', 'Good evening.'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'english',
    name: 'English',
    englishName: 'English for Kurds',
    tagline: 'بۆ کوردەکان — ئینگلیزی بۆ دەستپێکەران',
    icon: '📘',
    color: '#1cb0f6',
    targetLang: 'en',
    meaningLang: 'ckb',
    units: [
      {
        id: 'e-u1',
        title: 'سڵاو و ڕێزەکان',
        description: 'سڵاو و ڕێزەکان بە ئینگلیزی',
        icon: '👋',
        lessons: [
          {
            id: 'e1-l1',
            title: 'سڵاو و خوە باش',
            vocab: [
              w('Hello', 'سڵاو'),
              w('Goodbye', 'خوە باش'),
              w('Good morning', 'بەیانیت باش'),
              w('Good night', 'شەوی باش'),
              w('Yes', 'بەڵێ'),
              w('No', 'نەخێر'),
            ],
            sentences: [
              w('Hello, how are you?', 'سڵاو، چۆنیت؟'),
              w('Goodbye, see you.', 'خوە باش، تا دووبارە.'),
            ],
          },
          {
            id: 'e1-l2',
            title: 'تکایە و سوپاس',
            vocab: [
              w('Thank you', 'سوپاس'),
              w('Please', 'تکایە'),
              w('Sorry', 'ببورە'),
              w('Welcome', 'بەخێربێی'),
              w('See you', 'تا دووبارە'),
              w('Friend', 'هاوڕێ'),
            ],
            sentences: [
              w('Thank you very much.', 'زۆر سوپاس.'),
              w('Yes, please.', 'بەڵێ، تکایە.'),
            ],
          },
          {
            id: 'e1-l3',
            title: 'چۆنیت؟',
            vocab: [
              w('How are you?', 'چۆنیت؟'),
              w("I'm fine", 'باشم'),
              w('Good', 'باش'),
              w('Bad', 'خراپ'),
              w('Today', 'ئەمڕۆ'),
              w('Tomorrow', 'سبەی'),
            ],
            sentences: [
              w('How are you today?', 'چۆنیت ئەمڕۆ؟'),
              w("I'm fine, thank you.", 'باشم، سوپاس.'),
            ],
          },
        ],
      },
      {
        id: 'e-u2',
        title: 'ژمارەکان',
        description: 'ژمارەکان بە ئینگلیزی',
        icon: '🔢',
        lessons: [
          {
            id: 'e2-l1',
            title: 'یەک تا پێنج',
            vocab: [
              w('One', 'یەک'),
              w('Two', 'دوو'),
              w('Three', 'سێ'),
              w('Four', 'چوار'),
              w('Five', 'پێنج'),
            ],
            sentences: [
              w('One, two, three.', 'یەک، دوو، سێ.'),
              w('Four apples.', 'چوار سێو.'),
            ],
          },
          {
            id: 'e2-l2',
            title: 'شەش تا دە',
            vocab: [
              w('Six', 'شەش'),
              w('Seven', 'حەوت'),
              w('Eight', 'هەشت'),
              w('Nine', 'نۆ'),
              w('Ten', 'دە'),
            ],
            sentences: [
              w('Six, seven, eight.', 'شەش، حەوت، هەشت.'),
              w('Nine books.', 'نۆ کتێب.'),
            ],
          },
          {
            id: 'e2-l3',
            title: 'ژمارە لە ژیاندا',
            vocab: [
              w('One', 'یەک'),
              w('Three', 'سێ'),
              w('Five', 'پێنج'),
              w('Eight', 'هەشت'),
              w('Ten', 'دە'),
            ],
            sentences: [
              w('I have five books.', 'من پێنج کتێبم هەیە.'),
              w('I am ten years old.', 'من دە ساڵم.'),
            ],
          },
        ],
      },
      {
        id: 'e-u3',
        title: 'خێزان',
        description: 'خێزان و کەسەکان بە ئینگلیزی',
        icon: '👨‍👩‍👧',
        lessons: [
          {
            id: 'e3-l1',
            title: 'خێزانی نزیک',
            vocab: [
              w('Father', 'باوک'),
              w('Mother', 'دایک'),
              w('Brother', 'برای'),
              w('Sister', 'خوشک'),
              w('Son', 'کوڕ'),
              w('Daughter', 'کچ'),
            ],
            sentences: [
              w('This is my father.', 'ئەمە باوکمە.'),
              w('This is my mother.', 'ئەمە دایکمە.'),
            ],
          },
          {
            id: 'e3-l2',
            title: 'کەسەکان',
            vocab: [
              w('I', 'من'),
              w('You', 'تۆ'),
              w('He', 'ئەو'),
              w('She', 'ئەو'),
              w('We', 'ئێمە'),
              w('They', 'ئەوان'),
            ],
            sentences: [
              w('I am at school.', 'من لە قوتابخانەم.'),
              w('He is at home.', 'ئەو لە ماڵە.'),
            ],
          },
          {
            id: 'e3-l3',
            title: 'خێزانم',
            vocab: [
              w('Family', 'خێزان'),
              w('Grandfather', 'باوکی گەورە'),
              w('Grandmother', 'دایکی گەورە'),
              w('Love', 'خۆش دەوێت'),
              w('Big', 'گەورە'),
              w('Small', 'بچووک'),
            ],
            sentences: [
              w('This is my family.', 'ئەمە خێزانمە.'),
              w('I love my family.', 'من خێزانمی خۆش دەوێت.'),
            ],
          },
        ],
      },
      {
        id: 'e-u4',
        title: 'خواردن و خواردنەوە',
        description: 'خواردن و خواردنەوە بە ئینگلیزی',
        icon: '🍎',
        lessons: [
          {
            id: 'e4-l1',
            title: 'خواردن',
            vocab: [
              w('Bread', 'نان'),
              w('Apple', 'سێو'),
              w('Banana', 'مۆز'),
              w('Orange', 'پرتەقاڵ'),
              w('Meat', 'گۆشت'),
            ],
            sentences: [
              w('I eat an apple.', 'من سێو دەخۆم.'),
              w('He eats a banana.', 'ئەو مۆز دەخوات.'),
            ],
          },
          {
            id: 'e4-l2',
            title: 'خواردنەوە',
            vocab: [
              w('Water', 'ئاو'),
              w('Milk', 'شیر'),
              w('Tea', 'چای'),
              w('Rice', 'برنج'),
              w('Fish', 'ماسی'),
            ],
            sentences: [
              w('He drinks water.', 'ئەو ئاو دەخوات.'),
              w('We eat rice.', 'ئێمە برنج دەخۆین.'),
            ],
          },
          {
            id: 'e4-l3',
            title: 'لە چێشتخانەدا',
            vocab: [
              w('Meat', 'گۆشت'),
              w('Fish', 'ماسی'),
              w('Bread', 'نان'),
              w('Apple', 'سێو'),
              w('Water', 'ئاو'),
            ],
            sentences: [
              w('Water, please.', 'تکایە ئاو.'),
              w('Thanks, the food was good.', 'سوپاس، خواردنەکە باش بوو.'),
            ],
          },
        ],
      },
      {
        id: 'e-u5',
        title: 'ڕەنگەکان',
        description: 'ڕەنگەکان بە ئینگلیزی',
        icon: '🎨',
        lessons: [
          {
            id: 'e5-l1',
            title: 'ڕەنگە سەرەکییەکان',
            vocab: [
              w('White', 'سپی'),
              w('Black', 'ڕەش'),
              w('Red', 'سوور'),
              w('Blue', 'شین'),
              w('Green', 'سەوز'),
              w('Yellow', 'زەرد'),
            ],
            sentences: [
              w('This is red.', 'ئەم شتە سوورە.'),
              w('That book is blue.', 'ئەو کتێبە شینە.'),
            ],
          },
          {
            id: 'e5-l2',
            title: 'ڕەنگی زیاتر',
            vocab: [
              w('Brown', 'قاوەیی'),
              w('Pink', 'پەمەیی'),
              w('Purple', 'مۆر'),
              w('Orange', 'نارەنجی'),
              w('Green', 'سەوز'),
              w('Blue', 'شین'),
            ],
            sentences: [
              w('This apple is green.', 'ئەم سێوە سەوزە.'),
              w('I like pink.', 'پەمەیی بۆ من باشە.'),
            ],
          },
          {
            id: 'e5-l3',
            title: 'ڕەنگ لە ژیاندا',
            vocab: [
              w('Yellow', 'زەرد'),
              w('Red', 'سوور'),
              w('Blue', 'شین'),
              w('White', 'سپی'),
              w('Black', 'ڕەش'),
            ],
            sentences: [
              w('The sky is blue.', 'ئاسمان شینە.'),
              w('The sun is yellow.', 'خۆر زەردە.'),
            ],
          },
        ],
      },
      {
        id: 'e-u6',
        title: 'لە شاردا',
        description: 'شوێنەکان و ڕێنمایی بە ئینگلیزی',
        icon: '🏙️',
        lessons: [
          {
            id: 'e6-l1',
            title: 'شوێنەکان',
            vocab: [
              w('School', 'قوتابخانە'),
              w('Library', 'کتێبخانە'),
              w('Hotel', 'هۆتل'),
              w('Restaurant', 'چێشتخانە'),
              w('Park', 'پارک'),
            ],
            sentences: [
              w('I am at school.', 'من لە قوتابخانەم.'),
              w('The library is there.', 'کتێبخانە لەوێیە.'),
            ],
          },
          {
            id: 'e6-l2',
            title: 'ماڵ و گەشت',
            vocab: [
              w('House', 'ماڵ'),
              w('Street', 'شەقام'),
              w('Museum', 'مۆزە'),
              w('Bank', 'بانک'),
              w('Supermarket', 'سووپەرمارکێت'),
            ],
            sentences: [
              w('Our house is on the street.', 'ماڵەکەمان لە شەقام.'),
              w('The bank is near the museum.', 'بانک لە نزیکەی مۆزە.'),
            ],
          },
          {
            id: 'e6-l3',
            title: 'ڕێنمایی',
            vocab: [
              w('School', 'قوتابخانە'),
              w('Hotel', 'هۆتل'),
              w('Restaurant', 'چێشتخانە'),
              w('Park', 'پارک'),
              w('Library', 'کتێبخانە'),
            ],
            sentences: [
              w('Where is the hotel?', 'هۆتل لە کوێیە؟'),
              w('The park is there.', 'پارک لەوێیە.'),
            ],
          },
        ],
      },
      {
        id: 'e-u7',
        title: 'پرسیار و وەڵام',
        description: 'پرسیار و وەڵام بە ئینگلیزی',
        icon: '❓',
        lessons: [
          {
            id: 'e7-l1',
            title: 'Where is it?',
            vocab: [
              w('Where is it?', 'لە کوێیە؟'),
              w('It is there', 'لەوێیە'),
              w('It is near', 'لە نزیکەیە'),
              w('It is far', 'لە دوورە'),
              w('Yes', 'بەڵێ'),
              w('No', 'نەخێر'),
            ],
            sentences: [
              w('Where is the hotel?', 'هۆتل لە کوێیە؟'),
              w('It is there.', 'لەوێیە.'),
            ],
          },
          {
            id: 'e7-l2',
            title: 'Directions',
            vocab: [
              w('Right', 'ڕاست'),
              w('Left', 'چەپ'),
              w('Turn', 'بپەڕێنە'),
              w('Stop', 'بنێ'),
              w('Continue', 'بەردەوام بە'),
              w('Here', 'لێرە'),
            ],
            sentences: [
              w('Turn right.', 'بپەڕێنە بۆ ڕاست.'),
              w('Continue straight.', 'بەردەوام بە.'),
            ],
          },
          {
            id: 'e7-l3',
            title: 'Times of day',
            vocab: [
              w('Morning', 'بەیانی'),
              w('Noon', 'نیوەڕۆ'),
              w('Evening', 'ئێوارە'),
              w('Night', 'شەو'),
              w('Today', 'ئەمڕۆ'),
              w('Tomorrow', 'سبەی'),
            ],
            sentences: [
              w('Good morning.', 'بەیانیت باش.'),
              w('Good evening.', 'ئێوارەت باش.'),
            ],
          },
        ],
      },
    ],
  },
]

export function getCourse(id) {
  return courses.find((c) => c.id === id)
}

export function lessonList(course) {
  return course.units.flatMap((u) =>
    u.lessons.map((l) => ({ ...l, unitId: u.id, unitTitle: u.title, unitIcon: u.icon })),
  )
}
