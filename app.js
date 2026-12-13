/**
 * Cantonese Vocabulary Learner - SPA Core Logic
 * Stack: Vanilla JavaScript (ES6+), Web Speech API, LocalStorage
 */

// ==========================================
// 0. Master Cantonese Dictionary & Auto-Generator Engine
// ==========================================
class CantoneseDictionary {
    // Comprehensive Master Database for Cantonese Words, Numbers, Elements, Nature, Food, Daily Terms
    static DB = {
        // Numbers & Quantifiers
        '一': { jyutping: 'jat1', meaning_zh: '一 / 數字 1', meaning: 'One / Single / First', example: '祝你有愉快嘅一日！', example_meaning: 'Wish you have a pleasant day!' },
        '二': { jyutping: 'ji6', meaning_zh: '二 / 數字 2', meaning: 'Two / Second', example: '我有二個好朋友。', example_meaning: 'I have two good friends.' },
        '三': { jyutping: 'saam1', meaning_zh: '三 / 數字 3', meaning: 'Three', example: '三位請隨便入座。', example_meaning: 'Three people please take a seat freely.' },
        '四': { jyutping: 'sei3', meaning_zh: '四 / 數字 4', meaning: 'Four', example: '一年有四個季節。', example_meaning: 'A year has four seasons.' },
        '五': { jyutping: 'ng5', meaning_zh: '五 / 數字 5', meaning: 'Five', example: '星期五大家心情最開心。', example_meaning: 'Everyone is happiest on Friday.' },
        '六': { jyutping: 'lok6', meaning_zh: '六 / 數字 6', meaning: 'Six', example: '星期六我哋一齊去飲茶。', example_meaning: 'Let\'s go for dim sum together on Saturday.' },
        '七': { jyutping: 'cat1', meaning_zh: '七 / 數字 7', meaning: 'Seven', example: '一星期有七日。', example_meaning: 'A week has seven days.' },
        '八': { jyutping: 'baat3', meaning_zh: '八 / 發財', meaning: 'Eight / Prosperous', example: '八號風球要留喺屋企。', example_meaning: 'Stay home during Typhoon Signal No. 8.' },
        '九': { jyutping: 'gau2', meaning_zh: '九 / 數字 9', meaning: 'Nine', example: '九龍係香港重要嘅區域。', example_meaning: 'Kowloon is an important district in Hong Kong.' },
        '十': { jyutping: 'sap6', meaning_zh: '十 / 十全十美', meaning: 'Ten / Complete', example: '十分感謝你嘅熱情幫忙！', example_meaning: 'Thank you ten times / very much for your warm help!' },
        '百': { jyutping: 'baak3', meaning_zh: '百 / 數百', meaning: 'Hundred', example: '考試拎到一百分真開心。', example_meaning: 'Really happy to get one hundred marks in the exam.' },
        '千': { jyutping: 'cin1', meaning_zh: '千 / 數千', meaning: 'Thousand', example: '呢件外套要幾千蚊。', example_meaning: 'This jacket costs several thousand dollars.' },
        '萬': { jyutping: 'maan6', meaning_zh: '萬 / 萬事', meaning: 'Ten Thousand / Myriad', example: '祝你萬事如意，身體健康！', example_meaning: 'Wish you all the best and good health!' },
        '億': { jyutping: 'jik1', meaning_zh: '億 / 數億', meaning: 'Hundred Million', example: '香港有幾百億美元外匯儲備。', example_meaning: 'Hong Kong has hundreds of billions in foreign reserves.' },
        '零': { jyutping: 'ling4', meaning_zh: '零 / 零度', meaning: 'Zero / Nil', example: '氣溫跌到攝氏零度。', example_meaning: 'The temperature dropped to zero degrees Celsius.' },
        '第一': { jyutping: 'dai6 jat1', meaning_zh: '第一 / 冠軍', meaning: 'First / Number 1', example: '佢喺比賽中勇奪第一名。', example_meaning: 'He won first place in the competition.' },
        '兩': { jyutping: 'loeng5', meaning_zh: '兩 / 一雙', meaning: 'Two (used with measure words)', example: '唔該畀兩杯凍檸茶我。', example_meaning: 'Please give me two iced lemon teas.' },

        // Elements & Nature
        '水': { jyutping: 'seoi2', meaning_zh: '水 / 液體', meaning: 'Water / Liquid', image: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80', example: '唔該畀一杯水我。', example_meaning: 'Please give me a glass of water, thank you.' },
        '火': { jyutping: 'fo2', meaning_zh: '火 / 火焰', meaning: 'Fire / Flame', image: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=600&q=80', example: '小心火燭，注意安全。', example_meaning: 'Be careful with fire, pay attention to safety.' },
        '木': { jyutping: 'muk6', meaning_zh: '木 / 木材 / 樹木', meaning: 'Wood / Tree / Timber', image: 'https://images.unsplash.com/photo-1520116468816-95b69f847357?auto=format&fit=crop&w=600&q=80', example: '呢張檯係用實木做嘅。', example_meaning: 'This table is made of solid wood.' },
        '土': { jyutping: 'tou2', meaning_zh: '土 / 泥土 / 土地', meaning: 'Earth / Soil / Land', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80', example: '花園嘅土地好肥沃。', example_meaning: 'The soil in the garden is very fertile.' },
        '金': { jyutping: 'gam1', meaning_zh: '金 / 金屬 / 黃金', meaning: 'Gold / Metal / Money', image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=600&q=80', example: '這條金項鍊好美麗。', example_meaning: 'This gold necklace is very beautiful.' },
        '日': { jyutping: 'jat6', meaning_zh: '日 / 太陽 / 日子', meaning: 'Sun / Day', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80', example: '祝你有愉快嘅一日！', example_meaning: 'Wish you have a pleasant day!' },
        '月': { jyutping: 'jyut6', meaning_zh: '月 / 月亮 / 月份', meaning: 'Moon / Month', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&w=600&q=80', example: '今晚嘅月亮好光。', example_meaning: 'The moon tonight is very bright.' },
        '天': { jyutping: 'tin1', meaning_zh: '天 / 天空 / 天氣', meaning: 'Sky / Heaven / Day', example: '今日天晴，氣溫好舒服。', example_meaning: 'Today is sunny and the temperature is comfortable.' },
        '地': { jyutping: 'dei6', meaning_zh: '地 / 地面 / 場所', meaning: 'Ground / Earth / Place', example: '地下好滑，行路要小心。', example_meaning: 'The ground is slippery, walk carefully.' },
        '風': { jyutping: 'fung1', meaning_zh: '風 / 風吹', meaning: 'Wind / Breeze', example: '海邊嘅海風吹得好涼爽。', example_meaning: 'The sea breeze by the shore is very refreshing.' },
        '雨': { jyutping: 'jyu5', meaning_zh: '雨 / 雨水', meaning: 'Rain', example: '出面落緊大雨，記得帶遮。', example_meaning: 'It\'s raining heavily outside, remember to bring an umbrella.' },
        '雪': { jyutping: 'syut3', meaning_zh: '雪 / 下雪', meaning: 'Snow', example: '冬天落雪嘅風景好靚。', example_meaning: 'The scenery of snowing in winter is very pretty.' },
        '山': { jyutping: 'saan1', meaning_zh: '山 / 高山', meaning: 'Mountain / Hill', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80', example: '星期六我哋一齊去爬山。', example_meaning: 'We are going hiking up the mountain on Saturday.' },
        '海': { jyutping: 'hoi2', meaning_zh: '海 / 大海 / 海洋', meaning: 'Sea / Ocean', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80', example: '香港嘅維多利亞港出名海景好靚。', example_meaning: 'Hong Kong\'s Victoria Harbour is famous for its beautiful ocean view.' },
        '石': { jyutping: 'sek6', meaning_zh: '石 / 石頭', meaning: 'Stone / Rock', example: '沙灘上有好多五顏六色嘅石頭。', example_meaning: 'There are many colorful stones on the beach.' },
        '光': { jyutping: 'gwong1', meaning_zh: '光 / 陽光', meaning: 'Light / Brightness', example: '陽光照進房間好溫暖。', example_meaning: 'Sunlight shining into the room is very warm.' },
        '電': { jyutping: 'din6', meaning_zh: '電 / 電池 / 電力', meaning: 'Electricity / Lightning', example: '手提電話快要冇電喇。', example_meaning: 'The mobile phone battery is almost drained.' },

        // Food & Cha Chaan Teng
        '蛋撻': { jyutping: 'daan6 taat3', meaning_zh: '蛋撻 / 酥皮雞蛋塔', meaning: 'Egg Tart', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80', example: '呢間餅店嘅酥皮蛋撻好出名。', example_meaning: 'This bakery\'s puff pastry egg tarts are very famous.' },
        '凍檸茶': { jyutping: 'dung3 ning4 caa4', meaning_zh: '凍檸茶 / 冰檸檬茶', meaning: 'Iced Lemon Tea', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80', example: '唔該要一杯凍檸茶，少甜走冰！', example_meaning: 'One iced lemon tea please, less sweet and no ice!' },
        '菠蘿包': { jyutping: 'bo1 lo4 baau1', meaning_zh: '菠蘿包 / 港式菠蘿油', meaning: 'Pineapple Bun', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', example: '熱菠蘿油加一杯熱奶茶最正。', example_meaning: 'Hot pineapple bun with butter plus a hot milk tea is the absolute best.' },
        '叉燒包': { jyutping: 'caa1 siu1 baau1', meaning_zh: '叉燒包 / 港式點心包子', meaning: 'BBQ Pork Bun', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80', example: '蒸籠入面嘅叉燒包熱辣辣。', example_meaning: 'The BBQ pork buns inside the bamboo steamer are piping hot.' },
        '點心': { jyutping: 'dim2 sam1', meaning_zh: '點心 / 飲茶點心', meaning: 'Dim Sum', image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80', example: '星期日我們全家人去飲茶食點心。', example_meaning: 'On Sunday our whole family goes to drink tea and eat dim sum.' },
        '埋單': { jyutping: 'maai4 daan1', meaning_zh: '埋單 / 結賬買單', meaning: 'Check / Bill please', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80', example: '夥計，唔該埋單！', example_meaning: 'Waiter, check please!' },

        // Daily Greetings & Common Phrases
        '你好': { jyutping: 'nei5 hou2', meaning_zh: '你好 / 招呼問候', meaning: 'Hello / How are you', image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80', example: '你好！很高興認識你。', example_meaning: 'Hello! Nice to meet you.' },
        '多謝': { jyutping: 'do1 ze6', meaning_zh: '多謝 / 感謝致謝', meaning: 'Thank you (for gifts / favors)', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80', example: '多謝你的禮物，我好喜歡！', example_meaning: 'Thank you for your gift, I really like it!' },
        '唔該': { jyutping: 'm4 goi1', meaning_zh: '唔該 / 勞煩客氣', meaning: 'Thank you (for service) / Excuse me / Please', image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&q=80', example: '唔該，借借。', example_meaning: 'Excuse me, please let me through.' },
        '早晨': { jyutping: 'zou2 san4', meaning_zh: '早晨 / 早上好', meaning: 'Good morning', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80', example: '早晨！今日天氣真係好。', example_meaning: 'Good morning! Today\'s weather is really nice.' },
        '再見': { jyutping: 'zoi3 gin3', meaning_zh: '再見 / 告別告辭', meaning: 'Goodbye / See you again', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80', example: '我哋聽日再見！', example_meaning: 'We will see each other again tomorrow!' },
        '食咗飯未？': { jyutping: 'sik6 zo2 faan6 mei6?', meaning_zh: '食飯未 / 日常問候', meaning: 'Have you eaten yet? (Common greeting)', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80', example: '食咗飯未呀？一齊去食啦！', example_meaning: 'Have you eaten yet? Let\'s go eat together!' },
        '冇問題': { jyutping: 'mou5 man6 tai4', meaning_zh: '冇問題 / 沒關係', meaning: 'No problem / You\'re welcome', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80', example: '冇問題，包喺我身上！', example_meaning: 'No problem, leave it all to me!' },
        '呢個幾多錢？': { jyutping: 'ni1 go3 gei2 do1 cin2?', meaning_zh: '多少錢 / 詢問價格', meaning: 'How much is this?', image: 'https://images.unsplash.com/photo-1556742049-0a675659850e?auto=format&fit=crop&w=600&q=80', example: '唔該，呢個幾多錢呀？', example_meaning: 'Excuse me, how much is this one?' },

        // Tech & Places
        '網絡': { jyutping: 'mong5 lok6', meaning_zh: '網絡 / 互聯網', meaning: 'Internet / Network', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80', example: '呢度嘅 WiFi 網絡速度好快。', example_meaning: 'The WiFi network speed here is very fast.' },
        '應用程式': { jyutping: 'jing3 jung6 cing4 sik1', meaning_zh: '應用程式 / 手機App', meaning: 'Application / App', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80', example: '我寫咗個廣東話學習應用程式。', example_meaning: 'I wrote a Cantonese learning application.' },
        '充電器': { jyutping: 'cung1 din6 hei3', meaning_zh: '充電器 / 行動電源', meaning: 'Charger / Power Bank', image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80', example: '你有冇帶手提電話充電器？', example_meaning: 'Do you have a phone charger with you?' },
        '手提電話': { jyutping: 'sau2 tai4 din6 waa2', meaning_zh: '手提電話 / 智能手機', meaning: 'Mobile Phone / Smartphone', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80', example: '我部手提電話快要冇電喇。', example_meaning: 'My mobile phone is almost out of battery.' },
        '香港': { jyutping: 'hoeng1 gong2', meaning_zh: '香港 / 港島九龍', meaning: 'Hong Kong', image: 'https://images.unsplash.com/photo-1506970845246-18f21d533b20?auto=format&fit=crop&w=600&q=80', example: '香港係一座美麗嘅城市。', example_meaning: 'Hong Kong is a beautiful city.' },
        '廁所': { jyutping: 'ci2 so2', meaning_zh: '廁所 / 洗手間', meaning: 'Bathroom / Restroom / Toilet', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80', example: '請問廁所在哪裏？', example_meaning: 'Excuse me, where is the bathroom?' },
        '洗手間': { jyutping: 'sai2 sau2 gaan1', meaning_zh: '洗手間 / 廁所', meaning: 'Restroom / Washroom', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80', example: '我想去一去洗手間。', example_meaning: 'I would like to go to the restroom.' },

        // Emotions & Moods (High-Precision Curated Master Entries)
        '生氣': { jyutping: 'sang1 hei3', meaning_zh: '生氣 / 憤怒 / 發火', meaning: 'Angry / Mad / Furious', image: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80', example: '佢整爛咗我嘅玩具，我好生氣。', example_meaning: 'He broke my toy, I am very angry.' },
        '憤怒': { jyutping: 'fan5 nou6', meaning_zh: '憤怒 / 極度生氣', meaning: 'Furious / Outraged / Angry', image: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80', example: '見到不公義嘅事，大家感到好憤怒。', example_meaning: 'Seeing injustice makes everyone feel outraged.' },
        '害怕': { jyutping: 'hoi6 paa3', meaning_zh: '害怕 / 恐懼 / 驚慌', meaning: 'Scared / Afraid / Fear', image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80', example: '妹妹好害怕黑麻麻嘅地方。', example_meaning: 'Little sister is very scared of dark places.' },
        '恐懼': { jyutping: 'hung2 geoi6', meaning_zh: '恐懼 / 驚慌', meaning: 'Fear / Dread / Terror', image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80', example: '我們要勇敢面對心中的恐懼。', example_meaning: 'We must bravely face the fears in our hearts.' },
        '緊張': { jyutping: 'gan2 zoeng1', meaning_zh: '緊張 / 忐忑不安', meaning: 'Nervous / Tense / Anxious', image: 'https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=600&q=80', example: '聽日要面試，我覺得好緊張。', example_meaning: 'I have an interview tomorrow, I feel very nervous.' },
        '擔心': { jyutping: 'daan1 sam1', meaning_zh: '擔心 / 憂慮 / 牽掛', meaning: 'Worried / Anxious / Concerned', image: 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=600&q=80', example: '媽媽好擔心我嘅身體健康。', example_meaning: 'Mom is very worried about my health.' },
        '害羞': { jyutping: 'hoi6 sau1', meaning_zh: '害羞 / 怕醜 / 靦腆', meaning: 'Shy / Bashful / Blushing', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', example: '佢見到陌生人會好害羞。', example_meaning: 'She gets very shy when meeting strangers.' },
        '勇敢': { jyutping: 'jung5 gam2', meaning_zh: '勇敢 / 膽大 / 英勇', meaning: 'Brave / Courageous / Bold', image: 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?auto=format&fit=crop&w=600&q=80', example: '消防員非常勇敢，衝入火場救人。', example_meaning: 'Firefighters are very brave, rushing into fires to save people.' },
        '開心': { jyutping: 'hoi1 sam1', meaning_zh: '開心 / 快樂 / 歡喜', meaning: 'Happy / Joyful / Glad', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80', example: '今日同朋友一齊玩得好開心。', example_meaning: 'Had a very happy time playing with friends today.' },
        '傷心': { jyutping: 'soeng1 sam1', meaning_zh: '傷心 / 難過 / 悲傷', meaning: 'Sad / Heartbroken / Grieved', image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=600&q=80', example: '隻小狗唔見咗，佢好傷心。', example_meaning: 'The puppy went missing, he is very sad.' },
        '難過': { jyutping: 'naan4 gwo3', meaning_zh: '難過 / 傷心痛心', meaning: 'Sad / Feeling bad / Grieved', image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=600&q=80', example: '聽到呢個消息我心裡好難過。', example_meaning: 'Hearing this news makes my heart feel very sad.' },
        '興奮': { jyutping: 'hing1 fan5', meaning_zh: '興奮 / 雀躍狂歡', meaning: 'Excited / Thrilled / Hyped', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80', example: '聽日去旅行，大家都好興奮。', example_meaning: 'Going on a trip tomorrow, everyone is very excited.' },
        '攰': { jyutping: 'gui6', meaning_zh: '攰 / 疲倦 / 累', meaning: 'Tired / Exhausted / Fatigued', image: 'https://images.unsplash.com/photo-1520206183501-b80df61e43c2?auto=format&fit=crop&w=600&q=80', example: '做咗一日嘢，真係好攰。', example_meaning: 'After working all day, I am really tired.' },
        '累': { jyutping: 'leoi6', meaning_zh: '累 / 疲累 / 勞累', meaning: 'Tired / Fatigued / Weary', image: 'https://images.unsplash.com/photo-1520206183501-b80df61e43c2?auto=format&fit=crop&w=600&q=80', example: '行咗咁耐路，我對腳好累。', example_meaning: 'Walked for so long, my legs are very tired.' },
        '冷靜': { jyutping: 'laang5 zing6', meaning_zh: '冷靜 / 平靜安詳', meaning: 'Calm / Composed / Relaxed', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80', example: '遇到突發事件最緊要保持冷靜。', example_meaning: 'The most important thing when encountering emergencies is staying calm.' },
        '放鬆': { jyutping: 'fong3 sung1', meaning_zh: '放鬆 / 悠閒自得', meaning: 'Relax / Relaxed / Unwind', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80', example: '聽下輕音樂可以令人放鬆心情。', example_meaning: 'Listening to soft music can help you relax your mind.' },
        '自信': { jyutping: 'zi6 seon3', meaning_zh: '自信 / 自信滿滿', meaning: 'Confident / Self-assured', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', example: '上台演講要有自信。', example_meaning: 'You need to be confident when speaking on stage.' },
        '驚訝': { jyutping: 'ging1 ngaa6', meaning_zh: '驚訝 / 吃驚震驚', meaning: 'Surprised / Astonished / Shocked', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80', example: '見到份驚喜禮物，佢好驚訝。', example_meaning: 'Seeing the surprise gift, she was very surprised.' }
    };

    // Master Character Jyutping Map covering Hundreds of Common Chinese Characters
    static CHAR_JYUTPING = {
        // Numbers
        '一': 'jat1', '二': 'ji6', '三': 'saam1', '四': 'sei3', '五': 'ng5',
        '六': 'lok6', '七': 'cat1', '八': 'baat3', '九': 'gau2', '十': 'sap6',
        '百': 'baak3', '千': 'cin1', '萬': 'maan6', '億': 'jik1', '零': 'ling4', '兩': 'loeng5',

        // Five Elements & Nature
        '水': 'seoi2', '火': 'fo2', '木': 'muk6', '土': 'tou2', '金': 'gam1',
        '日': 'jat6', '月': 'jyut6', '天': 'tin1', '地': 'dei6', '風': 'fung1',
        '雨': 'jyu5', '雪': 'syut3', '電': 'din6', '山': 'saan1', '石': 'sek6',
        '海': 'hoi2', '江': 'gong1', '河': 'ho4', '湖': 'wu4', '空': 'hung1',
        '光': 'gwong1', '星': 'sing1', '雲': 'wan4', '氣': 'hei3', '花': 'faa1',
        '草': 'cou2', '樹': 'syu6', '葉': 'jip6', '竹': 'zuk1', '林': 'lam4',

        // Emotions, Feelings & Mind
        '生': 'sang1', '死': 'sei2', '害': 'hoi6', '怕': 'paa3', '緊': 'gan2',
        '張': 'zoeng1', '擔': 'daan1', '心': 'sam1', '羞': 'sau1', '勇': 'jung5',
        '敢': 'gam2', '開': 'hoi1', '傷': 'soeng1', '難': 'naan4', '過': 'gwo3',
        '興': 'hing1', '奮': 'fan5', '攰': 'gui6', '累': 'leoi6', '冷': 'laang5',
        '靜': 'zing6', '放': 'fong3', '鬆': 'sung1', '自': 'zi6', '信': 'seon3',
        '驚': 'ging1', '訝': 'ngaa6', '憤': 'fan5', '怒': 'nou6', '恐': 'hung2',
        '懼': 'geoi6', '憂': 'jau1', '慮': 'leoi6', '愁': 'sau4', '愛': 'oi3',
        '情': 'cing4', '感': 'gam2', '意': 'ji3', '思': 'si1', '想': 'soeng2',
        '念': 'nim6', '樂': 'lok6', '喜': 'hei2', '悲': 'bei1', '痛': 'tung3',
        '哭': 'huk1', '笑': 'siu3', '喊': 'haam3', '愁': 'sau4', '怒': 'nou6',

        // Body Parts & People
        '人': 'jan4', '口': 'hau2', '目': 'muk6', '耳': 'ji5', '手': 'sau2',
        '足': 'zuk1', '腳': 'goek3', '頭': 'tau4', '眼': 'ngaan5', '鼻': 'bei6',
        '齒': 'ci2', '面': 'min6', '臉': 'lim5', '骨': 'gwat1', '肉': 'juk6',
        '身': 'san1', '體': 'tai2',

        // Directions
        '東': 'dung1', '南': 'naam4', '西': 'sai1', '北': 'bak1', '中': 'zung1',
        '上': 'soeng5', '下': 'haa6', '左': 'zo2', '右': 'jau6', '前': 'cin4', '後': 'hau6',

        // Basics & Actions
        '好': 'hou2', '的': 'dik1', '嗎': 'maa1', '媽': 'maa1', '爸': 'baa1',
        '我': 'ngo5', '你': 'nei5', '佢': 'heoi5', '哋': 'dei6', '係': 'hai6',
        '唔': 'm4', '有': 'jau5', '冇': 'mou5', '去': 'heoi3', '食': 'sik6',
        '飲': 'jam2', '睇': 'tai2', '聽': 'ting1', '講': 'gong2', '諗': 'nam2',
        '要': 'jiu3', '做': 'zou6', '玩': 'waan2', '行': 'haang4', '走': 'zau2',
        '跑': 'paau2', '跳': 'tiu3', '游': 'jau4', '水': 'seoi2', '唱': 'coeng3',
        '歌': 'go1', '舞': 'mou5', '讀': 'duk6', '寫': 'se2', '學': 'hok6',
        '煮': 'zyu2', '買': 'maai5', '賣': 'maai6', '搭': 'daap3', '揸': 'zaa1',
        '瞓': 'fan3', '訓': 'fan3', '醒': 'sing2', '出': 'ceot1', '入': 'jap6',
        '落': 'lok6', '畀': 'bei2', '拎': 'ling1', '用': 'jung6', '見': 'gin3',
        '關': 'gwaan1', '坐': 'co5', '企': 'kei5', '家': 'gaa1', '年': 'nin4',
        '時': 'si4', '分': 'fan1', '大': 'daai6', '小': 'siu2', '多': 'do1',
        '少': 'siu2', '長': 'coeng4', '高': 'gou1', '新': 'san1', '舊': 'gau6',
        '快': 'faai3', '慢': 'maan6', '熱': 'jit6', '凍': 'dung3', '溫': 'wan1',
        '紅': 'hung4', '藍': 'laam4', '黃': 'wong4', '綠': 'luk6', '白': 'baak6',
        '黑': 'hak1', '紫': 'zi2', '橙': 'caang2'
    };

    // Dictionary of Chinese Numbers to English Meaning Map
    static NUMBER_MAP = {
        '一': 'Number 1 (One)', '二': 'Number 2 (Two)', '三': 'Number 3 (Three)',
        '四': 'Number 4 (Four)', '五': 'Number 5 (Five)', '六': 'Number 6 (Six)',
        '七': 'Number 7 (Seven)', '八': 'Number 8 (Eight)', '九': 'Number 9 (Nine)',
        '十': 'Number 10 (Ten)', '百': 'Hundred (100)', '千': 'Thousand (1,000)',
        '萬': 'Ten Thousand (10,000)', '億': 'Hundred Million', '零': 'Zero (0)',
        '兩': 'Two (Pair)'
    };

    /**
     * Safe word-boundary and multi-token matcher for accurate Cantonese and English topic detection.
     * Prevents false positive substring matches (e.g. "scared" matching "car", "teacher" matching "tea").
     */
    static safeMatch(text, wordsZh = [], wordsEn = []) {
        if (!text) return false;
        const lowerText = text.toLowerCase();
        for (const zh of wordsZh) {
            if (lowerText.includes(zh.toLowerCase())) return true;
        }
        for (const en of wordsEn) {
            const escaped = en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`\\b${escaped}(s|es|ed|ing|d)?\\b`, 'i');
            if (regex.test(lowerText)) return true;
        }
        return false;
    }

    /**
     * Comprehensive Curated Gallery for Image Search & Gallery Picker Modal
     */
    static IMAGE_GALLERY = [
        // 🎭 Emotions & Moods
        { title: '生氣 / 憤怒 (Angry / Mad)', category: 'emotions', tags: ['angry', 'mad', 'furious', '生氣', '憤怒', '發火'], url: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80' },
        { title: '害怕 / 恐懼 (Scared / Afraid)', category: 'emotions', tags: ['scared', 'afraid', 'fear', '害怕', '恐懼', '驚'], url: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80' },
        { title: '緊張 / 慌張 (Nervous / Anxious)', category: 'emotions', tags: ['nervous', 'anxious', 'stress', 'tense', '緊張', '慌張'], url: 'https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=600&q=80' },
        { title: '擔心 / 憂慮 (Worried / Concerned)', category: 'emotions', tags: ['worried', 'concern', 'worry', '擔心', '憂慮'], url: 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=600&q=80' },
        { title: '害羞 / 怕醜 (Shy / Blushing)', category: 'emotions', tags: ['shy', 'blushing', 'bashful', '害羞', '怕醜'], url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
        { title: '勇敢 / 膽大 (Brave / Courageous)', category: 'emotions', tags: ['brave', 'courageous', 'heroic', 'bold', '勇敢', '膽大'], url: 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?auto=format&fit=crop&w=600&q=80' },
        { title: '開心 / 快樂 (Happy / Joyful)', category: 'emotions', tags: ['happy', 'joyful', 'cheerful', 'glad', '開心', '快樂'], url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80' },
        { title: '傷心 / 難過 (Sad / Grieved)', category: 'emotions', tags: ['sad', 'grieved', 'heartbroken', 'crying', '傷心', '難過'], url: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=600&q=80' },
        { title: '興奮 / 雀躍 (Excited / Thrilled)', category: 'emotions', tags: ['excited', 'thrilled', 'hyped', '興奮', '雀躍'], url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80' },
        { title: '攰 / 疲倦 (Tired / Exhausted)', category: 'emotions', tags: ['tired', 'exhausted', 'fatigue', '攰', '累'], url: 'https://images.unsplash.com/photo-1520206183501-b80df61e43c2?auto=format&fit=crop&w=600&q=80' },
        { title: '冷靜 / 放鬆 (Calm / Relaxed)', category: 'emotions', tags: ['calm', 'relaxed', 'peaceful', 'zen', '冷靜', '放鬆'], url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80' },
        { title: '自信 / 得意 (Confident / Proud)', category: 'emotions', tags: ['confident', 'proud', 'confidence', '自信'], url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
        { title: '驚訝 / 震驚 (Surprised / Shocked)', category: 'emotions', tags: ['surprised', 'shocked', 'astonished', '驚訝'], url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80' },
        { title: '愛 / 喜歡 (Love / Affection)', category: 'emotions', tags: ['love', 'romance', 'heart', '愛', '喜歡', '鍾意'], url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80' },

        // 🥟 Food, Drinks & Cha Chaan Teng
        { title: '蛋撻 (Egg Tart)', category: 'food', tags: ['egg tart', 'tart', 'pastry', '蛋撻'], url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80' },
        { title: '凍檸茶 (Iced Lemon Tea)', category: 'food', tags: ['iced lemon tea', 'lemon tea', 'tea', '凍檸茶', '檸茶'], url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
        { title: '菠蘿包 (Pineapple Bun)', category: 'food', tags: ['pineapple bun', 'bun', 'bread', '菠蘿包', '菠蘿油'], url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80' },
        { title: '叉燒包 / 燒賣 (Dim Sum / Bao)', category: 'food', tags: ['bbq pork bun', 'siu mai', 'bun', 'dim sum', '叉燒包', '燒賣'], url: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80' },
        { title: '蝦餃 / 點心 (Har Gow / Dumpling)', category: 'food', tags: ['dumpling', 'har gow', 'dim sum', '蝦餃', '點心', '餃子'], url: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80' },
        { title: '港式奶茶 (Milk Tea)', category: 'food', tags: ['milk tea', 'tea', 'drink', '奶茶', '熱奶茶'], url: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80' },
        { title: '咖啡 (Coffee)', category: 'food', tags: ['coffee', 'cafe', 'latte', 'espresso', '咖啡'], url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' },
        { title: '白飯 / 炒飯 (Rice / Fried Rice)', category: 'food', tags: ['rice', 'steamed rice', 'fried rice', '白飯', '米飯', '炒飯'], url: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=600&q=80' },
        { title: '麵條 / 湯麵 (Noodles / Ramen)', category: 'food', tags: ['noodle', 'noodles', 'ramen', 'soup', '麵', '麵條', '雲吞麵'], url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80' },
        { title: '廣東粥 (Congee / Porridge)', category: 'food', tags: ['congee', 'porridge', '粥', '皮蛋瘦肉粥'], url: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80' },
        { title: '火鍋 / 打邊爐 (Hot Pot)', category: 'food', tags: ['hot pot', 'hotpot', '火鍋', '打邊爐', '晚餐'], url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80' },
        { title: '牛肉 / 牛排 (Beef / Steak)', category: 'food', tags: ['beef', 'steak', 'meat', '牛肉', '牛排'], url: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80' },
        { title: '雞肉 (Chicken)', category: 'food', tags: ['chicken', 'poultry', '雞肉', '炸雞'], url: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80' },
        { title: '海鮮 / 魚 (Seafood / Fish)', category: 'food', tags: ['fish', 'seafood', 'shrimp', '魚', '海鮮'], url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80' },
        { title: '水果 (Fresh Fruits)', category: 'food', tags: ['fruit', 'fruits', 'apple', 'banana', '水果', '蘋果', '香蕉'], url: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80' },
        { title: '埋單 / 結賬 (Check / Bill)', category: 'food', tags: ['bill', 'check', 'receipt', 'payment', '埋單', '結賬'], url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80' },

        // 🇭🇰 Hong Kong Landmarks & Culture
        { title: '香港維港 (Victoria Harbour)', category: 'hk', tags: ['hong kong', 'harbour', 'skyline', 'victoria', '香港', '維港'], url: 'https://images.unsplash.com/photo-1506970845246-18f21d533b20?auto=format&fit=crop&w=600&q=80' },
        { title: '香港電車 (Hong Kong Tram / Ding Ding)', category: 'hk', tags: ['tram', 'ding ding', 'streetcar', '電車', '叮叮車'], url: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&w=600&q=80' },
        { title: '天星小輪 (Star Ferry)', category: 'hk', tags: ['ferry', 'boat', 'star ferry', '天星小輪', '渡輪'], url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80' },
        { title: '霓虹街景 (Hong Kong Neon Lights)', category: 'hk', tags: ['neon', 'night', 'street', 'mong kok', '霓虹燈', '夜市'], url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80' },
        { title: '港鐵地鐵 (MTR Subway)', category: 'hk', tags: ['mtr', 'subway', 'metro', 'train', '地鐵', '港鐵'], url: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=600&q=80' },

        // 🏃 Actions & Verbs
        { title: '跑步 / 運動 (Run / Running)', category: 'actions', tags: ['run', 'running', 'jogging', 'exercise', '跑步', '做運動'], url: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=600&q=80' },
        { title: '行路 / 散步 (Walk / Walking)', category: 'actions', tags: ['walk', 'walking', 'stroll', '行路', '散步'], url: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=600&q=80' },
        { title: '瞓覺 / 休息 (Sleep / Resting)', category: 'actions', tags: ['sleep', 'sleeping', 'bed', 'rest', '瞓覺', '訓覺'], url: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80' },
        { title: '睇書 / 閱讀 (Read / Reading)', category: 'actions', tags: ['read', 'reading', 'book', 'study', '睇書', '閱讀', '書'], url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80' },
        { title: '寫字 / 寫作 (Write / Writing)', category: 'actions', tags: ['write', 'writing', 'pen', 'paper', '寫字', '寫作'], url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80' },
        { title: '煮飯 / 烹飪 (Cook / Cooking)', category: 'actions', tags: ['cook', 'cooking', 'kitchen', 'chef', '煮飯', '烹飪'], url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80' },
        { title: '揸車 / 駕駛 (Drive / Driving)', category: 'actions', tags: ['drive', 'driving', 'steering', '揸車', '駕駛'], url: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=600&q=80' },
        { title: '去旅行 (Travel / Vacation)', category: 'actions', tags: ['travel', 'trip', 'vacation', 'flight', '旅行', '旅遊'], url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80' },
        { title: '返工 / 工作 (Work / Working)', category: 'actions', tags: ['work', 'working', 'office', 'job', '返工', '工作'], url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80' },
        { title: '買嘢 / 購物 (Shopping / Buy)', category: 'actions', tags: ['shopping', 'shop', 'buy', 'store', '買嘢', '購物'], url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80' },

        // 📱 Tech & Household Objects
        { title: '手提電話 (Smartphone / Phone)', category: 'objects', tags: ['phone', 'mobile', 'smartphone', '手提電話', '手機'], url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80' },
        { title: '電腦 (Computer / Laptop)', category: 'objects', tags: ['computer', 'laptop', 'pc', '電腦'], url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80' },
        { title: '互聯網 / 網絡 (Internet / Network)', category: 'objects', tags: ['internet', 'network', 'wifi', '網絡', '互聯網'], url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80' },
        { title: '充電器 (Charger / Power Bank)', category: 'objects', tags: ['charger', 'battery', 'power bank', '充電器'], url: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80' },
        { title: '金錢 / 鈔票 (Money / Cash)', category: 'objects', tags: ['money', 'cash', 'dollar', 'currency', '錢', '金錢'], url: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&w=600&q=80' },
        { title: '洗手間 / 廁所 (Bathroom / Restroom)', category: 'objects', tags: ['bathroom', 'toilet', 'restroom', '廁所', '洗手間'], url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80' },

        // 🐾 Animals & Nature
        { title: '小狗 (Dog / Puppy)', category: 'animals', tags: ['dog', 'puppy', 'canine', '狗', '小狗'], url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80' },
        { title: '小貓 (Cat / Kitten)', category: 'animals', tags: ['cat', 'kitten', 'feline', '貓', '小貓'], url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80' },
        { title: '太陽 / 晴天 (Sun / Sunny)', category: 'animals', tags: ['sun', 'sunny', 'daylight', '太陽', '晴天'], url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80' },
        { title: '下雨 / 雨天 (Rain / Rainy)', category: 'animals', tags: ['rain', 'rainy', 'shower', '雨', '落雨'], url: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=600&q=80' },
        { title: '高山 (Mountain / Hill)', category: 'animals', tags: ['mountain', 'mountains', 'hill', '山', '高山'], url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80' },
        { title: '大海 / 海灘 (Ocean / Beach)', category: 'animals', tags: ['sea', 'ocean', 'beach', 'coast', '海', '大海', '沙灘'], url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80' },

        // 👥 People & Family
        { title: '家庭 / 家人 (Family)', category: 'people', tags: ['family', 'parents', 'home', '家庭', '屋企人', '家人'], url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80' },
        { title: '好朋友 (Friends)', category: 'people', tags: ['friend', 'friends', 'friendship', '朋友', '好朋友'], url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80' },
        { title: '老師 / 先生 (Teacher / Tutor)', category: 'people', tags: ['teacher', 'professor', 'tutor', '老師', '先生'], url: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80' },
        { title: '學生 (Student)', category: 'people', tags: ['student', 'pupil', 'learner', '學生'], url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80' },
        { title: '醫生 (Doctor)', category: 'people', tags: ['doctor', 'physician', 'medical', '醫生'], url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80' }
    ];

    /**
     * Search image gallery by query and category
     */
    static searchGallery(query = '', category = 'all') {
        const q = (query || '').trim().toLowerCase();
        return this.IMAGE_GALLERY.filter(item => {
            const matchesCategory = (category === 'all' || item.category === category);
            if (!matchesCategory) return false;
            if (!q) return true;
            return item.title.toLowerCase().includes(q) || item.tags.some(t => t.toLowerCase().includes(q));
        });
    }

    /**
     * High-Precision Topic Image Resolver with Safe Word-Boundary Matching
     * Maps Cantonese terms and English meanings to contextually accurate, high-res Unsplash visuals.
     */
    static getTopicImage(word, meaning = '') {
        const text = `${word} ${meaning}`.trim();
        if (!text) return 'https://images.unsplash.com/photo-1506970845246-18f21d533b20?auto=format&fit=crop&w=600&q=80';

        // ==========================================
        // 1. 🎭 Emotions & Moods (High Priority Fixes)
        // ==========================================
        if (this.safeMatch(text, ['生氣', '憤怒', '發火', '火滾', '惱怒'], ['angry', 'mad', 'furious', 'rage', 'wrath', 'pissed'])) {
            return 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['害怕', '恐懼', '驚', '驚慌', '怕鬼', '畏懼'], ['scared', 'afraid', 'fear', 'terrified', 'frightened', 'horror', 'spooky', 'dread'])) {
            return 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['緊張', '慌張', '忐忑'], ['nervous', 'tense', 'tension', 'stress', 'stressed'])) {
            return 'https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['擔心', '憂慮', '憂心', '牽掛', '操心', '焦慮'], ['worried', 'worry', 'concern', 'concerned', 'anxious', 'anxiety', 'apprehensive'])) {
            return 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['害羞', '怕醜', '靦腆', '不好意思'], ['shy', 'blushing', 'bashful', 'timid', 'coy'])) {
            return 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['勇敢', '膽大', '英勇', '大膽', '豪勇'], ['brave', 'courageous', 'bold', 'heroic', 'valiant', 'courage'])) {
            return 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['開心', '快樂', '高興', '歡喜', '愉悅', '笑逐顏開'], ['happy', 'joyful', 'glad', 'cheerful', 'delighted', 'pleased', 'joy'])) {
            return 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['傷心', '難過', '悲傷', '痛心', '心碎', '淒涼'], ['sad', 'heartbroken', 'grieved', 'sorrow', 'unhappy', 'crying', 'grief'])) {
            return 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['興奮', '雀躍', '激動', '狂歡'], ['excited', 'thrilled', 'hyped', 'ecstatic', 'excitement'])) {
            return 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['攰', '累', '疲倦', '疲累', '困倦', '筋疲力盡'], ['tired', 'exhausted', 'sleepy', 'fatigue', 'weary'])) {
            return 'https://images.unsplash.com/photo-1520206183501-b80df61e43c2?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['冷靜', '放鬆', '平靜', '安詳', '定水'], ['calm', 'relaxed', 'relax', 'peaceful', 'serene', 'tranquil', 'chill'])) {
            return 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['自信', '得意', '自豪', '驕傲'], ['confident', 'confidence', 'proud', 'pride', 'self-assured'])) {
            return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['驚訝', '震驚', '吃驚', '詫異'], ['surprised', 'shocked', 'astonished', 'amazed', 'surprise', 'wonder'])) {
            return 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['愛', '心動', '喜歡', '鍾意', '熱愛', '愛情'], ['love', 'romance', 'romantic', 'affection', 'crush', 'fond'])) {
            return 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['孤獨', '寂寞', '孤單', '冷清'], ['lonely', 'alone', 'solitary', 'loneliness', 'isolated'])) {
            return 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80';
        }

        // ==========================================
        // 2. 🥟 Food, Drinks & Cha Chaan Teng
        // ==========================================
        if (this.safeMatch(text, ['蛋撻', '蛋塔'], ['egg tart', 'tart'])) {
            return 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['凍檸茶', '檸檬茶', '檸茶'], ['iced lemon tea', 'lemon tea'])) {
            return 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['菠蘿包', '菠蘿油'], ['pineapple bun', 'pineapple bread'])) {
            return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['叉燒包', '叉燒'], ['bbq pork bun', 'char siu', 'bbq pork'])) {
            return 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['點心', '飲茶'], ['dim sum', 'yum cha'])) {
            return 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['蝦餃', '餃子', '水餃'], ['dumpling', 'dumplings', 'har gow', 'potsticker'])) {
            return 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['燒賣'], ['siu mai', 'shumai'])) {
            return 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['奶茶', '港式奶茶'], ['milk tea', 'boba', 'milktea'])) {
            return 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['咖啡'], ['coffee', 'espresso', 'cappuccino', 'latte', 'cafe'])) {
            return 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['綠茶', '紅茶', '烏龍茶', '普洱茶', '茶葉'], ['tea', 'green tea', 'black tea', 'oolong'])) {
            return 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['早餐', '早點'], ['breakfast', 'brunch'])) {
            return 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['午餐', '午飯', '晏晝飯'], ['lunch'])) {
            return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['晚餐', '晚飯', '夜飯', '宵夜'], ['dinner', 'supper', 'feast'])) {
            return 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['白飯', '米飯', '炒飯'], ['steamed rice', 'rice', 'fried rice'])) {
            return 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['麵條', '粉麵', '拉麵', '烏冬', '雲吞麵'], ['noodle', 'noodles', 'ramen', 'udon', 'pasta', 'spaghetti'])) {
            return 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['粥', '廣東粥'], ['congee', 'porridge', 'gruel'])) {
            return 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['麵包', '多士'], ['bread', 'toast', 'bakery', 'croissant', 'bagel'])) {
            return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['雞蛋', '煎蛋', '荷包蛋'], ['egg', 'eggs', 'omelet'])) {
            return 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['牛肉', '牛扒', '牛柳'], ['beef', 'steak', 'sirloin'])) {
            return 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['雞肉', '炸雞', '燒雞'], ['chicken', 'poultry', 'fried chicken'])) {
            return 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['魚', '海鮮', '蝦', '蟹', '龍蝦'], ['fish', 'seafood', 'shrimp', 'crab', 'lobster', 'salmon'])) {
            return 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['蘋果'], ['apple'])) {
            return 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['香蕉'], ['banana'])) {
            return 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['西瓜'], ['watermelon'])) {
            return 'https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['水果', '鮮果'], ['fruit', 'fruits', 'berry'])) {
            return 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['埋單', '結賬', '買單', '收據'], ['bill', 'check', 'receipt', 'payment'])) {
            return 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80';
        }

        // ==========================================
        // 3. 🇭🇰 Hong Kong Landmarks & Culture
        // ==========================================
        if (this.safeMatch(text, ['香港', '維港', '維多利亞港', '九龍'], ['hong kong', 'victoria harbour', 'kowloon', 'skyline'])) {
            return 'https://images.unsplash.com/photo-1506970845246-18f21d533b20?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['電車', '叮叮車', '叮叮'], ['tram', 'ding ding', 'streetcar'])) {
            return 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['天星小輪', '渡輪', '船'], ['ferry', 'star ferry', 'boat', 'vessel'])) {
            return 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['地鐵', '港鐵'], ['mtr', 'subway', 'metro', 'underground'])) {
            return 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['霓虹燈', '夜市', '女人街', '廟街'], ['neon', 'night market', 'street market'])) {
            return 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80';
        }

        // ==========================================
        // 4. 🏃 Actions & Verbs
        // ==========================================
        if (this.safeMatch(text, ['跑步', '慢跑', '賽跑'], ['run', 'running', 'jog', 'jogging', 'sprint'])) {
            return 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['行路', '散步', '行街', '步行'], ['walk', 'walking', 'stroll', 'hike', 'hiking'])) {
            return 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['瞓覺', '訓覺', '瞓', '睡眠', '小休'], ['sleep', 'sleeping', 'nap', 'bedtime', 'slumber'])) {
            return 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['睇書', '閱讀', '讀書'], ['read', 'reading', 'book', 'novel', 'literature'])) {
            return 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['寫字', '寫作', '寫信'], ['write', 'writing', 'handwriting', 'letter', 'author'])) {
            return 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['唱歌', '唱K'], ['sing', 'singing', 'karaoke', 'vocal'])) {
            return 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['跳舞', '街舞'], ['dance', 'dancing', 'dancer', 'ballet'])) {
            return 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['游水', '游泳'], ['swim', 'swimming', 'swimmer', 'pool'])) {
            return 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['煮飯', '烹飪', '下廚', '煮嘢食'], ['cook', 'cooking', 'chef', 'culinary', 'recipe'])) {
            return 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['揸車', '駕駛'], ['drive', 'driving', 'steering', 'motorist'])) {
            return 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['去旅行', '旅遊', '出遊'], ['travel', 'trip', 'vacation', 'holiday', 'tourism', 'tourist'])) {
            return 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['返工', '工作', '上班', '公幹'], ['work', 'working', 'office', 'job', 'career', 'corporate'])) {
            return 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['溫習', '學習', '自修'], ['study', 'studying', 'learn', 'learning', 'homework', 'exam'])) {
            return 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['買嘢', '購物', '逛街'], ['shopping', 'retail', 'market', 'store', 'mall', 'purchase'])) {
            return 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['做運動', '健身', '操肌'], ['exercise', 'fitness', 'gym', 'workout', 'training'])) {
            return 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['清潔', '打掃', '洗衫'], ['clean', 'cleaning', 'housework', 'tidy', 'sweep', 'mop'])) {
            return 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['聽歌', '聽音樂', '音樂'], ['listen', 'music', 'song', 'audio', 'earphones', 'tunes'])) {
            return 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80';
        }

        // ==========================================
        // 5. 👥 People & Family
        // ==========================================
        if (this.safeMatch(text, ['爸爸', '父親', '老竇'], ['father', 'dad', 'daddy', 'papa'])) {
            return 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['媽媽', '母親', '媽咪'], ['mother', 'mom', 'mommy', 'mama'])) {
            return 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['哥哥', '兄長', '大哥'], ['brother', 'elder brother', 'older brother'])) {
            return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['姐姐', '姊姊', '大姐'], ['sister', 'elder sister', 'older sister'])) {
            return 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['弟弟', '細佬'], ['younger brother', 'little brother'])) {
            return 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['妹妹', '細妹'], ['younger sister', 'little sister'])) {
            return 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['爺爺', '祖父', '公公'], ['grandfather', 'grandpa', 'granddad'])) {
            return 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['嫲嫲', '婆婆', '祖母'], ['grandmother', 'grandma', 'granny'])) {
            return 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['家庭', '家人', '屋企人'], ['family', 'relatives', 'household'])) {
            return 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['朋友', '好朋友', '老友'], ['friend', 'friends', 'friendship', 'pal', 'buddy'])) {
            return 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['老師', '先生', '導師'], ['teacher', 'tutor', 'instructor', 'professor', 'educator'])) {
            return 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['學生', '同學'], ['student', 'pupil', 'classmate'])) {
            return 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['醫生', '大夫'], ['doctor', 'physician', 'surgeon', 'medic'])) {
            return 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['護士', '姑娘'], ['nurse', 'nursing'])) {
            return 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80';
        }

        // ==========================================
        // 6. 🚗 Transport, Places, Animals & Objects
        // ==========================================
        if (this.safeMatch(text, ['廁所', '洗手間'], ['bathroom', 'toilet', 'restroom', 'washroom', 'lavatory'])) {
            return 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['手提電話', '智能手機', '手機'], ['phone', 'mobile', 'smartphone', 'cellphone'])) {
            return 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['電腦', '手提電腦'], ['computer', 'laptop', 'desktop', 'macbook'])) {
            return 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['網絡', '互聯網'], ['internet', 'network', 'wifi', 'web'])) {
            return 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['充電器', '行動電源'], ['charger', 'power bank', 'battery pack'])) {
            return 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['私家車', '汽車', '車輛'], ['car', 'automobile', 'vehicle', 'sedan'])) {
            return 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['的士', '計程車'], ['taxi', 'cab', 'taxicab'])) {
            return 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['巴士', '公車'], ['bus', 'coach'])) {
            return 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['飛機', '航班'], ['airplane', 'plane', 'flight', 'aircraft', 'aviation'])) {
            return 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['機場', '客運大樓'], ['airport', 'terminal'])) {
            return 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['學校'], ['school', 'campus', 'classroom'])) {
            return 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['醫院', '診所'], ['hospital', 'clinic', 'infirmary'])) {
            return 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['公園', '花園'], ['park', 'garden'])) {
            return 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['狗', '小狗', '狗狗'], ['dog', 'puppy', 'hound', 'canine'])) {
            return 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['貓', '小貓', '貓咪'], ['cat', 'kitten', 'feline', 'kitty'])) {
            return 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['太陽', '晴天'], ['sun', 'sunny', 'sunshine', 'daylight'])) {
            return 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['雨', '落雨', '下雨'], ['rain', 'rainy', 'raining', 'shower', 'downpour'])) {
            return 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['山', '高山'], ['mountain', 'mountains', 'summit', 'peak', 'hill'])) {
            return 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80';
        }
        if (this.safeMatch(text, ['海', '大海', '海洋', '沙灘'], ['sea', 'ocean', 'beach', 'coast', 'waves'])) {
            return 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80';
        }

        // ==========================================
        // 7. 🎨 Rich Thematic High-Variety Fallback Palette
        // ==========================================
        const fallbackPool = [
            'https://images.unsplash.com/photo-1506970845246-18f21d533b20?auto=format&fit=crop&w=600&q=80', // HK Victoria Harbour
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80', // HK Neon Night Market
            'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&w=600&q=80', // HK Ding Ding Tram
            'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80', // Star Ferry Harbour
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80', // Green Mountains
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80', // Ocean Beach
            'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80', // Happy Portrait
            'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80', // Friends Friendship
            'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80', // Study & Library
            'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80', // World Travel Journey
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80', // Workspace Design
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'  // Golden Sunlight Nature
        ];

        let hash = 0;
        for (let i = 0; i < text.length; i++) {
            hash = (hash << 5) - hash + text.charCodeAt(i);
            hash |= 0;
        }
        return fallbackPool[Math.abs(hash) % fallbackPool.length];
    }

    /**
     * Looks up or generates missing details for a given Cantonese word item.
     * @param {Object} item - { word, jyutping, meaning, example, example_meaning }
     * @param {Boolean} force - If true, forces overwriting missing fields even if item had empty values.
     */
    static enrichItem(item, force = false) {
        if (!item || !item.word) return item;

        // Clean trailing/leading commas, Chinese punctuation, spaces
        const cleanWord = item.word.replace(/^[\s,，.；;│|"'`]+|[\s,，.；;│|"'`]+$/g, '').trim();
        if (cleanWord) {
            item.word = cleanWord;
        }

        const w = item.word;
        const entry = this.DB[w];

        let isGenerated = false;

        // 1. Direct Match in Curated DB
        if (entry) {
            if (force || !item.jyutping || item.jyutping.trim() === '') {
                item.jyutping = entry.jyutping;
                isGenerated = true;
            }
            if (force || !item.meaning || item.meaning.trim() === '' || item.meaning.includes('(Cantonese term)')) {
                item.meaning = entry.meaning;
                isGenerated = true;
            }
            if (force || !item.meaning_zh || item.meaning_zh.trim() === '') {
                item.meaning_zh = entry.meaning_zh || `${w} (${entry.meaning.split('/')[0].trim()})`;
                isGenerated = true;
            }
            if (force || !item.image) {
                item.image = entry.image || this.getTopicImage(w, item.meaning || item.meaning_zh);
                isGenerated = true;
            }
            if (force || !item.example || item.example.trim() === '' || item.example.includes('呢個詞語「')) {
                item.example = entry.example;
                isGenerated = true;
            }
            if (force || !item.example_meaning || item.example_meaning.trim() === '' || item.example_meaning.includes('This Cantonese term is')) {
                item.example_meaning = entry.example_meaning;
                isGenerated = true;
            }
        } else {
            // 2. Smart Pattern Recognizer (Numbers / Digits)
            if (this.NUMBER_MAP[w]) {
                if (force || !item.jyutping || item.jyutping.trim() === '') {
                    item.jyutping = this.CHAR_JYUTPING[w] || 'zi1';
                    isGenerated = true;
                }
                if (force || !item.meaning || item.meaning.trim() === '' || item.meaning.includes('(Cantonese term)')) {
                    item.meaning = this.NUMBER_MAP[w];
                    isGenerated = true;
                }
                if (force || !item.meaning_zh || item.meaning_zh.trim() === '') {
                    item.meaning_zh = `數字 ${w}`;
                    isGenerated = true;
                }
                if (force || !item.image) {
                    item.image = this.getTopicImage(w, item.meaning || item.meaning_zh);
                    isGenerated = true;
                }
                if (force || !item.example || item.example.trim() === '' || item.example.includes('呢個詞語「')) {
                    item.example = `呢度有「${w}」個蘋果。`;
                    isGenerated = true;
                }
                if (force || !item.example_meaning || item.example_meaning.trim() === '' || item.example_meaning.includes('This Cantonese term is')) {
                    item.example_meaning = `There are ${this.NUMBER_MAP[w]} apples here.`;
                    isGenerated = true;
                }
            } else {
                // 3. Algorithmic Fallback Generation for Compound/Unknown Words
                if (force || !item.jyutping || item.jyutping.trim() === '') {
                    const jyutList = [];
                    for (let char of w) {
                        jyutList.push(this.CHAR_JYUTPING[char] || 'zi1');
                    }
                    item.jyutping = jyutList.join(' ');
                    isGenerated = true;
                }

                if (force || !item.meaning || item.meaning.trim() === '' || item.meaning.includes('(Cantonese term)')) {
                    item.meaning = `${w} (Vocabulary term)`;
                    isGenerated = true;
                }

                if (force || !item.meaning_zh || item.meaning_zh.trim() === '') {
                    item.meaning_zh = `${w} (粵語詞彙)`;
                    isGenerated = true;
                }

                if (force || !item.image) {
                    item.image = this.getTopicImage(w, item.meaning || item.meaning_zh);
                    isGenerated = true;
                }

                if (force || !item.example || item.example.trim() === '' || item.example.includes('呢個詞語「')) {
                    item.example = `呢個詞語「${w}」喺廣東話好常用。`;
                    isGenerated = true;
                }

                if (force || !item.example_meaning || item.example_meaning.trim() === '' || item.example_meaning.includes('This Cantonese term is')) {
                    item.example_meaning = `The word "${w}" is commonly used in Cantonese.`;
                    isGenerated = true;
                }
            }
        }

        if (isGenerated) {
            item.autoGenerated = true;
        }

        return item;
    }
}

// ==========================================
// 1. Default Sample Datasets
// ==========================================
const DEFAULT_PROFILES = [
    {
        id: 'prof-greetings-01',
        name: 'Essential Greetings & Basics (廣東話日常對話)',
        category: 'Basics',
        description: 'Common Cantonese greetings, polite expressions, and daily conversation starters.',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-1',
                word: '你好',
                jyutping: 'nei5 hou2',
                meaning: 'Hello / How are you',
                example: '你好！很高興認識你。',
                example_meaning: 'Hello! Nice to meet you.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-2',
                word: '多謝',
                jyutping: 'do1 ze6',
                meaning: 'Thank you (for gifts / favors)',
                example: '多謝你的禮物，我好喜歡！',
                example_meaning: 'Thank you for your gift, I really like it!',
                mastered: true,
                favorite: false
            },
            {
                id: 'w-3',
                word: '唔該',
                jyutping: 'm4 goi1',
                meaning: 'Thank you (for service) / Excuse me / Please',
                example: '唔該，借借。',
                example_meaning: 'Excuse me, please let me through.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-4',
                word: '早晨',
                jyutping: 'zou2 san4',
                meaning: 'Good morning',
                example: '早晨！今日天氣真係好。',
                example_meaning: 'Good morning! Today\'s weather is really nice.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-5',
                word: '再見',
                jyutping: 'zoi3 gin3',
                meaning: 'Goodbye / See you again',
                example: '我哋聽日再見！',
                example_meaning: 'We will see each other again tomorrow!',
                mastered: true,
                favorite: false
            },
            {
                id: 'w-6',
                word: '食咗飯未？',
                jyutping: 'sik6 zo2 faan6 mei6?',
                meaning: 'Have you eaten yet? (Common greeting)',
                example: '食咗飯未呀？一齊去食啦！',
                example_meaning: 'Have you eaten yet? Let\'s go eat together!',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-7',
                word: '冇問題',
                jyutping: 'mou5 man6 tai4',
                meaning: 'No problem / You\'re welcome',
                example: '冇問題，包喺我身上！',
                example_meaning: 'No problem, leave it all to me!',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-8',
                word: '呢個幾多錢？',
                jyutping: 'ni1 go3 gei2 do1 cin2?',
                meaning: 'How much is this?',
                example: '唔該，呢個幾多錢呀？',
                example_meaning: 'Excuse me, how much is this one?',
                mastered: false,
                favorite: false
            }
        ]
    },
    {
        id: 'prof-dining-02',
        name: 'Cha Chaan Teng & Dining (茶餐廳與飲茶)',
        category: 'Food & Dining',
        description: 'Essential vocabulary for ordering food, tea restaurant items, and dim sum.',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-9',
                word: '凍檸茶',
                jyutping: 'dung3 ning4 caa4',
                meaning: 'Iced Lemon Tea',
                example: '唔該要一杯凍檸茶，少甜走冰！',
                example_meaning: 'One iced lemon tea please, less sweet and no ice!',
                mastered: true,
                favorite: true
            },
            {
                id: 'w-10',
                word: '蛋撻',
                jyutping: 'daan6 taat3',
                meaning: 'Egg Tart',
                example: '呢間餅店嘅酥皮蛋撻好出名。',
                example_meaning: 'This bakery\'s puff pastry egg tarts are very famous.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-11',
                word: '點心',
                jyutping: 'dim2 sam1',
                meaning: 'Dim Sum',
                example: '星期日我們全家人去飲茶食點心。',
                example_meaning: 'On Sunday our whole family goes to drink tea and eat dim sum.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-12',
                word: '埋單',
                jyutping: 'maai4 daan1',
                meaning: 'Check / Bill please',
                example: '夥計，唔該埋單！',
                example_meaning: 'Waiter, check please!',
                mastered: true,
                favorite: true
            },
            {
                id: 'w-13',
                word: '菠蘿包',
                jyutping: 'bo1 lo4 baau1',
                meaning: 'Pineapple Bun',
                example: '熱菠蘿油加一杯熱奶茶最正。',
                example_meaning: 'Hot pineapple bun with butter plus a hot milk tea is the absolute best.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-14',
                word: '叉燒包',
                jyutping: 'caa1 siu1 baau1',
                meaning: 'BBQ Pork Bun',
                example: '蒸籠入面嘅叉燒包熱辣辣。',
                example_meaning: 'The BBQ pork buns inside the bamboo steamer are piping hot.',
                mastered: false,
                favorite: false
            }
        ]
    },
    {
        id: 'prof-tech-03',
        name: 'Tech & Modern Terms (科技與生活用語)',
        category: 'Technology',
        description: 'Modern vocabulary for smartphones, internet, computing, and digital life.',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-15',
                word: '手提電話',
                jyutping: 'sau2 tai4 din6 waa2',
                meaning: 'Mobile Phone / Smartphone',
                example: '我部手提電話快要冇電喇。',
                example_meaning: 'My mobile phone is almost out of battery.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-16',
                word: '網絡',
                jyutping: 'mong5 lok6',
                meaning: 'Internet / Network',
                example: '呢度嘅 WiFi 網絡速度好快。',
                example_meaning: 'The WiFi network speed here is very fast.',
                mastered: true,
                favorite: false
            },
            {
                id: 'w-17',
                word: '應用程式',
                jyutping: 'jing3 jung6 cing4 sik1',
                meaning: 'Application / App',
                example: '我寫咗個廣東話學習應用程式。',
                example_meaning: 'I wrote a Cantonese learning application.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-18',
                word: '充電器',
                jyutping: 'cung1 din6 hei3',
                meaning: 'Charger / Power Bank',
                example: '你有冇帶手提電話充電器？',
                example_meaning: 'Do you have a phone charger with you?',
                mastered: false,
                favorite: false
            }
        ]
    },
    {
        id: 'prof-emotions-04',
        name: 'Feelings & Emotions (廣東話心情與感受)',
        category: 'Emotions',
        description: 'Express feelings, psychological states, and moods in natural spoken Cantonese.',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-19',
                word: '生氣',
                jyutping: 'saang1 hei3',
                meaning: 'Angry / Mad',
                example: '你唔好咁生氣啦，坐低飲杯水先。',
                example_meaning: "Don't be so angry, sit down and have a glass of water first.",
                mastered: false,
                favorite: true
            },
            {
                id: 'w-20',
                word: '害怕',
                jyutping: 'hoi2 paa3',
                meaning: 'Scared / Afraid',
                example: '佢好害怕睇恐怖片。',
                example_meaning: 'He is very scared of watching horror movies.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-21',
                word: '緊張',
                jyutping: 'gan2 zoeng1',
                meaning: 'Nervous / Tense',
                example: '聽日要演講，我好緊張。',
                example_meaning: 'I have a speech tomorrow, I feel very nervous.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-22',
                word: '擔心',
                jyutping: 'daam1 sam1',
                meaning: 'Worried / Anxious',
                example: '唔使擔心，事情一定會順利的。',
                example_meaning: "Don't worry, things will definitely go smoothly.",
                mastered: true,
                favorite: false
            },
            {
                id: 'w-23',
                word: '害羞',
                jyutping: 'hoi6 sau1',
                meaning: 'Shy / Blushing',
                example: '個小朋友見到陌生人就有啲害羞。',
                example_meaning: 'The child gets a little shy when meeting strangers.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-24',
                word: '勇敢',
                jyutping: 'jung5 gam2',
                meaning: 'Brave / Courageous',
                example: '消防員非常勇敢，救咗好多人。',
                example_meaning: 'Firefighters are very brave and have saved many people.',
                mastered: true,
                favorite: true
            },
            {
                id: 'w-25',
                word: '開心',
                jyutping: 'hoi1 sam1',
                meaning: 'Happy / Joyful',
                example: '今日同朋友聚會好開心！',
                example_meaning: 'Today hanging out with friends was so happy!',
                mastered: true,
                favorite: true
            },
            {
                id: 'w-26',
                word: '傷心',
                jyutping: 'soeng1 sam1',
                meaning: 'Sad / Heartbroken',
                example: '聽到呢個壞消息，大家都很傷心。',
                example_meaning: 'Hearing this bad news, everyone was very sad.',
                mastered: false,
                favorite: false
            }
        ]
    }
];

// ==========================================
// 1. Supabase Auth Manager
// ==========================================
const DEFAULT_READING_CHAPTERS = [
    {
        "id": "ch-1",
        "chapterNumber": 1,
        "title": "我要上學了",
        "author": "羅小羽",
        "lines": [
            {
                "index": 0,
                "text": "爸爸笑，",
                "pinyin": "bà ba xiào ，",
                "jyutping": "baa4 baa1 siu3 ，",
                "tokens": [
                    {
                        "char": "爸",
                        "pinyin": "bà",
                        "jyutping": "baa4"
                    },
                    {
                        "char": "爸",
                        "pinyin": "ba",
                        "jyutping": "baa1"
                    },
                    {
                        "char": "笑",
                        "pinyin": "xiào",
                        "jyutping": "siu3"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "媽媽笑，",
                "pinyin": "mā ma xiào ，",
                "jyutping": "maa1 maa1 siu3 ，",
                "tokens": [
                    {
                        "char": "媽",
                        "pinyin": "mā",
                        "jyutping": "maa1"
                    },
                    {
                        "char": "媽",
                        "pinyin": "ma",
                        "jyutping": "maa1"
                    },
                    {
                        "char": "笑",
                        "pinyin": "xiào",
                        "jyutping": "siu3"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 2,
                "text": "小貓也說妙。",
                "pinyin": "xiǎo māo yě shuō miào 。",
                "jyutping": "siu2 maau1 jaa5 syut3 miu6 。",
                "tokens": [
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "貓",
                        "pinyin": "māo",
                        "jyutping": "maau1"
                    },
                    {
                        "char": "也",
                        "pinyin": "yě",
                        "jyutping": "jaa5"
                    },
                    {
                        "char": "說",
                        "pinyin": "shuō",
                        "jyutping": "syut3"
                    },
                    {
                        "char": "妙",
                        "pinyin": "miào",
                        "jyutping": "miu6"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 3,
                "text": "真開心，",
                "pinyin": "zhēn kāi xīn ，",
                "jyutping": "zan1 hoi1 sam1 ，",
                "tokens": [
                    {
                        "char": "真",
                        "pinyin": "zhēn",
                        "jyutping": "zan1"
                    },
                    {
                        "char": "開",
                        "pinyin": "kāi",
                        "jyutping": "hoi1"
                    },
                    {
                        "char": "心",
                        "pinyin": "xīn",
                        "jyutping": "sam1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 4,
                "text": "我要上學了。",
                "pinyin": "wǒ yào shàng xué le 。",
                "jyutping": "ngo5 jiu3 soeng5 hok6 liu5 。",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "要",
                        "pinyin": "yào",
                        "jyutping": "jiu3"
                    },
                    {
                        "char": "上",
                        "pinyin": "shàng",
                        "jyutping": "soeng5"
                    },
                    {
                        "char": "學",
                        "pinyin": "xué",
                        "jyutping": "hok6"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "爸爸笑， 媽媽笑， 小貓也說妙。 真開心， 我要上學了。"
    },
    {
        "id": "ch-2",
        "chapterNumber": 2,
        "title": "我的學校",
        "author": "馬翠蘿",
        "lines": [
            {
                "index": 0,
                "text": "老師，您好！",
                "pinyin": "lǎo shī ， nín hǎo ！",
                "jyutping": "lou5 si1 ， nei5 hou2 ！",
                "tokens": [
                    {
                        "char": "老",
                        "pinyin": "lǎo",
                        "jyutping": "lou5"
                    },
                    {
                        "char": "師",
                        "pinyin": "shī",
                        "jyutping": "si1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "您",
                        "pinyin": "nín",
                        "jyutping": "nei5"
                    },
                    {
                        "char": "好",
                        "pinyin": "hǎo",
                        "jyutping": "hou2"
                    },
                    {
                        "char": "！",
                        "pinyin": "！",
                        "jyutping": "！"
                    }
                ]
            },
            {
                "index": 1,
                "text": "同學，你早！",
                "pinyin": "tóng xué ， nǐ zǎo ！",
                "jyutping": "tung4 hok6 ， nei5 zou2 ！",
                "tokens": [
                    {
                        "char": "同",
                        "pinyin": "tóng",
                        "jyutping": "tung4"
                    },
                    {
                        "char": "學",
                        "pinyin": "xué",
                        "jyutping": "hok6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "你",
                        "pinyin": "nǐ",
                        "jyutping": "nei5"
                    },
                    {
                        "char": "早",
                        "pinyin": "zǎo",
                        "jyutping": "zou2"
                    },
                    {
                        "char": "！",
                        "pinyin": "！",
                        "jyutping": "！"
                    }
                ]
            },
            {
                "index": 2,
                "text": "大哥哥，你真高！",
                "pinyin": "dà gē ge ， nǐ zhēn gāo ！",
                "jyutping": "daai6 go1 go1 ， nei5 zan1 gou1 ！",
                "tokens": [
                    {
                        "char": "大",
                        "pinyin": "dà",
                        "jyutping": "daai6"
                    },
                    {
                        "char": "哥",
                        "pinyin": "gē",
                        "jyutping": "go1"
                    },
                    {
                        "char": "哥",
                        "pinyin": "ge",
                        "jyutping": "go1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "你",
                        "pinyin": "nǐ",
                        "jyutping": "nei5"
                    },
                    {
                        "char": "真",
                        "pinyin": "zhēn",
                        "jyutping": "zan1"
                    },
                    {
                        "char": "高",
                        "pinyin": "gāo",
                        "jyutping": "gou1"
                    },
                    {
                        "char": "！",
                        "pinyin": "！",
                        "jyutping": "！"
                    }
                ]
            },
            {
                "index": 3,
                "text": "逛逛大操場，",
                "pinyin": "guàng guang dà cāo chǎng ，",
                "jyutping": "gwaang6 gwaang6 daai6 cou1 coeng4 ，",
                "tokens": [
                    {
                        "char": "逛",
                        "pinyin": "guàng",
                        "jyutping": "gwaang6"
                    },
                    {
                        "char": "逛",
                        "pinyin": "guang",
                        "jyutping": "gwaang6"
                    },
                    {
                        "char": "大",
                        "pinyin": "dà",
                        "jyutping": "daai6"
                    },
                    {
                        "char": "操",
                        "pinyin": "cāo",
                        "jyutping": "cou1"
                    },
                    {
                        "char": "場",
                        "pinyin": "chǎng",
                        "jyutping": "coeng4"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 4,
                "text": "看看小賣部，",
                "pinyin": "kàn kan xiǎo mài bù ，",
                "jyutping": "hon3 hon3 siu2 maai6 bou6 ，",
                "tokens": [
                    {
                        "char": "看",
                        "pinyin": "kàn",
                        "jyutping": "hon3"
                    },
                    {
                        "char": "看",
                        "pinyin": "kan",
                        "jyutping": "hon3"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "賣",
                        "pinyin": "mài",
                        "jyutping": "maai6"
                    },
                    {
                        "char": "部",
                        "pinyin": "bù",
                        "jyutping": "bou6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 5,
                "text": "我的學校，真好！",
                "pinyin": "wǒ de xué xiào ， zhēn hǎo ！",
                "jyutping": "ngo5 dik1 hok6 haau6 ， zan1 hou2 ！",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "學",
                        "pinyin": "xué",
                        "jyutping": "hok6"
                    },
                    {
                        "char": "校",
                        "pinyin": "xiào",
                        "jyutping": "haau6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "真",
                        "pinyin": "zhēn",
                        "jyutping": "zan1"
                    },
                    {
                        "char": "好",
                        "pinyin": "hǎo",
                        "jyutping": "hou2"
                    },
                    {
                        "char": "！",
                        "pinyin": "！",
                        "jyutping": "！"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "老師，您好！ 同學，你早！ 大哥哥，你真高！ 逛逛大操場， 看看小賣部， 我的學校，真好！"
    },
    {
        "id": "ch-3",
        "chapterNumber": 3,
        "title": "我幫爺爺穿鞋子",
        "author": "陳珉",
        "lines": [
            {
                "index": 0,
                "text": "爺爺穿鞋子，",
                "pinyin": "yé ye chuān xié zi ，",
                "jyutping": "je4 je4 cyun1 haai4 zi2 ，",
                "tokens": [
                    {
                        "char": "爺",
                        "pinyin": "yé",
                        "jyutping": "je4"
                    },
                    {
                        "char": "爺",
                        "pinyin": "ye",
                        "jyutping": "je4"
                    },
                    {
                        "char": "穿",
                        "pinyin": "chuān",
                        "jyutping": "cyun1"
                    },
                    {
                        "char": "鞋",
                        "pinyin": "xié",
                        "jyutping": "haai4"
                    },
                    {
                        "char": "子",
                        "pinyin": "zi",
                        "jyutping": "zi2"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "彎不下身子，",
                "pinyin": "wān bu xià shēn zi ，",
                "jyutping": "waan1 bat1 haa6 san1 zi2 ，",
                "tokens": [
                    {
                        "char": "彎",
                        "pinyin": "wān",
                        "jyutping": "waan1"
                    },
                    {
                        "char": "不",
                        "pinyin": "bu",
                        "jyutping": "bat1"
                    },
                    {
                        "char": "下",
                        "pinyin": "xià",
                        "jyutping": "haa6"
                    },
                    {
                        "char": "身",
                        "pinyin": "shēn",
                        "jyutping": "san1"
                    },
                    {
                        "char": "子",
                        "pinyin": "zi",
                        "jyutping": "zi2"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 2,
                "text": "我幫爺爺穿鞋子，",
                "pinyin": "wǒ bāng yé ye chuān xié zi ，",
                "jyutping": "ngo5 bong1 je4 je4 cyun1 haai4 zi2 ，",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "幫",
                        "pinyin": "bāng",
                        "jyutping": "bong1"
                    },
                    {
                        "char": "爺",
                        "pinyin": "yé",
                        "jyutping": "je4"
                    },
                    {
                        "char": "爺",
                        "pinyin": "ye",
                        "jyutping": "je4"
                    },
                    {
                        "char": "穿",
                        "pinyin": "chuān",
                        "jyutping": "cyun1"
                    },
                    {
                        "char": "鞋",
                        "pinyin": "xié",
                        "jyutping": "haai4"
                    },
                    {
                        "char": "子",
                        "pinyin": "zi",
                        "jyutping": "zi2"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 3,
                "text": "哈，爺爺成了小孩子。",
                "pinyin": "hā ， yé ye chéng le xiǎo hái zi 。",
                "jyutping": "haa1 ， je4 je4 sing4 liu5 siu2 haai4 zi2 。",
                "tokens": [
                    {
                        "char": "哈",
                        "pinyin": "hā",
                        "jyutping": "haa1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "爺",
                        "pinyin": "yé",
                        "jyutping": "je4"
                    },
                    {
                        "char": "爺",
                        "pinyin": "ye",
                        "jyutping": "je4"
                    },
                    {
                        "char": "成",
                        "pinyin": "chéng",
                        "jyutping": "sing4"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "孩",
                        "pinyin": "hái",
                        "jyutping": "haai4"
                    },
                    {
                        "char": "子",
                        "pinyin": "zi",
                        "jyutping": "zi2"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "爺爺穿鞋子， 彎不下身子， 我幫爺爺穿鞋子， 哈，爺爺成了小孩子。"
    },
    {
        "id": "ch-4",
        "chapterNumber": 4,
        "title": "門鈴響了",
        "author": "申一言",
        "lines": [
            {
                "index": 0,
                "text": "門鈴響了，哥哥和姐姐手拉手回家了。",
                "pinyin": "mén líng xiǎng le ， gē ge hé jiě jie shǒu lā shǒu huí jiā le 。",
                "jyutping": "mun4 ling4 hoeng2 liu5 ， go1 go1 wo4 ze2 ze2 sau2 laai1 sau2 wui4 gaa1 liu5 。",
                "tokens": [
                    {
                        "char": "門",
                        "pinyin": "mén",
                        "jyutping": "mun4"
                    },
                    {
                        "char": "鈴",
                        "pinyin": "líng",
                        "jyutping": "ling4"
                    },
                    {
                        "char": "響",
                        "pinyin": "xiǎng",
                        "jyutping": "hoeng2"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "哥",
                        "pinyin": "gē",
                        "jyutping": "go1"
                    },
                    {
                        "char": "哥",
                        "pinyin": "ge",
                        "jyutping": "go1"
                    },
                    {
                        "char": "和",
                        "pinyin": "hé",
                        "jyutping": "wo4"
                    },
                    {
                        "char": "姐",
                        "pinyin": "jiě",
                        "jyutping": "ze2"
                    },
                    {
                        "char": "姐",
                        "pinyin": "jie",
                        "jyutping": "ze2"
                    },
                    {
                        "char": "手",
                        "pinyin": "shǒu",
                        "jyutping": "sau2"
                    },
                    {
                        "char": "拉",
                        "pinyin": "lā",
                        "jyutping": "laai1"
                    },
                    {
                        "char": "手",
                        "pinyin": "shǒu",
                        "jyutping": "sau2"
                    },
                    {
                        "char": "回",
                        "pinyin": "huí",
                        "jyutping": "wui4"
                    },
                    {
                        "char": "家",
                        "pinyin": "jiā",
                        "jyutping": "gaa1"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 1,
                "text": "門鈴響了，爸爸和媽媽肩並肩回家了。",
                "pinyin": "mén líng xiǎng le ， bà ba hé mā ma jiān bìng jiān huí jiā le 。",
                "jyutping": "mun4 ling4 hoeng2 liu5 ， baa4 baa1 wo4 maa1 maa1 gin1 bing3 gin1 wui4 gaa1 liu5 。",
                "tokens": [
                    {
                        "char": "門",
                        "pinyin": "mén",
                        "jyutping": "mun4"
                    },
                    {
                        "char": "鈴",
                        "pinyin": "líng",
                        "jyutping": "ling4"
                    },
                    {
                        "char": "響",
                        "pinyin": "xiǎng",
                        "jyutping": "hoeng2"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "爸",
                        "pinyin": "bà",
                        "jyutping": "baa4"
                    },
                    {
                        "char": "爸",
                        "pinyin": "ba",
                        "jyutping": "baa1"
                    },
                    {
                        "char": "和",
                        "pinyin": "hé",
                        "jyutping": "wo4"
                    },
                    {
                        "char": "媽",
                        "pinyin": "mā",
                        "jyutping": "maa1"
                    },
                    {
                        "char": "媽",
                        "pinyin": "ma",
                        "jyutping": "maa1"
                    },
                    {
                        "char": "肩",
                        "pinyin": "jiān",
                        "jyutping": "gin1"
                    },
                    {
                        "char": "並",
                        "pinyin": "bìng",
                        "jyutping": "bing3"
                    },
                    {
                        "char": "肩",
                        "pinyin": "jiān",
                        "jyutping": "gin1"
                    },
                    {
                        "char": "回",
                        "pinyin": "huí",
                        "jyutping": "wui4"
                    },
                    {
                        "char": "家",
                        "pinyin": "jiā",
                        "jyutping": "gaa1"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 2,
                "text": "門鈴響了，歡笑和溫暖都回家了。",
                "pinyin": "mén líng xiǎng le ， huān xiào hé wēn nuǎn dōu huí jiā le 。",
                "jyutping": "mun4 ling4 hoeng2 liu5 ， fun1 siu3 wo4 wan1 nyun5 dou1 wui4 gaa1 liu5 。",
                "tokens": [
                    {
                        "char": "門",
                        "pinyin": "mén",
                        "jyutping": "mun4"
                    },
                    {
                        "char": "鈴",
                        "pinyin": "líng",
                        "jyutping": "ling4"
                    },
                    {
                        "char": "響",
                        "pinyin": "xiǎng",
                        "jyutping": "hoeng2"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "歡",
                        "pinyin": "huān",
                        "jyutping": "fun1"
                    },
                    {
                        "char": "笑",
                        "pinyin": "xiào",
                        "jyutping": "siu3"
                    },
                    {
                        "char": "和",
                        "pinyin": "hé",
                        "jyutping": "wo4"
                    },
                    {
                        "char": "溫",
                        "pinyin": "wēn",
                        "jyutping": "wan1"
                    },
                    {
                        "char": "暖",
                        "pinyin": "nuǎn",
                        "jyutping": "nyun5"
                    },
                    {
                        "char": "都",
                        "pinyin": "dōu",
                        "jyutping": "dou1"
                    },
                    {
                        "char": "回",
                        "pinyin": "huí",
                        "jyutping": "wui4"
                    },
                    {
                        "char": "家",
                        "pinyin": "jiā",
                        "jyutping": "gaa1"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "門鈴響了，哥哥和姐姐手拉手回家了。 門鈴響了，爸爸和媽媽肩並肩回家了。 門鈴響了，歡笑和溫暖都回家了。"
    },
    {
        "id": "ch-5",
        "chapterNumber": 5,
        "title": "十個小朋友",
        "author": "宇文",
        "lines": [
            {
                "index": 0,
                "text": "十個小朋友，",
                "pinyin": "shí gè xiǎo péng you ，",
                "jyutping": "sap6 go3 siu2 pang4 jau5 ，",
                "tokens": [
                    {
                        "char": "十",
                        "pinyin": "shí",
                        "jyutping": "sap6"
                    },
                    {
                        "char": "個",
                        "pinyin": "gè",
                        "jyutping": "go3"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "朋",
                        "pinyin": "péng",
                        "jyutping": "pang4"
                    },
                    {
                        "char": "友",
                        "pinyin": "you",
                        "jyutping": "jau5"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "你有我有他也有。",
                "pinyin": "nǐ yǒu wǒ yǒu tā yě yǒu 。",
                "jyutping": "nei5 jau5 ngo5 jau5 taa1 jaa5 jau5 。",
                "tokens": [
                    {
                        "char": "你",
                        "pinyin": "nǐ",
                        "jyutping": "nei5"
                    },
                    {
                        "char": "有",
                        "pinyin": "yǒu",
                        "jyutping": "jau5"
                    },
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "有",
                        "pinyin": "yǒu",
                        "jyutping": "jau5"
                    },
                    {
                        "char": "他",
                        "pinyin": "tā",
                        "jyutping": "taa1"
                    },
                    {
                        "char": "也",
                        "pinyin": "yě",
                        "jyutping": "jaa5"
                    },
                    {
                        "char": "有",
                        "pinyin": "yǒu",
                        "jyutping": "jau5"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 2,
                "text": "五個在左，",
                "pinyin": "wǔ gè zài zuǒ ，",
                "jyutping": "ng5 go3 zoi6 zo2 ，",
                "tokens": [
                    {
                        "char": "五",
                        "pinyin": "wǔ",
                        "jyutping": "ng5"
                    },
                    {
                        "char": "個",
                        "pinyin": "gè",
                        "jyutping": "go3"
                    },
                    {
                        "char": "在",
                        "pinyin": "zài",
                        "jyutping": "zoi6"
                    },
                    {
                        "char": "左",
                        "pinyin": "zuǒ",
                        "jyutping": "zo2"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 3,
                "text": "五個在右，",
                "pinyin": "wǔ gè zài yòu ，",
                "jyutping": "ng5 go3 zoi6 jau6 ，",
                "tokens": [
                    {
                        "char": "五",
                        "pinyin": "wǔ",
                        "jyutping": "ng5"
                    },
                    {
                        "char": "個",
                        "pinyin": "gè",
                        "jyutping": "go3"
                    },
                    {
                        "char": "在",
                        "pinyin": "zài",
                        "jyutping": "zoi6"
                    },
                    {
                        "char": "右",
                        "pinyin": "yòu",
                        "jyutping": "jau6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 4,
                "text": "只會做事，",
                "pinyin": "zhǐ huì zuò shì ，",
                "jyutping": "zi2 wui5 zou6 si6 ，",
                "tokens": [
                    {
                        "char": "只",
                        "pinyin": "zhǐ",
                        "jyutping": "zi2"
                    },
                    {
                        "char": "會",
                        "pinyin": "huì",
                        "jyutping": "wui5"
                    },
                    {
                        "char": "做",
                        "pinyin": "zuò",
                        "jyutping": "zou6"
                    },
                    {
                        "char": "事",
                        "pinyin": "shì",
                        "jyutping": "si6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 5,
                "text": "不會開口。",
                "pinyin": "bù huì kāi kǒu 。",
                "jyutping": "bat1 wui5 hoi1 hau2 。",
                "tokens": [
                    {
                        "char": "不",
                        "pinyin": "bù",
                        "jyutping": "bat1"
                    },
                    {
                        "char": "會",
                        "pinyin": "huì",
                        "jyutping": "wui5"
                    },
                    {
                        "char": "開",
                        "pinyin": "kāi",
                        "jyutping": "hoi1"
                    },
                    {
                        "char": "口",
                        "pinyin": "kǒu",
                        "jyutping": "hau2"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "十個小朋友， 你有我有他也有。 五個在左， 五個在右， 只會做事， 不會開口。"
    },
    {
        "id": "ch-6",
        "chapterNumber": 6,
        "title": "照鏡子",
        "author": "羅小羽",
        "lines": [
            {
                "index": 0,
                "text": "我看他，他看我，",
                "pinyin": "wǒ kàn tā ， tā kàn wǒ ，",
                "jyutping": "ngo5 hon3 taa1 ， taa1 hon3 ngo5 ，",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "看",
                        "pinyin": "kàn",
                        "jyutping": "hon3"
                    },
                    {
                        "char": "他",
                        "pinyin": "tā",
                        "jyutping": "taa1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "他",
                        "pinyin": "tā",
                        "jyutping": "taa1"
                    },
                    {
                        "char": "看",
                        "pinyin": "kàn",
                        "jyutping": "hon3"
                    },
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "我親他，他親我。",
                "pinyin": "wǒ qīn tā ， tā qīn wǒ 。",
                "jyutping": "ngo5 can1 taa1 ， taa1 can1 ngo5 。",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "親",
                        "pinyin": "qīn",
                        "jyutping": "can1"
                    },
                    {
                        "char": "他",
                        "pinyin": "tā",
                        "jyutping": "taa1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "他",
                        "pinyin": "tā",
                        "jyutping": "taa1"
                    },
                    {
                        "char": "親",
                        "pinyin": "qīn",
                        "jyutping": "can1"
                    },
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 2,
                "text": "大眼睛，小耳朵，",
                "pinyin": "dà yǎn jing ， xiǎo ěr duo ，",
                "jyutping": "daai6 ngaan5 zing1 ， siu2 ji5 do2 ，",
                "tokens": [
                    {
                        "char": "大",
                        "pinyin": "dà",
                        "jyutping": "daai6"
                    },
                    {
                        "char": "眼",
                        "pinyin": "yǎn",
                        "jyutping": "ngaan5"
                    },
                    {
                        "char": "睛",
                        "pinyin": "jing",
                        "jyutping": "zing1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "耳",
                        "pinyin": "ěr",
                        "jyutping": "ji5"
                    },
                    {
                        "char": "朵",
                        "pinyin": "duo",
                        "jyutping": "do2"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 3,
                "text": "臉兒好像紅蘋果。",
                "pinyin": "liǎn r hǎo xiàng hóng píng guǒ 。",
                "jyutping": "lim5 ji4 hou2 zoeng6 hung4 ping4 gwo2 。",
                "tokens": [
                    {
                        "char": "臉",
                        "pinyin": "liǎn",
                        "jyutping": "lim5"
                    },
                    {
                        "char": "兒",
                        "pinyin": "r",
                        "jyutping": "ji4"
                    },
                    {
                        "char": "好",
                        "pinyin": "hǎo",
                        "jyutping": "hou2"
                    },
                    {
                        "char": "像",
                        "pinyin": "xiàng",
                        "jyutping": "zoeng6"
                    },
                    {
                        "char": "紅",
                        "pinyin": "hóng",
                        "jyutping": "hung4"
                    },
                    {
                        "char": "蘋",
                        "pinyin": "píng",
                        "jyutping": "ping4"
                    },
                    {
                        "char": "果",
                        "pinyin": "guǒ",
                        "jyutping": "gwo2"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 4,
                "text": "舌頭一伸要嚇我，",
                "pinyin": "shé tou yī shēn yào xià wǒ ，",
                "jyutping": "sit3 tau4 jat1 san1 jiu3 haak3 ngo5 ，",
                "tokens": [
                    {
                        "char": "舌",
                        "pinyin": "shé",
                        "jyutping": "sit3"
                    },
                    {
                        "char": "頭",
                        "pinyin": "tou",
                        "jyutping": "tau4"
                    },
                    {
                        "char": "一",
                        "pinyin": "yī",
                        "jyutping": "jat1"
                    },
                    {
                        "char": "伸",
                        "pinyin": "shēn",
                        "jyutping": "san1"
                    },
                    {
                        "char": "要",
                        "pinyin": "yào",
                        "jyutping": "jiu3"
                    },
                    {
                        "char": "嚇",
                        "pinyin": "xià",
                        "jyutping": "haak3"
                    },
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 5,
                "text": "他是誰？就是我。",
                "pinyin": "tā shì shuí ？ jiù shì wǒ 。",
                "jyutping": "taa1 si6 seoi4 ？ zau6 si6 ngo5 。",
                "tokens": [
                    {
                        "char": "他",
                        "pinyin": "tā",
                        "jyutping": "taa1"
                    },
                    {
                        "char": "是",
                        "pinyin": "shì",
                        "jyutping": "si6"
                    },
                    {
                        "char": "誰",
                        "pinyin": "shuí",
                        "jyutping": "seoi4"
                    },
                    {
                        "char": "？",
                        "pinyin": "？",
                        "jyutping": "？"
                    },
                    {
                        "char": "就",
                        "pinyin": "jiù",
                        "jyutping": "zau6"
                    },
                    {
                        "char": "是",
                        "pinyin": "shì",
                        "jyutping": "si6"
                    },
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "我看他，他看我， 我親他，他親我。 大眼睛，小耳朵， 臉兒好像紅蘋果。 舌頭一伸要嚇我， 他是誰？就是我。"
    },
    {
        "id": "ch-8",
        "chapterNumber": 8,
        "title": "搖籃",
        "author": "劉饒民",
        "lines": [
            {
                "index": 0,
                "text": "天藍藍，",
                "pinyin": "tiān lán lán ，",
                "jyutping": "tin1 laam4 laam4 ，",
                "tokens": [
                    {
                        "char": "天",
                        "pinyin": "tiān",
                        "jyutping": "tin1"
                    },
                    {
                        "char": "藍",
                        "pinyin": "lán",
                        "jyutping": "laam4"
                    },
                    {
                        "char": "藍",
                        "pinyin": "lán",
                        "jyutping": "laam4"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "海藍藍，",
                "pinyin": "hǎi lán lán ，",
                "jyutping": "hoi2 laam4 laam4 ，",
                "tokens": [
                    {
                        "char": "海",
                        "pinyin": "hǎi",
                        "jyutping": "hoi2"
                    },
                    {
                        "char": "藍",
                        "pinyin": "lán",
                        "jyutping": "laam4"
                    },
                    {
                        "char": "藍",
                        "pinyin": "lán",
                        "jyutping": "laam4"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 2,
                "text": "小小船兒當搖籃。",
                "pinyin": "xiǎo xiǎo chuán r dāng yáo lán 。",
                "jyutping": "siu2 siu2 syun4 ji4 dong1 jiu4 laam4 。",
                "tokens": [
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "船",
                        "pinyin": "chuán",
                        "jyutping": "syun4"
                    },
                    {
                        "char": "兒",
                        "pinyin": "r",
                        "jyutping": "ji4"
                    },
                    {
                        "char": "當",
                        "pinyin": "dāng",
                        "jyutping": "dong1"
                    },
                    {
                        "char": "搖",
                        "pinyin": "yáo",
                        "jyutping": "jiu4"
                    },
                    {
                        "char": "籃",
                        "pinyin": "lán",
                        "jyutping": "laam4"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 3,
                "text": "海是家，",
                "pinyin": "hǎi shì jiā ，",
                "jyutping": "hoi2 si6 gaa1 ，",
                "tokens": [
                    {
                        "char": "海",
                        "pinyin": "hǎi",
                        "jyutping": "hoi2"
                    },
                    {
                        "char": "是",
                        "pinyin": "shì",
                        "jyutping": "si6"
                    },
                    {
                        "char": "家",
                        "pinyin": "jiā",
                        "jyutping": "gaa1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 4,
                "text": "浪做伴，",
                "pinyin": "làng zuò bàn ，",
                "jyutping": "long6 zou6 bun6 ，",
                "tokens": [
                    {
                        "char": "浪",
                        "pinyin": "làng",
                        "jyutping": "long6"
                    },
                    {
                        "char": "做",
                        "pinyin": "zuò",
                        "jyutping": "zou6"
                    },
                    {
                        "char": "伴",
                        "pinyin": "bàn",
                        "jyutping": "bun6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 5,
                "text": "白帆帶我到處玩。",
                "pinyin": "bái fān dài wǒ dào chù wán 。",
                "jyutping": "baak6 faan4 daai3 ngo5 dou3 cyu3 waan2 。",
                "tokens": [
                    {
                        "char": "白",
                        "pinyin": "bái",
                        "jyutping": "baak6"
                    },
                    {
                        "char": "帆",
                        "pinyin": "fān",
                        "jyutping": "faan4"
                    },
                    {
                        "char": "帶",
                        "pinyin": "dài",
                        "jyutping": "daai3"
                    },
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "到",
                        "pinyin": "dào",
                        "jyutping": "dou3"
                    },
                    {
                        "char": "處",
                        "pinyin": "chù",
                        "jyutping": "cyu3"
                    },
                    {
                        "char": "玩",
                        "pinyin": "wán",
                        "jyutping": "waan2"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "天藍藍， 海藍藍， 小小船兒當搖籃。 海是家， 浪做伴， 白帆帶我到處玩。"
    },
    {
        "id": "ch-9",
        "chapterNumber": 9,
        "title": "小小的船",
        "author": "葉聖陶",
        "lines": [
            {
                "index": 0,
                "text": "彎彎的月兒小小的船，",
                "pinyin": "wān wān de yuè r xiǎo xiǎo de chuán ，",
                "jyutping": "waan1 waan1 dik1 jyut6 ji4 siu2 siu2 dik1 syun4 ，",
                "tokens": [
                    {
                        "char": "彎",
                        "pinyin": "wān",
                        "jyutping": "waan1"
                    },
                    {
                        "char": "彎",
                        "pinyin": "wān",
                        "jyutping": "waan1"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "月",
                        "pinyin": "yuè",
                        "jyutping": "jyut6"
                    },
                    {
                        "char": "兒",
                        "pinyin": "r",
                        "jyutping": "ji4"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "船",
                        "pinyin": "chuán",
                        "jyutping": "syun4"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "小小的船兒兩頭尖。",
                "pinyin": "xiǎo xiǎo de chuán r liǎng tóu jiān 。",
                "jyutping": "siu2 siu2 dik1 syun4 ji4 loeng5 tau4 zim1 。",
                "tokens": [
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "船",
                        "pinyin": "chuán",
                        "jyutping": "syun4"
                    },
                    {
                        "char": "兒",
                        "pinyin": "r",
                        "jyutping": "ji4"
                    },
                    {
                        "char": "兩",
                        "pinyin": "liǎng",
                        "jyutping": "loeng5"
                    },
                    {
                        "char": "頭",
                        "pinyin": "tóu",
                        "jyutping": "tau4"
                    },
                    {
                        "char": "尖",
                        "pinyin": "jiān",
                        "jyutping": "zim1"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 2,
                "text": "我在小小的船裏坐，",
                "pinyin": "wǒ zài xiǎo xiǎo de chuán lǐ zuò ，",
                "jyutping": "ngo5 zoi6 siu2 siu2 dik1 syun4 leoi5 co5 ，",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "在",
                        "pinyin": "zài",
                        "jyutping": "zoi6"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "船",
                        "pinyin": "chuán",
                        "jyutping": "syun4"
                    },
                    {
                        "char": "裏",
                        "pinyin": "lǐ",
                        "jyutping": "leoi5"
                    },
                    {
                        "char": "坐",
                        "pinyin": "zuò",
                        "jyutping": "co5"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 3,
                "text": "只看見閃閃的星星藍藍的天。",
                "pinyin": "zhǐ kàn jiàn shǎn shǎn de xīng xing lán lán de tiān 。",
                "jyutping": "zi2 hon3 gin3 sim2 sim2 dik1 sing1 sing1 laam4 laam4 dik1 tin1 。",
                "tokens": [
                    {
                        "char": "只",
                        "pinyin": "zhǐ",
                        "jyutping": "zi2"
                    },
                    {
                        "char": "看",
                        "pinyin": "kàn",
                        "jyutping": "hon3"
                    },
                    {
                        "char": "見",
                        "pinyin": "jiàn",
                        "jyutping": "gin3"
                    },
                    {
                        "char": "閃",
                        "pinyin": "shǎn",
                        "jyutping": "sim2"
                    },
                    {
                        "char": "閃",
                        "pinyin": "shǎn",
                        "jyutping": "sim2"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "星",
                        "pinyin": "xīng",
                        "jyutping": "sing1"
                    },
                    {
                        "char": "星",
                        "pinyin": "xing",
                        "jyutping": "sing1"
                    },
                    {
                        "char": "藍",
                        "pinyin": "lán",
                        "jyutping": "laam4"
                    },
                    {
                        "char": "藍",
                        "pinyin": "lán",
                        "jyutping": "laam4"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "天",
                        "pinyin": "tiān",
                        "jyutping": "tin1"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "彎彎的月兒小小的船， 小小的船兒兩頭尖。 我在小小的船裏坐， 只看見閃閃的星星藍藍的天。"
    },
    {
        "id": "ch-10",
        "chapterNumber": 10,
        "title": "洗澡",
        "author": "羅小羽",
        "lines": [
            {
                "index": 0,
                "text": "小水花，",
                "pinyin": "xiǎo shuǐ huā ，",
                "jyutping": "siu2 seoi2 faa1 ，",
                "tokens": [
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "水",
                        "pinyin": "shuǐ",
                        "jyutping": "seoi2"
                    },
                    {
                        "char": "花",
                        "pinyin": "huā",
                        "jyutping": "faa1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "沙沙沙。",
                "pinyin": "shā shā shā 。",
                "jyutping": "saa1 saa1 saa1 。",
                "tokens": [
                    {
                        "char": "沙",
                        "pinyin": "shā",
                        "jyutping": "saa1"
                    },
                    {
                        "char": "沙",
                        "pinyin": "shā",
                        "jyutping": "saa1"
                    },
                    {
                        "char": "沙",
                        "pinyin": "shā",
                        "jyutping": "saa1"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 2,
                "text": "小弟弟，",
                "pinyin": "xiǎo dì di ，",
                "jyutping": "siu2 dai6 dai6 ，",
                "tokens": [
                    {
                        "char": "小",
                        "pinyin": "xiǎo",
                        "jyutping": "siu2"
                    },
                    {
                        "char": "弟",
                        "pinyin": "dì",
                        "jyutping": "dai6"
                    },
                    {
                        "char": "弟",
                        "pinyin": "di",
                        "jyutping": "dai6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 3,
                "text": "洗澡啦！",
                "pinyin": "xǐ zǎo la ！",
                "jyutping": "sai2 cou5 laa1 ！",
                "tokens": [
                    {
                        "char": "洗",
                        "pinyin": "xǐ",
                        "jyutping": "sai2"
                    },
                    {
                        "char": "澡",
                        "pinyin": "zǎo",
                        "jyutping": "cou5"
                    },
                    {
                        "char": "啦",
                        "pinyin": "la",
                        "jyutping": "laa1"
                    },
                    {
                        "char": "！",
                        "pinyin": "！",
                        "jyutping": "！"
                    }
                ]
            },
            {
                "index": 4,
                "text": "洗呀洗，",
                "pinyin": "xǐ ya xǐ ，",
                "jyutping": "sai2 aa1 sai2 ，",
                "tokens": [
                    {
                        "char": "洗",
                        "pinyin": "xǐ",
                        "jyutping": "sai2"
                    },
                    {
                        "char": "呀",
                        "pinyin": "ya",
                        "jyutping": "aa1"
                    },
                    {
                        "char": "洗",
                        "pinyin": "xǐ",
                        "jyutping": "sai2"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 5,
                "text": "擦呀擦。",
                "pinyin": "cā ya cā 。",
                "jyutping": "caat3 aa1 caat3 。",
                "tokens": [
                    {
                        "char": "擦",
                        "pinyin": "cā",
                        "jyutping": "caat3"
                    },
                    {
                        "char": "呀",
                        "pinyin": "ya",
                        "jyutping": "aa1"
                    },
                    {
                        "char": "擦",
                        "pinyin": "cā",
                        "jyutping": "caat3"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 6,
                "text": "愛清潔，",
                "pinyin": "ài qīng jié ，",
                "jyutping": "ngoi3 cing1 git3 ，",
                "tokens": [
                    {
                        "char": "愛",
                        "pinyin": "ài",
                        "jyutping": "ngoi3"
                    },
                    {
                        "char": "清",
                        "pinyin": "qīng",
                        "jyutping": "cing1"
                    },
                    {
                        "char": "潔",
                        "pinyin": "jié",
                        "jyutping": "git3"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 7,
                "text": "人人誇。",
                "pinyin": "rén rén kuā 。",
                "jyutping": "jan4 jan4 kwaa1 。",
                "tokens": [
                    {
                        "char": "人",
                        "pinyin": "rén",
                        "jyutping": "jan4"
                    },
                    {
                        "char": "人",
                        "pinyin": "rén",
                        "jyutping": "jan4"
                    },
                    {
                        "char": "誇",
                        "pinyin": "kuā",
                        "jyutping": "kwaa1"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "小水花， 沙沙沙。 小弟弟， 洗澡啦！ 洗呀洗， 擦呀擦。 愛清潔， 人人誇。"
    },
    {
        "id": "ch-11",
        "chapterNumber": 11,
        "title": "掉牙",
        "author": "黃慶雲",
        "lines": [
            {
                "index": 0,
                "text": "哈，哈，哈，",
                "pinyin": "hā ， hā ， hā ，",
                "jyutping": "haa1 ， haa1 ， haa1 ，",
                "tokens": [
                    {
                        "char": "哈",
                        "pinyin": "hā",
                        "jyutping": "haa1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "哈",
                        "pinyin": "hā",
                        "jyutping": "haa1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "哈",
                        "pinyin": "hā",
                        "jyutping": "haa1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "掉牙我不怕，",
                "pinyin": "diào yá wǒ bù pà ，",
                "jyutping": "diu6 ngaa4 ngo5 bat1 paa3 ，",
                "tokens": [
                    {
                        "char": "掉",
                        "pinyin": "diào",
                        "jyutping": "diu6"
                    },
                    {
                        "char": "牙",
                        "pinyin": "yá",
                        "jyutping": "ngaa4"
                    },
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "不",
                        "pinyin": "bù",
                        "jyutping": "bat1"
                    },
                    {
                        "char": "怕",
                        "pinyin": "pà",
                        "jyutping": "paa3"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 2,
                "text": "舊的不換去，",
                "pinyin": "jiù de bù huàn qù ，",
                "jyutping": "gau6 dik1 bat1 wun6 heoi3 ，",
                "tokens": [
                    {
                        "char": "舊",
                        "pinyin": "jiù",
                        "jyutping": "gau6"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "不",
                        "pinyin": "bù",
                        "jyutping": "bat1"
                    },
                    {
                        "char": "換",
                        "pinyin": "huàn",
                        "jyutping": "wun6"
                    },
                    {
                        "char": "去",
                        "pinyin": "qù",
                        "jyutping": "heoi3"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 3,
                "text": "怎麼長新牙？",
                "pinyin": "zěn me zhǎng xīn yá ？",
                "jyutping": "zam2 mo1 zoeng2 san1 ngaa4 ？",
                "tokens": [
                    {
                        "char": "怎",
                        "pinyin": "zěn",
                        "jyutping": "zam2"
                    },
                    {
                        "char": "麼",
                        "pinyin": "me",
                        "jyutping": "mo1"
                    },
                    {
                        "char": "長",
                        "pinyin": "zhǎng",
                        "jyutping": "zoeng2"
                    },
                    {
                        "char": "新",
                        "pinyin": "xīn",
                        "jyutping": "san1"
                    },
                    {
                        "char": "牙",
                        "pinyin": "yá",
                        "jyutping": "ngaa4"
                    },
                    {
                        "char": "？",
                        "pinyin": "？",
                        "jyutping": "？"
                    }
                ]
            },
            {
                "index": 4,
                "text": "嘴裏開了洞，",
                "pinyin": "zuǐ lǐ kāi le dòng ，",
                "jyutping": "zeoi2 leoi5 hoi1 liu5 dung6 ，",
                "tokens": [
                    {
                        "char": "嘴",
                        "pinyin": "zuǐ",
                        "jyutping": "zeoi2"
                    },
                    {
                        "char": "裏",
                        "pinyin": "lǐ",
                        "jyutping": "leoi5"
                    },
                    {
                        "char": "開",
                        "pinyin": "kāi",
                        "jyutping": "hoi1"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "洞",
                        "pinyin": "dòng",
                        "jyutping": "dung6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 5,
                "text": "照樣能說話。",
                "pinyin": "zhào yàng néng shuō huà 。",
                "jyutping": "ziu3 joeng6 nang4 syut3 waa6 。",
                "tokens": [
                    {
                        "char": "照",
                        "pinyin": "zhào",
                        "jyutping": "ziu3"
                    },
                    {
                        "char": "樣",
                        "pinyin": "yàng",
                        "jyutping": "joeng6"
                    },
                    {
                        "char": "能",
                        "pinyin": "néng",
                        "jyutping": "nang4"
                    },
                    {
                        "char": "說",
                        "pinyin": "shuō",
                        "jyutping": "syut3"
                    },
                    {
                        "char": "話",
                        "pinyin": "huà",
                        "jyutping": "waa6"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 6,
                "text": "告訴全世界，",
                "pinyin": "gào su quán shì jiè ，",
                "jyutping": "gou3 sou3 cyun4 sai3 gaai3 ，",
                "tokens": [
                    {
                        "char": "告",
                        "pinyin": "gào",
                        "jyutping": "gou3"
                    },
                    {
                        "char": "訴",
                        "pinyin": "su",
                        "jyutping": "sou3"
                    },
                    {
                        "char": "全",
                        "pinyin": "quán",
                        "jyutping": "cyun4"
                    },
                    {
                        "char": "世",
                        "pinyin": "shì",
                        "jyutping": "sai3"
                    },
                    {
                        "char": "界",
                        "pinyin": "jiè",
                        "jyutping": "gaai3"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 7,
                "text": "我要長大啦！",
                "pinyin": "wǒ yào zhǎng dà la ！",
                "jyutping": "ngo5 jiu3 zoeng2 daai6 laa1 ！",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "要",
                        "pinyin": "yào",
                        "jyutping": "jiu3"
                    },
                    {
                        "char": "長",
                        "pinyin": "zhǎng",
                        "jyutping": "zoeng2"
                    },
                    {
                        "char": "大",
                        "pinyin": "dà",
                        "jyutping": "daai6"
                    },
                    {
                        "char": "啦",
                        "pinyin": "la",
                        "jyutping": "laa1"
                    },
                    {
                        "char": "！",
                        "pinyin": "！",
                        "jyutping": "！"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "哈，哈，哈， 掉牙我不怕， 舊的不換去， 怎麼長新牙？ 嘴裏開了洞， 照樣能說話。 告訴全世界， 我要長大啦！"
    },
    {
        "id": "ch-12",
        "chapterNumber": 12,
        "title": "吃月餅",
        "author": "周蜜蜜",
        "lines": [
            {
                "index": 0,
                "text": "中秋節，慶團圓。吃吃月餅，月餅甜甜。看看月亮，月亮圓圓。",
                "pinyin": "zhōng qiū jié ， qìng tuán yuán 。 chī chi yuè bing ， yuè bing tián tián 。 kàn kan yuè liang ， yuè liang yuán yuán 。",
                "jyutping": "zung1 cau1 zit3 ， hing3 tyun4 jyun4 。 hek3 hek3 jyut6 beng2 ， jyut6 beng2 tim4 tim4 。 hon3 hon3 jyut6 loeng6 ， jyut6 loeng6 jyun4 jyun4 。",
                "tokens": [
                    {
                        "char": "中",
                        "pinyin": "zhōng",
                        "jyutping": "zung1"
                    },
                    {
                        "char": "秋",
                        "pinyin": "qiū",
                        "jyutping": "cau1"
                    },
                    {
                        "char": "節",
                        "pinyin": "jié",
                        "jyutping": "zit3"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "慶",
                        "pinyin": "qìng",
                        "jyutping": "hing3"
                    },
                    {
                        "char": "團",
                        "pinyin": "tuán",
                        "jyutping": "tyun4"
                    },
                    {
                        "char": "圓",
                        "pinyin": "yuán",
                        "jyutping": "jyun4"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    },
                    {
                        "char": "吃",
                        "pinyin": "chī",
                        "jyutping": "hek3"
                    },
                    {
                        "char": "吃",
                        "pinyin": "chi",
                        "jyutping": "hek3"
                    },
                    {
                        "char": "月",
                        "pinyin": "yuè",
                        "jyutping": "jyut6"
                    },
                    {
                        "char": "餅",
                        "pinyin": "bing",
                        "jyutping": "beng2"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "月",
                        "pinyin": "yuè",
                        "jyutping": "jyut6"
                    },
                    {
                        "char": "餅",
                        "pinyin": "bing",
                        "jyutping": "beng2"
                    },
                    {
                        "char": "甜",
                        "pinyin": "tián",
                        "jyutping": "tim4"
                    },
                    {
                        "char": "甜",
                        "pinyin": "tián",
                        "jyutping": "tim4"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    },
                    {
                        "char": "看",
                        "pinyin": "kàn",
                        "jyutping": "hon3"
                    },
                    {
                        "char": "看",
                        "pinyin": "kan",
                        "jyutping": "hon3"
                    },
                    {
                        "char": "月",
                        "pinyin": "yuè",
                        "jyutping": "jyut6"
                    },
                    {
                        "char": "亮",
                        "pinyin": "liang",
                        "jyutping": "loeng6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "月",
                        "pinyin": "yuè",
                        "jyutping": "jyut6"
                    },
                    {
                        "char": "亮",
                        "pinyin": "liang",
                        "jyutping": "loeng6"
                    },
                    {
                        "char": "圓",
                        "pinyin": "yuán",
                        "jyutping": "jyun4"
                    },
                    {
                        "char": "圓",
                        "pinyin": "yuán",
                        "jyutping": "jyun4"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 1,
                "text": "妹妹說：「月亮會不會和月餅一樣，又香又甜？」",
                "pinyin": "mèi mei shuō ： 「 yuè liang huì bu huì hé yuè bing yī yàng ， yòu xiāng yòu tián ？ 」",
                "jyutping": "mui6 mui6 syut3 ： 「 jyut6 loeng6 wui5 bat1 wui5 wo4 jyut6 beng2 jat1 joeng6 ， jau6 hoeng1 jau6 tim4 ？ 」",
                "tokens": [
                    {
                        "char": "妹",
                        "pinyin": "mèi",
                        "jyutping": "mui6"
                    },
                    {
                        "char": "妹",
                        "pinyin": "mei",
                        "jyutping": "mui6"
                    },
                    {
                        "char": "說",
                        "pinyin": "shuō",
                        "jyutping": "syut3"
                    },
                    {
                        "char": "：",
                        "pinyin": "：",
                        "jyutping": "："
                    },
                    {
                        "char": "「",
                        "pinyin": "「",
                        "jyutping": "「"
                    },
                    {
                        "char": "月",
                        "pinyin": "yuè",
                        "jyutping": "jyut6"
                    },
                    {
                        "char": "亮",
                        "pinyin": "liang",
                        "jyutping": "loeng6"
                    },
                    {
                        "char": "會",
                        "pinyin": "huì",
                        "jyutping": "wui5"
                    },
                    {
                        "char": "不",
                        "pinyin": "bu",
                        "jyutping": "bat1"
                    },
                    {
                        "char": "會",
                        "pinyin": "huì",
                        "jyutping": "wui5"
                    },
                    {
                        "char": "和",
                        "pinyin": "hé",
                        "jyutping": "wo4"
                    },
                    {
                        "char": "月",
                        "pinyin": "yuè",
                        "jyutping": "jyut6"
                    },
                    {
                        "char": "餅",
                        "pinyin": "bing",
                        "jyutping": "beng2"
                    },
                    {
                        "char": "一",
                        "pinyin": "yī",
                        "jyutping": "jat1"
                    },
                    {
                        "char": "樣",
                        "pinyin": "yàng",
                        "jyutping": "joeng6"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "又",
                        "pinyin": "yòu",
                        "jyutping": "jau6"
                    },
                    {
                        "char": "香",
                        "pinyin": "xiāng",
                        "jyutping": "hoeng1"
                    },
                    {
                        "char": "又",
                        "pinyin": "yòu",
                        "jyutping": "jau6"
                    },
                    {
                        "char": "甜",
                        "pinyin": "tián",
                        "jyutping": "tim4"
                    },
                    {
                        "char": "？",
                        "pinyin": "？",
                        "jyutping": "？"
                    },
                    {
                        "char": "」",
                        "pinyin": "」",
                        "jyutping": "」"
                    }
                ]
            },
            {
                "index": 2,
                "text": "姐姐說：「一想到中秋節，我就滿心香甜。」",
                "pinyin": "jiě jie shuō ： 「 yī xiǎng dào zhōng qiū jié ， wǒ jiù mǎn xīn xiāng tián 。 」",
                "jyutping": "ze2 ze2 syut3 ： 「 jat1 soeng2 dou3 zung1 cau1 zit3 ， ngo5 zau6 mun5 sam1 hoeng1 tim4 。 」",
                "tokens": [
                    {
                        "char": "姐",
                        "pinyin": "jiě",
                        "jyutping": "ze2"
                    },
                    {
                        "char": "姐",
                        "pinyin": "jie",
                        "jyutping": "ze2"
                    },
                    {
                        "char": "說",
                        "pinyin": "shuō",
                        "jyutping": "syut3"
                    },
                    {
                        "char": "：",
                        "pinyin": "：",
                        "jyutping": "："
                    },
                    {
                        "char": "「",
                        "pinyin": "「",
                        "jyutping": "「"
                    },
                    {
                        "char": "一",
                        "pinyin": "yī",
                        "jyutping": "jat1"
                    },
                    {
                        "char": "想",
                        "pinyin": "xiǎng",
                        "jyutping": "soeng2"
                    },
                    {
                        "char": "到",
                        "pinyin": "dào",
                        "jyutping": "dou3"
                    },
                    {
                        "char": "中",
                        "pinyin": "zhōng",
                        "jyutping": "zung1"
                    },
                    {
                        "char": "秋",
                        "pinyin": "qiū",
                        "jyutping": "cau1"
                    },
                    {
                        "char": "節",
                        "pinyin": "jié",
                        "jyutping": "zit3"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    },
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "就",
                        "pinyin": "jiù",
                        "jyutping": "zau6"
                    },
                    {
                        "char": "滿",
                        "pinyin": "mǎn",
                        "jyutping": "mun5"
                    },
                    {
                        "char": "心",
                        "pinyin": "xīn",
                        "jyutping": "sam1"
                    },
                    {
                        "char": "香",
                        "pinyin": "xiāng",
                        "jyutping": "hoeng1"
                    },
                    {
                        "char": "甜",
                        "pinyin": "tián",
                        "jyutping": "tim4"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    },
                    {
                        "char": "」",
                        "pinyin": "」",
                        "jyutping": "」"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "中秋節，慶團圓。吃吃月餅，月餅甜甜。看看月亮，月亮圓圓。 妹妹說：「月亮會不會和月餅一樣，又香又甜？」 姐姐說：「一想到中秋節，我就滿心香甜。」"
    },
    {
        "id": "ch-13",
        "chapterNumber": 13,
        "title": "中秋",
        "author": "黃慶雲",
        "lines": [
            {
                "index": 0,
                "text": "八月十五是中秋，",
                "pinyin": "bā yuè shí wǔ shì zhōng qiū ，",
                "jyutping": "baat3 jyut6 sap6 ng5 si6 zung1 cau1 ，",
                "tokens": [
                    {
                        "char": "八",
                        "pinyin": "bā",
                        "jyutping": "baat3"
                    },
                    {
                        "char": "月",
                        "pinyin": "yuè",
                        "jyutping": "jyut6"
                    },
                    {
                        "char": "十",
                        "pinyin": "shí",
                        "jyutping": "sap6"
                    },
                    {
                        "char": "五",
                        "pinyin": "wǔ",
                        "jyutping": "ng5"
                    },
                    {
                        "char": "是",
                        "pinyin": "shì",
                        "jyutping": "si6"
                    },
                    {
                        "char": "中",
                        "pinyin": "zhōng",
                        "jyutping": "zung1"
                    },
                    {
                        "char": "秋",
                        "pinyin": "qiū",
                        "jyutping": "cau1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 1,
                "text": "提着花燈街上遊。",
                "pinyin": "tí zhe huā dēng jiē shang yóu 。",
                "jyutping": "tai4 zoek6 faa1 dang1 gaai1 soeng6 jau4 。",
                "tokens": [
                    {
                        "char": "提",
                        "pinyin": "tí",
                        "jyutping": "tai4"
                    },
                    {
                        "char": "着",
                        "pinyin": "zhe",
                        "jyutping": "zoek6"
                    },
                    {
                        "char": "花",
                        "pinyin": "huā",
                        "jyutping": "faa1"
                    },
                    {
                        "char": "燈",
                        "pinyin": "dēng",
                        "jyutping": "dang1"
                    },
                    {
                        "char": "街",
                        "pinyin": "jiē",
                        "jyutping": "gaai1"
                    },
                    {
                        "char": "上",
                        "pinyin": "shang",
                        "jyutping": "soeng6"
                    },
                    {
                        "char": "遊",
                        "pinyin": "yóu",
                        "jyutping": "jau4"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 2,
                "text": "我的黑貓雄赳赳，",
                "pinyin": "wǒ de hēi māo xióng jiū jiū ，",
                "jyutping": "ngo5 dik1 hak1 maau1 hung4 dau1 dau1 ，",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "黑",
                        "pinyin": "hēi",
                        "jyutping": "hak1"
                    },
                    {
                        "char": "貓",
                        "pinyin": "māo",
                        "jyutping": "maau1"
                    },
                    {
                        "char": "雄",
                        "pinyin": "xióng",
                        "jyutping": "hung4"
                    },
                    {
                        "char": "赳",
                        "pinyin": "jiū",
                        "jyutping": "dau1"
                    },
                    {
                        "char": "赳",
                        "pinyin": "jiū",
                        "jyutping": "dau1"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 3,
                "text": "你的白鼠像雪球。",
                "pinyin": "nǐ de bái shǔ xiàng xuě qiú 。",
                "jyutping": "nei5 dik1 baak6 syu2 zoeng6 syut3 kau4 。",
                "tokens": [
                    {
                        "char": "你",
                        "pinyin": "nǐ",
                        "jyutping": "nei5"
                    },
                    {
                        "char": "的",
                        "pinyin": "de",
                        "jyutping": "dik1"
                    },
                    {
                        "char": "白",
                        "pinyin": "bái",
                        "jyutping": "baak6"
                    },
                    {
                        "char": "鼠",
                        "pinyin": "shǔ",
                        "jyutping": "syu2"
                    },
                    {
                        "char": "像",
                        "pinyin": "xiàng",
                        "jyutping": "zoeng6"
                    },
                    {
                        "char": "雪",
                        "pinyin": "xuě",
                        "jyutping": "syut3"
                    },
                    {
                        "char": "球",
                        "pinyin": "qiú",
                        "jyutping": "kau4"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 4,
                "text": "我和你，",
                "pinyin": "wǒ hé nǐ ，",
                "jyutping": "ngo5 wo4 nei5 ，",
                "tokens": [
                    {
                        "char": "我",
                        "pinyin": "wǒ",
                        "jyutping": "ngo5"
                    },
                    {
                        "char": "和",
                        "pinyin": "hé",
                        "jyutping": "wo4"
                    },
                    {
                        "char": "你",
                        "pinyin": "nǐ",
                        "jyutping": "nei5"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 5,
                "text": "手拉手。",
                "pinyin": "shǒu lā shǒu 。",
                "jyutping": "sau2 laai1 sau2 。",
                "tokens": [
                    {
                        "char": "手",
                        "pinyin": "shǒu",
                        "jyutping": "sau2"
                    },
                    {
                        "char": "拉",
                        "pinyin": "lā",
                        "jyutping": "laai1"
                    },
                    {
                        "char": "手",
                        "pinyin": "shǒu",
                        "jyutping": "sau2"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            },
            {
                "index": 6,
                "text": "貓兒和老鼠，",
                "pinyin": "māo r hé lǎo shǔ ，",
                "jyutping": "maau1 ji4 wo4 lou5 syu2 ，",
                "tokens": [
                    {
                        "char": "貓",
                        "pinyin": "māo",
                        "jyutping": "maau1"
                    },
                    {
                        "char": "兒",
                        "pinyin": "r",
                        "jyutping": "ji4"
                    },
                    {
                        "char": "和",
                        "pinyin": "hé",
                        "jyutping": "wo4"
                    },
                    {
                        "char": "老",
                        "pinyin": "lǎo",
                        "jyutping": "lou5"
                    },
                    {
                        "char": "鼠",
                        "pinyin": "shǔ",
                        "jyutping": "syu2"
                    },
                    {
                        "char": "，",
                        "pinyin": "，",
                        "jyutping": "，"
                    }
                ]
            },
            {
                "index": 7,
                "text": "也成了朋友。",
                "pinyin": "yě chéng le péng you 。",
                "jyutping": "jaa5 sing4 liu5 pang4 jau5 。",
                "tokens": [
                    {
                        "char": "也",
                        "pinyin": "yě",
                        "jyutping": "jaa5"
                    },
                    {
                        "char": "成",
                        "pinyin": "chéng",
                        "jyutping": "sing4"
                    },
                    {
                        "char": "了",
                        "pinyin": "le",
                        "jyutping": "liu5"
                    },
                    {
                        "char": "朋",
                        "pinyin": "péng",
                        "jyutping": "pang4"
                    },
                    {
                        "char": "友",
                        "pinyin": "you",
                        "jyutping": "jau5"
                    },
                    {
                        "char": "。",
                        "pinyin": "。",
                        "jyutping": "。"
                    }
                ]
            }
        ],
        "grade": "小學一年級 (Grade 1)",
        "category": "Reading",
        "fullText": "八月十五是中秋， 提着花燈街上遊。 我的黑貓雄赳赳， 你的白鼠像雪球。 我和你， 手拉手。 貓兒和老鼠， 也成了朋友。"
    }
];

class AuthManager {
    static currentUser = null;
    static initialized = false;
    static STORAGE_KEY = 'cantonese_learner_user_session_v1';

    static resolveUserRole(user) {
        if (!user || !user.email) return 'guest';
        const cleanEmail = user.email.toLowerCase().trim();
        if (cleanEmail === 'canewjour@gmail.com') return 'root';
        if (user.role === 'root' || user.role === 'admin') return user.role;
        return 'user';
    }

    static saveSession(user) {
        try {
            if (user) {
                const sessionUser = {
                    uid: user.id || user.uid,
                    displayName: (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || (user.email ? user.email.split('@')[0] : 'Learner'),
                    email: user.email || '',
                    photoURL: (user.user_metadata && (user.user_metadata.avatar_url || user.user_metadata.picture)) || user.photoURL || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y',
                    role: this.resolveUserRole(user),
                    status: user.status || 'active'
                };
                const val = JSON.stringify(sessionUser);
                localStorage.setItem(this.STORAGE_KEY, val);
                sessionStorage.setItem(this.STORAGE_KEY, val);
                this.currentUser = sessionUser;
            }
        } catch (e) {
            console.warn('Failed to save user session:', e);
        }
    }

    static async syncUserBackend(user) {
        if (!user || !user.email) return user;
        try {
            const resp = await fetch('/api/auth/sync-user', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    uid: user.id || user.uid,
                    email: user.email,
                    displayName: user.displayName || (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name))
                })
            });

            if (resp.status === 403) {
                const data = await resp.json();
                await this.signOut();
                alert(data.error || 'Your account has been disabled by an administrator.');
                return null;
            }

            if (resp.ok) {
                const data = await resp.json();
                if (data.success && data.user) {
                    if (this.currentUser) {
                        this.currentUser.role = data.user.role || 'user';
                        this.currentUser.status = data.user.status || 'active';
                        this.currentUser.displayName = data.user.displayName || this.currentUser.displayName;
                        this.saveSession(this.currentUser);
                    }
                    return data.user;
                }
            }
        } catch (e) {
            console.warn('Backend syncUser notice:', e.message);
        }
        return user;
    }

    static clearSession() {
        try {
            localStorage.removeItem(this.STORAGE_KEY);
            sessionStorage.removeItem(this.STORAGE_KEY);
        } catch (e) {
            console.warn('Failed to clear user session:', e);
        }
    }

    static loadSession() {
        try {
            const savedUser = localStorage.getItem(this.STORAGE_KEY) || sessionStorage.getItem(this.STORAGE_KEY);
            if (savedUser) {
                this.currentUser = JSON.parse(savedUser);
                if (this.currentUser) {
                    this.currentUser.role = this.resolveUserRole(this.currentUser);
                }
                return this.currentUser;
            }
        } catch (e) {
            console.warn('Failed to load user session:', e);
        }
        return null;
    }

    static async init(onAuthChangeCallback = null) {
        StorageManager.initSupabase();
        const saved = this.loadSession();

        if (this.initialized) {
            if (onAuthChangeCallback) onAuthChangeCallback(this.currentUser || saved);
            return;
        }

        this.initialized = true;

        if (saved && onAuthChangeCallback) {
            onAuthChangeCallback(saved);
        }

        if (StorageManager.supabaseClient && StorageManager.supabaseClient.auth) {
            try {
                // 1. Restore active session
                const { data: { session } } = await StorageManager.supabaseClient.auth.getSession();
                if (session && session.user) {
                    this.saveSession(session.user);
                    await this.syncUserBackend(session.user);
                    if (onAuthChangeCallback) onAuthChangeCallback(this.currentUser);
                }

                // 2. Real-time auth state listener
                StorageManager.supabaseClient.auth.onAuthStateChange(async (event, session) => {
                    if (session && session.user) {
                        this.saveSession(session.user);
                        await this.syncUserBackend(session.user);
                        if (onAuthChangeCallback) onAuthChangeCallback(this.currentUser);
                    } else if (event === 'SIGNED_OUT') {
                        this.currentUser = null;
                        this.clearSession();
                        if (onAuthChangeCallback) onAuthChangeCallback(null);
                    }
                });
            } catch (e) {
                console.warn('Supabase auth getSession notice:', e);
            }
        }
    }

    static async registerWithEmail(email, password) {
        StorageManager.initSupabase();
        if (!email || !password) throw new Error('Please provide both email and password.');
        if (password.length < 6) throw new Error('Password must be at least 6 characters.');

        if (StorageManager.supabaseClient && StorageManager.supabaseClient.auth) {
            const redirectUrl = window.location.origin && !window.location.origin.includes('localhost') 
                ? window.location.origin 
                : 'https://cantonese.swiftflowdigital.com/';
            const { data, error } = await StorageManager.supabaseClient.auth.signUp({
                email: email.trim(),
                password: password,
                options: {
                    emailRedirectTo: redirectUrl
                }
            });

            if (error) {
                throw error;
            }

            if (data && data.user) {
                // Always sync newly registered user to backend user directory
                try {
                    await this.syncUserBackend(data.user);
                } catch (syncErr) {
                    console.warn('Registration syncUserBackend warning:', syncErr);
                }

                if (data.session && data.session.user) {
                    this.saveSession(data.session.user);
                    await StorageManager.fetchUserProgress();
                    if (window.UIManager && typeof window.UIManager.handleAuthChange === 'function') {
                        window.UIManager.handleAuthChange(this.currentUser);
                    }
                }
                return { user: data.user, hasSession: !!data.session };
            }
        }

        throw new Error('Supabase authentication client is not available.');
    }

    static async signInWithEmail(email, password) {
        StorageManager.initSupabase();
        if (!email || !password) throw new Error('Please enter both email and password.');

        if (StorageManager.supabaseClient && StorageManager.supabaseClient.auth) {
            const { data, error } = await StorageManager.supabaseClient.auth.signInWithPassword({
                email: email.trim(),
                password: password
            });

            if (error) {
                throw error;
            }

            if (data && data.user) {
                this.saveSession(data.user);
                await this.syncUserBackend(data.user);
                await StorageManager.fetchUserProgress();
                if (window.UIManager && typeof window.UIManager.handleAuthChange === 'function') {
                    window.UIManager.handleAuthChange(this.currentUser);
                }
                return this.currentUser || data.user;
            }
        }

        throw new Error('Supabase authentication client is not available.');
    }

    static async signInWithGoogle() {
        StorageManager.initSupabase();
        if (StorageManager.supabaseClient && StorageManager.supabaseClient.auth) {
            try {
                const { data, error } = await StorageManager.supabaseClient.auth.signInWithOAuth({
                    provider: 'google',
                    options: {
                        redirectTo: window.location.origin
                    }
                });
                if (error) throw error;
                return data;
            } catch (e) {
                console.warn('Supabase Google OAuth notice:', e);
                throw new Error(e.message || 'Google OAuth is not configured in Supabase console.');
            }
        }
        throw new Error('Supabase authentication client is not available.');
    }

    static async signOut() {
        StorageManager.initSupabase();
        if (StorageManager.supabaseClient && StorageManager.supabaseClient.auth) {
            try {
                await StorageManager.supabaseClient.auth.signOut();
            } catch (e) {
                console.warn('Supabase signOut error:', e);
            }
        }
        this.currentUser = null;
        this.clearSession();
        if (window.UIManager && typeof window.UIManager.handleAuthChange === 'function') {
            window.UIManager.handleAuthChange(null);
        }
    }
}

// ==========================================
// 2. Storage Manager (Server API & LocalStorage Fallback)
// ==========================================
class StorageManager {
    static STORAGE_KEY = 'cantonese_learner_profiles_v1';
    static SETTINGS_KEY = 'cantonese_learner_settings_v1';
    static USER_PROGRESS_KEY = 'cantonese_user_progress_v1';
    static DICTATION_HISTORY_KEY = 'cantonese_dictation_history_v1';
    static DICTATION_IN_PROGRESS_KEY = 'cantonese_dictation_in_progress_v1';
    static API_URL = '/api/profiles';
    static PROGRESS_API_URL = '/api/user/progress';
    static cachedProfiles = null;
    static userProgress = { masteredItemIds: [], favoriteItemIds: [], likedProfileIds: [] };

    // Supabase Cloud Data Store & Realtime Sync
    static SUPABASE_URL = 'https://mdesdqrfqgjiuqaoninw.supabase.co';
    static SUPABASE_KEY = 'sb_publishable_yvbiFZQU7ISu9HGDruaeRA_0PQaM3lM';
    static supabaseClient = null;
    static realtimeChannel = null;

    static initSupabase() {
        if (window.supabase && !this.supabaseClient) {
            try {
                this.supabaseClient = window.supabase.createClient(this.SUPABASE_URL, this.SUPABASE_KEY);
                console.log('⚡ Supabase Client initialized successfully!');
                this.setupRealtimeSubscription();
            } catch (e) {
                console.warn('Failed to initialize Supabase client:', e);
            }
        }
    }

    static setupRealtimeSubscription() {
        if (!this.supabaseClient || this.realtimeChannel) return;
        try {
            this.realtimeChannel = this.supabaseClient
                .channel('public:profiles')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, (payload) => {
                    console.log('⚡ Realtime deck update from Supabase:', payload);
                    this.syncWithServer(() => {
                        if (window.UIManager && window.UIManager.currentView === 'dashboard') {
                            window.UIManager.renderDashboard();
                        }
                    });
                })
                .subscribe((status) => {
                    console.log('⚡ Supabase Realtime Subscription status:', status);
                });
        } catch (e) {
            console.warn('Supabase Realtime subscription error:', e);
        }
    }

    static async fetchUserProgress() {
        const userId = AuthManager.currentUser ? AuthManager.currentUser.uid : 'guest';
        this.initSupabase();

        let guestProgress = { masteredItemIds: [], favoriteItemIds: [], likedProfileIds: [] };
        try {
            const guestRaw = localStorage.getItem(`${this.USER_PROGRESS_KEY}_guest`) || localStorage.getItem(this.USER_PROGRESS_KEY);
            if (guestRaw) guestProgress = JSON.parse(guestRaw);
        } catch (e) {}

        // 1. Try Supabase Postgres user_progress table
        if (this.supabaseClient) {
            try {
                const { data, error } = await this.supabaseClient
                    .from('user_progress')
                    .select('*')
                    .eq('user_id', userId)
                    .single();
                if (data && !error) {
                    // Merge guest progress into cloud profile seamlessly
                    const masteredUnion = Array.from(new Set([...(data.mastered_item_ids || []), ...(guestProgress.masteredItemIds || [])]));
                    const favUnion = Array.from(new Set([...(data.favorite_item_ids || []), ...(guestProgress.favoriteItemIds || [])]));
                    const likedUnion = Array.from(new Set([...(data.liked_profile_ids || []), ...(guestProgress.likedProfileIds || [])]));

                    this.userProgress = {
                        masteredItemIds: masteredUnion,
                        favoriteItemIds: favUnion,
                        likedProfileIds: likedUnion
                    };
                    localStorage.setItem(`${this.USER_PROGRESS_KEY}_${userId}`, JSON.stringify(this.userProgress));

                    if (userId !== 'guest' && (guestProgress.masteredItemIds.length > 0 || guestProgress.favoriteItemIds.length > 0)) {
                        await this.saveUserProgress();
                    }
                    return this.userProgress;
                }
            } catch (e) {
                console.warn('Supabase fetchUserProgress error:', e);
            }
        }

        // 2. Fallback to Node server API / LocalStorage
        try {
            const res = await fetch(`${this.PROGRESS_API_URL}?userId=${encodeURIComponent(userId)}`);
            if (res.ok) {
                const data = await res.json();
                this.userProgress = data || { masteredItemIds: [], favoriteItemIds: [], likedProfileIds: [] };
                return this.userProgress;
            }
        } catch (e) {}

        try {
            const raw = localStorage.getItem(`${this.USER_PROGRESS_KEY}_${userId}`);
            if (raw) {
                this.userProgress = JSON.parse(raw);
            } else if (userId !== 'guest') {
                this.userProgress = guestProgress;
                await this.saveUserProgress();
            }
        } catch (e) {}
        return this.userProgress;
    }

    static async saveUserProgress() {
        const userId = AuthManager.currentUser ? AuthManager.currentUser.uid : 'guest';
        this.initSupabase();

        try {
            localStorage.setItem(`${this.USER_PROGRESS_KEY}_${userId}`, JSON.stringify(this.userProgress));
        } catch (e) {}

        // Save to Supabase
        if (this.supabaseClient) {
            try {
                await this.supabaseClient.from('user_progress').upsert({
                    user_id: userId,
                    mastered_item_ids: this.userProgress.masteredItemIds,
                    favorite_item_ids: this.userProgress.favoriteItemIds,
                    liked_profile_ids: this.userProgress.likedProfileIds,
                    updated_at: new Date().toISOString()
                });
            } catch (e) {
                console.warn('Supabase saveUserProgress error:', e);
            }
        }

        // Fallback save to Node API
        try {
            await fetch(this.PROGRESS_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, ...this.userProgress })
            });
        } catch (e) {}
    }

    // ==========================================
    // Daily Learning Target System
    // ==========================================
    static dailyTargetSessionProfile = null;

    static getAllProfiles() {
        return this.getProfiles();
    }

    static getDefaultDailyTarget() {
        return {
            profileId: 'all',
            filterScope: 'learning',
            targetCount: 10,
            completedItemIds: [],
            lastDate: new Date().toISOString().slice(0, 10),
            streak: 0
        };
    }

    static getTodayDateStr() {
        return new Date().toISOString().slice(0, 10);
    }

    static getDailyTarget() {
        if (!this.userProgress.dailyTarget) {
            this.userProgress.dailyTarget = this.getDefaultDailyTarget();
        }
        const target = this.userProgress.dailyTarget;
        if (!Array.isArray(target.completedItemIds)) {
            target.completedItemIds = [];
        }
        if (typeof target.targetCount !== 'number' || target.targetCount < 1) {
            target.targetCount = 10;
        }
        if (!target.filterScope) {
            target.filterScope = 'learning';
        }
        if (!target.profileId) {
            target.profileId = 'all';
        }

        const today = this.getTodayDateStr();

        if (target.lastDate !== today) {
            const yesterdayDate = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
            if (target.lastDate === yesterdayDate && target.completedItemIds.length >= target.targetCount) {
                // Streak preserved from yesterday!
            } else if (target.lastDate !== yesterdayDate) {
                // Inactive for more than 1 day: reset streak
                target.streak = 0;
            }
            target.completedItemIds = [];
            target.lastDate = today;
            this.saveUserProgress();
        }
        return target;
    }

    static saveDailyTargetConfig(config) {
        const target = this.getDailyTarget();
        target.profileId = config.profileId || 'all';
        target.filterScope = config.filterScope || 'learning';
        target.targetCount = Math.max(1, parseInt(config.targetCount, 10) || 10);
        this.saveUserProgress();
        return target;
    }

    static recordDailyWordProgress(itemId) {
        if (!itemId) return;
        const target = this.getDailyTarget();
        if (!Array.isArray(target.completedItemIds)) target.completedItemIds = [];
        
        if (!target.completedItemIds.includes(itemId)) {
            target.completedItemIds.push(itemId);
            if (target.completedItemIds.length === target.targetCount) {
                target.streak = (target.streak || 0) + 1;
            }
            this.saveUserProgress();
            if (window.UIManager && typeof window.UIManager.renderDailyTargetWidget === 'function') {
                window.UIManager.renderDailyTargetWidget();
            }
        }
    }

    static getCandidateWordsForDailyTarget() {
        const target = this.getDailyTarget();
        const profiles = this.getProfiles();
        const masteredSet = new Set(this.userProgress.masteredItemIds || []);
        const favSet = new Set(this.userProgress.favoriteItemIds || []);

        let candidates = [];
        if (target.profileId === 'all') {
            profiles.forEach(p => {
                if (p && p.items && Array.isArray(p.items)) {
                    candidates.push(...p.items);
                }
            });
        } else {
            const p = this.getProfileById(target.profileId);
            if (p && p.items && Array.isArray(p.items)) {
                candidates.push(...p.items);
            }
        }

        // Deduplicate words by ID
        const uniqueMap = new Map();
        candidates.forEach(item => {
            if (item && item.id && !uniqueMap.has(item.id)) {
                uniqueMap.set(item.id, item);
            }
        });
        candidates = Array.from(uniqueMap.values());

        // Filter by word list scope
        if (target.filterScope === 'learning') {
            candidates = candidates.filter(i => !masteredSet.has(i.id));
        } else if (target.filterScope === 'mastered') {
            candidates = candidates.filter(i => masteredSet.has(i.id));
        } else if (target.filterScope === 'favorites') {
            candidates = candidates.filter(i => favSet.has(i.id));
        }

        return candidates;
    }

    static saveLastDictationSession(session) {
        if (!session || !Array.isArray(session.items) || session.items.length === 0) return;
        try {
            const historyRaw = typeof localStorage !== 'undefined' ? localStorage.getItem(this.DICTATION_HISTORY_KEY) : null;
            let history = {};
            if (historyRaw) {
                try { history = JSON.parse(historyRaw); } catch (e) {}
            }
            if (!history || typeof history !== 'object') history = {};

            const profileKey = session.profileId || 'global';
            history[profileKey] = session;
            history['_last_global'] = session;

            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(this.DICTATION_HISTORY_KEY, JSON.stringify(history));
            }
        } catch (e) {
            console.warn('Failed to save dictation session to storage:', e);
        }
    }

    static getLastDictationSession(profileId = null) {
        try {
            const historyRaw = typeof localStorage !== 'undefined' ? localStorage.getItem(this.DICTATION_HISTORY_KEY) : null;
            if (!historyRaw) return null;
            const history = JSON.parse(historyRaw);
            if (!history || typeof history !== 'object') return null;

            if (profileId && history[profileId]) {
                return history[profileId];
            }
            return history['_last_global'] || null;
        } catch (e) {
            console.warn('Failed to read dictation session from storage:', e);
            return null;
        }
    }

    static saveInProgressDictation(session) {
        if (!session || !Array.isArray(session.items) || session.items.length === 0) return;
        try {
            const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(this.DICTATION_IN_PROGRESS_KEY) : null;
            let records = {};
            if (raw) {
                try { records = JSON.parse(raw); } catch (e) {}
            }
            if (!records || typeof records !== 'object') records = {};

            const profileKey = session.profileId || 'global';
            records[profileKey] = {
                ...session,
                savedAt: new Date().toISOString()
            };
            records['_last_active'] = profileKey;

            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(this.DICTATION_IN_PROGRESS_KEY, JSON.stringify(records));
            }
        } catch (e) {
            console.warn('Failed to save in-progress dictation to storage:', e);
        }
    }

    static getInProgressDictation(profileId = null) {
        try {
            const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(this.DICTATION_IN_PROGRESS_KEY) : null;
            if (!raw) return null;
            const records = JSON.parse(raw);
            if (!records || typeof records !== 'object') return null;

            if (profileId && records[profileId]) {
                return records[profileId];
            }
            if (!profileId && records['_last_active'] && records[records['_last_active']]) {
                return records[records['_last_active']];
            }
            return records['global'] || null;
        } catch (e) {
            console.warn('Failed to read in-progress dictation from storage:', e);
            return null;
        }
    }

    static clearInProgressDictation(profileId = null) {
        try {
            const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(this.DICTATION_IN_PROGRESS_KEY) : null;
            if (!raw) return;
            let records = JSON.parse(raw);
            if (!records || typeof records !== 'object') return;

            if (profileId) {
                delete records[profileId];
                if (records['_last_active'] === profileId) {
                    delete records['_last_active'];
                }
            } else {
                records = {};
            }

            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(this.DICTATION_IN_PROGRESS_KEY, JSON.stringify(records));
            }
        } catch (e) {
            console.warn('Failed to clear in-progress dictation from storage:', e);
        }
    }

static async getCommunitySentences(wordId = null, word = null) {
        try {
            let url = '/api/community/sentences';
            const params = [];
            if (wordId) params.push('wordId=' + encodeURIComponent(wordId));
            if (word) params.push('word=' + encodeURIComponent(word));
            if (params.length > 0) url += '?' + params.join('&');

            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data)) return data;
            }
        } catch (e) {
            console.warn('Failed to fetch community sentences from API:', e);
        }

        // Local storage fallback
        try {
            const raw = localStorage.getItem('cantonese_community_sentences_v1');
            if (raw) {
                const localList = JSON.parse(raw);
                if (Array.isArray(localList)) {
                    if (wordId || word) {
                        return localList.filter(s => (wordId && s.wordId === wordId) || (word && s.word && s.word.toLowerCase() === word.toLowerCase()));
                    }
                    return localList;
                }
            }
        } catch (e) {}

        return [];
    }

    static async addCommunitySentence(payload) {
        let savedItem = null;
        try {
            const res = await fetch('/api/community/sentences', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) {
                const json = await res.json();
                if (json && json.sentence) savedItem = json.sentence;
            }
        } catch (e) {
            console.warn('Failed to submit community sentence to API:', e);
        }

        if (!savedItem) {
            savedItem = {
                id: 'cs-local-' + Date.now(),
                ...payload,
                likes: 1,
                createdAt: new Date().toISOString()
            };
        }

        try {
            let localList = [];
            const raw = localStorage.getItem('cantonese_community_sentences_v1');
            if (raw) localList = JSON.parse(raw) || [];
            localList.unshift(savedItem);
            localStorage.setItem('cantonese_community_sentences_v1', JSON.stringify(localList));
        } catch (e) {}

        return savedItem;
    }

    static async likeCommunitySentence(sentenceId) {
        try {
            const res = await fetch('/api/community/sentences/like', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sentenceId })
            });
            if (res.ok) {
                const json = await res.json();
                return json.likes;
            }
        } catch (e) {
            console.warn('Failed to like community sentence:', e);
        }
        return null;
    }

        static formatForSupabase(p) {
        return {
            id: p.id,
            name: p.name || 'Untitled Profile',
            category: p.category || 'General',
            description: p.description || '',
            author: p.author || 'Cantonese Community',
            author_id: p.author_id || null,
            difficulty: p.difficulty || 'Beginner',
            likes: typeof p.likes === 'number' ? p.likes : 1,
            created_at: p.created_at || p.createdAt || new Date().toISOString(),
            items: p.items || []
        };
    }

    static formatFromSupabase(p) {
        return {
            ...p,
            createdAt: p.created_at || p.createdAt || new Date().toISOString(),
            items: Array.isArray(p.items) ? p.items : []
        };
    }

    static async syncWithServer(onSyncCallback = null) {
        this.initSupabase();

        let serverProfiles = null;

        // 1. Fetch from Supabase Postgres first!
        if (this.supabaseClient) {
            try {
                const { data, error } = await this.supabaseClient
                    .from('profiles')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (data && !error && data.length > 0) {
                    serverProfiles = data.map(p => this.formatFromSupabase(p));
                }
            } catch (e) {
                console.warn('Supabase sync error:', e);
            }
        }

        // 2. Fallback to Node server if Supabase did not return profiles
        if (!serverProfiles || serverProfiles.length === 0) {
            try {
                const res = await fetch(`${this.API_URL}?t=${Date.now()}`, {
                    headers: { 'Cache-Control': 'no-cache' }
                });
                if (res.ok) {
                    const fallbackData = await res.json();
                    if (Array.isArray(fallbackData) && fallbackData.length > 0) {
                        serverProfiles = fallbackData;
                    }
                }
            } catch (e) {
                console.warn('Unable to sync profiles from Node server:', e);
            }
        }

        const localProfiles = this.getProfiles();

        if (Array.isArray(serverProfiles) && serverProfiles.length > 0) {
            // Upload any local custom profiles missing from server to Supabase
            const serverIds = new Set(serverProfiles.map(p => p.id));
            const unsyncedProfiles = localProfiles.filter(p => !serverIds.has(p.id));

            for (const profile of unsyncedProfiles) {
                console.log('Uploading local profile to Supabase:', profile.name);
                delete profile.isLocalDraft;
                if (this.supabaseClient) {
                    try {
                        await this.supabaseClient.from('profiles').insert([this.formatForSupabase(profile)]);
                    } catch (e) {}
                }
                await this.pushToServer({ action: 'create', profile });
                serverProfiles.unshift(profile);
            }

            this.cachedProfiles = serverProfiles;
            this.saveLocalProfiles(serverProfiles);
            if (onSyncCallback) onSyncCallback(serverProfiles);
            return serverProfiles;
        }

        return localProfiles;
    }

    static enrichProfileItems(profiles) {
        if (!Array.isArray(profiles)) return profiles;
        const genericFallbacks = [
            'photo-1516589178581-6cd7833ae3b2',
            'photo-1507525428034-b723cf961d3e',
            'photo-1464822759023-fed622ff2c3b',
            'photo-1506970845246-18f21d533b20',
            'photo-1541696432-82c6da8ce7bf',
            'photo-1512941937669-90a1b58e7e9c',
            'photo-1451187580459-43490279c0fa'
        ];

        profiles.forEach(p => {
            if (Array.isArray(p.items)) {
                p.items.forEach(item => {
                    const isGenericFallback = item.image && genericFallbacks.some(f => item.image.includes(f));
                    const topicImg = CantoneseDictionary.getTopicImage(item.word, item.meaning || item.meaning_zh);
                    const isNewSpecificTopic = topicImg && !genericFallbacks.some(f => topicImg.includes(f));

                    if (!item.image || (isGenericFallback && isNewSpecificTopic)) {
                        item.image = topicImg;
                    }
                    CantoneseDictionary.enrichItem(item);
                });
            }
        });
        return profiles;
    }

    static getProfiles() {
        if (this.cachedProfiles && Array.isArray(this.cachedProfiles) && this.cachedProfiles.length > 0) {
            return this.enrichProfileItems(this.cachedProfiles);
        }
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            if (!raw) {
                this.saveLocalProfiles(DEFAULT_PROFILES);
                return this.enrichProfileItems(DEFAULT_PROFILES);
            }
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed) || parsed.length === 0) {
                this.saveLocalProfiles(DEFAULT_PROFILES);
                return this.enrichProfileItems(DEFAULT_PROFILES);
            }
            this.cachedProfiles = this.enrichProfileItems(parsed);
            return this.cachedProfiles;
        } catch (e) {
            console.error('Failed to parse localStorage profiles:', e);
            return this.enrichProfileItems(DEFAULT_PROFILES);
        }
    }

    static saveLocalProfiles(profiles) {
        try {
            this.cachedProfiles = profiles;
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(profiles));
        } catch (e) {
            console.error('Failed to save to localStorage:', e);
        }
    }

    static async pushToServer(payload) {
        try {
            const jsonStr = JSON.stringify(payload);
            const b64Data = btoa(unescape(encodeURIComponent(jsonStr)));
            const res = await fetch(`${this.API_URL}?t=${Date.now()}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data: b64Data })
            });
            if (res.ok) {
                const data = await res.json();
                if (data.success && data.profiles) {
                    return data.profiles;
                }
            }
        } catch (e) {}
        return null;
    }

    static getProfileById(id) {
        if (id === 'daily-target-session') {
            return this.dailyTargetSessionProfile || (window.UIManager ? window.UIManager.activeProfile : null);
        }
        const profiles = this.getProfiles();
        return profiles.find(p => p.id === id);
    }

    static async createProfile(name, category, description, items) {
        this.initSupabase();

        const profiles = this.getProfiles();
        const authorName = AuthManager.currentUser ? (AuthManager.currentUser.displayName || (AuthManager.currentUser.email ? AuthManager.currentUser.email.split('@')[0] : 'Learner')) : 'Community Learner';
        const newProfile = {
            id: 'prof-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
            name: name || 'Untitled Profile',
            category: category || 'General',
            description: description || '',
            author: authorName,
            difficulty: 'Beginner',
            likes: 1,
            created_at: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            items: items || []
        };

        // Save locally
        profiles.unshift(newProfile);
        this.saveLocalProfiles(profiles);

        // Insert into Supabase Postgres
        if (this.supabaseClient) {
            try {
                const { error } = await this.supabaseClient.from('profiles').insert([this.formatForSupabase(newProfile)]);
                if (error) console.warn('Supabase createProfile error:', error);
                else console.log('⚡ Profile created successfully in Supabase Postgres!');
            } catch (e) {
                console.warn('Supabase insert failed:', e);
            }
        }

        // Fallback upload to Node server
        await this.pushToServer({ action: 'create', profile: newProfile });

        return newProfile;
    }

    static async updateProfile(updatedProfile) {
        this.initSupabase();
        const profiles = this.getProfiles();
        const index = profiles.findIndex(p => p.id === updatedProfile.id);
        if (index !== -1) {
            profiles[index] = updatedProfile;
            this.saveLocalProfiles(profiles);
            if (this.supabaseClient) {
                try {
                    await this.supabaseClient.from('profiles').upsert(this.formatForSupabase(updatedProfile));
                } catch (e) {}
            }
            this.pushToServer({ action: 'update', profile: updatedProfile });
        }
    }

    static async deleteProfile(id) {
        this.initSupabase();
        let profiles = this.getProfiles();
        profiles = profiles.filter(p => p.id !== id);
        this.saveLocalProfiles(profiles);
        if (this.supabaseClient) {
            try {
                await this.supabaseClient.from('profiles').delete().eq('id', id);
            } catch (e) {}
        }
        this.pushToServer({ action: 'delete', profileId: id });
    }

    static async resetToDefault() {
        this.initSupabase();
        this.saveLocalProfiles(DEFAULT_PROFILES);
        if (this.supabaseClient) {
            try {
                for (const p of DEFAULT_PROFILES) {
                    await this.supabaseClient.from('profiles').upsert(this.formatForSupabase(p));
                }
            } catch (e) {}
        }
                this.pushToServer({ action: 'reset' });
        return DEFAULT_PROFILES;
    }

    static async getReadingChapters() {
        try {
            const res = await fetch('/api/reading/chapters');
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data) && data.length > 0) {
                    if (typeof localStorage !== 'undefined') {
                        try {
                            localStorage.setItem('cantonese_reading_chapters_v1', JSON.stringify(data));
                        } catch (e) {}
                    }
                    return data;
                }
            }
        } catch (e) {
            console.warn('Failed to fetch reading chapters from API:', e);
        }

        if (typeof localStorage !== 'undefined') {
            try {
                const raw = localStorage.getItem('cantonese_reading_chapters_v1');
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
                }
            } catch (e) {}
        }

        if (typeof DEFAULT_READING_CHAPTERS !== 'undefined') {
            return DEFAULT_READING_CHAPTERS;
        }
        return [];
    }

    static async getReadingChapter(id) {
        try {
            const res = await fetch('/api/reading/chapters/' + encodeURIComponent(id));
            if (res.ok) {
                const data = await res.json();
                if (data && data.id) return data;
            }
        } catch (e) {
            console.warn('Failed to fetch reading chapter ' + id + ':', e);
        }

        const all = await this.getReadingChapters();
        return all.find(c => c.id === id) || all[0] || null;
    }

    static async addReadingChapter(payload) {
        let savedChapter = null;
        let updatedChapters = null;

        try {
            const res = await fetch('/api/reading/chapters', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const json = await res.json();
            if (!res.ok) {
                throw new Error(json.error || 'Failed to publish reading chapter.');
            }
            if (json && json.chapter) {
                savedChapter = json.chapter;
                updatedChapters = Array.isArray(json.chapters) ? json.chapters : null;
            }
        } catch (e) {
            if (e.message && e.message.includes('Chapter')) {
                throw e;
            }
            console.warn('API unavailable for reading chapter publish, saving locally:', e);
        }

        if (!savedChapter) {
            const existing = await this.getReadingChapters();
            const parsedNum = parseInt(payload.chapterNumber, 10);
            const maxNum = existing.reduce((acc, c) => Math.max(acc, Number(c.chapterNumber) || 0), 0);
            savedChapter = {
                id: 'ch-local-' + Date.now(),
                chapterNumber: (!isNaN(parsedNum) && parsedNum > 0) ? parsedNum : (maxNum + 1),
                title: payload.title,
                author: payload.author || 'Community Contributor',
                category: payload.category || '小學一年級 (Grade 1)',
                isCommunity: true,
                likes: 1,
                createdAt: new Date().toISOString(),
                fullText: payload.content,
                lines: payload.lines || []
            };
            updatedChapters = [...existing, savedChapter].sort((a, b) => (Number(a.chapterNumber) || 999) - (Number(b.chapterNumber) || 999));
        }

        if (typeof localStorage !== 'undefined' && Array.isArray(updatedChapters)) {
            try {
                localStorage.setItem('cantonese_reading_chapters_v1', JSON.stringify(updatedChapters));
            } catch (e) {}
        }

        return { chapter: savedChapter, chapters: updatedChapters };
    }

    static async likeReadingChapter(chapterId) {
        let likes = null;
        try {
            const res = await fetch('/api/reading/chapters/like', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chapterId })
            });
            if (res.ok) {
                const json = await res.json();
                if (json && typeof json.likes === 'number') {
                    likes = json.likes;
                }
            }
        } catch (e) {
            console.warn('Failed to sync chapter like to API:', e);
        }

        if (typeof localStorage !== 'undefined') {
            try {
                const raw = localStorage.getItem('cantonese_reading_chapters_v1');
                if (raw) {
                    const list = JSON.parse(raw);
                    const target = list.find(c => c.id === chapterId);
                    if (target) {
                        target.likes = likes !== null ? likes : ((target.likes || 0) + 1);
                        likes = target.likes;
                        localStorage.setItem('cantonese_reading_chapters_v1', JSON.stringify(list));
                    }
                }
            } catch (e) {}
        }

        return likes;
    }
}

// ==========================================
// 3. Audio Speech Engine (Zero-Installation Hybrid Cantonese TTS)
// STRICT CONSTRAINT: Cantonese (zh-HK) Audio with Zero-Installation Cloud Fallback
// ==========================================
class SpeechEngine {
    constructor() {
        this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
        this.cantoneseVoice = null;
        this.mandarinVoice = null;
        this.isVoiceAvailable = true; // Always true because backend /api/tts Cloud Audio Stream is active
        const savedRate = typeof localStorage !== 'undefined' ? parseFloat(localStorage.getItem('cantonese_audio_speed')) : 0.9;
        this.speechRate = !isNaN(savedRate) && savedRate > 0 ? savedRate : 0.9;
        this.currentAudio = null;
        this.init();
    }

    init() {
        this.updateVoiceList();
        if (this.synth && this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = () => this.updateVoiceList();
        }
    }

    updateVoiceList() {
        if (this.synth) {
            const voices = this.synth.getVoices ? this.synth.getVoices() : [];
            const hkVoice = voices.find(v => 
                v.lang.toLowerCase().includes('zh-hk') ||
                v.lang.toLowerCase().includes('zh_hk') ||
                v.lang.toLowerCase().includes('yue') ||
                v.name.toLowerCase().includes('cantonese') ||
                v.name.toLowerCase().includes('hong kong') ||
                v.name.includes('Sin-ji') ||
                v.name.includes('HiuGaai')
            );

                        if (hkVoice) {
                this.cantoneseVoice = hkVoice;
                console.log('Native Cantonese (zh-HK) OS voice detected:', hkVoice.name);
            } else {
                this.cantoneseVoice = null;
            }

            const cnVoice = voices.find(v => 
                v.lang.toLowerCase().includes('zh-cn') ||
                v.lang.toLowerCase().includes('zh_cn') ||
                v.lang.toLowerCase().includes('cmn') ||
                v.name.toLowerCase().includes('mandarin') ||
                v.name.toLowerCase().includes('putonghua') ||
                v.name.includes('Xiaoxiao') ||
                v.name.includes('Yunxi') ||
                v.name.includes('Huihui') ||
                v.name.includes('Yaoyao')
            );

            if (cnVoice) {
                this.mandarinVoice = cnVoice;
                console.log('Native Mandarin (zh-CN) OS voice detected:', cnVoice.name);
            } else {
                this.mandarinVoice = null;
            }
        }

        if (window.UIManager && typeof window.UIManager.updateSpeechBannerStatus === 'function') {
            window.UIManager.updateSpeechBannerStatus(true, this.cantoneseVoice);
        }
    }

        speak(text, onStartCallback = null, onEndCallback = null, lang = 'zh-HK') {
        if (!text) return;
        this.stop();

        const isMandarin = lang && (lang.toLowerCase().includes('cn') || lang.toLowerCase().includes('cmn'));
        const targetVoice = isMandarin ? this.mandarinVoice : this.cantoneseVoice;
        const targetLang = isMandarin ? 'zh-CN' : 'zh-HK';

        // 1. Try Native OS SpeechSynthesis if corresponding voice is installed
        if (this.synth && targetVoice) {
            try {
                if (this.synth.paused) {
                    this.synth.resume();
                }
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = targetLang;
                utterance.rate = this.speechRate;
                utterance.voice = targetVoice;

                let speechStarted = false;
                utterance.onstart = () => {
                    speechStarted = true;
                    if (onStartCallback) onStartCallback();
                };
                utterance.onend = () => {
                    if (onEndCallback) onEndCallback();
                };
                utterance.onerror = (e) => {
                    console.warn(`Native speech error (${targetLang}), switching to Audio Stream:`, e);
                    this.playCloudAudio(text, onStartCallback, onEndCallback, targetLang);
                };

                this.synth.speak(utterance);
                return;
            } catch (err) {
                console.warn(`Native speech exception (${targetLang}), falling back:`, err);
            }
        }

        // 2. High-Fidelity Audio Stream (via /api/tts proxy or direct fallback)
        this.playCloudAudio(text, onStartCallback, onEndCallback, targetLang);
    }

    playCloudAudio(text, onStartCallback = null, onEndCallback = null, lang = 'zh-HK') {
        this.stop();

        const isMandarin = lang && (lang.toLowerCase().includes('cn') || lang.toLowerCase().includes('cmn'));
        const targetLang = isMandarin ? 'zh-CN' : 'zh-HK';
        const encodedText = encodeURIComponent(text);
        const serverEndpoint = `/api/tts?tl=${targetLang}&text=${encodedText}`;
        const directCloudUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${targetLang}&client=tw-ob&q=${encodedText}`;

        const audio = new Audio();
        audio.referrerPolicy = 'no-referrer';
        audio.playbackRate = this.speechRate || 0.9;
        this.currentAudio = audio;

        let hasFiredStart = false;
        const notifyStart = () => {
            if (!hasFiredStart) {
                hasFiredStart = true;
                if (onStartCallback) onStartCallback();
            }
        };

        audio.onplay = notifyStart;
        audio.onplaying = notifyStart;

        audio.onended = () => {
            this.currentAudio = null;
            if (onEndCallback) onEndCallback();
        };

        // Fallback chain: /api/tts -> direct stream -> graceful completion
        audio.onerror = () => {
            if (audio.src && audio.src.includes('/api/tts')) {
                console.warn('Local /api/tts returned error, trying direct cloud stream...');
                audio.src = directCloudUrl;
                audio.play().catch(playErr => {
                    console.warn('Direct stream also blocked:', playErr);
                    this.currentAudio = null;
                    if (onEndCallback) onEndCallback();
                });
            } else {
                console.warn('Audio stream failed.');
                this.currentAudio = null;
                if (onEndCallback) onEndCallback();
            }
        };

        audio.src = serverEndpoint;
        audio.play().catch(err => {
            console.warn('Primary audio stream play() interrupted or blocked by browser policy:', err);
            if (audio.src && audio.src.includes('/api/tts')) {
                audio.src = directCloudUrl;
                audio.play().catch(() => {
                    this.currentAudio = null;
                    if (onEndCallback) onEndCallback();
                });
            } else {
                this.currentAudio = null;
                if (onEndCallback) onEndCallback();
            }
        });
    }

    stop() {
        if (this.synth) {
            try {
                this.synth.cancel();
            } catch (e) {
                // Ignore cancel errors
            }
        }
        if (this.currentAudio) {
            try {
                this.currentAudio.pause();
                this.currentAudio.currentTime = 0;
            } catch (e) {
                // Ignore pause errors
            }
            this.currentAudio = null;
        }
    }

    setSpeechRate(rate) {
        const num = parseFloat(rate);
        if (!isNaN(num) && num > 0) {
            this.speechRate = num;
            try {
                localStorage.setItem('cantonese_audio_speed', num.toString());
            } catch (e) {}
        }
    }

    getSpeechRate() {
        return this.speechRate || 0.9;
    }
}

// Global AudioController wrapper ensuring seamless audio playback across all modules
window.AudioController = {
    speak(text, onStart = null, onEnd = null) {
        if (window.UIManager && window.UIManager.speechEngine) {
            window.UIManager.speechEngine.speak(text, onStart, onEnd);
        } else if (window.globalSpeechEngine) {
            window.globalSpeechEngine.speak(text, onStart, onEnd);
        } else {
            window.globalSpeechEngine = new SpeechEngine();
            window.globalSpeechEngine.speak(text, onStart, onEnd);
        }
    },

    setRate(rate) {
        if (window.UIManager && window.UIManager.speechEngine) {
            window.UIManager.speechEngine.setSpeechRate(rate);
        } else if (window.globalSpeechEngine) {
            window.globalSpeechEngine.setSpeechRate(rate);
        }
    },

    getRate() {
        if (window.UIManager && window.UIManager.speechEngine) {
            return window.UIManager.speechEngine.getSpeechRate();
        }
        return 0.9;
    },
    stop() {
        if (window.UIManager && window.UIManager.speechEngine) {
            window.UIManager.speechEngine.stop();
        } else if (window.globalSpeechEngine) {
            window.globalSpeechEngine.stop();
        }
    }
};

// ==========================================
// 4. Parser Engine (Pasted Text / CSV / JSON)
// ==========================================
class ParserEngine {
    static parseText(inputStr, autoEnrich = true) {
        if (!inputStr || !inputStr.trim()) return [];

        const lines = inputStr.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
        const parsedItems = [];

        lines.forEach((line, idx) => {
            if (idx === 0 && (line.toLowerCase().includes('jyutping') || line.toLowerCase().includes('meaning'))) {
                return;
            }

            let parts = [];
            if (line.includes('|')) {
                parts = line.split('|').map(s => s.trim());
            } else if (line.includes('\t')) {
                parts = line.split('\t').map(s => s.trim());
            } else if (line.includes(',')) {
                parts = this.parseCSVLine(line);
            } else {
                parts = [line];
            }

            const word = (parts[0] || '').replace(/^[\s,，.；;│|"'`]+|[\s,，.；;│|"'`]+$/g, '').trim();

            if (word) {
                let jyutping = (parts[1] || '').trim();
                let meaning_zh = '';
                let meaning = '';
                let example = '';
                let example_meaning = '';
                let image = '';

                if (parts.length >= 7) {
                    meaning_zh = (parts[2] || '').trim();
                    meaning = (parts[3] || '').trim();
                    example = (parts[4] || '').trim();
                    example_meaning = (parts[5] || '').trim();
                    image = (parts[6] || '').trim();
                } else if (parts.length === 6) {
                    meaning_zh = (parts[2] || '').trim();
                    meaning = (parts[3] || '').trim();
                    example = (parts[4] || '').trim();
                    example_meaning = (parts[5] || '').trim();
                } else {
                    meaning = (parts[2] || '').trim();
                    example = (parts[3] || '').trim();
                    example_meaning = (parts[4] || '').trim();
                    image = (parts[5] || '').trim();
                }

                let item = {
                    id: 'item-parsed-' + Date.now() + '-' + idx,
                    word: word,
                    jyutping: jyutping,
                    meaning_zh: meaning_zh,
                    meaning: meaning,
                    example: example,
                    example_meaning: example_meaning,
                    image: image,
                    mastered: false,
                    favorite: false
                };

                if (autoEnrich) {
                    item = CantoneseDictionary.enrichItem(item, true);
                }

                parsedItems.push(item);
            }
        });

        return parsedItems;
    }

    static parseCSVLine(text) {
        const re = /(?!\s*$)\s*(?:'([^'\\]*(?:\\[\S\s][^'\\]*)*)'|"([^"\\]*(?:\\[\S\s][^"\\]*)*)"|([^,\s"]*))\s*(?:,|$)/g;
        const arr = [];
        text.replace(re, (m0, m1, m2, m3) => {
            if (m1 !== undefined) arr.push(m1.replace(/\\'/g, "'"));
            else if (m2 !== undefined) arr.push(m2.replace(/\\"/g, '"'));
            else if (m3 !== undefined && m3.trim() !== '') arr.push(m3.trim());
            return '';
        });
        return arr;
    }

    static parseJSON(jsonString, autoEnrich = true) {
        try {
            const data = JSON.parse(jsonString);
            let rawList = [];
            if (Array.isArray(data)) {
                rawList = data;
            } else if (data.items && Array.isArray(data.items)) {
                rawList = data.items;
            }

            return rawList.map((item, idx) => {
                let obj = {
                    id: item.id || ('w-json-' + idx),
                    word: (item.word || item.traditional || item.cantonese || '').trim(),
                    jyutping: (item.jyutping || item.pinyin || '').trim(),
                    meaning: (item.meaning || item.definition || item.english || '').trim(),
                    example: (item.example || item.sentence || '').trim(),
                    example_meaning: (item.example_meaning || item.exampleMeaning || item.sentence_translation || '').trim(),
                    mastered: Boolean(item.mastered),
                    favorite: Boolean(item.favorite)
                };

                if (autoEnrich) {
                    obj = CantoneseDictionary.enrichItem(obj, true);
                }

                return obj;
            });
        } catch (e) {
            console.error('Failed to parse JSON file:', e);
            return [];
        }
    }
}

// ==========================================
// 5. Spaced Repetition System (Leitner SRS Engine)
// ==========================================
class SRSEngine {
    static INTERVALS = [0, 1, 3, 7, 14, 30]; // Review intervals in days per box

    static processReview(item, rating) {
        if (!item) return { box: 1, days: 1 };

        let box = item.srsBox || 1;
        
        if (rating === 1) {
            box = 1; // Demote / Reset to Box 1
        } else if (rating === 'good') {
            box = Math.min(box + 1, 5); // Advance +1 Box
        } else if (rating === 5) {
            box = 5; // Direct to Box 5 (Mastered)
        }

        const days = this.INTERVALS[box] || 1;
        const nextReviewDate = new Date();
        nextReviewDate.setDate(nextReviewDate.getDate() + days);

        item.srsBox = box;
        item.nextReviewDate = nextReviewDate.toISOString();
        item.lastReviewed = new Date().toISOString();
        item.mastered = (box >= 5);

        return { box, days, nextReviewDate };
    }

    static isDueForReview(item) {
        if (!item || !item.nextReviewDate) return true;
        return new Date(item.nextReviewDate) <= new Date();
    }

    static getBoxStats(items) {
        if (!Array.isArray(items)) return { box1: 0, box2: 0, box3: 0, box4: 0, box5: 0, due: 0 };
        const stats = { box1: 0, box2: 0, box3: 0, box4: 0, box5: 0, due: 0 };
        items.forEach(item => {
            const box = item.srsBox || 1;
            if (box >= 1 && box <= 5) stats[`box${box}`]++;
            if (this.isDueForReview(item)) stats.due++;
        });
        return stats;
    }
}

// ==========================================
// 5.5 Voice Recorder Engine (MediaRecorder API)
// ==========================================
class VoiceRecorderEngine {
    constructor() {
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.recordedAudioUrl = null;
        this.isRecording = false;
    }

    async startRecording() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this.mediaRecorder = new MediaRecorder(stream);
            this.audioChunks = [];

            this.mediaRecorder.ondataavailable = (e) => {
                if (e.data && e.data.size > 0) {
                    this.audioChunks.push(e.data);
                }
            };

            this.mediaRecorder.start();
            this.isRecording = true;
            return true;
        } catch (err) {
            console.error('Microphone recording error:', err);
            return false;
        }
    }

    stopRecording() {
        return new Promise((resolve) => {
            if (!this.mediaRecorder || !this.isRecording) {
                resolve(null);
                return;
            }

            this.mediaRecorder.onstop = () => {
                const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
                this.recordedAudioUrl = URL.createObjectURL(audioBlob);
                this.isRecording = false;

                if (this.mediaRecorder.stream) {
                    this.mediaRecorder.stream.getTracks().forEach(t => t.stop());
                }

                resolve(this.recordedAudioUrl);
            };

            this.mediaRecorder.stop();
        });
    }

    playRecording() {
        if (this.recordedAudioUrl) {
            const audio = new Audio(this.recordedAudioUrl);
            audio.play();
        }
    }
}

// ==========================================
// 5.6 Hands-Free Voice Commander (SpeechRecognition API)
// ==========================================
class DictationVoiceCommander {
    constructor(onCommandCallback = null, onStatusChangeCallback = null) {
        this.recognition = null;
        this.isListening = false;
        this.shouldKeepListening = false;
        this.onCommand = onCommandCallback;
        this.onStatusChange = onStatusChangeCallback;
        this.lastTriggerTime = 0;
        this.debounceMs = 700;

        const SpeechRec = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
        this.isSupported = !!SpeechRec;
        this.SpeechRecClass = SpeechRec;
    }

    static parseCommand(text) {
        if (!text || typeof text !== 'string') return null;
        const normalized = text.toLowerCase().trim();

        // 1. Previous Word (checked before next so "go back" isn't captured by "go")
        if (
            /\b(back|previous|return|prev)\b/i.test(normalized) ||
            /(上一個|上一題|上一條|上邊|上一張)/.test(normalized)
        ) {
            return { action: 'previous', phrase: text.trim() };
        }

        // 2. Next Word
        if (
            /\b(next|next\s+word|forward|continue|nxt|necks|go\s+next)\b/i.test(normalized) ||
            /(下一個|下一題|下一條|下邊|下一幅|下一句|下張|下一張)/.test(normalized)
        ) {
            return { action: 'next', phrase: text.trim() };
        }

        // 3. Repeat Audio
        if (
            /\b(repeat|again|replay|listen|hear|once\s+more)\b/i.test(normalized) ||
            /(再聽|聽多次|重播|聽一次|讀多次|講多次|再讀)/.test(normalized)
        ) {
            return { action: 'repeat', phrase: text.trim() };
        }

        // 4. Flip / Check Answer
        if (
            /\b(flip|show|answer|check|reveal)\b/i.test(normalized) ||
            /(睇答案|對答案|翻牌|睇下|睇下答案|答案)/.test(normalized)
        ) {
            return { action: 'flip', phrase: text.trim() };
        }

        return null;
    }

    start() {
        if (!this.isSupported) {
            console.warn('SpeechRecognition is not supported in this browser.');
            return false;
        }

        this.shouldKeepListening = true;
        this.initRecognition();
        return true;
    }

    initRecognition() {
        if (!this.SpeechRecClass || !this.shouldKeepListening) return;

        try {
            if (this.recognition) {
                try { this.recognition.abort(); } catch (e) {}
            }

            const rec = new this.SpeechRecClass();
            rec.continuous = true;
            rec.interimResults = false;
            rec.maxAlternatives = 3;

            rec.onstart = () => {
                this.isListening = true;
                if (this.onStatusChange) this.onStatusChange('listening');
            };

            rec.onresult = (event) => {
                const now = Date.now();
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const res = event.results[i];
                    if (res && res[0]) {
                        const transcript = res[0].transcript || '';
                        const parsed = DictationVoiceCommander.parseCommand(transcript);

                        if (parsed && (now - this.lastTriggerTime > this.debounceMs)) {
                            this.lastTriggerTime = now;
                            if (this.onCommand) {
                                this.onCommand(parsed.action, parsed.phrase);
                            }
                            break;
                        }
                    }
                }
            };

            rec.onerror = (event) => {
                console.warn('SpeechRecognition error:', event.error);
                if (event.error === 'not-allowed') {
                    this.shouldKeepListening = false;
                    this.isListening = false;
                    if (this.onStatusChange) this.onStatusChange('permission_denied');
                }
            };

            rec.onend = () => {
                this.isListening = false;
                if (this.shouldKeepListening) {
                    setTimeout(() => {
                        if (this.shouldKeepListening) {
                            try { rec.start(); } catch (e) {
                                this.initRecognition();
                            }
                        }
                    }, 250);
                } else {
                    if (this.onStatusChange) this.onStatusChange('stopped');
                }
            };

            this.recognition = rec;
            rec.start();
        } catch (err) {
            console.warn('Failed to start SpeechRecognition:', err);
            this.isListening = false;
            if (this.onStatusChange) this.onStatusChange('error');
        }
    }

    stop() {
        this.shouldKeepListening = false;
        this.isListening = false;
        if (this.recognition) {
            try {
                this.recognition.stop();
            } catch (e) {}
            this.recognition = null;
        }
        if (this.onStatusChange) this.onStatusChange('stopped');
    }
}

// ==========================================
// 6. UI Manager (SPA Views & Component Controller)
// ==========================================
class UIManager {
    constructor() {
        this.speechEngine = new SpeechEngine();
        this.dictationVoiceCommander = null;
        this.currentView = 'dashboard';
        this.activeProfile = null;
        this.activeWordIndex = 0;
        this.searchQuery = '';
        this.filterTab = 'all';
        this.draftParsedItems = [];
        this.authMode = 'signin';

        this.dashCategoryFilter = 'all';
        this.dashSearchQuery = '';

        this.studyCardFlipped = false;
        this.studyIndex = 0;

        this.quizState = {
            questions: [],
            currentIndex: 0,
            score: 0,
            userAnswers: [],
            isFinished: false
        };

                this.dictationState = {
            items: [],
            currentIndex: 0,
            isRevealed: false,
            isFinished: false,
            isAutoPlaying: false,
            autoPlaySeconds: 10,
            autoPlayIntervalSeconds: 3,
            autoPlayTimer: null,
            autoPlaySubTimer: null,
            countdownTimer: null,
            remainingSeconds: 10,
            startTime: null,
            elapsedSeconds: 0,
            stopwatchTimer: null,
            filterScope: 'all'
        };

        this.readingState = {
            chapters: [],
            activeChapterId: 'ch-1',
            annotationMode: 'pinyin',
            fontSizeLevel: 1,
            isPlayingAudio: false,
            currentAudioLang: 'zh-HK',
            currentLineIndex: -1,
            audioTimer: null
        };

        try {
            AuthManager.init((user) => this.handleAuthChange(user));
        } catch (e) {
            console.warn('AuthManager init error:', e);
        }

        this.initDOM();
        this.bindEvents();

        try {
            this.renderDashboard();
            StorageManager.syncWithServer(() => this.renderDashboard());
        } catch (e) {
            console.warn('Initial dashboard render/sync error:', e);
        }

        this.checkEmailConfirmationRedirect();
    }

    /**
     * Splits Jyutping string into color-coded tone pills or syllables.
     * Maps tone digits 1-6 to distinctive visual tone pill styling.
     * e.g., "nei5 hou2" -> spans with .tone-pill-5 and .tone-pill-2
     */
    static formatJyutpingWithToneColors(jyutping = '') {
        if (!jyutping || typeof jyutping !== 'string') return '';
        const syllables = jyutping.trim().split(/\s+/);
        return syllables.map(syl => {
            const toneMatch = syl.match(/([1-6])$/);
            if (toneMatch) {
                const toneNum = toneMatch[1];
                return `<span class="inline-block px-1.5 py-0.5 rounded-md border font-mono font-semibold tone-pill-${toneNum}">${syl}</span>`;
            }
            return `<span class="inline-block px-1.5 py-0.5 rounded-md border border-slate-700 bg-slate-800 text-slate-300 font-mono">${syl}</span>`;
        }).join(' ');
    }

    formatJyutping(jyutping = '') {
        return UIManager.formatJyutpingWithToneColors(jyutping);
    }

    initDOM() {
        this.viewDashboard = document.getElementById('view-dashboard');
        this.viewProfileDetail = document.getElementById('view-profile-detail');
        this.viewStudyMode = document.getElementById('view-study-mode');
        this.viewQuizMode = document.getElementById('view-quiz-mode');
        this.viewDictationMode = document.getElementById('view-dictation-mode');
        this.viewToneQuiz = document.getElementById('view-tone-quiz');
        this.viewScenarios = document.getElementById('view-scenarios');
        this.viewSentenceBuilder = document.getElementById('view-sentence-builder');
                this.viewAdminPortal = document.getElementById('view-admin-portal');
        this.viewPrintSheet = document.getElementById('view-print-sheet');
        this.viewReading = document.getElementById('view-reading');
        this.navReadingBtn = document.getElementById('nav-reading-btn');

        this.speechWarningBanner = document.getElementById('speech-warning-banner');
        this.modalCreateProfile = document.getElementById('modal-create-profile');
        this.modalDictationSetup = document.getElementById('modal-dictation-setup');
        this.modalDailyTargetSetup = document.getElementById('modal-daily-target-setup');
        this.modalDetail = document.getElementById('modal-detail');
        this.modalVoiceHelp = document.getElementById('modal-voice-help');
        this.modalImagePicker = document.getElementById('modal-image-picker');
        this.toastContainer = document.getElementById('toast-container');

        this.modalAuth = document.getElementById('modal-auth');
        this.btnOpenAuth = document.getElementById('btn-open-auth-modal');
        this.btnCloseAuth = document.getElementById('btn-close-auth-modal');
        this.btnGoogleSignin = document.getElementById('btn-google-signin');
        this.btnUserSignout = document.getElementById('btn-user-signout');
        this.formEmailAuth = document.getElementById('form-email-auth');
        this.btnAuthRegister = document.getElementById('btn-auth-register');

        this.navDashboardBtn = document.getElementById('nav-dashboard-btn');
        this.navNewProfileBtn = document.getElementById('nav-new-profile-btn');
        this.heroCreateProfileBtn = document.getElementById('hero-create-profile-btn');
        this.navSyncBtn = document.getElementById('nav-sync-btn');
        this.btnNavAdminPortal = document.getElementById('btn-nav-admin-portal');
    }

    bindEvents() {
                if (this.navDashboardBtn) {
            this.navDashboardBtn.addEventListener('click', () => this.switchView('dashboard'));
        }
        if (this.navReadingBtn) {
            this.navReadingBtn.addEventListener('click', () => this.switchView('reading'));
        }
        this.initReadingDialogHandlers();
        if (this.navNewProfileBtn) {
            this.navNewProfileBtn.addEventListener('click', () => this.openCreateProfileModal());
        }
        if (this.heroCreateProfileBtn) {
            this.heroCreateProfileBtn.addEventListener('click', () => this.openCreateProfileModal());
        }
        if (this.navSyncBtn) {
            this.navSyncBtn.addEventListener('click', async () => {
                this.showToast('Syncing latest community decks...', 'info');
                await StorageManager.syncWithServer(() => this.renderDashboard());
                this.showToast('Community decks synced!', 'success');
            });
        }

        // Initialize Audio Speed Badge
        this.updateAudioSpeedUI();

        // Initialize PWA and Network Listeners
        this.initPWAAndNetworkListeners();
        // Admin Portal Search & Filter Bindings
        const adminSearchUsers = document.getElementById('admin-search-users');
        if (adminSearchUsers) {
            adminSearchUsers.addEventListener('input', () => this.filterAndRenderAdminUsers());
        }
        const adminFilterRole = document.getElementById('admin-filter-role');
        if (adminFilterRole) {
            adminFilterRole.addEventListener('change', () => this.filterAndRenderAdminUsers());
        }
        const adminSearchDecks = document.getElementById('admin-search-decks');
        if (adminSearchDecks) {
            adminSearchDecks.addEventListener('input', () => this.filterAndRenderAdminDecks());
        }

        // User Avatar Dropdown Toggle
        const btnUserAvatar = document.getElementById('btn-user-avatar');
        const userDropdownMenuBox = document.getElementById('user-dropdown-menu-box');
        if (btnUserAvatar && userDropdownMenuBox) {
            btnUserAvatar.addEventListener('click', (e) => {
                e.stopPropagation();
                userDropdownMenuBox.classList.toggle('hidden');
            });
            document.addEventListener('click', (e) => {
                if (!btnUserAvatar.contains(e.target) && !userDropdownMenuBox.contains(e.target)) {
                    userDropdownMenuBox.classList.add('hidden');
                }
            });
        }

        // Auth UI Bindings
        if (this.btnOpenAuth) {
            this.btnOpenAuth.addEventListener('click', () => this.openAuthModal());
        }
        if (this.btnCloseAuth) {
            this.btnCloseAuth.addEventListener('click', () => this.closeAuthModal());
        }

        const tabSignIn = document.getElementById('tab-auth-signin');
        if (tabSignIn) {
            tabSignIn.addEventListener('click', () => this.setAuthMode('signin'));
        }

        const tabRegister = document.getElementById('tab-auth-register');
        if (tabRegister) {
            tabRegister.addEventListener('click', () => this.setAuthMode('register'));
        }

        const btnGoogleSignin = document.getElementById('btn-google-signin');
        if (btnGoogleSignin) {
            btnGoogleSignin.addEventListener('click', async () => {
                const errorAlert = document.getElementById('auth-error-alert');
                const errorMsg = document.getElementById('auth-error-message');
                if (errorAlert) errorAlert.classList.add('hidden');

                try {
                    await AuthManager.signInWithGoogle();
                } catch (err) {
                    if (errorAlert && errorMsg) {
                        errorMsg.textContent = err.message || 'Google sign-in error';
                        errorAlert.classList.remove('hidden');
                    }
                    this.showToast(err.message || 'Google sign-in error', 'warning');
                }
            });
        }

        if (this.btnUserSignout) {
            this.btnUserSignout.addEventListener('click', async () => {
                await AuthManager.signOut();
                this.showToast('Signed out successfully.', 'info');
            });
        }

        const formEmailAuth = document.getElementById('form-email-auth');
        if (formEmailAuth) {
            formEmailAuth.addEventListener('submit', async (e) => {
                e.preventDefault();
                const emailInput = document.getElementById('input-auth-email');
                const passwordInput = document.getElementById('input-auth-password');
                const submitBtn = document.getElementById('btn-auth-submit');
                const submitLabel = document.getElementById('btn-auth-submit-label');
                const errorAlert = document.getElementById('auth-error-alert');
                const errorMsg = document.getElementById('auth-error-message');

                if (errorAlert) errorAlert.classList.add('hidden');

                const email = emailInput ? emailInput.value.trim() : '';
                const password = passwordInput ? passwordInput.value : '';

                if (!email || !password) {
                    if (errorAlert && errorMsg) {
                        errorMsg.textContent = 'Please enter both your email address and password.';
                        errorAlert.classList.remove('hidden');
                    }
                    return;
                }

                if (this.authMode === 'register' && password.length < 6) {
                    if (errorAlert && errorMsg) {
                        errorMsg.textContent = 'Password must be at least 6 characters long.';
                        errorAlert.classList.remove('hidden');
                    }
                    return;
                }

                const origText = submitLabel ? submitLabel.textContent : 'Submit';
                if (submitLabel) submitLabel.textContent = this.authMode === 'register' ? 'Creating account...' : 'Signing in...';
                if (submitBtn) submitBtn.disabled = true;

                try {
                    if (this.authMode === 'register') {
                        const res = await AuthManager.registerWithEmail(email, password);
                        if (res && res.hasSession) {
                            this.closeAuthModal();
                            this.showToast(`🎉 Account created! Welcome, ${(res.user && res.user.email) ? res.user.email.split('@')[0] : 'Learner'}!`, 'success');
                        } else {
                            if (errorAlert && errorMsg) {
                                errorAlert.className = "p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-start gap-2 block";
                                errorMsg.innerHTML = `<strong>✉️ Confirmation Email Sent!</strong><br>We've sent a confirmation link to <span class="font-bold text-slate-100">${email}</span>. Please check your inbox (or spam folder) and click the link to confirm your email address.`;
                            }
                            this.showToast(`✉️ Confirmation email sent to ${email}! Please check your inbox.`, 'info');
                        }
                    } else {
                        const user = await AuthManager.signInWithEmail(email, password);
                        this.closeAuthModal();
                        this.showToast(`👋 Welcome back, ${user.displayName || 'Learner'}!`, 'success');
                    }
                } catch (err) {
                    console.warn('Auth submission error:', err);
                    let displayError = err.message || 'Authentication failed. Please check your credentials.';
                    if (displayError.includes('Invalid login credentials')) {
                        displayError = 'Invalid email or password. If you do not have an account yet, click "Create Account".';
                    } else if (displayError.includes('User already registered')) {
                        displayError = 'An account with this email already exists. Please switch to "Sign In".';
                    }
                    if (errorAlert && errorMsg) {
                        errorMsg.textContent = displayError;
                        errorAlert.classList.remove('hidden');
                    }
                    this.showToast(displayError, 'error');
                } finally {
                    if (submitLabel) submitLabel.textContent = origText;
                    if (submitBtn) submitBtn.disabled = false;
                }
            });
        }

        const btnCloseConfirmed = document.getElementById('btn-close-email-confirmed');
        if (btnCloseConfirmed) {
            btnCloseConfirmed.addEventListener('click', () => {
                const modal = document.getElementById('modal-email-confirmed');
                if (modal) modal.classList.add('hidden');
            });
        }

        const speechHelpBtn = document.getElementById('speech-help-btn');
        if (speechHelpBtn) {
            speechHelpBtn.addEventListener('click', () => this.openVoiceHelpModal());
        }

        // Create Profile Modal Events
        const btnCloseCreateModal = document.getElementById('btn-close-create-modal');
        if (btnCloseCreateModal) {
            btnCloseCreateModal.addEventListener('click', () => this.closeCreateProfileModal());
        }

        const inputPasteText = document.getElementById('input-paste-text');
        if (inputPasteText) {
            inputPasteText.addEventListener('input', () => this.handleTextareaParsePreview());
        }

        const chkAutoGenerate = document.getElementById('chk-auto-generate-on-parse');
        if (chkAutoGenerate) {
            chkAutoGenerate.addEventListener('change', () => this.handleTextareaParsePreview());
        }

        const inputFileUpload = document.getElementById('input-file-upload');
        if (inputFileUpload) {
            inputFileUpload.addEventListener('change', (e) => this.handleFileUpload(e));
        }

        const btnDownloadCSV = document.getElementById('btn-download-csv-template');
        if (btnDownloadCSV) {
            btnDownloadCSV.addEventListener('click', () => this.downloadCSVTemplate());
        }

        const btnAutoGenerate = document.getElementById('btn-auto-generate-details');
        if (btnAutoGenerate) {
            btnAutoGenerate.addEventListener('click', () => this.triggerAutoGenerateDrafts());
        }

        const btnAutoGeneratePictures = document.getElementById('btn-auto-generate-pictures-only');
        if (btnAutoGeneratePictures) {
            btnAutoGeneratePictures.addEventListener('click', () => this.triggerAutoGeneratePicturesOnly());
        }

        const formCreateProfile = document.getElementById('form-create-profile');
        if (formCreateProfile) {
            formCreateProfile.addEventListener('submit', (e) => this.handleSaveNewProfile(e));
        }

        // Detail Modal Events
        const btnCloseDetailModal = document.getElementById('btn-close-detail-modal');
        if (btnCloseDetailModal) {
            btnCloseDetailModal.addEventListener('click', () => this.closeDetailModal());
        }

        const btnModalToggleEdit = document.getElementById('btn-modal-toggle-edit');
        if (btnModalToggleEdit) {
            btnModalToggleEdit.addEventListener('click', () => this.toggleModalEditMode());
        }

        const btnModalCancelEdit = document.getElementById('btn-modal-cancel-edit');
        if (btnModalCancelEdit) {
            btnModalCancelEdit.addEventListener('click', () => this.closeModalEditMode());
        }

        const btnModalSaveEdit = document.getElementById('btn-modal-save-edit');
        if (btnModalSaveEdit) {
            btnModalSaveEdit.addEventListener('click', () => this.saveModalWordEdit());
        }

        const btnModalAutoPick = document.getElementById('btn-modal-auto-pick-image');
        if (btnModalAutoPick) {
            btnModalAutoPick.addEventListener('click', () => this.autoPickModalEditImage());
        }

        const btnModalClearImage = document.getElementById('btn-modal-clear-image');
        if (btnModalClearImage) {
            btnModalClearImage.addEventListener('click', () => this.clearModalEditImage());
        }

        const inputModalEditImage = document.getElementById('input-modal-edit-image');
        if (inputModalEditImage) {
            inputModalEditImage.addEventListener('input', () => this.updateModalEditImagePreview());
        }

        // Image Picker Modal Search & Category Filter Listeners
        const inputImageSearch = document.getElementById('input-image-picker-search');
        if (inputImageSearch) {
            inputImageSearch.addEventListener('input', (e) => {
                this.renderImagePickerGallery(e.target.value, this.imagePickerActiveCategory || 'all');
            });
        }

        const categoryChips = document.querySelectorAll('#image-picker-category-bar .category-chip');
        categoryChips.forEach(chip => {
            chip.addEventListener('click', () => {
                categoryChips.forEach(c => {
                    c.className = 'category-chip px-3 py-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800 font-semibold shrink-0 transition-all';
                });
                chip.className = 'category-chip px-3 py-1.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 font-semibold shrink-0 transition-all';
                this.imagePickerActiveCategory = chip.dataset.category || 'all';
                const currentQuery = (document.getElementById('input-image-picker-search') || {}).value || '';
                this.renderImagePickerGallery(currentQuery, this.imagePickerActiveCategory);
            });
        });

        const btnModalPrevWord = document.getElementById('btn-modal-prev-word');
        if (btnModalPrevWord) {
            btnModalPrevWord.addEventListener('click', () => this.navigateDetailModal(-1));
        }

        const btnModalNextWord = document.getElementById('btn-modal-next-word');
        if (btnModalNextWord) {
            btnModalNextWord.addEventListener('click', () => this.navigateDetailModal(1));
        }

        // Keyboard Shortcuts
        document.addEventListener('keydown', (e) => {
            if (this.modalDetail && !this.modalDetail.classList.contains('hidden')) {
                if (e.key === 'ArrowLeft') this.navigateDetailModal(-1);
                if (e.key === 'ArrowRight') this.navigateDetailModal(1);
                if (e.key === 'Escape') this.closeDetailModal();
                if (e.key === ' ') {
                    e.preventDefault();
                    this.playCurrentModalAudio();
                }
            } else if (this.currentView === 'study-mode') {
                if (e.key === ' ') {
                    e.preventDefault();
                    this.toggleStudyCardFlip();
                }
                if (e.key === 'ArrowLeft') this.navigateStudyCard(-1);
                if (e.key === 'ArrowRight') this.navigateStudyCard(1);
            } else if (this.currentView === 'dictation-mode') {
                if (e.key === ' ') {
                    e.preventDefault();
                    this.playDictationCurrentWord();
                }
                if (e.key === 'f' || e.key === 'F') {
                    this.toggleDictationFlip();
                }
                if (e.key === 'ArrowLeft') this.navigateDictation(-1);
                if (e.key === 'ArrowRight') this.navigateDictation(1);
                if (e.key === 'Escape') this.exitDictationMode();
            }
        });
    }

    // ==========================================
    // PWA & Network Connectivity Handlers
    // ==========================================
    initPWAAndNetworkListeners() {
        // Register Service Worker
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(reg => {
                        console.log('Cantonese Learner Service Worker registered, scope:', reg.scope);
                    })
                    .catch(err => {
                        console.warn('Service Worker registration failed:', err);
                    });
            });
        }

        // Catch PWA Install Prompt
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPwaPrompt = e;
            const btnInstall = document.getElementById('btn-install-pwa');
            if (btnInstall) {
                btnInstall.classList.remove('hidden');
                btnInstall.classList.add('flex');
            }
        });

        window.addEventListener('appinstalled', () => {
            this.deferredPwaPrompt = null;
            const btnInstall = document.getElementById('btn-install-pwa');
            if (btnInstall) btnInstall.classList.add('hidden');
            this.showToast('Cantonese Learner installed successfully! 📱🇭🇰', 'success');
        });

        // Network Status Event Listeners
        const updateNetworkBanner = () => {
            const banner = document.getElementById('banner-offline-status');
            if (!banner) return;
            if (navigator.onLine) {
                banner.classList.add('hidden');
            } else {
                banner.classList.remove('hidden');
            }
        };

        window.addEventListener('online', () => {
            updateNetworkBanner();
            this.showToast('You are back online! 🟢', 'success');
        });

        window.addEventListener('offline', () => {
            updateNetworkBanner();
            this.showToast('Working offline. Cached flashcards are available! 📡', 'warning');
        });

        // Initial offline check
        updateNetworkBanner();
    }

    async promptPwaInstall() {
        if (!this.deferredPwaPrompt) {
            this.showToast('App is already installed or install prompt unavailable in this browser.', 'info');
            return;
        }
        this.deferredPwaPrompt.prompt();
        const { outcome } = await this.deferredPwaPrompt.userChoice;
        if (outcome === 'accepted') {
            console.log('User accepted PWA install prompt');
        } else {
            console.log('User dismissed PWA install prompt');
        }
        this.deferredPwaPrompt = null;
        const btnInstall = document.getElementById('btn-install-pwa');
        if (btnInstall) btnInstall.classList.add('hidden');
    }

    // ==========================================
    // Universal Audio Speed Controller
    // ==========================================
    cycleAudioSpeed() {
        const speeds = [0.75, 0.9, 1.1];
        const currentRate = this.speechEngine ? this.speechEngine.getSpeechRate() : 0.9;
        let nextIndex = speeds.findIndex(s => Math.abs(s - currentRate) < 0.05) + 1;
        if (nextIndex >= speeds.length || nextIndex < 0) nextIndex = 0;
        const newSpeed = speeds[nextIndex];

        if (this.speechEngine) {
            this.speechEngine.setSpeechRate(newSpeed);
        }
        this.updateAudioSpeedUI();

        const labelMap = { 0.75: 'Slow (0.75x) - Ideal for tones', 0.9: 'Normal (0.9x)', 1.1: 'Fast (1.1x) - Conversational' };
        this.showToast(`Audio speed set to ${labelMap[newSpeed] || newSpeed + 'x'}`, 'info');
    }

    updateAudioSpeedUI() {
        const rate = this.speechEngine ? this.speechEngine.getSpeechRate() : 0.9;
        const labelEl = document.getElementById('label-audio-speed');
        if (labelEl) {
            labelEl.textContent = `${rate}x`;
        }
    }

    switchView(targetView, params = {}) {
        this.currentView = targetView;
        
        this.viewDashboard.classList.add('hidden');
        this.viewProfileDetail.classList.add('hidden');
        this.viewStudyMode.classList.add('hidden');
        this.viewQuizMode.classList.add('hidden');
        if (this.viewDictationMode) this.viewDictationMode.classList.add('hidden');
        if (this.viewToneQuiz) this.viewToneQuiz.classList.add('hidden');
        if (this.viewScenarios) this.viewScenarios.classList.add('hidden');
                if (this.viewSentenceBuilder) this.viewSentenceBuilder.classList.add('hidden');
        if (this.viewAdminPortal) this.viewAdminPortal.classList.add('hidden');
        if (this.viewPrintSheet) this.viewPrintSheet.classList.add('hidden');
        if (this.viewReading) this.viewReading.classList.add('hidden');
        if (targetView !== 'reading') {
            this.stopReadingAudio();
        }

        // Stop dictation auto-play and hands-free voice if leaving dictation view
        if (targetView !== 'dictation-mode') {
            if (this.dictationState && this.dictationState.isAutoPlaying) {
                this.stopDictationAutoPlay();
            }
            this.stopDictationHandsFree();
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (targetView === 'dashboard') {
            this.renderDashboard();
            this.viewDashboard.classList.remove('hidden');
        } else if (targetView === 'admin-portal') {
            const user = AuthManager.currentUser;
            const role = AuthManager.resolveUserRole(user);
            if (role !== 'admin' && role !== 'root') {
                this.showToast('⛔ Access Denied: Admin privileges required.', 'error');
                this.switchView('dashboard');
                return;
            }
            if (this.viewAdminPortal) {
                this.viewAdminPortal.classList.remove('hidden');
                this.loadAdminData();
            }
        } else if (targetView === 'profile-detail') {
            this.activeProfile = StorageManager.getProfileById(params.profileId);
            if (this.activeProfile) {
                this.renderProfileDetail();
                this.viewProfileDetail.classList.remove('hidden');
            } else {
                this.switchView('dashboard');
            }
        } else if (targetView === 'study-mode') {
            this.activeProfile = StorageManager.getProfileById(params.profileId);
            if (this.activeProfile && this.activeProfile.items.length > 0) {
                this.initStudyMode();
                this.viewStudyMode.classList.remove('hidden');
            } else {
                this.showToast('Profile has no vocabulary items to study.', 'warning');
                this.switchView('profile-detail', { profileId: params.profileId });
            }
        } else if (targetView === 'quiz-mode') {
            this.activeProfile = StorageManager.getProfileById(params.profileId);
            if (this.activeProfile && this.activeProfile.items.length >= 2) {
                this.initQuizMode();
                this.viewQuizMode.classList.remove('hidden');
            } else {
                this.showToast('Need at least 2 vocabulary items to generate a quiz.', 'warning');
                this.switchView('profile-detail', { profileId: params.profileId });
            }
        } else if (targetView === 'dictation-mode') {
            this.activeProfile = StorageManager.getProfileById(params.profileId) || this.activeProfile;
            if (params.viewResult && this.dictationState && this.dictationState.isFinished) {
                this.renderDictationCard();
                if (this.viewDictationMode) this.viewDictationMode.classList.remove('hidden');
            } else if (params.isResume) {
                if (this.viewDictationMode) this.viewDictationMode.classList.remove('hidden');
            } else if (this.activeProfile && this.activeProfile.items.length > 0) {
                this.initDictationMode(params.scope || this.dictationState.filterScope || 'all');
                if (this.viewDictationMode) this.viewDictationMode.classList.remove('hidden');
            } else {
                this.showToast('Profile has no vocabulary items for dictation.', 'warning');
                this.switchView('profile-detail', { profileId: params.profileId });
            }
        } else if (targetView === 'tone-quiz') {
            this.initToneQuizMode();
            if (this.viewToneQuiz) this.viewToneQuiz.classList.remove('hidden');
        } else if (targetView === 'scenarios') {
            this.initScenariosMode();
            if (this.viewScenarios) this.viewScenarios.classList.remove('hidden');
                } else if (targetView === 'sentence-builder') {
            this.initSentenceBuilderMode();
            if (this.viewSentenceBuilder) this.viewSentenceBuilder.classList.remove('hidden');
        } else if (targetView === 'reading') {
            this.initReadingMode(params.chapterId);
            if (this.viewReading) this.viewReading.classList.remove('hidden');
        }
    }

    updateSpeechBannerStatus(isAvailable, voiceObj) {
        if (!this.speechWarningBanner) return;
        
        const voiceNameElem = document.getElementById('speech-voice-name');
        if (isAvailable) {
            this.speechWarningBanner.className = 'bg-emerald-950/80 border-b border-emerald-500/30 text-emerald-300 px-4 py-2.5 text-xs sm:text-sm flex items-center justify-between shadow-sm backdrop-blur-md';
            if (voiceNameElem) {
                voiceNameElem.innerHTML = `<span class="inline-flex items-center gap-1.5 font-medium"><svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Audio Ready: ${voiceObj ? voiceObj.name : 'Cantonese (zh-HK)'}</span>`;
            }
        } else {
            this.speechWarningBanner.className = 'bg-amber-950/90 border-b border-amber-500/40 text-amber-200 px-4 py-2.5 text-xs sm:text-sm flex items-center justify-between shadow-sm backdrop-blur-md';
            if (voiceNameElem) {
                voiceNameElem.innerHTML = `<span class="inline-flex items-center gap-1.5 font-medium text-amber-300"><svg class="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg> Cantonese (zh-HK) Voice Not Found</span> <span class="hidden md:inline text-amber-200/80">Speech synthesis will use default audio fallback.</span>`;
            }
        }
    }

    filterDashboardCategory(category, buttonElem) {
        this.dashCategoryFilter = category;
        const catBtns = document.querySelectorAll('.dash-cat-btn');
        catBtns.forEach(btn => {
            btn.className = 'dash-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-xl text-slate-400 hover:text-slate-200 transition-all';
        });
        if (buttonElem) {
            buttonElem.className = 'dash-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-sky-500/20 text-sky-300 border border-sky-500/30 transition-all';
        }
        this.renderDashboard();
    }

    handleDashboardSearch(query) {
        this.dashSearchQuery = query.toLowerCase().trim();
        this.renderDashboard();
    }

    renderDashboard() {
        const profiles = StorageManager.getProfiles();

        const totalProfiles = profiles.length;
        let totalWords = 0;
        let totalMastered = 0;

        let allItems = [];
        profiles.forEach(p => {
            totalWords += p.items.length;
            totalMastered += p.items.filter(i => i.mastered).length;
            allItems.push(...p.items);
        });

        document.getElementById('stat-total-profiles').textContent = totalProfiles;
        document.getElementById('stat-total-words').textContent = totalWords;
        document.getElementById('stat-total-mastered').textContent = totalMastered;
        document.getElementById('stat-mastery-rate').textContent = totalWords > 0 ? Math.round((totalMastered / totalWords) * 100) + '%' : '0%';

        const srsStats = SRSEngine.getBoxStats(allItems);
        const box1Elem = document.getElementById('srs-box1-count');
        const box24Elem = document.getElementById('srs-box24-count');
        const box5Elem = document.getElementById('srs-box5-count');
        const dueElem = document.getElementById('srs-due-badge');

        if (box1Elem) box1Elem.textContent = srsStats.box1;
        if (box24Elem) box24Elem.textContent = srsStats.box2 + srsStats.box3 + srsStats.box4;
        if (box5Elem) box5Elem.textContent = srsStats.box5;
        if (dueElem) dueElem.textContent = `${srsStats.due} Due Today`;

        // Render Daily Learning Target Widget
        this.renderDailyTargetWidget();

        const gridContainer = document.getElementById('dashboard-profiles-grid');
        gridContainer.innerHTML = '';

        let filteredProfiles = [...profiles];

        if (this.dashCategoryFilter && this.dashCategoryFilter !== 'all') {
            const catLower = this.dashCategoryFilter.toLowerCase();
            filteredProfiles = filteredProfiles.filter(p => (p.category || '').toLowerCase().includes(catLower));
        }

        if (this.dashSearchQuery) {
            const q = this.dashSearchQuery;
            filteredProfiles = filteredProfiles.filter(p => 
                p.name.toLowerCase().includes(q) ||
                (p.description && p.description.toLowerCase().includes(q)) ||
                (p.category && p.category.toLowerCase().includes(q)) ||
                (p.author && p.author.toLowerCase().includes(q)) ||
                p.items.some(i => i.word.toLowerCase().includes(q) || i.jyutping.toLowerCase().includes(q) || i.meaning.toLowerCase().includes(q))
            );
        }

        if (filteredProfiles.length === 0) {
            gridContainer.innerHTML = `
                <div class="col-span-full text-center py-16 px-4 glass-card rounded-2xl border border-slate-700/50">
                    <div class="w-16 h-16 bg-slate-800 text-sky-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                    </div>
                    <h3 class="text-xl font-bold text-slate-100 mb-2">No Community Decks Found</h3>
                    <p class="text-slate-400 max-w-md mx-auto mb-6 text-sm">No decks match your filter or search query. Try adjusting your search keywords!</p>
                    <div class="flex items-center justify-center gap-3">
                        <button onclick="window.UIManager.openCreateProfileModal()" class="px-5 py-2.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-medium text-sm rounded-xl shadow-lg shadow-sky-500/20 transition-all">Create New Profile</button>
                    </div>
                </div>
            `;
            return;
        }

        filteredProfiles.forEach(p => {
            const masteredCount = p.items.filter(i => i.mastered).length;
            const pct = p.items.length > 0 ? Math.round((masteredCount / p.items.length) * 100) : 0;

            const card = document.createElement('div');
            card.className = 'glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between relative group cursor-pointer border border-slate-800';
            card.innerHTML = `
                <div>
                    <div class="flex items-start justify-between gap-3 mb-3">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            ${p.featured ? '<span class="px-2.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-[11px] font-bold flex items-center gap-1">⭐ Featured</span>' : ''}
                            <span class="px-2.5 py-0.5 bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-full text-[11px] font-semibold uppercase tracking-wider">${this.escapeHTML(p.category || 'General')}</span>
                            <span class="px-2 py-0.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full text-[11px] font-semibold">${this.escapeHTML(p.difficulty || 'Beginner')}</span>
                        </div>
                        <div class="flex items-center gap-1 opacity-90 group-hover:opacity-100 transition-opacity">
                            <button onclick="event.stopPropagation(); window.UIManager.likeProfile('${p.id}')" title="Upvote Community Deck" class="px-2.5 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg text-xs font-bold transition-all flex items-center gap-1">
                                👍 ${p.likes || 0}
                            </button>
                            <button onclick="event.stopPropagation(); window.UIManager.exportProfileJSON('${p.id}')" title="Export Profile as JSON" class="p-1.5 text-slate-400 hover:text-sky-400 hover:bg-slate-800 rounded-lg transition-all">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                            </button>
                            <button onclick="event.stopPropagation(); window.UIManager.deleteProfileConfirm('${p.id}')" title="Delete Profile" class="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-all">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                        </div>
                    </div>
                    <h3 class="text-xl font-bold text-slate-100 group-hover:text-sky-300 transition-colors mb-1 font-cantonese">${this.escapeHTML(p.name)}</h3>
                    <div class="text-[11px] text-slate-400 mb-2 flex items-center gap-1.5">
                        <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                        <span>Created by <strong class="text-slate-300 font-medium">${this.escapeHTML(p.author || 'Cantonese Community')}</strong></span>
                    </div>
                    <p class="text-slate-400 text-xs line-clamp-2 mb-4 leading-relaxed">${this.escapeHTML(p.description || 'No description provided.')}</p>
                </div>

                <div>
                    <div class="mb-4">
                        <div class="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                            <span>${p.items.length} Vocabulary Terms</span>
                            <span class="text-emerald-400 font-medium">${masteredCount} Mastered (${pct}%)</span>
                        </div>
                        <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-700/50">
                            <div class="bg-gradient-to-r from-sky-400 to-emerald-400 h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
                        <button onclick="event.stopPropagation(); window.UIManager.switchView('study-mode', { profileId: '${p.id}' })" class="px-3 py-2 bg-slate-800/80 hover:bg-slate-700 text-sky-300 font-medium text-xs rounded-xl flex items-center justify-center gap-1.5 border border-slate-700 transition-all">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            3D Study
                        </button>
                        <button onclick="event.stopPropagation(); window.UIManager.switchView('quiz-mode', { profileId: '${p.id}' })" class="px-3 py-2 bg-slate-800/80 hover:bg-slate-700 text-emerald-300 font-medium text-xs rounded-xl flex items-center justify-center gap-1.5 border border-slate-700 transition-all">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            Take Quiz
                        </button>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => {
                this.switchView('profile-detail', { profileId: p.id });
            });

            gridContainer.appendChild(card);
        });
    }

    renderProfileDetail() {
        if (!this.activeProfile) return;

        const p = this.activeProfile;

        document.getElementById('profile-detail-title').textContent = p.name;
        document.getElementById('profile-detail-category').textContent = p.category || 'General';
        document.getElementById('profile-detail-desc').textContent = p.description || 'Vocabulary list detail view.';

        const btnStudy = document.getElementById('btn-profile-study');
        if (btnStudy) {
            btnStudy.onclick = () => this.switchView('study-mode', { profileId: p.id });
        }

        const btnQuiz = document.getElementById('btn-profile-quiz');
        if (btnQuiz) {
            btnQuiz.onclick = () => this.switchView('quiz-mode', { profileId: p.id });
        }

        const btnExport = document.getElementById('btn-profile-export');
        if (btnExport) {
            btnExport.onclick = () => this.exportProfileJSON(p.id);
        }

        const inputSearch = document.getElementById('profile-search-input');
        if (inputSearch) {
            inputSearch.value = this.searchQuery;
            inputSearch.oninput = (e) => {
                this.searchQuery = e.target.value;
                this.renderFilteredFlashcards();
            };
        }

        const filterTabs = document.querySelectorAll('.filter-tab-btn');
        filterTabs.forEach(tab => {
            tab.onclick = () => {
                filterTabs.forEach(t => t.className = 'filter-tab-btn px-4 py-2 text-xs font-semibold rounded-xl text-slate-400 hover:text-slate-200 transition-all');
                tab.className = 'filter-tab-btn px-4 py-2 text-xs font-semibold rounded-xl bg-sky-500/20 text-sky-300 border border-sky-500/30 transition-all';
                this.filterTab = tab.dataset.filter;
                this.renderFilteredFlashcards();
            };
        });

        this.updateDictationButtonsVisibility();
        this.renderFilteredFlashcards();
    }

    renderFilteredFlashcards() {
        if (!this.activeProfile) return;

        const container = document.getElementById('flashcards-grid');
        container.innerHTML = '';

        const masteredSet = new Set(StorageManager.userProgress.masteredItemIds || []);
        const favSet = new Set(StorageManager.userProgress.favoriteItemIds || []);

        let items = this.activeProfile.items.map(i => ({
            ...i,
            mastered: masteredSet.has(i.id),
            favorite: favSet.has(i.id)
        }));

        if (this.filterTab === 'learning') {
            items = items.filter(i => !i.mastered);
        } else if (this.filterTab === 'mastered') {
            items = items.filter(i => i.mastered);
        } else if (this.filterTab === 'favorites') {
            items = items.filter(i => i.favorite);
        }

        if (this.searchQuery.trim()) {
            const q = this.searchQuery.toLowerCase().trim();
            items = items.filter(i => 
                i.word.toLowerCase().includes(q) ||
                i.jyutping.toLowerCase().includes(q) ||
                i.meaning.toLowerCase().includes(q) ||
                (i.meaning_zh && i.meaning_zh.toLowerCase().includes(q)) ||
                (i.example && i.example.toLowerCase().includes(q))
            );
        }

        document.getElementById('flashcard-count-badge').textContent = `${items.length} of ${this.activeProfile.items.length} words`;

        if (items.length === 0) {
            container.innerHTML = `
                <div class="col-span-full py-12 text-center glass-card rounded-2xl border border-slate-800">
                    <p class="text-slate-400 text-sm">No vocabulary words match your filter criteria.</p>
                </div>
            `;
            return;
        }

        items.forEach((item, index) => {
            const realIndex = this.activeProfile.items.findIndex(orig => orig.id === item.id);

            const imageMarkup = item.image ? `
                <div class="w-full h-36 rounded-xl overflow-hidden mb-3 bg-slate-900 border border-slate-800/80 shadow-md">
                    <img src="${this.escapeHTML(item.image)}" alt="${this.escapeHTML(item.word)}" class="w-full h-full object-cover" onerror="this.parentElement.style.display='none'">
                </div>
            ` : '';

            const card = document.createElement('div');
            card.className = 'glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between border border-slate-800/80 relative group cursor-pointer';
            card.innerHTML = `
                <div>
                    ${imageMarkup}
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <button onclick="event.stopPropagation(); window.UIManager.toggleMastered('${item.id}')" title="Toggle Mastered Status" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-all ${item.mastered ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'}">
                            ${item.mastered ? '✓ Mastered' : 'Learning'}
                        </button>
                        <div class="flex items-center gap-1">
                            <button id="btn-audio-word-${item.id}" onclick="event.stopPropagation(); window.UIManager.playAudioText('${this.escapeQuotes(item.word)}', 'btn-audio-word-${item.id}')" title="Play Audio (Cantonese zh-HK)" class="p-2 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/20 transition-all flex items-center justify-center">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>
                            </button>
                            <button onclick="event.stopPropagation(); window.UIManager.toggleFavorite('${item.id}')" title="Favorite" class="p-2 text-slate-500 hover:text-amber-400 rounded-xl transition-all">
                                <svg class="w-4 h-4 ${item.favorite ? 'text-amber-400 fill-amber-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
                            </button>
                        </div>
                    </div>

                    <div class="mb-1">
                        <h4 class="text-3xl font-extrabold text-slate-100 font-cantonese tracking-wide group-hover:text-sky-300 transition-colors">${this.escapeHTML(item.word)}</h4>
                    </div>

                    <div class="mb-3">
                        <span class="inline-flex flex-wrap items-center gap-1.5 text-xs font-mono font-semibold">${this.formatJyutping(item.jyutping)}</span>
                    </div>

                    <div class="space-y-1 mb-3">
                        <p class="text-sky-300 text-xs font-bold font-cantonese truncate">🇨🇳 中文: ${this.escapeHTML(item.meaning_zh || item.word)}</p>
                        <p class="text-slate-300 text-xs font-medium truncate">🇬🇧 EN: ${this.escapeHTML(item.meaning)}</p>
                    </div>
                </div>

                <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span class="truncate max-w-[180px] italic font-cantonese opacity-80">${this.escapeHTML(item.example || '')}</span>
                    <span class="text-sky-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
                        Details →
                    </span>
                </div>
            `;

            card.onclick = () => this.openDetailModal(realIndex);
            container.appendChild(card);
        });
    }

    openDetailModal(index) {
        if (!this.activeProfile || index < 0 || index >= this.activeProfile.items.length) return;

        this.activeWordIndex = index;
        const item = this.activeProfile.items[index];

        document.getElementById('modal-word').textContent = item.word;
        const modalJyutpingEl = document.getElementById('modal-jyutping');
        if (modalJyutpingEl) {
            modalJyutpingEl.innerHTML = this.formatJyutping(item.jyutping);
        }

        const masteredSet = new Set(StorageManager.userProgress.masteredItemIds || []);
        const favSet = new Set(StorageManager.userProgress.favoriteItemIds || []);
        const isMastered = masteredSet.has(item.id);
        const isFavorite = favSet.has(item.id);

        const btnModalMastered = document.getElementById('modal-btn-toggle-mastered');
        if (btnModalMastered) {
            if (isMastered) {
                btnModalMastered.className = 'px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm';
                btnModalMastered.innerHTML = '✓ Mastered';
            } else {
                btnModalMastered.className = 'px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800 hover:text-slate-200 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5';
                btnModalMastered.innerHTML = 'Mark as Mastered';
            }
            btnModalMastered.onclick = (e) => {
                e.stopPropagation();
                this.toggleMastered(item.id);
                this.openDetailModal(this.activeWordIndex);
                if (this.currentView === 'profile-detail') this.renderProfileDetail();
            };
        }

        const btnModalFav = document.getElementById('modal-btn-toggle-favorite');
        if (btnModalFav) {
            if (isFavorite) {
                btnModalFav.className = 'px-3 py-1.5 bg-amber-500/20 text-amber-400 border border-amber-500/40 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm';
                btnModalFav.innerHTML = '⭐ Favorite';
            } else {
                btnModalFav.className = 'px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800 hover:text-slate-200 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5';
                btnModalFav.innerHTML = '☆ Add to Favorites';
            }
            btnModalFav.onclick = (e) => {
                e.stopPropagation();
                this.toggleFavorite(item.id);
                this.openDetailModal(this.activeWordIndex);
                if (this.currentView === 'profile-detail') this.renderProfileDetail();
            };
        }
        
        const meaningZhElem = document.getElementById('modal-meaning-zh');
        if (meaningZhElem) meaningZhElem.textContent = item.meaning_zh || item.word;

        const meaningEnElem = document.getElementById('modal-meaning-en');
        if (meaningEnElem) meaningEnElem.textContent = item.meaning || 'Meaning translation';

        // Image Handling
        const imgContainer = document.getElementById('modal-image-container');
        const imgElem = document.getElementById('modal-image');
        if (item.image && imgContainer && imgElem) {
            imgElem.onload = () => {
                if (imgContainer) imgContainer.classList.remove('hidden');
            };
            imgElem.onerror = () => {
                if (imgContainer) imgContainer.classList.add('hidden');
            };
            imgElem.src = item.image;
            if (imgElem.complete && imgElem.naturalWidth > 0) {
                imgContainer.classList.remove('hidden');
            } else if (imgElem.complete && imgElem.naturalWidth === 0) {
                imgContainer.classList.add('hidden');
            }
        } else if (imgContainer) {
            imgContainer.classList.add('hidden');
        }

        document.getElementById('modal-example').textContent = item.example || 'No example sentence provided.';
        document.getElementById('modal-example-meaning').textContent = item.example_meaning || '';

        const btnAudioWord = document.getElementById('modal-btn-audio-word');
        if (btnAudioWord) {
            btnAudioWord.onclick = () => this.playAudioText(item.word, 'modal-btn-audio-word');
        }

        const btnAudioExample = document.getElementById('modal-btn-audio-example');
        if (btnAudioExample && item.example) {
            btnAudioExample.onclick = () => this.playAudioText(item.example, 'modal-btn-audio-example');
        }

        document.getElementById('modal-word-counter').textContent = `${index + 1} of ${this.activeProfile.items.length}`;

        this.closeModalEditMode();
        this.renderCommunitySentences(item.id, item.word);
        this.modalDetail.classList.remove('hidden');
    }

    toggleModalEditMode() {
        const editContainer = document.getElementById('modal-edit-container');
        if (editContainer && !editContainer.classList.contains('hidden')) {
            this.closeModalEditMode();
        } else {
            this.openModalEditMode();
        }
    }

    openModalEditMode() {
        if (!this.activeProfile || this.activeWordIndex < 0 || this.activeWordIndex >= this.activeProfile.items.length) return;
        const item = this.activeProfile.items[this.activeWordIndex];

        const viewContainer = document.getElementById('modal-view-container');
        const editContainer = document.getElementById('modal-edit-container');
        const toggleBtn = document.getElementById('btn-modal-toggle-edit');

        if (viewContainer) viewContainer.classList.add('hidden');
        if (editContainer) editContainer.classList.remove('hidden');
        if (toggleBtn) {
            toggleBtn.innerHTML = '👁️ View Mode';
            toggleBtn.classList.replace('text-sky-400', 'text-amber-400');
        }

        // Populate edit input fields
        const inputWord = document.getElementById('input-modal-edit-word');
        if (inputWord) inputWord.value = item.word || '';

        const inputJyutping = document.getElementById('input-modal-edit-jyutping');
        if (inputJyutping) inputJyutping.value = item.jyutping || '';

        const inputMeaningZh = document.getElementById('input-modal-edit-meaning-zh');
        if (inputMeaningZh) inputMeaningZh.value = item.meaning_zh || item.word || '';

        const inputMeaningEn = document.getElementById('input-modal-edit-meaning-en');
        if (inputMeaningEn) inputMeaningEn.value = item.meaning || '';

        const inputImage = document.getElementById('input-modal-edit-image');
        if (inputImage) inputImage.value = item.image || '';

        const inputExample = document.getElementById('input-modal-edit-example');
        if (inputExample) inputExample.value = item.example || '';

        const inputExampleMeaning = document.getElementById('input-modal-edit-example-meaning');
        if (inputExampleMeaning) inputExampleMeaning.value = item.example_meaning || '';

        this.updateModalEditImagePreview();
    }

    closeModalEditMode() {
        const viewContainer = document.getElementById('modal-view-container');
        const editContainer = document.getElementById('modal-edit-container');
        const toggleBtn = document.getElementById('btn-modal-toggle-edit');

        if (viewContainer) viewContainer.classList.remove('hidden');
        if (editContainer) editContainer.classList.add('hidden');
        if (toggleBtn) {
            toggleBtn.innerHTML = '✏️ Edit Word / Picture';
            toggleBtn.classList.replace('text-amber-400', 'text-sky-400');
        }
    }

    updateModalEditImagePreview() {
        const imgInput = document.getElementById('input-modal-edit-image');
        const previewImg = document.getElementById('modal-edit-image-preview');
        const noImgText = document.getElementById('modal-edit-no-image-text');
        const url = imgInput ? imgInput.value.trim() : '';

        if (url && previewImg && noImgText) {
            previewImg.onload = () => {
                previewImg.classList.remove('hidden');
                noImgText.classList.add('hidden');
            };
            previewImg.onerror = () => {
                previewImg.classList.add('hidden');
                noImgText.classList.remove('hidden');
            };
            previewImg.src = url;
            if (previewImg.complete && previewImg.naturalWidth > 0) {
                previewImg.classList.remove('hidden');
                noImgText.classList.add('hidden');
            }
        } else if (previewImg && noImgText) {
            previewImg.classList.add('hidden');
            noImgText.classList.remove('hidden');
        }
    }

    autoPickModalEditImage() {
        const inputWord = document.getElementById('input-modal-edit-word');
        const inputEn = document.getElementById('input-modal-edit-meaning-en');
        const inputZh = document.getElementById('input-modal-edit-meaning-zh');
        
        const word = inputWord ? inputWord.value.trim() : '';
        const meaning = (inputEn ? inputEn.value.trim() : '') || (inputZh ? inputZh.value.trim() : '');

        if (!word) {
            this.showToast('Please enter a Cantonese word first.', 'warning');
            return;
        }

        const pickedUrl = CantoneseDictionary.getTopicImage(word, meaning);
        const imgInput = document.getElementById('input-modal-edit-image');
        if (imgInput) {
            imgInput.value = pickedUrl;
            this.updateModalEditImagePreview();
            this.showToast('🪄 Image suggested based on Cantonese topic!', 'info');
        }
    }

    clearModalEditImage() {
        const imgInput = document.getElementById('input-modal-edit-image');
        if (imgInput) {
            imgInput.value = '';
            this.updateModalEditImagePreview();
            this.showToast('Picture removed from this word.', 'info');
        }
    }

    saveModalWordEdit() {
        if (!this.activeProfile || this.activeWordIndex < 0 || this.activeWordIndex >= this.activeProfile.items.length) return;
        const item = this.activeProfile.items[this.activeWordIndex];

        const word = (document.getElementById('input-modal-edit-word') || {}).value || '';
        const jyutping = (document.getElementById('input-modal-edit-jyutping') || {}).value || '';
        const meaningZh = (document.getElementById('input-modal-edit-meaning-zh') || {}).value || '';
        const meaningEn = (document.getElementById('input-modal-edit-meaning-en') || {}).value || '';
        const image = (document.getElementById('input-modal-edit-image') || {}).value || '';
        const example = (document.getElementById('input-modal-edit-example') || {}).value || '';
        const exampleMeaning = (document.getElementById('input-modal-edit-example-meaning') || {}).value || '';

        if (!word.trim()) {
            this.showToast('Cantonese word cannot be empty.', 'warning');
            return;
        }

        item.word = word.trim();
        item.jyutping = jyutping.trim() || CantoneseDictionary.getJyutping(item.word);
        item.meaning_zh = meaningZh.trim();
        item.meaning = meaningEn.trim();
        item.image = image.trim();
        item.example = example.trim();
        item.example_meaning = exampleMeaning.trim();

        // Persist update in profile & cloud database
        StorageManager.updateProfile(this.activeProfile);
        this.showToast(`Saved changes for "${item.word}"! 🎉`, 'success');

        this.closeModalEditMode();
        this.openDetailModal(this.activeWordIndex);

        if (this.currentView === 'profile-detail') {
            this.renderProfileDetail();
        }
    }

    openImagePickerModal(context = 'edit-modal', initialQuery = '') {
        this.imagePickerContext = context;
        let defaultQuery = initialQuery;

        if (!defaultQuery) {
            if (context === 'edit-modal') {
                const word = (document.getElementById('input-modal-edit-word') || {}).value || '';
                const meaningEn = (document.getElementById('input-modal-edit-meaning-en') || {}).value || '';
                defaultQuery = word || meaningEn;
            } else if (typeof context === 'string' && context.startsWith('draft-item-')) {
                const idx = parseInt(context.replace('draft-item-', ''), 10);
                if (this.draftParsedItems[idx]) {
                    defaultQuery = this.draftParsedItems[idx].word || this.draftParsedItems[idx].meaning;
                }
            }
        }

        const inputSearch = document.getElementById('input-image-picker-search');
        if (inputSearch) {
            inputSearch.value = defaultQuery || '';
        }

        this.imagePickerActiveCategory = 'all';
        const categoryChips = document.querySelectorAll('#image-picker-category-bar .category-chip');
        categoryChips.forEach(chip => {
            if (chip.dataset.category === 'all') {
                chip.className = 'category-chip px-3 py-1.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 font-semibold shrink-0 transition-all';
            } else {
                chip.className = 'category-chip px-3 py-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800 font-semibold shrink-0 transition-all';
            }
        });

        this.renderImagePickerGallery(defaultQuery, 'all');

        if (this.modalImagePicker) {
            this.modalImagePicker.classList.remove('hidden');
        }
    }

    closeImagePickerModal() {
        if (this.modalImagePicker) {
            this.modalImagePicker.classList.add('hidden');
        }
    }

    renderImagePickerGallery(query = '', category = 'all') {
        const grid = document.getElementById('image-picker-gallery-grid');
        if (!grid) return;

        grid.innerHTML = '';
        const results = CantoneseDictionary.searchGallery(query, category);

        if (results.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full py-12 text-center text-slate-500 text-xs space-y-2">
                    <p class="text-lg">🔍 No matching pictures found for "${this.escapeHTML(query)}"</p>
                    <p class="text-[11px] text-slate-400">Try searching a different keyword or paste a direct image URL below.</p>
                </div>
            `;
            return;
        }

        let currentUrl = '';
        if (this.imagePickerContext === 'edit-modal') {
            currentUrl = (document.getElementById('input-modal-edit-image') || {}).value || '';
        }

        results.forEach(img => {
            const isSelected = currentUrl && currentUrl === img.url;
            const card = document.createElement('div');
            card.className = `group relative rounded-2xl overflow-hidden border cursor-pointer transition-all hover:scale-[1.03] bg-slate-900 ${
                isSelected ? 'border-purple-500 ring-2 ring-purple-500/50 shadow-lg shadow-purple-500/20' : 'border-slate-800 hover:border-purple-500/60'
            }`;

            card.innerHTML = `
                <div class="aspect-video w-full bg-slate-950 overflow-hidden relative">
                    <img src="${this.escapeHTML(img.url)}" alt="${this.escapeHTML(img.title)}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" loading="lazy">
                    ${isSelected ? '<span class="absolute top-2 right-2 bg-purple-500 text-white p-1 rounded-full text-[10px] font-bold shadow">✓</span>' : ''}
                </div>
                <div class="p-2 space-y-0.5 bg-slate-900/95">
                    <p class="text-[11px] font-bold text-slate-200 truncate">${this.escapeHTML(img.title)}</p>
                    <span class="inline-block px-1.5 py-0.5 bg-slate-800 text-[9px] font-medium text-slate-400 rounded">${this.escapeHTML(img.category)}</span>
                </div>
            `;

            card.onclick = () => this.selectImageFromPicker(img.url);
            grid.appendChild(card);
        });
    }

    selectImageFromPicker(url) {
        if (!url) return;

        if (this.imagePickerContext === 'edit-modal') {
            const inputImg = document.getElementById('input-modal-edit-image');
            if (inputImg) {
                inputImg.value = url;
                this.updateModalEditImagePreview();
            }
        } else if (typeof this.imagePickerContext === 'string' && this.imagePickerContext.startsWith('draft-item-')) {
            const idx = parseInt(this.imagePickerContext.replace('draft-item-', ''), 10);
            if (this.draftParsedItems[idx]) {
                this.draftParsedItems[idx].image = url;
                this.renderLiveParserTable();
            }
        }

        this.closeImagePickerModal();
        this.showToast('✨ Picture selected & applied successfully!', 'success');
    }

    applyCustomImageUrlFromPicker() {
        const inputCustom = document.getElementById('input-image-picker-custom-url');
        const url = inputCustom ? inputCustom.value.trim() : '';
        if (!url) {
            this.showToast('Please enter a valid image URL.', 'warning');
            return;
        }
        this.selectImageFromPicker(url);
    }

    fixDeckImages() {
        if (!this.activeProfile || !Array.isArray(this.activeProfile.items) || this.activeProfile.items.length === 0) {
            this.showToast('No active deck or items found to upgrade.', 'warning');
            return;
        }

        let upgradedCount = 0;
        this.activeProfile.items.forEach(item => {
            const accurateImg = CantoneseDictionary.getTopicImage(item.word, item.meaning || item.meaning_zh);
            if (accurateImg && accurateImg !== item.image) {
                item.image = accurateImg;
                upgradedCount++;
            }
        });

        StorageManager.updateProfile(this.activeProfile);
        this.renderProfileDetail();

        if (upgradedCount > 0) {
            this.showToast(`✨ Successfully upgraded ${upgradedCount} cards with high-precision photos!`, 'success');
        } else {
            this.showToast('All card pictures in this deck already have high-precision matches! 👍', 'info');
        }
    }

    toggleAddCommunitySentenceForm(show = null) {
        const form = document.getElementById('form-add-community-sentence');
        if (!form) return;
        const isHidden = form.classList.contains('hidden');
        const shouldShow = show !== null ? show : isHidden;

        if (shouldShow) {
            form.classList.remove('hidden');
            const authorInput = document.getElementById('input-cs-author');
            if (authorInput && !authorInput.value.trim() && AuthManager.currentUser) {
                authorInput.value = AuthManager.currentUser.displayName || AuthManager.currentUser.email.split('@')[0];
            }
            const item = this.activeProfile && this.activeProfile.items ? this.activeProfile.items[this.activeWordIndex] : null;
            const jyutpingInput = document.getElementById('input-cs-jyutping');
            if (jyutpingInput && !jyutpingInput.value.trim() && item) {
                jyutpingInput.placeholder = `e.g. ${item.jyutping} ...`;
            }
            const sentenceInput = document.getElementById('input-cs-sentence');
            if (sentenceInput) sentenceInput.focus();
        } else {
            form.classList.add('hidden');
        }
    }

    async renderCommunitySentences(wordId, word) {
        const container = document.getElementById('community-sentences-list');
        if (!container) return;

        container.innerHTML = '<div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-center text-xs text-slate-500">Loading community notes...</div>';

        const sentences = await StorageManager.getCommunitySentences(wordId, word);

        if (!sentences || sentences.length === 0) {
            container.innerHTML = `
                <div class="p-4 bg-slate-950/60 rounded-xl border border-dashed border-slate-800 text-center space-y-2">
                    <p class="text-xs text-slate-400">No community notes or colloquial sentences yet for "${this.escapeHTML(word || 'this word')}".</p>
                    <button onclick="window.UIManager.toggleAddCommunitySentenceForm(true)" class="px-3 py-1 bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-semibold transition-all inline-flex items-center gap-1">
                        <span>✍️</span> Be the first to contribute a colloquial sentence
                    </button>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        sentences.forEach(cs => {
            const row = document.createElement('div');
            row.className = 'p-3.5 bg-slate-950/80 rounded-xl border border-slate-800/90 hover:border-amber-500/30 transition-all space-y-2';
            row.id = `cs-row-${cs.id}`;

            const cleanSentence = this.escapeHTML(cs.sentence);
            const coloredJyutping = cs.jyutping ? this.formatJyutpingWithToneColors(cs.jyutping) : '';
            const safeAuthor = this.escapeHTML(cs.author || 'Anonymous');
            const safeMeaningZh = this.escapeHTML(cs.meaning_zh || '');
            const safeMeaningEn = this.escapeHTML(cs.meaning_en || '');
            const safeNote = this.escapeHTML(cs.cultural_note || '');

            row.innerHTML = `
                <div class="flex items-start justify-between gap-3">
                    <div class="space-y-1 flex-1 min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-base font-extrabold text-slate-100 font-cantonese tracking-wide">${cleanSentence}</span>
                            <button onclick="window.UIManager.playAudioText('${this.escapeQuotes(cs.sentence)}')" class="p-1 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 rounded-lg border border-sky-500/20 transition-all text-xs inline-flex items-center gap-1" title="Listen Audio">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>
                            </button>
                        </div>
                        ${coloredJyutping ? `<div class="text-xs pt-0.5">${coloredJyutping}</div>` : ''}
                        <div class="text-xs text-slate-300">
                            ${safeMeaningZh ? `<span>${safeMeaningZh}</span>` : ''}
                            ${safeMeaningEn ? `<span class="text-slate-400 text-[11px] ml-1">(${safeMeaningEn})</span>` : ''}
                        </div>
                        ${safeNote ? `
                            <div class="text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-md px-2 py-0.5 inline-block mt-1">
                                💡 Context: ${safeNote}
                            </div>
                        ` : ''}
                    </div>

                    <div class="flex flex-col items-end gap-1.5 shrink-0">
                        <button onclick="window.UIManager.likeCommunitySentence('${this.escapeQuotes(cs.id)}', this)" class="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-800 hover:border-amber-500/40 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm">
                            <span>👍</span> <span class="cs-like-count">${cs.likes || 1}</span>
                        </button>
                        <span class="text-[10px] text-slate-500">by ${safeAuthor}</span>
                    </div>
                </div>
            `;
            container.appendChild(row);
        });
    }

    async submitCommunitySentence() {
        const sentenceInput = document.getElementById('input-cs-sentence');
        const jyutpingInput = document.getElementById('input-cs-jyutping');
        const authorInput = document.getElementById('input-cs-author');
        const zhInput = document.getElementById('input-cs-meaning-zh');
        const enInput = document.getElementById('input-cs-meaning-en');
        const noteInput = document.getElementById('input-cs-note');

        const sentence = (sentenceInput ? sentenceInput.value : '').trim();
        if (!sentence || sentence.length < 2) {
            this.showToast('Please enter a Cantonese sentence of at least 2 characters.', 'warning');
            if (sentenceInput) sentenceInput.focus();
            return;
        }

        const item = this.activeProfile && this.activeProfile.items ? this.activeProfile.items[this.activeWordIndex] : null;
        if (!item) {
            this.showToast('No active vocabulary item selected.', 'error');
            return;
        }

        let jyutping = (jyutpingInput ? jyutpingInput.value : '').trim();
        if (!jyutping) {
            try {
                if (typeof ParserEngine !== 'undefined' && ParserEngine.generateJyutping) {
                    jyutping = ParserEngine.generateJyutping(sentence) || '';
                }
            } catch (e) {}
        }

        const author = (authorInput && authorInput.value.trim()) || 
                       (AuthManager.currentUser ? AuthManager.currentUser.displayName : 'Cantonese Explorer');

        const payload = {
            wordId: item.id,
            word: item.word,
            sentence: sentence,
            jyutping: jyutping,
            meaning_zh: (zhInput ? zhInput.value : '').trim(),
            meaning_en: (enInput ? enInput.value : '').trim(),
            cultural_note: (noteInput ? noteInput.value : '').trim(),
            author: author,
            author_id: AuthManager.currentUser ? AuthManager.currentUser.id : null
        };

        const result = await StorageManager.addCommunitySentence(payload);
        if (result) {
            this.showToast('Community sentence submitted successfully! 🎉', 'success');
            if (sentenceInput) sentenceInput.value = '';
            if (jyutpingInput) jyutpingInput.value = '';
            if (zhInput) zhInput.value = '';
            if (enInput) enInput.value = '';
            if (noteInput) noteInput.value = '';
            this.toggleAddCommunitySentenceForm(false);
            this.renderCommunitySentences(item.id, item.word);
        } else {
            this.showToast('Failed to save sentence. Please try again.', 'error');
        }
    }

    async likeCommunitySentence(sentenceId, btnElem) {
        if (!sentenceId) return;
        const newLikes = await StorageManager.likeCommunitySentence(sentenceId);
        if (btnElem) {
            const countElem = btnElem.querySelector('.cs-like-count');
            if (countElem) {
                const current = parseInt(countElem.textContent, 10) || 0;
                countElem.textContent = newLikes !== null ? newLikes : current + 1;
            }
            btnElem.classList.add('scale-105', 'bg-amber-500/20');
            setTimeout(() => {
                btnElem.classList.remove('scale-105', 'bg-amber-500/20');
            }, 300);
        }
        this.showToast('Thank you for your vote! 👍', 'info');
    }

    closeDetailModal() {
        if (this.modalDetail) {
            this.closeModalEditMode();
            this.modalDetail.classList.add('hidden');
            this.speechEngine.stop();
        }
    }

    navigateDetailModal(direction) {
        if (!this.activeProfile) return;
        let nextIndex = this.activeWordIndex + direction;
        if (nextIndex < 0) nextIndex = this.activeProfile.items.length - 1;
        if (nextIndex >= this.activeProfile.items.length) nextIndex = 0;
        this.openDetailModal(nextIndex);
    }

    playCurrentModalAudio() {
        if (this.activeProfile && this.activeProfile.items[this.activeWordIndex]) {
            this.playAudioText(this.activeProfile.items[this.activeWordIndex].word, 'modal-btn-audio-word');
        }
    }

    playAudioText(text, buttonId) {
        if (!text) return;

        const btn = document.getElementById(buttonId);
        let origHTML = '';
        if (btn) {
            origHTML = btn.innerHTML;
            btn.innerHTML = `
                <div class="soundwave-playing flex items-center justify-center h-4">
                    <span></span><span></span><span></span><span></span>
                </div>
            `;
            btn.classList.add('scale-105', 'bg-sky-500/30');
        }

        this.speechEngine.speak(
            text,
            () => {},
            () => {
                if (btn) {
                    btn.innerHTML = origHTML;
                    btn.classList.remove('scale-105', 'bg-sky-500/30');
                }
            }
        );
    }

    initStudyMode() {
        this.studyIndex = 0;
        this.studyCardFlipped = false;
        this.renderStudyCard();

        document.getElementById('btn-study-prev').onclick = () => this.navigateStudyCard(-1);
        document.getElementById('btn-study-next').onclick = () => this.navigateStudyCard(1);
        document.getElementById('btn-study-flip').onclick = () => this.toggleStudyCardFlip();
        
        const cardInner = document.getElementById('study-card-inner');
        if (cardInner) {
            cardInner.onclick = () => this.toggleStudyCardFlip();
        }

        const btnStudyFav = document.getElementById('btn-study-favorite');
        if (btnStudyFav) {
            btnStudyFav.onclick = (e) => {
                e.stopPropagation();
                const currentItem = this.activeProfile.items[this.studyIndex];
                if (currentItem) {
                    this.toggleFavorite(currentItem.id);
                    this.renderStudyCard();
                }
            };
        }

        const btnStudyMastered = document.getElementById('btn-study-mastered');
        if (btnStudyMastered) {
            btnStudyMastered.onclick = (e) => {
                e.stopPropagation();
                const currentItem = this.activeProfile.items[this.studyIndex];
                if (currentItem) {
                    this.toggleMastered(currentItem.id);
                    this.renderStudyCard();
                }
            };
        }
    }

    renderStudyCard() {
        if (!this.activeProfile || !this.activeProfile.items.length) return;

        const item = this.activeProfile.items[this.studyIndex];
        const cardInner = document.getElementById('study-card-inner');

        this.studyCardFlipped = false;
        if (cardInner) cardInner.classList.remove('is-flipped');

        const masteredSet = new Set(StorageManager.userProgress.masteredItemIds || []);
        const favSet = new Set(StorageManager.userProgress.favoriteItemIds || []);
        const isMastered = masteredSet.has(item.id);
        const isFavorite = favSet.has(item.id);

        document.getElementById('study-front-word').textContent = item.word;
        const studyFrontJyutping = document.getElementById('study-front-jyutping');
        if (studyFrontJyutping) {
            studyFrontJyutping.innerHTML = this.formatJyutping(item.jyutping);
        }

        const studyImgContainer = document.getElementById('study-front-image-container');
        const studyImgElem = document.getElementById('study-front-image');
        if (item.image && studyImgContainer && studyImgElem) {
            studyImgElem.onload = () => {
                if (studyImgContainer) studyImgContainer.classList.remove('hidden');
            };
            studyImgElem.onerror = () => {
                if (studyImgContainer) studyImgContainer.classList.add('hidden');
            };
            studyImgElem.src = item.image;
            if (studyImgElem.complete && studyImgElem.naturalWidth > 0) {
                studyImgContainer.classList.remove('hidden');
            } else if (studyImgElem.complete && studyImgElem.naturalWidth === 0) {
                studyImgContainer.classList.add('hidden');
            }
        } else if (studyImgContainer) {
            studyImgContainer.classList.add('hidden');
        }

        const backZhElem = document.getElementById('study-back-meaning-zh');
        if (backZhElem) backZhElem.textContent = item.meaning_zh || item.word;

        const backEnElem = document.getElementById('study-back-meaning-en');
        if (backEnElem) backEnElem.textContent = item.meaning || 'English Definition';

        document.getElementById('study-back-example').textContent = item.example || '';
        document.getElementById('study-back-example-meaning').textContent = item.example_meaning || '';

        document.getElementById('btn-study-audio-front').onclick = (e) => {
            e.stopPropagation();
            this.playAudioText(item.word, 'btn-study-audio-front');
        };
        document.getElementById('btn-study-audio-back').onclick = (e) => {
            e.stopPropagation();
            this.playAudioText(item.word, 'btn-study-audio-back');
        };

        const pct = Math.round(((this.studyIndex + 1) / this.activeProfile.items.length) * 100);
        document.getElementById('study-progress-bar').style.width = pct + '%';
        document.getElementById('study-counter-text').textContent = `Card ${this.studyIndex + 1} of ${this.activeProfile.items.length}`;

        const srsBoxElem = document.getElementById('srs-box-badge');
        if (srsBoxElem) srsBoxElem.textContent = `Box ${item.srsBox || 1}`;

        const srsDueElem = document.getElementById('srs-due-text');
        if (srsDueElem) {
            const days = SRSEngine.INTERVALS[item.srsBox || 1] || 1;
            srsDueElem.textContent = item.nextReviewDate ? `Next review: ${days} day(s)` : 'Next review: Today';
        }

        const btnFavorite = document.getElementById('btn-study-favorite');
        if (btnFavorite) {
            if (isFavorite) {
                btnFavorite.className = 'px-3.5 py-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm';
                btnFavorite.innerHTML = '⭐ Favorite';
            } else {
                btnFavorite.className = 'px-3.5 py-2 bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-600 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all';
                btnFavorite.innerHTML = '☆ Favorite';
            }
        }

        const btnMastered = document.getElementById('btn-study-mastered');
        if (btnMastered) {
            if (isMastered) {
                btnMastered.className = 'px-4 py-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm';
                btnMastered.innerHTML = '✓ Mastered';
            } else {
                btnMastered.className = 'px-4 py-2 bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-600 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all';
                btnMastered.innerHTML = 'Mark as Mastered';
            }
        }
    }

    processSRSReview(rating) {
        if (!this.activeProfile || !this.activeProfile.items.length) return;
        const item = this.activeProfile.items[this.studyIndex];
        if (!item) return;

        StorageManager.recordDailyWordProgress(item.id);

        const result = SRSEngine.processReview(item, rating);
        StorageManager.updateProfile(this.activeProfile);

        let feedback = `Moved to Box ${result.box}! Review in ${result.days} day(s).`;
        if (result.box >= 5) feedback = 'Mastered! Moved to Box 5 🎉';
        this.showToast(feedback, result.box >= 5 ? 'success' : 'info');

        this.renderStudyCard();
        setTimeout(() => this.navigateStudyCard(1), 250);
    }

    toggleStudyCardFlip() {
        this.studyCardFlipped = !this.studyCardFlipped;
        const cardInner = document.getElementById('study-card-inner');
        if (cardInner) {
            cardInner.classList.toggle('is-flipped', this.studyCardFlipped);
        }
        if (this.activeProfile && this.activeProfile.items && this.activeProfile.items[this.studyIndex]) {
            StorageManager.recordDailyWordProgress(this.activeProfile.items[this.studyIndex].id);
        }
    }

    navigateStudyCard(direction) {
        if (!this.activeProfile) return;
        this.studyIndex += direction;
        if (this.studyIndex < 0) this.studyIndex = this.activeProfile.items.length - 1;
        if (this.studyIndex >= this.activeProfile.items.length) this.studyIndex = 0;
        this.renderStudyCard();
        if (this.activeProfile.items[this.studyIndex]) {
            StorageManager.recordDailyWordProgress(this.activeProfile.items[this.studyIndex].id);
        }
    }

    initQuizMode() {
        if (!this.activeProfile || this.activeProfile.items.length < 2) return;

        const items = [...this.activeProfile.items];
        const shuffled = items.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, Math.min(10, shuffled.length));

        this.quizState = {
            questions: selected.map(item => this.generateQuizQuestion(item, items)),
            currentIndex: 0,
            score: 0,
            userAnswers: [],
            isFinished: false
        };

        this.renderQuizQuestion();
    }

    generateQuizQuestion(item, allItems) {
        const type = Math.random() > 0.5 ? 'word-to-meaning' : 'jyutping-to-word';
        const options = [item];

        const otherItems = allItems.filter(i => i.id !== item.id);
        const shuffledOthers = otherItems.sort(() => 0.5 - Math.random());
        options.push(...shuffledOthers.slice(0, Math.min(3, shuffledOthers.length)));

        const shuffledOptions = options.sort(() => 0.5 - Math.random());

        return {
            item,
            type,
            options: shuffledOptions,
            correctId: item.id
        };
    }

    renderQuizQuestion() {
        const container = document.getElementById('quiz-question-container');
        const summaryContainer = document.getElementById('quiz-summary-container');

        if (this.quizState.isFinished) {
            container.classList.add('hidden');
            summaryContainer.classList.remove('hidden');

            const scorePct = Math.round((this.quizState.score / this.quizState.questions.length) * 100);
            document.getElementById('quiz-final-score').textContent = `${this.quizState.score} / ${this.quizState.questions.length} (${scorePct}%)`;

            document.getElementById('btn-quiz-retry').onclick = () => this.initQuizMode();
            document.getElementById('btn-quiz-back').onclick = () => this.switchView('profile-detail', { profileId: this.activeProfile.id });
            return;
        }

        container.classList.remove('hidden');
        summaryContainer.classList.add('hidden');

        const q = this.quizState.questions[this.quizState.currentIndex];
        
        document.getElementById('quiz-progress-text').textContent = `Question ${this.quizState.currentIndex + 1} of ${this.quizState.questions.length}`;
        document.getElementById('quiz-score-badge').textContent = `Score: ${this.quizState.score}`;

        const promptTitle = document.getElementById('quiz-prompt-title');
        const promptSubtitle = document.getElementById('quiz-prompt-subtitle');

        if (q.type === 'word-to-meaning') {
            promptTitle.textContent = q.item.word;
            promptTitle.className = 'text-4xl font-extrabold text-slate-100 font-cantonese mb-2';
            promptSubtitle.textContent = `Select the correct English definition for this Cantonese word. (${q.item.jyutping})`;
        } else {
            promptTitle.textContent = q.item.jyutping;
            promptTitle.className = 'text-3xl font-mono font-bold text-sky-400 mb-2';
            promptSubtitle.textContent = 'Select the Cantonese word matching this Jyutping pronunciation.';
        }

        const audioBtn = document.getElementById('btn-quiz-audio');
        if (audioBtn) {
            audioBtn.onclick = () => this.playAudioText(q.item.word, 'btn-quiz-audio');
        }

        const optionsGrid = document.getElementById('quiz-options-grid');
        optionsGrid.innerHTML = '';

        q.options.forEach((opt, optIdx) => {
            const btn = document.createElement('button');
            btn.className = 'p-5 glass-card glass-card-hover rounded-2xl text-left border border-slate-800 transition-all font-medium flex items-center justify-between text-slate-200';
            
            const labelText = q.type === 'word-to-meaning' ? opt.meaning : `${opt.word} (${opt.meaning})`;
            
            btn.innerHTML = `
                <span class="text-sm font-semibold flex items-center gap-3">
                    <span class="w-7 h-7 bg-slate-800 text-sky-400 rounded-lg flex items-center justify-center text-xs font-bold border border-slate-700">${String.fromCharCode(65 + optIdx)}</span>
                    <span class="font-cantonese">${this.escapeHTML(labelText)}</span>
                </span>
            `;

            btn.onclick = () => this.handleQuizAnswer(opt.id, q.correctId, btn);
            optionsGrid.appendChild(btn);
        });
    }

    handleQuizAnswer(selectedId, correctId, clickedBtn) {
        const q = this.quizState.questions[this.quizState.currentIndex];
        const isCorrect = selectedId === correctId;

        if (isCorrect) {
            this.quizState.score++;
            clickedBtn.className = 'p-5 bg-emerald-500/20 text-emerald-300 border-2 border-emerald-500 rounded-2xl text-left transition-all font-medium flex items-center justify-between shadow-lg shadow-emerald-500/10';
            this.showToast('Correct! +1 Point', 'success');
        } else {
            clickedBtn.className = 'p-5 bg-rose-500/20 text-rose-300 border-2 border-rose-500 rounded-2xl text-left transition-all font-medium flex items-center justify-between';
            this.showToast('Incorrect!', 'error');
        }

        const allBtns = document.querySelectorAll('#quiz-options-grid button');
        allBtns.forEach(b => b.disabled = true);

        // Record daily target progress
        if (currentQ && currentQ.item) {
            StorageManager.recordDailyWordProgress(currentQ.item.id);
        }

        setTimeout(() => {
            this.quizState.currentIndex++;
            if (this.quizState.currentIndex >= this.quizState.questions.length) {
                this.quizState.isFinished = true;
            }
            this.renderQuizQuestion();
        }, 1000);
    }

    // ==========================================
    // Daily Learning Target (每日學習目標) Handlers
    // ==========================================
    renderDailyTargetWidget() {
        const target = StorageManager.getDailyTarget();

        // 1. Streak count
        const streakElem = document.getElementById('daily-target-streak-count');
        if (streakElem) streakElem.textContent = target.streak || 0;

        // 2. Scope label
        const scopeElem = document.getElementById('daily-target-scope-text');
        if (scopeElem) {
            if (target.profileId === 'all') {
                scopeElem.textContent = 'All Profiles (全部詞庫)';
            } else {
                const prof = StorageManager.getProfileById(target.profileId);
                scopeElem.textContent = prof ? prof.name : 'Specific Profile';
            }
        }

        // 3. Filter label
        const filterElem = document.getElementById('daily-target-filter-text');
        if (filterElem) {
            const labels = {
                'learning': 'Learning 學習中',
                'all': 'All Words 全部',
                'mastered': 'Mastered 已掌握',
                'favorites': 'Favorites 我的最愛'
            };
            filterElem.textContent = labels[target.filterScope] || target.filterScope;
        }

        // 4. Count label
        const countElem = document.getElementById('daily-target-count-text');
        if (countElem) {
            countElem.textContent = `${target.targetCount} words/day`;
        }

        // 5. Progress text & progress bar
        const completedCount = (target.completedItemIds || []).length;
        const progressText = document.getElementById('daily-target-progress-text');
        const pctElem = document.getElementById('daily-target-pct');
        const barElem = document.getElementById('daily-target-progress-bar');
        const btnText = document.getElementById('btn-start-daily-text');

        const pct = Math.min(100, Math.round((completedCount / target.targetCount) * 100));
        if (progressText) progressText.textContent = `Today's Progress: ${completedCount} / ${target.targetCount} words`;
        if (pctElem) pctElem.textContent = `${pct}%`;

        if (barElem) {
            barElem.style.width = `${pct}%`;
            if (pct >= 100) {
                barElem.className = 'bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500';
            } else {
                barElem.className = 'bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500 h-full rounded-full transition-all duration-500';
            }
        }

        if (btnText) {
            if (pct >= 100) {
                btnText.textContent = '🎉 Goal Met! (Practice More)';
            } else {
                btnText.textContent = 'Start Daily Target';
            }
        }
    }

    openDailyTargetSetupModal() {
        const target = StorageManager.getDailyTarget();
        const profiles = StorageManager.getProfiles();

        const profileSelect = document.getElementById('select-daily-target-profile');
        if (profileSelect) {
            profileSelect.innerHTML = '<option value="all">🌐 All Profiles (全部詞庫 - 跨詞庫隨機學習)</option>';
            profiles.forEach(p => {
                const opt = document.createElement('option');
                opt.value = p.id;
                opt.textContent = `📁 ${p.name} (${p.items ? p.items.length : 0} words)`;
                profileSelect.appendChild(opt);
            });
            profileSelect.value = target.profileId || 'all';
        }

        // Set radio filter
        const radios = document.querySelectorAll('input[name="daily-word-filter"]');
        radios.forEach(r => {
            r.checked = (r.value === (target.filterScope || 'learning'));
        });

        // Set count
        const countInput = document.getElementById('input-daily-target-count');
        if (countInput) countInput.value = target.targetCount || 10;

        this.updateDailyTargetCandidatePreview();

        const modal = document.getElementById('modal-daily-target-setup');
        if (modal) modal.classList.remove('hidden');
    }

    closeDailyTargetSetupModal() {
        const modal = document.getElementById('modal-daily-target-setup');
        if (modal) modal.classList.add('hidden');
    }

    updateDailyTargetCandidatePreview() {
        try {
            const profileSelect = document.getElementById('select-daily-target-profile');
            const selectedProfile = profileSelect ? profileSelect.value : 'all';

            const checkedRadio = document.querySelector('input[name="daily-word-filter"]:checked');
            const selectedFilter = checkedRadio ? checkedRadio.value : 'learning';

            // Calculate candidate count on the fly
            const profiles = StorageManager.getProfiles();
            const masteredSet = new Set(StorageManager.userProgress.masteredItemIds || []);
            const favSet = new Set(StorageManager.userProgress.favoriteItemIds || []);

            let pool = [];
            if (selectedProfile === 'all') {
                profiles.forEach(p => {
                    if (p && p.items) pool.push(...p.items);
                });
            } else {
                const p = StorageManager.getProfileById(selectedProfile);
                if (p && p.items) pool.push(...p.items);
            }

            const uniqueMap = new Map();
            pool.forEach(i => {
                if (i && i.id && !uniqueMap.has(i.id)) uniqueMap.set(i.id, i);
            });
            pool = Array.from(uniqueMap.values());

            if (selectedFilter === 'learning') {
                pool = pool.filter(i => !masteredSet.has(i.id));
            } else if (selectedFilter === 'mastered') {
                pool = pool.filter(i => masteredSet.has(i.id));
            } else if (selectedFilter === 'favorites') {
                pool = pool.filter(i => favSet.has(i.id));
            }

            const previewElem = document.getElementById('daily-target-available-count');
            if (previewElem) {
                previewElem.textContent = `Available: ${pool.length} words`;
            }
        } catch (e) {
            console.warn('updateDailyTargetCandidatePreview error:', e);
        }
    }

    setDailyTargetCountValue(val) {
        const countInput = document.getElementById('input-daily-target-count');
        if (countInput) {
            countInput.value = val;
        }
    }

    handleSaveDailyTarget(event) {
        if (event) event.preventDefault();

        try {
            const profileSelect = document.getElementById('select-daily-target-profile');
            const profileId = profileSelect ? profileSelect.value : 'all';

            const checkedRadio = document.querySelector('input[name="daily-word-filter"]:checked');
            const filterScope = checkedRadio ? checkedRadio.value : 'learning';

            const countInput = document.getElementById('input-daily-target-count');
            const targetCount = countInput ? parseInt(countInput.value, 10) || 10 : 10;

            StorageManager.saveDailyTargetConfig({
                profileId,
                filterScope,
                targetCount
            });

            this.closeDailyTargetSetupModal();
            this.renderDailyTargetWidget();
            this.showToast(`Daily target set to ${targetCount} words! 🎯`, 'success');

            // Launch daily target session
            this.startDailyTargetSession();
        } catch (e) {
            console.warn('handleSaveDailyTarget error:', e);
        }
    }

    startDailyTargetSession() {
        try {
            const candidates = StorageManager.getCandidateWordsForDailyTarget();
            if (candidates.length === 0) {
                this.showToast('No matching words found for your daily target. Try adjusting target settings!', 'warning');
                this.openDailyTargetSetupModal();
                return;
            }

            const target = StorageManager.getDailyTarget();
            const shuffled = [...candidates].sort(() => 0.5 - Math.random());
            const sessionWords = shuffled.slice(0, Math.min(target.targetCount, shuffled.length));

            const sessionProfile = {
                id: 'daily-target-session',
                name: '🎯 今日學習目標 Daily Target',
                category: 'Daily Target',
                description: `Daily Goal: ${sessionWords.length} words (${target.filterScope})`,
                items: sessionWords
            };

            StorageManager.dailyTargetSessionProfile = sessionProfile;
            this.activeProfile = sessionProfile;
            this.switchView('study-mode', { profileId: 'daily-target-session' });
            this.showToast(`Started Daily Target session: ${sessionWords.length} words 🚀`, 'info');
        } catch (e) {
            console.warn('startDailyTargetSession error:', e);
        }
    }

    // ==========================================
    // Dictation Mode (默書模式) Handlers
    // ==========================================
    openDictationSetupModal() {
        if (!this.activeProfile || !this.activeProfile.items || this.activeProfile.items.length === 0) {
            this.showToast('Profile has no vocabulary items for dictation.', 'warning');
            return;
        }

        const masteredSet = new Set(StorageManager.userProgress.masteredItemIds || []);
        const favSet = new Set(StorageManager.userProgress.favoriteItemIds || []);

        const allCount = this.activeProfile.items.length;
        const learningCount = this.activeProfile.items.filter(i => !masteredSet.has(i.id)).length;
        const masteredCount = this.activeProfile.items.filter(i => masteredSet.has(i.id)).length;
        const favCount = this.activeProfile.items.filter(i => favSet.has(i.id)).length;

        // Update counts in modal
        const countAll = document.getElementById('dictation-count-all');
        const countLearning = document.getElementById('dictation-count-learning');
        const countMastered = document.getElementById('dictation-count-mastered');
        const countFav = document.getElementById('dictation-count-favorites');

        if (countAll) countAll.textContent = `${allCount} words`;
        if (countLearning) countLearning.textContent = `${learningCount} words`;
        if (countMastered) countMastered.textContent = `${masteredCount} words`;
        if (countFav) countFav.textContent = `${favCount} words`;

        // Configure button states based on item availability
        this.setDictationScopeBtnState('btn-dictation-scope-all', allCount);
        this.setDictationScopeBtnState('btn-dictation-scope-learning', learningCount);
        this.setDictationScopeBtnState('btn-dictation-scope-mastered', masteredCount);
        this.setDictationScopeBtnState('btn-dictation-scope-favorites', favCount);

        this.updateDictationButtonsVisibility();

        const modal = document.getElementById('modal-dictation-setup');
        if (modal) modal.classList.remove('hidden');
    }

    setDictationScopeBtnState(btnId, count) {
        const btn = document.getElementById(btnId);
        if (!btn) return;
        if (count === 0) {
            btn.disabled = true;
            btn.classList.add('opacity-40', 'cursor-not-allowed');
            btn.classList.remove('hover:bg-slate-800/90', 'hover:border-purple-500/50');
        } else {
            btn.disabled = false;
            btn.classList.remove('opacity-40', 'cursor-not-allowed');
            btn.classList.add('hover:bg-slate-800/90', 'hover:border-purple-500/50');
        }
    }

    closeDictationSetupModal() {
        const modal = document.getElementById('modal-dictation-setup');
        if (modal) modal.classList.add('hidden');
    }

    viewLastDictationResult(profileId = null) {
        const targetProfileId = profileId || (this.activeProfile ? this.activeProfile.id : null);
        const session = StorageManager.getLastDictationSession(targetProfileId);

        if (!session || !Array.isArray(session.items) || session.items.length === 0) {
            this.showToast('No saved dictation results found for this deck yet. 📝', 'info');
            return;
        }

        this.closeDictationSetupModal();

        // Restore active profile if needed
        if (session.profileId && (!this.activeProfile || this.activeProfile.id !== session.profileId)) {
            const foundProfile = StorageManager.getProfileById(session.profileId);
            if (foundProfile) {
                this.activeProfile = foundProfile;
            }
        }

        this.stopDictationAutoPlay();
        this.stopDictationStopwatch();

        this.dictationState.items = session.items;
        this.dictationState.currentIndex = session.items.length - 1;
        this.dictationState.elapsedSeconds = session.elapsedSeconds || 0;
        this.dictationState.filterScope = session.filterScope || 'all';
        this.dictationState.isFinished = true;
        this.dictationState.isRevealed = false;
        this.dictationState.completedAt = session.completedAt || new Date().toISOString();

        this.switchView('dictation-mode', { profileId: this.activeProfile ? this.activeProfile.id : null, viewResult: true });
        this.renderDictationCard();

        this.showToast(`Restored last dictation result (${session.items.length} words)! 📜`, 'success');
    }

    resumeInProgressDictation(profileId = null) {
        const targetProfileId = profileId || (this.activeProfile ? this.activeProfile.id : null);
        const saved = StorageManager.getInProgressDictation(targetProfileId);

        if (!saved || !Array.isArray(saved.items) || saved.items.length === 0) {
            this.showToast('No saved dictation progress found.', 'warning');
            return;
        }

        this.closeDictationSetupModal();

        if (saved.profileId && (!this.activeProfile || this.activeProfile.id !== saved.profileId)) {
            const foundProfile = StorageManager.getProfileById(saved.profileId);
            if (foundProfile) {
                this.activeProfile = foundProfile;
            }
        }

        this.stopDictationAutoPlay();
        this.stopDictationStopwatch();
        this.stopDictationHandsFree();

        this.dictationState.items = saved.items;
        this.dictationState.currentIndex = Math.max(0, Math.min(saved.currentIndex || 0, saved.items.length - 1));
        this.dictationState.elapsedSeconds = saved.elapsedSeconds || 0;
        this.dictationState.filterScope = saved.filterScope || 'all';
        this.dictationState.isFinished = false;
        this.dictationState.isRevealed = false;
        this.dictationState.remainingSeconds = this.dictationState.autoPlaySeconds;

        let scopeLabel = 'All Words';
        if (saved.filterScope === 'learning') scopeLabel = 'Learning 學習中';
        else if (saved.filterScope === 'mastered') scopeLabel = 'Mastered 已掌握';
        else if (saved.filterScope === 'favorites') scopeLabel = 'Favorites 我的最愛';

        const scopeNameElem = document.getElementById('dictation-scope-name');
        if (scopeNameElem) scopeNameElem.textContent = `${scopeLabel} (${saved.items.length})`;

        this.switchView('dictation-mode', { profileId: this.activeProfile ? this.activeProfile.id : null, isResume: true });
        this.startDictationStopwatch(saved.elapsedSeconds || 0);
        this.renderDictationCard();
        setTimeout(() => this.playDictationCurrentWord(), 300);

        this.showToast(`Resumed dictation at Word ${this.dictationState.currentIndex + 1} of ${saved.items.length}! ▶️`, 'success');
    }

    discardInProgressDictation(profileId = null) {
        const targetProfileId = profileId || (this.activeProfile ? this.activeProfile.id : null);
        StorageManager.clearInProgressDictation(targetProfileId);
        this.updateDictationButtonsVisibility();
        this.showToast('Cleared in-progress dictation session.', 'info');
    }

    saveAndExitDictation() {
        if (!this.dictationState || !this.dictationState.items || this.dictationState.items.length === 0 || this.dictationState.isFinished) {
            this.exitDictationMode();
            return;
        }

        const sessionPayload = {
            profileId: this.activeProfile ? this.activeProfile.id : null,
            profileName: this.activeProfile ? this.activeProfile.name : 'Deck',
            items: this.dictationState.items,
            currentIndex: this.dictationState.currentIndex,
            elapsedSeconds: this.dictationState.elapsedSeconds,
            filterScope: this.dictationState.filterScope || 'all',
            savedAt: new Date().toISOString()
        };

        StorageManager.saveInProgressDictation(sessionPayload);
        this.stopDictationAutoPlay();
        this.stopDictationStopwatch();
        this.stopDictationHandsFree();

        const currentWordNum = this.dictationState.currentIndex + 1;
        const totalWords = this.dictationState.items.length;
        this.switchView('profile-detail', { profileId: this.activeProfile ? this.activeProfile.id : null });
        this.updateDictationButtonsVisibility();
        this.showToast(`Dictation progress saved at Word ${currentWordNum} of ${totalWords}! You can resume anytime. 💾`, 'success');
    }

    updateDictationButtonsVisibility() {
        const profileId = this.activeProfile ? this.activeProfile.id : null;
        const lastSession = StorageManager.getLastDictationSession(profileId);
        const hasSession = !!(lastSession && Array.isArray(lastSession.items) && lastSession.items.length > 0);

        const inProgress = StorageManager.getInProgressDictation(profileId);
        const hasInProgress = !!(inProgress && Array.isArray(inProgress.items) && inProgress.items.length > 0);

        // 1. Profile Detail View button: Last Result
        const btnProfileLast = document.getElementById('btn-profile-last-dictation');
        if (btnProfileLast) {
            if (hasSession) {
                btnProfileLast.classList.remove('hidden');
                btnProfileLast.onclick = () => this.viewLastDictationResult(profileId);
            } else {
                btnProfileLast.classList.add('hidden');
            }
        }

        // 2. Profile Detail View button: Resume In-Progress
        const btnProfileResume = document.getElementById('btn-profile-resume-dictation');
        const profileResumeCount = document.getElementById('profile-resume-count');
        if (btnProfileResume) {
            if (hasInProgress) {
                btnProfileResume.classList.remove('hidden');
                if (profileResumeCount) {
                    profileResumeCount.textContent = `Word ${(inProgress.currentIndex || 0) + 1} of ${inProgress.items.length}`;
                }
                btnProfileResume.onclick = () => this.resumeInProgressDictation(profileId);
            } else {
                btnProfileResume.classList.add('hidden');
            }
        }

        // 3. Dictation Setup Modal: In-Progress Resume banner
        const setupResumeBox = document.getElementById('dictation-setup-resume-box');
        const setupResumeDesc = document.getElementById('dictation-setup-resume-desc');
        if (setupResumeBox) {
            if (hasInProgress) {
                setupResumeBox.classList.remove('hidden');
                if (setupResumeDesc) {
                    const elapsed = this.formatStopwatchTime(inProgress.elapsedSeconds || 0);
                    setupResumeDesc.textContent = `Paused at Word ${(inProgress.currentIndex || 0) + 1} of ${inProgress.items.length} • Time spent: ${elapsed}`;
                }
            } else {
                setupResumeBox.classList.add('hidden');
            }
        }

        // 4. Dictation Setup Modal: Completed session banner
        const setupBox = document.getElementById('dictation-setup-last-result-box');
        const setupDesc = document.getElementById('dictation-setup-last-result-desc');
        if (setupBox) {
            if (hasSession) {
                setupBox.classList.remove('hidden');
                if (setupDesc) {
                    const elapsed = this.formatStopwatchTime(lastSession.elapsedSeconds || 0);
                    setupDesc.textContent = `Previous session: ${lastSession.items.length} words • Total time: ${elapsed}`;
                }
            } else {
                setupBox.classList.add('hidden');
            }
        }

        // 5. Dictation View Header button: View Result
        const btnDictationResult = document.getElementById('btn-dictation-view-result');
        if (btnDictationResult) {
            if (hasSession) {
                btnDictationResult.classList.remove('hidden');
                btnDictationResult.onclick = () => this.viewLastDictationResult(profileId);
            } else {
                btnDictationResult.classList.add('hidden');
            }
        }

        // 6. Dictation View Header button: Save & Exit
        const btnSaveExit = document.getElementById('btn-dictation-save-exit');
        if (btnSaveExit) {
            if (this.dictationState && this.dictationState.isFinished) {
                btnSaveExit.classList.add('hidden');
            } else {
                btnSaveExit.classList.remove('hidden');
            }
        }
    }

    confirmStartDictation(scope = 'all') {
        this.closeDictationSetupModal();
        this.startDictationMode(scope);
    }

    startDictationMode(scope) {
        if (!scope) {
            this.openDictationSetupModal();
            return;
        }
        this.dictationState.filterScope = scope;
        this.switchView('dictation-mode', { profileId: this.activeProfile ? this.activeProfile.id : null, scope });
    }

    initDictationMode(scope = this.dictationState.filterScope || 'all') {
        if (!this.activeProfile || !this.activeProfile.items || this.activeProfile.items.length === 0) return;
        this.stopDictationAutoPlay();
        this.stopDictationStopwatch();

        // Clear any previous in-progress dictation session for this deck
        StorageManager.clearInProgressDictation(this.activeProfile ? this.activeProfile.id : null);

        this.dictationState.filterScope = scope;

        const masteredSet = new Set(StorageManager.userProgress.masteredItemIds || []);
        const favSet = new Set(StorageManager.userProgress.favoriteItemIds || []);

        let filteredItems = [...this.activeProfile.items];
        let scopeLabel = 'All Words';

        if (scope === 'learning') {
            filteredItems = filteredItems.filter(i => !masteredSet.has(i.id));
            scopeLabel = 'Learning 學習中';
        } else if (scope === 'mastered') {
            filteredItems = filteredItems.filter(i => masteredSet.has(i.id));
            scopeLabel = 'Mastered 已掌握';
        } else if (scope === 'favorites') {
            filteredItems = filteredItems.filter(i => favSet.has(i.id));
            scopeLabel = 'Favorites 我的最愛';
        }

        if (filteredItems.length === 0) {
            this.showToast(`No words found in "${scopeLabel}". Using all words instead.`, 'info');
            filteredItems = [...this.activeProfile.items];
            scopeLabel = 'All Words';
            this.dictationState.filterScope = 'all';
        }

        // 1. Randomize chosen word list at once for dictation
        const randomized = filteredItems.sort(() => 0.5 - Math.random());

        this.dictationState.items = randomized;
        this.dictationState.currentIndex = 0;
        this.dictationState.isRevealed = false;
        this.dictationState.isFinished = false;
        this.dictationState.remainingSeconds = this.dictationState.autoPlaySeconds;

        // Update scope label in header
        const scopeNameElem = document.getElementById('dictation-scope-name');
        if (scopeNameElem) scopeNameElem.textContent = `${scopeLabel} (${randomized.length})`;

        // Start Stopwatch
        this.startDictationStopwatch(0);

        this.renderDictationCard();
        // Play word audio on initial entry
        setTimeout(() => this.playDictationCurrentWord(), 300);
    }

    startDictationStopwatch(initialSeconds = 0) {
        this.stopDictationStopwatch();
        this.dictationState.startTime = Date.now();
        this.dictationState.elapsedSeconds = initialSeconds || 0;
        this.updateStopwatchDisplay();

        this.dictationState.stopwatchTimer = setInterval(() => {
            this.dictationState.elapsedSeconds++;
            this.updateStopwatchDisplay();
        }, 1000);
    }

    stopDictationStopwatch() {
        if (this.dictationState.stopwatchTimer) {
            clearInterval(this.dictationState.stopwatchTimer);
            this.dictationState.stopwatchTimer = null;
        }
    }

    formatStopwatchTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    updateStopwatchDisplay() {
        const timerElem = document.getElementById('dictation-stopwatch-timer');
        if (timerElem) {
            timerElem.textContent = this.formatStopwatchTime(this.dictationState.elapsedSeconds);
        }
    }

    renderDictationCard() {
        const cardContainer = document.getElementById('dictation-card-container');
        const summaryContainer = document.getElementById('dictation-summary-container');
        if (!cardContainer || !summaryContainer) return;

        if (this.dictationState.isFinished) {
            this.stopDictationAutoPlay();
            this.stopDictationStopwatch();
            this.stopDictationHandsFree();
            cardContainer.classList.add('hidden');
            summaryContainer.classList.remove('hidden');

            const badge = document.getElementById('dictation-mode-badge');
            if (badge) {
                badge.className = 'px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-bold flex items-center gap-1.5';
                badge.innerHTML = '<span>✅</span> 默書完成 Finished';
            }

            const progressText = document.getElementById('dictation-progress-text');
            if (progressText) progressText.textContent = `Completed ${this.dictationState.items.length} words`;

            // Display total elapsed time spent
            const summaryTime = document.getElementById('dictation-summary-time');
            if (summaryTime) {
                summaryTime.textContent = this.formatStopwatchTime(this.dictationState.elapsedSeconds);
            }

            // Auto-persist completed session to storage & clear in-progress session
            const sessionPayload = {
                profileId: this.activeProfile ? this.activeProfile.id : null,
                profileName: this.activeProfile ? this.activeProfile.name : 'Deck',
                items: this.dictationState.items,
                elapsedSeconds: this.dictationState.elapsedSeconds,
                filterScope: this.dictationState.filterScope,
                completedAt: this.dictationState.completedAt || new Date().toISOString()
            };
            this.dictationState.completedAt = sessionPayload.completedAt;
            StorageManager.saveLastDictationSession(sessionPayload);
            StorageManager.clearInProgressDictation(this.activeProfile ? this.activeProfile.id : null);
            this.updateDictationButtonsVisibility();

            // Display completion date badge if available
            const dateBadge = document.getElementById('dictation-summary-date-badge');
            const dateElem = document.getElementById('dictation-summary-date');
            if (dateBadge && dateElem) {
                dateBadge.classList.remove('hidden');
                try {
                    const d = new Date(sessionPayload.completedAt);
                    dateElem.textContent = d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                } catch (e) {
                    dateElem.textContent = 'Completed Session';
                }
            }

            // Render complete word list in one page
            const summaryList = document.getElementById('dictation-summary-list');
            if (summaryList) {
                summaryList.innerHTML = '';
                const masteredSet = new Set(StorageManager.userProgress.masteredItemIds || []);
                const favSet = new Set(StorageManager.userProgress.favoriteItemIds || []);

                this.dictationState.items.forEach((item, idx) => {
                    const isMastered = masteredSet.has(item.id);
                    const isFav = favSet.has(item.id);

                    const row = document.createElement('div');
                    row.className = 'p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 hover:border-purple-500/30 transition-all';
                    row.id = `dictation-summary-row-${item.id}`;
                    row.innerHTML = `
                        <div class="flex items-start gap-3 min-w-0 flex-1">
                            <span class="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center justify-center text-xs font-bold font-mono shrink-0 mt-0.5">${idx + 1}</span>
                            <div class="min-w-0 flex-1">
                                <div class="flex items-center gap-2 flex-wrap mb-1">
                                    <span class="text-xl font-extrabold text-slate-100 font-cantonese whitespace-nowrap">${this.escapeHTML(item.word)}</span>
                                    <span class="jyutping-badge px-2.5 py-0.5 rounded-lg text-xs font-mono font-semibold whitespace-nowrap shrink-0">${this.escapeHTML(item.jyutping)}</span>
                                </div>
                                <div class="text-xs text-slate-300 font-medium">
                                    <span>${this.escapeHTML(item.meaning_zh || '')}</span>
                                    <span class="text-slate-400 text-[11px] ml-1.5">(${this.escapeHTML(item.meaning || '')})</span>
                                </div>
                                ${item.example ? `<p class="text-[11px] text-purple-300 font-cantonese mt-1 break-words">${this.escapeHTML(item.example)} <span class="text-slate-500 text-[10px]">(${this.escapeHTML(item.example_meaning || '')})</span></p>` : ''}
                            </div>
                        </div>

                        <!-- Instant Category Action Buttons + Listen Button -->
                        <div class="flex items-center gap-1.5 self-start lg:self-auto shrink-0 flex-wrap">
                            <!-- Favorite Button -->
                            <button onclick="window.UIManager.toggleDictationWordFavorite('${this.escapeQuotes(item.id)}')" title="Toggle Favorite / 收藏" class="px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1 whitespace-nowrap shrink-0 ${isFav ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-amber-400 hover:bg-slate-700/50'}">
                                <span>${isFav ? '⭐' : '☆'}</span>
                                <span>${isFav ? 'Favorited' : 'Favorite'}</span>
                            </button>

                            <!-- Learn Button -->
                            <button onclick="window.UIManager.setDictationWordStatus('${this.escapeQuotes(item.id)}', 'learning')" title="Mark as Learning / 學習中" class="px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1 whitespace-nowrap shrink-0 ${!isMastered ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm font-bold' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-sky-300 hover:bg-slate-700/50'}">
                                <span>📖</span>
                                <span>Learn</span>
                            </button>

                            <!-- Master Button -->
                            <button onclick="window.UIManager.setDictationWordStatus('${this.escapeQuotes(item.id)}', 'mastered')" title="Mark as Mastered / 已掌握" class="px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1 whitespace-nowrap shrink-0 ${isMastered ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm font-bold' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-emerald-300 hover:bg-slate-700/50'}">
                                <span>🏆</span>
                                <span>Master</span>
                            </button>

                            <!-- Listen Button -->
                            <button onclick="window.UIManager.playAudioText('${this.escapeQuotes(item.word)}')" class="p-2 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30 transition-all text-xs flex items-center gap-1 shrink-0 whitespace-nowrap" title="Listen Audio">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>
                                <span>Listen</span>
                            </button>
                        </div>
                    `;
                    summaryList.appendChild(row);
                });
            }
            return;
        }

        cardContainer.classList.remove('hidden');
        summaryContainer.classList.add('hidden');

        const badge = document.getElementById('dictation-mode-badge');
        if (badge) {
            badge.className = 'px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full text-xs font-bold flex items-center gap-1.5';
            badge.innerHTML = '<span>✍️</span> 默書中 In Progress';
        }

        const currentItem = this.dictationState.items[this.dictationState.currentIndex];
        if (!currentItem) return;

        // Progress Text
        const progressText = document.getElementById('dictation-progress-text');
        if (progressText) {
            progressText.textContent = `Word ${this.dictationState.currentIndex + 1} of ${this.dictationState.items.length}`;
        }

        // Next Button Text
        const nextBtnText = document.getElementById('btn-dictation-next-text');
        if (nextBtnText) {
            if (this.dictationState.currentIndex === this.dictationState.items.length - 1) {
                nextBtnText.textContent = '完成默書 Finish Dictation 🏁';
            } else {
                nextBtnText.textContent = '下一個 Next Word →';
            }
        }

        // Card Views: Hidden vs Revealed
        const hiddenView = document.getElementById('dictation-hidden-view');
        const revealedView = document.getElementById('dictation-revealed-view');
        const flipText = document.getElementById('dictation-flip-text');
        const flipIcon = document.getElementById('dictation-flip-icon');

        if (this.dictationState.isRevealed) {
            if (hiddenView) hiddenView.classList.add('hidden');
            if (revealedView) revealedView.classList.remove('hidden');
            if (flipText) flipText.textContent = '隱藏答案 Hide Details';
            if (flipIcon) flipIcon.textContent = '🙈';

            document.getElementById('dictation-word-text').textContent = currentItem.word;
            document.getElementById('dictation-word-jyutping').textContent = currentItem.jyutping;
            document.getElementById('dictation-word-meaning-zh').textContent = currentItem.meaning_zh || currentItem.word;
            document.getElementById('dictation-word-meaning-en').textContent = currentItem.meaning || 'Definition';

            const exampleBox = document.getElementById('dictation-example-box');
            if (currentItem.example && exampleBox) {
                exampleBox.classList.remove('hidden');
                document.getElementById('dictation-word-example').textContent = currentItem.example;
                document.getElementById('dictation-word-example-meaning').textContent = currentItem.example_meaning || '';
            } else if (exampleBox) {
                exampleBox.classList.add('hidden');
            }

            // Update Instant Category Action Buttons on Revealed Card
            const masteredSet = new Set(StorageManager.userProgress.masteredItemIds || []);
            const favSet = new Set(StorageManager.userProgress.favoriteItemIds || []);
            const isMastered = masteredSet.has(currentItem.id);
            const isFav = favSet.has(currentItem.id);

            const btnFav = document.getElementById('dictation-card-btn-fav');
            const favIcon = document.getElementById('dictation-card-fav-icon');
            const favText = document.getElementById('dictation-card-fav-text');
            if (btnFav) {
                btnFav.className = `px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 ${isFav ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-amber-400 hover:bg-slate-700/50'}`;
                if (favIcon) favIcon.textContent = isFav ? '⭐' : '☆';
                if (favText) favText.textContent = isFav ? 'Favorited / 已收藏' : 'Favorite / 收藏';
            }

            const btnLearn = document.getElementById('dictation-card-btn-learn');
            if (btnLearn) {
                btnLearn.className = `px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 ${!isMastered ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm font-bold' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-sky-300 hover:bg-slate-700/50'}`;
            }

            const btnMaster = document.getElementById('dictation-card-btn-master');
            if (btnMaster) {
                btnMaster.className = `px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 ${isMastered ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm font-bold' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-emerald-400 hover:bg-slate-700/50'}`;
            }
        } else {
            if (hiddenView) hiddenView.classList.remove('hidden');
            if (revealedView) revealedView.classList.add('hidden');
            if (flipText) flipText.textContent = '翻牌對答案 Flip Details';
            if (flipIcon) flipIcon.textContent = '👀';
        }
    }

    setDictationWordStatus(itemId, status) {
        if (!itemId) return;
        const item = (this.dictationState.items && this.dictationState.items.find(i => i.id === itemId)) ||
                     (this.activeProfile && this.activeProfile.items && this.activeProfile.items.find(i => i.id === itemId)) ||
                     { id: itemId, word: 'Word' };

        const masteredIds = StorageManager.userProgress.masteredItemIds || [];
        const idx = masteredIds.indexOf(itemId);

        if (status === 'mastered') {
            if (idx === -1) {
                masteredIds.push(itemId);
            }
            if (item) item.mastered = true;
            StorageManager.recordDailyWordProgress(itemId);
            this.showToast(`Marked "${item.word || 'Word'}" as Mastered! 🏆`, 'success');
        } else if (status === 'learning') {
            if (idx !== -1) {
                masteredIds.splice(idx, 1);
            }
            if (item) item.mastered = false;
            this.showToast(`Moved "${item.word || 'Word'}" back to Learning 📖`, 'info');
        }

        StorageManager.userProgress.masteredItemIds = masteredIds;
        StorageManager.saveUserProgress();

        if (this.dictationState.isFinished) {
            this.renderDictationCard();
        } else if (this.dictationState.isRevealed) {
            this.renderDictationCard();
        }
    }

    toggleDictationWordFavorite(itemId) {
        if (!itemId) return;
        const item = (this.dictationState.items && this.dictationState.items.find(i => i.id === itemId)) ||
                     (this.activeProfile && this.activeProfile.items && this.activeProfile.items.find(i => i.id === itemId)) ||
                     { id: itemId, word: 'Word' };

        const favIds = StorageManager.userProgress.favoriteItemIds || [];
        const idx = favIds.indexOf(itemId);

        if (idx !== -1) {
            favIds.splice(idx, 1);
            if (item) item.favorite = false;
            this.showToast(`Removed "${item.word || 'Word'}" from Favorites.`, 'info');
        } else {
            favIds.push(itemId);
            if (item) item.favorite = true;
            this.showToast(`Added "${item.word || 'Word'}" to Favorites! ⭐`, 'success');
        }

        StorageManager.userProgress.favoriteItemIds = favIds;
        StorageManager.saveUserProgress();

        if (this.dictationState.isFinished) {
            this.renderDictationCard();
        } else if (this.dictationState.isRevealed) {
            this.renderDictationCard();
        }
    }

    setCurrentDictationWordStatus(status) {
        const currentItem = this.dictationState.items[this.dictationState.currentIndex];
        if (currentItem && currentItem.id) {
            this.setDictationWordStatus(currentItem.id, status);
        }
    }

    toggleCurrentDictationWordFavorite() {
        const currentItem = this.dictationState.items[this.dictationState.currentIndex];
        if (currentItem && currentItem.id) {
            this.toggleDictationWordFavorite(currentItem.id);
        }
    }

    playDictationCurrentWord() {
        const item = this.dictationState.items[this.dictationState.currentIndex];
        if (item && item.word) {
            this.playAudioText(item.word, 'btn-dictation-listen');
        }
    }

    toggleDictationFlip() {
        this.dictationState.isRevealed = !this.dictationState.isRevealed;
        this.renderDictationCard();
    }

    navigateDictation(direction) {
        if (this.dictationState.isAutoPlaying) {
            this.stopDictationAutoPlay();
        }

        const currentItem = this.dictationState.items[this.dictationState.currentIndex];
        if (currentItem) {
            StorageManager.recordDailyWordProgress(currentItem.id);
        }

        if (direction === 1) {
            if (this.dictationState.currentIndex >= this.dictationState.items.length - 1) {
                this.dictationState.isFinished = true;
                this.renderDictationCard();
                this.showToast('Dictation session completed! 🎉', 'success');
                return;
            }
            this.dictationState.currentIndex++;
        } else if (direction === -1) {
            if (this.dictationState.currentIndex > 0) {
                this.dictationState.currentIndex--;
            }
        }

        this.dictationState.isRevealed = false; // Details hidden by default for next/prev word
        this.renderDictationCard();
        setTimeout(() => this.playDictationCurrentWord(), 200);
    }

    setDictationAutoPlayDuration(seconds) {
        this.dictationState.autoPlaySeconds = Math.max(3, parseInt(seconds, 10) || 10);
        if (this.dictationState.isAutoPlaying) {
            this.startDictationAutoPlay(); // Restart cycle with new configured duration
        }
    }

    toggleDictationAutoPlay() {
        if (this.dictationState.isAutoPlaying) {
            this.stopDictationAutoPlay();
            this.showToast('Auto play paused ⏸️', 'info');
        } else {
            this.startDictationAutoPlay();
            this.showToast(`Auto play started ▶️ (${this.dictationState.autoPlaySeconds}s per word)`, 'info');
        }
    }

    startDictationAutoPlay() {
        this.stopDictationAutoPlay();
        this.dictationState.isAutoPlaying = true;

        const btnIcon = document.getElementById('dictation-autoplay-btn-icon');
        const btnText = document.getElementById('dictation-autoplay-btn-text');
        const btn = document.getElementById('btn-dictation-toggle-autoplay');

        if (btnIcon) btnIcon.textContent = '⏸️';
        if (btnText) btnText.textContent = 'Pause Auto Play';
        if (btn) btn.className = 'px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 animate-pulse';

        this.runDictationAutoPlayCycle();
    }

    runDictationAutoPlayCycle() {
        if (!this.dictationState.isAutoPlaying || this.dictationState.isFinished) return;

        this.dictationState.isRevealed = false;
        this.renderDictationCard();

        let elapsed = 0;
        const totalSec = this.dictationState.autoPlaySeconds;
        let playCount = 0;

        const playAudio = () => {
            if (!this.dictationState.isAutoPlaying) return;
            playCount++;
            this.playDictationCurrentWord();
        };

        // Play audio immediately at t=0
        playAudio();

        // Repeated audio playback every 3 seconds
        this.dictationState.autoPlaySubTimer = setInterval(() => {
            if (!this.dictationState.isAutoPlaying) return;
            playAudio();
        }, 3000);

        // Update countdown status every 1 second
        const statusElem = document.getElementById('dictation-autoplay-status');
        if (statusElem) {
            statusElem.textContent = `⏳ Next word in ${totalSec}s... (Audio repeat every 3s)`;
        }

        this.dictationState.countdownTimer = setInterval(() => {
            if (!this.dictationState.isAutoPlaying) return;
            elapsed++;
            const remaining = Math.max(0, totalSec - elapsed);
            if (statusElem) {
                statusElem.textContent = `⏳ Next word in ${remaining}s... (Played ${playCount} times)`;
            }

            if (elapsed >= totalSec) {
                clearInterval(this.dictationState.countdownTimer);
                clearInterval(this.dictationState.autoPlaySubTimer);

                if (this.dictationState.currentIndex < this.dictationState.items.length - 1) {
                    this.dictationState.currentIndex++;
                    this.runDictationAutoPlayCycle();
                } else {
                    this.stopDictationAutoPlay();
                    this.dictationState.isFinished = true;
                    this.renderDictationCard();
                    this.showToast('Dictation completed! 🎉', 'success');
                }
            }
        }, 1000);
    }

    stopDictationAutoPlay() {
        this.dictationState.isAutoPlaying = false;
        if (this.dictationState.countdownTimer) clearInterval(this.dictationState.countdownTimer);
        if (this.dictationState.autoPlaySubTimer) clearInterval(this.dictationState.autoPlaySubTimer);
        if (this.dictationState.autoPlayTimer) clearTimeout(this.dictationState.autoPlayTimer);

        const btnIcon = document.getElementById('dictation-autoplay-btn-icon');
        const btnText = document.getElementById('dictation-autoplay-btn-text');
        const btn = document.getElementById('btn-dictation-toggle-autoplay');
        const statusElem = document.getElementById('dictation-autoplay-status');

        if (btnIcon) btnIcon.textContent = '▶️';
        if (btnText) btnText.textContent = 'Start Auto Play';
        if (btn) btn.className = 'px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5';
        if (statusElem) statusElem.textContent = 'Play audio every 3s within duration';
    }

    toggleDictationHandsFree() {
        if (!this.dictationVoiceCommander) {
            this.dictationVoiceCommander = new DictationVoiceCommander(
                (action, phrase) => this.handleDictationVoiceCommand(action, phrase),
                (status) => this.handleDictationVoiceStatusChange(status)
            );
        }

        if (!this.dictationVoiceCommander.isSupported) {
            this.showToast('Voice control requires Chrome, Edge, or Safari with Web Speech recognition support.', 'warning');
            return;
        }

        if (this.dictationVoiceCommander.isListening || this.dictationVoiceCommander.shouldKeepListening) {
            this.stopDictationHandsFree();
            this.showToast('Hands-Free mode turned OFF 🎙️', 'info');
        } else {
            this.startDictationHandsFree();
            this.showToast('Hands-Free listening active! Say "Next" or "下一個" 🗣️', 'success');
        }
    }

    startDictationHandsFree() {
        if (!this.dictationVoiceCommander) {
            this.dictationVoiceCommander = new DictationVoiceCommander(
                (action, phrase) => this.handleDictationVoiceCommand(action, phrase),
                (status) => this.handleDictationVoiceStatusChange(status)
            );
        }
        this.dictationVoiceCommander.start();
        this.updateDictationHandsFreeUI(true);
    }

    stopDictationHandsFree() {
        if (this.dictationVoiceCommander) {
            this.dictationVoiceCommander.stop();
        }
        this.updateDictationHandsFreeUI(false);
    }

    handleDictationVoiceStatusChange(status) {
        if (status === 'listening') {
            this.updateDictationHandsFreeUI(true);
        } else if (status === 'stopped') {
            this.updateDictationHandsFreeUI(false);
        } else if (status === 'permission_denied') {
            this.updateDictationHandsFreeUI(false);
            this.showToast('Microphone access was denied. Please allow microphone permissions in your browser.', 'error');
        }
    }

    updateDictationHandsFreeUI(isActive) {
        const iconWrap = document.getElementById('dictation-handsfree-icon-wrap');
        const activeTag = document.getElementById('dictation-handsfree-active-tag');
        const statusElem = document.getElementById('dictation-handsfree-status');
        const btnIcon = document.getElementById('dictation-handsfree-btn-icon');
        const btnText = document.getElementById('dictation-handsfree-btn-text');
        const btn = document.getElementById('btn-dictation-toggle-handsfree');

        if (isActive) {
            if (iconWrap) {
                iconWrap.className = 'p-2 bg-emerald-500/20 text-emerald-400 rounded-xl text-base ring-2 ring-emerald-500/50 animate-pulse';
            }
            if (activeTag) {
                activeTag.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse';
                activeTag.textContent = 'LISTENING 🎙️';
            }
            if (statusElem) {
                statusElem.textContent = 'Speak "Next" / "下一個" to advance, "Repeat" / "再聽" to replay';
            }
            if (btnIcon) btnIcon.textContent = '🔴';
            if (btnText) btnText.textContent = 'Pause Hands-Free';
            if (btn) {
                btn.className = 'px-3.5 py-1.5 bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-300 border border-emerald-500/50 font-bold text-xs rounded-xl shadow-md shadow-emerald-500/10 transition-all flex items-center gap-1.5 ring-1 ring-emerald-500/30 whitespace-nowrap';
            }
        } else {
            if (iconWrap) {
                iconWrap.className = 'p-2 bg-purple-500/10 text-purple-400 rounded-xl text-base transition-all';
            }
            if (activeTag) {
                activeTag.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700';
                activeTag.textContent = 'OFF';
            }
            if (statusElem) {
                statusElem.textContent = 'Say "next" or "下一個" to advance words';
            }
            if (btnIcon) btnIcon.textContent = '🎙️';
            if (btnText) btnText.textContent = 'Enable Hands-Free 免提';
            if (btn) {
                btn.className = 'px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-500/30 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 whitespace-nowrap';
            }
        }
    }

    handleDictationVoiceCommand(action, phrase) {
        if (!this.viewDictationMode || this.viewDictationMode.classList.contains('hidden')) return;
        if (this.dictationState && this.dictationState.isFinished) return;

        const pill = document.getElementById('dictation-voice-pill');
        if (pill) {
            let label = `🗣️ Heard: "${phrase}"`;
            if (action === 'next') label += ' → Next Word ⏩';
            else if (action === 'repeat') label += ' → Replaying 🔁';
            else if (action === 'flip') label += ' → Flip Card 👁️';
            else if (action === 'previous') label += ' → Prev Word ⏪';

            pill.textContent = label;
            pill.classList.remove('hidden');
            clearTimeout(this._voicePillTimer);
            this._voicePillTimer = setTimeout(() => {
                if (pill) pill.classList.add('hidden');
            }, 1800);
        }

        if (action === 'next') {
            this.navigateDictation(1);
        } else if (action === 'repeat') {
            this.playDictationCurrentWord();
        } else if (action === 'flip') {
            this.toggleDictationFlip();
        } else if (action === 'previous') {
            this.navigateDictation(-1);
        }
    }

    exitDictationMode() {
        if (this.dictationState && !this.dictationState.isFinished && Array.isArray(this.dictationState.items) && this.dictationState.items.length > 0) {
            if (this.dictationState.currentIndex > 0 || this.dictationState.elapsedSeconds >= 3) {
                const sessionPayload = {
                    profileId: this.activeProfile ? this.activeProfile.id : null,
                    profileName: this.activeProfile ? this.activeProfile.name : 'Deck',
                    items: this.dictationState.items,
                    currentIndex: this.dictationState.currentIndex,
                    elapsedSeconds: this.dictationState.elapsedSeconds,
                    filterScope: this.dictationState.filterScope || 'all',
                    savedAt: new Date().toISOString()
                };
                StorageManager.saveInProgressDictation(sessionPayload);
                this.showToast(`Dictation progress auto-saved at Word ${this.dictationState.currentIndex + 1}. 💾`, 'info');
            }
        }
        this.stopDictationAutoPlay();
        this.stopDictationStopwatch();
        this.stopDictationHandsFree();
        this.switchView('profile-detail', { profileId: this.activeProfile ? this.activeProfile.id : null });
    }

    // ==========================================
    // Create Profile Modal & Live Parser Handlers
    // ==========================================
    openCreateProfileModal() {
        this.draftParsedItems = [];
        document.getElementById('input-profile-name').value = '';
        document.getElementById('input-profile-category').value = 'General';
        document.getElementById('input-profile-desc').value = '';
        document.getElementById('input-paste-text').value = '';
        document.getElementById('parsed-items-count').textContent = '0 items parsed';
        document.getElementById('parser-preview-tbody').innerHTML = '<tr><td colspan="5" class="py-6 text-center text-slate-500 text-xs">Paste Cantonese words or upload a CSV/JSON file to preview parsed terms live.</td></tr>';

        this.modalCreateProfile.classList.remove('hidden');
    }

    closeCreateProfileModal() {
        if (this.modalCreateProfile) {
            this.modalCreateProfile.classList.add('hidden');
        }
    }

    handleTextareaParsePreview() {
        const rawText = document.getElementById('input-paste-text').value;
        const autoEnrichCheckbox = document.getElementById('chk-auto-generate-on-parse');
        const shouldEnrich = autoEnrichCheckbox ? autoEnrichCheckbox.checked : true;

        const parsed = ParserEngine.parseText(rawText, shouldEnrich);
        this.draftParsedItems = parsed;
        this.renderLiveParserTable();
    }

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const autoEnrichCheckbox = document.getElementById('chk-auto-generate-on-parse');
        const shouldEnrich = autoEnrichCheckbox ? autoEnrichCheckbox.checked : true;

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            if (file.name.endsWith('.json')) {
                this.draftParsedItems = ParserEngine.parseJSON(content, shouldEnrich);
            } else {
                this.draftParsedItems = ParserEngine.parseText(content, shouldEnrich);
            }
            this.renderLiveParserTable();
            this.showToast(`Loaded ${this.draftParsedItems.length} terms from ${file.name}`, 'success');
        };
        reader.readAsText(file);
    }

    triggerAutoGenerateDrafts() {
        if (this.draftParsedItems.length === 0) {
            const rawText = document.getElementById('input-paste-text').value;
            if (rawText.trim()) {
                this.draftParsedItems = ParserEngine.parseText(rawText, true);
            } else {
                this.showToast('Please enter or paste words first.', 'warning');
                return;
            }
        }

        let countEnriched = 0;
        this.draftParsedItems = this.draftParsedItems.map(item => {
            const enriched = CantoneseDictionary.enrichItem(item, true);
            if (enriched.autoGenerated) countEnriched++;
            return enriched;
        });

        this.renderLiveParserTable();
        this.showToast(`✨ Generated details & pictures for ${this.draftParsedItems.length} word(s)!`, 'success');
    }

    triggerAutoGeneratePicturesOnly() {
        if (this.draftParsedItems.length === 0) {
            const rawText = document.getElementById('input-paste-text').value;
            if (rawText.trim()) {
                this.draftParsedItems = ParserEngine.parseText(rawText, false);
            } else {
                this.showToast('Please enter or paste words first.', 'warning');
                return;
            }
        }

        let countImages = 0;
        this.draftParsedItems = this.draftParsedItems.map(item => {
            const topicImg = CantoneseDictionary.getTopicImage(item.word, item.meaning || item.meaning_zh);
            if (topicImg) {
                item.image = topicImg;
                item.autoGeneratedImage = true;
                countImages++;
            }
            return item;
        });

        this.renderLiveParserTable();
        this.showToast(`🖼️ Generated pictures for ${countImages} word(s) while preserving your text details!`, 'success');
    }

    downloadCSVTemplate() {
        const csvContent = "data:text/csv;charset=utf-8," + encodeURIComponent(
            "word,jyutping,meaning_zh,meaning,example,example_meaning,image\n" +
            "蛋撻,daan6 taat3,蛋撻 / 酥皮雞蛋塔,Egg Tart,呢間餅店嘅酥皮蛋撻好出名。,This bakery's egg tarts are famous.,https://images.unsplash.com/photo-1587314168485-3236d6710814\n" +
            "凍檸茶,dung3 ning4 caa4,凍檸茶 / 冰檸檬茶,Iced Lemon Tea,唔該要一杯凍檸茶，少甜走冰！,One iced lemon tea please, less sweet and no ice!,https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd\n" +
            "你好,nei5 hou2,你好 / 招呼問候,Hello / How are you,你好！很高興認識你。,Hello! Nice to meet you.,https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2\n" +
            "多謝,do1 ze6,多謝 / 感謝致謝,Thank you (for gifts / favors),多謝你的禮物，我好喜歡！,Thank you for your gift, I really like it!,https://images.unsplash.com/photo-1549465220-1a8b9238cd48\n"
        );
        const anchor = document.createElement('a');
        anchor.setAttribute("href", csvContent);
        anchor.setAttribute("download", "cantonese_vocab_template.csv");
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        this.showToast('Downloaded sample CSV template!', 'success');
    }

    renderLiveParserTable() {
        const tbody = document.getElementById('parser-preview-tbody');
        document.getElementById('parsed-items-count').textContent = `${this.draftParsedItems.length} items parsed`;

        if (this.draftParsedItems.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="py-6 text-center text-slate-500 text-xs">No valid vocabulary terms parsed yet.</td></tr>';
            return;
        }

        tbody.innerHTML = '';
        this.draftParsedItems.forEach((item, idx) => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-slate-800/60 hover:bg-slate-800/40 transition-colors text-xs text-slate-300';
            
            const badge = item.autoGenerated ? '<span class="ml-1 px-1.5 py-0.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded text-[10px]">✨ Auto</span>' : '';
            const imgPreview = item.image ? `<img src="${this.escapeHTML(item.image)}" alt="preview" class="w-7 h-7 rounded object-cover border border-slate-700 inline-block mr-1" onerror="this.style.display='none'">` : '';

            tr.innerHTML = `
                <td class="py-2 px-2.5 font-cantonese font-bold text-slate-100 min-w-[120px]">
                    <div class="flex items-center gap-1">
                        <input type="text" value="${this.escapeHTML(item.word)}" onchange="window.UIManager.updateDraftItemField(${idx}, 'word', this.value)" class="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-100 focus:outline-none focus:border-sky-500 font-cantonese">
                        ${badge}
                    </div>
                </td>
                <td class="py-2 px-2.5 min-w-[100px]">
                    <input type="text" value="${this.escapeHTML(item.jyutping)}" placeholder="Jyutping" onchange="window.UIManager.updateDraftItemField(${idx}, 'jyutping', this.value)" class="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs font-mono text-sky-400 focus:outline-none focus:border-sky-500">
                </td>
                <td class="py-2 px-2.5 min-w-[120px]">
                    <input type="text" value="${this.escapeHTML(item.meaning)}" placeholder="English Meaning" onchange="window.UIManager.updateDraftItemField(${idx}, 'meaning', this.value)" class="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-sky-500">
                </td>
                <td class="py-2 px-2.5 min-w-[140px]">
                    <input type="text" value="${this.escapeHTML(item.example)}" placeholder="Example sentence" onchange="window.UIManager.updateDraftItemField(${idx}, 'example', this.value)" class="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 font-cantonese focus:outline-none focus:border-sky-500">
                </td>
                <td class="py-2 px-2.5 min-w-[150px]">
                    <div class="flex items-center gap-1">
                        ${imgPreview}
                        <input type="text" value="${this.escapeHTML(item.image || '')}" placeholder="Image URL (https://...)" onchange="window.UIManager.updateDraftItemField(${idx}, 'image', this.value)" class="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-400 focus:outline-none focus:border-sky-500 truncate">
                    </div>
                </td>
                <td class="py-2 px-2.5 text-center">
                    <button type="button" onclick="window.UIManager.removeDraftParsedItem(${idx})" class="p-1 text-slate-500 hover:text-rose-400 rounded transition-colors" title="Delete item">✕</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    updateDraftItemField(index, field, value) {
        if (this.draftParsedItems[index]) {
            this.draftParsedItems[index][field] = value.trim();
        }
    }

    removeDraftParsedItem(index) {
        this.draftParsedItems.splice(index, 1);
        this.renderLiveParserTable();
    }

    async handleSaveNewProfile(e) {
        e.preventDefault();

        const name = document.getElementById('input-profile-name').value.trim();
        const category = document.getElementById('input-profile-category').value.trim();
        const desc = document.getElementById('input-profile-desc').value.trim();

        if (!name) {
            this.showToast('Please enter a profile name.', 'warning');
            return;
        }

        if (this.draftParsedItems.length === 0) {
            this.showToast('Please paste or upload at least one vocabulary term.', 'warning');
            return;
        }

        this.showToast('Uploading profile to community...', 'info');

        const newProf = await StorageManager.createProfile(name, category, desc, this.draftParsedItems);
        this.closeCreateProfileModal();
        this.showToast(`✨ Profile "${name}" published successfully!`, 'success');
        this.switchView('profile-detail', { profileId: newProf.id });
    }

    async likeProfile(profileId) {
        const profiles = StorageManager.getProfiles();
        const profile = profiles.find(p => p.id === profileId);
        if (profile) {
            profile.likes = (profile.likes || 0) + 1;
            StorageManager.saveLocalProfiles(profiles);
            if (StorageManager.supabaseClient) {
                try {
                    await StorageManager.supabaseClient.from('profiles').update({ likes: profile.likes }).eq('id', profileId);
                } catch (e) {}
            }
            try {
                await fetch('/api/profiles/like', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ profileId })
                });
            } catch (e) {}
            this.showToast('Upvoted community deck! 👍', 'success');
            this.renderDashboard();
        }
    }

    exportProfileJSON(profileId) {
        const prof = StorageManager.getProfileById(profileId);
        if (!prof) return;

        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(prof, null, 2));
        const dlAnchor = document.createElement('a');
        dlAnchor.setAttribute("href", dataStr);
        dlAnchor.setAttribute("download", `${prof.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_vocab.json`);
        document.body.appendChild(dlAnchor);
        dlAnchor.click();
        dlAnchor.remove();
        this.showToast(`Exported "${prof.name}" as JSON.`, 'info');
    }

    deleteProfileConfirm(profileId) {
        const prof = StorageManager.getProfileById(profileId);
        if (prof && confirm(`Are you sure you want to delete profile "${prof.name}"?`)) {
            StorageManager.deleteProfile(profileId);
            this.showToast(`Deleted profile "${prof.name}".`, 'info');
            this.renderDashboard();
        }
    }

    toggleMastered(itemId) {
        if (!this.activeProfile) return;
        const item = this.activeProfile.items.find(i => i.id === itemId);
        if (item) {
            const masteredIds = StorageManager.userProgress.masteredItemIds || [];
            const idx = masteredIds.indexOf(itemId);
            if (idx !== -1) {
                masteredIds.splice(idx, 1);
                item.mastered = false;
            } else {
                masteredIds.push(itemId);
                item.mastered = true;
                StorageManager.recordDailyWordProgress(itemId);
            }
            StorageManager.userProgress.masteredItemIds = masteredIds;
            StorageManager.saveUserProgress();
            this.renderFilteredFlashcards();
            this.showToast(item.mastered ? 'Marked as Mastered! 🎉' : 'Moved back to Learning.', 'info');
        }
    }

    toggleFavorite(itemId) {
        if (!this.activeProfile) return;
        const item = this.activeProfile.items.find(i => i.id === itemId);
        if (item) {
            const favIds = StorageManager.userProgress.favoriteItemIds || [];
            const idx = favIds.indexOf(itemId);
            if (idx !== -1) {
                favIds.splice(idx, 1);
                item.favorite = false;
            } else {
                favIds.push(itemId);
                item.favorite = true;
            }
            StorageManager.userProgress.favoriteItemIds = favIds;
            StorageManager.saveUserProgress();
            this.renderFilteredFlashcards();
        }
    }

    openVoiceHelpModal() {
        this.modalVoiceHelp.classList.remove('hidden');
        document.getElementById('btn-close-voice-help').onclick = () => {
            this.modalVoiceHelp.classList.add('hidden');
        };
    }

    openTonesGuideModal() {
        const modal = document.getElementById('modal-tones-guide');
        if (modal) modal.classList.remove('hidden');
    }

    closeTonesGuideModal() {
        const modal = document.getElementById('modal-tones-guide');
        if (modal) modal.classList.add('hidden');
    }

    // ==========================================
    // Tone Ear Training Quiz Handlers
    // ==========================================
    initToneQuizMode() {
        const pool = [
            { word: '詩', jyutping: 'si1', tone: 1, toneName: '陰平 (High Level 55)' },
            { word: '史', jyutping: 'si2', tone: 2, toneName: '陰上 (High Rising 25)' },
            { word: '試', jyutping: 'si3', tone: 3, toneName: '陰去 (Mid Level 33)' },
            { word: '時', jyutping: 'si4', tone: 4, toneName: '陽平 (Low Falling 21)' },
            { word: '市', jyutping: 'si5', tone: 5, toneName: '陽上 (Low Rising 23)' },
            { word: '事', jyutping: 'si6', tone: 6, toneName: '陽去 (Low Level 22)' },
            { word: '你好', jyutping: 'nei5 hou2', tone: 5, toneName: '陽上 (Low Rising 23)' },
            { word: '多謝', jyutping: 'do1 ze6', tone: 1, toneName: '陰平 (High Level 55)' },
            { word: '唔該', jyutping: 'm4 goi1', tone: 4, toneName: '陽平 (Low Falling 21)' },
            { word: '食飯', jyutping: 'sik6 faan6', tone: 6, toneName: '陽去 (Low Level 22)' }
        ];

        const shuffled = pool.sort(() => 0.5 - Math.random());
        this.toneQuizState = {
            questions: shuffled.slice(0, 10),
            currentIndex: 0,
            score: 0,
            isFinished: false
        };

        this.renderToneQuizQuestion();
    }

    renderToneQuizQuestion() {
        const card = document.getElementById('tone-quiz-card');
        const summary = document.getElementById('tone-quiz-summary');
        if (!card || !summary) return;

        if (this.toneQuizState.isFinished) {
            card.classList.add('hidden');
            summary.classList.remove('hidden');

            const pct = Math.round((this.toneQuizState.score / this.toneQuizState.questions.length) * 100);
            document.getElementById('tone-quiz-final-score').textContent = `${this.toneQuizState.score} / ${this.toneQuizState.questions.length} (${pct}%)`;
            return;
        }

        card.classList.remove('hidden');
        summary.classList.add('hidden');

        const q = this.toneQuizState.questions[this.toneQuizState.currentIndex];

        document.getElementById('tone-quiz-progress').textContent = `Tone Drill ${this.toneQuizState.currentIndex + 1} of ${this.toneQuizState.questions.length}`;
        document.getElementById('tone-quiz-score-badge').textContent = `Score: ${this.toneQuizState.score}`;
        document.getElementById('tone-quiz-word-prompt').textContent = `Listen: "${q.word}"`;

        const btnAudio = document.getElementById('btn-play-tone-audio');
        if (btnAudio) {
            btnAudio.onclick = () => this.playAudioText(`${q.word}`, 'btn-play-tone-audio');
        }

        setTimeout(() => this.playAudioText(`${q.word}`, 'btn-play-tone-audio'), 200);

        const btns = document.querySelectorAll('.tone-quiz-btn');
        btns.forEach(b => {
            b.disabled = false;
            b.className = 'tone-quiz-btn p-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-2xl text-left transition-all group';
        });
    }

    answerToneQuiz(selectedTone, clickedBtn) {
        const q = this.toneQuizState.questions[this.toneQuizState.currentIndex];
        const isCorrect = selectedTone === q.tone;

        const btns = document.querySelectorAll('.tone-quiz-btn');
        btns.forEach(b => b.disabled = true);

        if (isCorrect) {
            this.toneQuizState.score++;
            clickedBtn.className = 'tone-quiz-btn p-4 bg-emerald-500/20 text-emerald-300 border-2 border-emerald-500 rounded-2xl text-left transition-all font-bold';
            this.showToast(`Correct! Tone ${q.tone} (${q.toneName}) 🎉`, 'success');
        } else {
            clickedBtn.className = 'tone-quiz-btn p-4 bg-rose-500/20 text-rose-300 border-2 border-rose-500 rounded-2xl text-left transition-all font-bold';
            this.showToast(`Incorrect! It was Tone ${q.tone} (${q.toneName}).`, 'error');
        }

        setTimeout(() => {
            this.toneQuizState.currentIndex++;
            if (this.toneQuizState.currentIndex >= this.toneQuizState.questions.length) {
                this.toneQuizState.isFinished = true;
            }
            this.renderToneQuizQuestion();
        }, 1200);
    }

    setAuthMode(mode = 'signin') {
        this.authMode = mode;
        const tabSignIn = document.getElementById('tab-auth-signin');
        const tabRegister = document.getElementById('tab-auth-register');
        const titleElem = document.getElementById('auth-modal-title');
        const subtitleElem = document.getElementById('auth-modal-subtitle');
        const submitLabel = document.getElementById('btn-auth-submit-label');
        const errorAlert = document.getElementById('auth-error-alert');

        if (errorAlert) errorAlert.classList.add('hidden');

        if (mode === 'signin') {
            if (tabSignIn) {
                tabSignIn.className = 'flex-1 py-2 text-xs font-bold rounded-xl transition-all bg-sky-500 text-white shadow-md';
            }
            if (tabRegister) {
                tabRegister.className = 'flex-1 py-2 text-xs font-bold rounded-xl transition-all text-slate-400 hover:text-slate-200';
            }
            if (titleElem) titleElem.textContent = 'Welcome to Cantonese Learner';
            if (subtitleElem) subtitleElem.textContent = 'Sign in to access and sync your Mastered words & Favorites.';
            if (submitLabel) submitLabel.textContent = 'Sign In';
        } else {
            if (tabRegister) {
                tabRegister.className = 'flex-1 py-2 text-xs font-bold rounded-xl transition-all bg-sky-500 text-white shadow-md';
            }
            if (tabSignIn) {
                tabSignIn.className = 'flex-1 py-2 text-xs font-bold rounded-xl transition-all text-slate-400 hover:text-slate-200';
            }
            if (titleElem) titleElem.textContent = 'Create New Account';
            if (subtitleElem) subtitleElem.textContent = 'Register with email & password to save decks and track progress in cloud.';
            if (submitLabel) submitLabel.textContent = 'Create Account';
        }
    }

    openAuthModal() {
        if (this.modalAuth) {
            this.setAuthMode('signin');
            const errorAlert = document.getElementById('auth-error-alert');
            if (errorAlert) errorAlert.classList.add('hidden');
            this.modalAuth.classList.remove('hidden');
        }
    }

    closeAuthModal() {
        if (this.modalAuth) {
            const errorAlert = document.getElementById('auth-error-alert');
            if (errorAlert) errorAlert.classList.add('hidden');
            this.modalAuth.classList.add('hidden');
        }
    }

    async handleAuthChange(user) {
        const btnOpenAuth = document.getElementById('btn-open-auth-modal');
        const userMenu = document.getElementById('user-profile-menu');
        const userAvatarImg = document.getElementById('user-avatar-img');
        const userDisplayName = document.getElementById('user-display-name');
        const userEmailText = document.getElementById('user-email-text');
        const btnNavAdmin = document.getElementById('btn-nav-admin-portal');
        const btnNavAdminHeader = document.getElementById('nav-admin-portal-header-btn');
        const userRoleBadge = document.getElementById('user-role-badge');
        const userDropdownRoleTag = document.getElementById('user-dropdown-role-tag');
        const adminCurrentBadge = document.getElementById('admin-user-current-badge');

        if (user) {
            if (btnOpenAuth) btnOpenAuth.classList.add('hidden');
            if (userMenu) userMenu.classList.remove('hidden');
            if (userAvatarImg) userAvatarImg.src = user.photoURL || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y';
            if (userDisplayName) userDisplayName.textContent = user.displayName || (user.email ? user.email.split('@')[0] : 'Learner');
            if (userEmailText) userEmailText.textContent = user.email || '';

            const role = AuthManager.resolveUserRole(user);
            const isStaff = role === 'admin' || role === 'root';

            if (btnNavAdmin) {
                if (isStaff) btnNavAdmin.classList.remove('hidden');
                else btnNavAdmin.classList.add('hidden');
            }

            if (btnNavAdminHeader) {
                if (isStaff) btnNavAdminHeader.classList.remove('hidden');
                else btnNavAdminHeader.classList.add('hidden');
            }

            if (userRoleBadge) {
                userRoleBadge.textContent = role === 'root' ? '👑 Root' : (role === 'admin' ? '🛡️ Admin' : 'Learner');
                userRoleBadge.classList.remove('hidden');
            }

            if (userDropdownRoleTag) {
                userDropdownRoleTag.textContent = `Role: ${role === 'root' ? '👑 Root Superadmin' : (role === 'admin' ? '🛡️ Admin' : '👤 Standard User')}`;
            }

            if (adminCurrentBadge) {
                adminCurrentBadge.textContent = role === 'root' ? '👑 Root Superadmin' : '🛡️ Platform Admin';
            }
        } else {
            if (btnOpenAuth) btnOpenAuth.classList.remove('hidden');
            if (userMenu) userMenu.classList.add('hidden');
            if (btnNavAdmin) btnNavAdmin.classList.add('hidden');
            if (btnNavAdminHeader) btnNavAdminHeader.classList.add('hidden');
            if (userRoleBadge) userRoleBadge.classList.add('hidden');
        }

        await StorageManager.fetchUserProgress();
        this.renderDashboard();
        if (this.activeProfile) this.renderFilteredFlashcards();
    }

    // ==========================================
    // Admin Portal & RBAC Management Methods
    // ==========================================
    switchAdminTab(tab) {
        this.currentAdminTab = tab;
        const tabUsers = document.getElementById('tab-admin-users');
        const tabDecks = document.getElementById('tab-admin-decks');
        const tabMaint = document.getElementById('tab-admin-maintenance');

        const panelUsers = document.getElementById('admin-panel-users');
        const panelDecks = document.getElementById('admin-panel-decks');
        const panelMaint = document.getElementById('admin-panel-maintenance');

        const activeClasses = 'px-4 py-2 text-xs font-bold rounded-xl transition-all bg-sky-500 text-white shadow-md flex items-center gap-2';
        const inactiveClasses = 'px-4 py-2 text-xs font-bold rounded-xl transition-all text-slate-400 hover:text-slate-200 hover:bg-slate-900 flex items-center gap-2';

        if (tabUsers) tabUsers.className = tab === 'users' ? activeClasses : inactiveClasses;
        if (tabDecks) tabDecks.className = tab === 'decks' ? activeClasses : inactiveClasses;
        if (tabMaint) tabMaint.className = tab === 'maintenance' ? activeClasses : inactiveClasses;

        if (panelUsers) panelUsers.classList.toggle('hidden', tab !== 'users');
        if (panelDecks) panelDecks.classList.toggle('hidden', tab !== 'decks');
        if (panelMaint) panelMaint.classList.toggle('hidden', tab !== 'maintenance');
    }

    async loadAdminData() {
        const user = AuthManager.currentUser;
        if (!user || !user.email) return;

        // 1. Sync any existing registered cloud users from Supabase into backend user directory
        StorageManager.initSupabase();
        if (StorageManager.supabaseClient) {
            try {
                const { data: cloudProgress } = await StorageManager.supabaseClient.from('user_progress').select('user_id, updated_at');
                if (cloudProgress && Array.isArray(cloudProgress)) {
                    for (const cp of cloudProgress) {
                        if (cp.user_id && cp.user_id !== 'guest') {
                            const emailIdentifier = cp.user_id.includes('@') ? cp.user_id : `user-${cp.user_id.slice(0, 8)}@supabase.user`;
                            await AuthManager.syncUserBackend({
                                uid: cp.user_id,
                                email: emailIdentifier,
                                displayName: `Learner (${cp.user_id.slice(0, 6)})`
                            });
                        }
                    }
                }
            } catch (e) {
                console.warn('Supabase cloud user discovery notice:', e);
            }
        }

        try {
            const resp = await fetch(`/api/admin/users?adminEmail=${encodeURIComponent(user.email)}`);
            if (resp.ok) {
                const data = await resp.json();
                this.adminUsersCache = data.users || [];
                this.filterAndRenderAdminUsers();

                const totalUsersElem = document.getElementById('admin-stat-total-users');
                const totalAdminsElem = document.getElementById('admin-stat-total-admins');
                if (totalUsersElem) totalUsersElem.textContent = this.adminUsersCache.length;
                if (totalAdminsElem) {
                    const adminCount = this.adminUsersCache.filter(u => u.role === 'admin' || u.role === 'root').length;
                    totalAdminsElem.textContent = adminCount;
                }
            } else if (resp.status === 403) {
                this.showToast('⛔ Admin authorization failed', 'error');
                this.switchView('dashboard');
                return;
            }
        } catch (e) {
            console.warn('Failed to load admin users:', e);
        }

        this.filterAndRenderAdminDecks();
    }

    filterAndRenderAdminUsers() {
        const tbody = document.getElementById('admin-users-table-body');
        if (!tbody) return;

        const searchInput = document.getElementById('admin-search-users');
        const roleSelect = document.getElementById('admin-filter-role');

        const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const roleFilter = roleSelect ? roleSelect.value : 'all';

        let users = [...(this.adminUsersCache || [])];

        if (q) {
            users = users.filter(u => 
                (u.email && u.email.toLowerCase().includes(q)) || 
                (u.displayName && u.displayName.toLowerCase().includes(q))
            );
        }

        if (roleFilter !== 'all') {
            if (roleFilter === 'disabled') {
                users = users.filter(u => u.status === 'disabled');
            } else {
                users = users.filter(u => u.role === roleFilter);
            }
        }

        if (users.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="py-8 text-center text-slate-500">No users found matching filter.</td></tr>`;
            return;
        }

        tbody.innerHTML = users.map(u => {
            const isRoot = u.role === 'root' || u.isRoot || (u.email && u.email.toLowerCase() === 'canewjour@gmail.com');
            const isAdmin = u.role === 'admin';
            const isActive = u.status === 'active' || !u.status;

            let roleBadge = '<span class="px-2 py-0.5 bg-slate-800 text-slate-400 border border-slate-700 rounded-md text-[11px] font-mono">👤 User</span>';
            if (isRoot) roleBadge = '<span class="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-md text-[11px] font-mono font-bold">👑 Root Superadmin</span>';
            else if (isAdmin) roleBadge = '<span class="px-2 py-0.5 bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded-md text-[11px] font-mono font-bold">🛡️ Admin</span>';

            const statusBadge = isActive
                ? '<span class="px-2 py-0.5 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 rounded-md text-[10px] font-semibold flex items-center gap-1 w-fit"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Active</span>'
                : '<span class="px-2 py-0.5 bg-rose-500/15 text-rose-300 border border-rose-500/30 rounded-md text-[10px] font-semibold flex items-center gap-1 w-fit"><span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span> Disabled</span>';

            const createdDate = u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A';

            return `
                <tr class="hover:bg-slate-900/40 transition-colors">
                    <td class="py-3 px-4">
                        <div class="flex items-center gap-2.5">
                            <img src="https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y" alt="Avatar" class="w-7 h-7 rounded-full bg-slate-800 border border-slate-700">
                            <div>
                                <p class="font-bold text-slate-200">${this.escapeHTML(u.displayName || 'Learner')}</p>
                                <p class="text-[11px] text-slate-400 font-mono">${this.escapeHTML(u.email || '')}</p>
                            </div>
                        </div>
                    </td>
                    <td class="py-3 px-4">${roleBadge}</td>
                    <td class="py-3 px-4">${statusBadge}</td>
                    <td class="py-3 px-4 text-slate-400 font-mono text-[11px]">${createdDate}</td>
                    <td class="py-3 px-4 text-right">
                        <div class="flex items-center justify-end gap-1.5">
                            ${isRoot ? '<span class="text-[11px] text-amber-400/80 font-mono px-2 py-1 bg-amber-500/10 rounded-lg">Protected</span>' : `
                                <select onchange="window.UIManager.handleAdminChangeRole('${u.id}', this.value)" class="bg-slate-900 border border-slate-800 text-[11px] text-slate-200 rounded-lg px-2 py-1 focus:outline-none">
                                    <option value="user" ${u.role === 'user' ? 'selected' : ''}>Role: User</option>
                                    <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Role: Admin</option>
                                </select>
                                <button onclick="window.UIManager.handleAdminToggleStatus('${u.id}', '${u.status}')" title="${isActive ? 'Disable user access' : 'Enable user access'}" class="p-1.5 ${isActive ? 'text-amber-400 hover:bg-amber-500/10' : 'text-emerald-400 hover:bg-emerald-500/10'} rounded-lg border border-slate-800 transition-all text-xs font-semibold">
                                    ${isActive ? '⏸️ Lock' : '▶️ Unlock'}
                                </button>
                                <button onclick="window.UIManager.openAdminResetPasswordModal('${u.id}', '${this.escapeQuotes(u.email || '')}')" title="Reset password" class="p-1.5 text-sky-400 hover:bg-sky-500/10 rounded-lg border border-slate-800 transition-all text-xs">
                                    🔑
                                </button>
                                <button onclick="window.UIManager.handleAdminDeleteUser('${u.id}', '${this.escapeQuotes(u.email || '')}')" title="Permanently delete user" class="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg border border-slate-800 transition-all text-xs">
                                    🗑️
                                </button>
                            `}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    filterAndRenderAdminDecks() {
        const tbody = document.getElementById('admin-decks-table-body');
        if (!tbody) return;

        const profiles = StorageManager.loadProfiles() || [];
        const totalDecksElem = document.getElementById('admin-stat-total-decks');
        const badgeElem = document.getElementById('admin-decks-count-badge');
        if (totalDecksElem) totalDecksElem.textContent = profiles.length;
        if (badgeElem) badgeElem.textContent = `${profiles.length} Decks`;

        const searchInput = document.getElementById('admin-search-decks');
        const q = searchInput ? searchInput.value.toLowerCase().trim() : '';

        let filtered = [...profiles];
        if (q) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(q) || 
                (p.author && p.author.toLowerCase().includes(q)) ||
                (p.category && p.category.toLowerCase().includes(q))
            );
        }

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="py-8 text-center text-slate-500">No community decks found.</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(p => {
            const isFeatured = !!p.featured;
            return `
                <tr class="hover:bg-slate-900/40 transition-colors">
                    <td class="py-3 px-4">
                        <p class="font-bold text-slate-100">${this.escapeHTML(p.name)}</p>
                        <span class="text-[10px] text-sky-400 font-mono">${this.escapeHTML(p.category || 'General')}</span>
                    </td>
                    <td class="py-3 px-4 text-slate-300 text-xs">${this.escapeHTML(p.author || 'Community')}</td>
                    <td class="py-3 px-4 font-mono text-slate-400">${p.items ? p.items.length : 0}</td>
                    <td class="py-3 px-4 text-amber-400 font-mono font-bold">👍 ${p.likes || 0}</td>
                    <td class="py-3 px-4">
                        <button onclick="window.UIManager.handleAdminToggleFeatureDeck('${p.id}', ${!isFeatured})" class="px-2.5 py-1 ${isFeatured ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-slate-900 text-slate-400 border-slate-800'} border rounded-lg text-xs font-semibold transition-all flex items-center gap-1">
                            ${isFeatured ? '⭐ Pinned (Featured)' : '☆ Standard'}
                        </button>
                    </td>
                    <td class="py-3 px-4 text-right">
                        <button onclick="window.UIManager.handleAdminDeleteDeck('${p.id}', '${this.escapeQuotes(p.name)}')" class="px-2.5 py-1 text-rose-400 hover:bg-rose-500/10 border border-slate-800 rounded-lg text-xs transition-all flex items-center gap-1 ml-auto">
                            🗑️ Delete
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    async handleAdminChangeRole(targetUserId, newRole) {
        const user = AuthManager.currentUser;
        if (!user || !user.email) return;

        try {
            const resp = await fetch('/api/admin/users/role', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminEmail: user.email,
                    targetUserId: targetUserId,
                    newRole: newRole
                })
            });
            const data = await resp.json();
            if (resp.ok && data.success) {
                this.showToast(`Role updated to ${newRole.toUpperCase()}!`, 'success');
                this.loadAdminData();
            } else {
                this.showToast(data.error || 'Failed to update user role', 'error');
                this.loadAdminData();
            }
        } catch (e) {
            this.showToast('Error modifying user role', 'error');
        }
    }

    async handleAdminToggleStatus(targetUserId, currentStatus) {
        const user = AuthManager.currentUser;
        if (!user || !user.email) return;

        const newStatus = currentStatus === 'disabled' ? 'active' : 'disabled';
        if (!confirm(`Are you sure you want to ${newStatus === 'disabled' ? 'DISABLE' : 'ENABLE'} this user account?`)) return;

        try {
            const resp = await fetch('/api/admin/users/status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminEmail: user.email,
                    targetUserId: targetUserId,
                    newStatus: newStatus
                })
            });
            const data = await resp.json();
            if (resp.ok && data.success) {
                this.showToast(`User account is now ${newStatus.toUpperCase()}!`, 'success');
                this.loadAdminData();
            } else {
                this.showToast(data.error || 'Failed to change user status', 'error');
            }
        } catch (e) {
            this.showToast('Error modifying user status', 'error');
        }
    }

    async handleAdminDeleteUser(targetUserId, email) {
        const user = AuthManager.currentUser;
        if (!user || !user.email) return;

        if (!confirm(`⚠️ PERMANENT ACTION:\nAre you sure you want to completely delete user ${email}? All user progress will be removed.`)) return;

        try {
            const resp = await fetch('/api/admin/users/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminEmail: user.email,
                    targetUserId: targetUserId
                })
            });
            const data = await resp.json();
            if (resp.ok && data.success) {
                this.showToast(`User ${email} deleted successfully.`, 'info');
                this.loadAdminData();
            } else {
                this.showToast(data.error || 'Failed to delete user', 'error');
            }
        } catch (e) {
            this.showToast('Error deleting user', 'error');
        }
    }

    openAdminResetPasswordModal(targetUserId, email) {
        this.adminTargetResetUserId = targetUserId;
        this.adminTargetResetEmail = email;

        const emailLabel = document.getElementById('admin-reset-target-email');
        if (emailLabel) emailLabel.textContent = email;

        const modal = document.getElementById('modal-admin-reset-password');
        if (modal) modal.classList.remove('hidden');
    }

    async handleAdminSendPasswordResetLink() {
        if (!this.adminTargetResetEmail) return;
        try {
            if (StorageManager.supabaseClient && StorageManager.supabaseClient.auth) {
                const { error } = await StorageManager.supabaseClient.auth.resetPasswordForEmail(this.adminTargetResetEmail, {
                    redirectTo: 'https://cantonese.swiftflowdigital.com/'
                });
                if (error) throw error;
                this.showToast(`✉️ Password reset email sent to ${this.adminTargetResetEmail}!`, 'success');
                const modal = document.getElementById('modal-admin-reset-password');
                if (modal) modal.classList.add('hidden');
            } else {
                this.showToast('Supabase Auth client not initialized', 'warning');
            }
        } catch (e) {
            this.showToast(e.message || 'Failed to dispatch reset email', 'error');
        }
    }

    async handleAdminSetTempPassword(e) {
        e.preventDefault();
        const input = document.getElementById('input-admin-temp-password');
        const tempPass = input ? input.value : '';
        if (!tempPass || tempPass.length < 6) {
            this.showToast('Temporary password must be at least 6 characters.', 'warning');
            return;
        }

        const user = AuthManager.currentUser;
        if (!user || !user.email) return;

        try {
            const resp = await fetch('/api/admin/users/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminEmail: user.email,
                    targetUserId: this.adminTargetResetUserId,
                    newTempPassword: tempPass
                })
            });
            const data = await resp.json();
            if (resp.ok && data.success) {
                this.showToast(`🔑 Temporary password registered for ${this.adminTargetResetEmail}!`, 'success');
                const modal = document.getElementById('modal-admin-reset-password');
                if (modal) modal.classList.add('hidden');
                if (input) input.value = '';
            } else {
                this.showToast(data.error || 'Failed to set temp password', 'error');
            }
        } catch (err) {
            this.showToast('Error registering temp password', 'error');
        }
    }

    async handleAdminToggleFeatureDeck(profileId, featured) {
        const user = AuthManager.currentUser;
        if (!user || !user.email) return;

        try {
            const resp = await fetch('/api/admin/decks/feature', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminEmail: user.email,
                    profileId: profileId,
                    featured: featured
                })
            });
            const data = await resp.json();
            if (resp.ok && data.success) {
                this.showToast(featured ? '⭐ Deck pinned as Featured!' : 'Deck unpinned from Featured', 'success');
                await StorageManager.syncWithServer(() => {
                    this.filterAndRenderAdminDecks();
                    this.renderDashboard();
                });
            } else {
                this.showToast(data.error || 'Failed to toggle featured status', 'error');
            }
        } catch (e) {
            this.showToast('Error modifying deck status', 'error');
        }
    }

    async handleAdminDeleteDeck(profileId, deckName) {
        const user = AuthManager.currentUser;
        if (!user || !user.email) return;

        if (!confirm(`Are you sure you want to delete community deck "${deckName}"?`)) return;

        try {
            const resp = await fetch('/api/admin/decks/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminEmail: user.email,
                    profileId: profileId
                })
            });
            const data = await resp.json();
            if (resp.ok && data.success) {
                this.showToast(`Deck "${deckName}" deleted.`, 'info');
                await StorageManager.syncWithServer(() => {
                    this.filterAndRenderAdminDecks();
                    this.renderDashboard();
                });
            } else {
                this.showToast(data.error || 'Failed to delete deck', 'error');
            }
        } catch (e) {
            this.showToast('Error deleting deck', 'error');
        }
    }

    async handleAdminResetProfilesPrompt() {
        const user = AuthManager.currentUser;
        if (!user || !user.email) return;

        if (!confirm('⚠️ SYSTEM WARNING:\nThis will reset all starter profiles to default factory state. Proceed?')) return;

        try {
            const resp = await fetch('/api/admin/reset-profiles', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminEmail: user.email
                })
            });
            const data = await resp.json();
            if (resp.ok && data.success) {
                this.showToast('✅ Default profiles have been restored to factory settings!', 'success');
                await StorageManager.syncWithServer(() => {
                    this.renderDashboard();
                    this.filterAndRenderAdminDecks();
                });
            } else {
                this.showToast(data.error || 'Failed to reset profiles', 'error');
            }
        } catch (e) {
            this.showToast('Error executing system profiles reset', 'error');
        }
    }

    checkEmailConfirmationRedirect() {
        const hash = window.location.hash || '';
        const search = window.location.search || '';

        const isConfirmed = hash.includes('type=signup') || 
                            hash.includes('type=email_confirmation') || 
                            hash.includes('type=recovery') || 
                            hash.includes('access_token') || 
                            search.includes('type=signup') || 
                            search.includes('type=email_confirmation') ||
                            search.includes('code=');

        if (isConfirmed) {
            // Clean URL hash so token isn't left visible in browser address bar
            try {
                if (window.history && window.history.replaceState) {
                    window.history.replaceState(null, document.title, window.location.pathname);
                }
            } catch (e) {}

            setTimeout(() => {
                const userEmail = (AuthManager.currentUser && AuthManager.currentUser.email) 
                    ? AuthManager.currentUser.email 
                    : (localStorage.getItem('cantonese_learner_user_session_v1') ? JSON.parse(localStorage.getItem('cantonese_learner_user_session_v1')).email : 'Verified Learner');

                const emailElem = document.getElementById('confirmed-user-email');
                if (emailElem && userEmail) emailElem.textContent = userEmail;

                const modal = document.getElementById('modal-email-confirmed');
                if (modal) modal.classList.remove('hidden');

                this.showToast('🎉 Email confirmed! Welcome to Cantonese Learner!', 'success');
            }, 400);
        }
    }

    // ==========================================
    // Voice Recorder Practice Methods
    // ==========================================
    async toggleVoiceRecording() {
        if (!this.voiceRecorder) this.voiceRecorder = new VoiceRecorderEngine();

        const btnRecord = document.getElementById('btn-record-voice');
        const btnPlay = document.getElementById('btn-play-recording');
        const badge = document.getElementById('recording-status-badge');

        if (!this.voiceRecorder.isRecording) {
            const started = await this.voiceRecorder.startRecording();
            if (started) {
                if (btnRecord) {
                    btnRecord.className = 'flex-1 py-2 px-3 bg-rose-600 hover:bg-rose-500 text-white border border-rose-500 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 animate-pulse';
                    btnRecord.innerHTML = '⏹️ Stop Recording';
                }
                if (badge) {
                    badge.className = 'text-[10px] px-2 py-0.5 bg-rose-500/20 text-rose-400 rounded-md font-mono font-bold';
                    badge.textContent = '● Recording...';
                }
                this.showToast('Speak now... Recording your voice!', 'info');
            } else {
                this.showToast('Microphone access denied or unavailable in this browser.', 'error');
            }
        } else {
            const audioUrl = await this.voiceRecorder.stopRecording();
            if (btnRecord) {
                btnRecord.className = 'flex-1 py-2 px-3 bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5';
                btnRecord.innerHTML = '🎙️ Record My Voice';
            }
            if (badge) {
                badge.className = 'text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-md font-mono font-bold';
                badge.textContent = '✓ Recorded';
            }
            if (btnPlay) {
                btnPlay.disabled = false;
                btnPlay.className = 'flex-1 py-2 px-3 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer opacity-100';
            }
            this.showToast('Recording saved! Click "Play Recording" to listen.', 'success');
        }
    }

    playUserRecording() {
        if (this.voiceRecorder && this.voiceRecorder.recordedAudioUrl) {
            this.voiceRecorder.playRecording();
            this.showToast('Playing your voice recording...', 'info');
        }
    }

    showToast(msg, type = 'info') {
        if (!this.toastContainer) return;

        const toast = document.createElement('div');
        let bgClass = 'bg-slate-800 border-slate-700 text-slate-100';
        if (type === 'success') bgClass = 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200';
        if (type === 'error') bgClass = 'bg-rose-950/90 border-rose-500/40 text-rose-200';
        if (type === 'warning') bgClass = 'bg-amber-950/90 border-amber-500/40 text-amber-200';

        toast.className = `px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium shadow-xl backdrop-blur-md flex items-center gap-2 transform transition-all duration-300 translate-y-2 ${bgClass}`;
        toast.innerHTML = `<span>${this.escapeHTML(msg)}</span>`;

        this.toastContainer.appendChild(toast);

        setTimeout(() => toast.classList.remove('translate-y-2'), 10);

        setTimeout(() => {
            toast.classList.add('opacity-0', '-translate-y-2');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ==========================================
    // MODULE 1: REAL-WORLD CANTONESE SCENARIOS & ROLEPLAY (情景對話模擬器)
    // ==========================================
    getBuiltInScenariosData() {
        return [
            {
                id: 'sc-cha-chaan-teng',
                title: '茶餐廳點餐 Ordering at Cha Chaan Teng',
                titleEn: 'Ordering Food & Drinks at a Traditional Hong Kong Cafe',
                category: 'Dining',
                difficulty: 'Beginner',
                emoji: '🥟',
                description: 'Master how to order regular breakfast sets, customize egg styles, and order hot milk tea with less sugar.',
                speakers: {
                    A: { name: 'Customer 顧客', avatar: '👤' },
                    B: { name: 'Waiter 侍應', avatar: '👨‍🍳' }
                },
                keywords: [
                    { word: '常餐', jyutping: 'soeng4 caan1', meaning_zh: '常餐 / 早餐套餐', meaning: 'Regular set meal', example: '唔該，我想要個常餐。', example_meaning: 'Excuse me, I would like a regular set meal.', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80' },
                    { word: '熱奶茶', jyutping: 'jit6 naai5 caa4', meaning_zh: '熱奶茶 / 港式奶茶', meaning: 'Hot Hong Kong milk tea', example: '一杯熱奶茶少甜，唔該。', example_meaning: 'A cup of hot milk tea with less sugar, please.', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80' },
                    { word: '少甜', jyutping: 'siu2 tim4', meaning_zh: '少甜 / 少糖', meaning: 'Less sweet / less sugar', example: '凍檸茶要少甜走冰。', example_meaning: 'Iced lemon tea with less sugar and no ice.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
                    { word: '太陽蛋', jyutping: 'taai3 joeng4 daan2', meaning_zh: '太陽蛋 / 煎單面蛋', meaning: 'Sunny-side up fried egg', example: '煎蛋我要太陽蛋。', example_meaning: 'For the fried egg, I want sunny-side up.', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '唔該！我想叫個常餐，熱奶茶少甜。', jyutping: 'm4 goi1! ngo5 soeng2 giu3 go3 soeng4 caan1, jit6 naai5 caa4 siu2 tim4.', translation: 'Excuse me! I would like a regular set meal, hot milk tea with less sugar.' },
                    { speaker: 'B', text: '好呀，常餐要叉燒湯意粉定牛油多士？', jyutping: 'hou2 aa3, soeng4 caan1 jiu3 caa1 siu1 tong1 ji3 fan2 ding6 ngau4 jau4 do1 si2?', translation: 'Sure, for the set meal do you want char siu soup spaghetti or butter toast?' },
                    { speaker: 'A', text: '叉燒湯意，煎蛋要太陽蛋，唔該曬。', jyutping: 'caa1 siu1 tong1 ji3, zin1 daan2 jiu3 taai3 joeng4 daan2, m4 goi1 saai3.', translation: 'Char siu soup spaghetti, fried egg sunny-side up please, thanks a lot.' },
                    { speaker: 'B', text: '冇問題，寫好咗，陣間幫你送過嚟！', jyutping: 'mou5 man6 tai4, se2 hou2 zo2, zan6 gaan1 bong1 nei5 sung3 gwo3 lai4!', translation: 'No problem, written down, will serve it to you shortly!' }
                ]
            },
            {
                id: 'sc-taxi-cross-tunnel',
                title: '搭的士過海 Taking a Taxi Across Harbour',
                titleEn: 'Giving Directions to a Hong Kong Red Taxi Driver',
                category: 'Transport',
                difficulty: 'Beginner',
                emoji: '🚕',
                description: 'Learn how to give exact destinations, choose harbour tunnels, and request drop-off spots.',
                speakers: {
                    A: { name: 'Passenger 乘客', avatar: '👤' },
                    B: { name: 'Taxi Driver 司機', avatar: '🚕' }
                },
                keywords: [
                    { word: '司機師傅', jyutping: 'si1 gei1 si1 fu2', meaning_zh: '司機師傅 / 的士師傅', meaning: 'Taxi driver (polite title)', example: '司機師傅，去中環碼頭。', example_meaning: 'Taxi driver, to Central Ferry Pier.', image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=600&q=80' },
                    { word: '西隧', jyutping: 'sai1 seoi6', meaning_zh: '西隧 / 西區海底隧道', meaning: 'Western Harbour Crossing Tunnel', example: '行西隧冇咁塞車。', example_meaning: 'Taking the Western Tunnel has less traffic.', image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80' },
                    { word: '塞車', jyutping: 'sak1 ce1', meaning_zh: '塞車 / 交通堵塞', meaning: 'Traffic jam / congested', example: '放工時間好塞車。', example_meaning: 'Traffic is very congested during rush hour.', image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=600&q=80' },
                    { word: '落車', jyutping: 'lok6 ce1', meaning_zh: '落車 / 下車', meaning: 'Get off / drop off', example: '前面燈位有落，唔該！', example_meaning: 'Drop off at the traffic light ahead, please!', image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '司機師傅，去中環天星碼頭，唔該。', jyutping: 'si1 gei1 si1 fu2, heoi3 zung1 waan4 tin1 sing1 maa5 tau4, m4 goi1.', translation: 'Taxi driver, to Central Star Ferry Pier please.' },
                    { speaker: 'B', text: '好，行紅隧定行西隧？而家西隧冇咁塞車。', jyutping: 'hou2, haang4 hung4 seoi6 ding6 haang4 sai1 seoi6? ji4 gaa1 sai1 seoi6 mou5 gam3 sak1 ce1.', translation: 'Okay, take Cross-Harbour Tunnel or Western Tunnel? Western Tunnel is less congested right now.' },
                    { speaker: 'A', text: '行西隧啦，我趕時間，唔該。', jyutping: 'haang4 sai1 seoi6 laa1, ngo5 gon2 si4 gaan3, m4 goi1.', translation: "Let's take Western Tunnel, I'm in a rush, thanks." },
                    { speaker: 'B', text: '收到！前面路口落車得唔得？', jyutping: 'sau1 dou2! cin4 min6 lou6 hau2 lok6 ce1 dak1 m4 dak1?', translation: 'Got it! Is it okay to drop you off at the intersection ahead?' },
                    { speaker: 'A', text: '得㗎，呢度停就得，唔該曬！', jyutping: 'dak1 gaa3, ni1 dou6 ting4 zau6 dak1, m4 goi1 saai3!', translation: 'Sure, stopping here is perfect, thanks a lot!' }
                ]
            },
            {
                id: 'sc-mong-kok-shopping',
                title: '旺角買嘢講價 Shopping & Bargaining in Mong Kok',
                titleEn: 'Asking for Discounts & Bargaining at Local Markets',
                category: 'Shopping',
                difficulty: 'Intermediate',
                emoji: '🛍️',
                description: 'Practice natural street Cantonese bargaining expressions, asking prices, and closing friendly deals.',
                speakers: {
                    A: { name: 'Shopper 顧客', avatar: '🛍️' },
                    B: { name: 'Shopkeeper 老闆', avatar: '🏪' }
                },
                keywords: [
                    { word: '幾多錢', jyutping: 'gei2 do1 cin2', meaning_zh: '幾多錢 / 多少錢', meaning: 'How much money / cost', example: '呢件衫幾多錢啊？', example_meaning: 'How much is this shirt?', image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80' },
                    { word: '平啲', jyutping: 'peng4 di1', meaning_zh: '平啲 / 便宜一點', meaning: 'A bit cheaper / discount', example: '老闆，算平啲啦！', example_meaning: 'Boss, give me a discount please!', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80' },
                    { word: '成交', jyutping: 'sing4 gaau1', meaning_zh: '成交 / 達成交易', meaning: 'Deal! / Agreed', example: '好，二百蚊成交！', example_meaning: 'Alright, 200 dollars, deal!', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '老闆，呢件外套幾多錢啊？', jyutping: 'lou5 baan2, ni1 gin6 ngoi6 tou3 gei2 do1 cin2 aa3?', translation: 'Boss, how much is this jacket?' },
                    { speaker: 'B', text: '呢件好正㗎，原價三百八，算你三百啦！', jyutping: 'ni1 gin6 hou2 zeng3 gaa3, jyun4 gaa3 saam1 baak3 baat3, syun3 nei5 saam1 baak3 laa1!', translation: "This one is great quality, original price 380, I'll give it to you for 300!" },
                    { speaker: 'A', text: '哇，平啲得唔得？二百五蚊得唔得呀？', jyutping: 'waa1, peng4 di1 dak1 m4 dak1? ji6 baak3 ng5 man1 dak1 m4 dak1 aa3?', translation: 'Wow, can it be cheaper? Can you do 250 dollars?' },
                    { speaker: 'B', text: '唉，當交個朋友啦，二百六啦，成交！', jyutping: 'aai1, dong3 gaau1 go3 pang4 jau5 laa1, ji6 baak3 luk6 laa1, sing4 gaau1!', translation: "Alright, let's be friends, 260 dollars, deal!" }
                ]
            },
            {
                id: 'sc-doctor-clinic',
                title: '診所睇醫生 Visiting the Clinic',
                titleEn: 'Describing Symptoms & Doctor Instructions',
                category: 'Medical',
                difficulty: 'Intermediate',
                emoji: '🏥',
                description: 'Learn how to describe fever, sore throat, cough, and understand doctor medication instructions.',
                speakers: {
                    A: { name: 'Doctor 醫生', avatar: '👨‍⚕️' },
                    B: { name: 'Patient 病人', avatar: '🤒' }
                },
                keywords: [
                    { word: '發燒', jyutping: 'faat3 siu1', meaning_zh: '發燒 / 體溫升高', meaning: 'Fever / have a temperature', example: '我尋晚開始發燒。', example_meaning: 'I started having a fever last night.', image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80' },
                    { word: '喉嚨痛', jyutping: 'hau4 lung4 tung3', meaning_zh: '喉嚨痛 / 咽喉腫痛', meaning: 'Sore throat', example: '食嘢嘅時候喉嚨好痛。', example_meaning: 'My throat hurts a lot when eating.', image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80' },
                    { word: '戒口', jyutping: 'gaai3 hau2', meaning_zh: '戒口 / 忌食避口', meaning: 'Avoid certain foods / dietary restrictions', example: '食藥期間記得要戒口。', example_meaning: 'Remember to watch your diet while taking medicine.', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '你好，邊度唔舒服啊？', jyutping: 'nei5 hou2, bin1 dou6 m4 suk6 fuk6 aa3?', translation: 'Hello, where are you feeling unwell?' },
                    { speaker: 'B', text: '我尋日起開始發燒、喉嚨痛同埋有啲咳。', jyutping: 'ngo5 cam4 jat6 hei2 hoi1 ci2 faat3 siu1, hau4 lung4 tung3 tung4 maai4 jau5 di1 kat1.', translation: 'I started having a fever, sore throat and coughing since yesterday.' },
                    { speaker: 'A', text: '擘大口我睇下喉嚨，發炎幾犀利，我開三日消炎藥同退燒藥畀你。', jyutping: 'maak3 daai6 hau2 ngo5 tai2 haa5 hau4 lung4, faat3 jim4 gei2 sai1 lei6, ngo5 hoi1 saam1 jat6 siu1 jim4 joek6 tung4 teoi3 siu1 joek6 bei2 nei5.', translation: "Open your mouth let me check your throat, it's quite inflamed, I'll prescribe 3 days of medication for you." },
                    { speaker: 'B', text: '唔該醫生，使唔使戒口？', jyutping: 'm4 goi1 ji1 sang1, sai2 m4 sai2 gaai3 hau2?', translation: 'Thank you doctor, do I need to avoid certain foods?' },
                    { speaker: 'A', text: '飲多啲溫水，唔好食熱氣煎炸嘢。', jyutping: 'jam2 do1 di1 wan1 seoi2, m4 hou2 sik6 jit6 hei3 zin1 zaa3 je5.', translation: 'Drink plenty of warm water, avoid spicy and fried foods.' }
                ]
            },
            {
                id: 'sc-dim-sum-teahouse',
                title: '飲茶搭檯叫點心 Dim Sum Table Sharing & Tea Ordering',
                titleEn: 'Traditional Hong Kong Yum Cha Etiquette & Tea Service',
                category: 'Dining',
                difficulty: 'Beginner',
                emoji: '🫖',
                description: 'Order famous Chinese teas (Pu-erh, Jasmine, Tieguanyin), share tables politely, and request tea refills.',
                speakers: {
                    A: { name: 'Customer 茶客', avatar: '🍵' },
                    B: { name: 'Host / Waiter 侍應', avatar: '👨‍🍳' }
                },
                keywords: [
                    { word: '搭檯', jyutping: 'daap3 toi2', meaning_zh: '搭檯 / 併桌合坐', meaning: 'Share table (HK dining culture)', example: '唔該兩位，搭檯得唔得？', example_meaning: 'Two people, is sharing a table okay?', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80' },
                    { word: '香片', jyutping: 'hoeng1 pin2', meaning_zh: '香片 / 茉莉花茶', meaning: 'Jasmine tea', example: '我哋想飲壺香片茶。', example_meaning: 'We would like a pot of Jasmine tea.', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80' },
                    { word: '茶位', jyutping: 'caa4 wai2', meaning_zh: '茶位 / 茶水費', meaning: 'Tea cover charge per person', example: '請問茶位幾多錢一位？', example_meaning: 'How much is the tea charge per person?', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '侍應，兩位，請問有冇位啊？', jyutping: 'si6 jing3, loeng5 wai2, cing2 man6 jau5 mou5 wai2 aa3?', translation: 'Waiter, table for two, any seats available please?' },
                    { speaker: 'B', text: '大廳得返一張搭檯，介唔介意？', jyutping: 'daai6 teng1 dak1 faan1 jat1 zoeng1 daap3 toi2, gaai3 m4 gaai3 ji3?', translation: 'Only a shared table left in the main hall, do you mind?' },
                    { speaker: 'A', text: '冇所謂，搭檯都得。請問今日有咩茶？', jyutping: 'mou5 so2 wai5, daap3 toi2 dou1 dak1. cing2 man6 gam1 jat1 jau5 me1 caa4?', translation: "Doesn't matter, sharing is fine. What teas do you have today?" },
                    { speaker: 'B', text: '有普洱、香片、鐵觀音同菊普。', jyutping: 'jau5 pou2 nei2, hoeng1 pin2, tit3 gun1 jam1 tung4 guk1 pou2.', translation: "We have Pu'er, Jasmine, Tieguanyin, and Chrysanthemum Pu'er." },
                    { speaker: 'A', text: '要一壺香片，再開兩位茶位，唔該！', jyutping: 'jiu3 jat1 wu4 hoeng1 pin2, zoi3 hoi1 loeng5 wai2 caa4 wai2, m4 goi1!', translation: 'A pot of Jasmine tea, and 2 tea covers please!' }
                ]
            },
            {
                id: 'sc-mtr-directions',
                title: '搭港鐵與問路 Taking the MTR & Directions',
                titleEn: 'Navigating the Hong Kong Subway & Station Exits',
                category: 'Transport',
                difficulty: 'Beginner',
                emoji: '🚇',
                description: 'Ask for platform directions, interchange lines (轉綫), reload Octopus card (八達通增值), and find the right station exit.',
                speakers: {
                    A: { name: 'Commuter 乘客', avatar: '🎒' },
                    B: { name: 'Station Staff 站務員', avatar: '👮' }
                },
                keywords: [
                    { word: '八達通', jyutping: 'baat3 daat6 tung1', meaning_zh: '八達通 / 智能儲值卡', meaning: 'Octopus card (HK transit card)', example: '唔該幫我張八達通增值一百蚊。', example_meaning: 'Please top up 100 dollars on my Octopus card.', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80' },
                    { word: '轉綫', jyutping: 'zyun3 sin3', meaning_zh: '轉綫 / 換乘地鐵綫', meaning: 'Transfer / interchange train lines', example: '喺金鐘站轉港島綫好方便。', example_meaning: 'Transferring to the Island Line at Admiralty is very convenient.', image: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=600&q=80' },
                    { word: '出口', jyutping: 'ceot1 hau2', meaning_zh: '出口 / 車站出口', meaning: 'Station exit', example: '請問朗豪坊由邊個出口出？', example_meaning: 'Which exit should I take for Langham Place?', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '唔該請問，去銅鑼灣應該喺邊個月台搭車？', jyutping: 'm4 goi1 cing2 man6, heoi3 tung4 lo4 waan1 jing1 goi1 hai2 bin1 go3 jyut6 toi4 daap3 ce1?', translation: 'Excuse me, which platform should I take to go to Causeway Bay?' },
                    { speaker: 'B', text: '你搭荃灣綫去到金鐘站，行過對面月台轉港島綫就得喇。', jyutping: 'nei5 daap3 cyun4 waan1 sin3 heoi3 dou3 gam1 zung1 zaam6, haang4 gwo3 deoi3 min6 jyut6 toi4 zyun3 gong2 dou2 sin3 zau6 dak1 laa3.', translation: 'Take the Tsuen Wan Line to Admiralty station, then walk to the opposite platform to interchange to the Island Line.' },
                    { speaker: 'A', text: '明白！另外請問八達通客服中心喺邊度？我想增值。', jyutping: 'ming4 baak6! ling6 ngoi6 cing2 man6 baat3 daat6 tung1 haak3 fuk6 zung1 sam1 hai2 bin1 dou6? ngo5 soeng2 zang1 zik6.', translation: 'Understood! Also, where is the Customer Service Centre? I would like to top up my Octopus card.' },
                    { speaker: 'B', text: '直行到閘機旁邊就見到客服中心，或者用自動增值機都得。', jyutping: 'zik6 haang4 dou3 zaap6 gei1 pong4 bin1 zau6 gin3 dou2 haak3 fuk6 zung1 sam1, waak6 ze2 jung6 zi6 dung6 zang1 zik6 gei1 dou1 dak1.', translation: 'Walk straight past the turnstiles to see the service desk, or you can use the automatic top-up machine.' },
                    { speaker: 'A', text: '好清晰，唔該曬你！', jyutping: 'hou2 cing1 sik1, m4 goi1 saai3 nei5!', translation: 'Very clear, thank you so much!' }
                ]
            },
            {
                id: 'sc-bubble-tea',
                title: '茶飲店叫凍檸茶 / 珍珠奶茶 Ordering Bubble Tea',
                titleEn: 'Customizing Sweetness & Ice Levels at Modern HK Drink Shops',
                category: 'Dining',
                difficulty: 'Beginner',
                emoji: '🧋',
                description: 'Customize sweetness (微糖/少甜), ice levels (去冰/少冰), and add toppings like pearls (珍珠) and coconut jelly (椰果).',
                speakers: {
                    A: { name: 'Customer 顧客', avatar: '🥤' },
                    B: { name: 'Cashier 店員', avatar: '🧑‍🍳' }
                },
                keywords: [
                    { word: '微糖', jyutping: 'mei4 tong4', meaning_zh: '微糖 / 三分甜', meaning: 'Quarter sweet / 30% sugar', example: '我要一杯黑糖珍奶，微糖。', example_meaning: 'I want a brown sugar pearl milk tea, quarter sugar.', image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80' },
                    { word: '走冰', jyutping: 'zau2 bing1', meaning_zh: '走冰 / 不加冰塊', meaning: 'No ice', example: '天氣凍，杯凍檸茶幫我走冰。', example_meaning: "It's cold today, make my iced lemon tea with no ice.", image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
                    { word: '珍珠', jyutping: 'zan1 zyu1', meaning_zh: '珍珠 / 波霸粉圓', meaning: 'Tapioca pearls (boba)', example: '加五蚊加珍珠。', example_meaning: 'Add 5 dollars for extra pearls.', image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '你好！我想叫一杯黑糖珍珠鮮奶，再要一杯港式凍檸茶。', jyutping: 'nei5 hou2! ngo5 soeng2 giu3 jat1 bui1 hak1 tong4 zan1 zyu1 sin1 naai5, zoi3 jiu3 jat1 bui1 gong2 sik1 dung3 ning4 caa4.', translation: 'Hello! I would like a brown sugar pearl fresh milk, and a Hong Kong iced lemon tea.' },
                    { speaker: 'B', text: '好，甜度同冰量想點樣較？', jyutping: 'hou2, tim4 dou6 tung4 bing1 loeng6 soeng2 dim2 joeng2 gaau3?', translation: 'Sure, how would you like the sweetness and ice levels adjusted?' },
                    { speaker: 'A', text: '珍珠鮮奶微糖少冰，凍檸茶半糖去冰，唔該。', jyutping: 'zan1 zyu1 sin1 naai5 mei4 tong4 siu2 bing1, dung3 ning4 caa4 bun3 tong4 heoi3 bing1, m4 goi1.', translation: 'Pearl fresh milk quarter sugar less ice, iced lemon tea half sugar no ice, please.' },
                    { speaker: 'B', text: '冇問題，總共四十八蚊，請問八達通定現金比錢？', jyutping: 'mou5 man6 tai4, zung2 gung6 sei3 sap6 baat3 man1, cing2 man6 baat3 daat6 tung1 ding6 jin6 gam1 bei2 cin2?', translation: 'No problem, total is 48 dollars. Would you like to pay with Octopus or cash?' },
                    { speaker: 'A', text: '嘟八達通，唔該！', jyutping: 'dut1 baat3 daat6 tung1, m4 goi1!', translation: 'Beep Octopus please!' }
                ]
            },
            {
                id: 'sc-job-interview',
                title: '求職面試與職場交流 Job Interview & Workplace Greeting',
                titleEn: 'Professional Cantonese Workplace Etiquette & Introductions',
                category: 'Workplace',
                difficulty: 'Advanced',
                emoji: '💼',
                description: 'Practice introducing past career experience, greeting hiring managers, discussing deadlines, and Hong Kong business terminology.',
                speakers: {
                    A: { name: 'Interviewer 面試官', avatar: '👩‍💼' },
                    B: { name: 'Candidate 應徵者', avatar: '👨‍💼' }
                },
                keywords: [
                    { word: '跟進', jyutping: 'gan1 zeon3', meaning_zh: '跟進 / 跟進項目進度', meaning: 'Follow up (office project/task)', example: '呢個項目由我親自跟進。', example_meaning: 'I will personally follow up on this project.', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80' },
                    { word: '經驗', jyutping: 'ging1 jim6', meaning_zh: '經驗 / 工作資歷', meaning: 'Work experience', example: '我有五年數碼營銷嘅經驗。', example_meaning: 'I have 5 years of digital marketing experience.', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80' },
                    { word: '開會', jyutping: 'hoi1 wui2', meaning_zh: '開會 / 召開會議', meaning: 'Hold a meeting', example: '我哋聽朝十點開團隊會議。', example_meaning: "We will hold a team meeting tomorrow morning at 10 o'clock.", image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '陳先生早晨，請坐。請你先簡單介紹一下你自己嘅工作背景。', jyutping: 'can4 sin1 saang1 zou2 san4, cing2 co5. cing2 nei5 sin1 gaan2 daan1 gaai3 siu6 jat1 haa5 nei5 zi6 gei2 ge3 gung1 zok3 bui3 ging2.', translation: 'Good morning Mr. Chan, please have a seat. Please briefly introduce your professional background.' },
                    { speaker: 'B', text: '面試官早晨，我喺科技行業有三年項目管理經驗，主要負責團隊協作同跟進客務。', jyutping: 'min6 si3 gun1 zou2 san4, ngo5 hai2 fo1 gei6 hong4 jip6 jau5 saam1 nin4 hong6 muk6 gun2 lei5 ging1 jim6, zyu2 jiu3 fu6 zaak3 tyun4 deoi2 hip3 zok3 tung4 gan1 zeon3 haak3 mou6.', translation: 'Good morning, I have 3 years of project management experience in the tech industry, mainly responsible for team collaboration and client follow-ups.' },
                    { speaker: 'A', text: '如果遇到好趕嘅截止日期（Deadline），你平時會點樣處理？', jyutping: 'jyu4 gwo2 jyu6 dou2 hou2 gon2 ge3 kit3 zi2 jat6 kei4 (Deadline), nei5 ping4 si4 wui5 dim2 joeng2 cyu2 lei5?', translation: 'If you encounter a very tight deadline, how do you usually handle it?' },
                    { speaker: 'B', text: '我會先按輕重緩急排好優先次序，主動同團隊開會溝通，確保準時交貨。', jyutping: 'ngo5 wui5 sin1 on3 hing1 zung6 wun6 gap1 paai4 hou2 jau1 sin1 ci3 zeoi6, zyu2 dung6 tung4 tyun4 deoi2 hoi1 wui2 kau1 tung1, kok3 bou2 zeon2 si4 gaau1 fo3.', translation: 'I will prioritize tasks by urgency and importance, proactively meet with the team to communicate, and ensure timely delivery.' },
                    { speaker: 'A', text: '好好，我哋好欣賞你嘅溝通態度！', jyutping: 'hou2 hou2, ngo5 dei6 hou2 jan1 soeng2 nei5 ge3 kau1 tung1 taai3 dou6!', translation: 'Very good, we appreciate your communication attitude!' }
                ]
            },
            {
                id: 'sc-rent-apartment',
                title: '地產代理租屋睇樓 Renting an Apartment & Flat Viewing',
                titleEn: 'Inquiring About Flat Rentals, Utilities & Lease Terms',
                category: 'Daily',
                difficulty: 'Intermediate',
                emoji: '🏠',
                description: 'Ask about monthly rent (叫價), usable square feet (實用面積), clubhouse amenities (會所), and lease deposits (按金).',
                speakers: {
                    A: { name: 'Tenant 租客', avatar: '🙋‍♂️' },
                    B: { name: 'Property Agent 地產經紀', avatar: '👩‍💼' }
                },
                keywords: [
                    { word: '實用面積', jyutping: 'sat6 jung6 min6 zik1', meaning_zh: '實用面積 / 室內淨面積', meaning: 'Saleable / usable area (sq ft)', example: '呢間屋實用面積有四百五十呎。', example_meaning: 'This flat has a saleable area of 450 square feet.', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80' },
                    { word: '按金', jyutping: 'on3 gam1', meaning_zh: '按金 / 押金保證金', meaning: 'Rental deposit (typically 2 months)', example: '租屋通常要交兩個月按金。', example_meaning: 'Renting a flat usually requires 2 months deposit.', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80' },
                    { word: '交通方便', jyutping: 'gaau1 tung1 fong1 bin6', meaning_zh: '交通方便 / 出行便捷', meaning: 'Convenient transportation', example: '行去地鐵站五分鐘，交通好方便。', example_meaning: '5 minutes walk to the MTR station, very convenient transport.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '陳小姐你好，我想睇下沙田附近兩房嘅租盤，預算萬四蚊左右。', jyutping: 'can4 siu2 ze2 nei5 hou2, ngo5 soeng2 tai2 haa5 saa1 tin4 fu6 gan6 loeng5 fong4 ge3 zou1 pun4, jyu6 syun3 maan6 sei3 man1 zo2 jau6.', translation: 'Hello Ms. Chan, I would like to look at two-bedroom rentals around Sha Tin, budget around $14,000.' },
                    { speaker: 'B', text: '啱啱好！附近有一個高層筍盤，實用面積四百呎，叫價萬三千五。', jyutping: 'ngaam1 ngaam1 hou2! fu6 gan6 jau5 jat1 go3 gou1 cang4 seon2 pun4, sat6 jung6 min6 zik1 sei3 baak3 cek3, giu3 gaa3 maan6 saam1 cin1 ng5.', translation: 'Just right! There is a high-floor good deal nearby, 400 square feet usable, asking $13,500.' },
                    { speaker: 'A', text: '請問包唔包差餉同管理費？大廈有冇電梯？', jyutping: 'cing2 man6 baau1 m4 baau1 caa1 hoeng3 tung4 gun2 lei5 fai3? daai6 haa6 jau5 mou5 din6 tai1?', translation: 'Does it include government rates and management fees? Does the building have an elevator?' },
                    { speaker: 'B', text: '租金包管理費同差餉，大廈有二十四小時保安同新式電梯，行去地鐵站只要五分鐘。', jyutping: 'zou1 gam1 baau1 gun2 lei5 fai3 tung4 caa1 hoeng3, daai6 haa6 jau5 ji6 sap6 sei3 siu4 si4 bou2 on1 tung4 san1 sik1 din6 tai1, haang4 heoi3 dei6 tit3 zaam6 zi2 jiu3 ng5 fan1 zung1.', translation: 'Rent includes management fee and rates. Building has 24-hr security and modern elevators, only 5 mins walk to the station.' },
                    { speaker: 'A', text: '環境聽落好理想，今日可唔可以約去睇樓？', jyutping: 'waan4 ging2 teng1 lok6 hou2 lei5 soeng2, gam1 jat1 ho2 m4 ho2 ji5 joek3 heoi3 tai2 lau2?', translation: 'Sounds very ideal, can we arrange a viewing today?' },
                    { speaker: 'B', text: '冇問題，我即刻聯絡業主攞鎖匙！', jyutping: 'mou5 man6 tai4, ngo5 zik1 hak1 lyun4 lok3 jip6 zyu2 lo2 so2 si4!', translation: 'No problem, I will contact the landlord right away for keys!' }
                ]
            },
            {
                id: 'sc-hk-bakery',
                title: '傳統餅店買蛋撻菠蘿油 Hong Kong Traditional Bakery',
                titleEn: 'Ordering Fresh Warm Pastries at a Neighborhood Bakery',
                category: 'Dining',
                difficulty: 'Beginner',
                emoji: '🍞',
                description: 'Order fresh-out-of-the-oven pastries, choose egg tart crust styles (酥皮定牛油皮), and buy piping hot pineapple buns with thick butter slab (菠蘿油).',
                speakers: {
                    A: { name: 'Customer 顧客', avatar: '😋' },
                    B: { name: 'Baker / Cashier 師傅', avatar: '👨‍🍳' }
                },
                keywords: [
                    { word: '啱啱出爐', jyutping: 'ngaam1 ngaam1 ceot1 lou4', meaning_zh: '啱啱出爐 / 新鮮剛烘焙出爐', meaning: 'Freshly baked / hot out of the oven', example: '呢盤蛋撻啱啱出爐，熱辣辣。', example_meaning: 'This tray of egg tarts is fresh out of the oven, piping hot.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80' },
                    { word: '菠蘿油', jyutping: 'bo1 lo4 jau4', meaning_zh: '菠蘿油 / 菠蘿包夾厚切牛油', meaning: 'Pineapple bun with thick slab of cold butter', example: '食菠蘿油一定要趁熱食。', example_meaning: 'Pineapple bun with butter must be eaten while hot.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
                    { word: '酥皮', jyutping: 'sou1 pei4', meaning_zh: '酥皮 / 千層酥脆撻皮', meaning: 'Flaky puff pastry crust', example: '我鍾意食酥皮蛋撻多過牛油皮。', example_meaning: 'I prefer flaky crust egg tarts over cookie butter crust.', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80' }
                ],
                dialogue: [
                    { speaker: 'A', text: '老闆，請問蛋撻係咪啱啱出爐？有冇酥皮？', jyutping: 'lou5 baan2, cing2 man6 daan2 taat3 hai6 mai6 ngaam1 ngaam1 ceot1 lou4? jau5 mou5 sou1 pei4?', translation: 'Boss, are the egg tarts fresh out of the oven? Do you have flaky crust?' },
                    { speaker: 'B', text: '係呀，啱啱出爐熱辣辣！酥皮同牛油皮都有，幾多個？', jyutping: 'hai6 aa3, ngaam1 ngaam1 ceot1 lou4 jit6 laat6 laat6! sou1 pei4 tung4 ngau4 jau4 pei4 dou1 jau5, gei2 do1 go3?', translation: 'Yes, fresh out of the oven piping hot! Both flaky and butter cookie crust available, how many?' },
                    { speaker: 'A', text: '要半打酥皮蛋撻，再加個菠蘿油夾厚牛油，唔該！', jyutping: 'jiu3 bun3 daa2 sou1 pei4 daan2 taat3, zoi3 gaa1 go3 bo1 lo4 jau4 gaap3 hau5 ngau4 jau4, m4 goi1!', translation: 'Half a dozen flaky crust egg tarts, and a pineapple bun with thick butter, please!' },
                    { speaker: 'B', text: '好，幫你裝入紙袋。菠蘿油趁熱食，牛油溶咗最好食！', jyutping: 'hou2, bong1 nei5 zong1 jap6 zi2 doi6. bo1 lo4 jau4 can3 jit6 sik6, ngau4 jau4 jung4 zo2 zeoi3 hou2 sik6!', translation: 'Sure, packed in a paper bag for you. Eat the pineapple bun while hot, tastes best when the butter melts!' },
                    { speaker: 'A', text: '多謝老闆，好香呀！', jyutping: 'do1 ze6 lou5 baan2, hou2 hoeng1 aa3!', translation: 'Thank you boss, smells amazing!' }
                ]
            }
        ];
    }

    getScenariosData() {
        if (this.scenariosList && Array.isArray(this.scenariosList) && this.scenariosList.length > 0) {
            return this.scenariosList;
        }
        try {
            const cached = localStorage.getItem('cantonese_scenarios_cache');
            if (cached) {
                const parsed = JSON.parse(cached);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    this.scenariosList = parsed;
                    return this.scenariosList;
                }
            }
        } catch (e) {}
        return this.getBuiltInScenariosData();
    }

    async loadScenariosData() {
        try {
            const res = await fetch('/api/scenarios');
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data) && data.length > 0) {
                    this.scenariosList = data;
                    try {
                        localStorage.setItem('cantonese_scenarios_cache', JSON.stringify(data));
                    } catch (e) {}
                    return this.scenariosList;
                }
            }
        } catch (err) {
            console.warn('Could not fetch scenarios from /api/scenarios:', err.message);
        }
        return this.getScenariosData();
    }

    async initScenariosMode() {
        this.scenarioFilter = 'all';
        this.activeScenario = null;
        this.scenarioRoleplayMode = 'all';
        this.revealedLines = new Set();
        
        const selectionView = document.getElementById('scenarios-selection-view');
        const activeRoom = document.getElementById('scenario-active-room');
        if (selectionView) selectionView.classList.remove('hidden');
        if (activeRoom) activeRoom.classList.add('hidden');

        this.renderScenariosGrid();

        // Async sync with /api/scenarios
        await this.loadScenariosData();
        this.renderScenariosGrid();
    }

    filterScenarioCategory(cat, btn) {
        this.scenarioFilter = cat;
        document.querySelectorAll('.scenario-cat-btn').forEach(b => {
            b.className = 'scenario-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-xl text-slate-400 hover:text-slate-200 transition-all';
        });
        if (btn) {
            btn.className = 'scenario-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 transition-all';
        }
        this.renderScenariosGrid();
    }

    renderScenariosGrid() {
        const grid = document.getElementById('scenarios-cards-grid');
        if (!grid) return;

        this.scenarioSortOrder = this.scenarioSortOrder || 'default';
        const scenarios = this.getScenariosData();
        let filtered = this.scenarioFilter === 'all' 
            ? [...scenarios] 
            : (this.scenarioFilter === 'Community'
                ? scenarios.filter(s => s.id.startsWith('sc-user-') || s.id.startsWith('sc-custom-') || s.category === 'Community' || (s.author && s.author !== 'Cantonese Community'))
                : scenarios.filter(s => s.category === this.scenarioFilter));

        // Apply sorting
        if (this.scenarioSortOrder === 'likes') {
            filtered.sort((a, b) => (b.likes || 0) - (a.likes || 0));
        } else if (this.scenarioSortOrder === 'difficulty_asc') {
            const diffMap = { 'Beginner (初級)': 1, 'Intermediate (中級)': 2, 'Advanced (高級)': 3 };
            filtered.sort((a, b) => (diffMap[a.difficulty] || 2) - (diffMap[b.difficulty] || 2));
        } else if (this.scenarioSortOrder === 'difficulty_desc') {
            const diffMap = { 'Beginner (初級)': 1, 'Intermediate (中級)': 2, 'Advanced (高級)': 3 };
            filtered.sort((a, b) => (diffMap[b.difficulty] || 2) - (diffMap[a.difficulty] || 2));
        }

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full py-12 text-center text-slate-500 text-sm glass-card rounded-3xl p-8 border border-slate-800">
                    <p class="text-base text-slate-300 font-bold mb-2">No scenarios found in this category.</p>
                    <p class="text-xs text-slate-500 mb-4">Be the first to create and publish a custom topic for the community!</p>
                    <div class="flex items-center justify-center gap-3">
                        <button onclick="window.UIManager.openCreateScenarioModal('builder')" class="px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all">
                            ➕ Create New Topic
                        </button>
                        <button onclick="window.UIManager.openCreateScenarioModal('upload')" class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl text-xs font-semibold transition-all">
                            📤 Upload JSON
                        </button>
                    </div>
                </div>`;
            return;
        }

        const likedScenarios = new Set(JSON.parse(localStorage.getItem('cantonese_liked_scenarios') || '[]'));

        grid.innerHTML = filtered.map(s => {
            const isCustom = s.id.startsWith('sc-user-') || s.id.startsWith('sc-custom-') || (s.author && s.author !== 'Cantonese Community');
            const isLiked = likedScenarios.has(s.id);
            const likesCount = s.likes || 0;

            return `
            <div onclick="window.UIManager.openScenarioRoom('${s.id}')" class="glass-card rounded-3xl p-6 border ${isCustom ? 'border-emerald-500/40 bg-emerald-950/10' : 'border-slate-800'} hover:border-emerald-500/50 cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between group shadow-xl">
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <span class="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                            ${s.emoji || '💬'}
                        </span>
                        <div class="flex items-center gap-1.5 flex-wrap justify-end">
                            ${isCustom ? '<span class="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-lg text-[9px] font-bold">🌟 User Created</span>' : ''}
                            <span class="px-2.5 py-1 bg-slate-900 border border-slate-800 text-slate-400 rounded-lg text-[10px] font-mono font-bold">${s.category}</span>
                            <span class="px-2.5 py-1 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 rounded-lg text-[10px] font-bold">${s.difficulty}</span>
                        </div>
                    </div>
                    <div>
                        <h3 class="text-base font-extrabold text-slate-100 group-hover:text-emerald-300 transition-colors font-cantonese">
                            ${this.escapeHTML(s.title)}
                        </h3>
                        ${s.author ? `<p class="text-[10px] text-slate-500 mt-0.5">Author: <span class="text-slate-400 font-medium">${this.escapeHTML(s.author)}</span></p>` : ''}
                        <p class="text-[11px] text-slate-400 mt-1 leading-relaxed">
                            ${this.escapeHTML(s.description || '')}
                        </p>
                    </div>
                    <div class="flex items-center gap-2 pt-2 border-t border-slate-800/60 text-[11px] text-slate-400">
                        <span>💬 ${(s.dialogue || []).length} dialogue turns</span>
                        <span>•</span>
                        <span>🔑 ${(s.keywords || []).length} vocabulary terms</span>
                    </div>
                </div>
                <div class="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                    <div class="flex items-center gap-2 text-xs text-slate-300 font-medium">
                        <span>${s.speakers?.A?.avatar || '👤'} vs ${s.speakers?.B?.avatar || '👥'}</span>
                        <!-- Upvote / Like Button -->
                        <button onclick="event.stopPropagation(); window.UIManager.likeScenario('${s.id}')" title="Like / Upvote scenario" class="px-2 py-1 rounded-lg text-[11px] font-mono flex items-center gap-1 border transition-all ${isLiked ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-rose-300 hover:border-rose-500/30'}">
                            <span>❤️</span>
                            <span id="scenario-likes-${s.id}">${likesCount}</span>
                        </button>
                    </div>
                    <span class="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Start Dialogue →
                    </span>
                </div>
            </div>
            `;
        }).join('');
    }

    handleScenarioSortChange(newSort) {
        this.scenarioSortOrder = newSort;
        this.renderScenariosGrid();
    }

    async likeScenario(scenarioId) {
        const likedScenarios = new Set(JSON.parse(localStorage.getItem('cantonese_liked_scenarios') || '[]'));
        if (likedScenarios.has(scenarioId)) {
            this.showToast('You already liked this topic! ❤️', 'info');
            return;
        }

        // Optimistically update badge in UI & local state
        likedScenarios.add(scenarioId);
        try {
            localStorage.setItem('cantonese_liked_scenarios', JSON.stringify([...likedScenarios]));
        } catch (e) {}

        const scenarios = this.getScenariosData();
        const sc = scenarios.find(s => s.id === scenarioId);
        if (sc) {
            sc.likes = (sc.likes || 0) + 1;
            const badge = document.getElementById(`scenario-likes-${scenarioId}`);
            if (badge) badge.textContent = sc.likes;
        }

        try {
            const res = await fetch('/api/scenarios/like', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ scenarioId })
            });
            if (res.ok) {
                const data = await res.json();
                if (sc && data.likes) sc.likes = data.likes;
                this.showToast('Liked topic! ❤️ +1', 'success');
                this.renderScenariosGrid();
            } else {
                this.showToast('Upvoted locally! ❤️', 'success');
            }
        } catch (err) {
            console.warn('Network like failed, saved locally:', err.message);
            this.showToast('Upvoted locally! ❤️', 'success');
        }
    }

    openScenarioRoom(scenarioId) {
        const scenarios = this.getScenariosData();
        const scenario = scenarios.find(s => s.id === scenarioId);
        if (!scenario) return;

        this.activeScenario = scenario;
        this.scenarioRoleplayMode = 'all';
        this.revealedLines = new Set();

        const selectionView = document.getElementById('scenarios-selection-view');
        const activeRoom = document.getElementById('scenario-active-room');
        if (selectionView) selectionView.classList.add('hidden');
        if (activeRoom) activeRoom.classList.remove('hidden');

        const titleElem = document.getElementById('scenario-room-title');
        const descElem = document.getElementById('scenario-room-desc');
        const badgeElem = document.getElementById('scenario-room-badge');
        const deleteBtn = document.getElementById('btn-delete-scenario');

        if (titleElem) titleElem.textContent = `${scenario.emoji || '💬'} ${scenario.title}`;
        if (descElem) descElem.textContent = scenario.description || '';
        if (badgeElem) badgeElem.textContent = scenario.difficulty || 'Beginner';

        const isCustom = scenario.id.startsWith('sc-user-') || scenario.id.startsWith('sc-custom-') || (scenario.author && scenario.author !== 'Cantonese Community');
        if (deleteBtn) {
            if (isCustom) {
                deleteBtn.classList.remove('hidden');
                deleteBtn.classList.add('flex');
            } else {
                deleteBtn.classList.add('hidden');
                deleteBtn.classList.remove('flex');
            }
        }

        this.setScenarioRoleplayMode('all');
        this.renderScenarioDialogue();
    }

    exitScenarioRoom() {
        this.activeScenario = null;
        const selectionView = document.getElementById('scenarios-selection-view');
        const activeRoom = document.getElementById('scenario-active-room');
        if (selectionView) selectionView.classList.remove('hidden');
        if (activeRoom) activeRoom.classList.add('hidden');
    }

    setScenarioRoleplayMode(mode) {
        this.scenarioRoleplayMode = mode;
        const btnAll = document.getElementById('btn-roleplay-all');
        const btnA = document.getElementById('btn-roleplay-a');
        const btnB = document.getElementById('btn-roleplay-b');

        const activeClass = 'px-2.5 py-1 bg-emerald-500/20 text-emerald-300 rounded-lg font-bold text-[11px] transition-all';
        const inactiveClass = 'px-2.5 py-1 text-slate-400 hover:text-slate-200 rounded-lg text-[11px] transition-all';

        if (btnAll) btnAll.className = mode === 'all' ? activeClass : inactiveClass;
        if (btnA) btnA.className = mode === 'A' ? activeClass : inactiveClass;
        if (btnB) btnB.className = mode === 'B' ? activeClass : inactiveClass;

        this.renderScenarioDialogue();
    }

    revealScenarioLine(idx) {
        this.revealedLines.add(idx);
        this.renderScenarioDialogue();
    }

    renderScenarioDialogue() {
        const stream = document.getElementById('scenario-chat-stream');
        if (!stream || !this.activeScenario) return;

        const { speakers, dialogue } = this.activeScenario;

        stream.innerHTML = dialogue.map((line, idx) => {
            const isSpeakerA = line.speaker === 'A';
            const speakerInfo = isSpeakerA ? speakers.A : speakers.B;
            const isHiddenRole = (this.scenarioRoleplayMode === 'A' && isSpeakerA) || (this.scenarioRoleplayMode === 'B' && !isSpeakerA);
            const isRevealed = this.revealedLines.has(idx);

            const bubbleAlign = isSpeakerA ? 'justify-start' : 'justify-end';
            const bubbleBg = isSpeakerA 
                ? 'bg-slate-900 border-slate-800 text-slate-100 rounded-tl-sm' 
                : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-100 rounded-tr-sm';

            return `
                <div class="flex items-start gap-3 ${bubbleAlign} transition-all">
                    ${isSpeakerA ? `
                        <div class="w-9 h-9 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-lg shrink-0 shadow-md">
                            ${speakerInfo.avatar}
                        </div>
                    ` : ''}

                    <div class="max-w-lg space-y-1.5">
                        <div class="flex items-center gap-2 text-[11px] text-slate-400 font-medium ${isSpeakerA ? '' : 'justify-end'}">
                            <span>${speakerInfo.name}</span>
                            ${isHiddenRole ? '<span class="text-[10px] text-amber-400 font-bold font-mono">🎭 Your Turn to Speak</span>' : ''}
                        </div>

                        <div id="scenario-bubble-${idx}" class="p-4 rounded-3xl border ${bubbleBg} shadow-lg space-y-2 transition-all duration-300">
                            ${(isHiddenRole && !isRevealed) ? `
                                <div class="py-2 px-1 text-center space-y-2">
                                    <p class="text-xs text-amber-300/90 font-medium">💬 Practice speaking this line in Cantonese!</p>
                                    <div class="flex items-center justify-center gap-2">
                                        <button onclick="window.UIManager.revealScenarioLine(${idx})" class="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 rounded-xl text-xs font-bold transition-all">
                                            👁️ Reveal Line 顯示台詞
                                        </button>
                                        <button onclick="window.UIManager.playScenarioLine(${idx}, '${this.escapeQuotes(line.text)}')" id="btn-scenario-audio-${idx}" class="p-1.5 bg-slate-800 hover:bg-slate-700 text-sky-400 rounded-xl border border-slate-700 transition-all text-xs" title="Listen Audio">
                                            🔊
                                        </button>
                                    </div>
                                </div>
                            ` : `
                                <div>
                                    <div class="flex items-start justify-between gap-3">
                                        <p class="text-base sm:text-lg font-bold font-cantonese tracking-wide text-slate-100">
                                            ${this.escapeHTML(line.text)}
                                        </p>
                                        <button onclick="window.UIManager.playScenarioLine(${idx}, '${this.escapeQuotes(line.text)}')" id="btn-scenario-audio-${idx}" class="p-2 bg-slate-800/80 hover:bg-slate-700 text-sky-400 hover:text-white rounded-xl border border-slate-700 transition-all shrink-0" title="Play native audio">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>
                                        </button>
                                    </div>
                                    <div class="mt-1 flex flex-wrap items-center gap-1 text-xs font-mono">${this.formatJyutping(line.jyutping)}</div>
                                </div>

                                <div class="pt-2 border-t border-slate-800/60 text-xs text-slate-300 leading-relaxed">
                                    ${this.escapeHTML(line.translation)}
                                </div>
                            `}
                        </div>
                    </div>

                    ${!isSpeakerA ? `
                        <div class="w-9 h-9 rounded-2xl bg-emerald-900/50 border border-emerald-500/40 flex items-center justify-center text-lg shrink-0 shadow-md">
                            ${speakerInfo.avatar}
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');
    }

    playScenarioLine(idx, text) {
        if (!text) return;
        const btn = document.getElementById(`btn-scenario-audio-${idx}`);
        const bubble = document.getElementById(`scenario-bubble-${idx}`);

        if (btn) {
            btn.classList.add('scale-110', 'text-emerald-400', 'bg-emerald-500/20', 'ring-2', 'ring-emerald-400/50');
        }
        if (bubble) {
            bubble.classList.add('ring-2', 'ring-emerald-400', 'karaoke-active-speaker');
        }

        const cleanup = () => {
            if (btn) {
                btn.classList.remove('scale-110', 'text-emerald-400', 'bg-emerald-500/20', 'ring-2', 'ring-emerald-400/50');
            }
            if (bubble) {
                bubble.classList.remove('ring-2', 'ring-emerald-400', 'karaoke-active-speaker');
            }
        };

        if (this.speechEngine) {
            this.speechEngine.speak(text, null, cleanup);
        } else if (window.AudioController) {
            window.AudioController.speak(text, null, cleanup);
        }
    }

    async playFullScenarioAudio() {
        if (!this.activeScenario || !this.activeScenario.dialogue) return;
        const btn = document.getElementById('btn-play-full-scenario');

        // Toggle Stop if currently running
        if (this.isPlayingScenarioStream) {
            this.isPlayingScenarioStream = false;
            if (this.speechEngine) this.speechEngine.stop();
            if (window.AudioController) window.AudioController.stop();
            if (btn) {
                btn.innerHTML = '<span>▶️</span> Play Full Dialogue 播放全對話';
                btn.className = 'px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 rounded-xl text-xs font-bold transition-all flex items-center gap-2';
            }
            this.showToast('Dialogue playback stopped 已停止播放', 'info');
            return;
        }

        this.isPlayingScenarioStream = true;
        if (btn) {
            btn.innerHTML = '<span class="animate-pulse">⏹️</span> Stop Dialogue 停止播放';
            btn.className = 'px-4 py-2.5 bg-rose-950/70 hover:bg-rose-900 text-rose-300 border border-rose-500/40 rounded-xl text-xs font-bold transition-all flex items-center gap-2 animate-pulse';
        }

        this.showToast('Playing full dialogue stream... 正在播放對話', 'info');

        const dialogue = this.activeScenario.dialogue;
        try {
            for (let i = 0; i < dialogue.length; i++) {
                if (!this.isPlayingScenarioStream) break;

                const line = dialogue[i];
                const bubble = document.getElementById(`scenario-bubble-${i}`);
                const lineBtn = document.getElementById(`btn-scenario-audio-${i}`);

                if (bubble) {
                    bubble.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    bubble.classList.add('ring-2', 'ring-emerald-400', 'karaoke-active-speaker');
                }
                if (lineBtn) {
                    lineBtn.classList.add('scale-110', 'text-emerald-400', 'bg-emerald-500/20');
                }

                await new Promise((resolve) => {
                    let done = false;
                    const finish = () => {
                        if (!done) {
                            done = true;
                            resolve();
                        }
                    };
                    const watchdog = setTimeout(finish, 5000);

                    if (this.speechEngine) {
                        this.speechEngine.speak(line.text, null, () => {
                            clearTimeout(watchdog);
                            finish();
                        });
                    } else if (window.AudioController) {
                        window.AudioController.speak(line.text, null, () => {
                            clearTimeout(watchdog);
                            finish();
                        });
                    } else {
                        clearTimeout(watchdog);
                        finish();
                    }
                });

                if (bubble) {
                    bubble.classList.remove('ring-2', 'ring-emerald-400', 'karaoke-active-speaker');
                }
                if (lineBtn) {
                    lineBtn.classList.remove('scale-110', 'text-emerald-400', 'bg-emerald-500/20');
                }

                if (this.isPlayingScenarioStream && i < dialogue.length - 1) {
                    await new Promise(r => setTimeout(r, 450));
                }
            }
        } finally {
            this.isPlayingScenarioStream = false;
            if (btn) {
                btn.innerHTML = '<span>▶️</span> Play Full Dialogue 播放全對話';
                btn.className = 'px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 rounded-xl text-xs font-bold transition-all flex items-center gap-2';
            }
            for (let i = 0; i < dialogue.length; i++) {
                const bubble = document.getElementById(`scenario-bubble-${i}`);
                if (bubble) bubble.classList.remove('ring-2', 'ring-emerald-400', 'karaoke-active-speaker');
                const lineBtn = document.getElementById(`btn-scenario-audio-${i}`);
                if (lineBtn) lineBtn.classList.remove('scale-110', 'text-emerald-400', 'bg-emerald-500/20');
            }
        }
    }

    async importScenarioKeywordsToDeck() {
        if (!this.activeScenario) return;
        const { title, category, keywords } = this.activeScenario;

        try {
            const newDeck = await StorageManager.createProfile(
                `💬 [Scenario] ${title}`,
                category,
                `Vocabulary and phrases extracted from the ${title} dialogue.`,
                keywords
            );

            this.showToast(`Imported ${keywords.length} words to new profile! 📚`, 'success');
            this.switchView('profile-detail', { profileId: newDeck.id });
        } catch (e) {
            this.showToast('Failed to import scenario words: ' + e.message, 'error');
        }
    }

    // ==========================================
    // SCENARIO CREATION & JSON UPLOAD / EXPORT ENGINE
    // ==========================================
    openCreateScenarioModal(initialTab = 'builder') {
        const modal = document.getElementById('modal-create-scenario');
        if (!modal) return;

        // Reset basic fields if empty
        const titleInput = document.getElementById('input-sc-title');
        if (titleInput && !titleInput.value) {
            document.getElementById('input-sc-title').value = '';
            document.getElementById('input-sc-title-en').value = '';
            document.getElementById('input-sc-category').value = 'Daily';
            document.getElementById('input-sc-difficulty').value = 'Beginner';
            document.getElementById('input-sc-emoji').value = '💬';
            document.getElementById('input-sc-desc').value = '';
            document.getElementById('input-sc-speaker-a-name').value = 'Customer 顧客';
            document.getElementById('input-sc-speaker-a-avatar').value = '👤';
            document.getElementById('input-sc-speaker-b-name').value = 'Shopkeeper 店員';
            document.getElementById('input-sc-speaker-b-avatar').value = '🏪';

            // Clear dynamic lists and add starter rows
            const turnsList = document.getElementById('sc-dialogue-turns-list');
            if (turnsList) {
                turnsList.innerHTML = '';
                this.addDialogueTurnRow('A', '唔該，請問呢個幾多錢？', 'm4 goi1, cing2 man6 ni1 go3 gei2 do1 cin2?', 'Excuse me, how much is this one?');
                this.addDialogueTurnRow('B', '呢個五十蚊，買兩個平五蚊！', 'ni1 go3 ng5 sap6 man1, maai5 loeng5 go3 peng4 ng5 man1!', 'This is 50 dollars, buy two get 5 dollars off!');
            }

            const kwList = document.getElementById('sc-keywords-list');
            if (kwList) {
                kwList.innerHTML = '';
                this.addKeywordRow('幾多錢', 'gei2 do1 cin2', 'How much money / price');
                this.addKeywordRow('平啲', 'peng4 di1', 'A bit cheaper / discount');
            }

            // Populate sample into textarea if empty
            const jsonArea = document.getElementById('textarea-scenario-json');
            if (jsonArea && !jsonArea.value) {
                this.loadSampleScenarioTemplate(false);
            }
        }

        this.switchScenarioModalTab(initialTab);
        modal.classList.remove('hidden');
    }

    closeCreateScenarioModal() {
        const modal = document.getElementById('modal-create-scenario');
        if (modal) modal.classList.add('hidden');
    }

    switchScenarioModalTab(tab = 'builder') {
        this.scenarioModalActiveTab = tab;
        const btnBuilder = document.getElementById('tab-scenario-builder-btn');
        const btnUpload = document.getElementById('tab-scenario-upload-btn');
        const contentBuilder = document.getElementById('tab-scenario-builder-content');
        const contentUpload = document.getElementById('tab-scenario-upload-content');

        if (tab === 'builder') {
            if (btnBuilder) btnBuilder.className = 'px-4 py-2 border-b-2 border-emerald-400 text-emerald-300 font-bold text-xs transition-all flex items-center gap-1.5';
            if (btnUpload) btnUpload.className = 'px-4 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 font-medium text-xs transition-all flex items-center gap-1.5';
            if (contentBuilder) contentBuilder.classList.remove('hidden');
            if (contentUpload) contentUpload.classList.add('hidden');
        } else {
            if (btnBuilder) btnBuilder.className = 'px-4 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 font-medium text-xs transition-all flex items-center gap-1.5';
            if (btnUpload) btnUpload.className = 'px-4 py-2 border-b-2 border-emerald-400 text-emerald-300 font-bold text-xs transition-all flex items-center gap-1.5';
            if (contentBuilder) contentBuilder.classList.add('hidden');
            if (contentUpload) contentUpload.classList.remove('hidden');
        }
    }

    loadSampleScenarioTemplate(showToastMessage = true) {
        const sample = {
            title: "深水埗買電腦嘢 Shopping for Tech in Sham Shui Po",
            titleEn: "Buying Computer Parts & Electronics at Golden Computer Arcade",
            category: "Shopping",
            difficulty: "Intermediate",
            emoji: "💻",
            description: "Practice asking for computer parts, checking warranty, and bargaining politely in Sham Shui Po.",
            speakers: {
                A: { name: "Customer 顧客", avatar: "🙋‍♂️" },
                B: { name: "Staff 店員", avatar: "👨‍💻" }
            },
            keywords: [
                { word: "顯示卡", jyutping: "hin2 si6 kaat1", meaning: "Graphics card (GPU)", meaning_zh: "顯示卡 / 顯卡" },
                { word: "保養", jyutping: "bou2 joeng5", meaning: "Warranty / maintenance", meaning_zh: "保養 / 保固期" },
                { word: "行貨", jyutping: "hong4 fo3", meaning: "Official licensed HK goods (with warranty)", meaning_zh: "行貨 / 正品正貨" }
            ],
            dialogue: [
                { speaker: "A", text: "唔該，請問呢張顯示卡幾多錢？有冇現貨？", jyutping: "m4 goi1, cing2 man6 ni1 zoeng1 hin2 si6 kaat1 gei2 do1 cin2? jau5 mou5 jin6 fo3?", translation: "Excuse me, how much is this graphics card? Do you have stock ready?" },
                { speaker: "B", text: "原價四千二，今日優惠減兩百，包三年香港原廠行貨保養！", jyutping: "jyun4 gaa3 sei3 cin1 ji6, gam1 jat1 jau1 wai6 gaam2 loeng5 baak3, baau1 saam1 nin4 hoeng1 gong2 jyun4 cong2 hong4 fo3 bou2 joeng5!", translation: "Original price 4,200, special discount 200 off today, includes 3-year official HK warranty!" },
                { speaker: "A", text: "好抵喎！用八達通定信用卡付款有冇手續費？", jyutping: "hou2 dai2 wo3! jung6 baat3 daat6 tung1 ding6 seon3 jung3 kaat1 fu6 fun2 jau5 mou5 sau2 suk6 fai3?", translation: "Good deal! Is there a surcharge for paying with Octopus or credit card?" },
                { speaker: "B", text: "嘟八達通免手續費，送多塊滑鼠墊畀你！", jyutping: "dut1 baat3 daat6 tung1 min5 sau2 suk6 fai3, sung3 do1 faai3 waat6 syu2 din3 bei2 nei5!", translation: "Octopus has zero surcharge, and I'll throw in a free mousepad for you!" },
                { speaker: "A", text: "正！咁我用八達通，唔該曬！", jyutping: "zeng3! gam2 ngo5 jung6 baat3 daat6 tung1, m4 goi1 saai3!", translation: "Awesome! Then I'll pay with Octopus, thanks a lot!" }
            ]
        };

        // Populate Form
        const titleInput = document.getElementById('input-sc-title');
        if (titleInput) {
            titleInput.value = sample.title;
            document.getElementById('input-sc-title-en').value = sample.titleEn;
            document.getElementById('input-sc-category').value = sample.category;
            document.getElementById('input-sc-difficulty').value = sample.difficulty;
            document.getElementById('input-sc-emoji').value = sample.emoji;
            document.getElementById('input-sc-desc').value = sample.description;
            document.getElementById('input-sc-speaker-a-name').value = sample.speakers.A.name;
            document.getElementById('input-sc-speaker-a-avatar').value = sample.speakers.A.avatar;
            document.getElementById('input-sc-speaker-b-name').value = sample.speakers.B.name;
            document.getElementById('input-sc-speaker-b-avatar').value = sample.speakers.B.avatar;

            const turnsList = document.getElementById('sc-dialogue-turns-list');
            if (turnsList) {
                turnsList.innerHTML = '';
                sample.dialogue.forEach(d => {
                    this.addDialogueTurnRow(d.speaker, d.text, d.jyutping, d.translation);
                });
            }

            const kwList = document.getElementById('sc-keywords-list');
            if (kwList) {
                kwList.innerHTML = '';
                sample.keywords.forEach(k => {
                    this.addKeywordRow(k.word, k.jyutping, k.meaning);
                });
            }
        }

        // Populate JSON Textarea
        const jsonArea = document.getElementById('textarea-scenario-json');
        if (jsonArea) {
            jsonArea.value = JSON.stringify(sample, null, 2);
        }

        if (showToastMessage) {
            this.showToast('Sample scenario loaded! ✨ 可直接編輯或點擊發布', 'success');
        }
    }

    addDialogueTurnRow(speaker = 'A', text = '', jyutping = '', translation = '') {
        const list = document.getElementById('sc-dialogue-turns-list');
        if (!list) return;

        const row = document.createElement('div');
        row.className = 'sc-turn-row p-3 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-2 relative group';
        row.innerHTML = `
            <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-2">
                    <span class="text-[11px] font-bold text-slate-400">Speaker:</span>
                    <select class="sc-turn-speaker bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:border-emerald-500 outline-none">
                        <option value="A" ${speaker === 'A' ? 'selected' : ''}>Speaker A</option>
                        <option value="B" ${speaker === 'B' ? 'selected' : ''}>Speaker B</option>
                    </select>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="window.UIManager.playScenarioLineTest(this)" class="p-1.5 text-xs text-sky-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-all" title="Test Cantonese audio">
                        🔊 Test Audio
                    </button>
                    <button type="button" onclick="window.UIManager.removeDialogueTurnRow(this)" class="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all text-xs" title="Remove line">
                        ✕
                    </button>
                </div>
            </div>
            <div class="space-y-1.5">
                <input type="text" value="${this.escapeQuotes(text)}" placeholder="Cantonese text (廣東話對白) *" class="sc-turn-text w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 font-cantonese focus:border-emerald-500 outline-none">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input type="text" value="${this.escapeQuotes(jyutping)}" placeholder="Jyutping (粵拼, optional)" class="sc-turn-jyutping w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-emerald-400/90 font-mono focus:border-emerald-500 outline-none">
                    <input type="text" value="${this.escapeQuotes(translation)}" placeholder="English translation (英文翻譯)" class="sc-turn-trans w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:border-emerald-500 outline-none">
                </div>
            </div>
        `;
        list.appendChild(row);
    }

    removeDialogueTurnRow(btn) {
        const row = btn.closest('.sc-turn-row');
        if (row) {
            const list = document.getElementById('sc-dialogue-turns-list');
            if (list && list.querySelectorAll('.sc-turn-row').length <= 2) {
                this.showToast('Scenario must keep at least 2 dialogue turns', 'info');
                return;
            }
            row.remove();
        }
    }

    playScenarioLineTest(btn) {
        const row = btn.closest('.sc-turn-row');
        if (!row) return;
        const textInput = row.querySelector('.sc-turn-text');
        const text = textInput ? textInput.value.trim() : '';
        if (!text) {
            this.showToast('Please enter Cantonese text first to test audio', 'info');
            return;
        }
        if (this.speechEngine) {
            this.speechEngine.speak(text);
        } else if (window.AudioController) {
            window.AudioController.speak(text);
        }
    }

    addKeywordRow(word = '', jyutping = '', meaning = '') {
        const list = document.getElementById('sc-keywords-list');
        if (!list) return;

        const row = document.createElement('div');
        row.className = 'sc-keyword-row grid grid-cols-1 sm:grid-cols-7 gap-2 p-2 bg-slate-900/60 rounded-xl border border-slate-800 items-center';
        row.innerHTML = `
            <div class="sm:col-span-2">
                <input type="text" value="${this.escapeQuotes(word)}" placeholder="Word 詞彙 (e.g. 買菜)" class="sc-kw-word w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-100 font-cantonese focus:border-sky-500 outline-none">
            </div>
            <div class="sm:col-span-2">
                <input type="text" value="${this.escapeQuotes(jyutping)}" placeholder="Jyutping (maai5 coi3)" class="sc-kw-jyutping w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-sky-400 font-mono focus:border-sky-500 outline-none">
            </div>
            <div class="sm:col-span-2">
                <input type="text" value="${this.escapeQuotes(meaning)}" placeholder="Meaning (Buy veggies)" class="sc-kw-meaning w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-300 focus:border-sky-500 outline-none">
            </div>
            <div class="flex justify-end">
                <button type="button" onclick="window.UIManager.removeKeywordRow(this)" class="p-1 text-slate-500 hover:text-rose-400 text-xs rounded transition-colors" title="Remove keyword">✕</button>
            </div>
        `;
        list.appendChild(row);
    }

    removeKeywordRow(btn) {
        const row = btn.closest('.sc-keyword-row');
        if (row) row.remove();
    }

    handleScenarioFileUpload(event) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const parsed = JSON.parse(e.target.result);
                const jsonArea = document.getElementById('textarea-scenario-json');
                if (jsonArea) {
                    jsonArea.value = JSON.stringify(parsed, null, 2);
                }
                const status = document.getElementById('scenario-json-status');
                if (status) {
                    status.textContent = `Loaded ${file.name} (${Array.isArray(parsed) ? parsed.length + ' scenarios' : '1 scenario'})`;
                    status.className = 'text-[11px] font-mono text-emerald-400';
                }
                this.showToast(`File "${file.name}" loaded! Click Save to publish. 📥`, 'success');
            } catch (err) {
                this.showToast('Invalid JSON file format: ' + err.message, 'error');
            }
        };
        reader.readAsText(file);
    }

    async saveNewScenario() {
        let payload = null;

        if (this.scenarioModalActiveTab === 'upload') {
            const raw = document.getElementById('textarea-scenario-json')?.value.trim();
            if (!raw) {
                this.showToast('Please provide scenario JSON content', 'error');
                return;
            }
            try {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    payload = { action: 'import', scenarios: parsed };
                } else {
                    payload = { action: 'create', scenario: parsed };
                }
            } catch (err) {
                this.showToast('Invalid JSON format: ' + err.message, 'error');
                return;
            }
        } else {
            // Read visual builder form
            const title = document.getElementById('input-sc-title')?.value.trim();
            if (!title) {
                this.showToast('Scenario title is required (請輸入情景名稱)', 'error');
                document.getElementById('input-sc-title')?.focus();
                return;
            }

            const titleEn = document.getElementById('input-sc-title-en')?.value.trim() || title;
            const category = document.getElementById('input-sc-category')?.value || 'Daily';
            const difficulty = document.getElementById('input-sc-difficulty')?.value || 'Beginner';
            const emoji = document.getElementById('input-sc-emoji')?.value.trim() || '💬';
            const description = document.getElementById('input-sc-desc')?.value.trim() || `User contributed scenario for ${title}`;

            const speakerAName = document.getElementById('input-sc-speaker-a-name')?.value.trim() || 'Customer 顧客';
            const speakerAAvatar = document.getElementById('input-sc-speaker-a-avatar')?.value.trim() || '👤';
            const speakerBName = document.getElementById('input-sc-speaker-b-name')?.value.trim() || 'Shopkeeper 店員';
            const speakerBAvatar = document.getElementById('input-sc-speaker-b-avatar')?.value.trim() || '🏪';

            // Dialogue turns
            const turnRows = document.querySelectorAll('.sc-turn-row');
            const dialogue = [];
            turnRows.forEach(row => {
                const speaker = row.querySelector('.sc-turn-speaker')?.value || 'A';
                const text = row.querySelector('.sc-turn-text')?.value.trim() || '';
                const jyutping = row.querySelector('.sc-turn-jyutping')?.value.trim() || '';
                const translation = row.querySelector('.sc-turn-trans')?.value.trim() || '';
                if (text) {
                    dialogue.push({ speaker, text, jyutping, translation });
                }
            });

            if (dialogue.length < 2) {
                this.showToast('Please add at least 2 dialogue turns with Cantonese text (至少需要兩句對話)', 'error');
                return;
            }

            // Keywords
            const kwRows = document.querySelectorAll('.sc-keyword-row');
            const keywords = [];
            kwRows.forEach(row => {
                const word = row.querySelector('.sc-kw-word')?.value.trim() || '';
                const jyutping = row.querySelector('.sc-kw-jyutping')?.value.trim() || '';
                const meaning = row.querySelector('.sc-kw-meaning')?.value.trim() || '';
                if (word) {
                    keywords.push({ word, jyutping, meaning, meaning_zh: word });
                }
            });

            const authorName = this.authManager && this.authManager.currentUser 
                ? (this.authManager.currentUser.displayName || this.authManager.currentUser.email)
                : 'Community Learner';

            const scenarioObj = {
                id: `sc-user-${Date.now()}`,
                title,
                titleEn,
                category,
                difficulty,
                emoji,
                description,
                author: authorName,
                createdAt: new Date().toISOString(),
                speakers: {
                    A: { name: speakerAName, avatar: speakerAAvatar },
                    B: { name: speakerBName, avatar: speakerBAvatar }
                },
                keywords,
                dialogue
            };

            payload = { action: 'create', scenario: scenarioObj };
        }

        try {
            this.showToast('Saving and publishing scenario... 正在發布', 'info');
            const res = await fetch('/api/scenarios', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            if (res.ok && data.success) {
                if (data.scenarios && Array.isArray(data.scenarios)) {
                    this.scenariosList = data.scenarios;
                } else if (payload.scenario) {
                    this.scenariosList = this.scenariosList || this.getBuiltInScenariosData();
                    this.scenariosList.unshift(payload.scenario);
                }
                try {
                    localStorage.setItem('cantonese_scenarios_cache', JSON.stringify(this.scenariosList));
                } catch (e) {}

                this.closeCreateScenarioModal();
                this.renderScenariosGrid();

                const targetId = data.scenario?.id || payload.scenario?.id;
                this.showToast('Scenario published successfully! 🚀 已成功建立情景', 'success');

                if (targetId) {
                    setTimeout(() => {
                        this.openScenarioRoom(targetId);
                    }, 400);
                }
            } else {
                throw new Error(data.error || 'Server rejected scenario creation');
            }
        } catch (err) {
            console.error('Failed to save scenario:', err);
            // Fallback to local storage if offline
            if (payload.scenario) {
                this.scenariosList = this.scenariosList || this.getBuiltInScenariosData();
                this.scenariosList.unshift(payload.scenario);
                try {
                    localStorage.setItem('cantonese_scenarios_cache', JSON.stringify(this.scenariosList));
                } catch (e) {}
                this.closeCreateScenarioModal();
                this.renderScenariosGrid();
                this.showToast('Saved to local browser cache! (Offline mode) 💾', 'info');
                this.openScenarioRoom(payload.scenario.id);
            } else {
                this.showToast('Error saving scenario: ' + err.message, 'error');
            }
        }
    }

    exportActiveScenarioJSON() {
        if (!this.activeScenario) return;
        const jsonStr = JSON.stringify(this.activeScenario, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const filename = `${this.activeScenario.id || 'cantonese-scenario'}.json`;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.showToast(`Exported "${filename}" successfully! 💾`, 'success');
    }

    async deleteActiveScenario() {
        if (!this.activeScenario) return;
        const scId = this.activeScenario.id;
        const scTitle = this.activeScenario.title;

        if (!confirm(`Are you sure you want to delete this custom topic?\n\n"${scTitle}"`)) {
            return;
        }

        try {
            const res = await fetch('/api/scenarios', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'delete', scenarioId: scId })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                if (data.scenarios) this.scenariosList = data.scenarios;
                else this.scenariosList = (this.scenariosList || []).filter(s => s.id !== scId);
                try {
                    localStorage.setItem('cantonese_scenarios_cache', JSON.stringify(this.scenariosList));
                } catch (e) {}
                this.exitScenarioRoom();
                this.renderScenariosGrid();
                this.showToast('Topic deleted successfully 🗑️', 'info');
            } else {
                throw new Error(data.error || 'Failed to delete scenario');
            }
        } catch (err) {
            this.showToast('Failed to delete topic: ' + err.message, 'error');
        }
    }

    // ==========================================
    // MODULE 2: CANTONESE SENTENCE BUILDER & GRAMMAR SCRAMBLER (造句組句練習)
    // ==========================================
    getSentenceBuilderData() {
        return [
            {
                id: 'sb-1',
                targetZh: '我今日食咗兩籠蝦餃。',
                targetEn: 'I ate two baskets of shrimp dumplings today.',
                category: 'Aspect Marker: 咗 (zo2 - Completed Action)',
                explanation: 'In Cantonese, the aspect particle "咗 (zo2)" directly follows the main verb "食 (sik6)" to indicate that an action has been completed.',
                tokens: ['我', '今日', '食', '咗', '兩籠', '蝦餃']
            },
            {
                id: 'sb-2',
                targetZh: '佢喺旺角買緊新手提電話。',
                targetEn: 'He is currently buying a new mobile phone in Mong Kok.',
                category: 'Aspect Marker: 緊 (gan2 - Continuous Action)',
                explanation: 'The marker "緊 (gan2)" attaches after a verb (買) to indicate ongoing/continuous action (equivalent to English "-ing"). Prepositional location "喺旺角" precedes the verb phrase.',
                tokens: ['佢', '喺旺角', '買', '緊', '新', '手提電話']
            },
            {
                id: 'sb-3',
                targetZh: '唔該幫我執曬呢啲碗碟。',
                targetEn: 'Please help me clear all of these dishes.',
                category: 'Aspect Marker: 曬 (saai3 - Complete/All)',
                explanation: 'The quantificational marker "曬 (saai3)" attaches after verbs to express completeness or "all/entirely" (e.g. 執曬 = clear all).',
                tokens: ['唔該', '幫我', '執', '曬', '呢啲', '碗碟']
            },
            {
                id: 'sb-4',
                targetZh: '我聽日想同朋友去飲茶。',
                targetEn: 'Tomorrow I want to go have dim sum with friends.',
                category: 'Grammar: Prepositional "同" (With)',
                explanation: 'In Cantonese grammar, the comitative marker "同 (with [someone])" comes before the motion/action verb phrase "去飲茶".',
                tokens: ['我', '聽日', '想', '同朋友', '去', '飲茶']
            },
            {
                id: 'sb-5',
                targetZh: '呢間茶餐廳嘅凍奶茶好飲極喇！',
                targetEn: "This cha chaan teng's iced milk tea is extremely delicious!",
                category: 'Grammar: Superlative "極喇" (Extremely)',
                explanation: 'Adjective + "極喇 (gik6 laa3)" is a typical Hong Kong conversational structure meaning "extremely / couldn\'t be more".',
                tokens: ['呢間', '茶餐廳', '嘅', '凍奶茶', '好飲', '極喇']
            },
            {
                id: 'sb-6',
                targetZh: '你幾時去過香港旅行啊？',
                targetEn: 'When have you been to Hong Kong for traveling?',
                category: 'Aspect Marker: 過 (gwo3 - Past Experience)',
                explanation: 'The experiential marker "過 (gwo3)" indicates past experience ("have been to / have tried doing").',
                tokens: ['你', '幾時', '去', '過', '香港', '旅行', '啊']
            },
            {
                id: 'sb-7',
                targetZh: '大家坐埋一齊食飯啦！',
                targetEn: "Let's all sit together and eat!",
                category: 'Aspect Marker: 埋 (maai4 - Convergence/Together)',
                explanation: 'The verbal particle "埋 (maai4)" indicates bringing people or things together into one place (坐埋一齊).',
                tokens: ['大家', '坐', '埋', '一齊', '食飯', '啦']
            },
            {
                id: 'sb-8',
                targetZh: '司機師傅，請喺前面燈位停一停。',
                targetEn: 'Taxi driver, please stop briefly at the traffic light ahead.',
                category: 'Grammar: Verb Reduplication (停一停)',
                explanation: 'Reduplicating a verb with "一" (e.g. 停一停, 試一試) indicates doing an action briefly or casually.',
                tokens: ['司機師傅', '請', '喺前面', '燈位', '停一停']
            }
        ];
    }

    initSentenceBuilderMode() {
        this.sentenceState = {
            currentIndex: 0,
            score: 0,
            streak: 0,
            placedTokens: [],
            availableTokens: []
        };
        this.loadSentenceQuestion(0);
    }

    loadSentenceQuestion(index) {
        const db = this.getSentenceBuilderData();
        if (index >= db.length) {
            index = 0;
            this.sentenceState.currentIndex = 0;
        }

        const sentence = db[index];
        this.sentenceState.currentSentence = sentence;
        this.sentenceState.placedTokens = [];

        // Scramble tokens
        const tokensWithIds = sentence.tokens.map((word, idx) => ({ id: `token-${idx}-${word}`, word }));
        this.sentenceState.availableTokens = [...tokensWithIds].sort(() => 0.5 - Math.random());

        // Update UI
        const tagElem = document.getElementById('sentence-category-tag');
        const indicatorElem = document.getElementById('sentence-index-indicator');
        const enElem = document.getElementById('sentence-target-english');
        const zhElem = document.getElementById('sentence-target-zh');
        const feedbackBox = document.getElementById('sentence-feedback-box');
        const checkBtn = document.getElementById('btn-check-sentence');

        if (tagElem) tagElem.textContent = sentence.category;
        if (indicatorElem) indicatorElem.textContent = `Sentence ${index + 1} of ${db.length}`;
        if (enElem) enElem.textContent = sentence.targetEn;
        if (zhElem) zhElem.textContent = `Target: ${sentence.targetZh}`;
        if (feedbackBox) feedbackBox.classList.add('hidden');

        if (checkBtn) {
            checkBtn.innerHTML = `<span>🔍</span> Check Answer 檢查答案`;
            checkBtn.onclick = () => this.checkSentenceBuilderAnswer();
            checkBtn.className = 'w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-1.5';
        }

        this.renderSentenceTokens();
    }

    renderSentenceTokens() {
        const placedZone = document.getElementById('sentence-placed-zone');
        const wordBank = document.getElementById('sentence-word-bank');
        if (!placedZone || !wordBank) return;

        // Render Placed Slots
        if (this.sentenceState.placedTokens.length === 0) {
            placedZone.innerHTML = `<span id="sentence-placeholder-text" class="text-xs text-slate-500 italic">Tap words below to assemble the Cantonese sentence in correct order...</span>`;
        } else {
            placedZone.innerHTML = this.sentenceState.placedTokens.map((t, idx) => `
                <button type="button" onclick="window.UIManager.removeSentenceToken(${idx})" class="px-3.5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm sm:text-base rounded-2xl shadow-md border border-purple-400/40 hover:bg-rose-600 hover:border-rose-400 hover:from-rose-600 hover:to-pink-600 transition-all font-cantonese flex items-center gap-1 group">
                    <span>${this.escapeHTML(t.word)}</span>
                    <span class="text-[10px] text-purple-200 group-hover:text-white">✕</span>
                </button>
            `).join('');
        }

        // Render Available Word Bank
        if (this.sentenceState.availableTokens.length === 0) {
            wordBank.innerHTML = `<span class="text-xs text-slate-500 italic">All words placed. Click "Check Answer" to verify!</span>`;
        } else {
            wordBank.innerHTML = this.sentenceState.availableTokens.map((t, idx) => `
                <button type="button" onclick="window.UIManager.placeSentenceToken(${idx})" class="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 hover:text-white font-bold text-sm sm:text-base rounded-2xl border border-slate-700 hover:border-purple-500/60 shadow-sm transition-all font-cantonese">
                    ${this.escapeHTML(t.word)}
                </button>
            `).join('');
        }
    }

    placeSentenceToken(availableIdx) {
        const token = this.sentenceState.availableTokens.splice(availableIdx, 1)[0];
        if (token) {
            this.sentenceState.placedTokens.push(token);
            this.renderSentenceTokens();
        }
    }

    removeSentenceToken(placedIdx) {
        const token = this.sentenceState.placedTokens.splice(placedIdx, 1)[0];
        if (token) {
            this.sentenceState.availableTokens.push(token);
            this.renderSentenceTokens();
        }
    }

    clearSentenceBuilderSlots() {
        this.sentenceState.availableTokens.push(...this.sentenceState.placedTokens);
        this.sentenceState.placedTokens = [];
        this.renderSentenceTokens();
    }

    checkSentenceBuilderAnswer() {
        const { currentSentence, placedTokens } = this.sentenceState;
        if (!currentSentence) return;

        const assembledStr = placedTokens.map(t => t.word).join('');
        const cleanTarget = currentSentence.targetZh.replace(/[，。！？\s]/g, '');
        const cleanAssembled = assembledStr.replace(/[，。！？\s]/g, '');

        const feedbackBox = document.getElementById('sentence-feedback-box');
        const feedbackTitle = document.getElementById('sentence-feedback-title');
        const feedbackJyutping = document.getElementById('sentence-feedback-jyutping');
        const feedbackExplanation = document.getElementById('sentence-feedback-explanation');
        const scoreElem = document.getElementById('sentence-score-count');
        const streakElem = document.getElementById('sentence-streak-count');
        const checkBtn = document.getElementById('btn-check-sentence');

        if (cleanAssembled === cleanTarget) {
            // Success
            this.sentenceState.score++;
            this.sentenceState.streak++;
            if (scoreElem) scoreElem.textContent = this.sentenceState.score;
            if (streakElem) streakElem.textContent = `🔥 ${this.sentenceState.streak}`;

            if (feedbackBox) {
                feedbackBox.className = 'p-4 rounded-2xl border bg-emerald-950/40 border-emerald-500/40 text-emerald-200 space-y-1.5 transition-all';
                feedbackBox.classList.remove('hidden');
            }
            if (feedbackTitle) feedbackTitle.innerHTML = `<span class="text-lg">🎉</span> Perfect Sentence! 答啱咗！`;
            if (feedbackJyutping) feedbackJyutping.textContent = currentSentence.targetZh;
            if (feedbackExplanation) feedbackExplanation.textContent = currentSentence.explanation;

            AudioController.speak(currentSentence.targetZh);

            if (checkBtn) {
                checkBtn.innerHTML = `<span>➡️</span> Next Sentence 下一句`;
                checkBtn.className = 'w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5';
                checkBtn.onclick = () => {
                    this.sentenceState.currentIndex++;
                    this.loadSentenceQuestion(this.sentenceState.currentIndex);
                };
            }
        } else {
            // Incorrect
            this.sentenceState.streak = 0;
            if (streakElem) streakElem.textContent = `🔥 0`;

            if (feedbackBox) {
                feedbackBox.className = 'p-4 rounded-2xl border bg-rose-950/40 border-rose-500/40 text-rose-200 space-y-1.5 transition-all animate-bounce';
                feedbackBox.classList.remove('hidden');
            }
            if (feedbackTitle) feedbackTitle.innerHTML = `<span>❌</span> Keep Trying! 未係最地道嘅句式。`;
            if (feedbackJyutping) feedbackJyutping.textContent = `Tip: Check Cantonese aspect marker and preposition positions.`;
            if (feedbackExplanation) feedbackExplanation.textContent = currentSentence.explanation;
        }
    }

    giveSentenceHint() {
        const { currentSentence, placedTokens, availableTokens } = this.sentenceState;
        if (!currentSentence || availableTokens.length === 0) return;

        const nextTargetWord = currentSentence.tokens[placedTokens.length];
        if (!nextTargetWord) return;

        const foundIdx = availableTokens.findIndex(t => t.word === nextTargetWord);
        if (foundIdx !== -1) {
            this.placeSentenceToken(foundIdx);
            this.showToast(`Hint: placed "${nextTargetWord}"`, 'info');
        }
    }

    playSentenceBuilderAudio() {
        if (this.sentenceState && this.sentenceState.currentSentence) {
            AudioController.speak(this.sentenceState.currentSentence.targetZh);
        }
    }

    escapeHTML(str) {
        if (!str) return '';
        return str.replace(/[&<>"']/g, function(m) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            }[m];
        });
    }

    escapeQuotes(str) {
        if (!str) return '';
        return str.replace(/'/g, "\\'").replace(/"/g, '\\"');
    }

    // ==========================================
    // Grade 1 Chinese Reading Mode (課文朗讀與拼音)
    // ==========================================
    async initReadingMode(targetChapterId = null) {
        try {
            if (!this.readingState.chapters || this.readingState.chapters.length === 0) {
                this.readingState.chapters = await StorageManager.getReadingChapters();
            }
        } catch (e) {
            console.warn('Error loading reading chapters:', e);
        }

        if (!this.readingState.chapters || this.readingState.chapters.length === 0) {
            if (typeof DEFAULT_READING_CHAPTERS !== 'undefined') {
                this.readingState.chapters = DEFAULT_READING_CHAPTERS;
            }
        }

        if (targetChapterId) {
            this.readingState.activeChapterId = targetChapterId;
        } else if (!this.readingState.activeChapterId && this.readingState.chapters.length > 0) {
            this.readingState.activeChapterId = this.readingState.chapters[0].id;
        }

        this.renderReadingChapterPills();
        this.renderReadingChapterText();
        this.updateReadingFontSizeLabel();
        this.applyReadingFontSize();
    }

    renderReadingChapterPills() {
        const pillsContainer = document.getElementById('reading-chapter-pills');
        if (!pillsContainer) return;
        pillsContainer.innerHTML = '';

        const chapters = this.readingState.chapters || [];
        chapters.forEach((ch) => {
            const isActive = ch.id === this.readingState.activeChapterId;
            const btn = document.createElement('button');
            btn.className = isActive
                ? 'px-3 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm shrink-0'
                : 'px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 bg-slate-900/80 hover:bg-slate-800 text-slate-400 border-slate-800 hover:text-slate-200 shrink-0';
            const communityMark = ch.isCommunity ? '<span class="text-amber-300 text-[10px]" title="Community Contributed">✨</span>' : '';
            btn.innerHTML = `<span class="text-[10px] font-mono opacity-70">第${ch.chapterNumber}課</span> <span>${ch.title}</span>${communityMark}`;
            btn.onclick = () => this.switchReadingChapter(ch.id);
            pillsContainer.appendChild(btn);

            if (isActive) {
                setTimeout(() => {
                    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }, 50);
            }
        });
    }

    switchReadingChapter(chapterId) {
        this.stopReadingAudio();
        this.readingState.activeChapterId = chapterId;
        this.renderReadingChapterPills();
        this.renderReadingChapterText();

        const card = document.getElementById('reading-text-card');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    navigateReadingChapter(dir) {
        const chapters = this.readingState.chapters || [];
        if (chapters.length === 0) return;
        let currentIndex = chapters.findIndex(c => c.id === this.readingState.activeChapterId);
        if (currentIndex === -1) currentIndex = 0;

        let nextIndex = currentIndex + dir;
        if (nextIndex < 0) nextIndex = chapters.length - 1;
        if (nextIndex >= chapters.length) nextIndex = 0;

        this.switchReadingChapter(chapters[nextIndex].id);
    }

    setReadingAnnotation(mode) {
        this.readingState.annotationMode = mode;

        const btnPinyin = document.getElementById('btn-annot-pinyin');
        const btnJyutping = document.getElementById('btn-annot-jyutping');
        const btnNone = document.getElementById('btn-annot-none');

        const activeClass = 'px-2.5 py-1.5 rounded-lg font-semibold transition-all bg-sky-500/20 text-sky-300 border border-sky-500/30';
        const inactiveClass = 'px-2.5 py-1.5 rounded-lg font-semibold text-slate-400 hover:text-slate-200 transition-all border border-transparent';

        if (btnPinyin) btnPinyin.className = mode === 'pinyin' ? activeClass : inactiveClass;
        if (btnJyutping) btnJyutping.className = mode === 'jyutping' ? activeClass : inactiveClass;
        if (btnNone) btnNone.className = mode === 'none' ? activeClass : inactiveClass;

        this.renderReadingChapterText();
    }

    adjustReadingFontSize(delta) {
        this.readingState.fontSizeLevel = Math.max(0, Math.min(3, this.readingState.fontSizeLevel + delta));
        this.updateReadingFontSizeLabel();
        this.applyReadingFontSize();
    }

    updateReadingFontSizeLabel() {
        const labels = ['小', '中', '大', '特大'];
        const el = document.getElementById('reading-font-size-label');
        if (el) el.textContent = labels[this.readingState.fontSizeLevel] || '中';
    }

    applyReadingFontSize() {
        const container = document.getElementById('reading-lines-container');
        if (!container) return;
        const fontClasses = [
            ['text-base', 'sm:text-lg'],
            ['text-lg', 'sm:text-xl'],
            ['text-xl', 'sm:text-2xl'],
            ['text-2xl', 'sm:text-3xl']
        ];
        fontClasses.flat().forEach(cls => container.classList.remove(cls));
        fontClasses[this.readingState.fontSizeLevel].forEach(cls => container.classList.add(cls));
    }

    renderReadingChapterText() {
        const chapters = this.readingState.chapters || [];
        if (chapters.length === 0) return;
        const chapter = chapters.find(c => c.id === this.readingState.activeChapterId) || chapters[0];
        if (!chapter) return;

        const numTag = document.getElementById('reading-chapter-num-tag');
        if (numTag) numTag.textContent = `第 ${chapter.chapterNumber} 課`;

        const catTag = document.getElementById('reading-chapter-category-tag');
        if (catTag) catTag.textContent = chapter.category || '小學一年級 (Grade 1)';

        const titleEl = document.getElementById('reading-chapter-title');
        if (titleEl) titleEl.textContent = chapter.title;

        const authorEl = document.getElementById('reading-chapter-author');
        if (authorEl) {
            const communityTag = chapter.isCommunity ? ' • ✨ 社區投稿' : '';
            authorEl.textContent = `作者：${chapter.author || '佚名'}${communityTag}`;
        }

        const likesEl = document.getElementById('reading-chapter-likes-count');
        if (likesEl) likesEl.textContent = String(typeof chapter.likes === 'number' ? chapter.likes : 0);

        const badgeEl = document.getElementById('reading-chapter-badge');
        if (badgeEl) {
            const curIdx = chapters.findIndex(c => c.id === chapter.id) + 1;
            badgeEl.textContent = `第 ${curIdx} / ${chapters.length} 課`;
        }

        const linesContainer = document.getElementById('reading-lines-container');
        if (!linesContainer) return;
        linesContainer.innerHTML = '';

        const mode = this.readingState.annotationMode || 'pinyin';
        const punctRegex = /^[，。！？：、「」『』《》…—～·\s\t,\.!?\:;()（）]$/;

        (chapter.lines || []).forEach((line, lineIdx) => {
            const row = document.createElement('div');
            row.id = `reading-line-${lineIdx}`;
            row.className = 'reading-line-row group flex items-start gap-3 rounded-2xl p-2.5 sm:p-3 hover:bg-slate-800/40 transition-all cursor-pointer border border-transparent';
            row.title = '點擊朗讀本句 (Click to read line)';

            // Line index / speaker indicator
            const idxBox = document.createElement('div');
            idxBox.className = 'shrink-0 w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 text-slate-500 group-hover:text-sky-300 group-hover:border-sky-500/40 flex items-center justify-center text-[11px] font-mono font-bold transition-all mt-1';
            idxBox.textContent = lineIdx + 1;
            row.appendChild(idxBox);

            // Tokens content
            const contentDiv = document.createElement('div');
            contentDiv.className = 'reading-line-content flex flex-wrap items-end gap-x-1 gap-y-2.5 flex-1';

            (line.tokens || []).forEach(token => {
                const char = token.char;
                if (punctRegex.test(char)) {
                    const span = document.createElement('span');
                    span.className = 'reading-punct text-slate-400 select-none pb-0.5';
                    span.textContent = char;
                    contentDiv.appendChild(span);
                } else if (mode === 'pinyin') {
                    const ruby = document.createElement('ruby');
                    ruby.className = 'reading-ruby rt-pinyin';
                    const rb = document.createElement('rb');
                    rb.textContent = char;
                    const rt = document.createElement('rt');
                    rt.textContent = token.pinyin || '';
                    ruby.appendChild(rb);
                    ruby.appendChild(rt);
                    contentDiv.appendChild(ruby);
                } else if (mode === 'jyutping') {
                    const ruby = document.createElement('ruby');
                    ruby.className = 'reading-ruby rt-jyutping';
                    const rb = document.createElement('rb');
                    rb.textContent = char;
                    const rt = document.createElement('rt');
                    rt.textContent = token.jyutping || '';
                    ruby.appendChild(rb);
                    ruby.appendChild(rt);
                    contentDiv.appendChild(ruby);
                } else {
                    const span = document.createElement('span');
                    span.className = 'reading-char inline-block text-slate-100 font-medium px-0.5';
                    span.textContent = char;
                    contentDiv.appendChild(span);
                }
            });

            row.appendChild(contentDiv);
            row.onclick = () => this.playReadingLine(lineIdx, this.readingState.currentAudioLang);
            linesContainer.appendChild(row);
        });
    }

    playReadingAudio(lang = 'zh-HK') {
        const chapters = this.readingState.chapters || [];
        const chapter = chapters.find(c => c.id === this.readingState.activeChapterId) || chapters[0];
        if (!chapter || !chapter.lines || chapter.lines.length === 0) return;

        this.stopReadingAudio();
        this.readingState.isPlayingAudio = true;
        this.readingState.currentAudioLang = lang;

        const langName = lang === 'zh-HK' ? '粵語 (Cantonese)' : '普通話 (Mandarin)';
        this.updateReadingAudioStatus(`🔊 正在連續朗讀全文 • ${langName}...`);

        const btnHK = document.getElementById('btn-reading-play-cantonese');
        const btnCN = document.getElementById('btn-reading-play-mandarin');
        if (lang === 'zh-HK' && btnHK) btnHK.classList.add('ring-2', 'ring-sky-300');
        if (lang === 'zh-CN' && btnCN) btnCN.classList.add('ring-2', 'ring-emerald-300');

        const playLineAtIndex = (index) => {
            if (!this.readingState.isPlayingAudio || this.readingState.currentAudioLang !== lang) {
                return;
            }
            if (index >= chapter.lines.length) {
                this.stopReadingAudio();
                this.updateReadingAudioStatus(`✅ 全文朗讀完畢 (${langName})`);
                return;
            }

            this.readingState.currentLineIndex = index;
            this.highlightReadingLine(index);

            const line = chapter.lines[index];
            this.speechEngine.speak(
                line.text,
                null,
                () => {
                    if (this.readingState.isPlayingAudio) {
                        this.readingState.audioTimer = setTimeout(() => {
                            playLineAtIndex(index + 1);
                        }, 400);
                    }
                },
                lang
            );
        };

        playLineAtIndex(0);
    }

    playReadingLine(lineIndex, lang = this.readingState.currentAudioLang) {
        const chapters = this.readingState.chapters || [];
        const chapter = chapters.find(c => c.id === this.readingState.activeChapterId) || chapters[0];
        if (!chapter || !chapter.lines || !chapter.lines[lineIndex]) return;

        this.stopReadingAudio();
        this.readingState.isPlayingAudio = true;
        this.readingState.currentAudioLang = lang;
        this.readingState.currentLineIndex = lineIndex;
        this.highlightReadingLine(lineIndex);

        const langName = lang === 'zh-HK' ? '粵語' : '普通話';
        this.updateReadingAudioStatus(`🔊 單句朗讀 (第 ${lineIndex + 1} 句 • ${langName})`);

        this.speechEngine.speak(
            chapter.lines[lineIndex].text,
            null,
            () => {
                this.highlightReadingLine(-1);
                this.readingState.isPlayingAudio = false;
                this.readingState.currentLineIndex = -1;
                this.updateReadingAudioStatus('課文朗讀完畢');
            },
            lang
        );
    }

    stopReadingAudio() {
        if (this.readingState.audioTimer) {
            clearTimeout(this.readingState.audioTimer);
            this.readingState.audioTimer = null;
        }
        this.speechEngine.stop();
        this.readingState.isPlayingAudio = false;
        this.readingState.currentLineIndex = -1;
        this.highlightReadingLine(-1);

        const btnHK = document.getElementById('btn-reading-play-cantonese');
        const btnCN = document.getElementById('btn-reading-play-mandarin');
        if (btnHK) btnHK.classList.remove('ring-2', 'ring-sky-300');
        if (btnCN) btnCN.classList.remove('ring-2', 'ring-emerald-300');

        this.updateReadingAudioStatus('粵語 / 普通話雙音頻');
    }

    highlightReadingLine(index) {
        const rows = document.querySelectorAll('.reading-line-row');
        rows.forEach((r, idx) => {
            if (idx === index) {
                r.classList.add('reading-line-active');
                r.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                r.classList.remove('reading-line-active');
            }
        });
    }

    updateReadingAudioStatus(text) {
        const statusEl = document.getElementById('reading-status-audio-lang');
        if (statusEl) {
            statusEl.textContent = text || '粵語 / 普通話雙音頻';
        }
    }

    initReadingDialogHandlers() {
        const dialog = document.getElementById('modal-add-reading-chapter');
        const btnOpen = document.getElementById('btn-open-add-reading');
        const btnClose = document.getElementById('btn-close-add-reading');
        const btnCancel = document.getElementById('btn-cancel-add-reading');
        const form = document.getElementById('form-add-reading-chapter');

        if (btnOpen) {
            btnOpen.addEventListener('click', () => this.openAddReadingChapterModal());
        }
        if (btnClose && dialog) {
            btnClose.addEventListener('click', () => dialog.close());
        }
        if (btnCancel && dialog) {
            btnCancel.addEventListener('click', () => dialog.close());
        }
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmitReadingChapter(e));
            ['reading-input-title', 'reading-input-content', 'reading-input-number'].forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.addEventListener('input', () => {
                        el.setAttribute('aria-invalid', 'false');
                        const errBox = document.getElementById('reading-form-error');
                        if (errBox) errBox.classList.add('hidden');
                    });
                }
            });
        }

        // Progressive fallback for browsers without native <dialog closedby="any"> support
        if (dialog && typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
            const isOutside = (e) => {
                const r = dialog.getBoundingClientRect();
                return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            };
            let pressedOutside = false;
            dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
            dialog.addEventListener('pointerup', (e) => {
                if (pressedOutside && isOutside(e)) dialog.close();
            });
        }

        if (dialog) {
            dialog.addEventListener('close', () => {
                dialog.returnValue = '';
            });
        }
    }

    openAddReadingChapterModal() {
        const dialog = document.getElementById('modal-add-reading-chapter');
        if (!dialog) return;

        const form = document.getElementById('form-add-reading-chapter');
        if (form) form.reset();

        const errBox = document.getElementById('reading-form-error');
        if (errBox) {
            errBox.textContent = '';
            errBox.classList.add('hidden');
        }

        const authorInput = document.getElementById('reading-input-author');
        if (authorInput && AuthManager.currentUser) {
            authorInput.value = AuthManager.currentUser.displayName || (AuthManager.currentUser.email ? AuthManager.currentUser.email.split('@')[0] : '');
        }

        // Suggest Chapter 7 if missing, otherwise leave blank for auto-numbering
        const numInput = document.getElementById('reading-input-number');
        const chapters = this.readingState.chapters || [];
        if (numInput && !chapters.some(c => Number(c.chapterNumber) === 7)) {
            numInput.placeholder = '例如：7（第7課尚待補全）';
        }

        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
    }

    tokenizeReadingPassage(rawContent) {
        const charMap = {};
        const seedChapters = [
            ...(typeof DEFAULT_READING_CHAPTERS !== 'undefined' ? DEFAULT_READING_CHAPTERS : []),
            ...(this.readingState.chapters || [])
        ];
        seedChapters.forEach(ch => {
            (ch.lines || []).forEach(line => {
                (line.tokens || []).forEach(t => {
                    if (t && t.char && !charMap[t.char] && (t.pinyin || t.jyutping)) {
                        charMap[t.char] = { pinyin: t.pinyin || '', jyutping: t.jyutping || '' };
                    }
                });
            });
        });

        const punctRegex = /^[，。！？：、「」『』《》…—～·\s\t,\.!?\:;()（）]$/;
        const rawLines = String(rawContent || '')
            .replace(/\r\n/g, '\n')
            .split('\n')
            .map(l => l.trim())
            .filter(Boolean);

        return rawLines.map((lineText, idx) => {
            const tokens = Array.from(lineText).map(char => {
                const isPunct = punctRegex.test(char);
                if (isPunct) {
                    return { char, pinyin: char, jyutping: char };
                }
                const hit = charMap[char] || {};
                const dictJyutping = (typeof CantoneseDictionary !== 'undefined' && CantoneseDictionary.CHAR_JYUTPING && CantoneseDictionary.CHAR_JYUTPING[char])
                    ? CantoneseDictionary.CHAR_JYUTPING[char]
                    : '';
                return {
                    char,
                    pinyin: hit.pinyin || '',
                    jyutping: hit.jyutping || dictJyutping || ''
                };
            });

            return {
                index: idx,
                text: lineText,
                pinyin: tokens.map(t => t.pinyin).filter(Boolean).join(' '),
                jyutping: tokens.map(t => t.jyutping).filter(Boolean).join(' '),
                tokens
            };
        });
    }

    async handleSubmitReadingChapter(e) {
        e.preventDefault();
        const dialog = document.getElementById('modal-add-reading-chapter');
        const errBox = document.getElementById('reading-form-error');
        const submitBtn = document.getElementById('btn-submit-add-reading');
        const titleInput = document.getElementById('reading-input-title');
        const numInput = document.getElementById('reading-input-number');
        const authorInput = document.getElementById('reading-input-author');
        const categoryInput = document.getElementById('reading-input-category');
        const contentInput = document.getElementById('reading-input-content');

        const title = (titleInput ? titleInput.value : '').trim();
        const numRaw = (numInput ? numInput.value : '').trim();
        const author = (authorInput ? authorInput.value : '').trim() || 'Community Contributor';
        const category = (categoryInput ? categoryInput.value : '') || '小學一年級 (Grade 1)';
        const content = (contentInput ? contentInput.value : '').trim();

        const showError = (msg, targetEl) => {
            if (errBox) {
                errBox.textContent = msg;
                errBox.classList.remove('hidden');
            }
            if (targetEl) {
                targetEl.setAttribute('aria-invalid', 'true');
                targetEl.focus();
            }
        };

        if (!title || title.length > 80) {
            showError('請輸入課文標題（1–80 字元）。', titleInput);
            return;
        }
        if (numRaw && (!/^\d{1,3}$/.test(numRaw) || parseInt(numRaw, 10) <= 0)) {
            showError('課次必須為 1–999 的正整數，或留空自動編號。', numInput);
            return;
        }
        if (!content || content.length < 4 || content.length > 3000) {
            showError('請輸入至少 4 個字的課文內容（最多 3000 字）。', contentInput);
            return;
        }

        const lines = this.tokenizeReadingPassage(content);
        if (lines.length === 0) {
            showError('課文內容至少需包含一行有效文字。', contentInput);
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = '發布中 Publishing...';
        }

        try {
            const result = await StorageManager.addReadingChapter({
                title,
                chapterNumber: numRaw ? parseInt(numRaw, 10) : undefined,
                author,
                category,
                content,
                lines
            });

            if (Array.isArray(result.chapters) && result.chapters.length > 0) {
                this.readingState.chapters = result.chapters;
            } else if (result.chapter) {
                this.readingState.chapters.push(result.chapter);
                this.readingState.chapters.sort((a, b) => (Number(a.chapterNumber) || 999) - (Number(b.chapterNumber) || 999));
            }

            if (result.chapter && result.chapter.id) {
                this.readingState.activeChapterId = result.chapter.id;
            }

            if (dialog && typeof dialog.close === 'function') {
                dialog.close('submitted');
            }
            this.renderReadingChapterPills();
            this.renderReadingChapterText();
            this.showToast(`📖 已成功發布社區課文〈${title}〉！`, 'success');
        } catch (err) {
            showError(err.message || '發布失敗，請稍後再試。', titleInput);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = '發布課文 Publish Chapter';
            }
        }
    }

    async likeActiveReadingChapter() {
        const chapters = this.readingState.chapters || [];
        const chapter = chapters.find(c => c.id === this.readingState.activeChapterId);
        if (!chapter) return;

        const updatedLikes = await StorageManager.likeReadingChapter(chapter.id);
        chapter.likes = typeof updatedLikes === 'number' ? updatedLikes : ((chapter.likes || 0) + 1);

        const likesEl = document.getElementById('reading-chapter-likes-count');
        if (likesEl) likesEl.textContent = String(chapter.likes);
        this.showToast(`❤️ 已為〈${chapter.title}〉點讚！`, 'success');
    }

    async exportReadingChapterToDeck() {
        const chapters = this.readingState.chapters || [];
        const chapter = chapters.find(c => c.id === this.readingState.activeChapterId);
        if (!chapter || !Array.isArray(chapter.lines) || chapter.lines.length === 0) return;

        const punctRegex = /^[，。！？：、「」『』《》…—～·\s\t,\.!?\:;()（）]$/;
        const seenChars = new Set();
        const items = [];

        chapter.lines.forEach((line) => {
            (line.tokens || []).forEach((tok) => {
                const ch = tok.char;
                if (!ch || punctRegex.test(ch) || seenChars.has(ch)) return;
                seenChars.add(ch);

                const dictEntry = (typeof CantoneseDictionary !== 'undefined' && CantoneseDictionary.DB && CantoneseDictionary.DB[ch])
                    ? CantoneseDictionary.DB[ch]
                    : null;
                const charJyutping = tok.jyutping
                    || (dictEntry && dictEntry.jyutping)
                    || (typeof CantoneseDictionary !== 'undefined' && CantoneseDictionary.CHAR_JYUTPING && CantoneseDictionary.CHAR_JYUTPING[ch])
                    || '';
                const pinyinNote = tok.pinyin ? `Pinyin: ${tok.pinyin}` : 'Grade 1 Reading Vocabulary';

                items.push({
                    id: `rw-${Date.now()}-${items.length}`,
                    word: ch,
                    jyutping: charJyutping || 'jyut6',
                    meaning_zh: (dictEntry && dictEntry.meaning_zh) || `${ch}（第${chapter.chapterNumber}課生字）`,
                    meaning: (dictEntry && dictEntry.meaning) ? `${dictEntry.meaning} (${pinyinNote})` : pinyinNote,
                    example: line.text,
                    example_meaning: `From 第${chapter.chapterNumber}課〈${chapter.title}〉`,
                    mastered: false,
                    favorite: false
                });
            });
        });

        if (items.length === 0) {
            this.showToast('此課文沒有可匯出的中文字詞。', 'warning');
            return;
        }

        const deckItems = items.slice(0, 30);
        try {
            const newDeck = await StorageManager.createProfile(
                `📖 [第${chapter.chapterNumber}課] ${chapter.title}`,
                'Reading',
                `Extracted ${deckItems.length} characters from Grade 1 reading chapter〈${chapter.title}〉by ${chapter.author || 'Community'}.`,
                deckItems
            );
            this.showToast(`⚡ 已將 ${deckItems.length} 個生字匯出為專屬詞庫！`, 'success');
            this.switchView('profile-detail', { profileId: newDeck.id });
        } catch (err) {
            this.showToast('匯出詞庫失敗：' + err.message, 'error');
        }
    }

}

// Global App Initialization
document.addEventListener('DOMContentLoaded', () => {
    try {
        const raw = localStorage.getItem('cantonese_learner_user_session_v1') || sessionStorage.getItem('cantonese_learner_user_session_v1');
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.email && parsed.email.toLowerCase().trim() === 'canewjour@gmail.com') {
                parsed.role = 'root';
                const updated = JSON.stringify(parsed);
                localStorage.setItem('cantonese_learner_user_session_v1', updated);
                sessionStorage.setItem('cantonese_learner_user_session_v1', updated);
            }
        }
    } catch (e) {}

    window.UIManager = new UIManager();
});
