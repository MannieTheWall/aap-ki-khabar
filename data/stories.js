// Aap ki Khabar news data.
// A daily run adds 5 top stories with today's `unlock` date (YYYY-MM-DD, Adelaide time) and ids <date>-a..e.
// Append new stories to the END of `stories`; drop stories older than 30 days.
// Each question: q (en/hi), options (en/hi, same order), answer = index of the correct option (the app shuffles options).

window.AKK_DATA = {
  stories: [
        {
          id: "2026-12-10-a",
          unlock: "2026-12-10",
          category: { en: "National", hi: "देश" },
          icon: "🏛️",
          title: {
            en: "Parliament passes women's quota and seat-expansion bills",
            hi: "संसद ने महिला आरक्षण और सीटें बढ़ाने वाले विधेयक पारित किए"
          },
          body: {
            en: "Parliament has passed three bills to reserve 33% of seats in the Lok Sabha and state assemblies for women. The Lok Sabha passed the main bill, the Constitution (132nd Amendment) Bill, on 1 December by 363 votes to 166. The Rajya Sabha followed on 3 December, by 177 votes to 65.\n\nThe package also allows the Lok Sabha to grow from 543 seats to as many as 850, after a fresh delimitation (redrawing of constituencies). The government aims to have the quota in place for the 2029 general election. Prime Minister Narendra Modi called it a day to remember.\n\nOpposition leaders, including Congress president Mallikarjun Kharge, say they support reservation for women but object to linking it with delimitation. Before the amendment takes effect, at least half of the state assemblies must also approve it.",
            hi: "संसद ने तीन विधेयक पारित किए हैं, जिनसे लोकसभा और राज्य विधानसभाओं में 33% सीटें महिलाओं के लिए आरक्षित होंगी। मुख्य विधेयक, संविधान (132वां संशोधन) विधेयक, लोकसभा में 1 दिसंबर को 363 के मुकाबले 166 वोटों से पास हुआ। राज्यसभा ने 3 दिसंबर को इसे 177 के मुकाबले 65 वोटों से पास किया।\n\nइन विधेयकों के तहत नया परिसीमन (निर्वाचन क्षेत्रों का दोबारा निर्धारण) होगा और लोकसभा की सीटें 543 से बढ़कर अधिकतम 850 तक हो सकेंगी। सरकार का लक्ष्य है कि 2029 के आम चुनाव तक आरक्षण लागू हो जाए। प्रधानमंत्री नरेंद्र मोदी ने इसे यादगार दिन बताया।\n\nकांग्रेस अध्यक्ष मल्लिकार्जुन खड़गे सहित विपक्षी नेताओं का कहना है कि वे महिला आरक्षण के पक्ष में हैं, लेकिन इसे परिसीमन से जोड़ने का विरोध करते हैं। संशोधन लागू होने से पहले कम से कम आधी राज्य विधानसभाओं की मंज़ूरी भी ज़रूरी है।"
          },
          keyPoints: {
            en: ["33% of seats reserved for women", "Lok Sabha could grow from 543 to 850 seats", "Target: 2029 general election", "Half the state assemblies must still approve"],
            hi: ["महिलाओं के लिए 33% सीटें आरक्षित", "लोकसभा 543 से बढ़कर 850 सीटों तक हो सकती है", "लक्ष्य: 2029 का आम चुनाव", "आधी राज्य विधानसभाओं की मंज़ूरी अभी बाकी"]
          },
          source: { name: "Deccan Herald", url: "https://www.deccanherald.com/india/parliament-passes-3-bills-for-implementation-of-33-women-quota-in-lok-sabha-assemblies-4240622" },
          questions: [
            {
              q: { en: "What share of seats will be reserved for women?", hi: "महिलाओं के लिए कितनी सीटें आरक्षित होंगी?" },
              options: { en: ["25%", "33%", "50%"], hi: ["25%", "33%", "50%"] },
              answer: 1
            },
            {
              q: { en: "Up to how many seats could the Lok Sabha grow?", hi: "लोकसभा की सीटें अधिकतम कितनी हो सकती हैं?" },
              options: { en: ["650", "850", "1,000"], hi: ["650", "850", "1,000"] },
              answer: 1
            },
            {
              q: { en: "For which general election does the government want the quota in place?", hi: "सरकार किस आम चुनाव तक आरक्षण लागू करना चाहती है?" },
              options: { en: ["2027", "2029", "2034"], hi: ["2027", "2029", "2034"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-b",
          unlock: "2026-12-10",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "🏦",
          title: {
            en: "RBI raises interest rate to 6%",
            hi: "RBI ने ब्याज दर बढ़ाकर 6% की"
          },
          body: {
            en: "The Reserve Bank of India raised its main interest rate, the repo rate, by half a percentage point to 6% on 4 December. RBI Governor Sanjay Malhotra said prices were rising across many goods.\n\nFive of the six members of the Monetary Policy Committee voted for the rise. One member wanted a smaller increase of a quarter point. This is the second rise in a row: in October the RBI lifted the rate to 5.5%.\n\nA higher repo rate usually makes home and car loans more expensive, and can also push up fixed-deposit rates. The committee meets next on 3 to 5 February 2027.",
            hi: "भारतीय रिज़र्व बैंक ने 4 दिसंबर को अपनी मुख्य ब्याज दर, रेपो रेट, आधा प्रतिशत बढ़ाकर 6% कर दी। RBI गवर्नर संजय मल्होत्रा ने कहा कि कई चीज़ों के दाम बढ़ रहे हैं।\n\nमौद्रिक नीति समिति के छह में से पाँच सदस्यों ने बढ़ोतरी के पक्ष में वोट दिया। एक सदस्य चौथाई प्रतिशत की छोटी बढ़ोतरी चाहते थे। यह लगातार दूसरी बढ़ोतरी है: अक्टूबर में RBI ने दर 5.5% की थी।\n\nरेपो रेट बढ़ने से आमतौर पर घर और कार के कर्ज़ महंगे होते हैं, और फिक्स्ड डिपॉज़िट पर ब्याज भी बढ़ सकता है। समिति की अगली बैठक 3 से 5 फरवरी 2027 को होगी।"
          },
          keyPoints: {
            en: ["Repo rate up from 5.5% to 6%", "Governor: Sanjay Malhotra", "Vote was 5 to 1", "Loans may get costlier"],
            hi: ["रेपो रेट 5.5% से बढ़कर 6%", "गवर्नर: संजय मल्होत्रा", "वोट 5 बनाम 1", "कर्ज़ महंगे हो सकते हैं"]
          },
          source: { name: "Moneylife", url: "https://www.moneylife.in/article/rbi-raises-repo-rate-by-50bps-to-6-percentage-retains-calibrated-tightening-stance/82355.html" },
          questions: [
            {
              q: { en: "What is the new repo rate?", hi: "नया रेपो रेट कितना है?" },
              options: { en: ["5.5%", "6%", "6.5%"], hi: ["5.5%", "6%", "6.5%"] },
              answer: 1
            },
            {
              q: { en: "Who is the RBI Governor?", hi: "RBI के गवर्नर कौन हैं?" },
              options: { en: ["Shaktikanta Das", "Sanjay Malhotra", "Urjit Patel"], hi: ["शक्तिकांत दास", "संजय मल्होत्रा", "उर्जित पटेल"] },
              answer: 1
            },
            {
              q: { en: "How did the committee vote?", hi: "समिति में वोट कैसे पड़े?" },
              options: { en: ["6 to 0", "5 to 1", "4 to 2"], hi: ["6 बनाम 0", "5 बनाम 1", "4 बनाम 2"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-c",
          unlock: "2026-12-10",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "🚌",
          title: {
            en: "Ambala to get 10 more electric buses",
            hi: "अंबाला को मिलेंगी 10 और इलेक्ट्रिक बसें"
          },
          body: {
            en: "Ambala's city bus service is going greener. The city now runs 25 electric buses and plans to add 10 more, which will take the fleet to 35. Three new charging stations are also planned.\n\nThe service started with just five electric buses on Republic Day, 26 January 2025, and had grown to 25 buses by May 2026.",
            hi: "अंबाला की सिटी बस सेवा और हरित हो रही है। शहर में अभी 25 इलेक्ट्रिक बसें चल रही हैं और 10 और जोड़ने की योजना है, जिससे बेड़ा 35 बसों का हो जाएगा। तीन नए चार्जिंग स्टेशन भी बनाए जाने हैं।\n\nयह सेवा 26 जनवरी 2025, गणतंत्र दिवस पर सिर्फ पाँच इलेक्ट्रिक बसों से शुरू हुई थी और मई 2026 तक 25 बसों तक पहुँच गई।"
          },
          keyPoints: {
            en: ["25 electric buses now", "10 more coming: total 35", "3 new charging stations", "Started with 5 buses on 26 Jan 2025"],
            hi: ["अभी 25 इलेक्ट्रिक बसें", "10 और आएँगी: कुल 35", "3 नए चार्जिंग स्टेशन", "26 जनवरी 2025 को 5 बसों से शुरुआत"]
          },
          source: { name: "Swarajya", url: "https://swarajyamag.com/news-brief/ambala-to-add-10-electric-buses-expand-fleet-to-35-with-three-new-charging-stations" },
          questions: [
            {
              q: { en: "How many electric buses will Ambala have after the new ones arrive?", hi: "नई बसें आने के बाद अंबाला में कितनी इलेक्ट्रिक बसें होंगी?" },
              options: { en: ["25", "35", "50"], hi: ["25", "35", "50"] },
              answer: 1
            },
            {
              q: { en: "How many buses did the service start with?", hi: "सेवा कितनी बसों से शुरू हुई थी?" },
              options: { en: ["2", "5", "10"], hi: ["2", "5", "10"] },
              answer: 1
            },
            {
              q: { en: "How many new charging stations are planned?", hi: "कितने नए चार्जिंग स्टेशन बनने हैं?" },
              options: { en: ["1", "3", "5"], hi: ["1", "3", "5"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-d",
          unlock: "2026-12-10",
          category: { en: "Haryana", hi: "हरियाणा" },
          icon: "🪔",
          title: {
            en: "International Gita Jayanti festival in Kurukshetra",
            hi: "कुरुक्षेत्र में अंतरराष्ट्रीय गीता जयंती महोत्सव"
          },
          body: {
            en: "Haryana is hosting the International Gita Jayanti celebrations in Kurukshetra from 5 to 25 December. Gita Jayanti marks the day Lord Krishna is believed to have given the teaching of the Bhagavad Gita to Arjuna on the battlefield of Kurukshetra.\n\nThe main events are held around Brahma Sarovar. A crafts fair brings together artisans from India and abroad. A procession from Pipli on 4 December opened the festival.",
            hi: "हरियाणा 5 से 25 दिसंबर तक कुरुक्षेत्र में अंतरराष्ट्रीय गीता जयंती महोत्सव मना रहा है। माना जाता है कि इसी दिन भगवान कृष्ण ने कुरुक्षेत्र के युद्धक्षेत्र में अर्जुन को भगवद गीता का उपदेश दिया था।\n\nमुख्य कार्यक्रम ब्रह्म सरोवर के आसपास हो रहे हैं। शिल्प मेले में देश-विदेश के कारीगर आए हैं। 4 दिसंबर को पिपली से निकली शोभा यात्रा के साथ महोत्सव की शुरुआत हुई।"
          },
          keyPoints: {
            en: ["Kurukshetra, 5 to 25 December", "Main events at Brahma Sarovar", "Crafts fair with Indian and foreign artisans", "Opened with a procession from Pipli"],
            hi: ["कुरुक्षेत्र, 5 से 25 दिसंबर", "मुख्य कार्यक्रम ब्रह्म सरोवर पर", "देश-विदेश के कारीगरों का शिल्प मेला", "पिपली से शोभा यात्रा के साथ शुरुआत"]
          },
          source: { name: "Drishti IAS", url: "https://www.drishtiias.com/statepcs/01-11-2026/haryana" },
          questions: [
            {
              q: { en: "Around which lake are the main events held?", hi: "मुख्य कार्यक्रम किस सरोवर के आसपास हो रहे हैं?" },
              options: { en: ["Sannihit Sarovar", "Brahma Sarovar", "Sukhna Lake"], hi: ["सन्निहित सरोवर", "ब्रह्म सरोवर", "सुखना झील"] },
              answer: 1
            },
            {
              q: { en: "Until which date does the festival run?", hi: "महोत्सव किस तारीख तक चलेगा?" },
              options: { en: ["15 December", "25 December", "31 December"], hi: ["15 दिसंबर", "25 दिसंबर", "31 दिसंबर"] },
              answer: 1
            },
            {
              q: { en: "From which town did the opening procession start?", hi: "शुरुआती शोभा यात्रा किस कस्बे से निकली?" },
              options: { en: ["Pehowa", "Pipli", "Thanesar"], hi: ["पेहोवा", "पिपली", "थानेसर"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-e",
          unlock: "2026-12-10",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "India to host Sri Lanka for six white-ball matches",
            hi: "भारत में श्रीलंका के साथ छह सफ़ेद गेंद मुकाबले"
          },
          body: {
            en: "India host Sri Lanka for six white-ball matches this month. Three one-day internationals come first: Visakhapatnam (13 December), Bengaluru (16 December) and Ahmedabad (19 December). Three T20 matches follow in Rajkot (22 December), Cuttack (24 December) and Pune (27 December).\n\nShubman Gill leads the ODI side and Shreyas Iyer leads the T20 side. KL Rahul replaces Iyer as ODI vice-captain, and fast bowler Jasprit Bumrah returns to the team.\n\nOne surprise: Sanju Samson has been left out, even though he was named Player of the Tournament at the T20 World Cup in February.",
            hi: "इस महीने भारत में श्रीलंका के साथ छह सफ़ेद गेंद मुकाबले होंगे। पहले तीन वनडे: विशाखापत्तनम (13 दिसंबर), बेंगलुरु (16 दिसंबर) और अहमदाबाद (19 दिसंबर)। फिर तीन T20 मैच राजकोट (22 दिसंबर), कटक (24 दिसंबर) और पुणे (27 दिसंबर) में होंगे।\n\nवनडे टीम के कप्तान शुभमन गिल हैं और T20 टीम के कप्तान श्रेयस अय्यर। वनडे में उप-कप्तान अब अय्यर की जगह केएल राहुल हैं, और तेज़ गेंदबाज़ जसप्रीत बुमराह की टीम में वापसी हुई है।\n\nएक हैरानी की बात: संजू सैमसन को टीम से बाहर रखा गया है, जबकि फरवरी के T20 विश्व कप में वे प्लेयर ऑफ़ द टूर्नामेंट थे।"
          },
          keyPoints: {
            en: ["3 ODIs from 13 Dec, then 3 T20s from 22 Dec", "First ODI in Visakhapatnam", "Gill: ODI captain; Iyer: T20 captain", "KL Rahul ODI vice-captain; Bumrah back"],
            hi: ["13 दिसंबर से 3 वनडे, फिर 22 दिसंबर से 3 T20", "पहला वनडे विशाखापत्तनम में", "गिल: वनडे कप्तान; अय्यर: T20 कप्तान", "केएल राहुल वनडे उप-कप्तान; बुमराह की वापसी"]
          },
          source: { name: "CricTracker", url: "https://www.crictracker.com/cricket-appeal/when-will-india-play-next-upcoming-series-and-match-schedule-5113/" },
          questions: [
            {
              q: { en: "Where is the first ODI against Sri Lanka?", hi: "श्रीलंका के खिलाफ़ पहला वनडे कहाँ है?" },
              options: { en: ["Delhi", "Visakhapatnam", "Mumbai"], hi: ["दिल्ली", "विशाखापत्तनम", "मुंबई"] },
              answer: 1
            },
            {
              q: { en: "Who is the new ODI vice-captain?", hi: "नए वनडे उप-कप्तान कौन हैं?" },
              options: { en: ["Rishabh Pant", "KL Rahul", "Hardik Pandya"], hi: ["ऋषभ पंत", "केएल राहुल", "हार्दिक पंड्या"] },
              answer: 1
            },
            {
              q: { en: "Who leads India's T20 side?", hi: "भारत की T20 टीम के कप्तान कौन हैं?" },
              options: { en: ["Suryakumar Yadav", "Shreyas Iyer", "Shubman Gill"], hi: ["सूर्यकुमार यादव", "श्रेयस अय्यर", "शुभमन गिल"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-f",
          unlock: "2026-12-10",
          category: { en: "Sport", hi: "खेल" },
          icon: "♟️",
          title: {
            en: "Gukesh fights to keep his world chess title",
            hi: "गुकेश अपना विश्व शतरंज खिताब बचाने की लड़ाई में"
          },
          body: {
            en: "India's D Gukesh is defending his world chess title against Javokhir Sindarov of Uzbekistan, in a match near Geneva in Switzerland. Both players are 20, which makes it the youngest world championship match ever.\n\nThe first four games were draws. Sindarov then won games 5 and 6, and after 10 games he led by two points. The match runs until 12 December, and the first player to reach 7.5 points wins the title.",
            hi: "भारत के डी गुकेश स्विट्ज़रलैंड में जिनेवा के पास उज़्बेकिस्तान के जावोखिर सिंदारोव के खिलाफ़ अपना विश्व शतरंज खिताब बचा रहे हैं। दोनों खिलाड़ी 20 साल के हैं, इसलिए यह अब तक का सबसे कम उम्र वाला विश्व चैंपियनशिप मुकाबला है।\n\nपहले चार गेम ड्रॉ रहे। फिर सिंदारोव ने गेम 5 और 6 जीते, और 10 गेम के बाद वे दो अंक से आगे थे। मुकाबला 12 दिसंबर तक चलेगा, और जो खिलाड़ी पहले 7.5 अंक बनाएगा, वही विजेता होगा।"
          },
          keyPoints: {
            en: ["Gukesh (India) vs Sindarov (Uzbekistan)", "Both are 20: youngest title match ever", "Sindarov led by 2 after 10 games", "First to 7.5 points wins; ends 12 Dec"],
            hi: ["गुकेश (भारत) बनाम सिंदारोव (उज़्बेकिस्तान)", "दोनों 20 साल के: अब तक का सबसे युवा मुकाबला", "10 गेम के बाद सिंदारोव 2 अंक आगे", "7.5 अंक पहले बनाने वाला जीतेगा; 12 दिसंबर तक"]
          },
          source: { name: "Chess.com", url: "https://chess.com/news/view/2026-fide-world-chess-championship-game-10-1" },
          questions: [
            {
              q: { en: "Which country is Gukesh's opponent from?", hi: "गुकेश के प्रतिद्वंद्वी किस देश के हैं?" },
              options: { en: ["Russia", "Uzbekistan", "Norway"], hi: ["रूस", "उज़्बेकिस्तान", "नॉर्वे"] },
              answer: 1
            },
            {
              q: { en: "How old are both players?", hi: "दोनों खिलाड़ियों की उम्र क्या है?" },
              options: { en: ["18", "20", "25"], hi: ["18", "20", "25"] },
              answer: 1
            },
            {
              q: { en: "How many points are needed to win the match?", hi: "मुकाबला जीतने के लिए कितने अंक चाहिए?" },
              options: { en: ["6.5", "7.5", "10"], hi: ["6.5", "7.5", "10"] },
              answer: 1
            }
          ]
        }
  ],

  // Bonus general-knowledge quiz about India (doesn't change)
  gk: [
    { q: { en: "In which year was the Indian National Congress founded?", hi: "भारतीय राष्ट्रीय कांग्रेस की स्थापना किस वर्ष हुई?" }, options: { en: ["1857", "1885", "1905"], hi: ["1857", "1885", "1905"] }, answer: 1 },
    { q: { en: "Who was India's first Prime Minister?", hi: "भारत के पहले प्रधानमंत्री कौन थे?" }, options: { en: ["Sardar Patel", "Jawaharlal Nehru", "Lal Bahadur Shastri"], hi: ["सरदार पटेल", "जवाहरलाल नेहरू", "लाल बहादुर शास्त्री"] }, answer: 1 },
    { q: { en: "When did India's Constitution come into force?", hi: "भारत का संविधान कब लागू हुआ?" }, options: { en: ["15 August 1947", "26 January 1950", "26 November 1949"], hi: ["15 अगस्त 1947", "26 जनवरी 1950", "26 नवंबर 1949"] }, answer: 1 },
    { q: { en: "In which year was the BJP founded?", hi: "भाजपा की स्थापना किस वर्ष हुई?" }, options: { en: ["1977", "1980", "1984"], hi: ["1977", "1980", "1984"] }, answer: 1 },
    { q: { en: "Who was India's first woman Prime Minister?", hi: "भारत की पहली महिला प्रधानमंत्री कौन थीं?" }, options: { en: ["Pratibha Patil", "Indira Gandhi", "Sushma Swaraj"], hi: ["प्रतिभा पाटिल", "इंदिरा गांधी", "सुषमा स्वराज"] }, answer: 1 },
    { q: { en: "Who was Prime Minister when the 1991 economic reforms began?", hi: "1991 के आर्थिक सुधारों के समय प्रधानमंत्री कौन थे?" }, options: { en: ["Rajiv Gandhi", "P. V. Narasimha Rao", "Chandra Shekhar"], hi: ["राजीव गांधी", "पी. वी. नरसिम्हा राव", "चंद्रशेखर"] }, answer: 1 },
    { q: { en: "Who was Prime Minister during the 1998 Pokhran nuclear tests?", hi: "1998 के पोखरण परमाणु परीक्षणों के समय प्रधानमंत्री कौन थे?" }, options: { en: ["H. D. Deve Gowda", "Atal Bihari Vajpayee", "I. K. Gujral"], hi: ["एच. डी. देवेगौड़ा", "अटल बिहारी वाजपेयी", "आई. के. गुजराल"] }, answer: 1 },
    { q: { en: "Who was India's first President?", hi: "भारत के पहले राष्ट्रपति कौन थे?" }, options: { en: ["Sarvepalli Radhakrishnan", "Rajendra Prasad", "Zakir Husain"], hi: ["सर्वपल्ली राधाकृष्णन", "राजेंद्र प्रसाद", "ज़ाकिर हुसैन"] }, answer: 1 },
    { q: { en: "Who chaired the Drafting Committee of India's Constitution?", hi: "भारतीय संविधान की प्रारूप समिति के अध्यक्ष कौन थे?" }, options: { en: ["Jawaharlal Nehru", "B. R. Ambedkar", "Rajendra Prasad"], hi: ["जवाहरलाल नेहरू", "बी. आर. आंबेडकर", "राजेंद्र प्रसाद"] }, answer: 1 },
    { q: { en: "How many elected seats does the Lok Sabha have today?", hi: "आज लोकसभा में कितनी निर्वाचित सीटें हैं?" }, options: { en: ["500", "543", "552"], hi: ["500", "543", "552"] }, answer: 1 },
    { q: { en: "Who chairs the Rajya Sabha?", hi: "राज्यसभा के सभापति कौन होते हैं?" }, options: { en: ["The Prime Minister", "The Vice-President", "The Speaker"], hi: ["प्रधानमंत्री", "उपराष्ट्रपति", "लोकसभा अध्यक्ष"] }, answer: 1 },
    { q: { en: "Who is known as the 'Iron Man of India'?", hi: "'भारत का लौह पुरुष' किसे कहा जाता है?" }, options: { en: ["Subhas Chandra Bose", "Sardar Vallabhbhai Patel", "Bal Gangadhar Tilak"], hi: ["सुभाष चंद्र बोस", "सरदार वल्लभभाई पटेल", "बाल गंगाधर तिलक"] }, answer: 1 }
  ]
};
