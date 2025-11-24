export interface VocabularyWord {
  chinese: string;
  pinyin: string;
  english: string;
}

export interface GrammarTopic {
  id: number;
  title: string;
  level: "HSK 1" | "HSK 2" | "HSK 3" | "HSK 4";
  description: string;
  example: string;
  pattern: string;
  additionalExamples?: string[];
  lessonNumber?: number;
  learningObjectives?: string[];
  usageNotes?: string[];
  commonMistakes?: string[];
  vocabulary?: VocabularyWord[];
}

export interface QuizQuestion {
  question: string;
  questionChinese?: string;
  questionPinyin?: string;
  options: string[];
  optionsPinyin?: string[];
  correct: number;
  explanation: string;
  level: "HSK 1" | "HSK 2" | "HSK 3" | "HSK 4";
}

export const grammarTopics: GrammarTopic[] = [
  // HSK 1 Grammar Topics (20 lessons)
  {
    id: 1,
    title: "Basic Sentence Structure",
    level: "HSK 1",
    description: "Subject + Verb + Object (我吃苹果)",
    example: "我是学生 (Wǒ shì xuéshēng) - I am a student",
    pattern: "Subject + 是 + Object",
    additionalExamples: ["他是老师 - He is a teacher", "她是医生 - She is a doctor"],
    vocabulary: [
      { chinese: "我", pinyin: "wǒ", english: "I, me" },
      { chinese: "是", pinyin: "shì", english: "to be" },
      { chinese: "学生", pinyin: "xuéshēng", english: "student" },
      { chinese: "他", pinyin: "tā", english: "he, him" },
      { chinese: "她", pinyin: "tā", english: "she, her" },
      { chinese: "老师", pinyin: "lǎoshī", english: "teacher" },
      { chinese: "医生", pinyin: "yīshēng", english: "doctor" }
    ]
  },
  {
    id: 2,
    title: "Possessive Particle 的",
    level: "HSK 1", 
    description: "Using 的 to show possession",
    example: "我的书 (wǒ de shū) - my book",
    pattern: "Possessor + 的 + Thing possessed",
    additionalExamples: ["他的车 - his car", "妈妈的包 - mom's bag"],
    vocabulary: [
      { chinese: "的", pinyin: "de", english: "possessive particle" },
      { chinese: "书", pinyin: "shū", english: "book" },
      { chinese: "车", pinyin: "chē", english: "car" },
      { chinese: "妈妈", pinyin: "māma", english: "mom" },
      { chinese: "包", pinyin: "bāo", english: "bag" }
    ]
  },
  {
    id: 3,
    title: "Question Words",
    level: "HSK 1",
    description: "什么, 谁, 哪里, 什么时候",
    example: "你叫什么名字? (Nǐ jiào shénme míngzi?) - What's your name?",
    pattern: "Question word replaces the unknown information",
    additionalExamples: ["谁是老师? - Who is the teacher?", "你在哪里? - Where are you?"],
    vocabulary: [
      { chinese: "什么", pinyin: "shénme", english: "what" },
      { chinese: "谁", pinyin: "shéi", english: "who" },
      { chinese: "哪里", pinyin: "nǎlǐ", english: "where" },
      { chinese: "什么时候", pinyin: "shénme shíhou", english: "when" },
      { chinese: "怎么", pinyin: "zěnme", english: "how" },
      { chinese: "为什么", pinyin: "wèishénme", english: "why" }
    ]
  },
  {
    id: 4,
    title: "Negation with 不 and 没",
    level: "HSK 1",
    description: "不 for general negation, 没 for past actions",
    example: "我不是学生 (Wǒ bù shì xuéshēng) - I am not a student",
    pattern: "Subject + 不/没 + Verb + Object",
    additionalExamples: ["我没有钱 - I don't have money", "他不喜欢咖啡 - He doesn't like coffee"],
    vocabulary: [
      { chinese: "不", pinyin: "bù", english: "not" },
      { chinese: "没", pinyin: "méi", english: "not (have)" },
      { chinese: "没有", pinyin: "méiyǒu", english: "don't have" },
      { chinese: "不是", pinyin: "bú shì", english: "is not" },
      { chinese: "钱", pinyin: "qián", english: "money" },
      { chinese: "咖啡", pinyin: "kāfēi", english: "coffee" }
    ]
  },
  {
    id: 5,
    title: "Numbers and Measure Words",
    level: "HSK 1",
    description: "Using 个, 本, 只 etc. with numbers",
    example: "三个苹果 (sān gè píngguǒ) - three apples",
    pattern: "Number + Measure Word + Noun",
    additionalExamples: ["一本书 - one book", "两只猫 - two cats"],
    vocabulary: [
      { chinese: "个", pinyin: "gè", english: "measure word (general)" },
      { chinese: "本", pinyin: "běn", english: "measure word (books)" },
      { chinese: "只", pinyin: "zhī", english: "measure word (animals)" },
      { chinese: "苹果", pinyin: "píngguǒ", english: "apple" },
      { chinese: "猫", pinyin: "māo", english: "cat" },
      { chinese: "三", pinyin: "sān", english: "three" }
    ]
  },
  {
    id: 6,
    title: "Yes/No Questions with 吗",
    level: "HSK 1",
    description: "Adding 吗 at the end for yes/no questions",
    example: "你是学生吗? (Nǐ shì xuéshēng ma?) - Are you a student?",
    pattern: "Statement + 吗?",
    additionalExamples: ["你有钱吗? - Do you have money?", "他来吗? - Is he coming?"],
    vocabulary: [
      { chinese: "吗", pinyin: "ma", english: "question particle" },
      { chinese: "有", pinyin: "yǒu", english: "have" },
      { chinese: "来", pinyin: "lái", english: "come" },
      { chinese: "学生", pinyin: "xuéshēng", english: "student" }
    ]
  },
  {
    id: 7,
    title: "Verb 有 (to have)",
    level: "HSK 1",
    description: "Expressing possession and existence",
    example: "我有一个哥哥 (Wǒ yǒu yí gè gēge) - I have an older brother",
    pattern: "Subject + 有 + Object",
    vocabulary: [
      { chinese: "有", pinyin: "yǒu", english: "have" },
      { chinese: "哥哥", pinyin: "gēge", english: "older brother" },
      { chinese: "姐姐", pinyin: "jiějie", english: "older sister" },
      { chinese: "弟弟", pinyin: "dìdi", english: "younger brother" },
      { chinese: "妹妹", pinyin: "mèimei", english: "younger sister" }
    ]
  },
  {
    id: 8,
    title: "Adjectives as Predicates",
    level: "HSK 1",
    description: "Using adjectives directly without 是",
    example: "他很高 (Tā hěn gāo) - He is tall",
    pattern: "Subject + 很 + Adjective",
    vocabulary: [
      { chinese: "很", pinyin: "hěn", english: "very" },
      { chinese: "高", pinyin: "gāo", english: "tall" },
      { chinese: "大", pinyin: "dà", english: "big" },
      { chinese: "小", pinyin: "xiǎo", english: "small" },
      { chinese: "好", pinyin: "hǎo", english: "good" },
      { chinese: "漂亮", pinyin: "piàoliang", english: "beautiful" }
    ]
  },
  {
    id: 9,
    title: "Alternative Questions with 还是",
    level: "HSK 1",
    description: "Asking choice between two options",
    example: "你喝茶还是咖啡? (Nǐ hē chá háishì kāfēi?) - Do you drink tea or coffee?",
    pattern: "Option A + 还是 + Option B?",
    vocabulary: [
      { chinese: "还是", pinyin: "háishì", english: "or (in questions)" },
      { chinese: "喝", pinyin: "hē", english: "drink" },
      { chinese: "茶", pinyin: "chá", english: "tea" },
      { chinese: "水", pinyin: "shuǐ", english: "water" }
    ]
  },
  {
    id: 10,
    title: "Basic Time Expressions",
    level: "HSK 1",
    description: "今天, 明天, 昨天",
    example: "我今天很忙 (Wǒ jīntiān hěn máng) - I am busy today",
    pattern: "Subject + Time + Predicate",
    vocabulary: [
      { chinese: "今天", pinyin: "jīntiān", english: "today" },
      { chinese: "明天", pinyin: "míngtiān", english: "tomorrow" },
      { chinese: "昨天", pinyin: "zuótiān", english: "yesterday" },
      { chinese: "忙", pinyin: "máng", english: "busy" },
      { chinese: "现在", pinyin: "xiànzài", english: "now" }
    ]
  },
  {
    id: 11,
    title: "Location Prepositions",
    level: "HSK 1",
    description: "上, 下, 里, 外",
    example: "书在桌子上 (Shū zài zhuōzi shàng) - The book is on the table",
    pattern: "Subject + 在 + Location",
    vocabulary: [
      { chinese: "在", pinyin: "zài", english: "at, in, on" },
      { chinese: "上", pinyin: "shàng", english: "on, above" },
      { chinese: "下", pinyin: "xià", english: "under, below" },
      { chinese: "里", pinyin: "lǐ", english: "inside" },
      { chinese: "桌子", pinyin: "zhuōzi", english: "table" }
    ]
  },
  {
    id: 12,
    title: "Cardinal Numbers 1-100",
    level: "HSK 1",
    description: "Basic counting and number usage",
    example: "我二十岁 (Wǒ èrshí suì) - I am 20 years old",
    pattern: "Number + Measure Word/Noun",
    vocabulary: [
      { chinese: "一", pinyin: "yī", english: "one" },
      { chinese: "二", pinyin: "èr", english: "two" },
      { chinese: "十", pinyin: "shí", english: "ten" },
      { chinese: "百", pinyin: "bǎi", english: "hundred" },
      { chinese: "岁", pinyin: "suì", english: "years old" }
    ]
  },
  {
    id: 13,
    title: "Family Members",
    level: "HSK 1",
    description: "爸爸, 妈妈, 哥哥, 姐姐 patterns",
    example: "这是我爸爸 (Zhè shì wǒ bàba) - This is my father",
    pattern: "这是 + 我的 + Family Member"
  },
  {
    id: 14,
    title: "Colors and Descriptions",
    level: "HSK 1",
    description: "Basic color vocabulary usage",
    example: "我的车是红色的 (Wǒ de chē shì hóngsè de) - My car is red",
    pattern: "Subject + 是 + Color + 的"
  },
  {
    id: 15,
    title: "Basic Verbs of Motion",
    level: "HSK 1",
    description: "来, 去, 回 usage",
    example: "我去学校 (Wǒ qù xuéxiào) - I go to school",
    pattern: "Subject + Motion Verb + Destination"
  },
  {
    id: 16,
    title: "Demonstratives 这 and 那",
    level: "HSK 1",
    description: "This and that in Chinese",
    example: "这个人很好 (Zhège rén hěn hǎo) - This person is very nice",
    pattern: "这/那 + Measure Word + Noun"
  },
  {
    id: 17,
    title: "Basic Sentence Final Particles",
    level: "HSK 1",
    description: "呢, 吧, 啊 usage",
    example: "你呢? (Nǐ ne?) - What about you?",
    pattern: "Statement/Question + Particle"
  },
  {
    id: 18,
    title: "Verb Reduplication",
    level: "HSK 1",
    description: "AA pattern for brief actions",
    example: "看看 (kànkan) - take a look",
    pattern: "Verb + Verb"
  },
  {
    id: 19,
    title: "Basic Weather Expressions",
    level: "HSK 1",
    description: "天气 patterns and usage",
    example: "今天天气很好 (Jīntiān tiānqì hěn hǎo) - Today's weather is very good",
    pattern: "Time + 天气 + Adjective"
  },
  {
    id: 20,
    title: "Greetings and Polite Expressions",
    level: "HSK 1",
    description: "你好, 谢谢, 再见 usage",
    example: "谢谢你的帮助 (Xièxie nǐ de bāngzhù) - Thank you for your help",
    pattern: "谢谢 + 你的 + Noun"
  },

  // HSK 2 Grammar Topics (20 lessons)
  {
    id: 21,
    title: "Modal Verb 会",
    level: "HSK 2",
    description: "Expressing ability and skills",
    example: "我会说中文 (Wǒ huì shuō zhōngwén) - I can speak Chinese",
    pattern: "Subject + 会 + Verb + Object",
    additionalExamples: ["他会开车 - He can drive", "你会游泳吗? - Can you swim?"]
  },
  {
    id: 22,
    title: "Modal Verb 能",
    level: "HSK 2",
    description: "Expressing possibility and permission",
    example: "我能帮你 (Wǒ néng bāng nǐ) - I can help you",
    pattern: "Subject + 能 + Verb + Object",
    additionalExamples: ["我不能去 - I cannot go", "你能来吗? - Can you come?"]
  },
  {
    id: 23,
    title: "Past Tense with 了",
    level: "HSK 2",
    description: "Indicating completed actions",
    example: "我吃了午饭 (Wǒ chī le wǔfàn) - I ate lunch",
    pattern: "Subject + Verb + 了 + Object",
    additionalExamples: ["他来了 - He came", "我买了书 - I bought books"]
  },
  {
    id: 24,
    title: "Location with 在",
    level: "HSK 2",
    description: "Expressing location and existence",
    example: "我在家 (Wǒ zài jiā) - I am at home",
    pattern: "Subject + 在 + Place",
    additionalExamples: ["书在桌子上 - The book is on the table", "他在北京工作 - He works in Beijing"]
  },
  {
    id: 25,
    title: "Time Expressions",
    level: "HSK 2",
    description: "Expressing when something happens",
    example: "我今天去学校 (Wǒ jīntiān qù xuéxiào) - I go to school today",
    pattern: "Subject + Time + Verb + Object",
    additionalExamples: ["明天我们开会 - We have a meeting tomorrow"]
  },
  {
    id: 26,
    title: "Comparison with 比",
    level: "HSK 2",
    description: "Comparing two things",
    example: "苹果比香蕉贵 (Píngguǒ bǐ xiāngjiāo guì) - Apples are more expensive than bananas",
    pattern: "A + 比 + B + Adjective",
    additionalExamples: ["他比我高 - He is taller than me"]
  },
  {
    id: 27,
    title: "Modal Verb 想",
    level: "HSK 2",
    description: "Expressing desire and intention",
    example: "我想喝水 (Wǒ xiǎng hē shuǐ) - I want to drink water",
    pattern: "Subject + 想 + Verb + Object"
  },
  {
    id: 28,
    title: "Directional Complements",
    level: "HSK 2",
    description: "来, 去 after verbs",
    example: "他跑过来了 (Tā pǎo guòlái le) - He ran over",
    pattern: "Subject + Verb + Direction + 来/去"
  },
  {
    id: 29,
    title: "Action in Progress 正在",
    level: "HSK 2",
    description: "Expressing ongoing actions",
    example: "我正在看电视 (Wǒ zhèngzài kàn diànshì) - I am watching TV",
    pattern: "Subject + 正在 + Verb + Object"
  },
  {
    id: 30,
    title: "Auxiliary Verb 要",
    level: "HSK 2",
    description: "Expressing necessity and future",
    example: "我要去上班 (Wǒ yào qù shàngbān) - I need to go to work",
    pattern: "Subject + 要 + Verb Phrase"
  },
  {
    id: 31,
    title: "Asking Quantity with 多少",
    level: "HSK 2",
    description: "How much/many questions",
    example: "这个多少钱? (Zhège duōshao qián?) - How much is this?",
    pattern: "Subject + 多少 + Noun?"
  },
  {
    id: 32,
    title: "Time Duration",
    level: "HSK 2",
    description: "Expressing how long something takes",
    example: "我学了两年中文 (Wǒ xué le liǎng nián zhōngwén) - I studied Chinese for two years",
    pattern: "Subject + Verb + Duration + Object"
  },
  {
    id: 33,
    title: "Frequency with 次",
    level: "HSK 2",
    description: "How many times",
    example: "我去过三次中国 (Wǒ qù guo sān cì Zhōngguó) - I have been to China three times",
    pattern: "Number + 次"
  },
  {
    id: 34,
    title: "Superlative with 最",
    level: "HSK 2",
    description: "Expressing the most/best",
    example: "他是最好的学生 (Tā shì zuì hǎo de xuéshēng) - He is the best student",
    pattern: "Subject + 是 + 最 + Adjective + 的 + Noun"
  },
  {
    id: 35,
    title: "Suggestions with 吧",
    level: "HSK 2",
    description: "Making suggestions",
    example: "我们走吧 (Wǒmen zǒu ba) - Let's go",
    pattern: "Statement + 吧"
  },
  {
    id: 36,
    title: "Double Objects",
    level: "HSK 2",
    description: "Verbs with two objects",
    example: "老师教我们中文 (Lǎoshī jiāo wǒmen zhōngwén) - The teacher teaches us Chinese",
    pattern: "Subject + Verb + Person + Thing"
  },
  {
    id: 37,
    title: "Clothing and Wearing",
    level: "HSK 2",
    description: "穿, 戴 usage patterns",
    example: "他穿红色的衬衫 (Tā chuān hóngsè de chènshān) - He wears a red shirt",
    pattern: "Subject + 穿/戴 + Adjective + 的 + Clothing"
  },
  {
    id: 38,
    title: "Shopping Expressions",
    level: "HSK 2",
    description: "买, 卖 patterns",
    example: "我买了一件衣服 (Wǒ mǎi le yí jiàn yīfu) - I bought a piece of clothing",
    pattern: "Subject + 买/卖 + Number + Measure Word + Item"
  },
  {
    id: 39,
    title: "Transportation Methods",
    level: "HSK 2",
    description: "坐, 开 vehicle patterns",
    example: "我坐地铁上班 (Wǒ zuò dìtiě shàngbān) - I take the subway to work",
    pattern: "Subject + 坐/开 + Transportation + Verb"
  },
  {
    id: 40,
    title: "Making Appointments",
    level: "HSK 2",
    description: "Time and meeting arrangements",
    example: "我们三点见面 (Wǒmen sān diǎn jiànmiàn) - We'll meet at 3 o'clock",
    pattern: "Subject + Time + Verb"
  },

  // HSK 3 Grammar Topics (15 lessons)
  {
    id: 41,
    title: "Duration with 了",
    level: "HSK 3",
    description: "Expressing duration of time",
    example: "我学中文学了两年了 (Wǒ xué zhōngwén xué le liǎng nián le) - I have been learning Chinese for two years",
    pattern: "Subject + Verb + Object + Verb + 了 + Duration + 了"
  },
  {
    id: 42,
    title: "Progressive Aspect with 在",
    level: "HSK 3",
    description: "Expressing ongoing actions",
    example: "我在看书 (Wǒ zài kàn shū) - I am reading a book",
    pattern: "Subject + 在 + Verb + Object"
  },
  {
    id: 43,
    title: "Experiential Aspect with 过",
    level: "HSK 3",
    description: "Expressing past experience",
    example: "我去过中国 (Wǒ qù guo Zhōngguó) - I have been to China",
    pattern: "Subject + Verb + 过 + Object"
  },
  {
    id: 44,
    title: "Resultative Complements",
    level: "HSK 3",
    description: "Expressing the result of an action",
    example: "我看懂了这本书 (Wǒ kàn dǒng le zhè běn shū) - I understood this book (by reading)",
    pattern: "Subject + Verb + Result + Object"
  },
  {
    id: 45,
    title: "把 Structure",
    level: "HSK 3",
    description: "Disposal construction for specific objects",
    example: "我把书放在桌子上 (Wǒ bǎ shū fàng zài zhuōzi shàng) - I put the book on the table",
    pattern: "Subject + 把 + Object + Verb + Complement"
  },
  {
    id: 46,
    title: "被 Passive Voice",
    level: "HSK 3",
    description: "Expressing passive actions",
    example: "书被我放在桌子上了 (Shū bèi wǒ fàng zài zhuōzi shàng le) - The book was put on the table by me",
    pattern: "Object + 被 + Agent + Verb + Complement"
  },
  {
    id: 47,
    title: "Potential Complements",
    level: "HSK 3",
    description: "得/不 between verb and complement",
    example: "我看得懂中文 (Wǒ kàn de dǒng zhōngwén) - I can understand Chinese (by reading)",
    pattern: "Subject + Verb + 得/不 + Complement + Object"
  },
  {
    id: 48,
    title: "Expressing Change with 了",
    level: "HSK 3",
    description: "Sentence final 了 for new situations",
    example: "天气冷了 (Tiānqì lěng le) - The weather has become cold",
    pattern: "Subject + Adjective/Verb + 了"
  },
  {
    id: 49,
    title: "除了...以外",
    level: "HSK 3",
    description: "Expressing except/besides",
    example: "除了中文以外，我还会英文 (Chúle zhōngwén yǐwài, wǒ hái huì yīngwén) - Besides Chinese, I can also speak English",
    pattern: "除了 + A + 以外, Subject + 还 + Verb + B"
  },
  {
    id: 50,
    title: "Expressing Simultaneous Actions",
    level: "HSK 3",
    description: "一边...一边...",
    example: "我一边吃饭一边看电视 (Wǒ yìbiān chīfàn yìbiān kàn diànshì) - I eat while watching TV",
    pattern: "Subject + 一边 + Action1 + 一边 + Action2"
  },
  {
    id: 51,
    title: "Expressing 'Almost' with 差点儿",
    level: "HSK 3",
    description: "Near completion or close call",
    example: "我差点儿迟到了 (Wǒ chàdiǎnr chídào le) - I almost was late",
    pattern: "Subject + 差点儿 + Verb + 了"
  },
  {
    id: 52,
    title: "Adjective + 极了",
    level: "HSK 3",
    description: "Expressing extreme degree",
    example: "今天热极了 (Jīntiān rè jí le) - Today is extremely hot",
    pattern: "Subject + Adjective + 极了"
  },
  {
    id: 53,
    title: "Expressing Sequence",
    level: "HSK 3",
    description: "先...然后/再...",
    example: "我先吃饭，然后做作业 (Wǒ xiān chīfàn, ránhòu zuò zuòyè) - I first eat, then do homework",
    pattern: "Subject + 先 + Action1, 然后/再 + Action2"
  },
  {
    id: 54,
    title: "Expressing Estimates",
    level: "HSK 3",
    description: "大概, 可能, 也许",
    example: "他大概三点来 (Tā dàgài sān diǎn lái) - He will probably come at 3 o'clock",
    pattern: "Subject + 大概/可能/也许 + Predicate"
  },
  {
    id: 55,
    title: "Complex Time Expressions",
    level: "HSK 3",
    description: "刚才, 马上, 立刻",
    example: "我刚才见过他 (Wǒ gāngcái jiàn guo tā) - I saw him just now",
    pattern: "Subject + Time Adverb + Verb + Object"
  },

  // HSK 4 Grammar Topics (15 lessons)
  {
    id: 56,
    title: "Conditional Sentences with 如果",
    level: "HSK 4",
    description: "Expressing conditions and possibilities",
    example: "如果明天下雨，我就不去公园了 (Rúguǒ míngtiān xià yǔ, wǒ jiù bù qù gōngyuán le) - If it rains tomorrow, I won't go to the park",
    pattern: "如果 + Condition, Subject + 就 + Result"
  },
  {
    id: 57,
    title: "Emphasis with 是...的",
    level: "HSK 4",
    description: "Emphasizing when, where, how, or who",
    example: "我是昨天来的 (Wǒ shì zuótiān lái de) - I came yesterday (emphasis on when)",
    pattern: "Subject + 是 + [Time/Place/Method] + Verb + 的"
  },
  {
    id: 58,
    title: "Complex Sentences with 虽然...但是",
    level: "HSK 4",
    description: "Expressing contrast and concession",
    example: "虽然他很忙，但是他还是来了 (Suīrán tā hěn máng, dànshì tā háishi lái le) - Although he is busy, he still came",
    pattern: "虽然 + Clause 1, 但是 + Clause 2"
  },
  {
    id: 59,
    title: "Purpose with 为了",
    level: "HSK 4",
    description: "Expressing purpose and goals",
    example: "为了学好中文，我每天都练习 (Wèile xué hǎo zhōngwén, wǒ měi tiān dōu liànxí) - In order to learn Chinese well, I practice every day",
    pattern: "为了 + Purpose, Subject + Main Action"
  },
  {
    id: 60,
    title: "Degree Complement with 得",
    level: "HSK 4",
    description: "Expressing the degree or extent of an action",
    example: "他跑得很快 (Tā pǎo de hěn kuài) - He runs very fast",
    pattern: "Subject + Verb + 得 + Adjective/Adverb"
  },
  {
    id: 61,
    title: "Causative Sentences with 让/叫/使",
    level: "HSK 4",
    description: "Expressing causing someone to do something",
    example: "老师让我们写作业 (Lǎoshī ràng wǒmen xiě zuòyè) - The teacher makes us do homework",
    pattern: "Subject + 让/叫/使 + Person + Verb + Object"
  },
  {
    id: 62,
    title: "Expressing 'As soon as' with 一...就...",
    level: "HSK 4",
    description: "Immediate sequence of actions",
    example: "我一回家就睡觉了 (Wǒ yí huí jiā jiù shuìjiào le) - As soon as I got home, I went to sleep",
    pattern: "Subject + 一 + Action1 + 就 + Action2"
  },
  {
    id: 63,
    title: "Expressing Continuous Action",
    level: "HSK 4",
    description: "继续, 不停地",
    example: "雨不停地下 (Yǔ bù tíng de xià) - The rain keeps falling",
    pattern: "Subject + 不停地/继续 + Verb"
  },
  {
    id: 64,
    title: "Expressing 'No matter' with 无论",
    level: "HSK 4",
    description: "Regardless of conditions",
    example: "无论多忙，我都会给你打电话 (Wúlùn duō máng, wǒ dōu huì gěi nǐ dǎ diànhuà) - No matter how busy I am, I will call you",
    pattern: "无论 + Condition, Subject + 都 + Predicate"
  },
  {
    id: 65,
    title: "Expressing 'Only' with 只有...才...",
    level: "HSK 4",
    description: "Conditional necessity",
    example: "只有努力学习，才能考上大学 (Zhǐyǒu nǔlì xuéxí, cái néng kǎoshàng dàxué) - Only by studying hard can one get into university",
    pattern: "只有 + Condition, 才 + Result"
  },
  {
    id: 66,
    title: "Expressing Difficulty with 难",
    level: "HSK 4",
    description: "Hard to do something",
    example: "这个问题很难回答 (Zhège wèntí hěn nán huídá) - This question is hard to answer",
    pattern: "Subject + 很难 + Verb"
  },
  {
    id: 67,
    title: "Expressing Completion with 完",
    level: "HSK 4",
    description: "Finishing an action completely",
    example: "我看完了这本书 (Wǒ kàn wán le zhè běn shū) - I finished reading this book",
    pattern: "Subject + Verb + 完 + 了 + Object"
  },
  {
    id: 68,
    title: "Expressing 'Rather than' with 与其...不如...",
    level: "HSK 4",
    description: "Preference comparison",
    example: "与其在家看电视，不如出去散步 (Yǔqí zài jiā kàn diànshì, bùrú chūqù sànbù) - Rather than watching TV at home, it's better to go out for a walk",
    pattern: "与其 + Option A, 不如 + Option B"
  },
  {
    id: 69,
    title: "Expressing Trend with 越来越",
    level: "HSK 4",
    description: "Increasingly/more and more",
    example: "天气越来越冷 (Tiānqì yuèláiyuè lěng) - The weather is getting colder and colder",
    pattern: "Subject + 越来越 + Adjective"
  },
  {
    id: 70,
    title: "Expressing 'Whether or not' with 是否",
    level: "HSK 4",
    description: "Formal way to express uncertainty",
    example: "我不知道他是否会来 (Wǒ bù zhīdào tā shìfǒu huì lái) - I don't know whether he will come or not",
    pattern: "Subject + Verb + 是否 + Clause"
  }
];

export const quizQuestions: QuizQuestion[] = [
  // HSK 1 Questions (20 questions)
  {
    question: "Complete the sentence: 我___学生",
    questionChinese: "完成这句话",
    questionPinyin: "wánchéng zhè jù huà",
    options: ["的", "是", "有", "在"],
    optionsPinyin: ["de", "shì", "yǒu", "zài"],
    correct: 1,
    explanation: "是 (shì) is used to express 'to be' in Chinese",
    level: "HSK 1"
  },
  {
    question: "Which is the correct possessive form?",
    questionChinese: "哪个是正确的所有格形式？",
    questionPinyin: "nǎge shì zhèngquè de suǒyǒugé xíngshì?",
    options: ["我书", "我的书", "我有书", "书我的"],
    optionsPinyin: ["wǒ shū", "wǒ de shū", "wǒ yǒu shū", "shū wǒ de"],
    correct: 1,
    explanation: "的 (de) is the possessive particle: 我的书 (my book)",
    level: "HSK 1"
  },
  {
    question: "How do you ask 'What is your name?' in Chinese?",
    questionChinese: "你怎么问'你叫什么名字'？",
    questionPinyin: "nǐ zěnme wèn 'nǐ jiào shénme míngzi'?",
    options: ["你什么名字?", "你叫什么名字?", "什么你的名字?", "名字什么你?"],
    optionsPinyin: ["nǐ shénme míngzi?", "nǐ jiào shénme míngzi?", "shénme nǐ de míngzi?", "míngzi shénme nǐ?"],
    correct: 1,
    explanation: "你叫什么名字? is the correct way to ask someone's name",
    level: "HSK 1"
  },
  {
    question: "How do you say 'I don't have money'?",
    questionChinese: "你怎么说'我没有钱'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ méiyǒu qián'?",
    options: ["我不钱", "我没有钱", "我不有钱", "钱没我"],
    optionsPinyin: ["wǒ bù qián", "wǒ méiyǒu qián", "wǒ bù yǒu qián", "qián méi wǒ"],
    correct: 1,
    explanation: "没有 is used to express 'don't have': 我没有钱",
    level: "HSK 1"
  },
  {
    question: "What measure word is used for books?",
    questionChinese: "书用什么量词？",
    questionPinyin: "shū yòng shénme liàngcí?",
    options: ["个", "本", "只", "张"],
    optionsPinyin: ["gè", "běn", "zhī", "zhāng"],
    correct: 1,
    explanation: "本 is the measure word for books: 一本书 (one book)",
    level: "HSK 1"
  },
  {
    question: "How do you make a yes/no question from '你是学生'?",
    questionChinese: "怎么把'你是学生'变成疑问句？",
    questionPinyin: "zěnme bǎ 'nǐ shì xuésheng' biànchéng yíwènjù?",
    options: ["你是学生什么?", "你是学生吗?", "是你学生?", "学生你是吗?"],
    optionsPinyin: ["nǐ shì xuésheng shénme?", "nǐ shì xuésheng ma?", "shì nǐ xuésheng?", "xuésheng nǐ shì ma?"],
    correct: 1,
    explanation: "Add 吗 at the end to form yes/no questions: 你是学生吗?",
    level: "HSK 1"
  },
  {
    question: "Which sentence correctly uses 有?",
    questionChinese: "哪个句子正确使用了'有'？",
    questionPinyin: "nǎge jùzi zhèngquè shǐyòng le 'yǒu'?",
    options: ["我有很高", "我有是学生", "我有一个哥哥", "我有去学校"],
    optionsPinyin: ["wǒ yǒu hěn gāo", "wǒ yǒu shì xuésheng", "wǒ yǒu yí gè gēge", "wǒ yǒu qù xuéxiào"],
    correct: 2,
    explanation: "有 is used for possession: 我有一个哥哥 (I have an older brother)",
    level: "HSK 1"
  },
  {
    question: "How do you say 'He is tall' in Chinese?",
    questionChinese: "你怎么说'他很高'？",
    questionPinyin: "nǐ zěnme shuō 'tā hěn gāo'?",
    options: ["他是很高", "他很高", "他有高", "他的高"],
    optionsPinyin: ["tā shì hěn gāo", "tā hěn gāo", "tā yǒu gāo", "tā de gāo"],
    correct: 1,
    explanation: "Adjectives don't need 是: 他很高 (He is tall)",
    level: "HSK 1"
  },
  {
    question: "How do you ask 'Do you drink tea or coffee?'",
    questionChinese: "你怎么问'你喝茶还是咖啡'？",
    questionPinyin: "nǐ zěnme wèn 'nǐ hē chá háishì kāfēi'?",
    options: ["你喝茶吗咖啡?", "你喝茶还是咖啡?", "你喝茶和咖啡?", "茶还是咖啡你喝?"],
    optionsPinyin: ["nǐ hē chá ma kāfēi?", "nǐ hē chá háishì kāfēi?", "nǐ hē chá hé kāfēi?", "chá háishì kāfēi nǐ hē?"],
    correct: 1,
    explanation: "Use 还是 for alternative questions: 你喝茶还是咖啡?",
    level: "HSK 1"
  },
  {
    question: "Where should time words be placed?",
    questionChinese: "时间词应该放在哪里？",
    questionPinyin: "shíjiāncí yīnggāi fàng zài nǎlǐ?",
    options: ["我忙今天很", "今天我很忙", "我很忙今天", "很忙我今天"],
    optionsPinyin: ["wǒ máng jīntiān hěn", "jīntiān wǒ hěn máng", "wǒ hěn máng jīntiān", "hěn máng wǒ jīntiān"],
    correct: 1,
    explanation: "Time expressions come before the predicate: 今天我很忙",
    level: "HSK 1"
  },
  {
    question: "How do you say 'The book is on the table'?",
    questionChinese: "你怎么说'书在桌子上'？",
    questionPinyin: "nǐ zěnme shuō 'shū zài zhuōzi shàng'?",
    options: ["书桌子上在", "在书桌子上", "书在桌子上", "桌子上书在"],
    optionsPinyin: ["shū zhuōzi shàng zài", "zài shū zhuōzi shàng", "shū zài zhuōzi shàng", "zhuōzi shàng shū zài"],
    correct: 2,
    explanation: "Use 在 for location: 书在桌子上",
    level: "HSK 1"
  },
  {
    question: "How do you say 'I am 20 years old'?",
    questionChinese: "你怎么说'我二十岁'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ èrshí suì'?",
    options: ["我二十岁", "我有二十岁", "我是二十岁", "二十岁我"],
    optionsPinyin: ["wǒ èrshí suì", "wǒ yǒu èrshí suì", "wǒ shì èrshí suì", "èrshí suì wǒ"],
    correct: 0,
    explanation: "Age doesn't need extra words: 我二十岁",
    level: "HSK 1"
  },
  {
    question: "Which is correct for 'This is my father'?",
    questionChinese: "哪个是正确的'这是我爸爸'？",
    questionPinyin: "nǎge shì zhèngquè de 'zhè shì wǒ bàba'?",
    options: ["这我爸爸", "这是我爸爸", "我爸爸这是", "是这我爸爸"],
    optionsPinyin: ["zhè wǒ bàba", "zhè shì wǒ bàba", "wǒ bàba zhè shì", "shì zhè wǒ bàba"],
    correct: 1,
    explanation: "Use 这是 for introductions: 这是我爸爸",
    level: "HSK 1"
  },
  {
    question: "How do you say 'My car is red'?",
    questionChinese: "你怎么说'我的车是红色的'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ de chē shì hóngsè de'?",
    options: ["我的车红色", "我的车是红色的", "红色我的车", "我的红色车"],
    optionsPinyin: ["wǒ de chē hóngsè", "wǒ de chē shì hóngsè de", "hóngsè wǒ de chē", "wǒ de hóngsè chē"],
    correct: 1,
    explanation: "Colors need 的: 我的车是红色的",
    level: "HSK 1"
  },
  {
    question: "How do you say 'I go to school'?",
    questionChinese: "你怎么说'我去学校'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ qù xuéxiào'?",
    options: ["我学校去", "学校我去", "我去学校", "去我学校"],
    optionsPinyin: ["wǒ xuéxiào qù", "xuéxiào wǒ qù", "wǒ qù xuéxiào", "qù wǒ xuéxiào"],
    correct: 2,
    explanation: "Motion verbs: Subject + 去 + Destination: 我去学校",
    level: "HSK 1"
  },
  {
    question: "Which is correct for 'this person'?",
    questionChinese: "哪个是正确的'这个人'？",
    questionPinyin: "nǎge shì zhèngquè de 'zhège rén'?",
    options: ["这人", "这个人", "人这个", "个这人"],
    optionsPinyin: ["zhè rén", "zhège rén", "rén zhège", "gè zhè rén"],
    correct: 1,
    explanation: "Use measure words with demonstratives: 这个人",
    level: "HSK 1"
  },
  {
    question: "How do you say 'What about you?'",
    questionChinese: "你怎么说'你呢'？",
    questionPinyin: "nǐ zěnme shuō 'nǐ ne'?",
    options: ["你什么?", "你呢?", "你吗?", "你啊?"],
    optionsPinyin: ["nǐ shénme?", "nǐ ne?", "nǐ ma?", "nǐ a?"],
    correct: 1,
    explanation: "Use 呢 for 'what about': 你呢?",
    level: "HSK 1"
  },
  {
    question: "What does verb reduplication express?",
    questionChinese: "动词重叠表达什么？",
    questionPinyin: "dòngcí chóngdié biǎodá shénme?",
    options: ["Past tense", "Future tense", "Brief action", "Continuous action"],
    optionsPinyin: ["", "", "", ""],
    correct: 2,
    explanation: "Verb reduplication (看看) expresses brief, casual actions",
    level: "HSK 1"
  },
  {
    question: "How do you say 'Today's weather is very good'?",
    questionChinese: "你怎么说'今天天气很好'？",
    questionPinyin: "nǐ zěnme shuō 'jīntiān tiānqì hěn hǎo'?",
    options: ["天气今天很好", "今天很好天气", "今天天气很好", "很好今天天气"],
    optionsPinyin: ["tiānqì jīntiān hěn hǎo", "jīntiān hěn hǎo tiānqì", "jīntiān tiānqì hěn hǎo", "hěn hǎo jīntiān tiānqì"],
    correct: 2,
    explanation: "Time + 天气 + adjective: 今天天气很好",
    level: "HSK 1"
  },
  {
    question: "How do you say 'Thank you for your help'?",
    questionChinese: "你怎么说'谢谢你的帮助'？",
    questionPinyin: "nǐ zěnme shuō 'xièxie nǐ de bāngzhù'?",
    options: ["谢谢你帮助", "谢谢你的帮助", "你的帮助谢谢", "帮助谢谢你的"],
    optionsPinyin: ["xièxie nǐ bāngzhù", "xièxie nǐ de bāngzhù", "nǐ de bāngzhù xièxie", "bāngzhù xièxie nǐ de"],
    correct: 1,
    explanation: "Use 的 with 谢谢: 谢谢你的帮助",
    level: "HSK 1"
  },

  // HSK 2 Questions (20 questions)
  {
    question: "How do you say 'I can speak Chinese'?",
    questionChinese: "你怎么说'我会说中文'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ huì shuō zhōngwén'?",
    options: ["我说中文", "我会说中文", "我的说中文", "我是说中文"],
    optionsPinyin: ["wǒ shuō zhōngwén", "wǒ huì shuō zhōngwén", "wǒ de shuō zhōngwén", "wǒ shì shuō zhōngwén"],
    correct: 1,
    explanation: "会 (huì) expresses ability: 我会说中文",
    level: "HSK 2"
  },
  {
    question: "Which sentence correctly uses 了 for past tense?",
    questionChinese: "哪个句子正确使用了'了'表示过去时？",
    questionPinyin: "nǎge jùzi zhèngquè shǐyòng le 'le' biǎoshì guòqù shí?",
    options: ["我吃午饭了", "我了吃午饭", "了我吃午饭", "我吃了午饭"],
    optionsPinyin: ["wǒ chī wǔfàn le", "wǒ le chī wǔfàn", "le wǒ chī wǔfàn", "wǒ chī le wǔfàn"],
    correct: 3,
    explanation: "了 comes after the verb: 我吃了午饭 (I ate lunch)",
    level: "HSK 2"
  },
  {
    question: "How do you say 'I am at school'?",
    questionChinese: "你怎么说'我在学校'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ zài xuéxiào'?",
    options: ["我学校", "我在学校", "学校我", "我有学校"],
    optionsPinyin: ["wǒ xuéxiào", "wǒ zài xuéxiào", "xuéxiào wǒ", "wǒ yǒu xuéxiào"],
    correct: 1,
    explanation: "在 indicates location: 我在学校 (I am at school)",
    level: "HSK 2"
  },
  {
    question: "Which sentence correctly compares using 比?",
    questionChinese: "哪个句子正确使用'比'进行比较？",
    questionPinyin: "nǎge jùzi zhèngquè shǐyòng 'bǐ' jìnxíng bǐjiào?",
    options: ["苹果比贵香蕉", "苹果香蕉比贵", "苹果比香蕉贵", "比苹果香蕉贵"],
    optionsPinyin: ["píngguǒ bǐ guì xiāngjiāo", "píngguǒ xiāngjiāo bǐ guì", "píngguǒ bǐ xiāngjiāo guì", "bǐ píngguǒ xiāngjiāo guì"],
    correct: 2,
    explanation: "Pattern: A 比 B + adjective. 苹果比香蕉贵 (Apples are more expensive than bananas)",
    level: "HSK 2"
  },
  {
    question: "Where should time expressions be placed?",
    questionChinese: "时间表达应该放在哪里？",
    questionPinyin: "shíjiān biǎodá yīnggāi fàng zài nǎlǐ?",
    options: ["我去今天学校", "今天我去学校", "我去学校今天", "去我今天学校"],
    optionsPinyin: ["wǒ qù jīntiān xuéxiào", "jīntiān wǒ qù xuéxiào", "wǒ qù xuéxiào jīntiān", "qù wǒ jīntiān xuéxiào"],
    correct: 1,
    explanation: "Time expressions come before the verb: 今天我去学校",
    level: "HSK 2"
  },
  {
    question: "How do you express 'I want to drink water'?",
    questionChinese: "你怎么说'我想喝水'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ xiǎng hē shuǐ'?",
    options: ["我要喝水", "我想喝水", "我能喝水", "我会喝水"],
    optionsPinyin: ["wǒ yào hē shuǐ", "wǒ xiǎng hē shuǐ", "wǒ néng hē shuǐ", "wǒ huì hē shuǐ"],
    correct: 1,
    explanation: "想 expresses desire: 我想喝水",
    level: "HSK 2"
  },
  {
    question: "Which shows correct directional complement?",
    questionChinese: "哪个显示正确的趋向补语？",
    questionPinyin: "nǎge xiǎnshì zhèngquè de qūxiàng bǔyǔ?",
    options: ["他跑来过了", "他跑过来了", "他来跑过了", "过来他跑了"],
    optionsPinyin: ["tā pǎo lái guò le", "tā pǎo guò lái le", "tā lái pǎo guò le", "guò lái tā pǎo le"],
    correct: 1,
    explanation: "Direction complements follow verbs: 他跑过来了",
    level: "HSK 2"
  },
  {
    question: "How do you say 'I am watching TV'?",
    questionChinese: "你怎么说'我正在看电视'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ zhèngzài kàn diànshì'?",
    options: ["我看电视正在", "正在我看电视", "我正在看电视", "看电视我正在"],
    optionsPinyin: ["wǒ kàn diànshì zhèngzài", "zhèngzài wǒ kàn diànshì", "wǒ zhèngzài kàn diànshì", "kàn diànshì wǒ zhèngzài"],
    correct: 2,
    explanation: "正在 shows ongoing action: 我正在看电视",
    level: "HSK 2"
  },
  {
    question: "How do you express necessity with 要?",
    questionChinese: "你怎么用'要'表达必要性？",
    questionPinyin: "nǐ zěnme yòng 'yào' biǎodá bìyàoxìng?",
    options: ["我要去上班", "要我去上班", "我去要上班", "上班要我去"],
    optionsPinyin: ["wǒ yào qù shàngbān", "yào wǒ qù shàngbān", "wǒ qù yào shàngbān", "shàngbān yào wǒ qù"],
    correct: 0,
    explanation: "要 expresses necessity: 我要去上班",
    level: "HSK 2"
  },
  {
    question: "How do you ask 'How much is this?'",
    questionChinese: "你怎么问'这个多少钱'？",
    questionPinyin: "nǐ zěnme wèn 'zhège duōshao qián'?",
    options: ["这个钱多少?", "多少钱这个?", "这个多少钱?", "钱这个多少?"],
    optionsPinyin: ["zhège qián duōshao?", "duōshao qián zhège?", "zhège duōshao qián?", "qián zhège duōshao?"],
    correct: 2,
    explanation: "Question word order: 这个多少钱?",
    level: "HSK 2"
  },
  {
    question: "How do you express duration?",
    questionChinese: "你怎么表达持续时间？",
    questionPinyin: "nǐ zěnme biǎodá chíxù shíjiān?",
    options: ["我学两年了中文", "我学了两年中文", "两年我学了中文", "中文我学了两年"],
    optionsPinyin: ["wǒ xué liǎng nián le zhōngwén", "wǒ xué le liǎng nián zhōngwén", "liǎng nián wǒ xué le zhōngwén", "zhōngwén wǒ xué le liǎng nián"],
    correct: 1,
    explanation: "Duration pattern: 我学了两年中文",
    level: "HSK 2"
  },
  {
    question: "How do you say 'three times'?",
    questionChinese: "你怎么说'三次'？",
    questionPinyin: "nǐ zěnme shuō 'sān cì'?",
    options: ["三个次", "三次", "次三", "三的次"],
    optionsPinyin: ["sān gè cì", "sān cì", "cì sān", "sān de cì"],
    correct: 1,
    explanation: "Frequency: Number + 次",
    level: "HSK 2"
  },
  {
    question: "How do you say 'the best student'?",
    questionChinese: "你怎么说'最好的学生'？",
    questionPinyin: "nǐ zěnme shuō 'zuì hǎo de xuésheng'?",
    options: ["最好学生", "学生最好", "最好的学生", "学生的最好"],
    optionsPinyin: ["zuì hǎo xuésheng", "xuésheng zuì hǎo", "zuì hǎo de xuésheng", "xuésheng de zuì hǎo"],
    correct: 2,
    explanation: "Superlative: 最 + adjective + 的 + noun",
    level: "HSK 2"
  },
  {
    question: "How do you make a suggestion with 吧?",
    questionChinese: "你怎么用'吧'提建议？",
    questionPinyin: "nǐ zěnme yòng 'ba' tí jiànyì?",
    options: ["走我们吧", "我们吧走", "我们走吧", "吧我们走"],
    optionsPinyin: ["zǒu wǒmen ba", "wǒmen ba zǒu", "wǒmen zǒu ba", "ba wǒmen zǒu"],
    correct: 2,
    explanation: "Suggestions end with 吧: 我们走吧",
    level: "HSK 2"
  },
  {
    question: "Which shows correct double object pattern?",
    questionChinese: "哪个显示正确的双宾语模式？",
    questionPinyin: "nǎge xiǎnshì zhèngquè de shuāng bīnyǔ móshì?",
    options: ["老师中文教我们", "老师教中文我们", "老师教我们中文", "中文老师教我们"],
    optionsPinyin: ["lǎoshī zhōngwén jiāo wǒmen", "lǎoshī jiāo zhōngwén wǒmen", "lǎoshī jiāo wǒmen zhōngwén", "zhōngwén lǎoshī jiāo wǒmen"],
    correct: 2,
    explanation: "Double objects: Verb + Person + Thing",
    level: "HSK 2"
  },
  {
    question: "How do you say 'He wears a red shirt'?",
    questionChinese: "你怎么说'他穿红色的衬衫'？",
    questionPinyin: "nǐ zěnme shuō 'tā chuān hóngsè de chènshān'?",
    options: ["他穿红色衬衫", "他穿红色的衬衫", "红色衬衫他穿", "穿他红色衬衫"],
    optionsPinyin: ["tā chuān hóngsè chènshān", "tā chuān hóngsè de chènshān", "hóngsè chènshān tā chuān", "chuān tā hóngsè chènshān"],
    correct: 1,
    explanation: "Clothing pattern: 穿 + color + 的 + clothing",
    level: "HSK 2"
  },
  {
    question: "How do you say 'I bought a piece of clothing'?",
    questionChinese: "你怎么说'我买了一件衣服'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ mǎi le yí jiàn yīfu'?",
    options: ["我买一件衣服了", "我买了一件衣服", "一件衣服我买了", "买了我一件衣服"],
    optionsPinyin: ["wǒ mǎi yí jiàn yīfu le", "wǒ mǎi le yí jiàn yīfu", "yí jiàn yīfu wǒ mǎi le", "mǎi le wǒ yí jiàn yīfu"],
    correct: 1,
    explanation: "Shopping pattern: 买了 + quantity + item",
    level: "HSK 2"
  },
  {
    question: "How do you say 'I take the subway to work'?",
    questionChinese: "你怎么说'我坐地铁上班'？",
    questionPinyin: "nǐ zěnme shuō 'wǒ zuò dìtiě shàngbān'?",
    options: ["我坐地铁上班", "我上班坐地铁", "坐地铁我上班", "地铁我坐上班"],
    optionsPinyin: ["wǒ zuò dìtiě shàngbān", "wǒ shàngbān zuò dìtiě", "zuò dìtiě wǒ shàngbān", "dìtiě wǒ zuò shàngbān"],
    correct: 0,
    explanation: "Transportation: 坐 + vehicle + activity",
    level: "HSK 2"
  },
  {
    question: "How do you say 'We'll meet at 3 o'clock'?",
    questionChinese: "你怎么说'我们三点见面'？",
    questionPinyin: "nǐ zěnme shuō 'wǒmen sān diǎn jiànmiàn'?",
    options: ["我们见面三点", "三点我们见面", "我们三点见面", "见面我们三点"],
    optionsPinyin: ["wǒmen jiànmiàn sān diǎn", "sān diǎn wǒmen jiànmiàn", "wǒmen sān diǎn jiànmiàn", "jiànmiàn wǒmen sān diǎn"],
    correct: 2,
    explanation: "Time arrangement: Subject + time + verb",
    level: "HSK 2"
  },
  {
    question: "What's the difference between 能 and 会?",
    questionChinese: "'能'和'会'有什么区别？",
    questionPinyin: "'néng' hé 'huì' yǒu shénme qūbié?",
    options: ["No difference", "能 is permission, 会 is ability", "会 is permission, 能 is ability", "Both mean 'want'"],
    optionsPinyin: ["", "", "", ""],
    correct: 1,
    explanation: "能 expresses permission/possibility, 会 expresses learned ability",
    level: "HSK 2"
  },

  // HSK 3 Questions (15 questions)
  {
    question: "How do you express 'I have been learning for 2 years'?",
    questionChinese: "你怎么表达'我学了两年了'？",
    options: ["我学了两年", "我学两年了", "我学了两年了", "两年我学了"],
    correct: 2,
    explanation: "Duration uses: Verb + 了 + time + 了. 我学了两年了",
    level: "HSK 3"
  },
  {
    question: "Which sentence shows ongoing action?",
    questionChinese: "哪个句子显示正在进行的动作？",
    options: ["我看书", "我在看书", "我看了书", "我看过书"],
    correct: 1,
    explanation: "在 + verb expresses ongoing action: 我在看书 (I am reading)",
    level: "HSK 3"
  },
  {
    question: "How do you express past experience with 过?",
    questionChinese: "你怎么用'过'表达过去的经历？",
    options: ["我去中国", "我去了中国", "我去过中国", "我在去中国"],
    correct: 2,
    explanation: "过 indicates past experience: 我去过中国 (I have been to China)",
    level: "HSK 3"
  },
  {
    question: "Which sentence correctly uses the 把 structure?",
    questionChinese: "哪个句子正确使用了'把'字句？",
    options: ["我把书桌子上放", "我书把放桌子上", "我把书放在桌子上", "把我书放桌子上"],
    correct: 2,
    explanation: "把 structure: Subject + 把 + object + verb + complement",
    level: "HSK 3"
  },
  {
    question: "How do you express 'The book was read by me'?",
    questionChinese: "你怎么说'书被我看了'？",
    options: ["书我看了", "我看了书", "书被我看了", "被我看书了"],
    correct: 2,
    explanation: "Passive voice uses 被: 书被我看了 (The book was read by me)",
    level: "HSK 3"
  },
  {
    question: "How do you say 'I can understand Chinese'?",
    questionChinese: "你怎么说'我看得懂中文'？",
    options: ["我看懂中文", "我看得懂中文", "我懂看中文", "我中文看懂"],
    correct: 1,
    explanation: "Potential complement: 看得懂 (can understand by reading)",
    level: "HSK 3"
  },
  {
    question: "How do you express change with 了?",
    questionChinese: "你怎么用'了'表达变化？",
    options: ["天气了冷", "了天气冷", "天气冷了", "冷了天气"],
    correct: 2,
    explanation: "Change of state: Subject + adjective + 了",
    level: "HSK 3"
  },
  {
    question: "How do you say 'Besides Chinese, I also speak English'?",
    questionChinese: "你怎么说'除了中文以外，我还会英文'？",
    options: ["除了中文，我还会英文", "除了中文以外，我还会英文", "中文以外除了，我还会英文", "我还会英文除了中文以外"],
    correct: 1,
    explanation: "除了...以外 expresses 'besides/except'",
    level: "HSK 3"
  },
  {
    question: "How do you express simultaneous actions?",
    questionChinese: "你怎么表达同时进行的动作？",
    options: ["我吃饭看电视一边一边", "我一边吃饭一边看电视", "一边我吃饭看电视一边", "吃饭我一边看电视一边"],
    correct: 1,
    explanation: "Simultaneous: 一边...一边...",
    level: "HSK 3"
  },
  {
    question: "How do you say 'I almost was late'?",
    questionChinese: "你怎么说'我差点儿迟到了'？",
    options: ["我差点儿迟到了", "差点儿我迟到了", "我迟到差点儿了", "迟到我差点儿了"],
    correct: 0,
    explanation: "差点儿 expresses 'almost': 我差点儿迟到了",
    level: "HSK 3"
  },
  {
    question: "How do you express extreme degree?",
    questionChinese: "你怎么表达极端程度？",
    options: ["今天热极", "今天极热了", "今天热极了", "极了今天热"],
    correct: 2,
    explanation: "Extreme degree: Adjective + 极了",
    level: "HSK 3"
  },
  {
    question: "How do you express sequence?",
    questionChinese: "你怎么表达顺序？",
    options: ["我吃饭先，做作业然后", "先我吃饭，然后做作业", "我先吃饭，然后做作业", "吃饭先我，然后做作业"],
    correct: 2,
    explanation: "Sequence: 先...然后...",
    level: "HSK 3"
  },
  {
    question: "How do you express probability?",
    questionChinese: "你怎么表达可能性？",
    options: ["他来大概三点", "大概他三点来", "他大概三点来", "三点他大概来"],
    correct: 2,
    explanation: "Probability words come before the predicate",
    level: "HSK 3"
  },
  {
    question: "How do you say 'I saw him just now'?",
    questionChinese: "你怎么说'我刚才见过他'？",
    options: ["我见过他刚才", "刚才我见过他", "我刚才见过他", "见过我他刚才"],
    correct: 2,
    explanation: "Recent past: Subject + 刚才 + verb + object",
    level: "HSK 3"
  },
  {
    question: "What's the difference between 看见 and 看到?",
    questionChinese: "'看见'和'看到'有什么区别？",
    options: ["No difference", "看见 is intentional, 看到 is accidental", "看到 is intentional, 看见 is accidental", "Both mean 'look'"],
    correct: 1,
    explanation: "看见 implies seeing accidentally, 看到 implies seeing as a result of looking",
    level: "HSK 3"
  },

  // HSK 4 Questions (15 questions)
  {
    question: "Which sentence correctly uses 如果...就...?",
    questionChinese: "哪个句子正确使用了'如果...就...'？",
    options: ["如果下雨就我不去", "如果下雨，就我不去", "如果下雨，我就不去", "如果下雨我就不去"],
    correct: 2,
    explanation: "Conditional: 如果 + condition, subject + 就 + result",
    level: "HSK 4"
  },
  {
    question: "How do you emphasize 'when' something happened using 是...的?",
    questionChinese: "你怎么用'是...的'强调'什么时候'发生的？",
    options: ["我昨天是来的", "我是昨天来的", "是我昨天来的", "昨天我是来的"],
    correct: 1,
    explanation: "是...的 emphasis: Subject + 是 + [emphasized part] + verb + 的",
    level: "HSK 4"
  },
  {
    question: "Which sentence correctly uses 虽然...但是...?",
    questionChinese: "哪个句子正确使用了'虽然...但是...'？",
    options: ["虽然他忙但是来了", "虽然他忙，但是还是来了", "他虽然忙，但是来了", "虽然忙他，但是来了"],
    correct: 1,
    explanation: "Contrast: 虽然 + clause, 但是 + contrasting clause",
    level: "HSK 4"
  },
  {
    question: "How do you express purpose using 为了?",
    questionChinese: "你怎么用'为了'表达目的？",
    options: ["学中文为了我练习", "我为了学中文练习", "为了学中文，我练习", "我练习为了学中文"],
    correct: 2,
    explanation: "Purpose: 为了 + purpose, subject + main action",
    level: "HSK 4"
  },
  {
    question: "Which sentence correctly expresses degree with 得?",
    questionChinese: "哪个句子正确使用'得'表达程度？",
    options: ["他跑很快得", "他得跑很快", "他跑得很快", "得他跑很快"],
    correct: 2,
    explanation: "Degree complement: Subject + verb + 得 + adjective/adverb",
    level: "HSK 4"
  },
  {
    question: "How do you express causation?",
    questionChinese: "你怎么表达使动？",
    options: ["老师我们让写作业", "让老师我们写作业", "老师让我们写作业", "我们老师让写作业"],
    correct: 2,
    explanation: "Causative: Subject + 让/叫/使 + person + verb + object",
    level: "HSK 4"
  },
  {
    question: "How do you express 'as soon as'?",
    questionChinese: "你怎么表达'一...就...'？",
    options: ["我回家一就睡觉了", "我一回家就睡觉了", "一我回家就睡觉了", "我回家就一睡觉了"],
    correct: 1,
    explanation: "Immediate sequence: 一...就...",
    level: "HSK 4"
  },
  {
    question: "How do you express continuous action?",
    questionChinese: "你怎么表达持续动作？",
    options: ["雨下不停地", "不停地雨下", "雨不停地下", "下雨不停地"],
    correct: 2,
    explanation: "Continuous: Subject + 不停地 + verb",
    level: "HSK 4"
  },
  {
    question: "How do you express 'no matter'?",
    questionChinese: "你怎么表达'无论'？",
    options: ["无论多忙，我都会打电话", "多忙无论，我都会打电话", "我都会打电话无论多忙", "无论我都会打电话多忙"],
    correct: 0,
    explanation: "无论 + condition, subject + 都 + predicate",
    level: "HSK 4"
  },
  {
    question: "How do you express 'only...can'?",
    questionChinese: "你怎么表达'只有...才...'？",
    options: ["只有努力学习，考上大学才能", "只有努力学习，才能考上大学", "努力学习只有，才能考上大学", "才能考上大学只有努力学习"],
    correct: 1,
    explanation: "Conditional necessity: 只有...才...",
    level: "HSK 4"
  },
  {
    question: "How do you express difficulty?",
    questionChinese: "你怎么表达困难？",
    options: ["这个问题回答很难", "很难这个问题回答", "这个问题很难回答", "回答这个问题很难"],
    correct: 2,
    explanation: "Difficulty: Subject + 很难 + verb",
    level: "HSK 4"
  },
  {
    question: "How do you express completion?",
    questionChinese: "你怎么表达完成？",
    options: ["我看这本书完了", "我看完这本书了", "我看完了这本书", "完了我看这本书"],
    correct: 2,
    explanation: "Completion: Verb + 完 + 了 + object",
    level: "HSK 4"
  },
  {
    question: "How do you express preference comparison?",
    questionChinese: "你怎么表达'与其...不如...'？",
    options: ["与其看电视在家，不如出去散步", "与其在家看电视，不如出去散步", "在家看电视与其，不如出去散步", "不如出去散步与其在家看电视"],
    correct: 1,
    explanation: "Preference: 与其...不如...",
    level: "HSK 4"
  },
  {
    question: "How do you express increasing trend?",
    questionChinese: "你怎么表达趋势？",
    options: ["天气冷越来越", "越来越天气冷", "天气越来越冷", "冷天气越来越"],
    correct: 2,
    explanation: "Trend: Subject + 越来越 + adjective",
    level: "HSK 4"
  },
  {
    question: "How do you express uncertainty formally?",
    questionChinese: "你怎么正式地表达不确定性？",
    options: ["我不知道他会来是否", "我不知道是否他会来", "是否我不知道他会来", "我是否不知道他会来"],
    correct: 1,
    explanation: "Formal uncertainty: Verb + 是否 + clause",
    level: "HSK 4"
  }
];