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
  // HSK 1 Grammar Topics - 15 lessons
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
    title: "Demonstratives 这 and 那",
    level: "HSK 1",
    description: "This and that in Chinese",
    example: "这个人很好 (Zhège rén hěn hǎo) - This person is very nice",
    pattern: "这/那 + Measure Word + Noun",
    vocabulary: [
      { chinese: "这", pinyin: "zhè", english: "this" },
      { chinese: "那", pinyin: "nà", english: "that" },
      { chinese: "这个", pinyin: "zhège", english: "this (one)" },
      { chinese: "那个", pinyin: "nàge", english: "that (one)" },
      { chinese: "人", pinyin: "rén", english: "person" }
    ]
  },
  {
    id: 13,
    title: "Basic Verbs of Motion",
    level: "HSK 1",
    description: "来, 去, 回 usage",
    example: "我去学校 (Wǒ qù xuéxiào) - I go to school",
    pattern: "Subject + Motion Verb + Destination",
    vocabulary: [
      { chinese: "去", pinyin: "qù", english: "go" },
      { chinese: "来", pinyin: "lái", english: "come" },
      { chinese: "回", pinyin: "huí", english: "return" },
      { chinese: "学校", pinyin: "xuéxiào", english: "school" },
      { chinese: "家", pinyin: "jiā", english: "home" }
    ]
  },
  {
    id: 14,
    title: "Basic Weather Expressions",
    level: "HSK 1",
    description: "天气 patterns and usage",
    example: "今天天气很好 (Jīntiān tiānqì hěn hǎo) - Today's weather is very good",
    pattern: "Time + 天气 + Adjective",
    vocabulary: [
      { chinese: "天气", pinyin: "tiānqì", english: "weather" },
      { chinese: "冷", pinyin: "lěng", english: "cold" },
      { chinese: "热", pinyin: "rè", english: "hot" },
      { chinese: "下雨", pinyin: "xià yǔ", english: "rain" },
      { chinese: "晴天", pinyin: "qíngtiān", english: "sunny day" }
    ]
  },
  {
    id: 15,
    title: "Greetings and Polite Expressions",
    level: "HSK 1",
    description: "你好, 谢谢, 再见 usage",
    example: "谢谢你的帮助 (Xièxie nǐ de bāngzhù) - Thank you for your help",
    pattern: "谢谢 + 你的 + Noun",
    vocabulary: [
      { chinese: "你好", pinyin: "nǐ hǎo", english: "hello" },
      { chinese: "谢谢", pinyin: "xièxie", english: "thank you" },
      { chinese: "再见", pinyin: "zàijiàn", english: "goodbye" },
      { chinese: "对不起", pinyin: "duìbuqǐ", english: "sorry" },
      { chinese: "帮助", pinyin: "bāngzhù", english: "help" }
    ]
  },

  // HSK 2 Grammar Topics - 15 lessons
  {
    id: 16,
    title: "Aspect Particle 了",
    level: "HSK 2",
    description: "Indicating completed actions",
    example: "我吃了饭 (Wǒ chī le fàn) - I ate",
    pattern: "Subject + Verb + 了 + Object",
    additionalExamples: ["他去了中国 - He went to China", "我买了一本书 - I bought a book"],
    vocabulary: [
      { chinese: "了", pinyin: "le", english: "aspect particle (completion)" },
      { chinese: "吃", pinyin: "chī", english: "eat" },
      { chinese: "饭", pinyin: "fàn", english: "meal, rice" },
      { chinese: "买", pinyin: "mǎi", english: "buy" },
      { chinese: "中国", pinyin: "Zhōngguó", english: "China" }
    ]
  },
  {
    id: 17,
    title: "Aspect Particle 过",
    level: "HSK 2",
    description: "Indicating past experience",
    example: "我去过北京 (Wǒ qù guò Běijīng) - I have been to Beijing",
    pattern: "Subject + Verb + 过 + Object",
    additionalExamples: ["你吃过中国菜吗? - Have you eaten Chinese food?", "我看过这个电影 - I've seen this movie"],
    vocabulary: [
      { chinese: "过", pinyin: "guò", english: "aspect particle (experience)" },
      { chinese: "北京", pinyin: "Běijīng", english: "Beijing" },
      { chinese: "中国菜", pinyin: "Zhōngguó cài", english: "Chinese food" },
      { chinese: "电影", pinyin: "diànyǐng", english: "movie" },
      { chinese: "看", pinyin: "kàn", english: "see, watch" }
    ]
  },
  {
    id: 18,
    title: "Modal Verbs 想, 要, 会",
    level: "HSK 2",
    description: "Expressing desire, intention, and ability",
    example: "我想学中文 (Wǒ xiǎng xué Zhōngwén) - I want to learn Chinese",
    pattern: "Subject + Modal Verb + Verb + Object",
    additionalExamples: ["他会说英语 - He can speak English", "我要买东西 - I want to buy things"],
    vocabulary: [
      { chinese: "想", pinyin: "xiǎng", english: "want to, think" },
      { chinese: "要", pinyin: "yào", english: "want, need" },
      { chinese: "会", pinyin: "huì", english: "can, know how to" },
      { chinese: "学", pinyin: "xué", english: "learn, study" },
      { chinese: "中文", pinyin: "Zhōngwén", english: "Chinese language" },
      { chinese: "英语", pinyin: "Yīngyǔ", english: "English" }
    ]
  },
  {
    id: 19,
    title: "Comparison with 比",
    level: "HSK 2",
    description: "Comparing two things",
    example: "他比我高 (Tā bǐ wǒ gāo) - He is taller than me",
    pattern: "A + 比 + B + Adjective",
    additionalExamples: ["这个比那个贵 - This is more expensive than that", "今天比昨天冷 - Today is colder than yesterday"],
    vocabulary: [
      { chinese: "比", pinyin: "bǐ", english: "than, compared to" },
      { chinese: "贵", pinyin: "guì", english: "expensive" },
      { chinese: "便宜", pinyin: "piányi", english: "cheap" },
      { chinese: "快", pinyin: "kuài", english: "fast" },
      { chinese: "慢", pinyin: "màn", english: "slow" }
    ]
  },
  {
    id: 20,
    title: "Duration with Time Complements",
    level: "HSK 2",
    description: "Expressing how long an action takes",
    example: "我学了两年中文 (Wǒ xué le liǎng nián Zhōngwén) - I studied Chinese for two years",
    pattern: "Subject + Verb + 了 + Duration + Object",
    additionalExamples: ["他睡了八个小时 - He slept for 8 hours", "我等了一个小时 - I waited for one hour"],
    vocabulary: [
      { chinese: "年", pinyin: "nián", english: "year" },
      { chinese: "小时", pinyin: "xiǎoshí", english: "hour" },
      { chinese: "分钟", pinyin: "fēnzhōng", english: "minute" },
      { chinese: "睡", pinyin: "shuì", english: "sleep" },
      { chinese: "等", pinyin: "děng", english: "wait" }
    ]
  },
  {
    id: 21,
    title: "Directional Complements 来/去",
    level: "HSK 2",
    description: "Indicating direction of movement",
    example: "他走进来了 (Tā zǒu jìnlái le) - He walked in",
    pattern: "Verb + Direction + 来/去",
    additionalExamples: ["请进来 - Please come in", "他跑出去了 - He ran out"],
    vocabulary: [
      { chinese: "进", pinyin: "jìn", english: "enter" },
      { chinese: "出", pinyin: "chū", english: "exit, out" },
      { chinese: "上", pinyin: "shàng", english: "up" },
      { chinese: "下", pinyin: "xià", english: "down" },
      { chinese: "走", pinyin: "zǒu", english: "walk" },
      { chinese: "跑", pinyin: "pǎo", english: "run" }
    ]
  },
  {
    id: 22,
    title: "Preposition 给",
    level: "HSK 2",
    description: "Expressing 'to' or 'for' someone",
    example: "我给你打电话 (Wǒ gěi nǐ dǎ diànhuà) - I'll call you",
    pattern: "Subject + 给 + Recipient + Verb + Object",
    additionalExamples: ["他给我一本书 - He gave me a book", "我给妈妈买礼物 - I buy gifts for mom"],
    vocabulary: [
      { chinese: "给", pinyin: "gěi", english: "give, to, for" },
      { chinese: "打电话", pinyin: "dǎ diànhuà", english: "make a phone call" },
      { chinese: "礼物", pinyin: "lǐwù", english: "gift" },
      { chinese: "送", pinyin: "sòng", english: "give as a gift" }
    ]
  },
  {
    id: 23,
    title: "Preposition 从",
    level: "HSK 2",
    description: "Indicating starting point",
    example: "我从家到学校 (Wǒ cóng jiā dào xuéxiào) - I go from home to school",
    pattern: "从 + Starting Point + 到 + Ending Point",
    additionalExamples: ["从早到晚 - From morning to night", "从这里到那里 - From here to there"],
    vocabulary: [
      { chinese: "从", pinyin: "cóng", english: "from" },
      { chinese: "到", pinyin: "dào", english: "to, arrive" },
      { chinese: "早", pinyin: "zǎo", english: "early, morning" },
      { chinese: "晚", pinyin: "wǎn", english: "late, evening" },
      { chinese: "这里", pinyin: "zhèlǐ", english: "here" },
      { chinese: "那里", pinyin: "nàlǐ", english: "there" }
    ]
  },
  {
    id: 24,
    title: "Conjunction 因为...所以",
    level: "HSK 2",
    description: "Expressing cause and effect",
    example: "因为下雨，所以我没去 (Yīnwèi xià yǔ, suǒyǐ wǒ méi qù) - Because it rained, I didn't go",
    pattern: "因为 + Cause, 所以 + Effect",
    additionalExamples: ["因为太贵，所以我不买 - Because it's too expensive, I won't buy it"],
    vocabulary: [
      { chinese: "因为", pinyin: "yīnwèi", english: "because" },
      { chinese: "所以", pinyin: "suǒyǐ", english: "therefore, so" },
      { chinese: "太", pinyin: "tài", english: "too" },
      { chinese: "下雨", pinyin: "xià yǔ", english: "rain" }
    ]
  },
  {
    id: 25,
    title: "Conjunction 但是/可是",
    level: "HSK 2",
    description: "Expressing contrast",
    example: "我很累，但是我要工作 (Wǒ hěn lèi, dànshì wǒ yào gōngzuò) - I'm tired, but I have to work",
    pattern: "Statement 1, 但是/可是 + Statement 2",
    additionalExamples: ["他很聪明，可是很懒 - He's smart, but lazy"],
    vocabulary: [
      { chinese: "但是", pinyin: "dànshì", english: "but, however" },
      { chinese: "可是", pinyin: "kěshì", english: "but, however" },
      { chinese: "累", pinyin: "lèi", english: "tired" },
      { chinese: "工作", pinyin: "gōngzuò", english: "work" },
      { chinese: "聪明", pinyin: "cōngming", english: "smart" },
      { chinese: "懒", pinyin: "lǎn", english: "lazy" }
    ]
  },
  {
    id: 26,
    title: "Adverb 就",
    level: "HSK 2",
    description: "Indicating immediacy or emphasis",
    example: "我马上就来 (Wǒ mǎshàng jiù lái) - I'll come right away",
    pattern: "Subject + Time/Condition + 就 + Verb",
    additionalExamples: ["他一回家就睡觉 - He sleeps as soon as he gets home"],
    vocabulary: [
      { chinese: "就", pinyin: "jiù", english: "then, right away" },
      { chinese: "马上", pinyin: "mǎshàng", english: "immediately" },
      { chinese: "一...就...", pinyin: "yī...jiù...", english: "as soon as" },
      { chinese: "回家", pinyin: "huí jiā", english: "go home" },
      { chinese: "睡觉", pinyin: "shuì jiào", english: "sleep" }
    ]
  },
  {
    id: 27,
    title: "Adverb 才",
    level: "HSK 2",
    description: "Indicating lateness or only then",
    example: "他十点才来 (Tā shí diǎn cái lái) - He didn't come until 10 o'clock",
    pattern: "Subject + Time + 才 + Verb",
    additionalExamples: ["我昨天才知道 - I only found out yesterday"],
    vocabulary: [
      { chinese: "才", pinyin: "cái", english: "only then, not until" },
      { chinese: "点", pinyin: "diǎn", english: "o'clock" },
      { chinese: "知道", pinyin: "zhīdào", english: "know" },
      { chinese: "刚才", pinyin: "gāngcái", english: "just now" }
    ]
  },
  {
    id: 28,
    title: "Resultative Complement 到",
    level: "HSK 2",
    description: "Indicating successful completion",
    example: "我找到了 (Wǒ zhǎodào le) - I found it",
    pattern: "Verb + 到",
    additionalExamples: ["你听到了吗? - Did you hear it?", "我看到他了 - I saw him"],
    vocabulary: [
      { chinese: "到", pinyin: "dào", english: "resultative complement" },
      { chinese: "找", pinyin: "zhǎo", english: "look for" },
      { chinese: "听", pinyin: "tīng", english: "listen, hear" },
      { chinese: "看", pinyin: "kàn", english: "see, look" },
      { chinese: "找到", pinyin: "zhǎodào", english: "find" }
    ]
  },
  {
    id: 29,
    title: "Verb Reduplication",
    level: "HSK 2",
    description: "Making verbs casual or tentative",
    example: "我看看 (Wǒ kànkan) - Let me take a look",
    pattern: "Verb + Verb or Verb + 一 + Verb",
    additionalExamples: ["试试 - try it", "想一想 - think about it"],
    vocabulary: [
      { chinese: "看看", pinyin: "kànkan", english: "take a look" },
      { chinese: "试试", pinyin: "shìshi", english: "try" },
      { chinese: "想想", pinyin: "xiǎngxiang", english: "think about" },
      { chinese: "说说", pinyin: "shuōshuo", english: "talk about" },
      { chinese: "听听", pinyin: "tīngting", english: "listen" }
    ]
  },
  {
    id: 30,
    title: "Expressing 'A little bit' with 一点儿",
    level: "HSK 2",
    description: "Modifying adjectives and verbs",
    example: "有一点儿贵 (Yǒu yìdiǎnr guì) - A little expensive",
    pattern: "有 + 一点儿 + Adjective or Verb + 一点儿 + Object",
    additionalExamples: ["我有一点儿累 - I'm a little tired", "请说慢一点儿 - Please speak a little slower"],
    vocabulary: [
      { chinese: "一点儿", pinyin: "yìdiǎnr", english: "a little bit" },
      { chinese: "有点儿", pinyin: "yǒudiǎnr", english: "a bit (negative connotation)" },
      { chinese: "慢", pinyin: "màn", english: "slow" },
      { chinese: "说", pinyin: "shuō", english: "speak, say" }
    ]
  },

  // HSK 3 Grammar Topics - 20 lessons
  {
    id: 31,
    title: "Aspect Particle 着",
    level: "HSK 3",
    description: "Indicating ongoing state or action",
    example: "门开着 (Mén kāizhe) - The door is open",
    pattern: "Verb + 着",
    additionalExamples: ["他坐着 - He is sitting", "墙上挂着一幅画 - A painting is hanging on the wall"],
    vocabulary: [
      { chinese: "着", pinyin: "zhe", english: "aspect particle (continuous state)" },
      { chinese: "开", pinyin: "kāi", english: "open" },
      { chinese: "门", pinyin: "mén", english: "door" },
      { chinese: "坐", pinyin: "zuò", english: "sit" },
      { chinese: "挂", pinyin: "guà", english: "hang" },
      { chinese: "墙", pinyin: "qiáng", english: "wall" }
    ]
  },
  {
    id: 32,
    title: "把 Construction",
    level: "HSK 3",
    description: "Emphasizing the disposal or handling of objects",
    example: "我把书放在桌子上了 (Wǒ bǎ shū fàng zài zhuōzi shàng le) - I put the book on the table",
    pattern: "Subject + 把 + Object + Verb + Other Elements",
    additionalExamples: ["请把门关上 - Please close the door", "他把作业做完了 - He finished his homework"],
    vocabulary: [
      { chinese: "把", pinyin: "bǎ", english: "disposal marker" },
      { chinese: "放", pinyin: "fàng", english: "put, place" },
      { chinese: "关", pinyin: "guān", english: "close" },
      { chinese: "作业", pinyin: "zuòyè", english: "homework" },
      { chinese: "完", pinyin: "wán", english: "finish" }
    ]
  },
  {
    id: 33,
    title: "被 Construction (Passive Voice)",
    level: "HSK 3",
    description: "Expressing passive actions",
    example: "我的手机被偷了 (Wǒ de shǒujī bèi tōu le) - My phone was stolen",
    pattern: "Subject + 被 + (Agent) + Verb + Other Elements",
    additionalExamples: ["他被老师批评了 - He was criticized by the teacher", "书被我弄丢了 - The book was lost by me"],
    vocabulary: [
      { chinese: "被", pinyin: "bèi", english: "passive marker" },
      { chinese: "偷", pinyin: "tōu", english: "steal" },
      { chinese: "手机", pinyin: "shǒujī", english: "mobile phone" },
      { chinese: "批评", pinyin: "pīpíng", english: "criticize" },
      { chinese: "弄", pinyin: "nòng", english: "do, make" },
      { chinese: "丢", pinyin: "diū", english: "lose" }
    ]
  },
  {
    id: 34,
    title: "Potential Complements",
    level: "HSK 3",
    description: "Expressing ability or possibility",
    example: "我听得懂中文 (Wǒ tīng de dǒng Zhōngwén) - I can understand Chinese (by listening)",
    pattern: "Verb + 得/不 + Complement",
    additionalExamples: ["我吃得完 - I can finish eating", "他看不见 - He can't see"],
    vocabulary: [
      { chinese: "得", pinyin: "de", english: "potential complement marker (can)" },
      { chinese: "懂", pinyin: "dǒng", english: "understand" },
      { chinese: "见", pinyin: "jiàn", english: "see" },
      { chinese: "完", pinyin: "wán", english: "finish" },
      { chinese: "清楚", pinyin: "qīngchu", english: "clear" }
    ]
  },
  {
    id: 35,
    title: "Resultative Complements",
    level: "HSK 3",
    description: "Indicating the result of an action",
    example: "我听懂了 (Wǒ tīng dǒng le) - I understood (by listening)",
    pattern: "Verb + Result",
    additionalExamples: ["他做完了作业 - He finished doing homework", "我看清楚了 - I saw clearly"],
    vocabulary: [
      { chinese: "懂", pinyin: "dǒng", english: "understand" },
      { chinese: "完", pinyin: "wán", english: "finish" },
      { chinese: "清楚", pinyin: "qīngchu", english: "clear" },
      { chinese: "好", pinyin: "hǎo", english: "well, good" },
      { chinese: "错", pinyin: "cuò", english: "wrong" }
    ]
  },
  {
    id: 36,
    title: "Degree Complement with 得",
    level: "HSK 3",
    description: "Describing the degree or manner of an action",
    example: "他跑得很快 (Tā pǎo de hěn kuài) - He runs very fast",
    pattern: "Verb + 得 + Adjective/Phrase",
    additionalExamples: ["她说得很好 - She speaks very well", "我累得不想动 - I'm so tired I don't want to move"],
    vocabulary: [
      { chinese: "得", pinyin: "de", english: "degree complement marker" },
      { chinese: "快", pinyin: "kuài", english: "fast" },
      { chinese: "好", pinyin: "hǎo", english: "well" },
      { chinese: "动", pinyin: "dòng", english: "move" },
      { chinese: "累", pinyin: "lèi", english: "tired" }
    ]
  },
  {
    id: 37,
    title: "Expressing 'More and More' with 越来越",
    level: "HSK 3",
    description: "Indicating progressive change",
    example: "天气越来越冷 (Tiānqì yuè lái yuè lěng) - The weather is getting colder and colder",
    pattern: "越来越 + Adjective/Verb",
    additionalExamples: ["他越来越高 - He's getting taller and taller", "我越来越喜欢中文 - I like Chinese more and more"],
    vocabulary: [
      { chinese: "越来越", pinyin: "yuè lái yuè", english: "more and more" },
      { chinese: "冷", pinyin: "lěng", english: "cold" },
      { chinese: "热", pinyin: "rè", english: "hot" },
      { chinese: "喜欢", pinyin: "xǐhuan", english: "like" }
    ]
  },
  {
    id: 38,
    title: "Expressing 'The more... the more...' with 越...越...",
    level: "HSK 3",
    description: "Showing correlation between two changes",
    example: "越学越有意思 (Yuè xué yuè yǒu yìsi) - The more you study, the more interesting it becomes",
    pattern: "越 + Verb/Adj + 越 + Verb/Adj",
    additionalExamples: ["越吃越想吃 - The more you eat, the more you want to eat"],
    vocabulary: [
      { chinese: "越...越...", pinyin: "yuè...yuè...", english: "the more...the more..." },
      { chinese: "有意思", pinyin: "yǒu yìsi", english: "interesting" },
      { chinese: "想", pinyin: "xiǎng", english: "want" }
    ]
  },
  {
    id: 39,
    title: "Expressing 'As soon as' with 一...就...",
    level: "HSK 3",
    description: "Indicating immediate succession",
    example: "我一回家就做作业 (Wǒ yī huí jiā jiù zuò zuòyè) - As soon as I get home, I do homework",
    pattern: "Subject + 一 + Verb1 + 就 + Verb2",
    additionalExamples: ["他一看到我就笑了 - He smiled as soon as he saw me"],
    vocabulary: [
      { chinese: "一...就...", pinyin: "yī...jiù...", english: "as soon as" },
      { chinese: "回家", pinyin: "huí jiā", english: "return home" },
      { chinese: "做", pinyin: "zuò", english: "do" },
      { chinese: "笑", pinyin: "xiào", english: "smile, laugh" }
    ]
  },
  {
    id: 40,
    title: "Expressing 'Not only... but also...' with 不但...而且...",
    level: "HSK 3",
    description: "Adding emphasis to multiple qualities",
    example: "他不但聪明而且努力 (Tā bùdàn cōngming érqiě nǔlì) - He is not only smart but also hardworking",
    pattern: "不但 + Statement1 + 而且 + Statement2",
    additionalExamples: ["这个菜不但好吃而且便宜 - This dish is not only delicious but also cheap"],
    vocabulary: [
      { chinese: "不但", pinyin: "bùdàn", english: "not only" },
      { chinese: "而且", pinyin: "érqiě", english: "but also, moreover" },
      { chinese: "努力", pinyin: "nǔlì", english: "hardworking, work hard" },
      { chinese: "好吃", pinyin: "hǎochī", english: "delicious" }
    ]
  },
  {
    id: 41,
    title: "Expressing 'Although' with 虽然...但是...",
    level: "HSK 3",
    description: "Showing concession",
    example: "虽然很累，但是我很高兴 (Suīrán hěn lèi, dànshì wǒ hěn gāoxìng) - Although I'm tired, I'm happy",
    pattern: "虽然 + Statement1, 但是 + Statement2",
    additionalExamples: ["虽然下雨，但是我还是去了 - Although it rained, I still went"],
    vocabulary: [
      { chinese: "虽然", pinyin: "suīrán", english: "although" },
      { chinese: "但是", pinyin: "dànshì", english: "but" },
      { chinese: "高兴", pinyin: "gāoxìng", english: "happy" },
      { chinese: "还是", pinyin: "háishi", english: "still" }
    ]
  },
  {
    id: 42,
    title: "Expressing 'If' with 如果/要是...就...",
    level: "HSK 3",
    description: "Conditional sentences",
    example: "如果明天下雨，我就不去了 (Rúguǒ míngtiān xià yǔ, wǒ jiù bú qù le) - If it rains tomorrow, I won't go",
    pattern: "如果/要是 + Condition, 就 + Result",
    additionalExamples: ["要是你有时间，就来找我 - If you have time, come find me"],
    vocabulary: [
      { chinese: "如果", pinyin: "rúguǒ", english: "if" },
      { chinese: "要是", pinyin: "yàoshi", english: "if" },
      { chinese: "就", pinyin: "jiù", english: "then" },
      { chinese: "找", pinyin: "zhǎo", english: "look for, find" }
    ]
  },
  {
    id: 43,
    title: "Expressing 'Except' with 除了...以外",
    level: "HSK 3",
    description: "Indicating exception or addition",
    example: "除了中文以外，我还学英语 (Chúle Zhōngwén yǐwài, wǒ hái xué Yīngyǔ) - Besides Chinese, I also study English",
    pattern: "除了 + Exception + 以外, 还/都 + Statement",
    additionalExamples: ["除了他以外，大家都来了 - Everyone came except him"],
    vocabulary: [
      { chinese: "除了", pinyin: "chúle", english: "except, besides" },
      { chinese: "以外", pinyin: "yǐwài", english: "outside of, beyond" },
      { chinese: "还", pinyin: "hái", english: "also, still" },
      { chinese: "大家", pinyin: "dàjiā", english: "everyone" }
    ]
  },
  {
    id: 44,
    title: "Expressing 'Only' with 只/只有",
    level: "HSK 3",
    description: "Limiting scope",
    example: "我只有一个哥哥 (Wǒ zhǐyǒu yí gè gēge) - I only have one older brother",
    pattern: "只/只有 + Statement",
    additionalExamples: ["他只会说中文 - He can only speak Chinese"],
    vocabulary: [
      { chinese: "只", pinyin: "zhǐ", english: "only" },
      { chinese: "只有", pinyin: "zhǐyǒu", english: "only have" },
      { chinese: "会", pinyin: "huì", english: "can, know how to" }
    ]
  },
  {
    id: 45,
    title: "Expressing 'All' with 都",
    level: "HSK 3",
    description: "Indicating totality",
    example: "我们都是学生 (Wǒmen dōu shì xuéshēng) - We are all students",
    pattern: "Subject + 都 + Predicate",
    additionalExamples: ["这些书我都看过 - I've read all these books"],
    vocabulary: [
      { chinese: "都", pinyin: "dōu", english: "all, both" },
      { chinese: "我们", pinyin: "wǒmen", english: "we, us" },
      { chinese: "这些", pinyin: "zhèxiē", english: "these" }
    ]
  },
  {
    id: 46,
    title: "Expressing 'Again' with 又 and 再",
    level: "HSK 3",
    description: "Different uses of 'again'",
    example: "他又迟到了 (Tā yòu chídào le) - He's late again (past); 我明天再来 (Wǒ míngtiān zài lái) - I'll come again tomorrow (future)",
    pattern: "又 for past repetition, 再 for future repetition",
    additionalExamples: ["请再说一遍 - Please say it again"],
    vocabulary: [
      { chinese: "又", pinyin: "yòu", english: "again (past)" },
      { chinese: "再", pinyin: "zài", english: "again (future)" },
      { chinese: "迟到", pinyin: "chídào", english: "be late" },
      { chinese: "遍", pinyin: "biàn", english: "time (occurrence)" }
    ]
  },
  {
    id: 47,
    title: "Expressing 'Already' with 已经...了",
    level: "HSK 3",
    description: "Indicating completion or current state",
    example: "我已经吃了 (Wǒ yǐjīng chī le) - I've already eaten",
    pattern: "Subject + 已经 + Verb + 了",
    additionalExamples: ["他已经走了 - He has already left"],
    vocabulary: [
      { chinese: "已经", pinyin: "yǐjīng", english: "already" },
      { chinese: "了", pinyin: "le", english: "particle (completion)" },
      { chinese: "走", pinyin: "zǒu", english: "leave, walk" }
    ]
  },
  {
    id: 48,
    title: "Expressing 'About to' with 快要...了/就要...了",
    level: "HSK 3",
    description: "Indicating imminent action",
    example: "快要下雨了 (Kuài yào xià yǔ le) - It's about to rain",
    pattern: "快要/就要 + Verb + 了",
    additionalExamples: ["我就要毕业了 - I'm about to graduate"],
    vocabulary: [
      { chinese: "快要", pinyin: "kuài yào", english: "about to, soon" },
      { chinese: "就要", pinyin: "jiù yào", english: "about to" },
      { chinese: "毕业", pinyin: "bìyè", english: "graduate" }
    ]
  },
  {
    id: 49,
    title: "Expressing 'In the process of' with 在...呢",
    level: "HSK 3",
    description: "Indicating ongoing action",
    example: "我在看书呢 (Wǒ zài kàn shū ne) - I'm reading",
    pattern: "Subject + 在 + Verb + Object + 呢",
    additionalExamples: ["他在睡觉呢 - He's sleeping"],
    vocabulary: [
      { chinese: "在", pinyin: "zài", english: "in the process of" },
      { chinese: "呢", pinyin: "ne", english: "particle (ongoing)" },
      { chinese: "看书", pinyin: "kàn shū", english: "read" },
      { chinese: "睡觉", pinyin: "shuì jiào", english: "sleep" }
    ]
  },
  {
    id: 50,
    title: "Expressing Emphasis with 是...的",
    level: "HSK 3",
    description: "Emphasizing time, place, or manner of past actions",
    example: "我是昨天来的 (Wǒ shì zuótiān lái de) - I came yesterday (emphasis on when)",
    pattern: "Subject + 是 + Time/Place/Manner + Verb + 的",
    additionalExamples: ["他是在北京出生的 - He was born in Beijing"],
    vocabulary: [
      { chinese: "是...的", pinyin: "shì...de", english: "emphasis structure" },
      { chinese: "出生", pinyin: "chūshēng", english: "be born" }
    ]
  },

  // HSK 4 Grammar Topics - 20 lessons
  {
    id: 51,
    title: "Expressing 'No matter' with 无论/不管",
    level: "HSK 4",
    description: "Indicating that something is true regardless of circumstances",
    example: "无论多难，我都要学好中文 (Wúlùn duō nán, wǒ dōu yào xué hǎo Zhōngwén) - No matter how difficult, I will learn Chinese well",
    pattern: "无论/不管 + Question Word/Condition, 都 + Statement",
    additionalExamples: ["不管天气怎么样，我都去 - No matter what the weather is like, I'll go"],
    vocabulary: [
      { chinese: "无论", pinyin: "wúlùn", english: "no matter" },
      { chinese: "不管", pinyin: "bùguǎn", english: "no matter, regardless" },
      { chinese: "难", pinyin: "nán", english: "difficult" },
      { chinese: "学好", pinyin: "xué hǎo", english: "learn well" }
    ]
  },
  {
    id: 52,
    title: "Expressing 'Even if' with 即使/就算...也...",
    level: "HSK 4",
    description: "Hypothetical concession",
    example: "即使下雨，我也要去 (Jíshǐ xià yǔ, wǒ yě yào qù) - Even if it rains, I'll still go",
    pattern: "即使/就算 + Condition, 也 + Statement",
    additionalExamples: ["就算很累，他也不休息 - Even if he's tired, he won't rest"],
    vocabulary: [
      { chinese: "即使", pinyin: "jíshǐ", english: "even if" },
      { chinese: "就算", pinyin: "jiùsuàn", english: "even if" },
      { chinese: "也", pinyin: "yě", english: "also, still" },
      { chinese: "休息", pinyin: "xiūxi", english: "rest" }
    ]
  },
  {
    id: 53,
    title: "Expressing 'As long as' with 只要...就...",
    level: "HSK 4",
    description: "Sufficient condition",
    example: "只要努力，就能成功 (Zhǐyào nǔlì, jiù néng chénggōng) - As long as you work hard, you can succeed",
    pattern: "只要 + Condition, 就 + Result",
    additionalExamples: ["只要你想学，我就教你 - As long as you want to learn, I'll teach you"],
    vocabulary: [
      { chinese: "只要", pinyin: "zhǐyào", english: "as long as" },
      { chinese: "就", pinyin: "jiù", english: "then" },
      { chinese: "能", pinyin: "néng", english: "can, be able to" },
      { chinese: "成功", pinyin: "chénggōng", english: "succeed" }
    ]
  },
  {
    id: 54,
    title: "Expressing 'Unless' with 除非...才/否则...",
    level: "HSK 4",
    description: "Necessary condition",
    example: "除非下雨，否则我就去 (Chúfēi xià yǔ, fǒuzé wǒ jiù qù) - Unless it rains, I'll go",
    pattern: "除非 + Condition, 才/否则 + Result",
    additionalExamples: ["除非你帮我，我才能完成 - Unless you help me, I can't finish"],
    vocabulary: [
      { chinese: "除非", pinyin: "chúfēi", english: "unless" },
      { chinese: "否则", pinyin: "fǒuzé", english: "otherwise" },
      { chinese: "才", pinyin: "cái", english: "only then" },
      { chinese: "完成", pinyin: "wánchéng", english: "complete" }
    ]
  },
  {
    id: 55,
    title: "Expressing 'Not only... but also...' with 不仅...而且...",
    level: "HSK 4",
    description: "Progressive addition (more formal than 不但)",
    example: "他不仅会说中文，而且说得很好 (Tā bùjǐn huì shuō Zhōngwén, érqiě shuō de hěn hǎo) - He not only can speak Chinese, but speaks it very well",
    pattern: "不仅 + Statement1, 而且 + Statement2",
    additionalExamples: ["这本书不仅有趣而且有用 - This book is not only interesting but also useful"],
    vocabulary: [
      { chinese: "不仅", pinyin: "bùjǐn", english: "not only" },
      { chinese: "而且", pinyin: "érqiě", english: "but also" },
      { chinese: "有趣", pinyin: "yǒuqù", english: "interesting" },
      { chinese: "有用", pinyin: "yǒuyòng", english: "useful" }
    ]
  },
  {
    id: 56,
    title: "Expressing 'Whether... or...' with 是否/是不是",
    level: "HSK 4",
    description: "Asking about alternatives",
    example: "我不知道他是否会来 (Wǒ bù zhīdào tā shìfǒu huì lái) - I don't know whether he will come",
    pattern: "是否/是不是 + Statement",
    additionalExamples: ["你能告诉我是不是真的吗? - Can you tell me whether it's true?"],
    vocabulary: [
      { chinese: "是否", pinyin: "shìfǒu", english: "whether or not" },
      { chinese: "是不是", pinyin: "shì bu shì", english: "whether or not" },
      { chinese: "告诉", pinyin: "gàosu", english: "tell" },
      { chinese: "真的", pinyin: "zhēn de", english: "real, true" }
    ]
  },
  {
    id: 57,
    title: "Expressing 'According to' with 根据/按照",
    level: "HSK 4",
    description: "Indicating basis or standard",
    example: "根据天气预报，明天会下雨 (Gēnjù tiānqì yùbào, míngtiān huì xià yǔ) - According to the weather forecast, it will rain tomorrow",
    pattern: "根据/按照 + Basis, Statement",
    additionalExamples: ["按照规定，这里不能吸烟 - According to regulations, smoking is not allowed here"],
    vocabulary: [
      { chinese: "根据", pinyin: "gēnjù", english: "according to, based on" },
      { chinese: "按照", pinyin: "ànzhào", english: "according to, in accordance with" },
      { chinese: "预报", pinyin: "yùbào", english: "forecast" },
      { chinese: "规定", pinyin: "guīdìng", english: "regulation" },
      { chinese: "吸烟", pinyin: "xī yān", english: "smoke" }
    ]
  },
  {
    id: 58,
    title: "Expressing 'Regarding' with 关于/对于",
    level: "HSK 4",
    description: "Introducing a topic",
    example: "关于这个问题，我有不同的看法 (Guānyú zhège wèntí, wǒ yǒu bùtóng de kànfǎ) - Regarding this question, I have a different opinion",
    pattern: "关于/对于 + Topic, Statement",
    additionalExamples: ["对于学习，他很认真 - Regarding studying, he is very serious"],
    vocabulary: [
      { chinese: "关于", pinyin: "guānyú", english: "about, regarding" },
      { chinese: "对于", pinyin: "duìyú", english: "regarding, as for" },
      { chinese: "问题", pinyin: "wèntí", english: "question, problem" },
      { chinese: "看法", pinyin: "kànfǎ", english: "opinion, view" },
      { chinese: "认真", pinyin: "rènzhēn", english: "serious, earnest" }
    ]
  },
  {
    id: 59,
    title: "Expressing 'For the sake of' with 为了",
    level: "HSK 4",
    description: "Indicating purpose",
    example: "为了学好中文，我每天都练习 (Wèile xué hǎo Zhōngwén, wǒ měitiān dōu liànxí) - In order to learn Chinese well, I practice every day",
    pattern: "为了 + Purpose, Statement",
    additionalExamples: ["为了健康，他每天跑步 - For the sake of health, he runs every day"],
    vocabulary: [
      { chinese: "为了", pinyin: "wèile", english: "for, in order to" },
      { chinese: "练习", pinyin: "liànxí", english: "practice" },
      { chinese: "健康", pinyin: "jiànkāng", english: "health, healthy" },
      { chinese: "跑步", pinyin: "pǎo bù", english: "run, jog" }
    ]
  },
  {
    id: 60,
    title: "Expressing 'Through' with 通过",
    level: "HSK 4",
    description: "Indicating means or method",
    example: "通过努力，他成功了 (Tōngguò nǔlì, tā chénggōng le) - Through hard work, he succeeded",
    pattern: "通过 + Method, Statement",
    additionalExamples: ["我通过朋友认识了他 - I got to know him through a friend"],
    vocabulary: [
      { chinese: "通过", pinyin: "tōngguò", english: "through, by means of" },
      { chinese: "努力", pinyin: "nǔlì", english: "effort, work hard" },
      { chinese: "成功", pinyin: "chénggōng", english: "succeed, success" },
      { chinese: "认识", pinyin: "rènshi", english: "know, recognize" }
    ]
  },
  {
    id: 61,
    title: "Expressing 'Due to' with 由于",
    level: "HSK 4",
    description: "Indicating cause (formal)",
    example: "由于天气不好，飞机晚点了 (Yóuyú tiānqì bù hǎo, fēijī wǎndiǎn le) - Due to bad weather, the plane was delayed",
    pattern: "由于 + Cause, Result",
    additionalExamples: ["由于生病，他没来上课 - Due to illness, he didn't come to class"],
    vocabulary: [
      { chinese: "由于", pinyin: "yóuyú", english: "due to, because of" },
      { chinese: "飞机", pinyin: "fēijī", english: "airplane" },
      { chinese: "晚点", pinyin: "wǎndiǎn", english: "be late, delayed" },
      { chinese: "生病", pinyin: "shēng bìng", english: "be sick" },
      { chinese: "上课", pinyin: "shàng kè", english: "attend class" }
    ]
  },
  {
    id: 62,
    title: "Expressing 'In addition' with 另外/此外",
    level: "HSK 4",
    description: "Adding information",
    example: "我喜欢游泳，另外也喜欢跑步 (Wǒ xǐhuan yóuyǒng, lìngwài yě xǐhuan pǎobù) - I like swimming, in addition I also like running",
    pattern: "Statement1, 另外/此外 + Statement2",
    additionalExamples: ["这个便宜，此外质量也好 - This is cheap, moreover the quality is also good"],
    vocabulary: [
      { chinese: "另外", pinyin: "lìngwài", english: "in addition, besides" },
      { chinese: "此外", pinyin: "cǐwài", english: "moreover, besides" },
      { chinese: "游泳", pinyin: "yóuyǒng", english: "swim" },
      { chinese: "质量", pinyin: "zhìliàng", english: "quality" }
    ]
  },
  {
    id: 63,
    title: "Expressing 'On the contrary' with 相反",
    level: "HSK 4",
    description: "Indicating opposite",
    example: "我以为他会生气，相反他很高兴 (Wǒ yǐwéi tā huì shēngqì, xiāngfǎn tā hěn gāoxìng) - I thought he would be angry, on the contrary he was happy",
    pattern: "Statement1, 相反 + Statement2",
    additionalExamples: ["这个不贵，相反很便宜 - This isn't expensive, on the contrary it's cheap"],
    vocabulary: [
      { chinese: "相反", pinyin: "xiāngfǎn", english: "on the contrary, opposite" },
      { chinese: "以为", pinyin: "yǐwéi", english: "think (mistakenly)" },
      { chinese: "生气", pinyin: "shēngqì", english: "angry, get angry" }
    ]
  },
  {
    id: 64,
    title: "Expressing 'Otherwise' with 不然/要不然",
    level: "HSK 4",
    description: "Indicating alternative consequence",
    example: "快点儿，不然就迟到了 (Kuài diǎnr, bùrán jiù chídào le) - Hurry up, otherwise we'll be late",
    pattern: "Statement1, 不然/要不然 + Statement2",
    additionalExamples: ["多穿点儿，要不然会感冒 - Wear more, otherwise you'll catch a cold"],
    vocabulary: [
      { chinese: "不然", pinyin: "bùrán", english: "otherwise" },
      { chinese: "要不然", pinyin: "yàobùrán", english: "otherwise" },
      { chinese: "快点儿", pinyin: "kuài diǎnr", english: "hurry up" },
      { chinese: "感冒", pinyin: "gǎnmào", english: "catch a cold" }
    ]
  },
  {
    id: 65,
    title: "Expressing 'It seems' with 似乎/好像",
    level: "HSK 4",
    description: "Indicating appearance or impression",
    example: "他似乎不太高兴 (Tā sìhū bú tài gāoxìng) - He doesn't seem very happy",
    pattern: "Subject + 似乎/好像 + Statement",
    additionalExamples: ["好像要下雨了 - It seems like it's going to rain"],
    vocabulary: [
      { chinese: "似乎", pinyin: "sìhū", english: "it seems, apparently" },
      { chinese: "好像", pinyin: "hǎoxiàng", english: "seem like, as if" },
      { chinese: "太", pinyin: "tài", english: "too" }
    ]
  },
  {
    id: 66,
    title: "Expressing 'Gradually' with 逐渐/渐渐",
    level: "HSK 4",
    description: "Indicating gradual change",
    example: "天气逐渐变冷了 (Tiānqì zhújiàn biàn lěng le) - The weather is gradually getting cold",
    pattern: "Subject + 逐渐/渐渐 + Verb",
    additionalExamples: ["他渐渐习惯了这里的生活 - He gradually got used to life here"],
    vocabulary: [
      { chinese: "逐渐", pinyin: "zhújiàn", english: "gradually" },
      { chinese: "渐渐", pinyin: "jiànjiàn", english: "gradually" },
      { chinese: "变", pinyin: "biàn", english: "change, become" },
      { chinese: "习惯", pinyin: "xíguàn", english: "be used to, habit" },
      { chinese: "生活", pinyin: "shēnghuó", english: "life" }
    ]
  },
  {
    id: 67,
    title: "Expressing 'Suddenly' with 突然/忽然",
    level: "HSK 4",
    description: "Indicating sudden occurrence",
    example: "天气突然变了 (Tiānqì túrán biàn le) - The weather suddenly changed",
    pattern: "Subject + 突然/忽然 + Verb",
    additionalExamples: ["他忽然想起来了 - He suddenly remembered"],
    vocabulary: [
      { chinese: "突然", pinyin: "túrán", english: "suddenly" },
      { chinese: "忽然", pinyin: "hūrán", english: "suddenly" },
      { chinese: "想起", pinyin: "xiǎng qǐ", english: "remember, recall" }
    ]
  },
  {
    id: 68,
    title: "Expressing 'Continuously' with 不断/连续",
    level: "HSK 4",
    description: "Indicating continuous action",
    example: "他不断地努力 (Tā búduàn de nǔlì) - He continuously works hard",
    pattern: "Subject + 不断/连续 + (地) + Verb",
    additionalExamples: ["雨连续下了三天 - It rained continuously for three days"],
    vocabulary: [
      { chinese: "不断", pinyin: "búduàn", english: "continuously, constantly" },
      { chinese: "连续", pinyin: "liánxù", english: "continuously, in succession" },
      { chinese: "地", pinyin: "de", english: "adverbial particle" }
    ]
  },
  {
    id: 69,
    title: "Expressing 'Especially' with 尤其/特别",
    level: "HSK 4",
    description: "Emphasizing particular cases",
    example: "我喜欢运动，尤其是游泳 (Wǒ xǐhuan yùndòng, yóuqí shì yóuyǒng) - I like sports, especially swimming",
    pattern: "Statement, 尤其/特别 + (是) + Specific Case",
    additionalExamples: ["这里很美，特别是春天 - It's beautiful here, especially in spring"],
    vocabulary: [
      { chinese: "尤其", pinyin: "yóuqí", english: "especially" },
      { chinese: "特别", pinyin: "tèbié", english: "especially, particularly" },
      { chinese: "运动", pinyin: "yùndòng", english: "sports, exercise" },
      { chinese: "春天", pinyin: "chūntiān", english: "spring" }
    ]
  },
  {
    id: 70,
    title: "Expressing 'Approximately' with 大约/左右",
    level: "HSK 4",
    description: "Indicating approximation",
    example: "大约十个人 (Dàyuē shí gè rén) - Approximately ten people; 十点左右 (Shí diǎn zuǒyòu) - Around 10 o'clock",
    pattern: "大约 + Number or Number + 左右",
    additionalExamples: ["他三十岁左右 - He's around 30 years old"],
    vocabulary: [
      { chinese: "大约", pinyin: "dàyuē", english: "approximately, about" },
      { chinese: "左右", pinyin: "zuǒyòu", english: "about, around" },
      { chinese: "岁", pinyin: "suì", english: "years old" }
    ]
  }
];

export const quizQuestions: QuizQuestion[] = [
  // HSK 1 Quiz Questions
  {
    question: "Which sentence correctly uses the 是 structure?",
    options: ["我很学生", "我是学生", "我有学生", "我在学生"],
    correct: 1,
    explanation: "是 (shì) is used to link the subject with a noun. The correct pattern is: Subject + 是 + Noun.",
    level: "HSK 1"
  },
  {
    question: "How do you say 'my book' in Chinese?",
    options: ["我书", "我的书", "书我的", "书的我"],
    correct: 1,
    explanation: "的 (de) is the possessive particle. The pattern is: Possessor + 的 + Thing possessed.",
    level: "HSK 1"
  },
  {
    question: "Which is the correct way to ask 'What is your name?'",
    options: ["你名字什么?", "什么你名字?", "你叫什么名字?", "什么叫你名字?"],
    correct: 2,
    explanation: "The question word replaces the unknown information in its natural position: 你叫什么名字? (Nǐ jiào shénme míngzi?)",
    level: "HSK 1"
  },
  {
    question: "How do you negate '我是学生' (I am a student)?",
    options: ["我没是学生", "我不是学生", "我没有是学生", "我不有学生"],
    correct: 1,
    explanation: "不 (bù) is used for general negation. 我不是学生 means 'I am not a student.'",
    level: "HSK 1"
  },
  {
    question: "What is the correct measure word for 'three apples'?",
    options: ["三本苹果", "三只苹果", "三个苹果", "三条苹果"],
    correct: 2,
    explanation: "个 (gè) is the general measure word used with most nouns, including 苹果 (apple).",
    level: "HSK 1"
  },
  {
    question: "How do you form a yes/no question from '你是学生' (You are a student)?",
    options: ["你是学生呢?", "你是学生吗?", "你是学生吧?", "你是学生啊?"],
    correct: 1,
    explanation: "Adding 吗 (ma) at the end of a statement turns it into a yes/no question.",
    level: "HSK 1"
  },
  {
    question: "Which sentence correctly uses 有 (to have)?",
    options: ["我有一个哥哥", "我是一个哥哥", "我在一个哥哥", "我很一个哥哥"],
    correct: 0,
    explanation: "有 (yǒu) means 'to have.' The pattern is: Subject + 有 + Object.",
    level: "HSK 1"
  },
  {
    question: "How do you say 'He is tall' using an adjective as predicate?",
    options: ["他是高", "他有高", "他很高", "他在高"],
    correct: 2,
    explanation: "When using adjectives as predicates, 很 (hěn) is typically added: Subject + 很 + Adjective.",
    level: "HSK 1"
  },
  {
    question: "Which is correct for asking 'tea or coffee?'",
    options: ["茶和咖啡?", "茶或咖啡?", "茶还是咖啡?", "茶也咖啡?"],
    correct: 2,
    explanation: "还是 (háishì) is used in alternative questions: Option A + 还是 + Option B?",
    level: "HSK 1"
  },
  {
    question: "Where does the time word go in '我今天很忙' (I am busy today)?",
    options: ["After the verb", "Before the subject", "After the subject", "At the end"],
    correct: 2,
    explanation: "Time expressions typically come after the subject and before the verb: Subject + Time + Verb.",
    level: "HSK 1"
  },
  {
    question: "How do you say 'The book is on the table'?",
    options: ["书在桌子上", "书上桌子在", "在书桌子上", "桌子上在书"],
    correct: 0,
    explanation: "The pattern is: Subject + 在 + Location. 书在桌子上 (Shū zài zhuōzi shàng).",
    level: "HSK 1"
  },
  {
    question: "What is the correct pattern for 'this person'?",
    options: ["这人", "这的人", "这个人", "人这个"],
    correct: 2,
    explanation: "Demonstratives need a measure word: 这/那 + Measure Word + Noun. 这个人 (zhège rén).",
    level: "HSK 1"
  },
  {
    question: "Which sentence correctly uses a motion verb?",
    options: ["我学校去", "我去学校", "去我学校", "学校我去"],
    correct: 1,
    explanation: "The pattern is: Subject + Motion Verb + Destination. 我去学校 (Wǒ qù xuéxiào).",
    level: "HSK 1"
  },
  {
    question: "How do you say 'Today's weather is very good'?",
    options: ["天气今天很好", "今天很好天气", "今天天气很好", "很好今天天气"],
    correct: 2,
    explanation: "The pattern is: Time + 天气 + Adjective. 今天天气很好 (Jīntiān tiānqì hěn hǎo).",
    level: "HSK 1"
  },
  {
    question: "What is the correct way to say 'Thank you for your help'?",
    options: ["谢谢你帮助", "谢谢你的帮助", "你的帮助谢谢", "帮助谢谢你的"],
    correct: 1,
    explanation: "The pattern is: 谢谢 + 你的 + Noun. 谢谢你的帮助 (Xièxie nǐ de bāngzhù).",
    level: "HSK 1"
  },

  // HSK 2 Quiz Questions
  {
    question: "Which sentence correctly uses the aspect particle 了?",
    options: ["我吃饭了", "我了吃饭", "我吃了饭", "了我吃饭"],
    correct: 2,
    explanation: "了 indicates completed action. Pattern: Subject + Verb + 了 + Object. 我吃了饭 (Wǒ chī le fàn).",
    level: "HSK 2"
  },
  {
    question: "How do you express 'I have been to Beijing'?",
    options: ["我去了北京", "我去过北京", "我在北京去", "我北京去过"],
    correct: 1,
    explanation: "过 (guò) indicates past experience. 我去过北京 (Wǒ qù guò Běijīng) means 'I have been to Beijing.'",
    level: "HSK 2"
  },
  {
    question: "Which modal verb means 'can/know how to'?",
    options: ["想", "要", "会", "能"],
    correct: 2,
    explanation: "会 (huì) means 'can' or 'know how to' (learned ability). 他会说英语 (He can speak English).",
    level: "HSK 2"
  },
  {
    question: "How do you say 'He is taller than me'?",
    options: ["他我高比", "他比我高", "比他我高", "我比他高"],
    correct: 1,
    explanation: "比 is used for comparison. Pattern: A + 比 + B + Adjective. 他比我高 (Tā bǐ wǒ gāo).",
    level: "HSK 2"
  },
  {
    question: "Which sentence correctly expresses duration?",
    options: ["我学中文两年了", "我学了两年中文", "两年我学了中文", "我两年学了中文"],
    correct: 1,
    explanation: "Pattern: Subject + Verb + 了 + Duration + Object. 我学了两年中文 (I studied Chinese for two years).",
    level: "HSK 2"
  },
  {
    question: "What does 进来 mean in '他走进来了'?",
    options: ["Go out", "Come in", "Go up", "Come down"],
    correct: 1,
    explanation: "进来 (jìnlái) is a directional complement meaning 'come in.' 他走进来了 (He walked in).",
    level: "HSK 2"
  },
  {
    question: "Which sentence correctly uses 给?",
    options: ["我你给打电话", "我给你打电话", "给我你打电话", "打电话我给你"],
    correct: 1,
    explanation: "给 means 'to/for.' Pattern: Subject + 给 + Recipient + Verb + Object. 我给你打电话 (I'll call you).",
    level: "HSK 2"
  },
  {
    question: "How do you say 'from home to school'?",
    options: ["家从到学校", "从家到学校", "到家从学校", "家到从学校"],
    correct: 1,
    explanation: "Pattern: 从 + Starting Point + 到 + Ending Point. 从家到学校 (cóng jiā dào xuéxiào).",
    level: "HSK 2"
  },
  {
    question: "Which conjunction pair expresses cause and effect?",
    options: ["虽然...但是", "因为...所以", "不但...而且", "如果...就"],
    correct: 1,
    explanation: "因为...所以 (yīnwèi...suǒyǐ) means 'because...therefore.' It expresses cause and effect.",
    level: "HSK 2"
  },
  {
    question: "What does 但是 mean in '我很累，但是我要工作'?",
    options: ["Therefore", "Because", "But", "So"],
    correct: 2,
    explanation: "但是 (dànshì) means 'but' and is used to express contrast between two statements.",
    level: "HSK 2"
  },
  {
    question: "Which sentence uses 就 correctly?",
    options: ["我就马上来", "我马上就来", "就我马上来", "马上我就来"],
    correct: 1,
    explanation: "就 indicates immediacy. Pattern: Subject + Time/Condition + 就 + Verb. 我马上就来 (I'll come right away).",
    level: "HSK 2"
  },
  {
    question: "What is the difference between 就 and 才 in time expressions?",
    options: ["No difference", "就 = early, 才 = late", "就 = late, 才 = early", "Both mean 'then'"],
    correct: 1,
    explanation: "就 suggests something happened early/soon, while 才 suggests it happened late/only then.",
    level: "HSK 2"
  },
  {
    question: "Which sentence correctly uses the resultative complement 到?",
    options: ["我找了到", "我到找了", "我找到了", "到我找了"],
    correct: 2,
    explanation: "到 as a resultative complement follows the verb. 我找到了 (Wǒ zhǎodào le) means 'I found it.'",
    level: "HSK 2"
  },
  {
    question: "How do you make a verb casual or tentative?",
    options: ["Add 了", "Add 过", "Reduplicate the verb", "Add 着"],
    correct: 2,
    explanation: "Verb reduplication (看看, 试试) makes the action sound casual or tentative.",
    level: "HSK 2"
  },
  {
    question: "Which is correct for 'a little expensive'?",
    options: ["一点儿贵", "贵一点儿", "有一点儿贵", "有贵一点儿"],
    correct: 2,
    explanation: "有一点儿 + Adjective expresses 'a little bit' (often negative). 有一点儿贵 (a little expensive).",
    level: "HSK 2"
  },

  // HSK 3 Quiz Questions
  {
    question: "What does 着 indicate in '门开着'?",
    options: ["Completed action", "Past experience", "Ongoing state", "Future action"],
    correct: 2,
    explanation: "着 (zhe) indicates an ongoing state or continuous action. 门开着 (The door is open).",
    level: "HSK 3"
  },
  {
    question: "Which sentence correctly uses the 把 construction?",
    options: ["我把书在桌子上放了", "我书把放在桌子上了", "我把书放在桌子上了", "把我书放在桌子上了"],
    correct: 2,
    explanation: "把 construction: Subject + 把 + Object + Verb + Other Elements. 我把书放在桌子上了.",
    level: "HSK 3"
  },
  {
    question: "How do you say 'My phone was stolen' using passive voice?",
    options: ["我的手机偷了", "我的手机被偷了", "被我的手机偷了", "偷了我的手机被"],
    correct: 1,
    explanation: "被 (bèi) marks passive voice. Pattern: Subject + 被 + (Agent) + Verb. 我的手机被偷了.",
    level: "HSK 3"
  },
  {
    question: "What is a potential complement?",
    options: ["Shows result", "Shows ability/possibility", "Shows direction", "Shows duration"],
    correct: 1,
    explanation: "Potential complements (Verb + 得/不 + Complement) express ability or possibility to achieve a result.",
    level: "HSK 3"
  },
  {
    question: "Which sentence correctly uses a resultative complement?",
    options: ["我听了懂", "我懂听了", "我听懂了", "懂我听了"],
    correct: 2,
    explanation: "Resultative complements follow the verb directly. 我听懂了 (I understood by listening).",
    level: "HSK 3"
  },
  {
    question: "How do you express 'He runs very fast'?",
    options: ["他跑很快", "他很快跑", "他跑得很快", "他得跑很快"],
    correct: 2,
    explanation: "Degree complement: Verb + 得 + Adjective/Phrase. 他跑得很快 (Tā pǎo de hěn kuài).",
    level: "HSK 3"
  },
  {
    question: "What does 越来越 express?",
    options: ["Comparison", "Progressive change", "Condition", "Contrast"],
    correct: 1,
    explanation: "越来越 (yuè lái yuè) means 'more and more,' indicating progressive change.",
    level: "HSK 3"
  },
  {
    question: "Which pattern means 'the more...the more...'?",
    options: ["越...越...", "又...又...", "一...就...", "不但...而且..."],
    correct: 0,
    explanation: "越...越... (yuè...yuè...) expresses correlation: 'the more...the more...'",
    level: "HSK 3"
  },
  {
    question: "What does 一...就... mean?",
    options: ["Not only...but also", "As soon as", "Although", "Because"],
    correct: 1,
    explanation: "一...就... (yī...jiù...) means 'as soon as,' indicating immediate succession of actions.",
    level: "HSK 3"
  },
  {
    question: "Which conjunction pair means 'not only...but also'?",
    options: ["虽然...但是", "因为...所以", "不但...而且", "如果...就"],
    correct: 2,
    explanation: "不但...而且... (bùdàn...érqiě...) means 'not only...but also...'",
    level: "HSK 3"
  },
  {
    question: "How do you express 'although' in Chinese?",
    options: ["因为...所以", "虽然...但是", "不但...而且", "如果...就"],
    correct: 1,
    explanation: "虽然...但是... (suīrán...dànshì...) means 'although...but...' and shows concession.",
    level: "HSK 3"
  },
  {
    question: "Which word means 'if' in conditional sentences?",
    options: ["虽然", "因为", "如果", "所以"],
    correct: 2,
    explanation: "如果 (rúguǒ) or 要是 (yàoshi) means 'if' in conditional sentences.",
    level: "HSK 3"
  },
  {
    question: "What does 除了...以外 express?",
    options: ["Condition", "Exception or addition", "Cause", "Result"],
    correct: 1,
    explanation: "除了...以外 (chúle...yǐwài) means 'except' or 'besides,' indicating exception or addition.",
    level: "HSK 3"
  },
  {
    question: "How do you say 'I only have one brother'?",
    options: ["我有只一个哥哥", "我只有一个哥哥", "只我有一个哥哥", "我有一个只哥哥"],
    correct: 1,
    explanation: "只有 (zhǐyǒu) means 'only have.' 我只有一个哥哥 (I only have one older brother).",
    level: "HSK 3"
  },
  {
    question: "What is the difference between 又 and 再?",
    options: ["No difference", "又 = past, 再 = future", "又 = future, 再 = past", "Both mean 'also'"],
    correct: 1,
    explanation: "又 (yòu) is for past repetition, 再 (zài) is for future repetition of 'again.'",
    level: "HSK 3"
  },
  {
    question: "Which sentence correctly uses 已经?",
    options: ["我已经了吃", "已经我吃了", "我已经吃了", "我吃已经了"],
    correct: 2,
    explanation: "已经 (yǐjīng) means 'already.' Pattern: Subject + 已经 + Verb + 了. 我已经吃了.",
    level: "HSK 3"
  },
  {
    question: "How do you express 'about to' or 'soon'?",
    options: ["已经", "快要...了", "刚才", "一直"],
    correct: 1,
    explanation: "快要...了 (kuài yào...le) or 就要...了 (jiù yào...le) means 'about to' or 'soon.'",
    level: "HSK 3"
  },
  {
    question: "What does 在...呢 indicate?",
    options: ["Completed action", "Ongoing action", "Past experience", "Future plan"],
    correct: 1,
    explanation: "在...呢 (zài...ne) indicates an action in progress. 我在看书呢 (I'm reading).",
    level: "HSK 3"
  },
  {
    question: "What is the 是...的 construction used for?",
    options: ["Asking questions", "Emphasizing past circumstances", "Making comparisons", "Expressing wishes"],
    correct: 1,
    explanation: "是...的 emphasizes time, place, or manner of past actions. 我是昨天来的 (I came yesterday).",
    level: "HSK 3"
  },
  {
    question: "Which sentence correctly uses 都?",
    options: ["都我们是学生", "我们是都学生", "我们都是学生", "是我们都学生"],
    correct: 2,
    explanation: "都 (dōu) means 'all' and comes after the subject. 我们都是学生 (We are all students).",
    level: "HSK 3"
  },

  // HSK 4 Quiz Questions
  {
    question: "What does 无论/不管 mean?",
    options: ["Because", "Although", "No matter", "Therefore"],
    correct: 2,
    explanation: "无论/不管 (wúlùn/bùguǎn) means 'no matter' and is used with 都 to show something is true regardless of circumstances.",
    level: "HSK 4"
  },
  {
    question: "Which pattern expresses 'even if'?",
    options: ["虽然...但是", "即使...也", "因为...所以", "不但...而且"],
    correct: 1,
    explanation: "即使...也... (jíshǐ...yě...) or 就算...也... (jiùsuàn...yě...) means 'even if...still...'",
    level: "HSK 4"
  },
  {
    question: "What does 只要...就... express?",
    options: ["Necessary condition", "Sufficient condition", "Contrast", "Addition"],
    correct: 1,
    explanation: "只要...就... (zhǐyào...jiù...) means 'as long as...then...' and expresses sufficient condition.",
    level: "HSK 4"
  },
  {
    question: "How do you express 'unless' in Chinese?",
    options: ["如果", "除非", "虽然", "因为"],
    correct: 1,
    explanation: "除非 (chúfēi) means 'unless' and expresses necessary condition, often used with 才 or 否则.",
    level: "HSK 4"
  },
  {
    question: "What is the difference between 不但 and 不仅?",
    options: ["不但 is more formal", "不仅 is more formal", "No difference", "不但 is negative"],
    correct: 1,
    explanation: "不仅 (bùjǐn) is more formal than 不但 (bùdàn), both mean 'not only...but also...'",
    level: "HSK 4"
  },
  {
    question: "Which word means 'whether or not'?",
    options: ["如果", "是否", "虽然", "因为"],
    correct: 1,
    explanation: "是否 (shìfǒu) or 是不是 (shì bu shì) means 'whether or not' in formal contexts.",
    level: "HSK 4"
  },
  {
    question: "What does 根据 mean?",
    options: ["Because of", "According to", "In order to", "Regarding"],
    correct: 1,
    explanation: "根据 (gēnjù) or 按照 (ànzhào) means 'according to' or 'based on.'",
    level: "HSK 4"
  },
  {
    question: "Which preposition means 'regarding' or 'about'?",
    options: ["为了", "通过", "关于", "由于"],
    correct: 2,
    explanation: "关于 (guānyú) or 对于 (duìyú) means 'regarding' or 'about' when introducing a topic.",
    level: "HSK 4"
  },
  {
    question: "What does 为了 express?",
    options: ["Cause", "Purpose", "Result", "Contrast"],
    correct: 1,
    explanation: "为了 (wèile) means 'for' or 'in order to' and expresses purpose.",
    level: "HSK 4"
  },
  {
    question: "How do you say 'through hard work' in Chinese?",
    options: ["为了努力", "由于努力", "通过努力", "关于努力"],
    correct: 2,
    explanation: "通过 (tōngguò) means 'through' or 'by means of.' 通过努力 (through hard work).",
    level: "HSK 4"
  },
  {
    question: "What does 由于 mean?",
    options: ["In order to", "Due to", "According to", "Regarding"],
    correct: 1,
    explanation: "由于 (yóuyú) means 'due to' or 'because of' and is more formal than 因为.",
    level: "HSK 4"
  },
  {
    question: "Which word means 'in addition' or 'moreover'?",
    options: ["相反", "不然", "另外", "似乎"],
    correct: 2,
    explanation: "另外 (lìngwài) or 此外 (cǐwài) means 'in addition' or 'moreover.'",
    level: "HSK 4"
  },
  {
    question: "What does 相反 mean?",
    options: ["Similarly", "On the contrary", "Therefore", "However"],
    correct: 1,
    explanation: "相反 (xiāngfǎn) means 'on the contrary' or 'opposite.'",
    level: "HSK 4"
  },
  {
    question: "How do you express 'otherwise' in Chinese?",
    options: ["相反", "不然", "另外", "似乎"],
    correct: 1,
    explanation: "不然 (bùrán) or 要不然 (yàobùrán) means 'otherwise.'",
    level: "HSK 4"
  },
  {
    question: "Which word means 'it seems' or 'apparently'?",
    options: ["逐渐", "突然", "似乎", "不断"],
    correct: 2,
    explanation: "似乎 (sìhū) or 好像 (hǎoxiàng) means 'it seems' or 'apparently.'",
    level: "HSK 4"
  },
  {
    question: "What does 逐渐 mean?",
    options: ["Suddenly", "Gradually", "Continuously", "Especially"],
    correct: 1,
    explanation: "逐渐 (zhújiàn) or 渐渐 (jiànjiàn) means 'gradually.'",
    level: "HSK 4"
  },
  {
    question: "Which word means 'suddenly'?",
    options: ["逐渐", "突然", "不断", "尤其"],
    correct: 1,
    explanation: "突然 (túrán) or 忽然 (hūrán) means 'suddenly.'",
    level: "HSK 4"
  },
  {
    question: "What does 不断 mean?",
    options: ["Gradually", "Suddenly", "Continuously", "Especially"],
    correct: 2,
    explanation: "不断 (búduàn) or 连续 (liánxù) means 'continuously' or 'constantly.'",
    level: "HSK 4"
  },
  {
    question: "Which word means 'especially'?",
    options: ["逐渐", "突然", "不断", "尤其"],
    correct: 3,
    explanation: "尤其 (yóuqí) or 特别 (tèbié) means 'especially' or 'particularly.'",
    level: "HSK 4"
  },
  {
    question: "How do you express 'approximately' in Chinese?",
    options: ["正好", "大约", "刚好", "恰好"],
    correct: 1,
    explanation: "大约 (dàyuē) before a number or 左右 (zuǒyòu) after a number means 'approximately.'",
    level: "HSK 4"
  }
];
