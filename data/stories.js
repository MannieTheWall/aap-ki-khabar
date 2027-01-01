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
        },
        {
          id: "2026-12-11-a",
          unlock: "2026-12-11",
          category: { en: "National", hi: "देश" },
          icon: "🏛️",
          title: {
            en: "Congress and BJP clash over delimitation bills and allies",
            hi: "परिसीमन विधेयकों और सहयोगी दलों पर कांग्रेस और भाजपा में टकराव"
          },
          body: {
            en: "The Congress Working Committee, the party's top decision-making body, met in Delhi on Thursday, 10 December. It met a week after Parliament passed the bills that link women's reservation with delimitation (the redrawing of constituencies).\n\nIn a resolution, the Congress accused Prime Minister Narendra Modi and Home Minister Amit Shah of 'rigging' the two-thirds majority needed to pass the bills. Rahul Gandhi said the real fight is between the ideas of the BJP-RSS and those of the Congress. Party leaders were unhappy that most MPs of allies NCP (SP) and RJD voted for the bills, but said no decision has been taken on dropping any ally. Party president Mallikarjun Kharge asked members to prepare candidates for all 850 seats for the 2029 election.\n\nThe BJP rejected the charges. Its spokesperson Sudhanshu Trivedi called them baseless and uncivilised. He said the Congress had lost the trust of the people, of its allies and of women.",
            hi: "कांग्रेस की सबसे बड़ी निर्णय लेने वाली संस्था, कांग्रेस कार्य समिति, की बैठक गुरुवार, 10 दिसंबर को दिल्ली में हुई। यह बैठक संसद में उन विधेयकों के पारित होने के एक हफ़्ते बाद हुई, जो महिला आरक्षण को परिसीमन (निर्वाचन क्षेत्रों के दोबारा निर्धारण) से जोड़ते हैं।\n\nएक प्रस्ताव में कांग्रेस ने प्रधानमंत्री नरेंद्र मोदी और गृह मंत्री अमित शाह पर आरोप लगाया कि विधेयक पास कराने के लिए ज़रूरी दो-तिहाई बहुमत में 'धांधली' की गई। राहुल गांधी ने कहा कि असली लड़ाई भाजपा-आरएसएस और कांग्रेस की विचारधारा के बीच है। पार्टी नेता इस बात से नाराज़ थे कि सहयोगी दलों एनसीपी (एसपी) और राजद के ज़्यादातर सांसदों ने विधेयकों के पक्ष में वोट दिया, लेकिन उन्होंने कहा कि किसी सहयोगी को छोड़ने पर अभी कोई फ़ैसला नहीं हुआ है। पार्टी अध्यक्ष मल्लिकार्जुन खड़गे ने 2029 के चुनाव के लिए सभी 850 सीटों पर उम्मीदवार तैयार करने को कहा।\n\nभाजपा ने इन आरोपों को खारिज कर दिया। पार्टी प्रवक्ता सुधांशु त्रिवेदी ने इन्हें बेबुनियाद और असभ्य बताया। उन्होंने कहा कि कांग्रेस ने जनता, अपने सहयोगियों और महिलाओं, तीनों का भरोसा खो दिया है।"
          },
          keyPoints: {
            en: ["Congress top committee met on 10 December", "Congress says the two-thirds majority was 'rigged'", "Kharge: prepare candidates for all 850 seats", "BJP calls the charges baseless"],
            hi: ["कांग्रेस कार्य समिति की बैठक 10 दिसंबर को", "कांग्रेस का आरोप: दो-तिहाई बहुमत में 'धांधली'", "खड़गे: सभी 850 सीटों के लिए उम्मीदवार तैयार करें", "भाजपा ने आरोपों को बेबुनियाद बताया"]
          },
          source: { name: "Punjab Kesari (IANS)", url: "https://english.punjabkesari.com/india/congress-going-through-its-worst-phase-has-lost-faith-of-people-allies-bjp-slams-cwc-resolution" },
          questions: [
            {
              q: { en: "Which Congress body met on 10 December?", hi: "10 दिसंबर को कांग्रेस की कौन-सी संस्था की बैठक हुई?" },
              options: { en: ["Congress Working Committee", "Election Commission", "Rajya Sabha"], hi: ["कांग्रेस कार्य समिति", "चुनाव आयोग", "राज्यसभा"] },
              answer: 0
            },
            {
              q: { en: "For how many Lok Sabha seats did Kharge ask the party to prepare candidates?", hi: "खड़गे ने पार्टी से कितनी लोकसभा सीटों के लिए उम्मीदवार तैयार करने को कहा?" },
              options: { en: ["543", "850", "1,000"], hi: ["543", "850", "1,000"] },
              answer: 1
            },
            {
              q: { en: "Who replied for the BJP?", hi: "भाजपा की ओर से किसने जवाब दिया?" },
              options: { en: ["Kiren Rijiju", "Amit Shah", "Sudhanshu Trivedi"], hi: ["किरेन रिजिजू", "अमित शाह", "सुधांशु त्रिवेदी"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-11-b",
          unlock: "2026-12-11",
          category: { en: "Health", hi: "स्वास्थ्य" },
          icon: "🦠",
          title: {
            en: "Nipah virus toll rises to five in Telangana",
            hi: "तेलंगाना में निपाह वायरस से मरने वालों की संख्या पांच हुई"
          },
          body: {
            en: "Five people have now died of the Nipah virus in Telangana, after one more death late on Wednesday night. It is the state's first Nipah outbreak. Before this, human cases in India had been found only in Kerala and West Bengal.\n\nOfficials think the outbreak began last month at a gathering in Jagtial district, where people drank palm toddy that was probably contaminated. Of 64 people tested, six had the virus: five have died and one is being treated. Nearly 400 people are in home quarantine and about 300 more are isolated in hospitals.\n\nThe central government has sent an expert team and a mobile laboratory to Hyderabad to speed up testing. Neighbouring Karnataka and Andhra Pradesh have stepped up checks, although they have found no cases so far.\n\nNipah passes from animals, mainly fruit bats, to people, and can cause serious illness of the brain. There is no vaccine, so the Telangana government has advised people not to drink raw palm toddy.",
            hi: "तेलंगाना में बुधवार देर रात एक और मौत के बाद निपाह वायरस से मरने वालों की संख्या पांच हो गई है। राज्य में निपाह का यह पहला प्रकोप है। इससे पहले भारत में इंसानों में इसके मामले सिर्फ़ केरल और पश्चिम बंगाल में मिले थे।\n\nअधिकारियों का मानना है कि यह प्रकोप पिछले महीने जगतियाल ज़िले के एक समारोह से शुरू हुआ, जहां लोगों ने ताड़ी पी थी, जो शायद दूषित थी। जिन 64 लोगों की जांच हुई, उनमें से छह में वायरस मिला: पांच की मौत हो चुकी है और एक का इलाज चल रहा है। लगभग 400 लोग घर पर क्वारंटीन में हैं और करीब 300 लोग अस्पतालों में अलग रखे गए हैं।\n\nकेंद्र सरकार ने जांच तेज़ करने के लिए हैदराबाद में विशेषज्ञों की टीम और एक चलती-फिरती प्रयोगशाला भेजी है। पड़ोसी राज्यों कर्नाटक और आंध्र प्रदेश ने भी निगरानी बढ़ा दी है, हालांकि वहां अब तक कोई मामला नहीं मिला है।\n\nनिपाह जानवरों से, खासकर फल खाने वाले चमगादड़ों से, इंसानों में फैलता है और दिमाग की गंभीर बीमारी कर सकता है। इसका कोई टीका नहीं है, इसलिए तेलंगाना सरकार ने लोगों को कच्ची ताड़ी न पीने की सलाह दी है।"
          },
          keyPoints: {
            en: ["5 deaths, all in Telangana", "Linked to palm toddy at a gathering in Jagtial", "Nearly 700 people quarantined or isolated", "Karnataka and Andhra Pradesh step up checks"],
            hi: ["5 मौतें, सभी तेलंगाना में", "जगतियाल के एक समारोह में पी गई ताड़ी से जुड़ा", "लगभग 700 लोग क्वारंटीन या अलग रखे गए", "कर्नाटक और आंध्र प्रदेश ने निगरानी बढ़ाई"]
          },
          source: { name: "Reuters (via Yahoo News)", url: "https://www.yahoo.com/news/articles/nipah-virus-death-toll-southern-035450140.html" },
          questions: [
            {
              q: { en: "In which state have the Nipah deaths happened?", hi: "निपाह से मौतें किस राज्य में हुई हैं?" },
              options: { en: ["Kerala", "Telangana", "West Bengal"], hi: ["केरल", "तेलंगाना", "पश्चिम बंगाल"] },
              answer: 1
            },
            {
              q: { en: "Which drink is thought to have spread the infection?", hi: "माना जा रहा है कि संक्रमण किस पेय से फैला?" },
              options: { en: ["Palm toddy", "Milk", "Sugarcane juice"], hi: ["ताड़ी", "दूध", "गन्ने का रस"] },
              answer: 0
            },
            {
              q: { en: "How many people have died so far?", hi: "अब तक कितने लोगों की मौत हुई है?" },
              options: { en: ["Two", "Ten", "Five"], hi: ["दो", "दस", "पांच"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-11-c",
          unlock: "2026-12-11",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "📉",
          title: {
            en: "Sensex falls 673 points after US raises interest rates",
            hi: "अमेरिका में ब्याज दर बढ़ने के बाद सेंसेक्स 673 अंक गिरा"
          },
          body: {
            en: "Indian share markets fell sharply on Thursday, 10 December. The Sensex lost 673 points, or 0.8%, to close at 83,840. The Nifty fell 244 points to 25,719. This ended four days of small gains.\n\nThe fall came after the US Federal Reserve, America's central bank, raised its interest rate by a quarter of a percentage point, to between 4% and 4.25%. Markets had expected this, but the Fed also said rates may rise by at least half a percentage point more in 2027, because prices in the US are still rising too fast. Higher US rates can pull foreign money away from markets like India.\n\nAll sectors ended lower. IT, metal and media shares fell more than 1%. Reliance Industries dropped about 3.5%, and JSW Steel and HCL Technologies also fell. A few shares rose, including Bharat Electronics and Mahindra & Mahindra. The rupee also weakened against the dollar.",
            hi: "गुरुवार, 10 दिसंबर को भारतीय शेयर बाज़ार में तेज़ गिरावट आई। सेंसेक्स 673 अंक, यानी 0.8%, गिरकर 83,840 पर बंद हुआ। निफ्टी 244 अंक गिरकर 25,719 पर आ गया। इससे चार दिन से चल रही हल्की बढ़त का सिलसिला टूट गया।\n\nयह गिरावट अमेरिका के केंद्रीय बैंक, फेडरल रिज़र्व, के फ़ैसले के बाद आई, जिसने अपनी ब्याज दर चौथाई प्रतिशत अंक बढ़ाकर 4% से 4.25% के बीच कर दी। बाज़ार को इसकी उम्मीद थी, लेकिन फेड ने यह भी कहा कि 2027 में दरें कम से कम आधा प्रतिशत अंक और बढ़ सकती हैं, क्योंकि अमेरिका में महंगाई अब भी बहुत तेज़ी से बढ़ रही है। अमेरिका में ऊंची ब्याज दरें विदेशी पैसे को भारत जैसे बाज़ारों से दूर खींच सकती हैं।\n\nसभी सेक्टर नीचे बंद हुए। आईटी, धातु और मीडिया शेयर 1% से ज़्यादा गिरे। रिलायंस इंडस्ट्रीज़ करीब 3.5% गिरा, और जेएसडब्ल्यू स्टील व एचसीएल टेक्नोलॉजीज़ में भी गिरावट रही। कुछ शेयर बढ़े भी, जैसे भारत इलेक्ट्रॉनिक्स और महिंद्रा एंड महिंद्रा। डॉलर के मुकाबले रुपया भी कमज़ोर हुआ।"
          },
          keyPoints: {
            en: ["Sensex down 673 points to 83,840", "Nifty down 244 points to 25,719", "US Fed raised its rate by 0.25 points", "IT, metal and media shares fell most"],
            hi: ["सेंसेक्स 673 अंक गिरकर 83,840 पर", "निफ्टी 244 अंक गिरकर 25,719 पर", "अमेरिकी फेड ने दर 0.25 अंक बढ़ाई", "आईटी, धातु और मीडिया शेयर सबसे ज़्यादा गिरे"]
          },
          source: { name: "HDFC Sky", url: "https://hdfcsky.com/news/market-close-report-today-december-10-2026-nifty-sensex-slide-as-fed-fear-grips-markets" },
          questions: [
            {
              q: { en: "How many points did the Sensex fall?", hi: "सेंसेक्स कितने अंक गिरा?" },
              options: { en: ["244", "673", "1,000"], hi: ["244", "673", "1,000"] },
              answer: 1
            },
            {
              q: { en: "Which country's central bank raised its interest rate?", hi: "किस देश के केंद्रीय बैंक ने ब्याज दर बढ़ाई?" },
              options: { en: ["Japan", "India", "USA"], hi: ["जापान", "भारत", "अमेरिका"] },
              answer: 2
            },
            {
              q: { en: "Which company's shares fell about 3.5%?", hi: "किस कंपनी के शेयर करीब 3.5% गिरे?" },
              options: { en: ["Reliance Industries", "Titan", "Maruti Suzuki"], hi: ["रिलायंस इंडस्ट्रीज़", "टाइटन", "मारुति सुज़ुकी"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-11-d",
          unlock: "2026-12-11",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "🚆",
          title: {
            en: "Ambala–Ludhiana passenger trains cancelled for two months",
            hi: "अंबाला-लुधियाना पैसेंजर ट्रेनें दो महीने के लिए रद्द"
          },
          body: {
            en: "The passenger trains between Ambala Cantt and Ludhiana will not run for about two months, from 14 December 2026 to 12 February 2027. Northern Railway announced this on Thursday.\n\nTrain 64523 from Ambala Cantt to Ludhiana Junction, and train 64522 on the return journey, are both cancelled, a total of 61 trips. The reason is the rebuilding of Ludhiana Junction station, where new foot overbridges, a roof over the tracks and an upper concourse are being built. Its platforms will be closed in turns, for 13 to 22 days each.\n\nSeveral other trains that run through Ludhiana are also cancelled for the same period, and some will stop short at nearby stations such as Phillaur.\n\nRailway officials have asked passengers to check the latest status of their train on the NTES app, or by calling the helpline 139, before they travel.",
            hi: "अंबाला कैंट और लुधियाना के बीच चलने वाली पैसेंजर ट्रेनें करीब दो महीने, 14 दिसंबर 2026 से 12 फ़रवरी 2027 तक, नहीं चलेंगी। उत्तर रेलवे ने गुरुवार को यह जानकारी दी।\n\nअंबाला कैंट से लुधियाना जंक्शन जाने वाली ट्रेन 64523 और वापसी की ट्रेन 64522, दोनों रद्द रहेंगी, यानी कुल 61 फेरे। इसकी वजह लुधियाना जंक्शन स्टेशन का पुनर्विकास है, जहां नए फुट ओवरब्रिज, पटरियों के ऊपर छत और ऊपर एक बड़ा हॉल (कॉनकोर्स) बनाया जा रहा है। वहां के प्लेटफ़ॉर्म बारी-बारी से 13 से 22 दिन तक बंद रहेंगे।\n\nलुधियाना से होकर जाने वाली कई और ट्रेनें भी इसी दौरान रद्द रहेंगी, और कुछ ट्रेनें पास के स्टेशनों, जैसे फिल्लौर, पर ही रुक जाएंगी।\n\nरेलवे अधिकारियों ने यात्रियों से कहा है कि यात्रा से पहले NTES ऐप पर या हेल्पलाइन 139 पर फ़ोन करके अपनी ट्रेन की ताज़ा स्थिति ज़रूर देख लें।"
          },
          keyPoints: {
            en: ["No Ambala Cantt–Ludhiana trains from 14 Dec to 12 Feb", "Trains 64523 and 64522: 61 trips cancelled", "Reason: rebuilding of Ludhiana Junction", "Check NTES or call 139 before travelling"],
            hi: ["14 दिसंबर से 12 फ़रवरी तक अंबाला कैंट-लुधियाना ट्रेनें बंद", "ट्रेन 64523 और 64522: 61 फेरे रद्द", "वजह: लुधियाना जंक्शन का पुनर्विकास", "यात्रा से पहले NTES देखें या 139 पर फ़ोन करें"]
          },
          source: { name: "Amar Ujala", url: "https://amarujala.com/haryana/ambala/trains-between-ambala-and-ludhiana-will-remain-cancelled-for-two-months-ambala-news-c-36-1-amb1001-173932-2026-12-11" },
          questions: [
            {
              q: { en: "From which date will these trains stop running?", hi: "ये ट्रेनें किस तारीख से बंद होंगी?" },
              options: { en: ["1 December", "14 December", "25 December"], hi: ["1 दिसंबर", "14 दिसंबर", "25 दिसंबर"] },
              answer: 1
            },
            {
              q: { en: "Why have the trains been cancelled?", hi: "ट्रेनें क्यों रद्द की गई हैं?" },
              options: { en: ["Fog", "A strike", "Rebuilding of Ludhiana station"], hi: ["कोहरा", "हड़ताल", "लुधियाना स्टेशन का पुनर्विकास"] },
              answer: 2
            },
            {
              q: { en: "Which helpline number can passengers call?", hi: "यात्री किस हेल्पलाइन नंबर पर फ़ोन कर सकते हैं?" },
              options: { en: ["139", "100", "108"], hi: ["139", "100", "108"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-11-e",
          unlock: "2026-12-11",
          category: { en: "Sport", hi: "खेल" },
          icon: "♟️",
          title: {
            en: "Sindarov beats Gukesh to become world chess champion",
            hi: "सिंदारोव ने गुकेश को हराकर विश्व शतरंज खिताब जीता"
          },
          body: {
            en: "India's D Gukesh has lost his world chess title. Javokhir Sindarov of Uzbekistan won the World Championship match in Geneva, Switzerland, on Thursday, 10 December, with one game still left to play. The final score was 7.5 to 5.5.\n\nSindarov needed only a draw in game 13, and he got it after a long, tense game. Gukesh, playing with the black pieces, pushed hard for a win and had a chance late in the game, but missed it, and Sindarov held on.\n\nOver the match, Sindarov won games 5, 6 and 12, and Gukesh won game 11. The other nine games were draws. Sindarov, who turned 21 during the match, becomes the 19th undisputed world champion. It was the youngest title match in history.\n\nGukesh, who won the title in 2024, congratulated Sindarov. He said he has always fought till the very end in his career.",
            hi: "भारत के डी गुकेश ने अपना विश्व शतरंज खिताब गंवा दिया है। उज़्बेकिस्तान के जावोखिर सिंदारोव ने गुरुवार, 10 दिसंबर को स्विट्ज़रलैंड के जिनेवा में विश्व चैंपियनशिप मुकाबला एक गेम बाकी रहते ही जीत लिया। अंतिम स्कोर 7.5 और 5.5 रहा।\n\nसिंदारोव को 13वें गेम में सिर्फ़ ड्रॉ चाहिए था, और लंबे, तनाव भरे खेल के बाद उन्हें ड्रॉ मिल गया। काले मोहरों से खेल रहे गुकेश ने जीत के लिए पूरा ज़ोर लगाया और खेल के आखिर में उन्हें एक मौका भी मिला, लेकिन वे उसे चूक गए और सिंदारोव टिके रहे।\n\nपूरे मुकाबले में सिंदारोव ने गेम 5, 6 और 12 जीते, जबकि गुकेश ने गेम 11 जीता। बाकी नौ गेम ड्रॉ रहे। मुकाबले के दौरान 21 साल के हुए सिंदारोव अब 19वें निर्विवाद विश्व चैंपियन हैं। यह इतिहास का सबसे कम उम्र वाला खिताबी मुकाबला था।\n\n2024 में खिताब जीतने वाले गुकेश ने सिंदारोव को बधाई दी। उन्होंने कहा कि अपने करियर में वे हमेशा आखिर तक लड़ते आए हैं।"
          },
          keyPoints: {
            en: ["Sindarov (Uzbekistan) won 7.5–5.5", "Title decided by a draw in game 13", "Sindarov won three games, Gukesh one", "Sindarov is the 19th world champion"],
            hi: ["सिंदारोव (उज़्बेकिस्तान) 7.5–5.5 से जीते", "13वें गेम के ड्रॉ से खिताब तय", "सिंदारोव ने तीन गेम जीते, गुकेश ने एक", "सिंदारोव 19वें विश्व चैंपियन"]
          },
          source: { name: "Asianet Newsable (ANI)", url: "https://newsable.asianetnews.com/sports/javokhir-sindarov-crowned-world-chess-champion-after-defeating-gukesh-articleshow-p078ffm" },
          questions: [
            {
              q: { en: "What was the final score of the match?", hi: "मुकाबले का अंतिम स्कोर क्या रहा?" },
              options: { en: ["6.5–6.5", "8–6", "7.5–5.5"], hi: ["6.5–6.5", "8–6", "7.5–5.5"] },
              answer: 2
            },
            {
              q: { en: "Which country is the new world champion from?", hi: "नए विश्व चैंपियन किस देश के हैं?" },
              options: { en: ["Uzbekistan", "Norway", "China"], hi: ["उज़्बेकिस्तान", "नॉर्वे", "चीन"] },
              answer: 0
            },
            {
              q: { en: "Which game did Gukesh win?", hi: "गुकेश ने कौन-सा गेम जीता?" },
              options: { en: ["Game 5", "Game 11", "Game 13"], hi: ["गेम 5", "गेम 11", "गेम 13"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-12-a",
          unlock: "2026-12-12",
          category: { en: "National", hi: "देश" },
          icon: "🇨🇦",
          title: {
            en: "Modi in Canada; trade deal expected after talks with Carney",
            hi: "मोदी कनाडा में; कार्नी से बातचीत के बाद व्यापार समझौते की उम्मीद"
          },
          body: {
            en: "Prime Minister Narendra Modi reached Toronto on Friday, 11 December, for a two-day visit to Canada. It is his first bilateral visit to the country since 2015. Tens of thousands of people of Indian origin were expected at his rally that evening at the Rogers Centre stadium.\n\nModi meets Canadian Prime Minister Mark Carney in Ottawa on Saturday. The two are expected to announce that talks on a free trade agreement are complete. The countries want trade between them to grow from about 30 billion Canadian dollars in 2025 to 70 billion by 2030.\n\nRelations had broken down in 2023, after Canada linked Indian agents to the killing of Sikh separatist Hardeep Singh Nijjar near Vancouver. India has always denied this, and in 2024 both countries expelled six of each other's diplomats.\n\nCarney chose not to attend the Toronto rally, calling it more of a personal event for Modi. Sikh groups protested outside the stadium. After Canada, Modi goes to the G20 summit in Florida.",
            hi: "प्रधानमंत्री नरेंद्र मोदी शुक्रवार, 11 दिसंबर को दो दिन की कनाडा यात्रा पर टोरंटो पहुंचे। 2015 के बाद यह उनकी पहली द्विपक्षीय कनाडा यात्रा है। उसी शाम रॉजर्स सेंटर स्टेडियम में उनकी सभा में भारतीय मूल के हज़ारों लोगों के आने की उम्मीद थी।\n\nशनिवार को मोदी ओटावा में कनाडा के प्रधानमंत्री मार्क कार्नी से मिलेंगे। उम्मीद है कि दोनों नेता मुक्त व्यापार समझौते की बातचीत पूरी होने की घोषणा करेंगे। दोनों देश चाहते हैं कि आपसी व्यापार 2025 के लगभग 30 अरब कनाडाई डॉलर से बढ़कर 2030 तक 70 अरब हो जाए।\n\n2023 में रिश्ते तब बिगड़ गए थे, जब कनाडा ने वैंकूवर के पास सिख अलगाववादी हरदीप सिंह निज्जर की हत्या से भारतीय एजेंटों को जोड़ा था। भारत ने इससे हमेशा इनकार किया है। 2024 में दोनों देशों ने एक-दूसरे के छह-छह राजनयिकों को निकाल दिया था।\n\nकार्नी टोरंटो की सभा में नहीं गए। उन्होंने इसे मोदी का अपना कार्यक्रम बताया। स्टेडियम के बाहर सिख संगठनों ने विरोध प्रदर्शन किया। कनाडा के बाद मोदी फ्लोरिडा में होने वाले जी20 शिखर सम्मेलन में जाएंगे।"
          },
          keyPoints: {
            en: ["First bilateral visit to Canada since 2015", "Meeting with PM Mark Carney in Ottawa on Saturday", "Trade target: 70 billion Canadian dollars by 2030", "Next stop: G20 summit in Florida"],
            hi: ["2015 के बाद पहली द्विपक्षीय कनाडा यात्रा", "शनिवार को ओटावा में प्रधानमंत्री मार्क कार्नी से मुलाक़ात", "व्यापार लक्ष्य: 2030 तक 70 अरब कनाडाई डॉलर", "अगला पड़ाव: फ्लोरिडा में जी20 सम्मेलन"]
          },
          source: { name: "ABC News (AP)", url: "https://abcnews.com/Business/wireStory/indias-modi-visits-canada-free-trade-deal-sight-138838418" },
          questions: [
            {
              q: { en: "In which city did Modi hold a rally in Canada?", hi: "मोदी ने कनाडा के किस शहर में सभा की?" },
              options: { en: ["Vancouver", "Toronto", "Montreal"], hi: ["वैंकूवर", "टोरंटो", "मॉन्ट्रियल"] },
              answer: 1
            },
            {
              q: { en: "What is Canada's Prime Minister called?", hi: "कनाडा के प्रधानमंत्री का नाम क्या है?" },
              options: { en: ["Mark Carney", "Justin Trudeau", "Pierre Poilievre"], hi: ["मार्क कार्नी", "जस्टिन ट्रूडो", "पियरे पॉलिएव"] },
              answer: 0
            },
            {
              q: { en: "Where does Modi go after Canada?", hi: "कनाडा के बाद मोदी कहां जाएंगे?" },
              options: { en: ["London", "Tokyo", "G20 summit in Florida"], hi: ["लंदन", "टोक्यो", "फ्लोरिडा में जी20 सम्मेलन"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-12-b",
          unlock: "2026-12-12",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "📈",
          title: {
            en: "Sensex bounces back, gaining over 750 points",
            hi: "सेंसेक्स में ज़ोरदार वापसी, 750 से ज़्यादा अंक चढ़ा"
          },
          body: {
            en: "Share prices recovered strongly on Friday, 11 December, a day after a sharp fall caused by higher US interest rates.\n\nThe markets opened lower in the morning. But buying picked up during the day, including by foreign investors. The BSE Sensex closed at 84,605, up more than 750 points, or about 0.9%. The NSE Nifty closed at 25,922, up more than 200 points.\n\nCar makers and banks led the rise. Tata Motors Passenger Vehicles, Axis Bank, IndiGo's parent InterGlobe Aviation, Bajaj Auto and Mahindra & Mahindra were among the biggest gainers. Shares of IT companies and metal companies fell. Infosys, Dr. Reddy's Laboratories and HCL Technologies were among the losers.\n\nA fall in world crude oil prices also helped. Brent crude was about 86 dollars a barrel in the afternoon. Cheaper oil is good news for India, which imports most of its oil.",
            hi: "शुक्रवार, 11 दिसंबर को शेयर बाज़ार ने ज़ोरदार वापसी की। एक दिन पहले अमेरिका में ब्याज दरें बढ़ने से बाज़ार तेज़ी से गिरा था।\n\nसुबह बाज़ार गिरावट के साथ खुला, लेकिन दिन में खरीदारी बढ़ी, जिसमें विदेशी निवेशक भी शामिल थे। बीएसई सेंसेक्स 750 से ज़्यादा अंक, यानी लगभग 0.9%, चढ़कर 84,605 पर बंद हुआ। एनएसई निफ्टी 200 से ज़्यादा अंक बढ़कर 25,922 पर बंद हुआ।\n\nकार कंपनियों और बैंकों के शेयर सबसे आगे रहे। टाटा मोटर्स पैसेंजर व्हीकल्स, एक्सिस बैंक, इंडिगो की मूल कंपनी इंटरग्लोब एविएशन, बजाज ऑटो और महिंद्रा एंड महिंद्रा सबसे ज़्यादा बढ़ने वालों में थे। आईटी और धातु कंपनियों के शेयर गिरे। इंफोसिस, डॉ. रेड्डीज़ लैबोरेटरीज़ और एचसीएल टेक्नोलॉजीज़ गिरने वालों में रहे।\n\nदुनिया में कच्चे तेल के दाम घटने से भी मदद मिली। दोपहर में ब्रेंट कच्चा तेल लगभग 86 डॉलर प्रति बैरल था। सस्ता तेल भारत के लिए अच्छी खबर है, क्योंकि भारत अपना ज़्यादातर तेल बाहर से खरीदता है।"
          },
          keyPoints: {
            en: ["Sensex closed at 84,605, up over 750 points", "Nifty closed at 25,922", "Car makers and banks led the gains", "Cheaper crude oil helped"],
            hi: ["सेंसेक्स 750 से ज़्यादा अंक चढ़कर 84,605 पर बंद", "निफ्टी 25,922 पर बंद", "कार कंपनियां और बैंक सबसे आगे", "सस्ते कच्चे तेल से मदद"]
          },
          source: { name: "Kotak Neo", url: "https://www.kotakneo.com/news/market-news/closing-bell-11-december-2026-benchmarks-recover-from-early-selling-pressure-close-in-positive-territory/" },
          questions: [
            {
              q: { en: "Roughly how many points did the Sensex gain on 11 December?", hi: "11 दिसंबर को सेंसेक्स लगभग कितने अंक चढ़ा?" },
              options: { en: ["About 150", "About 400", "Over 750"], hi: ["लगभग 150", "लगभग 400", "750 से ज़्यादा"] },
              answer: 2
            },
            {
              q: { en: "Which shares led the rise?", hi: "किन शेयरों ने बढ़त की अगुवाई की?" },
              options: { en: ["Car makers and banks", "IT companies", "Metal companies"], hi: ["कार कंपनियां और बैंक", "आईटी कंपनियां", "धातु कंपनियां"] },
              answer: 0
            },
            {
              q: { en: "What else helped the market?", hi: "बाज़ार को और किस बात से मदद मिली?" },
              options: { en: ["A rise in gold prices", "A fall in crude oil prices", "A cut in GST"], hi: ["सोने के दाम बढ़ना", "कच्चे तेल के दाम घटना", "जीएसटी में कटौती"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-12-c",
          unlock: "2026-12-12",
          category: { en: "Haryana", hi: "हरियाणा" },
          icon: "🥔",
          title: {
            en: "Potato buying begins at Mulana mandi in Ambala",
            hi: "अंबाला की मुलाना मंडी में आलू की खरीद शुरू"
          },
          body: {
            en: "Potato buying has started at the Mulana grain market (mandi) in Ambala district. The first day of buying was Friday, 11 December.\n\nUntil now, potato farmers of the area had to take their crop to markets in Babain, Pipli or Shahabad. Selling close to home will save them time and transport costs.\n\nBidding started at 800 rupees a quintal and went up to 1,050 rupees a quintal on the first day. Farmers said this was about 2 rupees a kilo more than the going market rate.\n\nFormer MLA Santosh Sarwan and market committee chairman Jasmer Rana started the buying. The first lot came from Darshan Singh, a farmer from Sardehdi village. He was honoured with a shawl and a reward of 1,100 rupees.\n\nFarmers and commission agents had asked Haryana's Agriculture Minister Shyam Singh Rana for this when he visited the mandi on 24 November. They thanked Chief Minister Nayab Singh Saini and the minister.",
            hi: "अंबाला ज़िले की मुलाना अनाज मंडी में आलू की खरीद शुरू हो गई है। खरीद का पहला दिन शुक्रवार, 11 दिसंबर था।\n\nअब तक इलाके के आलू किसानों को अपनी फ़सल बबैन, पिपली या शाहाबाद की मंडियों में ले जानी पड़ती थी। घर के पास बिक्री होने से उनका समय और ढुलाई का खर्च बचेगा।\n\nपहले दिन बोली 800 रुपये प्रति क्विंटल से शुरू हुई और 1,050 रुपये प्रति क्विंटल तक पहुंची। किसानों ने बताया कि यह बाज़ार भाव से लगभग 2 रुपये प्रति किलो ज़्यादा है।\n\nपूर्व विधायक संतोष सारवान और मार्केट कमेटी के चेयरमैन जसमेर राणा ने खरीद शुरू कराई। पहली ढेरी सरदेहड़ी गांव के किसान दर्शन सिंह की थी। उन्हें शॉल और 1,100 रुपये का इनाम देकर सम्मानित किया गया।\n\nकिसानों और आढ़तियों ने 24 नवंबर को मंडी आए हरियाणा के कृषि मंत्री श्याम सिंह राणा से यह मांग की थी। उन्होंने मुख्यमंत्री नायब सिंह सैनी और कृषि मंत्री का धन्यवाद किया।"
          },
          keyPoints: {
            en: ["Potato buying began at Mulana mandi on 11 December", "Price went up to 1,050 rupees a quintal", "Farmers no longer need to go to Babain, Pipli or Shahabad", "Demand was made to the Agriculture Minister on 24 November"],
            hi: ["11 दिसंबर को मुलाना मंडी में आलू की खरीद शुरू", "भाव 1,050 रुपये प्रति क्विंटल तक पहुंचा", "किसानों को अब बबैन, पिपली या शाहाबाद नहीं जाना पड़ेगा", "24 नवंबर को कृषि मंत्री से की गई थी मांग"]
          },
          source: { name: "Amar Ujala", url: "https://www.amarujala.com/haryana/ambala/potato-procurement-begins-at-mulana-mandi-prices-reach-up-to-rs-1050-per-quintal-on-the-first-day-ambala-news-c-36-1-amb1002-173954-2026-12-12" },
          questions: [
            {
              q: { en: "Which crop is now being bought at Mulana mandi?", hi: "मुलाना मंडी में अब किस फ़सल की खरीद हो रही है?" },
              options: { en: ["Wheat", "Potato", "Sugarcane"], hi: ["गेहूं", "आलू", "गन्ना"] },
              answer: 1
            },
            {
              q: { en: "What was the highest price on the first day?", hi: "पहले दिन सबसे ऊंचा भाव क्या रहा?" },
              options: { en: ["800 rupees a quintal", "1,050 rupees a quintal", "1,500 rupees a quintal"], hi: ["800 रुपये प्रति क्विंटल", "1,050 रुपये प्रति क्विंटल", "1,500 रुपये प्रति क्विंटल"] },
              answer: 1
            },
            {
              q: { en: "How was the farmer with the first lot rewarded?", hi: "पहली ढेरी वाले किसान को क्या इनाम मिला?" },
              options: { en: ["A shawl and 1,100 rupees", "A tractor", "A gold medal"], hi: ["शॉल और 1,100 रुपये", "एक ट्रैक्टर", "एक स्वर्ण पदक"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-12-d",
          unlock: "2026-12-12",
          category: { en: "Sport", hi: "खेल" },
          icon: "🏸",
          title: {
            en: "Lakshya Sen beats world champion to reach World Tour Finals semis",
            hi: "लक्ष्य सेन विश्व चैंपियन को हराकर वर्ल्ड टूर फ़ाइनल्स के सेमीफ़ाइनल में"
          },
          body: {
            en: "India's badminton star Lakshya Sen has reached the semi-finals of the BWF World Tour Finals in Hangzhou, China. This season-ending event brings together only the year's top eight players in each event.\n\nOn Friday, 11 December, Lakshya beat world champion Alex Lanier of France 21-12, 21-13. The match lasted 45 minutes. Lanier led 5-1 early in the first game, but Lakshya came back strongly and did not lose a game after that.\n\nIt was Lakshya's third win in three group matches. Earlier he beat Kunlavut Vitidsarn of Thailand and Anders Antonsen of Denmark, so he finished top of his group.\n\nThis is his first semi-final at the World Tour Finals since 2021, when he lost to Viktor Axelsen. The semi-finals are on Saturday, 12 December, and the final on Sunday.\n\nIn the women's event, PV Sindhu could not reach the semi-finals.",
            hi: "भारत के बैडमिंटन स्टार लक्ष्य सेन चीन के हांगझोउ में चल रहे बीडब्ल्यूएफ़ वर्ल्ड टूर फ़ाइनल्स के सेमीफ़ाइनल में पहुंच गए हैं। साल के अंत में होने वाले इस टूर्नामेंट में हर वर्ग के सिर्फ़ शीर्ष आठ खिलाड़ी खेलते हैं।\n\nशुक्रवार, 11 दिसंबर को लक्ष्य ने फ्रांस के विश्व चैंपियन एलेक्स लानियर को 21-12, 21-13 से हराया। मैच 45 मिनट चला। पहले गेम में लानियर 5-1 से आगे थे, लेकिन लक्ष्य ने ज़ोरदार वापसी की और इसके बाद कोई गेम नहीं हारे।\n\nग्रुप के तीनों मैचों में यह लक्ष्य की तीसरी जीत थी। इससे पहले उन्होंने थाईलैंड के कुनलावुत वितिदसर्न और डेनमार्क के एंडर्स एंटोनसेन को हराया था, इसलिए वे अपने ग्रुप में पहले स्थान पर रहे।\n\n2021 के बाद यह इस टूर्नामेंट में उनका पहला सेमीफ़ाइनल है। तब वे विक्टर एक्सेलसेन से हारे थे। सेमीफ़ाइनल शनिवार, 12 दिसंबर को और फ़ाइनल रविवार को है।\n\nमहिला वर्ग में पीवी सिंधु सेमीफ़ाइनल में नहीं पहुंच सकीं।"
          },
          keyPoints: {
            en: ["Beat world champion Alex Lanier 21-12, 21-13", "Won all three group matches", "First semi-final at this event since 2021", "Event held in Hangzhou, China"],
            hi: ["विश्व चैंपियन एलेक्स लानियर को 21-12, 21-13 से हराया", "ग्रुप के तीनों मैच जीते", "2021 के बाद इस टूर्नामेंट का पहला सेमीफ़ाइनल", "टूर्नामेंट चीन के हांगझोउ में"]
          },
          source: { name: "IANS", url: "https://ianslive.in/lakshya-sen-beats-world-champion-alex-lanier-reaches-semis-at-bwf-world-tour-finals--20261211181137" },
          questions: [
            {
              q: { en: "Which sport does Lakshya Sen play?", hi: "लक्ष्य सेन कौन-सा खेल खेलते हैं?" },
              options: { en: ["Tennis", "Table tennis", "Badminton"], hi: ["टेनिस", "टेबल टेनिस", "बैडमिंटन"] },
              answer: 2
            },
            {
              q: { en: "Whom did Lakshya beat on 11 December?", hi: "11 दिसंबर को लक्ष्य ने किसे हराया?" },
              options: { en: ["World champion Alex Lanier", "Viktor Axelsen", "PV Sindhu"], hi: ["विश्व चैंपियन एलेक्स लानियर", "विक्टर एक्सेलसेन", "पीवी सिंधु"] },
              answer: 0
            },
            {
              q: { en: "In which country is the tournament being held?", hi: "यह टूर्नामेंट किस देश में हो रहा है?" },
              options: { en: ["Japan", "China", "Indonesia"], hi: ["जापान", "चीन", "इंडोनेशिया"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-12-e",
          unlock: "2026-12-12",
          category: { en: "Health & culture", hi: "स्वास्थ्य और संस्कृति" },
          icon: "🌿",
          title: {
            en: "World Ayurveda Congress under way in Bhubaneswar",
            hi: "भुवनेश्वर में विश्व आयुर्वेद कांग्रेस शुरू"
          },
          body: {
            en: "The 11th World Ayurveda Congress is being held in Bhubaneswar, the capital of Odisha, from 10 to 13 December. It is taking place at the Janata Maidan ground.\n\nAbout 10,000 delegates from 45 countries are expected. They include doctors, researchers, medicine makers, government officials and representatives of the World Health Organization. The theme is 'Integrated Ayurveda for Global Health'.\n\nThe meeting is organised by the World Ayurveda Foundation, with the Union Ministry of Ayush and the Odisha government. Around 1,400 research papers will be discussed. Experts will talk about how Ayurveda can work alongside modern medicine, and even how new technology such as AI can help.\n\nAlongside it, the National Arogya Expo has more than 200 stalls of herbal products, Ayurveda hospitals and wellness groups. It is open to the public from 10 am to 8 pm, and visitors can get free health check-ups from Ayush doctors. Over 1.5 lakh visitors are expected over the four days.",
            hi: "11वीं विश्व आयुर्वेद कांग्रेस ओडिशा की राजधानी भुवनेश्वर में 10 से 13 दिसंबर तक हो रही है। इसका आयोजन जनता मैदान में किया गया है।\n\nइसमें 45 देशों से लगभग 10,000 प्रतिनिधियों के आने की उम्मीद है। इनमें डॉक्टर, शोधकर्ता, दवा निर्माता, सरकारी अधिकारी और विश्व स्वास्थ्य संगठन के प्रतिनिधि शामिल हैं। इसका विषय है 'वैश्विक स्वास्थ्य के लिए एकीकृत आयुर्वेद'।\n\nयह सम्मेलन विश्व आयुर्वेद फ़ाउंडेशन, केंद्रीय आयुष मंत्रालय और ओडिशा सरकार मिलकर करा रहे हैं। लगभग 1,400 शोध-पत्रों पर चर्चा होगी। विशेषज्ञ इस पर बात करेंगे कि आयुर्वेद आधुनिक चिकित्सा के साथ कैसे काम कर सकता है, और एआई जैसी नई तकनीक इसमें कैसे मदद कर सकती है।\n\nइसके साथ राष्ट्रीय आरोग्य एक्सपो भी लगा है, जिसमें जड़ी-बूटी उत्पादों, आयुर्वेद अस्पतालों और वेलनेस संस्थाओं के 200 से ज़्यादा स्टॉल हैं। यह आम लोगों के लिए सुबह 10 से रात 8 बजे तक खुला है, और यहां आयुष डॉक्टरों से मुफ़्त स्वास्थ्य जांच कराई जा सकती है। चार दिनों में डेढ़ लाख से ज़्यादा लोगों के आने की उम्मीद है।"
          },
          keyPoints: {
            en: ["11th World Ayurveda Congress, 10–13 December", "About 10,000 delegates from 45 countries", "Theme: Integrated Ayurveda for Global Health", "Free health check-ups at the Arogya Expo"],
            hi: ["11वीं विश्व आयुर्वेद कांग्रेस, 10–13 दिसंबर", "45 देशों से लगभग 10,000 प्रतिनिधि", "विषय: वैश्विक स्वास्थ्य के लिए एकीकृत आयुर्वेद", "आरोग्य एक्सपो में मुफ़्त स्वास्थ्य जांच"]
          },
          source: { name: "OdishaBytes", url: "https://odishabytes.com/world-ayurveda-congress-in-bhubaneswar-from-december-10/" },
          questions: [
            {
              q: { en: "In which city is the World Ayurveda Congress being held?", hi: "विश्व आयुर्वेद कांग्रेस किस शहर में हो रही है?" },
              options: { en: ["Bhubaneswar", "Kochi", "Varanasi"], hi: ["भुवनेश्वर", "कोच्चि", "वाराणसी"] },
              answer: 0
            },
            {
              q: { en: "About how many countries are sending delegates?", hi: "लगभग कितने देशों से प्रतिनिधि आ रहे हैं?" },
              options: { en: ["15", "45", "100"], hi: ["15", "45", "100"] },
              answer: 1
            },
            {
              q: { en: "What can visitors get free at the Arogya Expo?", hi: "आरोग्य एक्सपो में लोगों को मुफ़्त में क्या मिल सकता है?" },
              options: { en: ["Train tickets", "Cooking classes", "Health check-ups"], hi: ["रेल टिकट", "खाना बनाने की कक्षा", "स्वास्थ्य जांच"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-13-a",
          unlock: "2026-12-13",
          category: { en: "National", hi: "राष्ट्रीय" },
          icon: "🤝",
          title: {
            en: "India and Canada finish talks on a trade deal",
            hi: "भारत और कनाडा ने व्यापार समझौते पर बातचीत पूरी की"
          },
          body: {
            en: "India and Canada have finished negotiating a big trade agreement, called the Comprehensive Economic Partnership Agreement, or CEPA. It was announced in Ottawa, Canada's capital, on Saturday, 12 December, during Prime Minister Narendra Modi's visit.\n\nModi and Canadian Prime Minister Mark Carney watched as Commerce Minister Piyush Goyal and his Canadian counterpart, Maninder Sidhu, exchanged a joint statement. Carney said the deal will cut or remove tariffs on more than 95% of the trade between the two countries.\n\nThe agreement covers goods, services, investment and the movement of professionals. The two sides want trade to reach 50 billion US dollars a year by 2030, up from about 21 billion dollars in 2025.\n\nThe talks were restarted only in November 2025, after relations had been badly strained for two years. Modi said the deal had been finalised within just a year. He named energy, critical minerals, artificial intelligence and farming as areas for more work together.\n\nThe final text still has to be signed and approved, and no date for that has been given.",
            hi: "भारत और कनाडा ने एक बड़े व्यापार समझौते पर बातचीत पूरी कर ली है। इसे व्यापक आर्थिक साझेदारी समझौता, यानी सेपा (CEPA) कहा जाता है। प्रधानमंत्री नरेंद्र मोदी की यात्रा के दौरान शनिवार, 12 दिसंबर को कनाडा की राजधानी ओटावा में इसकी घोषणा हुई।\n\nमोदी और कनाडा के प्रधानमंत्री मार्क कार्नी की मौजूदगी में वाणिज्य मंत्री पीयूष गोयल और कनाडा के मंत्री मनिंदर सिद्धू ने एक संयुक्त बयान का आदान-प्रदान किया। कार्नी ने कहा कि इस समझौते से दोनों देशों के बीच 95% से ज़्यादा व्यापार पर शुल्क घटेगा या पूरी तरह खत्म होगा।\n\nसमझौते में सामान, सेवाएं, निवेश और पेशेवर लोगों का आना-जाना शामिल है। दोनों देश चाहते हैं कि 2030 तक आपसी व्यापार सालाना 50 अरब अमेरिकी डॉलर तक पहुंचे। 2025 में यह लगभग 21 अरब डॉलर था।\n\nदो साल तक रिश्ते काफ़ी बिगड़े रहने के बाद यह बातचीत नवंबर 2025 में ही दोबारा शुरू हुई थी। मोदी ने कहा कि सिर्फ़ एक साल में यह समझौता तय हो गया। उन्होंने ऊर्जा, अहम खनिज, आर्टिफ़िशियल इंटेलिजेंस और खेती को आगे मिलकर काम करने के क्षेत्र बताया।\n\nसमझौते के अंतिम दस्तावेज़ पर अभी हस्ताक्षर और मंज़ूरी बाकी है, और इसकी कोई तारीख नहीं बताई गई है।"
          },
          keyPoints: {
            en: ["Trade talks concluded in Ottawa on 12 December", "Tariffs to be cut or removed on over 95% of trade, says Carney", "Target: 50 billion dollars of trade a year by 2030", "Final signing date not yet set"],
            hi: ["12 दिसंबर को ओटावा में व्यापार वार्ता पूरी", "कार्नी के अनुसार 95% से ज़्यादा व्यापार पर शुल्क घटेगा या खत्म होगा", "लक्ष्य: 2030 तक सालाना 50 अरब डॉलर का व्यापार", "अंतिम हस्ताक्षर की तारीख अभी तय नहीं"]
          },
          source: { name: "The Tribune", url: "https://www.tribuneindia.com/news/usa-news/india-canada-announce-conclusion-of-cepa-negotiations-as-pm-modi-carney-witness-exchange-of-declaration" },
          questions: [
            {
              q: { en: "In which city was the end of the trade talks announced?", hi: "व्यापार वार्ता पूरी होने की घोषणा किस शहर में हुई?" },
              options: { en: ["Toronto", "Ottawa", "New Delhi"], hi: ["टोरंटो", "ओटावा", "नई दिल्ली"] },
              answer: 1
            },
            {
              q: { en: "What yearly trade target have the two countries set for 2030?", hi: "दोनों देशों ने 2030 के लिए सालाना व्यापार का क्या लक्ष्य रखा है?" },
              options: { en: ["50 billion dollars", "10 billion dollars", "200 billion dollars"], hi: ["50 अरब डॉलर", "10 अरब डॉलर", "200 अरब डॉलर"] },
              answer: 0
            },
            {
              q: { en: "When were the trade talks restarted?", hi: "व्यापार वार्ता दोबारा कब शुरू हुई थी?" },
              options: { en: ["January 2020", "March 2024", "November 2025"], hi: ["जनवरी 2020", "मार्च 2024", "नवंबर 2025"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-13-b",
          unlock: "2026-12-13",
          category: { en: "Politics", hi: "राजनीति" },
          icon: "🗳️",
          title: {
            en: "Congress starts UP campaign in Mathura; row over a speaker's remark",
            hi: "कांग्रेस ने मथुरा से यूपी चुनाव अभियान शुरू किया; एक वक्ता की टिप्पणी पर विवाद"
          },
          body: {
            en: "The Congress began its campaign for the 2027 Uttar Pradesh assembly election with a rally in Mathura on Friday, 11 December. Rahul Gandhi, Leader of the Opposition in the Lok Sabha, led the rally, called 'Haq Ki Ladai' (fight for rights). The party says the campaign will focus on jobs, the rights of young people and problems in government recruitment.\n\nBefore Gandhi spoke, the party's state in-charge, Rajendra Pal Gautam, paid tribute to several national leaders and included Mohammad Ali Jinnah, Pakistan's founder, in the list.\n\nThe BJP strongly criticised this. Its spokespersons, including Gaurav Bhatia and Sambit Patra, said it showed the Congress's thinking and asked why Gandhi did not correct the speaker.\n\nGautam later said it was a slip of the tongue and apologised. Other Congress leaders said the BJP was worried by the size of the crowd and was trying to draw attention away from issues like unemployment.\n\nThe Uttar Pradesh election is due in early 2027.",
            hi: "कांग्रेस ने 2027 के उत्तर प्रदेश विधानसभा चुनाव के लिए अपना अभियान शुक्रवार, 11 दिसंबर को मथुरा में एक रैली से शुरू किया। लोकसभा में विपक्ष के नेता राहुल गांधी ने 'हक़ की लड़ाई' नाम की इस रैली की अगुवाई की। पार्टी का कहना है कि अभियान का ज़ोर रोज़गार, युवाओं के अधिकार और सरकारी भर्तियों में गड़बड़ियों पर रहेगा।\n\nराहुल गांधी के बोलने से पहले पार्टी के प्रदेश प्रभारी राजेंद्र पाल गौतम ने कई राष्ट्रीय नेताओं को श्रद्धांजलि दी, और इस सूची में पाकिस्तान के संस्थापक मोहम्मद अली जिन्ना का नाम भी ले लिया।\n\nभाजपा ने इसकी कड़ी आलोचना की। गौरव भाटिया और संबित पात्रा समेत उसके प्रवक्ताओं ने कहा कि इससे कांग्रेस की सोच दिखती है, और पूछा कि राहुल गांधी ने वक्ता को टोका क्यों नहीं।\n\nगौतम ने बाद में कहा कि यह ज़ुबान फिसलना था और माफ़ी मांगी। कांग्रेस के दूसरे नेताओं ने कहा कि रैली में आई भीड़ से भाजपा परेशान है और बेरोज़गारी जैसे मुद्दों से ध्यान हटाना चाहती है।\n\nउत्तर प्रदेश का चुनाव 2027 की शुरुआत में होना है।"
          },
          keyPoints: {
            en: ["Congress rally in Mathura on 11 December starts UP campaign", "Party says focus is jobs and youth rights", "BJP criticised a speaker naming Jinnah in a tribute", "The speaker apologised, calling it a slip of the tongue"],
            hi: ["11 दिसंबर को मथुरा रैली से कांग्रेस का यूपी अभियान शुरू", "पार्टी के अनुसार ज़ोर रोज़गार और युवाओं के अधिकार पर", "श्रद्धांजलि में जिन्ना का नाम लेने पर भाजपा ने आलोचना की", "वक्ता ने इसे ज़ुबान फिसलना बताकर माफ़ी मांगी"]
          },
          source: { name: "Outlook India", url: "https://www.outlookindia.com/elections/up-elections-2027-jinnah-remark-rahul-gandhi-mathura-rally-bjp-congress-modern-day-muslim-league" },
          questions: [
            {
              q: { en: "In which city did the Congress start its UP campaign?", hi: "कांग्रेस ने यूपी अभियान किस शहर से शुरू किया?" },
              options: { en: ["Lucknow", "Varanasi", "Mathura"], hi: ["लखनऊ", "वाराणसी", "मथुरा"] },
              answer: 2
            },
            {
              q: { en: "What is the campaign called?", hi: "इस अभियान का नाम क्या है?" },
              options: { en: ["Haq Ki Ladai", "Bharat Jodo", "Jan Aashirwad"], hi: ["हक़ की लड़ाई", "भारत जोड़ो", "जन आशीर्वाद"] },
              answer: 0
            },
            {
              q: { en: "What did the speaker say about his remark later?", hi: "वक्ता ने बाद में अपनी टिप्पणी के बारे में क्या कहा?" },
              options: { en: ["He stood by it", "It was a slip of the tongue", "He was misquoted by the media"], hi: ["वे उस पर कायम हैं", "यह ज़ुबान फिसलना था", "मीडिया ने गलत छापा"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-13-c",
          unlock: "2026-12-13",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "🏛️",
          title: {
            en: "2,000 tickets booked in two days for Ambala's 1857 memorial",
            hi: "अंबाला के 1857 शहीद स्मारक के दो दिन में 2,000 टिकट बुक"
          },
          body: {
            en: "People are keen to visit Ambala's new Shaheed Smarak, the memorial to India's First War of Independence of 1857. More than 2,000 tickets were booked within two days of the ticket prices being announced.\n\nThe memorial covers about 22 acres. It has 23 galleries that tell the story of the 1857 uprising using old documents, digital screens and multimedia shows. There are also light and sound shows and virtual reality experiences.\n\nThe Haryana government will start charging for entry from 18 December, with separate tickets for the museum, the shows and parking. Visitors can book a time slot online or buy tickets at the memorial.\n\nAbout 100 schools and colleges across Haryana have written in, wanting to bring students on study trips. Five schools have already confirmed their dates, and others are waiting for their exams to finish.\n\nThe memorial's director, Dr Kuldeep Saini, said bookings are coming in fast. He hopes the memorial will connect young people with history and become a major place for tourists to visit.",
            hi: "अंबाला के नए शहीद स्मारक को देखने के लिए लोगों में उत्साह है। यह 1857 के प्रथम स्वतंत्रता संग्राम की याद में बना है। टिकट की दरें घोषित होने के दो दिन के भीतर ही 2,000 से ज़्यादा टिकट बुक हो गए।\n\nस्मारक लगभग 22 एकड़ में फैला है। इसमें 23 गैलरी हैं, जो पुराने दस्तावेज़ों, डिजिटल स्क्रीन और मल्टीमीडिया के ज़रिए 1857 की क्रांति की कहानी बताती हैं। यहां लाइट एंड साउंड शो और वर्चुअल रियलिटी का अनुभव भी है।\n\nहरियाणा सरकार 18 दिसंबर से प्रवेश शुल्क लेना शुरू करेगी। संग्रहालय, शो और पार्किंग के लिए अलग-अलग टिकट होंगे। लोग ऑनलाइन समय तय करके बुकिंग कर सकते हैं या स्मारक पर टिकट खरीद सकते हैं।\n\nहरियाणा भर के लगभग 100 स्कूल-कॉलेजों ने विद्यार्थियों को शैक्षिक यात्रा पर लाने के लिए संपर्क किया है। पांच स्कूलों ने अपनी तारीख पक्की कर ली है, और बाकी अपनी परीक्षाएं खत्म होने का इंतज़ार कर रहे हैं।\n\nस्मारक के निदेशक डॉ. कुलदीप सैनी ने कहा कि बुकिंग तेज़ी से आ रही है। उन्हें उम्मीद है कि यह स्मारक युवाओं को इतिहास से जोड़ेगा और पर्यटकों के घूमने की बड़ी जगह बनेगा।"
          },
          keyPoints: {
            en: ["Over 2,000 tickets booked in two days", "23 galleries on the 1857 uprising, over about 22 acres", "Paid entry starts 18 December", "About 100 schools and colleges want study trips"],
            hi: ["दो दिन में 2,000 से ज़्यादा टिकट बुक", "करीब 22 एकड़ में 1857 की क्रांति पर 23 गैलरी", "18 दिसंबर से प्रवेश शुल्क शुरू", "लगभग 100 स्कूल-कॉलेज शैक्षिक यात्रा के इच्छुक"]
          },
          source: { name: "Amar Ujala", url: "https://www.amarujala.com/haryana/ambala/excitement-to-see-the-martyrs-memorial-two-thousand-tickets-booked-in-two-days-ambala-news-c-36-1-amb1002-174012-2026-12-13" },
          questions: [
            {
              q: { en: "How many tickets were booked in the first two days?", hi: "पहले दो दिनों में कितने टिकट बुक हुए?" },
              options: { en: ["200", "More than 2,000", "About 20,000"], hi: ["200", "2,000 से ज़्यादा", "लगभग 20,000"] },
              answer: 1
            },
            {
              q: { en: "From which date will paid entry start?", hi: "प्रवेश शुल्क किस तारीख से शुरू होगा?" },
              options: { en: ["18 December", "1 January", "26 January"], hi: ["18 दिसंबर", "1 जनवरी", "26 जनवरी"] },
              answer: 0
            },
            {
              q: { en: "How many galleries does the memorial have?", hi: "स्मारक में कितनी गैलरी हैं?" },
              options: { en: ["5", "10", "23"], hi: ["5", "10", "23"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-13-d",
          unlock: "2026-12-13",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "India can make history in first ODI against Sri Lanka today",
            hi: "श्रीलंका के ख़िलाफ़ आज पहले वनडे में भारत रच सकता है इतिहास"
          },
          body: {
            en: "India play Sri Lanka in the first of three one-day internationals today, Sunday 13 December, in Visakhapatnam. The match starts at 2 pm Indian time.\n\nIndia have beaten Sri Lanka 99 times in 171 ODIs. One more win would make India the first team in the world to win 100 ODIs against a single opponent. Sri Lanka have won 59 matches against India.\n\nShubman Gill captains India, with KL Rahul as vice-captain. Rohit Sharma and Virat Kohli are in the squad, and Ravindra Jadeja and Jasprit Bumrah have been recalled. Reports say Ishan Kishan may bat at number four in place of Shreyas Iyer.\n\nSri Lanka are led by Kusal Mendis. Their opening batter Pathum Nissanka is back after a hamstring injury.\n\nIndia have a strong home record, winning 40 of 55 home ODIs against Sri Lanka. The second ODI is in Bengaluru on 16 December and the third in Ahmedabad on 19 December, followed by three T20 matches.",
            hi: "भारत आज, रविवार 13 दिसंबर को विशाखापत्तनम में श्रीलंका के ख़िलाफ़ तीन वनडे मैचों की सीरीज़ का पहला मैच खेलेगा। मैच भारतीय समय के अनुसार दोपहर 2 बजे शुरू होगा।\n\nभारत ने 171 वनडे मैचों में श्रीलंका को 99 बार हराया है। एक और जीत के साथ भारत दुनिया की पहली टीम बन जाएगा, जिसने किसी एक टीम के ख़िलाफ़ 100 वनडे जीते हों। श्रीलंका ने भारत के ख़िलाफ़ 59 मैच जीते हैं।\n\nभारत की कप्तानी शुभमन गिल कर रहे हैं और केएल राहुल उप-कप्तान हैं। टीम में रोहित शर्मा और विराट कोहली हैं, और रवींद्र जडेजा व जसप्रीत बुमराह की वापसी हुई है। ख़बरों के मुताबिक श्रेयस अय्यर की जगह ईशान किशन चौथे नंबर पर बल्लेबाज़ी कर सकते हैं।\n\nश्रीलंका की कप्तानी कुसल मेंडिस के हाथ में है। उनके सलामी बल्लेबाज़ पथुम निसंका हैमस्ट्रिंग चोट से उबरकर लौटे हैं।\n\nघरेलू मैदान पर भारत का रिकॉर्ड मज़बूत है। उसने श्रीलंका के ख़िलाफ़ घर में खेले 55 में से 40 वनडे जीते हैं। दूसरा वनडे 16 दिसंबर को बेंगलुरु में और तीसरा 19 दिसंबर को अहमदाबाद में होगा। इसके बाद तीन टी20 मैच होंगे।"
          },
          keyPoints: {
            en: ["First ODI today in Visakhapatnam, 2 pm IST", "A win would be India's 100th ODI win over Sri Lanka, a world record", "Shubman Gill captains India; Kusal Mendis leads Sri Lanka", "Next ODIs: Bengaluru (16 Dec) and Ahmedabad (19 Dec)"],
            hi: ["पहला वनडे आज विशाखापत्तनम में, दोपहर 2 बजे", "जीत हुई तो श्रीलंका पर भारत की 100वीं वनडे जीत, विश्व रिकॉर्ड", "भारत के कप्तान शुभमन गिल; श्रीलंका के कुसल मेंडिस", "अगले वनडे: बेंगलुरु (16 दिसंबर) और अहमदाबाद (19 दिसंबर)"]
          },
          source: { name: "WION", url: "https://www.wionews.com/sports/india-on-brink-of-100-odi-wins-record-against-sri-lanka-squad-schedule-vizag-1796540255888" },
          questions: [
            {
              q: { en: "Where is the first ODI being played?", hi: "पहला वनडे कहां खेला जा रहा है?" },
              options: { en: ["Chennai", "Visakhapatnam", "Kolkata"], hi: ["चेन्नई", "विशाखापत्तनम", "कोलकाता"] },
              answer: 1
            },
            {
              q: { en: "How many ODIs has India won against Sri Lanka so far?", hi: "भारत अब तक श्रीलंका के ख़िलाफ़ कितने वनडे जीत चुका है?" },
              options: { en: ["59", "75", "99"], hi: ["59", "75", "99"] },
              answer: 2
            },
            {
              q: { en: "Who captains Sri Lanka?", hi: "श्रीलंका के कप्तान कौन हैं?" },
              options: { en: ["Kusal Mendis", "Pathum Nissanka", "Wanindu Hasaranga"], hi: ["कुसल मेंडिस", "पथुम निसंका", "वानिंदु हसरंगा"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-13-e",
          unlock: "2026-12-13",
          category: { en: "Culture & travel", hi: "संस्कृति और पर्यटन" },
          icon: "🏺",
          title: {
            en: "Dholavira named a Best Tourism Village by UN Tourism",
            hi: "यूएन टूरिज़्म ने धोलावीरा को सर्वश्रेष्ठ पर्यटन गांव चुना"
          },
          body: {
            en: "Dholavira, a village in Gujarat's Kutch district, has been named one of the Best Tourism Villages of 2026 by UN Tourism, the United Nations' tourism agency. The award was announced on 10 December at a ceremony in Buenos Aires, Argentina.\n\nDholavira is famous for the ruins of a city of the Indus Valley, or Harappan, civilisation, more than 4,500 years old. It sits on Khadir Bet island. The old city had a clever water system of reservoirs and channels, strong walls and well-planned streets. It became a UNESCO World Heritage Site in 2021.\n\nPrime Minister Narendra Modi called the award 'a matter of immense pride and joy' and said it was a tribute to the people and culture of Kutch. He noted that Dhordo, another Kutch village, won the same honour in 2023.\n\nAhobilam in Andhra Pradesh was also chosen for UN Tourism's programme to help villages improve. A tourism ministry official said rural tourism creates local jobs and helps people earn a living without moving away.",
            hi: "गुजरात के कच्छ ज़िले के गांव धोलावीरा को संयुक्त राष्ट्र की पर्यटन संस्था यूएन टूरिज़्म ने 2026 के सर्वश्रेष्ठ पर्यटन गांवों में चुना है। इसकी घोषणा 10 दिसंबर को अर्जेंटीना के ब्यूनस आयर्स में एक समारोह में हुई।\n\nधोलावीरा सिंधु घाटी, यानी हड़प्पा सभ्यता के 4,500 साल से भी पुराने एक शहर के खंडहरों के लिए मशहूर है। यह खदिर बेट द्वीप पर है। इस प्राचीन शहर में जलाशयों और नालियों वाली पानी की बेहतरीन व्यवस्था, मज़बूत दीवारें और योजना से बनी गलियां थीं। 2021 में इसे यूनेस्को विश्व धरोहर स्थल का दर्जा मिला।\n\nप्रधानमंत्री नरेंद्र मोदी ने इसे 'बेहद गर्व और खुशी की बात' बताया और कहा कि यह कच्छ के लोगों और संस्कृति का सम्मान है। उन्होंने याद दिलाया कि कच्छ के ही एक और गांव धोरडो को 2023 में यही सम्मान मिला था।\n\nआंध्र प्रदेश के अहोबिलम को भी यूएन टूरिज़्म के उस कार्यक्रम के लिए चुना गया है, जो गांवों को बेहतर बनने में मदद करता है। पर्यटन मंत्रालय के एक अधिकारी ने कहा कि ग्रामीण पर्यटन से स्थानीय रोज़गार बनता है और लोगों को कमाई के लिए गांव छोड़ना नहीं पड़ता।"
          },
          keyPoints: {
            en: ["Dholavira in Kutch, Gujarat, named a Best Tourism Village 2026", "Announced on 10 December in Buenos Aires", "Harappan city over 4,500 years old; UNESCO site since 2021", "Dhordo in Kutch won the same honour in 2023"],
            hi: ["कच्छ, गुजरात का धोलावीरा 2026 का सर्वश्रेष्ठ पर्यटन गांव", "10 दिसंबर को ब्यूनस आयर्स में घोषणा", "4,500 साल से पुराना हड़प्पाकालीन शहर; 2021 से यूनेस्को धरोहर", "कच्छ के धोरडो को 2023 में यही सम्मान मिला था"]
          },
          source: { name: "DeshGujarat", url: "https://deshgujarat.com/2026/12/11/dholavira-in-gujarat-recognised-as-best-tourism-village-2026-by-un-tourism/" },
          questions: [
            {
              q: { en: "In which state is Dholavira?", hi: "धोलावीरा किस राज्य में है?" },
              options: { en: ["Rajasthan", "Gujarat", "Maharashtra"], hi: ["राजस्थान", "गुजरात", "महाराष्ट्र"] },
              answer: 1
            },
            {
              q: { en: "Which ancient civilisation's city is found at Dholavira?", hi: "धोलावीरा में किस प्राचीन सभ्यता का शहर मिलता है?" },
              options: { en: ["Mughal", "Maurya", "Harappan (Indus Valley)"], hi: ["मुग़ल", "मौर्य", "हड़प्पा (सिंधु घाटी)"] },
              answer: 2
            },
            {
              q: { en: "Which other Kutch village won this honour in 2023?", hi: "कच्छ के किस दूसरे गांव को 2023 में यह सम्मान मिला था?" },
              options: { en: ["Dhordo", "Bhuj", "Mandvi"], hi: ["धोरडो", "भुज", "मांडवी"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-14-a",
          unlock: "2026-12-14",
          category: { en: "National", hi: "देश" },
          icon: "🤝",
          title: {
            en: "Modi at G20 summit in Miami; Trump confirms trade talks",
            hi: "मियामी में जी20 शिखर सम्मेलन में मोदी; ट्रंप ने व्यापार वार्ता की पुष्टि की"
          },
          body: {
            en: "Prime Minister Narendra Modi is in Miami, in the United States, for the G20 summit of the world's leading economies. The summit runs on 14 and 15 December. Modi is due to speak in three sessions, on growth, energy and new technology.\n\nUS President Donald Trump has confirmed that he will hold a separate meeting with Modi during the summit. Asked about it, Trump said the trade deal with India 'is going fine'.\n\nThe two countries have been working on a trade agreement for months. The US ambassador to India, Sergio Gor, said a deal is as close as it has ever been, but nothing has been signed yet. India and the US have a shared aim of reaching 500 billion dollars of trade a year by 2030.\n\nModi came to Miami from Canada, where he and Prime Minister Mark Carney agreed a new partnership. From the US he will travel to Brussels in Belgium on 16 and 17 December for talks with European Union leaders.",
            hi: "प्रधानमंत्री नरेंद्र मोदी दुनिया की बड़ी अर्थव्यवस्थाओं के जी20 शिखर सम्मेलन के लिए अमेरिका के मियामी शहर में हैं। सम्मेलन 14 और 15 दिसंबर को होगा। मोदी तीन सत्रों में बोलेंगे, जो विकास, ऊर्जा और नई तकनीक पर हैं।\n\nअमेरिकी राष्ट्रपति डोनाल्ड ट्रंप ने पुष्टि की है कि सम्मेलन के दौरान वे मोदी से अलग से मुलाकात करेंगे। इस बारे में पूछे जाने पर ट्रंप ने कहा कि भारत के साथ व्यापार समझौता 'ठीक चल रहा है'।\n\nदोनों देश कई महीनों से एक व्यापार समझौते पर काम कर रहे हैं। भारत में अमेरिकी राजदूत सर्जियो गोर ने कहा कि समझौता इतना करीब पहले कभी नहीं था, लेकिन अभी तक कोई दस्तखत नहीं हुआ है। भारत और अमेरिका का साझा लक्ष्य 2030 तक आपसी व्यापार को सालाना 500 अरब डॉलर तक पहुंचाना है।\n\nमोदी कनाडा से मियामी पहुंचे हैं, जहां उन्होंने और प्रधानमंत्री मार्क कार्नी ने एक नई साझेदारी पर सहमति जताई। अमेरिका के बाद वे 16 और 17 दिसंबर को बेल्जियम के ब्रसेल्स जाएंगे, जहां यूरोपीय संघ के नेताओं से बातचीत होगी।"
          },
          keyPoints: {
            en: ["G20 summit in Miami, USA, on 14–15 December", "Trump to meet Modi; says trade deal 'going fine'", "India–US trade deal not signed yet", "Next stop: Brussels, 16–17 December"],
            hi: ["जी20 सम्मेलन मियामी, अमेरिका में, 14–15 दिसंबर", "ट्रंप मोदी से मिलेंगे; कहा व्यापार समझौता 'ठीक चल रहा है'", "भारत–अमेरिका व्यापार समझौता अभी हस्ताक्षरित नहीं", "अगला पड़ाव: ब्रसेल्स, 16–17 दिसंबर"]
          },
          source: { name: "India TV", url: "https://www.indiatvnews.com/news/world/trade-deal-is-going-fine-trump-confirms-bilateral-meeting-with-pm-modi-at-g20-summit-in-miami-2026-12-13-1061709" },
          questions: [
            {
              q: { en: "In which city is this year's G20 summit?", hi: "इस साल का जी20 सम्मेलन किस शहर में है?" },
              options: { en: ["Miami", "New York", "Ottawa"], hi: ["मियामी", "न्यूयॉर्क", "ओटावा"] },
              answer: 0
            },
            {
              q: { en: "What did Trump say about the trade deal with India?", hi: "भारत के साथ व्यापार समझौते पर ट्रंप ने क्या कहा?" },
              options: { en: ["It has been cancelled", "It was signed last week", "It is going fine"], hi: ["यह रद्द हो गया है", "पिछले हफ्ते इस पर दस्तखत हुए", "यह ठीक चल रहा है"] },
              answer: 2
            },
            {
              q: { en: "Where will Modi go after the US?", hi: "अमेरिका के बाद मोदी कहां जाएंगे?" },
              options: { en: ["Tokyo", "Brussels", "London"], hi: ["टोक्यो", "ब्रसेल्स", "लंदन"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-14-b",
          unlock: "2026-12-14",
          category: { en: "National", hi: "देश" },
          icon: "🕯️",
          title: {
            en: "Leaders of all parties remember Parliament attack, 25 years on",
            hi: "संसद हमले के 25 साल: सभी दलों के नेताओं ने शहीदों को याद किया"
          },
          body: {
            en: "Sunday, 13 December, marked 25 years since the terror attack on India's Parliament in New Delhi. Leaders from the government and the opposition paid tribute to those who died.\n\nOn 13 December 2001, five armed terrorists from Pakistan-based groups entered the Parliament complex and opened fire. Nine people were killed, most of them security staff, along with Parliament workers and a gardener. A journalist who was hurt died later. All five attackers were shot dead.\n\nPresident Droupadi Murmu said the country stands united against terrorism. Prime Minister Narendra Modi called it a cowardly attack and said the sacrifice would never be forgotten. Home Minister Amit Shah praised the guards who stopped the attackers.\n\nCongress president Mallikarjun Kharge said the nation remembers their courage and stands with their families. Leader of the Opposition Rahul Gandhi laid flowers at the Parliament complex. Vice-President C. P. Radhakrishnan, who was an MP in 2001, recalled seeing the attack himself.",
            hi: "रविवार, 13 दिसंबर को नई दिल्ली में भारत की संसद पर हुए आतंकी हमले के 25 साल पूरे हुए। सरकार और विपक्ष, दोनों के नेताओं ने हमले में जान गंवाने वालों को श्रद्धांजलि दी।\n\n13 दिसंबर 2001 को पाकिस्तान स्थित संगठनों के पांच हथियारबंद आतंकवादी संसद परिसर में घुसे और गोलीबारी की। इसमें नौ लोग मारे गए, जिनमें ज़्यादातर सुरक्षाकर्मी थे, साथ ही संसद के कर्मचारी और एक माली भी। घायल एक पत्रकार की बाद में मौत हो गई। पांचों हमलावर मार गिराए गए।\n\nराष्ट्रपति द्रौपदी मुर्मू ने कहा कि देश आतंकवाद के खिलाफ एकजुट है। प्रधानमंत्री नरेंद्र मोदी ने इसे कायराना हमला बताया और कहा कि यह बलिदान कभी भुलाया नहीं जाएगा। गृह मंत्री अमित शाह ने हमलावरों को रोकने वाले जवानों की सराहना की।\n\nकांग्रेस अध्यक्ष मल्लिकार्जुन खड़गे ने कहा कि देश उनकी बहादुरी को याद करता है और उनके परिवारों के साथ खड़ा है। लोकसभा में विपक्ष के नेता राहुल गांधी ने संसद परिसर में पुष्पांजलि दी। उपराष्ट्रपति सी. पी. राधाकृष्णन, जो 2001 में सांसद थे, ने बताया कि उन्होंने वह हमला खुद देखा था।"
          },
          keyPoints: {
            en: ["Parliament attack: 13 December 2001", "Nine killed; a hurt journalist died later", "All five attackers were shot dead", "Tributes from government and opposition leaders"],
            hi: ["संसद पर हमला: 13 दिसंबर 2001", "नौ लोग मारे गए; घायल पत्रकार की बाद में मौत", "पांचों हमलावर मार गिराए गए", "सरकार और विपक्ष के नेताओं ने दी श्रद्धांजलि"]
          },
          source: { name: "ETV Bharat", url: "https://www.etvbharat.com/hi/bharat/prez-murmu-pm-modi-congress-chief-kharge-dignitaries-tributes-to-2001-parliament-attack-bravehearts-hin26121301769" },
          questions: [
            {
              q: { en: "In which year was Parliament attacked?", hi: "संसद पर हमला किस साल हुआ था?" },
              options: { en: ["1999", "2004", "2001"], hi: ["1999", "2004", "2001"] },
              answer: 2
            },
            {
              q: { en: "How many attackers were there?", hi: "हमलावर कितने थे?" },
              options: { en: ["Five", "Three", "Ten"], hi: ["पांच", "तीन", "दस"] },
              answer: 0
            },
            {
              q: { en: "Which leader said he saw the attack himself as an MP?", hi: "किस नेता ने बताया कि उन्होंने सांसद रहते हुए हमला खुद देखा था?" },
              options: { en: ["Amit Shah", "C. P. Radhakrishnan", "Mallikarjun Kharge"], hi: ["अमित शाह", "सी. पी. राधाकृष्णन", "मल्लिकार्जुन खड़गे"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-14-c",
          unlock: "2026-12-14",
          category: { en: "Haryana", hi: "हरियाणा" },
          icon: "🌫️",
          title: {
            en: "Foggy mornings and colder nights ahead in Ambala",
            hi: "अंबाला में सुबह कोहरा, रातें होंगी और ठंडी"
          },
          body: {
            en: "After two days of rain and cloud, the sun came out in Ambala on Saturday. The morning began with thick fog, and drivers had to keep their headlights on. Once the sun broke through after 10 am, markets filled up and people sat out in parks and on rooftops.\n\nThe highest temperature on Saturday was 21.3°C and the lowest was 12.3°C.\n\nDr Madan Khichar, head of agricultural weather at Haryana Agricultural University in Hisar, said the state should stay mostly dry until 16 December. Cold winds from the north and north-west will make days a little warmer but nights colder.\n\nThe weather department expects fog in the early mornings over the coming days, light to moderate in some places. It has also warned of dense fog in Punjab, Haryana, Chandigarh and Delhi. Take care on the roads early in the day, and keep warm at night.",
            hi: "दो दिन की बारिश और बादलों के बाद शनिवार को अंबाला में धूप निकली। सुबह की शुरुआत घने कोहरे से हुई और वाहन चालकों को हेडलाइट जलाकर चलना पड़ा। सुबह 10 बजे के बाद धूप खिली तो बाज़ारों में रौनक लौटी और लोग पार्कों और छतों पर धूप सेंकते दिखे।\n\nशनिवार को अधिकतम तापमान 21.3°C और न्यूनतम 12.3°C रहा।\n\nहिसार के हरियाणा कृषि विश्वविद्यालय के कृषि मौसम विभाग के अध्यक्ष डॉ. मदन खीचड़ ने कहा कि 16 दिसंबर तक प्रदेश में मौसम ज़्यादातर सूखा रहेगा। उत्तर और उत्तर-पश्चिम से आने वाली ठंडी हवाओं से दिन थोड़े गर्म, लेकिन रातें और ठंडी होंगी।\n\nमौसम विभाग को आने वाले दिनों में सुबह के समय कोहरे की उम्मीद है, कुछ जगहों पर हल्का से मध्यम। विभाग ने पंजाब, हरियाणा, चंडीगढ़ और दिल्ली में घने कोहरे की चेतावनी भी दी है। सुबह सड़क पर सावधानी रखें और रात में गर्म कपड़े पहनें।"
          },
          keyPoints: {
            en: ["Sun returned on Saturday after two days of rain", "Saturday: high 21.3°C, low 12.3°C", "Mostly dry until 16 December", "Morning fog; nights getting colder"],
            hi: ["दो दिन की बारिश के बाद शनिवार को धूप लौटी", "शनिवार: अधिकतम 21.3°C, न्यूनतम 12.3°C", "16 दिसंबर तक मौसम ज़्यादातर सूखा", "सुबह कोहरा; रातें होंगी और ठंडी"]
          },
          source: { name: "Amar Ujala", url: "https://www.amarujala.com/haryana/ambala/night-temperatures-will-drop-ambala-news-c-36-1-amb1002-174020-2026-12-13" },
          questions: [
            {
              q: { en: "Until which date should Haryana stay mostly dry?", hi: "हरियाणा में किस तारीख तक मौसम ज़्यादातर सूखा रहेगा?" },
              options: { en: ["20 December", "16 December", "25 December"], hi: ["20 दिसंबर", "16 दिसंबर", "25 दिसंबर"] },
              answer: 1
            },
            {
              q: { en: "What will happen to night temperatures?", hi: "रात के तापमान का क्या होगा?" },
              options: { en: ["They will drop", "They will rise", "They will stay the same"], hi: ["गिरेगा", "बढ़ेगा", "वैसा ही रहेगा"] },
              answer: 0
            },
            {
              q: { en: "What was Saturday's lowest temperature in Ambala?", hi: "शनिवार को अंबाला का न्यूनतम तापमान कितना था?" },
              options: { en: ["5.1°C", "8.0°C", "12.3°C"], hi: ["5.1°C", "8.0°C", "12.3°C"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-14-d",
          unlock: "2026-12-14",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "Sri Lanka chase 341 to beat India despite Kohli and Rohit centuries",
            hi: "कोहली-रोहित के शतकों के बावजूद श्रीलंका ने 341 का लक्ष्य हासिल कर भारत को हराया"
          },
          body: {
            en: "Sri Lanka beat India by six wickets in the first one-day international in Visakhapatnam on Sunday, and lead the three-match series 1–0.\n\nIndia batted first. Captain Shubman Gill was out for 2, but Virat Kohli (136) and Rohit Sharma (116) added 230 runs together. India were 279 for 3 after 40 overs, but then lost wickets quickly and were all out for 340, one ball short of 50 overs.\n\nSri Lanka were 51 for 2 at one stage. Then captain Kusal Mendis made 123 and Pavan Rathnayake made 119, sharing a stand of 243 runs. Sri Lanka reached 345 for 4 with almost eight overs to spare.\n\nMendis said he had 'no words' for Rathnayake's innings. Gill said India did not make the most of the final ten overs of their batting. The second match is on 16 December.",
            hi: "रविवार को विशाखापत्तनम में पहले वनडे मैच में श्रीलंका ने भारत को छह विकेट से हरा दिया और तीन मैचों की सीरीज़ में 1–0 की बढ़त ले ली।\n\nभारत ने पहले बल्लेबाज़ी की। कप्तान शुभमन गिल 2 रन पर आउट हो गए, लेकिन विराट कोहली (136) और रोहित शर्मा (116) ने मिलकर 230 रन जोड़े। 40 ओवर के बाद भारत का स्कोर 279 पर 3 विकेट था, पर इसके बाद विकेट तेज़ी से गिरे और पूरी टीम 50 ओवर से एक गेंद पहले 340 रन पर आउट हो गई।\n\nएक समय श्रीलंका का स्कोर 51 रन पर 2 विकेट था। फिर कप्तान कुसल मेंडिस ने 123 और पवन रत्नायके ने 119 रन बनाए और दोनों ने 243 रन की साझेदारी की। श्रीलंका ने लगभग आठ ओवर बाकी रहते 4 विकेट पर 345 रन बनाकर मैच जीत लिया।\n\nमेंडिस ने कहा कि रत्नायके की पारी के लिए उनके पास 'शब्द नहीं हैं'। गिल ने कहा कि भारत आखिरी दस ओवरों का पूरा फायदा नहीं उठा पाया। दूसरा मैच 16 दिसंबर को है।"
          },
          keyPoints: {
            en: ["Sri Lanka won by six wickets in Visakhapatnam", "Kohli 136 and Rohit 116; India all out for 340", "Mendis 123 and Rathnayake 119 in a 243-run stand", "Sri Lanka lead 1–0; next match 16 December"],
            hi: ["विशाखापत्तनम में श्रीलंका छह विकेट से जीता", "कोहली 136, रोहित 116; भारत 340 पर ऑल आउट", "मेंडिस 123 और रत्नायके 119, 243 रन की साझेदारी", "श्रीलंका 1–0 आगे; अगला मैच 16 दिसंबर"]
          },
          source: { name: "India TV", url: "https://www.indiatvnews.com/sports/cricket/sri-lanka-s-kusal-mendis-pavan-rathnayake-hammer-india-in-vizag-as-hosts-fail-to-defend-340-2026-12-13-1061768" },
          questions: [
            {
              q: { en: "How many runs did Virat Kohli score?", hi: "विराट कोहली ने कितने रन बनाए?" },
              options: { en: ["116", "136", "123"], hi: ["116", "136", "123"] },
              answer: 1
            },
            {
              q: { en: "Who is Sri Lanka's captain, who scored 123?", hi: "123 रन बनाने वाले श्रीलंका के कप्तान कौन हैं?" },
              options: { en: ["Pavan Rathnayake", "Dasun Shanaka", "Kusal Mendis"], hi: ["पवन रत्नायके", "दसुन शनाका", "कुसल मेंडिस"] },
              answer: 2
            },
            {
              q: { en: "In which city was the match played?", hi: "यह मैच किस शहर में खेला गया?" },
              options: { en: ["Visakhapatnam", "Chennai", "Kolkata"], hi: ["विशाखापत्तनम", "चेन्नई", "कोलकाता"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-14-e",
          unlock: "2026-12-14",
          category: { en: "Wildlife", hi: "वन्यजीव" },
          icon: "🐅",
          title: {
            en: "Escaped tiger caught alive near Chennai after nine days",
            hi: "चेन्नई के पास भागा बाघ नौ दिन बाद ज़िंदा पकड़ा गया"
          },
          body: {
            en: "A tiger that escaped from a rescue centre at the Vandalur zoo near Chennai has been caught alive after a nine-day search. The 12-year-old male tiger, known as T37, got out on 5 December.\n\nForest staff and police searched the forest around Vandalur and Kelambakkam using thermal cameras, drones and trained elephants. Staff sat up in trees and set up nine trapping points. A first attempt to sedate the tiger did not work. On Sunday morning, vets hit it with a tranquiliser dart and moved it safely into a secure enclosure.\n\nTamil Nadu Forest Minister R. V. Ranjithkumar thanked the forest teams, vets, police and local people. He said there will be a detailed inquiry into how the tiger escaped, and security at the centre will be improved.\n\nThe walls around the centre are being raised to 17–19 feet. The main road nearby has reopened after six days, and schools and the zoo are expected to open again on Monday.",
            hi: "चेन्नई के पास वंडलूर चिड़ियाघर के एक बचाव केंद्र से भागा बाघ नौ दिन की तलाश के बाद ज़िंदा पकड़ लिया गया है। T37 नाम का यह 12 साल का नर बाघ 5 दिसंबर को बाहर निकल गया था।\n\nवन कर्मचारियों और पुलिस ने थर्मल कैमरों, ड्रोन और प्रशिक्षित हाथियों की मदद से वंडलूर और केलमबक्कम के आसपास के जंगल में तलाश की। कर्मचारी पेड़ों पर बैठे रहे और नौ जगह जाल लगाए गए। बाघ को बेहोश करने की पहली कोशिश नाकाम रही। रविवार सुबह पशु चिकित्सकों ने उसे बेहोशी का डार्ट मारा और सुरक्षित रूप से एक बंद बाड़े में पहुंचा दिया।\n\nतमिलनाडु के वन मंत्री आर. वी. रंजीतकुमार ने वन टीमों, पशु चिकित्सकों, पुलिस और स्थानीय लोगों का धन्यवाद किया। उन्होंने कहा कि बाघ के भागने की विस्तृत जांच होगी और केंद्र की सुरक्षा बढ़ाई जाएगी।\n\nकेंद्र के चारों ओर की दीवारें 17–19 फुट ऊंची की जा रही हैं। पास की मुख्य सड़क छह दिन बाद फिर खुल गई है, और स्कूल व चिड़ियाघर सोमवार से दोबारा खुलने की उम्मीद है।"
          },
          keyPoints: {
            en: ["Tiger T37 escaped from Vandalur rescue centre on 5 December", "Caught alive with a tranquiliser dart after nine days", "Inquiry ordered; walls being raised to 17–19 feet", "Road, schools and zoo reopening"],
            hi: ["बाघ T37 5 दिसंबर को वंडलूर बचाव केंद्र से भागा था", "नौ दिन बाद बेहोशी के डार्ट से ज़िंदा पकड़ा गया", "जांच के आदेश; दीवारें 17–19 फुट ऊंची होंगी", "सड़क, स्कूल और चिड़ियाघर फिर खुल रहे हैं"]
          },
          source: { name: "Telangana Today", url: "https://telanganatoday.com/escaped-vandalur-tiger-captured-alive-after-9-day-operation" },
          questions: [
            {
              q: { en: "Near which city did the tiger escape?", hi: "बाघ किस शहर के पास से भागा था?" },
              options: { en: ["Bengaluru", "Hyderabad", "Chennai"], hi: ["बेंगलुरु", "हैदराबाद", "चेन्नई"] },
              answer: 2
            },
            {
              q: { en: "How long did the search take?", hi: "तलाश में कितने दिन लगे?" },
              options: { en: ["Nine days", "Three days", "Three weeks"], hi: ["नौ दिन", "तीन दिन", "तीन हफ्ते"] },
              answer: 0
            },
            {
              q: { en: "How was the tiger finally caught?", hi: "आखिर में बाघ को कैसे पकड़ा गया?" },
              options: { en: ["In a net", "With a tranquiliser dart", "It walked back on its own"], hi: ["जाल में", "बेहोशी के डार्ट से", "वह खुद लौट आया"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-15-a",
          unlock: "2026-12-15",
          category: { en: "Politics", hi: "राजनीति" },
          icon: "⚖️",
          title: {
            en: "Rajasthan passes Uniform Civil Code Bill as Congress walks out",
            hi: "कांग्रेस के बहिष्कार के बीच राजस्थान विधानसभा ने समान नागरिक संहिता विधेयक पास किया"
          },
          body: {
            en: "The Rajasthan Assembly passed the Uniform Civil Code (UCC) Bill on Monday, 14 December, by a voice vote. Rajasthan is now the fifth state to pass such a law, after Uttarakhand, Gujarat, Assam and Madhya Pradesh.\n\nThe bill sets common rules for marriage, divorce, inheritance and live-in relationships. All marriages, divorces and live-in relationships will have to be registered. People can still marry by their own religious customs. Tribal communities are kept outside the law.\n\nLaw Minister Joga Ram Patel moved the bill. Chief Minister Bhajan Lal Sharma, of the BJP, said it gives equal treatment and justice to everyone, whatever their religion, caste or gender. He accused the Congress of appeasement politics.\n\nThe Congress boycotted the bill. Leader of the Opposition Tika Ram Jully had asked for a full day's debate on law and order in the state. When the Speaker did not agree, Congress members walked out, shouted slogans and gathered in the Well of the House. Their senior leaders did not speak on the bill.\n\nAfter the bill was passed, the session was ended.",
            hi: "राजस्थान विधानसभा ने सोमवार, 14 दिसंबर को समान नागरिक संहिता (यूसीसी) विधेयक ध्वनिमत से पास कर दिया। उत्तराखंड, गुजरात, असम और मध्य प्रदेश के बाद राजस्थान ऐसा कानून पास करने वाला पांचवां राज्य बन गया है।\n\nइस विधेयक में शादी, तलाक, विरासत और लिव-इन रिश्तों के लिए सबके लिए एक जैसे नियम हैं। सभी शादियों, तलाक और लिव-इन रिश्तों का पंजीकरण ज़रूरी होगा। लोग अपने-अपने धार्मिक रीति-रिवाज़ से शादी कर सकेंगे। आदिवासी समुदायों को इस कानून से बाहर रखा गया है।\n\nविधेयक कानून मंत्री जोगाराम पटेल ने पेश किया। भाजपा के मुख्यमंत्री भजनलाल शर्मा ने कहा कि इससे धर्म, जाति या लिंग से परे सभी को बराबरी और न्याय मिलेगा। उन्होंने कांग्रेस पर तुष्टिकरण की राजनीति करने का आरोप लगाया।\n\nकांग्रेस ने विधेयक का बहिष्कार किया। नेता प्रतिपक्ष टीकाराम जूली ने राज्य की कानून-व्यवस्था पर पूरे दिन की बहस की मांग की थी। अध्यक्ष के न मानने पर कांग्रेस सदस्य सदन से बाहर चले गए, नारे लगाए और सदन के बीचों-बीच (वेल में) आ गए। उनके वरिष्ठ नेताओं ने विधेयक पर कुछ नहीं बोला।\n\nविधेयक पास होने के बाद सत्र समाप्त कर दिया गया।"
          },
          keyPoints: {
            en: ["Rajasthan becomes the fifth state to pass a UCC law", "Common rules for marriage, divorce, inheritance and live-in relationships; tribal communities kept out", "CM Bhajan Lal Sharma says it means equal justice for all", "Congress boycotted, demanding a debate on law and order"],
            hi: ["यूसीसी कानून पास करने वाला राजस्थान पांचवां राज्य बना", "शादी, तलाक, विरासत और लिव-इन के लिए एक जैसे नियम; आदिवासी समुदाय बाहर", "मुख्यमंत्री भजनलाल शर्मा ने कहा, सबको बराबर न्याय मिलेगा", "कांग्रेस ने कानून-व्यवस्था पर बहस की मांग के साथ बहिष्कार किया"]
          },
          source: { name: "The Statesman", url: "https://www.thestatesman.com/india/rajasthan-assembly-passes-ucc-bill-amid-congress-boycott-1503674435.html" },
          questions: [
            {
              q: { en: "Rajasthan is which state to pass a UCC law?", hi: "यूसीसी कानून पास करने वाला राजस्थान कौन-सा राज्य है?" },
              options: { en: ["Third", "Fifth", "Seventh"], hi: ["तीसरा", "पांचवां", "सातवां"] },
              answer: 1
            },
            {
              q: { en: "Which communities are kept outside the new law?", hi: "नए कानून से किन समुदायों को बाहर रखा गया है?" },
              options: { en: ["Tribal communities", "Farmers", "Government employees"], hi: ["आदिवासी समुदाय", "किसान", "सरकारी कर्मचारी"] },
              answer: 0
            },
            {
              q: { en: "What did the Congress do?", hi: "कांग्रेस ने क्या किया?" },
              options: { en: ["Voted for the bill", "Asked for a one-year delay", "Boycotted the bill"], hi: ["विधेयक के पक्ष में वोट दिया", "एक साल टालने की मांग की", "विधेयक का बहिष्कार किया"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-15-b",
          unlock: "2026-12-15",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "🛒",
          title: {
            en: "Retail inflation rises to 6.17%, food prices up 9%",
            hi: "खुदरा महंगाई बढ़कर 6.17% हुई, खाने-पीने की चीज़ें 9% महंगी"
          },
          body: {
            en: "Prices in India rose faster in November. Government figures released on Monday, 14 December, show that retail inflation was 6.17%, up from 6.09% in October. This means things in the shops cost about 6% more than a year ago.\n\nThis is the 13th month in a row that inflation has gone up, and the highest rate since October 2024. Food was the main reason. Food prices were 9.04% higher than a year earlier, up from 8.94% in October. Food inflation was higher in villages, at 9.20%, than in towns and cities, at 8.75%.\n\nThere was some relief in wholesale prices, the prices that traders and factories pay. Wholesale inflation fell to 11.92% in November from 12.29% in October.\n\nRising prices are the reason the Reserve Bank of India raised its main interest rate, the repo rate, to 6% earlier this month. Higher rates can make loans costlier, but they are meant to slow down price rises over time.",
            hi: "नवंबर में देश में महंगाई और तेज़ी से बढ़ी। सोमवार, 14 दिसंबर को जारी सरकारी आंकड़ों के अनुसार खुदरा महंगाई दर 6.17% रही, जो अक्टूबर में 6.09% थी। यानी दुकानों में चीज़ें एक साल पहले से लगभग 6% महंगी हैं।\n\nलगातार 13वें महीने महंगाई बढ़ी है, और यह अक्टूबर 2024 के बाद की सबसे ऊंची दर है। इसकी मुख्य वजह खाने-पीने की चीज़ें रहीं। खाद्य महंगाई 9.04% रही, जो अक्टूबर में 8.94% थी। गांवों में खाद्य महंगाई 9.20% रही, जबकि शहरों और कस्बों में 8.75%।\n\nथोक कीमतों में थोड़ी राहत दिखी। ये वे दाम हैं जो व्यापारी और कारखाने चुकाते हैं। थोक महंगाई अक्टूबर के 12.29% से घटकर नवंबर में 11.92% रह गई।\n\nबढ़ती कीमतों की वजह से ही भारतीय रिज़र्व बैंक ने इस महीने की शुरुआत में अपनी मुख्य ब्याज दर, रेपो रेट, बढ़ाकर 6% कर दी थी। ऊंची दरों से कर्ज़ महंगे हो सकते हैं, लेकिन इनका मकसद समय के साथ महंगाई को धीमा करना है।"
          },
          keyPoints: {
            en: ["Retail inflation 6.17% in November, up from 6.09%", "13th rise in a row; highest since October 2024", "Food inflation 9.04%, higher in villages than in cities", "Wholesale inflation eased to 11.92%"],
            hi: ["नवंबर में खुदरा महंगाई 6.17%, अक्टूबर में 6.09% थी", "लगातार 13वीं बढ़त; अक्टूबर 2024 के बाद सबसे ऊंची", "खाद्य महंगाई 9.04%, शहरों से ज़्यादा गांवों में", "थोक महंगाई घटकर 11.92% हुई"]
          },
          source: { name: "Oneindia", url: "https://www.oneindia.com/business/cpi-inflation-hits-6-17-in-november-marks-13th-straight-monthly-rise-in-india-highest-since-octob-8288869.html" },
          questions: [
            {
              q: { en: "What was retail inflation in November?", hi: "नवंबर में खुदरा महंगाई दर कितनी रही?" },
              options: { en: ["4.5%", "5.2%", "6.17%"], hi: ["4.5%", "5.2%", "6.17%"] },
              answer: 2
            },
            {
              q: { en: "What was the main reason prices rose?", hi: "महंगाई बढ़ने की मुख्य वजह क्या थी?" },
              options: { en: ["Food prices", "Petrol prices", "House rents"], hi: ["खाने-पीने की चीज़ों के दाम", "पेट्रोल के दाम", "मकान किराया"] },
              answer: 0
            },
            {
              q: { en: "Where was food inflation higher?", hi: "खाद्य महंगाई कहां ज़्यादा रही?" },
              options: { en: ["In cities", "In villages", "It was the same everywhere"], hi: ["शहरों में", "गांवों में", "हर जगह बराबर"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-15-c",
          unlock: "2026-12-15",
          category: { en: "National", hi: "देश" },
          icon: "✈️",
          title: {
            en: "Microsoft cloud outage forces IndiGo to cancel hundreds of flights",
            hi: "माइक्रोसॉफ्ट क्लाउड में खराबी से इंडिगो की सैकड़ों उड़ानें रद्द"
          },
          body: {
            en: "Hundreds of IndiGo flights were cancelled on Monday, 14 December, after a fault in Microsoft's Azure cloud computing service. The outage began late on Sunday night and hit IndiGo's booking and check-in systems.\n\nThe Civil Aviation Ministry said about 12% of IndiGo's flights for the day were cancelled. IndiGo, India's biggest airline, runs more than 2,200 flights a day, and many more flights were delayed. Thousands of passengers were affected.\n\nAirports in Hyderabad, Chennai and Bengaluru were among those hit. In Hyderabad, 50 IndiGo flights were cancelled by 11 in the morning. At Chennai, staff had to switch to checking in passengers by hand.\n\nIndiGo apologised and said its systems were steadily recovering by Monday morning. The airline and the ministry said passengers can get a full refund or change their flight for free. Microsoft said the outage was not caused by a cyberattack and that customer data was safe.\n\nPassengers have been asked to check their flight status on IndiGo's website or app before leaving for the airport.",
            hi: "माइक्रोसॉफ्ट की एज़्योर क्लाउड कंप्यूटिंग सेवा में खराबी के कारण सोमवार, 14 दिसंबर को इंडिगो की सैकड़ों उड़ानें रद्द हो गईं। यह खराबी रविवार देर रात शुरू हुई और इससे इंडिगो की बुकिंग और चेक-इन व्यवस्था ठप हो गई।\n\nनागरिक उड्डयन मंत्रालय ने बताया कि उस दिन इंडिगो की लगभग 12% उड़ानें रद्द हुईं। देश की सबसे बड़ी एयरलाइन इंडिगो रोज़ 2,200 से ज़्यादा उड़ानें चलाती है, और बहुत-सी उड़ानें देर से चलीं। हज़ारों यात्री परेशान हुए।\n\nहैदराबाद, चेन्नई और बेंगलुरु के हवाई अड्डों पर ज़्यादा असर पड़ा। हैदराबाद में सुबह 11 बजे तक इंडिगो की 50 उड़ानें रद्द हो चुकी थीं। चेन्नई में कर्मचारियों को हाथ से चेक-इन करना पड़ा।\n\nइंडिगो ने माफ़ी मांगी और कहा कि सोमवार सुबह तक उसकी व्यवस्था धीरे-धीरे ठीक हो रही थी। एयरलाइन और मंत्रालय ने कहा कि यात्री पूरा पैसा वापस ले सकते हैं या मुफ़्त में अपनी उड़ान बदल सकते हैं। माइक्रोसॉफ्ट ने कहा कि यह खराबी किसी साइबर हमले से नहीं हुई और ग्राहकों का डेटा सुरक्षित है।\n\nयात्रियों से कहा गया है कि हवाई अड्डे के लिए निकलने से पहले इंडिगो की वेबसाइट या ऐप पर अपनी उड़ान की स्थिति देख लें।"
          },
          keyPoints: {
            en: ["Microsoft Azure fault hit IndiGo's booking and check-in systems", "About 12% of IndiGo's flights cancelled on 14 December", "Hyderabad, Chennai and Bengaluru among airports hit", "Full refund or free change of flight offered"],
            hi: ["माइक्रोसॉफ्ट एज़्योर की खराबी से इंडिगो की बुकिंग और चेक-इन ठप", "14 दिसंबर को इंडिगो की लगभग 12% उड़ानें रद्द", "हैदराबाद, चेन्नई और बेंगलुरु हवाई अड्डों पर असर", "पूरा पैसा वापस या मुफ़्त में उड़ान बदलने की सुविधा"]
          },
          source: { name: "The Quint", url: "https://www.thequint.com/news/breaking-news/indigo-flights-cancelled-microsoft-azure-outage-impact" },
          questions: [
            {
              q: { en: "What caused the IndiGo cancellations?", hi: "इंडिगो की उड़ानें रद्द होने की वजह क्या थी?" },
              options: { en: ["Bad weather", "A strike by pilots", "A fault in Microsoft's cloud service"], hi: ["खराब मौसम", "पायलटों की हड़ताल", "माइक्रोसॉफ्ट की क्लाउड सेवा में खराबी"] },
              answer: 2
            },
            {
              q: { en: "About what share of IndiGo's flights were cancelled that day?", hi: "उस दिन इंडिगो की लगभग कितनी उड़ानें रद्द हुईं?" },
              options: { en: ["About 12%", "About half", "About 2%"], hi: ["लगभग 12%", "लगभग आधी", "लगभग 2%"] },
              answer: 0
            },
            {
              q: { en: "What can affected passengers get?", hi: "परेशान यात्रियों को क्या मिल सकता है?" },
              options: { en: ["A free hotel stay", "A full refund or a free flight change", "Double their money back"], hi: ["मुफ़्त होटल", "पूरा पैसा वापस या मुफ़्त में उड़ान बदलना", "दोगुना पैसा वापस"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-15-d",
          unlock: "2026-12-15",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "🚆",
          title: {
            en: "Ambala railway division gets its first woman DRM",
            hi: "अंबाला रेल मंडल को मिलीं पहली महिला डीआरएम"
          },
          body: {
            en: "The Ambala division of Northern Railway has its first woman Divisional Railway Manager (DRM). Manisha Chatterjee took charge of the post on Monday, 14 December.\n\nThe DRM is the top railway officer of a division and is responsible for its trains, stations and staff.\n\nMs Chatterjee is a 1999-batch officer of the Indian Railway Traffic Service. Before coming to Ambala, she was a Joint Secretary in the Ministry of Textiles in New Delhi. She has also worked at the Railway Board and in Northern and Southern Railway, and has experience in running trains, passenger facilities, revenue and safety.\n\nShe takes over from Vinod Bhatia, who led the division for about two years.\n\nAfter taking charge, she held a meeting with the division's officers. She said her focus will be on safety, running trains smoothly, building new facilities, better services for passengers and earning more revenue for the railways.",
            hi: "उत्तर रेलवे के अंबाला मंडल को पहली बार एक महिला मंडल रेल प्रबंधक (डीआरएम) मिली हैं। मनीषा चटर्जी ने सोमवार, 14 दिसंबर को यह पद संभाला।\n\nडीआरएम किसी मंडल का सबसे बड़ा रेल अधिकारी होता है और वहां की ट्रेनों, स्टेशनों और कर्मचारियों की ज़िम्मेदारी उसी की होती है।\n\nसुश्री चटर्जी भारतीय रेल यातायात सेवा के 1999 बैच की अधिकारी हैं। अंबाला आने से पहले वे नई दिल्ली में कपड़ा मंत्रालय में संयुक्त सचिव थीं। वे रेलवे बोर्ड और उत्तर व दक्षिण रेलवे में भी काम कर चुकी हैं, और ट्रेन संचालन, यात्री सुविधाओं, राजस्व और सुरक्षा का अनुभव रखती हैं।\n\nउन्होंने विनोद भाटिया की जगह ली है, जो लगभग दो साल तक मंडल के प्रमुख रहे।\n\nपद संभालने के बाद उन्होंने मंडल के अधिकारियों के साथ बैठक की। उन्होंने कहा कि उनका ध्यान सुरक्षा, ट्रेनों के सुचारु संचालन, नई सुविधाएं बनाने, यात्रियों को बेहतर सेवाएं देने और रेलवे की कमाई बढ़ाने पर रहेगा।"
          },
          keyPoints: {
            en: ["Manisha Chatterjee is Ambala division's first woman DRM", "She took charge on 14 December", "1999-batch officer; was Joint Secretary in the Textiles Ministry", "Focus on safety, passenger services and new facilities"],
            hi: ["मनीषा चटर्जी अंबाला मंडल की पहली महिला डीआरएम", "14 दिसंबर को पद संभाला", "1999 बैच की अधिकारी; कपड़ा मंत्रालय में संयुक्त सचिव थीं", "सुरक्षा, यात्री सेवाओं और नई सुविधाओं पर ध्यान"]
          },
          source: { name: "Amar Ujala", url: "https://amarujala.com/haryana/ambala/ambala-division-of-railways-gets-its-first-woman-drm-ambala-news-c-36-1-amb1002-174080-2026-12-15" },
          questions: [
            {
              q: { en: "What is special about Manisha Chatterjee's new post?", hi: "मनीषा चटर्जी के नए पद में क्या खास है?" },
              options: { en: ["She is Haryana's first woman train driver", "She is the Ambala division's first woman DRM", "She is India's first woman railway minister"], hi: ["वे हरियाणा की पहली महिला ट्रेन चालक हैं", "वे अंबाला मंडल की पहली महिला डीआरएम हैं", "वे भारत की पहली महिला रेल मंत्री हैं"] },
              answer: 1
            },
            {
              q: { en: "Where did she work just before coming to Ambala?", hi: "अंबाला आने से ठीक पहले वे कहां काम कर रही थीं?" },
              options: { en: ["Ministry of Textiles", "Ministry of Health", "Indian Army"], hi: ["कपड़ा मंत्रालय", "स्वास्थ्य मंत्रालय", "भारतीय सेना"] },
              answer: 0
            },
            {
              q: { en: "Which batch of officers does she belong to?", hi: "वे किस बैच की अधिकारी हैं?" },
              options: { en: ["1989", "2009", "1999"], hi: ["1989", "2009", "1999"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-15-e",
          unlock: "2026-12-15",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "Sooryavanshi, 15, hits 42-ball hundred but Bihar lose by four runs",
            hi: "15 साल के सूर्यवंशी का 42 गेंदों में शतक, फिर भी बिहार 4 रन से हारा"
          },
          body: {
            en: "Fifteen-year-old Vaibhav Sooryavanshi hit a hundred in just 42 balls for Bihar on Monday, but his team still lost a thrilling Vijay Hazare Trophy match to Tamil Nadu by only four runs.\n\nThe one-day match was played at Sanosara in Gujarat. Tamil Nadu batted first and made 422 for 6. Their captain Sai Sudharsan scored a huge 231 from 153 balls, with 26 fours and 9 sixes. N. Jagadeesan added 114.\n\nChasing 423, Bihar came very close. Sooryavanshi, who was also leading Bihar, scored 102 with 13 sixes and 3 fours. Piyush Singh made 123 not out. But Bihar finished on 418 for 8. In all, 840 runs were scored in the match.\n\nThe day also put Sooryavanshi in the record books. At 15, he became the youngest man ever to captain a team in List A, or one-day, cricket.\n\nSai Sudharsan was named Player of the Match.",
            hi: "पंद्रह साल के वैभव सूर्यवंशी ने सोमवार को बिहार के लिए सिर्फ़ 42 गेंदों में शतक लगाया, लेकिन फिर भी उनकी टीम विजय हज़ारे ट्रॉफी के रोमांचक मैच में तमिलनाडु से सिर्फ़ चार रन से हार गई।\n\nयह वनडे मैच गुजरात के सनोसरा में खेला गया। तमिलनाडु ने पहले बल्लेबाज़ी करते हुए 6 विकेट पर 422 रन बनाए। कप्तान साई सुदर्शन ने 153 गेंदों में 26 चौकों और 9 छक्कों के साथ शानदार 231 रन बनाए। एन. जगदीशन ने 114 रन जोड़े।\n\n423 रन का पीछा करते हुए बिहार जीत के बहुत करीब पहुंचा। बिहार की कप्तानी कर रहे सूर्यवंशी ने 13 छक्कों और 3 चौकों के साथ 102 रन बनाए। पीयूष सिंह 123 रन बनाकर नाबाद रहे। लेकिन बिहार 8 विकेट पर 418 रन ही बना सका। मैच में कुल 840 रन बने।\n\nइस मैच से सूर्यवंशी का नाम रिकॉर्ड बुक में भी दर्ज हो गया। 15 साल की उम्र में वे लिस्ट ए यानी वनडे क्रिकेट में किसी टीम की कप्तानी करने वाले सबसे कम उम्र के खिलाड़ी बन गए।\n\nसाई सुदर्शन को प्लेयर ऑफ़ द मैच चुना गया।"
          },
          keyPoints: {
            en: ["Sooryavanshi, 15, scored a 42-ball hundred for Bihar", "Tamil Nadu made 422; Bihar fell four runs short at 418", "Sai Sudharsan hit 231 and was Player of the Match", "Sooryavanshi became the youngest List A captain"],
            hi: ["15 साल के सूर्यवंशी ने बिहार के लिए 42 गेंदों में शतक लगाया", "तमिलनाडु ने 422 बनाए; बिहार 418 पर चार रन से चूका", "साई सुदर्शन ने 231 रन बनाए, प्लेयर ऑफ़ द मैच बने", "सूर्यवंशी लिस्ट ए के सबसे कम उम्र के कप्तान बने"]
          },
          source: { name: "The Hawk (IANS)", url: "https://www.thehawk.in/news/sports/cricket/vijay-hazare-trophy-record-breaking-sooryavanshis-hundred-not-enough-as-tn-edge-bihar" },
          questions: [
            {
              q: { en: "In how many balls did Sooryavanshi reach his hundred?", hi: "सूर्यवंशी ने कितनी गेंदों में शतक पूरा किया?" },
              options: { en: ["42", "100", "25"], hi: ["42", "100", "25"] },
              answer: 0
            },
            {
              q: { en: "Who won the match?", hi: "मैच किसने जीता?" },
              options: { en: ["Bihar", "Tamil Nadu", "It was a tie"], hi: ["बिहार", "तमिलनाडु", "मैच बराबरी पर रहा"] },
              answer: 1
            },
            {
              q: { en: "How many runs did Sai Sudharsan score?", hi: "साई सुदर्शन ने कितने रन बनाए?" },
              options: { en: ["102", "123", "231"], hi: ["102", "123", "231"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-16-a",
          unlock: "2026-12-16",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "🤝",
          title: {
            en: "India and US sign first part of trade deal; Congress calls it unclear",
            hi: "भारत-अमेरिका ने व्यापार समझौते का पहला हिस्सा तय किया; कांग्रेस ने अस्पष्ट बताया"
          },
          body: {
            en: "India and the United States have agreed the first part of a trade deal. Commerce Minister Piyush Goyal and US Trade Representative Jamieson Greer signed a joint statement on Monday at the G20 summit in Miami, where Prime Minister Narendra Modi met President Donald Trump.\n\nUnder the deal, most Indian goods would face a US import tax (tariff) of 17%. That is lower than for rivals such as Vietnam and China, at 20%. Textiles, gems and jewellery, leather and seafood are expected to gain. India says dairy, grains, poultry and genetically modified foods are kept out of the deal.\n\nIndia also intends to buy US goods worth $500 billion over five years, though officials say this is not binding. The deal starts only after the legal text is ready, which may take two to three months.\n\nMr Modi called it a new chapter in India–US ties that will help farmers, fishermen, workers and young people. Congress leader Jairam Ramesh said the deal is unclear and favours the US, and asked the government to make India's concessions public.",
            hi: "भारत और अमेरिका ने एक व्यापार समझौते के पहले हिस्से पर सहमति बना ली है। वाणिज्य मंत्री पीयूष गोयल और अमेरिकी व्यापार प्रतिनिधि जेमीसन ग्रीयर ने सोमवार को मियामी में जी20 शिखर सम्मेलन के दौरान एक साझा बयान पर हस्ताक्षर किए। वहीं प्रधानमंत्री नरेंद्र मोदी और राष्ट्रपति डोनाल्ड ट्रंप की मुलाकात भी हुई।\n\nइस समझौते के तहत ज़्यादातर भारतीय सामान पर अमेरिका में 17% आयात शुल्क (टैरिफ़) लगेगा। यह वियतनाम और चीन जैसे प्रतिस्पर्धी देशों पर लगने वाले 20% से कम है। कपड़ा, रत्न-आभूषण, चमड़ा और समुद्री उत्पादों को फ़ायदा होने की उम्मीद है। भारत का कहना है कि डेयरी, अनाज, पोल्ट्री और जीएम (आनुवंशिक रूप से बदले गए) खाद्य पदार्थ समझौते से बाहर रखे गए हैं।\n\nभारत का इरादा पांच साल में 500 अरब डॉलर का अमेरिकी सामान खरीदने का भी है, हालांकि अधिकारियों के मुताबिक यह बाध्यकारी नहीं है। समझौता कानूनी मसौदा तैयार होने के बाद ही लागू होगा, जिसमें दो से तीन महीने लग सकते हैं।\n\nश्री मोदी ने इसे भारत-अमेरिका संबंधों का नया अध्याय बताया, जिससे किसानों, मछुआरों, मज़दूरों और युवाओं को लाभ होगा। कांग्रेस नेता जयराम रमेश ने कहा कि समझौता अस्पष्ट है और अमेरिका के पक्ष में है, और मांग की कि सरकार बताए कि भारत ने क्या रियायतें दी हैं।"
          },
          keyPoints: {
            en: ["Deal signed at the G20 summit in Miami on Monday", "Most Indian goods to face a 17% US tariff, lower than rivals", "Dairy, grains and poultry kept out, says India", "Modi calls it a new chapter; Congress says it is unclear and favours the US"],
            hi: ["सोमवार को मियामी में जी20 सम्मेलन में हस्ताक्षर", "ज़्यादातर भारतीय सामान पर 17% अमेरिकी शुल्क, प्रतिस्पर्धियों से कम", "भारत के अनुसार डेयरी, अनाज और पोल्ट्री बाहर रखे गए", "मोदी ने नया अध्याय बताया; कांग्रेस ने अस्पष्ट और अमेरिका के पक्ष में कहा"]
          },
          source: { name: "The Navhind Times", url: "https://navhindtimes.in/national-news/india-us-seal-interim-trade-deal" },
          questions: [
            {
              q: { en: "What US tariff would most Indian goods face under the deal?", hi: "समझौते के तहत ज़्यादातर भारतीय सामान पर कितना अमेरिकी शुल्क लगेगा?" },
              options: { en: ["20%", "17%", "50%"], hi: ["20%", "17%", "50%"] },
              answer: 1
            },
            {
              q: { en: "Where was the joint statement signed?", hi: "साझा बयान पर कहां हस्ताक्षर हुए?" },
              options: { en: ["Miami", "New Delhi", "London"], hi: ["मियामी", "नई दिल्ली", "लंदन"] },
              answer: 0
            },
            {
              q: { en: "Which sector does India say it kept out of the deal?", hi: "भारत के अनुसार कौन सा क्षेत्र समझौते से बाहर रखा गया?" },
              options: { en: ["Textiles", "Seafood", "Dairy"], hi: ["कपड़ा", "समुद्री उत्पाद", "डेयरी"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-16-b",
          unlock: "2026-12-16",
          category: { en: "National", hi: "देश" },
          icon: "⛏️",
          title: {
            en: "Army joins rescue of over 50 miners trapped in Bengal coal mine",
            hi: "बंगाल की कोयला खदान में फंसे 50 से ज़्यादा मज़दूरों को बचाने में सेना जुटी"
          },
          body: {
            en: "Rescuers are racing to reach more than 50 miners trapped deep inside a coal mine in West Bengal. An explosion, thought to be caused by methane gas, hit Chinakuri No. 3 mine at Kulti, near Asansol, at about 7 pm on Sunday, 13 December. The mine belongs to the government company Eastern Coalfields Limited.\n\nThe miners are believed to be about 340 metres below the ground. Officials have given different counts, from 51 to 57 trapped. On Tuesday evening, Chief Minister Suvendu Adhikari said the bodies of four miners had been found. At least five workers have died.\n\nThe work is slow and dangerous. Toxic gas, fallen rock and a broken air supply are blocking the way, and several rescuers fell ill and were taken to hospital.\n\nUnion Coal Minister G. Kishan Reddy asked for the Army's help, and 85 Army personnel were sent to the mine on Tuesday night. A mine rescue team from Australia is also on its way. Families waiting at the mine say they are not being told enough.",
            hi: "पश्चिम बंगाल की एक कोयला खदान में गहराई में फंसे 50 से ज़्यादा मज़दूरों तक पहुंचने के लिए बचाव दल लगातार जुटे हैं। रविवार, 13 दिसंबर को शाम करीब 7 बजे आसनसोल के पास कुल्टी में चिनाकुड़ी नंबर 3 खदान में धमाका हुआ। माना जा रहा है कि यह मीथेन गैस की वजह से हुआ। यह खदान सरकारी कंपनी ईस्टर्न कोलफ़ील्ड्स लिमिटेड की है।\n\nमाना जा रहा है कि मज़दूर ज़मीन से करीब 340 मीटर नीचे फंसे हैं। फंसे लोगों की संख्या को लेकर अधिकारियों ने अलग-अलग आंकड़े दिए हैं, 51 से 57 तक। मंगलवार शाम मुख्यमंत्री सुवेंदु अधिकारी ने बताया कि चार मज़दूरों के शव मिल गए हैं। कम से कम पांच मज़दूरों की मौत हो चुकी है।\n\nबचाव का काम धीमा और खतरनाक है। ज़हरीली गैस, गिरे हुए पत्थर और खराब हवा की आपूर्ति रास्ता रोक रहे हैं। कई बचावकर्मी बीमार पड़ गए और उन्हें अस्पताल ले जाना पड़ा।\n\nकेंद्रीय कोयला मंत्री जी. किशन रेड्डी ने सेना से मदद मांगी, और मंगलवार रात सेना के 85 जवान खदान पर भेजे गए। ऑस्ट्रेलिया से भी खदान बचाव की एक टीम आ रही है। खदान पर इंतज़ार कर रहे परिवारों का कहना है कि उन्हें पूरी जानकारी नहीं दी जा रही।"
          },
          keyPoints: {
            en: ["Methane blast at Chinakuri mine near Asansol on 13 December", "51 to 57 miners feared trapped about 340 metres down", "At least five dead; four bodies found on Tuesday", "85 Army personnel and an Australian team join the rescue"],
            hi: ["13 दिसंबर को आसनसोल के पास चिनाकुड़ी खदान में मीथेन धमाका", "करीब 340 मीटर नीचे 51 से 57 मज़दूरों के फंसे होने की आशंका", "कम से कम पांच की मौत; मंगलवार को चार शव मिले", "सेना के 85 जवान और ऑस्ट्रेलियाई टीम बचाव में शामिल"]
          },
          source: { name: "The Statesman", url: "https://www.thestatesman.com/cities/kolkata/four-bodies-found-beyond-level-28-in-chinakuri-mine-confirms-suvendu-1503674880.html" },
          questions: [
            {
              q: { en: "In which state is the Chinakuri mine?", hi: "चिनाकुड़ी खदान किस राज्य में है?" },
              options: { en: ["Jharkhand", "West Bengal", "Odisha"], hi: ["झारखंड", "पश्चिम बंगाल", "ओडिशा"] },
              answer: 1
            },
            {
              q: { en: "What is thought to have caused the explosion?", hi: "माना जा रहा है कि धमाका किस वजह से हुआ?" },
              options: { en: ["Methane gas", "An earthquake", "A gas cylinder"], hi: ["मीथेन गैस", "भूकंप", "गैस सिलेंडर"] },
              answer: 0
            },
            {
              q: { en: "Whose help did the Coal Minister ask for?", hi: "कोयला मंत्री ने किसकी मदद मांगी?" },
              options: { en: ["The Navy", "The fire brigade", "The Army"], hi: ["नौसेना", "दमकल विभाग", "सेना"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-16-c",
          unlock: "2026-12-16",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "📱",
          title: {
            en: "Ambala worker loses ₹75,000 to fake 'money transfer' call",
            hi: "अंबाला में फ़र्ज़ी 'पैसे भेजने' वाले कॉल से मज़दूर के 75,000 रुपये ठगे"
          },
          body: {
            en: "A tile factory worker in Ambala has lost ₹75,000 to cyber fraudsters, and police have registered a case.\n\nOn 12 December, he got a phone call from a man who said the factory owner wanted to send him ₹1 lakh to buy tiles. A second caller then pretended to be the owner's son.\n\nTo \"receive\" the money, the callers told the worker to open the PhonePe app and type in his PIN. After a small test payment of ₹20, he entered his PIN two more times. Instead of getting money, he lost ₹50,000 and then ₹25,000 from his bank account. The caller blamed a server problem and hung up, and his phone was then switched off.\n\nAmbala's cyber crime police station is investigating the case.\n\nRemember: you never need to enter your UPI PIN to receive money. The PIN is only for sending money. If anyone asks for it to \"send\" you money, it is a fraud. Cut the call and report it on the cyber crime helpline, 1930.",
            hi: "अंबाला में टाइल फ़ैक्टरी में काम करने वाले एक मज़दूर से साइबर ठगों ने 75,000 रुपये ठग लिए। पुलिस ने मामला दर्ज कर लिया है।\n\n12 दिसंबर को उसे एक व्यक्ति का फ़ोन आया, जिसने कहा कि फ़ैक्टरी मालिक टाइलें खरीदने के लिए उसे 1 लाख रुपये भेजना चाहते हैं। फिर दूसरे कॉल करने वाले ने खुद को मालिक का बेटा बताया।\n\nपैसे \"पाने\" के लिए ठगों ने उससे फ़ोनपे ऐप खोलकर पिन डालने को कहा। 20 रुपये के एक छोटे परीक्षण भुगतान के बाद उसने दो बार और पिन डाला। पैसे मिलने की बजाय उसके बैंक खाते से पहले 50,000 और फिर 25,000 रुपये कट गए। ठग ने सर्वर की खराबी का बहाना बनाकर फ़ोन काट दिया, और बाद में उसका फ़ोन बंद मिला।\n\nअंबाला का साइबर क्राइम थाना मामले की जांच कर रहा है।\n\nयाद रखें: पैसे पाने के लिए कभी भी यूपीआई पिन डालने की ज़रूरत नहीं होती। पिन सिर्फ़ पैसे भेजने के लिए होता है। अगर कोई पैसे \"भेजने\" के नाम पर पिन मांगे, तो यह धोखा है। फ़ोन काट दें और साइबर क्राइम हेल्पलाइन 1930 पर शिकायत करें।"
          },
          keyPoints: {
            en: ["Worker lost ₹75,000 after fake calls about a ₹1 lakh payment", "Fraudsters made him enter his PhonePe PIN", "Cyber crime police have registered a case", "You never need your UPI PIN to receive money; report fraud on 1930"],
            hi: ["1 लाख रुपये भेजने के फ़र्ज़ी कॉल के बाद मज़दूर के 75,000 रुपये ठगे", "ठगों ने फ़ोनपे पिन डलवाया", "साइबर क्राइम पुलिस ने मामला दर्ज किया", "पैसे पाने के लिए यूपीआई पिन की ज़रूरत नहीं; धोखे की शिकायत 1930 पर करें"]
          },
          source: { name: "Amar Ujala", url: "https://www.amarujala.com/haryana/ambala/rs-75000-swindled-under-the-pretext-of-sending-money-via-phonepe-ambala-news-c-36-1-amb1001-174134-2026-12-16" },
          questions: [
            {
              q: { en: "How much money did the worker lose?", hi: "मज़दूर के कितने रुपये ठगे गए?" },
              options: { en: ["₹75,000", "₹1 lakh", "₹20"], hi: ["75,000 रुपये", "1 लाख रुपये", "20 रुपये"] },
              answer: 0
            },
            {
              q: { en: "Which app did the fraudsters ask him to open?", hi: "ठगों ने उससे कौन सा ऐप खोलने को कहा?" },
              options: { en: ["Paytm", "PhonePe", "WhatsApp"], hi: ["पेटीएम", "फ़ोनपे", "व्हाट्सऐप"] },
              answer: 1
            },
            {
              q: { en: "What do you need to enter to receive money by UPI?", hi: "यूपीआई से पैसे पाने के लिए क्या डालना पड़ता है?" },
              options: { en: ["Your UPI PIN", "Your bank password", "Nothing — no PIN is needed"], hi: ["अपना यूपीआई पिन", "अपना बैंक पासवर्ड", "कुछ नहीं — पिन की ज़रूरत नहीं"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-16-d",
          unlock: "2026-12-16",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "India must beat Sri Lanka in Bengaluru today to stay in ODI series",
            hi: "वनडे सीरीज़ में बने रहने के लिए भारत को आज बेंगलुरु में श्रीलंका को हराना होगा"
          },
          body: {
            en: "India play Sri Lanka in the second one-day international today, Wednesday, at the M. Chinnaswamy Stadium in Bengaluru. The match starts at 2 pm.\n\nSri Lanka lead the three-match series 1–0. If they win today, they will take the series with one match still to play. So India must win to keep the series alive.\n\nIn the first match in Visakhapatnam, India made 340. Rohit Sharma and Virat Kohli both hit centuries, and India were 234 for 1 at one stage. But India then lost their last eight wickets for just 64 runs. Sri Lanka chased the target with six wickets in hand, led by captain Kusal Mendis and Pavan Rathnayake.\n\nIndia's middle order, including Shreyas Iyer, KL Rahul and Ishan Kishan, will be under pressure to do better. Shubman Gill is India's captain.\n\nBengaluru has short boundaries and a fast outfield, so another high-scoring game is likely. The match will be shown on Star Sports and JioHotstar.",
            hi: "भारत आज, बुधवार को बेंगलुरु के एम. चिन्नास्वामी स्टेडियम में श्रीलंका के खिलाफ़ दूसरा वनडे मैच खेलेगा। मैच दोपहर 2 बजे शुरू होगा।\n\nतीन मैचों की सीरीज़ में श्रीलंका 1–0 से आगे है। अगर वह आज जीत गया, तो एक मैच बाकी रहते ही सीरीज़ उसके नाम हो जाएगी। इसलिए सीरीज़ में बने रहने के लिए भारत को जीतना ही होगा।\n\nविशाखापत्तनम में पहले मैच में भारत ने 340 रन बनाए थे। रोहित शर्मा और विराट कोहली दोनों ने शतक लगाए, और एक समय भारत का स्कोर 1 विकेट पर 234 था। लेकिन इसके बाद भारत ने आखिरी आठ विकेट सिर्फ़ 64 रन पर गंवा दिए। कप्तान कुसल मेंडिस और पवन रत्नायके की पारियों की बदौलत श्रीलंका ने छह विकेट बाकी रहते लक्ष्य हासिल कर लिया।\n\nश्रेयस अय्यर, केएल राहुल और ईशान किशन समेत भारत के मध्य क्रम पर बेहतर खेलने का दबाव होगा। भारत के कप्तान शुभमन गिल हैं।\n\nबेंगलुरु में बाउंड्री छोटी हैं और आउटफ़ील्ड तेज़ है, इसलिए फिर से बड़े स्कोर वाला मैच होने की उम्मीद है। मैच स्टार स्पोर्ट्स और जियोहॉटस्टार पर दिखाया जाएगा।"
          },
          keyPoints: {
            en: ["Second ODI today at 2 pm in Bengaluru", "Sri Lanka lead the three-match series 1–0", "India lost eight wickets for 64 in the first match", "Middle order under pressure; Shubman Gill leads India"],
            hi: ["दूसरा वनडे आज दोपहर 2 बजे बेंगलुरु में", "तीन मैचों की सीरीज़ में श्रीलंका 1–0 से आगे", "पहले मैच में भारत ने 64 रन पर आठ विकेट गंवाए", "मध्य क्रम पर दबाव; शुभमन गिल कप्तान"]
          },
          source: { name: "IANS", url: "https://ianslive.in/2nd-odi-india-face-middle-order-examination-as-sl-look-to-seal-series-preview--20261215105711" },
          questions: [
            {
              q: { en: "Where is today's match being played?", hi: "आज का मैच कहां खेला जा रहा है?" },
              options: { en: ["Bengaluru", "Chennai", "Mumbai"], hi: ["बेंगलुरु", "चेन्नई", "मुंबई"] },
              answer: 0
            },
            {
              q: { en: "What was the series score before today's match?", hi: "आज के मैच से पहले सीरीज़ का स्कोर क्या था?" },
              options: { en: ["1–1", "Sri Lanka lead 1–0", "India lead 1–0"], hi: ["1–1", "श्रीलंका 1–0 से आगे", "भारत 1–0 से आगे"] },
              answer: 1
            },
            {
              q: { en: "Who is India's captain in this series?", hi: "इस सीरीज़ में भारत के कप्तान कौन हैं?" },
              options: { en: ["Rohit Sharma", "Virat Kohli", "Shubman Gill"], hi: ["रोहित शर्मा", "विराट कोहली", "शुभमन गिल"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-16-e",
          unlock: "2026-12-16",
          category: { en: "History", hi: "इतिहास" },
          icon: "🎖️",
          title: {
            en: "Vijay Diwas: 55 years since India's 1971 victory",
            hi: "विजय दिवस: भारत की 1971 की जीत के 55 साल"
          },
          body: {
            en: "Today, 16 December, India marks Vijay Diwas, or Victory Day. This year is the 55th anniversary of India's win in the 1971 war with Pakistan.\n\nFull-scale war began on 3 December 1971, when Pakistan carried out air strikes on India. India recognised Bangladesh as a country on 6 December.\n\nOn 16 December 1971, Pakistan's forces in the east surrendered in Dhaka. Lt Gen A. A. K. Niazi signed for Pakistan, and Lt Gen Jagjit Singh Aurora signed for the Indian and Bangladeshi forces. About 93,000 Pakistani soldiers and others laid down their arms, the largest military surrender since the Second World War. The victory led to the birth of Bangladesh, which marks the same day as its own Victory Day.\n\nOn Vijay Diwas, wreaths are laid at war memorials across the country, including the National War Memorial in New Delhi, and veterans and the families of fallen soldiers are honoured. Earlier this month, the Army's Eastern Command held a bike ride in Kolkata with 142 riders to mark the anniversary.",
            hi: "आज, 16 दिसंबर को देश विजय दिवस मना रहा है। इस साल 1971 के युद्ध में पाकिस्तान पर भारत की जीत की 55वीं वर्षगांठ है।\n\n3 दिसंबर 1971 को पाकिस्तान के भारत पर हवाई हमलों के साथ पूरा युद्ध शुरू हुआ। 6 दिसंबर को भारत ने बांग्लादेश को एक देश के रूप में मान्यता दी।\n\n16 दिसंबर 1971 को पूर्व में पाकिस्तानी सेना ने ढाका में आत्मसमर्पण किया। पाकिस्तान की ओर से लेफ़्टिनेंट जनरल ए. ए. के. नियाज़ी ने और भारतीय व बांग्लादेशी सेनाओं की ओर से लेफ़्टिनेंट जनरल जगजीत सिंह अरोड़ा ने हस्ताक्षर किए। करीब 93,000 पाकिस्तानी सैनिकों और अन्य लोगों ने हथियार डाले। यह दूसरे विश्व युद्ध के बाद का सबसे बड़ा सैन्य आत्मसमर्पण है। इसी जीत से बांग्लादेश का जन्म हुआ, जो इसी दिन अपना विजय दिवस मनाता है।\n\nविजय दिवस पर देश भर के युद्ध स्मारकों पर, जिनमें नई दिल्ली का राष्ट्रीय युद्ध स्मारक भी शामिल है, पुष्पांजलि दी जाती है और पूर्व सैनिकों व शहीदों के परिवारों का सम्मान किया जाता है। इस महीने की शुरुआत में सेना की पूर्वी कमान ने इस वर्षगांठ पर कोलकाता में 142 सवारों के साथ बाइक रैली निकाली।"
          },
          keyPoints: {
            en: ["16 December marks India's 1971 victory over Pakistan", "This year is the 55th anniversary", "About 93,000 surrendered in Dhaka, the largest since World War II", "The victory led to the birth of Bangladesh"],
            hi: ["16 दिसंबर 1971 में पाकिस्तान पर भारत की जीत का दिन", "इस साल 55वीं वर्षगांठ", "ढाका में करीब 93,000 ने आत्मसमर्पण किया, दूसरे विश्व युद्ध के बाद सबसे बड़ा", "इसी जीत से बांग्लादेश का जन्म हुआ"]
          },
          source: { name: "Vajiram & Ravi", url: "https://vajiramandravi.com/current-affairs/vijay-diwas-2026/" },
          questions: [
            {
              q: { en: "Which anniversary of the 1971 victory is marked this year?", hi: "इस साल 1971 की जीत की कौन सी वर्षगांठ है?" },
              options: { en: ["50th", "55th", "75th"], hi: ["50वीं", "55वीं", "75वीं"] },
              answer: 1
            },
            {
              q: { en: "In which city did Pakistan's forces surrender?", hi: "पाकिस्तानी सेना ने किस शहर में आत्मसमर्पण किया?" },
              options: { en: ["Dhaka", "Lahore", "Karachi"], hi: ["ढाका", "लाहौर", "कराची"] },
              answer: 0
            },
            {
              q: { en: "About how many people surrendered?", hi: "करीब कितने लोगों ने आत्मसमर्पण किया?" },
              options: { en: ["9,000", "9,30,000", "93,000"], hi: ["9,000", "9,30,000", "93,000"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-17-a",
          unlock: "2026-12-17",
          category: { en: "Politics", hi: "राजनीति" },
          icon: "🏛️",
          title: {
            en: "Chhattisgarh protest: Rahul Gandhi and BJP trade charges",
            hi: "छत्तीसगढ़ प्रदर्शन: राहुल गांधी और भाजपा में आरोप-प्रत्यारोप"
          },
          body: {
            en: "A large protest by tribal groups outside the Chhattisgarh Legislative Assembly in Raipur turned violent on Monday, 15 December. The protest was led by the Sarva Adivasi Samaj and was about the rights of tribal people.\n\nCongress leader Rahul Gandhi backed the protesters' cause. He said the BJP and the central government were weakening tribal identity and rights, and asked for laws such as PESA and the Forest Rights Act to be properly put in place. He also called the state government illegitimate.\n\nThe BJP hit back. Its spokesperson Sambit Patra said Mr Gandhi was defending an attack on the Assembly, which he called the temple of democracy. He said the tribal group's own leaders had distanced themselves from the violence, and claimed that Congress leaders were involved.\n\nState Congress chief Deepak Baij asked Chief Minister Vishnu Deo Sai and Union Home Minister Amit Shah to resign. He said only 500 police were on duty for a crowd of over 50,000. The protesters' demands include 32% reservation and rights over water, forest and land.",
            hi: "सोमवार, 15 दिसंबर को रायपुर में छत्तीसगढ़ विधानसभा के बाहर आदिवासी संगठनों का एक बड़ा प्रदर्शन हिंसक हो गया। यह प्रदर्शन सर्व आदिवासी समाज ने आदिवासियों के अधिकारों को लेकर किया था।\n\nकांग्रेस नेता राहुल गांधी ने प्रदर्शनकारियों की मांगों का समर्थन किया। उन्होंने कहा कि भाजपा और केंद्र सरकार आदिवासियों की पहचान और अधिकारों को कमज़ोर कर रही हैं, और पेसा कानून व वन अधिकार कानून जैसे कानूनों को ठीक से लागू करने की मांग की। उन्होंने राज्य सरकार को अवैध भी बताया।\n\nभाजपा ने पलटवार किया। पार्टी प्रवक्ता संबित पात्रा ने कहा कि राहुल गांधी विधानसभा पर हुए हमले को सही ठहरा रहे हैं, जिसे उन्होंने लोकतंत्र का मंदिर बताया। उन्होंने कहा कि सर्व आदिवासी समाज के नेताओं ने खुद को हिंसा से अलग कर लिया है, और दावा किया कि इसमें कांग्रेस नेता शामिल थे।\n\nप्रदेश कांग्रेस अध्यक्ष दीपक बैज ने मुख्यमंत्री विष्णु देव साय और केंद्रीय गृह मंत्री अमित शाह से इस्तीफ़ा मांगा। उन्होंने कहा कि 50,000 से ज़्यादा की भीड़ के लिए सिर्फ़ 500 पुलिसकर्मी तैनात थे। प्रदर्शनकारियों की मांगों में 32% आरक्षण और जल, जंगल, ज़मीन पर अधिकार शामिल हैं।"
          },
          keyPoints: {
            en: ["A tribal groups' protest outside the Chhattisgarh Assembly in Raipur turned violent", "Rahul Gandhi backed the cause and accused the BJP of weakening tribal rights", "BJP's Sambit Patra said Congress was defending an attack on the Assembly", "State Congress asked the Chief Minister and Amit Shah to resign"],
            hi: ["रायपुर में छत्तीसगढ़ विधानसभा के बाहर आदिवासी संगठनों का प्रदर्शन हिंसक हुआ", "राहुल गांधी ने समर्थन किया और भाजपा पर आदिवासी अधिकार कमज़ोर करने का आरोप लगाया", "भाजपा के संबित पात्रा ने कहा कि कांग्रेस विधानसभा पर हमले को सही ठहरा रही है", "प्रदेश कांग्रेस ने मुख्यमंत्री और अमित शाह से इस्तीफ़ा मांगा"]
          },
          source: { name: "ANI via MENAFN", url: "https://menafn.com/1112126718/Rahul-Gandhi-And-BJP-Clash-Over-Violent-Chhattisgarh-Adivasi-Protest" },
          questions: [
            {
              q: { en: "In which city was the protest held?", hi: "प्रदर्शन किस शहर में हुआ?" },
              options: { en: ["Bhopal", "Raipur", "Ranchi"], hi: ["भोपाल", "रायपुर", "रांची"] },
              answer: 1
            },
            {
              q: { en: "Which group led the protest?", hi: "प्रदर्शन किस संगठन ने किया?" },
              options: { en: ["Sarva Adivasi Samaj", "Samyukt Kisan Morcha", "Bharatiya Mazdoor Sangh"], hi: ["सर्व आदिवासी समाज", "संयुक्त किसान मोर्चा", "भारतीय मज़दूर संघ"] },
              answer: 0
            },
            {
              q: { en: "How many police were on duty, according to the state Congress chief?", hi: "प्रदेश कांग्रेस अध्यक्ष के अनुसार कितने पुलिसकर्मी तैनात थे?" },
              options: { en: ["50", "5,000", "500"], hi: ["50", "5,000", "500"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-17-b",
          unlock: "2026-12-17",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "📉",
          title: {
            en: "Sensex falls 922 points; rupee slips to 92.11 a dollar",
            hi: "सेंसेक्स 922 अंक गिरा; रुपया 92.11 प्रति डॉलर पर"
          },
          body: {
            en: "Indian share markets had a bad day on Wednesday, 16 December. The Sensex fell 922 points to close at 83,537, and the Nifty lost 234 points to end at 25,666. It was the second day in a row of losses.\n\nMarket experts linked the fall to worries around the world. Technology shares were sold off globally, prices are still rising in many countries, and investors expect big central banks to keep money tight. In India, banking and IT shares were hit hardest. HCL Technologies, SBI, Infosys, TCS and Reliance were among the biggest losers, while Sun Pharma, Tata Steel and HDFC Bank gained.\n\nThe rupee also weakened. It lost 12 paise to close at 92.11 against the US dollar, a day after reaching its strongest level in nine months. Costlier crude oil, with Brent near 84 dollars a barrel, added to the pressure, since India buys most of its oil from abroad.\n\nAnalysts said the market mood may stay cautious in the short term.",
            hi: "बुधवार, 16 दिसंबर को भारतीय शेयर बाज़ार के लिए दिन खराब रहा। सेंसेक्स 922 अंक गिरकर 83,537 पर और निफ़्टी 234 अंक गिरकर 25,666 पर बंद हुआ। यह लगातार दूसरे दिन की गिरावट थी।\n\nबाज़ार के जानकारों ने इसे दुनिया भर की चिंताओं से जोड़ा। विदेशों में टेक्नोलॉजी कंपनियों के शेयर बिके, कई देशों में महंगाई अब भी बढ़ रही है, और निवेशकों को उम्मीद है कि बड़े केंद्रीय बैंक पैसे पर सख़्ती बनाए रखेंगे। भारत में बैंकिंग और आईटी शेयरों पर सबसे ज़्यादा मार पड़ी। एचसीएल टेक्नोलॉजीज़, एसबीआई, इंफ़ोसिस, टीसीएस और रिलायंस सबसे ज़्यादा गिरने वालों में थे, जबकि सन फ़ार्मा, टाटा स्टील और एचडीएफ़सी बैंक के शेयर चढ़े।\n\nरुपया भी कमज़ोर हुआ। यह 12 पैसे गिरकर डॉलर के मुकाबले 92.11 पर बंद हुआ, जबकि एक दिन पहले ही यह नौ महीने के सबसे मज़बूत स्तर पर पहुंचा था। कच्चे तेल के महंगे होने से भी दबाव बढ़ा। ब्रेंट तेल करीब 84 डॉलर प्रति बैरल रहा, और भारत अपना ज़्यादातर तेल विदेश से खरीदता है।\n\nविश्लेषकों का कहना है कि थोड़े समय तक बाज़ार का मिज़ाज सतर्क रह सकता है।"
          },
          keyPoints: {
            en: ["Sensex fell 922 points to 83,537; Nifty fell 234 points to 25,666", "Global worries hit banking and IT shares hardest", "The rupee fell 12 paise to 92.11 against the dollar", "Costlier crude oil added to the pressure"],
            hi: ["सेंसेक्स 922 अंक गिरकर 83,537 पर, निफ़्टी 234 अंक गिरकर 25,666 पर", "दुनिया भर की चिंताओं से बैंकिंग और आईटी शेयरों पर सबसे ज़्यादा मार", "रुपया 12 पैसे गिरकर डॉलर के मुकाबले 92.11 पर", "महंगे कच्चे तेल से भी दबाव बढ़ा"]
          },
          source: { name: "Business Today", url: "https://www.businesstoday.in/markets/stocks/story/bt-closing-bell-sensex-plunges-over-900-pts-factors-behind-the-market-crash-573748-2026-12-16" },
          questions: [
            {
              q: { en: "By how many points did the Sensex fall?", hi: "सेंसेक्स कितने अंक गिरा?" },
              options: { en: ["522", "922", "1,922"], hi: ["522", "922", "1,922"] },
              answer: 1
            },
            {
              q: { en: "Where did the rupee close against the dollar?", hi: "डॉलर के मुकाबले रुपया कहां बंद हुआ?" },
              options: { en: ["92.11", "82.11", "90.11"], hi: ["92.11", "82.11", "90.11"] },
              answer: 0
            },
            {
              q: { en: "Which shares were hit hardest?", hi: "किन शेयरों पर सबसे ज़्यादा मार पड़ी?" },
              options: { en: ["Pharma and steel", "Auto and cement", "Banking and IT"], hi: ["फ़ार्मा और स्टील", "ऑटो और सीमेंट", "बैंकिंग और आईटी"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-17-c",
          unlock: "2026-12-17",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "🌫️",
          title: {
            en: "Some roadways buses running in Ambala fog without fog lights",
            hi: "अंबाला: कोहरे में बिना फ़ॉग लाइट के दौड़ रहीं कुछ रोडवेज़ बसें"
          },
          body: {
            en: "Dense fog has made it hard to see on the roads in recent days, and some Haryana Roadways buses are running on highways without fog lights. This raises the risk of accidents.\n\nA check at the Ambala Cantt bus stand found fog lights missing on several buses, both AC and ordinary. They included an AC bus of the Faridabad depot on a route through Solan and Shimla, and AC buses on the Shimla–Faridabad and Gurugram–Shimla routes. An ordinary bus on the Gurugram–Chandigarh route had none either.\n\nBuses leave this stand for towns across Haryana and for Punjab, Chandigarh, Himachal, Jammu, Delhi, Uttar Pradesh and Uttarakhand. More than 10,000 passengers travel from it every day.\n\nThe chief inspector at the stand admitted that some buses do not have fog lights. Drivers have been told to get the lights fitted, and the general manager has been informed.",
            hi: "पिछले दिनों घने कोहरे से सड़कों पर देखना मुश्किल हो गया है, और हरियाणा रोडवेज़ की कुछ बसें बिना फ़ॉग लाइट के हाईवे पर चल रही हैं। इससे हादसों का खतरा बढ़ जाता है।\n\nअंबाला कैंट बस स्टैंड पर जांच में कई बसों में फ़ॉग लाइट नहीं मिलीं, एसी और साधारण दोनों तरह की बसों में। इनमें फ़रीदाबाद डिपो की एक एसी बस थी जो सोलन और शिमला होकर जाती है, और शिमला–फ़रीदाबाद व गुरुग्राम–शिमला रूट की एसी बसें भी थीं। गुरुग्राम–चंडीगढ़ रूट की एक साधारण बस में भी फ़ॉग लाइट नहीं थी।\n\nइस बस स्टैंड से हरियाणा के कई शहरों के अलावा पंजाब, चंडीगढ़, हिमाचल, जम्मू, दिल्ली, उत्तर प्रदेश और उत्तराखंड के लिए बसें जाती हैं। यहां से रोज़ 10,000 से ज़्यादा यात्री सफ़र करते हैं।\n\nबस स्टैंड के मुख्य निरीक्षक ने माना कि कुछ बसों में फ़ॉग लाइट नहीं हैं। चालकों को लाइट लगवाने के निर्देश दिए गए हैं और महाप्रबंधक को भी जानकारी दे दी गई है।"
          },
          keyPoints: {
            en: ["Some roadways buses are running in dense fog without fog lights", "A check at the Ambala Cantt bus stand found both AC and ordinary buses without them", "More than 10,000 passengers travel from the stand every day", "Drivers have been told to get fog lights fitted"],
            hi: ["कुछ रोडवेज़ बसें घने कोहरे में बिना फ़ॉग लाइट के चल रही हैं", "अंबाला कैंट बस स्टैंड पर जांच में एसी और साधारण दोनों बसों में लाइट नहीं मिलीं", "इस स्टैंड से रोज़ 10,000 से ज़्यादा यात्री सफ़र करते हैं", "चालकों को फ़ॉग लाइट लगवाने के निर्देश दिए गए"]
          },
          source: { name: "Amar Ujala", url: "https://amarujala.com/haryana/ambala/roadways-buses-plying-on-the-highway-in-the-fog-without-fog-lights-ambala-news-c-36-1-sknl1003-174177-2026-12-17" },
          questions: [
            {
              q: { en: "At which bus stand was the check done?", hi: "जांच किस बस स्टैंड पर हुई?" },
              options: { en: ["Ambala City", "Ambala Cantt", "Panchkula"], hi: ["अंबाला सिटी", "अंबाला कैंट", "पंचकूला"] },
              answer: 1
            },
            {
              q: { en: "About how many passengers travel from the stand each day?", hi: "इस स्टैंड से रोज़ करीब कितने यात्री सफ़र करते हैं?" },
              options: { en: ["More than 1,000", "More than 1 lakh", "More than 10,000"], hi: ["1,000 से ज़्यादा", "1 लाख से ज़्यादा", "10,000 से ज़्यादा"] },
              answer: 2
            },
            {
              q: { en: "What have drivers been told to do?", hi: "चालकों को क्या निर्देश दिया गया है?" },
              options: { en: ["Get fog lights fitted", "Stop night buses", "Drive only in daylight"], hi: ["फ़ॉग लाइट लगवाएं", "रात की बसें बंद करें", "सिर्फ़ दिन में बस चलाएं"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-17-d",
          unlock: "2026-12-17",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "Rohit's 179 helps India beat Sri Lanka by 96 runs; series level",
            hi: "रोहित के 179 रन से भारत ने श्रीलंका को 96 रन से हराया; सीरीज़ बराबर"
          },
          body: {
            en: "India bounced back in the second one-day international against Sri Lanka in Bengaluru on Wednesday, winning by 96 runs. The three-match series is now level at 1-1.\n\nRohit Sharma was the star. He hit 179 runs off 122 balls, with 11 sixes. It was his 37th ODI hundred, and his second in two matches. He and Shubman Gill, who made 52, put on 143 for the first wicket. Ishan Kishan added 64. India finished on 397 for eight in their 50 overs.\n\nSri Lanka slipped to 93 for four. Dunith Wellalage (94) and Wanindu Hasaranga (58) then added 142 for the seventh wicket, a Sri Lankan record, but the team was all out for 301 in under 40 overs. Mohammed Siraj took three wickets.\n\nSri Lanka won the first match on Sunday. The deciding match will be played in Ahmedabad on 19 December.",
            hi: "बुधवार को बेंगलुरु में दूसरे वनडे में भारत ने श्रीलंका को 96 रन से हराकर ज़ोरदार वापसी की। तीन मैचों की सीरीज़ अब 1-1 से बराबर है।\n\nरोहित शर्मा मैच के हीरो रहे। उन्होंने 122 गेंदों पर 179 रन बनाए, जिसमें 11 छक्के शामिल थे। यह उनका 37वां वनडे शतक था और लगातार दो मैचों में दूसरा। उन्होंने शुभमन गिल (52) के साथ पहले विकेट के लिए 143 रन जोड़े। ईशान किशन ने 64 रन बनाए। भारत ने 50 ओवर में 8 विकेट पर 397 रन बनाए।\n\nश्रीलंका का स्कोर 4 विकेट पर 93 रन हो गया था। फिर दुनिथ वेल्लालागे (94) और वानिंदु हसरंगा (58) ने सातवें विकेट के लिए 142 रन जोड़े, जो श्रीलंका का रिकॉर्ड है, लेकिन पूरी टीम 40 ओवर से पहले 301 रन पर आउट हो गई। मोहम्मद सिराज ने तीन विकेट लिए।\n\nपहला मैच रविवार को श्रीलंका ने जीता था। निर्णायक मैच 19 दिसंबर को अहमदाबाद में खेला जाएगा।"
          },
          keyPoints: {
            en: ["India beat Sri Lanka by 96 runs in Bengaluru; series level 1-1", "Rohit Sharma hit 179 off 122 balls, with 11 sixes", "India made 397 for eight; Sri Lanka were all out for 301", "The decider is in Ahmedabad on 19 December"],
            hi: ["बेंगलुरु में भारत ने श्रीलंका को 96 रन से हराया; सीरीज़ 1-1 से बराबर", "रोहित शर्मा ने 122 गेंदों पर 11 छक्कों के साथ 179 रन बनाए", "भारत ने 8 विकेट पर 397 रन बनाए; श्रीलंका 301 पर आउट", "निर्णायक मैच 19 दिसंबर को अहमदाबाद में"]
          },
          source: { name: "Deccan Herald", url: "https://www.deccanherald.com/sports/cricket/rohit-sharmas-majestic-179-helps-india-level-odi-series-with-96-run-win-over-sri-lanka-4257101" },
          questions: [
            {
              q: { en: "How many runs did Rohit Sharma score?", hi: "रोहित शर्मा ने कितने रन बनाए?" },
              options: { en: ["179", "197", "117"], hi: ["179", "197", "117"] },
              answer: 0
            },
            {
              q: { en: "By how many runs did India win?", hi: "भारत कितने रन से जीता?" },
              options: { en: ["69 runs", "96 runs", "9 runs"], hi: ["69 रन", "96 रन", "9 रन"] },
              answer: 1
            },
            {
              q: { en: "Where will the deciding match be played?", hi: "निर्णायक मैच कहां खेला जाएगा?" },
              options: { en: ["Mumbai", "Kolkata", "Ahmedabad"], hi: ["मुंबई", "कोलकाता", "अहमदाबाद"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-17-e",
          unlock: "2026-12-17",
          category: { en: "Festivals", hi: "त्योहार" },
          icon: "☀️",
          title: {
            en: "Kharmas begins: no weddings until mid-January",
            hi: "खरमास शुरू: मध्य जनवरी तक नहीं होंगी शादियां"
          },
          body: {
            en: "Kharmas began on Wednesday, 16 December, when the Sun moved into the sign of Sagittarius (Dhanu). This day is also called Dhanu Sankranti. Kharmas lasts about a month and ends on 14 January 2027, when the Sun moves into Capricorn (Makar). Makar Sankranti will be celebrated on 15 January.\n\nIn many Hindu families, weddings are not held during Kharmas. Engagements, housewarming (griha pravesh), the mundan ceremony and other big family rites are also usually put off until it ends.\n\nThe belief is linked to the planet Jupiter (Guru), which is tied to marriage and new beginnings. Sagittarius is one of Jupiter's signs, and its good influence is thought to be weak while the Sun is there.\n\nKharmas is not a sad time, though. It is seen as a good month for prayer. People worship the Sun and Lord Vishnu, visit temples, read scriptures, chant mantras and give food and clothes to those in need. Customs differ from region to region and family to family.",
            hi: "बुधवार, 16 दिसंबर को सूर्य के धनु राशि में प्रवेश के साथ खरमास शुरू हो गया। इस दिन को धनु संक्रांति भी कहते हैं। खरमास करीब एक महीने चलता है और 14 जनवरी 2027 को खत्म होगा, जब सूर्य मकर राशि में जाएगा। मकर संक्रांति 15 जनवरी को मनाई जाएगी।\n\nकई हिंदू परिवारों में खरमास के दौरान शादियां नहीं होतीं। सगाई, गृह प्रवेश, मुंडन और दूसरे बड़े पारिवारिक संस्कार भी आमतौर पर इसके खत्म होने तक टाल दिए जाते हैं।\n\nयह मान्यता बृहस्पति (गुरु) ग्रह से जुड़ी है, जिसे विवाह और शुभ शुरुआत से जोड़ा जाता है। धनु बृहस्पति की राशि है, और माना जाता है कि सूर्य के वहां रहने पर इसका शुभ असर कमज़ोर रहता है।\n\nफिर भी खरमास दुख का समय नहीं है। इसे पूजा-पाठ का अच्छा महीना माना जाता है। लोग सूर्य देव और भगवान विष्णु की पूजा करते हैं, मंदिर जाते हैं, धर्मग्रंथ पढ़ते हैं, मंत्र जपते हैं और ज़रूरतमंदों को अन्न और कपड़े दान करते हैं। रीति-रिवाज हर क्षेत्र और परिवार में अलग-अलग होते हैं।"
          },
          keyPoints: {
            en: ["Kharmas began on 16 December as the Sun entered Sagittarius", "It ends on 14 January 2027; Makar Sankranti is on 15 January", "Weddings, griha pravesh and mundan are usually put off", "It is seen as a good month for prayer and charity"],
            hi: ["16 दिसंबर को सूर्य के धनु राशि में जाने के साथ खरमास शुरू हुआ", "यह 14 जनवरी 2027 को खत्म होगा; मकर संक्रांति 15 जनवरी को", "शादी, गृह प्रवेश और मुंडन आमतौर पर टाले जाते हैं", "इसे पूजा-पाठ और दान का अच्छा महीना माना जाता है"]
          },
          source: { name: "Free Press Journal", url: "https://www.freepressjournal.in/lifestyle/kharmas-2026-date-why-are-hindu-weddings-avoided-for-nearly-a-month-from-december-16" },
          questions: [
            {
              q: { en: "Which sign does the Sun enter when Kharmas begins?", hi: "खरमास शुरू होने पर सूर्य किस राशि में जाता है?" },
              options: { en: ["Capricorn (Makar)", "Sagittarius (Dhanu)", "Aries (Mesh)"], hi: ["मकर", "धनु", "मेष"] },
              answer: 1
            },
            {
              q: { en: "What is usually not held during Kharmas?", hi: "खरमास में आमतौर पर क्या नहीं होता?" },
              options: { en: ["Weddings", "Temple visits", "Charity"], hi: ["शादियां", "मंदिर जाना", "दान"] },
              answer: 0
            },
            {
              q: { en: "When does Kharmas end?", hi: "खरमास कब खत्म होगा?" },
              options: { en: ["31 December 2026", "26 January 2027", "14 January 2027"], hi: ["31 दिसंबर 2026", "26 जनवरी 2027", "14 जनवरी 2027"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-18-a",
          unlock: "2026-12-18",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "🤝",
          title: {
            en: "India and the European Union sign a free trade deal",
            hi: "भारत और यूरोपीय संघ ने मुक्त व्यापार समझौते पर हस्ताक्षर किए"
          },
          body: {
            en: "India and the European Union signed a free trade agreement in Brussels on Wednesday, 16 December. Commerce Minister Piyush Goyal and EU Trade Commissioner Maros Sefcovic signed it, with Prime Minister Narendra Modi and EU leaders Ursula von der Leyen and Antonio Costa present. Talks on the deal first began in 2007.\n\nUnder the deal, the EU will remove or cut duties on nearly all Indian goods. Textiles, clothes, leather, shoes and gems should become easier to sell in Europe, which may help jobs in these industries.\n\nIndia will cut duties on most European goods too. Duty on European cars will fall from up to 110% to 10%, but only for 2.5 lakh cars a year. Duty on wine will drop from 150% to 20–30%, and olive oil will become duty-free. India has kept protection for dairy products such as cheese, and for cereals.\n\nPrices will not change straight away. The European Parliament must first approve the deal. Officials expect it to come into force by the middle of 2027, and some duty cuts will be brought in step by step over several years.",
            hi: "भारत और यूरोपीय संघ (ईयू) ने बुधवार, 16 दिसंबर को ब्रसेल्स में मुक्त व्यापार समझौते पर हस्ताक्षर किए। वाणिज्य मंत्री पीयूष गोयल और ईयू के व्यापार आयुक्त मारोश शेफचोविच ने इस पर दस्तख़त किए। इस मौके पर प्रधानमंत्री नरेंद्र मोदी और ईयू के नेता उर्सुला वॉन डेर लेयेन और एंटोनियो कोस्टा मौजूद थे। इस समझौते पर बातचीत पहली बार 2007 में शुरू हुई थी।\n\nसमझौते के तहत ईयू लगभग सभी भारतीय सामानों पर शुल्क हटाएगा या घटाएगा। कपड़ा, सिले-सिलाए कपड़े, चमड़ा, जूते और रत्न यूरोप में बेचना आसान होगा, जिससे इन उद्योगों में रोज़गार बढ़ सकता है।\n\nभारत भी ज़्यादातर यूरोपीय सामानों पर शुल्क घटाएगा। यूरोपीय कारों पर शुल्क 110% तक से घटकर 10% होगा, लेकिन सिर्फ़ साल में 2.5 लाख कारों के लिए। वाइन पर शुल्क 150% से घटकर 20–30% होगा और जैतून का तेल शुल्क-मुक्त हो जाएगा। भारत ने पनीर-चीज़ जैसे डेयरी उत्पादों और अनाज को सुरक्षा दी है।\n\nदाम तुरंत नहीं बदलेंगे। पहले यूरोपीय संसद को समझौते को मंज़ूरी देनी होगी। अधिकारियों को उम्मीद है कि यह 2027 के मध्य तक लागू हो जाएगा, और कुछ शुल्क कटौतियां कई सालों में धीरे-धीरे लागू होंगी।"
          },
          keyPoints: {
            en: ["Signed in Brussels on 16 December; talks began in 2007", "EU to remove or cut duties on nearly all Indian goods", "Car duty to fall to 10% for 2.5 lakh cars a year; wine to 20–30%", "Dairy and cereals protected; deal expected in force by mid-2027"],
            hi: ["16 दिसंबर को ब्रसेल्स में हस्ताक्षर; बातचीत 2007 में शुरू हुई थी", "ईयू लगभग सभी भारतीय सामानों पर शुल्क हटाएगा या घटाएगा", "साल में 2.5 लाख कारों पर शुल्क 10%; वाइन पर 20–30%", "डेयरी और अनाज सुरक्षित; 2027 के मध्य तक लागू होने की उम्मीद"]
          },
          source: { name: "Gujarat Samachar", url: "https://english.gujaratsamachar.com/news/national/india-eu-trade-deal-signed-cheaper-european-cars-wine-and-chocolates-coming-but-not-immediately-29890293013" },
          questions: [
            {
              q: { en: "Where was the India–EU trade deal signed?", hi: "भारत–ईयू व्यापार समझौते पर कहां हस्ताक्षर हुए?" },
              options: { en: ["New Delhi", "Brussels", "Geneva"], hi: ["नई दिल्ली", "ब्रसेल्स", "जिनेवा"] },
              answer: 1
            },
            {
              q: { en: "Duty on European cars will fall to what level (for up to 2.5 lakh cars a year)?", hi: "यूरोपीय कारों पर शुल्क घटकर कितना होगा (साल में 2.5 लाख कारों तक)?" },
              options: { en: ["10%", "50%", "110%"], hi: ["10%", "50%", "110%"] },
              answer: 0
            },
            {
              q: { en: "Which products has India kept protected in the deal?", hi: "समझौते में भारत ने किन उत्पादों को सुरक्षा दी है?" },
              options: { en: ["Wine", "Olive oil", "Dairy products such as cheese"], hi: ["वाइन", "जैतून का तेल", "पनीर-चीज़ जैसे डेयरी उत्पाद"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-18-b",
          unlock: "2026-12-18",
          category: { en: "Politics", hi: "राजनीति" },
          icon: "🗳️",
          title: {
            en: "UP campaign heats up: Congress rally in Saharanpur, BJP hits back",
            hi: "यूपी में चुनावी माहौल गरम: सहारनपुर में कांग्रेस की रैली, भाजपा का पलटवार"
          },
          body: {
            en: "Uttar Pradesh votes for a new state Assembly early next year, and the campaign is getting louder.\n\nOn Thursday, 17 December, Congress leaders Rahul Gandhi and Priyanka Gandhi Vadra spoke at a rally in Saharanpur. Rahul Gandhi, Leader of the Opposition in the Lok Sabha, said his fight was against fear and injustice. He said the proposed trade deal with the US could hurt farmers, small traders and young people. He also raised paper leaks and fertiliser shortages. Priyanka Gandhi said demonetisation and GST had hurt small businesses.\n\nThe BJP hit back. Its national spokesperson Pradeep Bhandari shared a poster mocking Rahul Gandhi and Samajwadi Party chief Akhilesh Yadav as 'two brothers' who bring ruin. He said the Congress and the SP lost badly when they fought together in 2017, and that the people of UP would reject them again.\n\nThe Congress and the SP want to fight the election together, but their seat-sharing talks are not yet complete. Meanwhile, Mayawati's BSP has released its second list, naming candidates for 25 more seats.",
            hi: "उत्तर प्रदेश में अगले साल की शुरुआत में विधानसभा चुनाव होने हैं, और प्रचार तेज़ हो रहा है।\n\nगुरुवार, 17 दिसंबर को कांग्रेस नेता राहुल गांधी और प्रियंका गांधी वाड्रा ने सहारनपुर में एक रैली की। लोकसभा में विपक्ष के नेता राहुल गांधी ने कहा कि उनकी लड़ाई डर और अन्याय के खिलाफ़ है। उन्होंने कहा कि अमेरिका के साथ प्रस्तावित व्यापार समझौते से किसानों, छोटे व्यापारियों और युवाओं को नुकसान हो सकता है। उन्होंने पेपर लीक और खाद की कमी का मुद्दा भी उठाया। प्रियंका गांधी ने कहा कि नोटबंदी और जीएसटी से छोटे कारोबारों को चोट पहुंची।\n\nभाजपा ने पलटवार किया। पार्टी के राष्ट्रीय प्रवक्ता प्रदीप भंडारी ने एक पोस्टर साझा किया, जिसमें राहुल गांधी और समाजवादी पार्टी प्रमुख अखिलेश यादव को 'दो भाई' कहकर तबाही लाने वाला बताया गया। उन्होंने कहा कि 2017 में साथ लड़ने पर कांग्रेस और सपा बुरी तरह हारी थीं, और यूपी की जनता उन्हें फिर नकार देगी।\n\nकांग्रेस और सपा मिलकर चुनाव लड़ना चाहती हैं, लेकिन सीटों के बंटवारे पर बातचीत अभी पूरी नहीं हुई है। इस बीच मायावती की बसपा ने अपनी दूसरी सूची जारी कर 25 और सीटों के उम्मीदवार घोषित किए हैं।"
          },
          keyPoints: {
            en: ["Rahul and Priyanka Gandhi held a rally in Saharanpur on 17 December", "Rahul Gandhi said the US trade deal could hurt farmers and traders", "BJP said Congress and SP lost together in 2017 and will lose again", "BSP named candidates for 25 more seats"],
            hi: ["17 दिसंबर को राहुल और प्रियंका गांधी ने सहारनपुर में रैली की", "राहुल गांधी ने कहा, अमेरिका से व्यापार समझौता किसानों-व्यापारियों को नुकसान पहुंचा सकता है", "भाजपा ने कहा, कांग्रेस-सपा 2017 में साथ हारीं और फिर हारेंगी", "बसपा ने 25 और सीटों पर उम्मीदवार घोषित किए"]
          },
          source: { name: "Free Press Journal", url: "https://www.freepressjournal.in/uttar-pradesh/my-fight-is-against-fear-rahul-gandhi-targets-bjp-at-saharanpur-rally-ahead-of-up-assembly-elections-2027-video" },
          questions: [
            {
              q: { en: "Where did Rahul and Priyanka Gandhi hold their rally?", hi: "राहुल और प्रियंका गांधी ने रैली कहां की?" },
              options: { en: ["Mathura", "Lucknow", "Saharanpur"], hi: ["मथुरा", "लखनऊ", "सहारनपुर"] },
              answer: 2
            },
            {
              q: { en: "Which deal did Rahul Gandhi say could hurt farmers?", hi: "राहुल गांधी ने किस समझौते से किसानों को नुकसान की बात कही?" },
              options: { en: ["The trade deal with the US", "The trade deal with the EU", "The trade deal with Canada"], hi: ["अमेरिका के साथ व्यापार समझौता", "ईयू के साथ व्यापार समझौता", "कनाडा के साथ व्यापार समझौता"] },
              answer: 0
            },
            {
              q: { en: "In which year did the Congress and SP fight the UP election together?", hi: "कांग्रेस और सपा ने किस साल यूपी चुनाव साथ लड़ा था?" },
              options: { en: ["2012", "2017", "2022"], hi: ["2012", "2017", "2022"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-18-c",
          unlock: "2026-12-18",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "💡",
          title: {
            en: "200 self-switching LED street lights for Ambala Cantt roads",
            hi: "अंबाला छावनी की सड़कों पर लगेंगी 200 अपने-आप जलने-बुझने वाली एलईडी लाइटें"
          },
          body: {
            en: "Roads in Ambala Cantonment will soon be brighter at night. The Cantonment Board is buying 200 new LED street lights, each of 90 watts.\n\nThe lights will switch themselves on and off. Each lamp will have a small light sensor. When there is enough daylight, the lamp turns off, and when it gets dark, it turns on. Nobody will need to go round switching them by hand.\n\nThe lights are being bought through the government's online market, the GeM portal. The order covers supplying the lights, putting them up, testing them and starting them.\n\nSeven companies applied. On 19 November, three were found to meet the technical rules and moved on to the price stage. The other four were given a chance to upload missing papers, but none of them sent all the certificates needed. The purchase is now in its final stage, and the contract will go to the firm with the lowest price.\n\nThe new lamps will light up public roads and other places across the Cantonment area.",
            hi: "अंबाला छावनी की सड़कें जल्द ही रात में ज़्यादा रोशन होंगी। छावनी बोर्ड 90-90 वॉट की 200 नई एलईडी स्ट्रीट लाइटें खरीद रहा है।\n\nये लाइटें अपने-आप जलेंगी और बुझेंगी। हर लैंप में रोशनी पहचानने वाला एक छोटा सेंसर होगा। दिन में पर्याप्त उजाला होने पर लैंप बंद हो जाएगा और अंधेरा होते ही जल उठेगा। इन्हें हाथ से चालू-बंद करने के लिए किसी को घूमना नहीं पड़ेगा।\n\nये लाइटें सरकार के ऑनलाइन बाज़ार, जेम (GeM) पोर्टल से खरीदी जा रही हैं। ऑर्डर में लाइटों की सप्लाई, उन्हें लगाना, जांचना और चालू करना शामिल है।\n\nसात कंपनियों ने आवेदन किया था। 19 नवंबर को तीन कंपनियां तकनीकी शर्तों पर खरी उतरीं और कीमत वाले चरण में पहुंचीं। बाकी चार को छूटे कागज़ अपलोड करने का मौका दिया गया, लेकिन किसी ने भी सारे ज़रूरी प्रमाणपत्र नहीं भेजे। खरीद अब आखिरी चरण में है और ठेका सबसे कम कीमत देने वाली कंपनी को मिलेगा।\n\nनए लैंप छावनी क्षेत्र की सार्वजनिक सड़कों और दूसरी जगहों को रोशन करेंगे।"
          },
          keyPoints: {
            en: ["Cantonment Board buying 200 LED street lights of 90 watts", "A light sensor switches each lamp on at dark and off by day", "Bought through the government's GeM portal", "Three of seven firms qualified; lowest bidder will get the contract"],
            hi: ["छावनी बोर्ड 90 वॉट की 200 एलईडी स्ट्रीट लाइटें खरीद रहा है", "सेंसर अंधेरे में लैंप जलाएगा और दिन में बुझाएगा", "खरीद सरकार के जेम पोर्टल से", "सात में से तीन कंपनियां योग्य; सबसे कम बोली वाली को ठेका"]
          },
          source: { name: "Amar Ujala", url: "https://www.amarujala.com/haryana/ambala/cantonment-roads-will-be-illuminated-by-200-automatic-90-watt-led-lights-ambala-news-c-36-1-amb1001-174208-2026-12-18" },
          questions: [
            {
              q: { en: "How many new LED street lights is the Cantonment Board buying?", hi: "छावनी बोर्ड कितनी नई एलईडी स्ट्रीट लाइटें खरीद रहा है?" },
              options: { en: ["100", "200", "500"], hi: ["100", "200", "500"] },
              answer: 1
            },
            {
              q: { en: "What will switch the lamps on and off?", hi: "लैंप को कौन चालू-बंद करेगा?" },
              options: { en: ["A light sensor in each lamp", "A timer clock", "A worker on rounds"], hi: ["हर लैंप में लगा रोशनी सेंसर", "एक टाइमर घड़ी", "घूमकर आने वाला कर्मचारी"] },
              answer: 0
            },
            {
              q: { en: "Which company will get the contract?", hi: "ठेका किस कंपनी को मिलेगा?" },
              options: { en: ["The oldest company", "A local Ambala shop", "The firm with the lowest price"], hi: ["सबसे पुरानी कंपनी", "अंबाला की कोई स्थानीय दुकान", "सबसे कम कीमत देने वाली कंपनी"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-18-d",
          unlock: "2026-12-18",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "Pathirana sold for a record ₹28 crore at IPL auction",
            hi: "आईपीएल नीलामी में पथिराना रिकॉर्ड ₹28 करोड़ में बिके"
          },
          body: {
            en: "Sri Lankan fast bowler Matheesha Pathirana has become the most expensive player in IPL history. At the IPL 2027 auction in Goa on Wednesday, 16 December, Mumbai Indians bought him for ₹28 crore after a bidding battle with Delhi Capitals.\n\nThe old record was ₹27 crore, paid by Lucknow Super Giants for Rishabh Pant at the previous big auction.\n\nEngland fast bowler Sonny Baker went to Delhi Capitals for ₹24 crore. The biggest surprise was Siddharth Joon, a wicketkeeper-batter who has not yet played for India. Lucknow paid ₹19.75 crore for him, the highest price ever for such an uncapped player. He hit 34 sixes in the Delhi Premier League this year.\n\nEngland all-rounder Ben Stokes returns to the IPL after three years: Kolkata Knight Riders bought him for ₹14 crore. Rajasthan Royals paid ₹15 crore for Bangladesh fast bowler Nahid Rana, and Sunrisers Hyderabad paid ₹15.25 crore for Andhra Pradesh spinner B Yeswanth.\n\nThe new IPL season will be played next year.",
            hi: "श्रीलंका के तेज़ गेंदबाज़ मथीशा पथिराना आईपीएल इतिहास के सबसे महंगे खिलाड़ी बन गए हैं। बुधवार, 16 दिसंबर को गोवा में हुई आईपीएल 2027 की नीलामी में मुंबई इंडियंस ने दिल्ली कैपिटल्स से कड़ी बोली के बाद उन्हें ₹28 करोड़ में खरीदा।\n\nपिछला रिकॉर्ड ₹27 करोड़ का था, जो लखनऊ सुपर जायंट्स ने पिछली बड़ी नीलामी में ऋषभ पंत के लिए दिया था।\n\nइंग्लैंड के तेज़ गेंदबाज़ सनी बेकर को दिल्ली कैपिटल्स ने ₹24 करोड़ में लिया। सबसे बड़ा चौंकाने वाला नाम रहा सिद्धार्थ जून, एक विकेटकीपर-बल्लेबाज़ जो अभी भारत के लिए नहीं खेले हैं। लखनऊ ने उन्हें ₹19.75 करोड़ में खरीदा, जो किसी अनकैप्ड खिलाड़ी के लिए अब तक की सबसे ऊंची कीमत है। उन्होंने इस साल दिल्ली प्रीमियर लीग में 34 छक्के लगाए।\n\nइंग्लैंड के ऑलराउंडर बेन स्टोक्स तीन साल बाद आईपीएल में लौट रहे हैं: कोलकाता नाइट राइडर्स ने उन्हें ₹14 करोड़ में खरीदा। राजस्थान रॉयल्स ने बांग्लादेश के तेज़ गेंदबाज़ नाहिद राणा को ₹15 करोड़ में और सनराइज़र्स हैदराबाद ने आंध्र प्रदेश के स्पिनर बी यशवंत को ₹15.25 करोड़ में लिया।\n\nआईपीएल का नया सीज़न अगले साल खेला जाएगा।"
          },
          keyPoints: {
            en: ["Mumbai Indians bought Matheesha Pathirana for a record ₹28 crore", "Old record: ₹27 crore for Rishabh Pant", "Uncapped Siddharth Joon went to Lucknow for ₹19.75 crore", "Ben Stokes returns, bought by Kolkata for ₹14 crore"],
            hi: ["मुंबई इंडियंस ने मथीशा पथिराना को रिकॉर्ड ₹28 करोड़ में खरीदा", "पिछला रिकॉर्ड: ऋषभ पंत के लिए ₹27 करोड़", "अनकैप्ड सिद्धार्थ जून ₹19.75 करोड़ में लखनऊ गए", "बेन स्टोक्स की वापसी, कोलकाता ने ₹14 करोड़ में खरीदा"]
          },
          source: { name: "The Tribune", url: "https://www.tribuneindia.com/news/sports/pathirana-shatters-all-time-ipl-record-at-%E2%82%B928-cr-uncapped-siddharth-joon-sparks-%E2%82%B919-75-cr-gold-rush-in-goa" },
          questions: [
            {
              q: { en: "Which team bought Matheesha Pathirana?", hi: "मथीशा पथिराना को किस टीम ने खरीदा?" },
              options: { en: ["Delhi Capitals", "Mumbai Indians", "Chennai Super Kings"], hi: ["दिल्ली कैपिटल्स", "मुंबई इंडियंस", "चेन्नई सुपर किंग्स"] },
              answer: 1
            },
            {
              q: { en: "What record price was paid for Pathirana?", hi: "पथिराना के लिए रिकॉर्ड कितनी कीमत दी गई?" },
              options: { en: ["₹19.75 crore", "₹24 crore", "₹28 crore"], hi: ["₹19.75 करोड़", "₹24 करोड़", "₹28 करोड़"] },
              answer: 2
            },
            {
              q: { en: "Where was the IPL auction held?", hi: "आईपीएल नीलामी कहां हुई?" },
              options: { en: ["Goa", "Mumbai", "Dubai"], hi: ["गोवा", "मुंबई", "दुबई"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-18-e",
          unlock: "2026-12-18",
          category: { en: "Culture & travel", hi: "संस्कृति और पर्यटन" },
          icon: "❄️",
          title: {
            en: "Kashmir gets its first snow of the winter",
            hi: "कश्मीर में सर्दी की पहली बर्फ़बारी"
          },
          body: {
            en: "Kashmir has had its first snowfall of the winter. On Wednesday, 16 December, fresh snow fell in the tourist resorts of Gulmarg and Sonamarg and in higher areas such as Mughal Road and the Zoji La pass. Light snow was also reported in parts of the plains.\n\nTourists were delighted. Visitors crowded Dal Lake in Srinagar for shikara rides, and a newly married couple said they felt lucky to see snow on their trip.\n\nIt is very cold. Gulmarg dropped to about minus 8.5 degrees at night, and Srinagar to minus 2.7 degrees.\n\nThe weather office says 17 and 18 December will be dry and cold, with more rain and snow likely on 20 and 21 December. That is when Chillai Kalan begins: the 40 harshest days of the Kashmiri winter, running from 21 December to 29 January.\n\nSnow on the mountains is also good news for water. It feeds the glaciers, streams and rivers that people depend on in summer.",
            hi: "कश्मीर में इस सर्दी की पहली बर्फ़बारी हुई है। बुधवार, 16 दिसंबर को पर्यटन स्थल गुलमर्ग और सोनमर्ग के साथ-साथ मुगल रोड और ज़ोजिला दर्रे जैसे ऊंचे इलाकों में ताज़ा बर्फ़ गिरी। मैदानी इलाकों के कुछ हिस्सों में भी हल्की बर्फ़ की खबर है।\n\nपर्यटक बहुत खुश हुए। श्रीनगर की डल झील पर शिकारे की सैर के लिए भीड़ लगी रही, और एक नवविवाहित जोड़े ने कहा कि यात्रा में बर्फ़ देखकर वे खुद को भाग्यशाली मानते हैं।\n\nठंड बहुत है। रात में गुलमर्ग का तापमान करीब शून्य से 8.5 डिग्री नीचे और श्रीनगर का शून्य से 2.7 डिग्री नीचे चला गया।\n\nमौसम विभाग के अनुसार 17 और 18 दिसंबर को मौसम सूखा और ठंडा रहेगा, और 20-21 दिसंबर को फिर बारिश और बर्फ़बारी हो सकती है। उसी समय चिल्लई कलां शुरू होता है: कश्मीरी सर्दी के सबसे कड़े 40 दिन, जो 21 दिसंबर से 29 जनवरी तक चलते हैं।\n\nपहाड़ों पर बर्फ़ पानी के लिए भी अच्छी खबर है। इससे ग्लेशियर, नाले और नदियां भरती हैं, जिन पर गर्मियों में लोग निर्भर रहते हैं।"
          },
          keyPoints: {
            en: ["First snow of winter fell on 16 December", "Gulmarg, Sonamarg and higher areas got fresh snow", "Gulmarg fell to about minus 8.5 degrees at night", "Chillai Kalan, the 40 harshest days, runs 21 December to 29 January"],
            hi: ["16 दिसंबर को सर्दी की पहली बर्फ़ गिरी", "गुलमर्ग, सोनमर्ग और ऊंचे इलाकों में ताज़ा बर्फ़बारी", "रात में गुलमर्ग का पारा करीब शून्य से 8.5 डिग्री नीचे", "चिल्लई कलां, सबसे कड़े 40 दिन, 21 दिसंबर से 29 जनवरी तक"]
          },
          source: { name: "Rising Kashmir", url: "https://risingkashmir.com/top-stories/kashmir-plains-receive-seasons-first-snowfall-12916573" },
          questions: [
            {
              q: { en: "Which tourist resort got fresh snow?", hi: "किस पर्यटन स्थल पर ताज़ा बर्फ़ गिरी?" },
              options: { en: ["Shimla", "Gulmarg", "Ooty"], hi: ["शिमला", "गुलमर्ग", "ऊटी"] },
              answer: 1
            },
            {
              q: { en: "What is Chillai Kalan?", hi: "चिल्लई कलां क्या है?" },
              options: { en: ["A Kashmiri food festival", "A boat race on Dal Lake", "The 40 harshest days of winter"], hi: ["एक कश्मीरी खान-पान उत्सव", "डल झील पर नाव दौड़", "सर्दी के सबसे कड़े 40 दिन"] },
              answer: 2
            },
            {
              q: { en: "When does Chillai Kalan begin?", hi: "चिल्लई कलां कब शुरू होता है?" },
              options: { en: ["21 December", "1 January", "29 January"], hi: ["21 दिसंबर", "1 जनवरी", "29 जनवरी"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-19-a",
          unlock: "2026-12-19",
          category: { en: "National", hi: "देश" },
          icon: "⛏️",
          title: {
            en: "Bengal mine blast: 36 dead; Centre orders safety check of all mines",
            hi: "बंगाल खदान विस्फोट: 36 की मौत, केंद्र ने सभी खदानों की सुरक्षा जाँच का आदेश दिया"
          },
          body: {
            en: "The number of miners killed in the Chinakuri coal mine explosion near Asansol in West Bengal has risen to 36. Rescuers found 18 more bodies on Thursday. At least 26 workers are still missing.\n\nThe blast happened on 13 December and damaged the mine's air system. Rescue teams still have about 720 metres of tunnel to cover, and the air there is full of poisonous gases. Five rescuers have been taken to hospital.\n\nUnion Coal Minister G. Kishan Reddy said the Centre will carry out a safety audit of every coal mine in the country, both government and private, along with the states and mine safety experts. He promised strict action once the rescue is over.\n\nWest Bengal Chief Minister Suvendu Adhikari announced ₹99 lakh for each dead worker's family, a government job for one family member, free schooling for the children and lifelong medical care. Police have arrested three people, including the mine manager.",
            hi: "पश्चिम बंगाल में आसनसोल के पास चिनाकुड़ी कोयला खदान में हुए विस्फोट में मरने वालों की संख्या बढ़कर 36 हो गई है। गुरुवार को बचाव दल को 18 और शव मिले। कम से कम 26 मज़दूर अब भी लापता हैं।\n\nविस्फोट 13 दिसंबर को हुआ था, जिससे खदान में हवा पहुँचाने की व्यवस्था टूट गई। बचाव दल को अभी लगभग 720 मीटर सुरंग और पार करनी है, जहाँ ज़हरीली गैसें भरी हैं। पाँच बचावकर्मियों को अस्पताल ले जाना पड़ा है।\n\nकेंद्रीय कोयला मंत्री जी. किशन रेड्डी ने कहा कि केंद्र राज्यों और खदान सुरक्षा विशेषज्ञों के साथ मिलकर देश की हर कोयला खदान की सुरक्षा जाँच करेगा, चाहे वह सरकारी हो या निजी। उन्होंने कहा कि बचाव पूरा होने के बाद दोषियों पर सख़्त कार्रवाई होगी।\n\nपश्चिम बंगाल के मुख्यमंत्री शुभेंदु अधिकारी ने हर मृत मज़दूर के परिवार को ₹99 लाख, परिवार के एक सदस्य को सरकारी नौकरी, बच्चों की मुफ़्त पढ़ाई और जीवन भर इलाज की घोषणा की। पुलिस ने खदान मैनेजर समेत तीन लोगों को गिरफ़्तार किया है।"
          },
          points: {
            en: ["Death toll 36; at least 26 still missing", "Safety audit of all coal mines, government and private", "₹99 lakh and a government job for each victim's family", "Three arrested, including the mine manager"],
            hi: ["36 की मौत, कम से कम 26 अब भी लापता", "सभी सरकारी और निजी कोयला खदानों की सुरक्षा जाँच", "हर पीड़ित परिवार को ₹99 लाख और एक सरकारी नौकरी", "खदान मैनेजर समेत तीन गिरफ़्तार"]
          },
          source: { name: "WION", url: "https://www.wionews.com/india-news/36-dead-26-missing-99-lac-compensation-promised-nationwide-mine-safety-audit-announced-as-chinakuri-rescue-remains-fraught-with-risk-1797562331250" },
          questions: [
            {
              q: { en: "How many miners have died in the Chinakuri blast so far?", hi: "चिनाकुड़ी विस्फोट में अब तक कितने मज़दूरों की मौत हुई है?" },
              options: { en: ["18", "26", "36"], hi: ["18", "26", "36"] },
              answer: 2
            },
            {
              q: { en: "What did the Coal Minister announce?", hi: "कोयला मंत्री ने क्या घोषणा की?" },
              options: { en: ["A safety audit of all coal mines", "Closing all mines in Bengal", "A new coal tax"], hi: ["सभी कोयला खदानों की सुरक्षा जाँच", "बंगाल की सभी खदानें बंद करना", "कोयले पर नया कर"] },
              answer: 0
            },
            {
              q: { en: "How much will each dead worker's family get from the state?", hi: "राज्य सरकार हर मृत मज़दूर के परिवार को कितनी राशि देगी?" },
              options: { en: ["₹10 lakh", "₹99 lakh", "₹5 crore"], hi: ["₹10 लाख", "₹99 लाख", "₹5 करोड़"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-19-b",
          unlock: "2026-12-19",
          category: { en: "Politics", hi: "राजनीति" },
          icon: "🗳️",
          title: {
            en: "Congress plans rallies in 10,500 blocks against delimitation; BJP stands by the law",
            hi: "परिसीमन के ख़िलाफ़ कांग्रेस 10,500 ब्लॉकों में सभाएँ करेगी; भाजपा क़ानून के साथ"
          },
          body: {
            en: "The Congress will hold public meetings in more than 10,500 blocks across India on 28 December, the party's 142nd Foundation Day. It is calling them 'Vote Bachao, Desh Bachao' (Save the Vote, Save the Country) meetings.\n\nParty general secretary K. C. Venugopal said the meetings will oppose the new delimitation law, the special revision of voter lists (SIR) and what the party calls 'vote chori', or vote theft. He said Congress president Mallikarjun Kharge asked four times for an all-party meeting before the bills were passed. Congress says linking the women's quota to delimitation delays it, and that using the 2011 Census is unfair to OBCs.\n\nThe government and the BJP reject these charges. Home Minister Amit Shah has said Congress is spreading confusion, that the government has no role in drawing the new boundaries, and that the change will bring about 275 women into the Lok Sabha from 2029.\n\nEach block meeting will end with an oath to protect the Constitution and the right to vote.",
            hi: "कांग्रेस 28 दिसंबर को, अपने 142वें स्थापना दिवस पर, देश के 10,500 से ज़्यादा ब्लॉकों में जनसभाएँ करेगी। इन्हें 'वोट बचाओ, देश बचाओ' सभाएँ नाम दिया गया है।\n\nपार्टी महासचिव के. सी. वेणुगोपाल ने कहा कि ये सभाएँ नए परिसीमन क़ानून, मतदाता सूचियों के विशेष पुनरीक्षण (SIR) और उस बात के विरोध में होंगी जिसे पार्टी 'वोट चोरी' कहती है। उन्होंने बताया कि कांग्रेस अध्यक्ष मल्लिकार्जुन खड़गे ने विधेयक पारित होने से पहले चार बार सर्वदलीय बैठक की माँग की थी। कांग्रेस का कहना है कि महिला आरक्षण को परिसीमन से जोड़ने से वह टल रहा है, और 2011 की जनगणना को आधार बनाना ओबीसी के साथ अन्याय है।\n\nसरकार और भाजपा इन आरोपों को ख़ारिज करती हैं। गृह मंत्री अमित शाह कह चुके हैं कि कांग्रेस भ्रम फैला रही है, नई सीमाएँ तय करने में सरकार की कोई भूमिका नहीं है, और इस बदलाव से 2029 से लोकसभा में लगभग 275 महिलाएँ पहुँचेंगी।\n\nहर ब्लॉक की सभा संविधान और वोट के अधिकार की रक्षा की शपथ के साथ ख़त्म होगी।"
          },
          points: {
            en: ["Congress meetings in 10,500+ blocks on 28 December", "28 December is the party's 142nd Foundation Day", "Congress opposes delimitation, SIR and alleged 'vote chori'", "Amit Shah: Congress spreading confusion; about 275 women MPs from 2029"],
            hi: ["28 दिसंबर को 10,500 से ज़्यादा ब्लॉकों में कांग्रेस की सभाएँ", "28 दिसंबर पार्टी का 142वाँ स्थापना दिवस है", "कांग्रेस परिसीमन, SIR और कथित 'वोट चोरी' के विरोध में", "अमित शाह: कांग्रेस भ्रम फैला रही है; 2029 से लगभग 275 महिला सांसद"]
          },
          source: { name: "ETV Bharat", url: "https://www.etvbharat.com/en/bharat/congress-to-hold-vote-bachao-desh-bachao-rallies-in-over-10500-blocks-on-december-28-foundation-day-enn26121707511" },
          questions: [
            {
              q: { en: "On which date will the Congress hold its block meetings?", hi: "कांग्रेस अपनी ब्लॉक सभाएँ किस तारीख़ को करेगी?" },
              options: { en: ["25 December", "28 December", "1 January"], hi: ["25 दिसंबर", "28 दिसंबर", "1 जनवरी"] },
              answer: 1
            },
            {
              q: { en: "What is the name of the Congress campaign?", hi: "कांग्रेस के अभियान का नाम क्या है?" },
              options: { en: ["Bharat Jodo", "Samvidhan Yatra", "Vote Bachao, Desh Bachao"], hi: ["भारत जोड़ो", "संविधान यात्रा", "वोट बचाओ, देश बचाओ"] },
              answer: 2
            },
            {
              q: { en: "About how many women MPs does Amit Shah say the change will bring from 2029?", hi: "अमित शाह के अनुसार 2029 से लगभग कितनी महिला सांसद आएँगी?" },
              options: { en: ["275", "100", "543"], hi: ["275", "100", "543"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-19-c",
          unlock: "2026-12-19",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "📉",
          title: {
            en: "Markets end week lower as crude oil climbs near $89",
            hi: "कच्चा तेल $89 के पास, शेयर बाज़ार हफ़्ते भर में गिरा"
          },
          body: {
            en: "Indian share markets ended Friday slightly higher, but still closed the week with a loss. The Sensex rose 68 points to 83,654. The Nifty gained 68 points to 25,729.\n\nOver the whole week, the Sensex fell about 1.1% and the Nifty about 0.8%. This came after seven weeks of gains, as investors sold shares to take profits.\n\nA big worry was crude oil. The price of Brent oil rose about 5% during the week to nearly $89 a barrel, after attacks on oil tankers in the Middle East. India buys most of its oil from abroad, so costlier oil can push up prices at home and hurt company profits.\n\nInformation technology shares fell 4.4% over the week, and public sector bank shares 2.8%. Medicine companies did well, rising 4.9%. Sun Pharma completed its purchase of the drug maker Organon.\n\nMarket watchers say the next big events are company results in early January and the Union Budget in February.",
            hi: "शुक्रवार को भारतीय शेयर बाज़ार थोड़ी बढ़त के साथ बंद हुए, लेकिन पूरे हफ़्ते का हिसाब घाटे में रहा। सेंसेक्स 68 अंक चढ़कर 83,654 पर और निफ़्टी 68 अंक चढ़कर 25,729 पर बंद हुआ।\n\nपूरे हफ़्ते में सेंसेक्स लगभग 1.1% और निफ़्टी लगभग 0.8% गिरा। इससे पहले लगातार सात हफ़्ते बाज़ार चढ़ा था, इसलिए निवेशकों ने मुनाफ़ा निकालने के लिए शेयर बेचे।\n\nसबसे बड़ी चिंता कच्चे तेल की रही। मध्य पूर्व में तेल टैंकरों पर हमलों के बाद ब्रेंट तेल हफ़्ते भर में लगभग 5% महँगा होकर क़रीब $89 प्रति बैरल पहुँच गया। भारत अपना ज़्यादातर तेल बाहर से ख़रीदता है, इसलिए महँगा तेल देश में महँगाई बढ़ा सकता है और कंपनियों का मुनाफ़ा घटा सकता है।\n\nहफ़्ते भर में आईटी कंपनियों के शेयर 4.4% और सरकारी बैंकों के शेयर 2.8% गिरे। दवा कंपनियों के शेयर 4.9% चढ़े। सन फ़ार्मा ने दवा कंपनी ऑर्गनॉन की ख़रीद पूरी कर ली।\n\nबाज़ार के जानकारों के अनुसार अब नज़र जनवरी की शुरुआत में आने वाले कंपनियों के नतीजों और फ़रवरी के केंद्रीय बजट पर है।"
          },
          points: {
            en: ["Friday: Sensex 83,654, Nifty 25,729, both up 68 points", "Week: Sensex down about 1.1%, Nifty about 0.8%", "Brent crude up about 5% to nearly $89 a barrel", "IT shares down 4.4%; medicine shares up 4.9%"],
            hi: ["शुक्रवार: सेंसेक्स 83,654, निफ़्टी 25,729, दोनों 68 अंक ऊपर", "हफ़्ता: सेंसेक्स लगभग 1.1% और निफ़्टी लगभग 0.8% नीचे", "ब्रेंट कच्चा तेल लगभग 5% चढ़कर क़रीब $89 प्रति बैरल", "आईटी शेयर 4.4% नीचे, दवा कंपनियों के शेयर 4.9% ऊपर"]
          },
          source: { name: "NewsDrum", url: "https://www.newsdrum.in/business/sensex-nifty-stock-market-closing-december-18-2026-12921959" },
          questions: [
            {
              q: { en: "Where did the Sensex close on Friday?", hi: "शुक्रवार को सेंसेक्स कहाँ बंद हुआ?" },
              options: { en: ["79,500", "83,654", "88,000"], hi: ["79,500", "83,654", "88,000"] },
              answer: 1
            },
            {
              q: { en: "Why did crude oil prices rise this week?", hi: "इस हफ़्ते कच्चा तेल महँगा क्यों हुआ?" },
              options: { en: ["Attacks on tankers in the Middle East", "A new tax in India", "A cold winter in Europe"], hi: ["मध्य पूर्व में टैंकरों पर हमले", "भारत में नया कर", "यूरोप में कड़ी सर्दी"] },
              answer: 0
            },
            {
              q: { en: "Which type of shares rose most over the week?", hi: "हफ़्ते भर में किन शेयरों में सबसे ज़्यादा बढ़त रही?" },
              options: { en: ["IT companies", "Public sector banks", "Medicine companies"], hi: ["आईटी कंपनियाँ", "सरकारी बैंक", "दवा कंपनियाँ"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-19-d",
          unlock: "2026-12-19",
          category: { en: "Haryana", hi: "हरियाणा" },
          icon: "🏛️",
          title: {
            en: "Ambala's 1857 martyrs' memorial now open with tickets",
            hi: "अंबाला का 1857 शहीद स्मारक अब टिकट के साथ खुला"
          },
          body: {
            en: "The memorial to the First War of Independence of 1857 in Ambala Cantonment opened to ticketed visitors from 18 December. Tickets can be booked online or bought at the gate.\n\nThe memorial covers about 22 acres and has 23 galleries telling the story of the 1857 uprising. There is also a light and sound show, and audio guides and virtual reality rides for an extra charge.\n\nEntry to the museum costs ₹250 for most visitors, or ₹300 with the light and sound show. People over 60, college students under 25 and armed forces members pay ₹100, or ₹120 with the show. Children aged 5 to 18 pay ₹50, and children under 5 go free.\n\nThe memorial is open from 9 am to 5 pm, with the last tickets sold at 3 pm. It is closed every Wednesday for upkeep. Visitors need to carry an Aadhaar card.\n\nMemorial director Dr Kuldeep Saini said more than 8,400 people visited the museum in its first 21 days.",
            hi: "अंबाला छावनी में 1857 के पहले स्वतंत्रता संग्राम का शहीद स्मारक 18 दिसंबर से टिकट लेकर आने वाले लोगों के लिए खुल गया है। टिकट ऑनलाइन बुक किए जा सकते हैं या गेट पर भी मिलते हैं।\n\nस्मारक लगभग 22 एकड़ में फैला है और इसकी 23 गैलरियों में 1857 की क्रांति की कहानी दिखाई गई है। यहाँ लाइट एंड साउंड शो भी है, और अलग शुल्क देकर ऑडियो गाइड और वर्चुअल रियलिटी का अनुभव भी लिया जा सकता है।\n\nज़्यादातर लोगों के लिए संग्रहालय का टिकट ₹250 का है, और लाइट एंड साउंड शो के साथ ₹300 का। 60 साल से ऊपर के लोग, 25 साल से कम उम्र के कॉलेज छात्र और सशस्त्र बलों के सदस्य ₹100 देंगे, शो के साथ ₹120। 5 से 18 साल के बच्चों का टिकट ₹50 है और 5 साल से छोटे बच्चों का प्रवेश मुफ़्त है।\n\nस्मारक सुबह 9 से शाम 5 बजे तक खुला रहता है और आख़िरी टिकट दोपहर 3 बजे तक मिलता है। हर बुधवार रखरखाव के लिए बंद रहता है। साथ में आधार कार्ड लाना ज़रूरी है।\n\nस्मारक के निदेशक डॉ. कुलदीप सैनी ने बताया कि पहले 21 दिनों में 8,400 से ज़्यादा लोग संग्रहालय देखने आए।"
          },
          points: {
            en: ["Ticketed entry from 18 December; online booking open", "22 acres, 23 galleries on the 1857 uprising", "₹250 general; ₹100 for people over 60", "Open 9 am to 5 pm, closed on Wednesdays"],
            hi: ["18 दिसंबर से टिकट से प्रवेश, ऑनलाइन बुकिंग शुरू", "22 एकड़, 1857 की क्रांति पर 23 गैलरियाँ", "सामान्य टिकट ₹250, 60 से ऊपर के लोगों के लिए ₹100", "सुबह 9 से शाम 5 बजे तक खुला, बुधवार को बंद"]
          },
          source: { name: "Daily Excelsior", url: "https://www.dailyexcelsior.com/ambalas-1857-war-memorial-to-introduce-paid-entry-from-december-18-online-booking-opens" },
          questions: [
            {
              q: { en: "How much is museum entry for people over 60?", hi: "60 साल से ऊपर के लोगों के लिए संग्रहालय का टिकट कितना है?" },
              options: { en: ["Free", "₹100", "₹250"], hi: ["मुफ़्त", "₹100", "₹250"] },
              answer: 1
            },
            {
              q: { en: "On which day is the memorial closed?", hi: "स्मारक किस दिन बंद रहता है?" },
              options: { en: ["Sunday", "Monday", "Wednesday"], hi: ["रविवार", "सोमवार", "बुधवार"] },
              answer: 2
            },
            {
              q: { en: "How many galleries does the memorial have?", hi: "स्मारक में कितनी गैलरियाँ हैं?" },
              options: { en: ["23", "12", "57"], hi: ["23", "12", "57"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-19-e",
          unlock: "2026-12-19",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "India and Sri Lanka meet in Ahmedabad today for the ODI series decider",
            hi: "आज अहमदाबाद में भारत और श्रीलंका के बीच वनडे सीरीज़ का फ़ैसला"
          },
          body: {
            en: "India and Sri Lanka play the third and final one-day match today at the Narendra Modi Stadium in Ahmedabad. The series is level at 1-1, so whoever wins today takes the series. Play starts at 2 pm Indian time.\n\nSri Lanka won the first match by six wickets. India hit back in the second, winning by 96 runs after Rohit Sharma scored 179 from 122 balls.\n\nThe stakes are high for Sri Lanka. They have never won a two-team one-day series in India, and a win today would be a first.\n\nIndia are led by Shubman Gill, and Sri Lanka by wicketkeeper Kusal Mendis. Rohit has hit hundreds in both matches so far, and Virat Kohli averages over 82 against Sri Lanka at home. Jasprit Bumrah leads India's bowling.\n\nNo rain is expected. The pitch is good for batting, and dew may help the side batting second later in the evening. The match will be shown on Star Sports and JioHotstar.",
            hi: "भारत और श्रीलंका आज अहमदाबाद के नरेंद्र मोदी स्टेडियम में तीसरा और आख़िरी वनडे मैच खेलेंगे। सीरीज़ 1-1 से बराबर है, इसलिए आज जो जीतेगा, सीरीज़ उसी की होगी। मैच भारतीय समय से दोपहर 2 बजे शुरू होगा।\n\nपहला मैच श्रीलंका ने छह विकेट से जीता था। दूसरे मैच में भारत ने रोहित शर्मा की 122 गेंदों में 179 रन की पारी के दम पर 96 रन से जीत दर्ज की।\n\nश्रीलंका के लिए यह मैच बहुत अहम है। उसने भारत में आज तक कोई भी दो देशों वाली वनडे सीरीज़ नहीं जीती है, और आज जीत मिली तो यह पहली बार होगा।\n\nभारत की कप्तानी शुभमन गिल कर रहे हैं और श्रीलंका की विकेटकीपर कुसल मेंडिस। रोहित अब तक दोनों मैचों में शतक लगा चुके हैं, और विराट कोहली का घर में श्रीलंका के ख़िलाफ़ औसत 82 से ज़्यादा है। गेंदबाज़ी में भारत की सबसे बड़ी उम्मीद जसप्रीत बुमराह हैं।\n\nबारिश की कोई आशंका नहीं है। पिच बल्लेबाज़ी के लिए अच्छी है और शाम को ओस से बाद में बल्लेबाज़ी करने वाली टीम को मदद मिल सकती है। मैच स्टार स्पोर्ट्स और जियोहॉटस्टार पर दिखाया जाएगा।"
          },
          points: {
            en: ["Series level at 1-1; today's winner takes it", "Narendra Modi Stadium, Ahmedabad, 2 pm IST", "Sri Lanka have never won an ODI series in India", "Rohit Sharma has hit hundreds in both matches"],
            hi: ["सीरीज़ 1-1 से बराबर, आज का विजेता सीरीज़ जीतेगा", "नरेंद्र मोदी स्टेडियम, अहमदाबाद, दोपहर 2 बजे", "श्रीलंका ने भारत में कभी वनडे सीरीज़ नहीं जीती", "रोहित शर्मा दोनों मैचों में शतक लगा चुके हैं"]
          },
          source: { name: "NewsBytes", url: "https://www.newsbytesapp.com/news/sports/india-vs-sri-lanka-3rd-odi-preview-and-stats/story" },
          questions: [
            {
              q: { en: "In which city is the deciding match being played?", hi: "फ़ैसले वाला मैच किस शहर में हो रहा है?" },
              options: { en: ["Ahmedabad", "Bengaluru", "Kolkata"], hi: ["अहमदाबाद", "बेंगलुरु", "कोलकाता"] },
              answer: 0
            },
            {
              q: { en: "What is the series score before today's match?", hi: "आज के मैच से पहले सीरीज़ का स्कोर क्या है?" },
              options: { en: ["2-0 to India", "1-1", "2-0 to Sri Lanka"], hi: ["भारत 2-0 से आगे", "1-1", "श्रीलंका 2-0 से आगे"] },
              answer: 1
            },
            {
              q: { en: "Who captains Sri Lanka?", hi: "श्रीलंका के कप्तान कौन हैं?" },
              options: { en: ["Pavan Rathnayake", "Asitha Fernando", "Kusal Mendis"], hi: ["पवन रत्नायके", "असिता फ़र्नांडो", "कुसल मेंडिस"] },
              answer: 2
            }
          ]
        },
        {
          "id": "2026-12-20-a",
          "unlock": "2026-12-20",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🏛️",
          "title": {
            "en": "Parliament's winter session opens tomorrow; all-party meeting today",
            "hi": "संसद का शीतकालीन सत्र कल से; आज सर्वदलीय बैठक"
          },
          "body": {
            "en": "Parliament's winter session begins tomorrow, Monday 21 December, and runs until 30 December. Both Houses are expected to sit on seven days.\n\nAhead of the session, Parliamentary Affairs Minister Kiren Rijiju has called a meeting of all parties today to talk about the work plan and seek their cooperation.\n\nThe government plans to bring a bill on how public sector banks are run, changes to the GST laws, a bill on anti-doping rules in sport, and its first request for extra spending in this financial year.\n\nOpposition parties say the session is too short. Leaders of the TMC and the CPI(M) argue that Parliament is getting less and less time for debate. Rijiju has said the Christmas holiday was kept in mind when the dates were fixed.\n\nCongress leaders Mallikarjun Kharge and Rahul Gandhi have written to Prime Minister Narendra Modi asking for a debate on the rights of Adivasi communities and on the special revision of voter lists.",
            "hi": "संसद का शीतकालीन सत्र कल, सोमवार 21 दिसंबर से शुरू होकर 30 दिसंबर तक चलेगा। दोनों सदनों की सात दिन बैठक होने की उम्मीद है।\n\nसत्र से पहले संसदीय कार्य मंत्री किरेन रिजिजू ने आज सभी दलों की बैठक बुलाई है, ताकि कामकाज की योजना पर बात हो और सबका सहयोग मिले।\n\nसरकार सरकारी बैंकों के कामकाज से जुड़ा एक विधेयक, जीएसटी क़ानूनों में बदलाव, खेलों में डोपिंग रोकने के नियमों का विधेयक, और इस वित्त वर्ष के लिए अतिरिक्त ख़र्च की पहली माँग लाने की तैयारी में है।\n\nविपक्षी दलों का कहना है कि सत्र बहुत छोटा है। टीएमसी और सीपीआई(एम) के नेताओं का तर्क है कि संसद को बहस के लिए लगातार कम समय मिल रहा है। रिजिजू ने कहा है कि तारीख़ें तय करते समय क्रिसमस की छुट्टी का ध्यान रखा गया।\n\nकांग्रेस नेता मल्लिकार्जुन खड़गे और राहुल गांधी ने प्रधानमंत्री नरेंद्र मोदी को पत्र लिखकर आदिवासी समुदायों के अधिकारों और मतदाता सूचियों के विशेष पुनरीक्षण पर बहस की माँग की है।"
          },
          "points": {
            "en": [
              "Winter session runs 21–30 December, with seven sittings",
              "Kiren Rijiju has called an all-party meeting today",
              "Bills planned on bank governance, GST and anti-doping",
              "Opposition says the session is too short and wants debate on Adivasi rights and voter lists"
            ],
            "hi": [
              "शीतकालीन सत्र 21 से 30 दिसंबर तक, सात बैठकें",
              "किरेन रिजिजू ने आज सर्वदलीय बैठक बुलाई",
              "बैंकों के कामकाज, जीएसटी और डोपिंग पर विधेयक लाने की तैयारी",
              "विपक्ष सत्र को छोटा बता रहा है, आदिवासी अधिकारों और मतदाता सूचियों पर बहस चाहता है"
            ]
          },
          "source": {
            "name": "Education Post",
            "url": "https://educationpost.in/news/national/parliament-winter-session-2026-six-bills-agenda"
          },
          "questions": [
            {
              "q": {
                "en": "On which date does the winter session end?",
                "hi": "शीतकालीन सत्र किस तारीख़ को ख़त्म होगा?"
              },
              "options": {
                "en": [
                  "25 December",
                  "5 January",
                  "30 December"
                ],
                "hi": [
                  "25 दिसंबर",
                  "5 जनवरी",
                  "30 दिसंबर"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Who called today's all-party meeting?",
                "hi": "आज की सर्वदलीय बैठक किसने बुलाई है?"
              },
              "options": {
                "en": [
                  "Kiren Rijiju",
                  "Mallikarjun Kharge",
                  "Rahul Gandhi"
                ],
                "hi": [
                  "किरेन रिजिजू",
                  "मल्लिकार्जुन खड़गे",
                  "राहुल गांधी"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "What complaint do opposition parties make about the session?",
                "hi": "विपक्षी दलों को सत्र से क्या शिकायत है?"
              },
              "options": {
                "en": [
                  "It is being held outside Delhi",
                  "It is too short",
                  "It starts too late in the day"
                ],
                "hi": [
                  "यह दिल्ली के बाहर हो रहा है",
                  "यह बहुत छोटा है",
                  "यह दिन में बहुत देर से शुरू होता है"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-20-b",
          "unlock": "2026-12-20",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "☀️",
          "title": {
            "en": "Rooftop solar scheme reaches 1 crore homes; new applications paused",
            "hi": "छत पर सोलर योजना एक करोड़ घरों तक पहुँची; नए आवेदन रुके"
          },
          "body": {
            "en": "The government has stopped taking new applications for the PM Surya Ghar Muft Bijli Yojana, the scheme that helps families put solar panels on their roofs. Active applications have reached the scheme's target of one crore households.\n\nThe scheme began in February 2024. The central government gives money to families who fit rooftop solar, so they can make their own electricity. The aim is to cover one crore homes by 31 March 2027.\n\nOf these, about 28 lakh homes come through state-run arrangements meant for poorer families. The other 72 lakh applied directly on the national portal.\n\nApplications that are stuck will now be cleared out. For families not taking a bank loan through the scheme's portal, an application can be removed if no vendor is chosen within 15 days, or if the panels are not fitted within 45 days after that. The next clear-outs are on 20 and 30 December.\n\nFamilies who are removed can apply again when slots open, but only as new applicants. Updates will be put on pmsuryaghar.gov.in.\n\nEveryone already in the scheme must upload installation details by 31 March 2027 to get the subsidy.",
            "hi": "सरकार ने पीएम सूर्य घर मुफ़्त बिजली योजना के लिए नए आवेदन लेना बंद कर दिया है। इस योजना में परिवारों को घर की छत पर सोलर पैनल लगाने में मदद मिलती है। चालू आवेदन एक करोड़ घरों के लक्ष्य तक पहुँच गए हैं।\n\nयह योजना फ़रवरी 2024 में शुरू हुई थी। छत पर सोलर लगाने वाले परिवारों को केंद्र सरकार पैसे की मदद देती है, ताकि वे अपनी बिजली ख़ुद बना सकें। लक्ष्य 31 मार्च 2027 तक एक करोड़ घरों तक पहुँचना है।\n\nइनमें से लगभग 28 लाख घर राज्यों की उन व्यवस्थाओं से जुड़े हैं जो ग़रीब परिवारों के लिए हैं। बाक़ी 72 लाख ने सीधे राष्ट्रीय पोर्टल पर आवेदन किया है।\n\nअब अटके हुए आवेदन हटाए जाएँगे। जो परिवार योजना के पोर्टल से बैंक लोन नहीं ले रहे, उनका आवेदन हट सकता है अगर 15 दिन में वेंडर नहीं चुना गया, या उसके बाद 45 दिन में पैनल नहीं लगे। अगली बार आवेदन 20 और 30 दिसंबर को हटाए जाएँगे।\n\nजिनका आवेदन हट जाएगा, वे जगह खुलने पर फिर आवेदन कर सकेंगे, लेकिन नए आवेदक के रूप में। जानकारी pmsuryaghar.gov.in पर मिलेगी।\n\nयोजना में पहले से शामिल सभी लोगों को सब्सिडी पाने के लिए 31 मार्च 2027 तक सोलर लगने की जानकारी पोर्टल पर डालनी होगी।"
          },
          "points": {
            "en": [
              "Applications have reached the target of 1 crore homes",
              "Scheme started in February 2024; deadline 31 March 2027",
              "Stuck applications can be removed after 15 or 45 days",
              "Removed families can reapply later as new applicants"
            ],
            "hi": [
              "आवेदन एक करोड़ घरों के लक्ष्य तक पहुँचे",
              "योजना फ़रवरी 2024 में शुरू; आख़िरी तारीख़ 31 मार्च 2027",
              "अटके आवेदन 15 या 45 दिन बाद हटाए जा सकते हैं",
              "हटाए गए परिवार बाद में नए आवेदक के रूप में फिर आवेदन कर सकते हैं"
            ]
          },
          "source": {
            "name": "Business Today",
            "url": "https://www.businesstoday.in/latest/economy/story/pm-surya-ghar-muft-bijli-yojana-new-applications-paused-as-scheme-hits-1-crore-household-target-574540-2026-12-19"
          },
          "questions": [
            {
              "q": {
                "en": "What is the scheme's target number of homes?",
                "hi": "योजना का लक्ष्य कितने घरों का है?"
              },
              "options": {
                "en": [
                  "10 lakh",
                  "1 crore",
                  "50 lakh"
                ],
                "hi": [
                  "10 लाख",
                  "एक करोड़",
                  "50 लाख"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Within how many days must a vendor be chosen?",
                "hi": "वेंडर कितने दिन के अंदर चुनना ज़रूरी है?"
              },
              "options": {
                "en": [
                  "15 days",
                  "30 days",
                  "60 days"
                ],
                "hi": [
                  "15 दिन",
                  "30 दिन",
                  "60 दिन"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "By when must installation details be uploaded?",
                "hi": "सोलर लगने की जानकारी कब तक पोर्टल पर डालनी है?"
              },
              "options": {
                "en": [
                  "31 December 2026",
                  "30 June 2027",
                  "31 March 2027"
                ],
                "hi": [
                  "31 दिसंबर 2026",
                  "30 जून 2027",
                  "31 मार्च 2027"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-20-c",
          "unlock": "2026-12-20",
          "category": {
            "en": "Ambala",
            "hi": "अंबाला"
          },
          "icon": "🏅",
          "title": {
            "en": "Khel Mahakumbh in Ambala Cantt from tomorrow",
            "hi": "अंबाला छावनी में कल से खेल महाकुंभ"
          },
          "body": {
            "en": "Young athletes will gather in Ambala from tomorrow for the Khel Mahakumbh, a sports meet run by the Sports Department for the Ambala zone. It will last four days, from 21 to 24 December.\n\nThree sports are on the list this time: gymnastics, football and swimming. The gymnastics and football events will be held at the War Heroes Memorial Stadium in Ambala Cantt.\n\nDeputy Commissioner Sachin Gupta held a meeting with officials on Friday to check the preparations. He told them to arrange places to stay, food, clean drinking water, toilets, cleanliness and security for all the players.\n\nHe also asked for ambulances to be kept ready, and for enough buses to carry the players to and from the grounds, so that nobody is left waiting.\n\nDistrict Sports Officer Ram Swaroop gave the meeting details of where each event will take place.\n\nMeets like this give young players from the area a chance to compete and be noticed, close to home.",
            "hi": "कल से अंबाला में खेल महाकुंभ के लिए युवा खिलाड़ी जुटेंगे। अंबाला ज़ोन के लिए यह खेल प्रतियोगिता खेल विभाग करवा रहा है। यह चार दिन, 21 से 24 दिसंबर तक चलेगी।\n\nइस बार तीन खेल होंगे: जिमनास्टिक, फ़ुटबॉल और तैराकी। जिमनास्टिक और फ़ुटबॉल के मुक़ाबले अंबाला छावनी के वॉर हीरोज़ मेमोरियल स्टेडियम में होंगे।\n\nउपायुक्त सचिन गुप्ता ने शुक्रवार को अधिकारियों के साथ बैठक कर तैयारियों का जायज़ा लिया। उन्होंने सभी खिलाड़ियों के लिए रहने, खाने, साफ़ पीने के पानी, शौचालय, सफ़ाई और सुरक्षा का इंतज़ाम करने को कहा।\n\nउन्होंने एंबुलेंस तैयार रखने और खिलाड़ियों को मैदान तक लाने-ले जाने के लिए पर्याप्त बसों का इंतज़ाम करने के भी निर्देश दिए, ताकि किसी को इंतज़ार न करना पड़े।\n\nज़िला खेल अधिकारी राम स्वरूप ने बैठक में बताया कि कौन सा मुक़ाबला कहाँ होगा।\n\nऐसी प्रतियोगिताओं से इलाक़े के युवा खिलाड़ियों को घर के पास ही मुक़ाबला करने और आगे आने का मौक़ा मिलता है।"
          },
          "points": {
            "en": [
              "Khel Mahakumbh runs 21–24 December",
              "Sports: gymnastics, football and swimming",
              "Gymnastics and football at War Heroes Memorial Stadium, Ambala Cantt",
              "DC Sachin Gupta ordered food, lodging, ambulances and buses for players"
            ],
            "hi": [
              "खेल महाकुंभ 21 से 24 दिसंबर तक",
              "खेल: जिमनास्टिक, फ़ुटबॉल और तैराकी",
              "जिमनास्टिक और फ़ुटबॉल वॉर हीरोज़ मेमोरियल स्टेडियम, अंबाला छावनी में",
              "उपायुक्त सचिन गुप्ता ने खिलाड़ियों के लिए खाना, रहना, एंबुलेंस और बसों के निर्देश दिए"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/athletes-will-gather-for-the-khel-mahakumbh-starting-on-the-21st-ambala-news-c-36-1-amb1002-174284-2026-12-19"
          },
          "questions": [
            {
              "q": {
                "en": "Which sports are in this Khel Mahakumbh?",
                "hi": "इस खेल महाकुंभ में कौन से खेल हैं?"
              },
              "options": {
                "en": [
                  "Wrestling, boxing and kabaddi",
                  "Gymnastics, football and swimming",
                  "Hockey, athletics and cricket"
                ],
                "hi": [
                  "कुश्ती, मुक्केबाज़ी और कबड्डी",
                  "जिमनास्टिक, फ़ुटबॉल और तैराकी",
                  "हॉकी, एथलेटिक्स और क्रिकेट"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Where will the gymnastics and football be held?",
                "hi": "जिमनास्टिक और फ़ुटबॉल के मुक़ाबले कहाँ होंगे?"
              },
              "options": {
                "en": [
                  "War Heroes Memorial Stadium, Ambala Cantt",
                  "A college ground in Ambala City",
                  "A stadium in Kurukshetra"
                ],
                "hi": [
                  "वॉर हीरोज़ मेमोरियल स्टेडियम, अंबाला छावनी",
                  "अंबाला शहर के एक कॉलेज का मैदान",
                  "कुरुक्षेत्र का एक स्टेडियम"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "How many days will the meet last?",
                "hi": "यह प्रतियोगिता कितने दिन चलेगी?"
              },
              "options": {
                "en": [
                  "Two",
                  "Seven",
                  "Four"
                ],
                "hi": [
                  "दो",
                  "सात",
                  "चार"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-20-d",
          "unlock": "2026-12-20",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "Gill and Kohli hundreds win India the ODI series against Sri Lanka",
            "hi": "गिल और कोहली के शतक, भारत ने श्रीलंका से वनडे सीरीज़ जीती"
          },
          "body": {
            "en": "India beat Sri Lanka by nine wickets in the third and final one-day match in Ahmedabad on Saturday, and won the series 2-1. India had lost the first match, so it was a strong comeback.\n\nSri Lanka batted first and made 311 for 5. Their captain Kusal Mendis scored 108, Dasun Shanaka made 79 not out and Pathum Nissanka 63. Jasprit Bumrah took two wickets.\n\nIndia reached the target with 16 balls to spare and lost only one wicket. Captain Shubman Gill hit 172 not out from 157 balls, with 22 fours and three sixes. Virat Kohli made 107 not out. Together they added 273 runs without being parted.\n\nGill became the first batter to score three innings of 150 or more in one calendar year. It was Kohli's 57th one-day hundred and his 88th in international cricket.\n\nRohit Sharma made 25 and finished the series with 320 runs. Nearly 96,000 people watched at the Narendra Modi Stadium.",
            "hi": "शनिवार को अहमदाबाद में तीसरे और आख़िरी वनडे में भारत ने श्रीलंका को नौ विकेट से हराकर सीरीज़ 2-1 से जीत ली। भारत पहला मैच हार गया था, इसलिए यह शानदार वापसी रही।\n\nश्रीलंका ने पहले बल्लेबाज़ी करते हुए 5 विकेट पर 311 रन बनाए। कप्तान कुसल मेंडिस ने 108, दसुन शनाका ने नाबाद 79 और पथुम निसांका ने 63 रन बनाए। जसप्रीत बुमराह को दो विकेट मिले।\n\nभारत ने सिर्फ़ एक विकेट खोकर 16 गेंद बाक़ी रहते लक्ष्य हासिल कर लिया। कप्तान शुभमन गिल ने 157 गेंदों में 22 चौकों और तीन छक्कों के साथ नाबाद 172 रन बनाए। विराट कोहली 107 रन बनाकर नाबाद रहे। दोनों ने बिना आउट हुए 273 रन जोड़े।\n\nगिल एक कैलेंडर वर्ष में तीन बार 150 या उससे ज़्यादा रन बनाने वाले पहले बल्लेबाज़ बन गए। यह कोहली का 57वाँ वनडे शतक और अंतरराष्ट्रीय क्रिकेट में 88वाँ शतक था।\n\nरोहित शर्मा ने 25 रन बनाए और सीरीज़ में कुल 320 रन बनाए। नरेंद्र मोदी स्टेडियम में लगभग 96,000 लोगों ने मैच देखा।"
          },
          "points": {
            "en": [
              "India won by nine wickets and took the series 2-1",
              "Shubman Gill 172 not out, Virat Kohli 107 not out",
              "Sri Lanka made 311 for 5; Kusal Mendis scored 108",
              "Kohli's 57th one-day hundred"
            ],
            "hi": [
              "भारत नौ विकेट से जीता, सीरीज़ 2-1 से अपने नाम की",
              "शुभमन गिल नाबाद 172, विराट कोहली नाबाद 107",
              "श्रीलंका ने 5 विकेट पर 311 रन बनाए; कुसल मेंडिस के 108",
              "कोहली का 57वाँ वनडे शतक"
            ]
          },
          "source": {
            "name": "Nation Press",
            "url": "https://www.nationpress.com/sports/gill-kohli-tons-seal-indias-2-1-win-over-sl"
          },
          "questions": [
            {
              "q": {
                "en": "By how many wickets did India win?",
                "hi": "भारत कितने विकेट से जीता?"
              },
              "options": {
                "en": [
                  "Three",
                  "Nine",
                  "Six"
                ],
                "hi": [
                  "तीन",
                  "नौ",
                  "छह"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How many runs did Shubman Gill score?",
                "hi": "शुभमन गिल ने कितने रन बनाए?"
              },
              "options": {
                "en": [
                  "107 not out",
                  "179",
                  "172 not out"
                ],
                "hi": [
                  "नाबाद 107",
                  "179",
                  "नाबाद 172"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "What was the final series score?",
                "hi": "सीरीज़ का अंतिम नतीजा क्या रहा?"
              },
              "options": {
                "en": [
                  "India won 2-1",
                  "India won 3-0",
                  "Sri Lanka won 2-1"
                ],
                "hi": [
                  "भारत 2-1 से जीता",
                  "भारत 3-0 से जीता",
                  "श्रीलंका 2-1 से जीता"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-20-e",
          "unlock": "2026-12-20",
          "category": {
            "en": "Health & culture",
            "hi": "स्वास्थ्य और संस्कृति"
          },
          "icon": "🧘",
          "title": {
            "en": "World Meditation Day tomorrow: a few quiet minutes for the mind",
            "hi": "कल विश्व ध्यान दिवस: मन के लिए कुछ शांत पल"
          },
          "body": {
            "en": "Tomorrow, 21 December, is World Meditation Day. The United Nations General Assembly named this day in 2024, and the first one was marked that same year, so this will be the third.\n\nThe date falls on the winter solstice, the shortest day of the year in the northern half of the world.\n\nThis year's theme is \"Dhyana: an inner journey towards global well-being\".\n\nMeditation has deep roots in India, in yoga and in many spiritual traditions. The Ministry of AYUSH promotes it through research and wellness programmes, including Y-Break, a short yoga and breathing routine that people can do during a work break.\n\nMany yoga and spiritual groups hold special sessions on the day, often in parks and halls, and families are welcome.\n\nYou do not need anything to try it. Sit comfortably, close your eyes and breathe slowly for a few minutes, paying attention to each breath. If your mind wanders, gently bring it back. Many people find that a few quiet minutes each day help them feel calmer and think more clearly.",
            "hi": "कल, 21 दिसंबर को विश्व ध्यान दिवस है। संयुक्त राष्ट्र महासभा ने 2024 में यह दिन घोषित किया था और उसी साल पहली बार मनाया गया, इसलिए यह तीसरा विश्व ध्यान दिवस होगा।\n\nयह तारीख़ शीत अयनांत (विंटर सॉल्स्टिस) के दिन पड़ती है, जो धरती के उत्तरी हिस्से में साल का सबसे छोटा दिन होता है।\n\nइस साल का विषय है \"ध्यान: वैश्विक कल्याण की ओर एक आंतरिक यात्रा\"।\n\nध्यान की जड़ें भारत में योग और कई आध्यात्मिक परंपराओं में गहरी हैं। आयुष मंत्रालय शोध और स्वास्थ्य कार्यक्रमों के ज़रिए इसे बढ़ावा देता है, जैसे वाई-ब्रेक, जो योग और साँस का छोटा अभ्यास है और काम के बीच ब्रेक में किया जा सकता है।\n\nइस दिन कई योग और आध्यात्मिक संस्थाएँ पार्कों और सभागारों में ख़ास सत्र रखती हैं, जिनमें परिवार भी आ सकते हैं।\n\nध्यान के लिए कुछ भी नहीं चाहिए। आराम से बैठिए, आँखें बंद कीजिए और कुछ मिनट धीरे-धीरे साँस लीजिए, हर साँस पर ध्यान देते हुए। मन भटके तो धीरे से उसे वापस ले आइए। बहुत से लोगों को लगता है कि रोज़ कुछ शांत मिनट उन्हें ज़्यादा सुकून देते हैं और सोच साफ़ रखते हैं।"
          },
          "points": {
            "en": [
              "World Meditation Day is on 21 December",
              "The UN General Assembly named the day in 2024",
              "2026 theme: \"Dhyana: an inner journey towards global well-being\"",
              "The Ministry of AYUSH promotes meditation, including through Y-Break"
            ],
            "hi": [
              "विश्व ध्यान दिवस 21 दिसंबर को",
              "संयुक्त राष्ट्र महासभा ने 2024 में यह दिन घोषित किया",
              "2026 का विषय: \"ध्यान: वैश्विक कल्याण की ओर एक आंतरिक यात्रा\"",
              "आयुष मंत्रालय वाई-ब्रेक जैसे कार्यक्रमों से ध्यान को बढ़ावा देता है"
            ]
          },
          "source": {
            "name": "Vajiram & Ravi",
            "url": "https://vajiramandravi.com/current-affairs/world-meditation-day-2026/"
          },
          "questions": [
            {
              "q": {
                "en": "On which date is World Meditation Day?",
                "hi": "विश्व ध्यान दिवस किस तारीख़ को है?"
              },
              "options": {
                "en": [
                  "21 June",
                  "21 December",
                  "2 October"
                ],
                "hi": [
                  "21 जून",
                  "21 दिसंबर",
                  "2 अक्टूबर"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Who named World Meditation Day?",
                "hi": "विश्व ध्यान दिवस किसने घोषित किया?"
              },
              "options": {
                "en": [
                  "The UN General Assembly",
                  "The World Health Organization",
                  "India's Parliament"
                ],
                "hi": [
                  "संयुक्त राष्ट्र महासभा",
                  "विश्व स्वास्थ्य संगठन",
                  "भारत की संसद"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which ministry promotes meditation through Y-Break?",
                "hi": "कौन सा मंत्रालय वाई-ब्रेक के ज़रिए ध्यान को बढ़ावा देता है?"
              },
              "options": {
                "en": [
                  "Ministry of Sports",
                  "Ministry of Culture",
                  "Ministry of AYUSH"
                ],
                "hi": [
                  "खेल मंत्रालय",
                  "संस्कृति मंत्रालय",
                  "आयुष मंत्रालय"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-21-a",
          "unlock": "2026-12-21",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🏛️",
          "title": {
            "en": "Parliament's winter session begins today; government and opposition set out their plans",
            "hi": "संसद का शीतकालीन सत्र आज से; सरकार और विपक्ष ने रखीं अपनी बातें"
          },
          "body": {
            "en": "Parliament's winter session begins today and runs until 30 December, with seven sittings.\n\nAt an all-party meeting on Sunday, chaired by Defence Minister Rajnath Singh, the government asked all parties to help Parliament run smoothly. Parliamentary Affairs Minister Kiren Rijiju said every party has its own issues, but they should let Parliament function.\n\nThe government plans to bring three GST amendment bills, an anti-doping bill, a bill on how public sector banks are run, and its first request for extra spending this year.\n\nOpposition parties raised the special revision of voter lists, the rights of tribal communities, the banking bill and the short length of the session. The Congress also wants to discuss rising prices, the India–US trade deal and the deaths in the West Bengal coal mine blast.\n\nSeparately, the BJP ended its two-day National Executive meeting in Delhi. Its resolutions praised Prime Minister Narendra Modi's leadership, the new trade deals and the women's reservation law, and criticised the Congress. Home Minister Amit Shah called the opposition incompetent.",
            "hi": "संसद का शीतकालीन सत्र आज शुरू हो रहा है और 30 दिसंबर तक चलेगा। इसमें सात बैठकें होंगी।\n\nरविवार को रक्षा मंत्री राजनाथ सिंह की अध्यक्षता में सर्वदलीय बैठक हुई, जिसमें सरकार ने सभी दलों से संसद को सुचारु रूप से चलाने में मदद माँगी। संसदीय कार्य मंत्री किरेन रिजिजू ने कहा कि हर दल के अपने मुद्दे हैं, लेकिन उन्हें संसद चलने देनी चाहिए।\n\nसरकार जीएसटी में बदलाव के तीन विधेयक, डोपिंग रोकने से जुड़ा एक विधेयक, सरकारी बैंकों के कामकाज पर एक विधेयक, और इस साल अतिरिक्त ख़र्च की पहली माँग लाने की तैयारी में है।\n\nविपक्षी दलों ने मतदाता सूचियों के विशेष पुनरीक्षण, आदिवासी समुदायों के अधिकारों, बैंकिंग विधेयक और सत्र की छोटी अवधि के मुद्दे उठाए। कांग्रेस बढ़ती महँगाई, भारत-अमेरिका व्यापार समझौते और पश्चिम बंगाल की कोयला खदान में हुए धमाके में मौतों पर भी चर्चा चाहती है।\n\nउधर, भाजपा की दो दिन की राष्ट्रीय कार्यकारिणी बैठक दिल्ली में ख़त्म हुई। इसके प्रस्तावों में प्रधानमंत्री नरेंद्र मोदी के नेतृत्व, नए व्यापार समझौतों और महिला आरक्षण क़ानून की तारीफ़ की गई और कांग्रेस की आलोचना की गई। गृह मंत्री अमित शाह ने विपक्ष को अक्षम बताया।"
          },
          "points": {
            "en": [
              "Winter session runs 21–30 December, with seven sittings",
              "Government asked all parties to let Parliament work",
              "Opposition wants debate on voter-list revision, tribal rights and the banking bill",
              "BJP National Executive praised PM Modi and criticised the Congress"
            ],
            "hi": [
              "शीतकालीन सत्र 21 से 30 दिसंबर तक, सात बैठकें",
              "सरकार ने सभी दलों से संसद चलने देने की अपील की",
              "विपक्ष मतदाता सूची पुनरीक्षण, आदिवासी अधिकारों और बैंकिंग विधेयक पर बहस चाहता है",
              "भाजपा राष्ट्रीय कार्यकारिणी ने प्रधानमंत्री मोदी की तारीफ़ की और कांग्रेस की आलोचना की"
            ]
          },
          "source": {
            "name": "Outlook",
            "url": "https://www.outlookindia.com/national/all-party-meet-today-ahead-of-winter-session-opposition-flags-short-duration"
          },
          "questions": [
            {
              "q": {
                "en": "Who chaired Sunday's all-party meeting?",
                "hi": "रविवार की सर्वदलीय बैठक की अध्यक्षता किसने की?"
              },
              "options": {
                "en": [
                  "Amit Shah",
                  "Rajnath Singh",
                  "Mallikarjun Kharge"
                ],
                "hi": [
                  "अमित शाह",
                  "राजनाथ सिंह",
                  "मल्लिकार्जुन खड़गे"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How many sittings will the winter session have?",
                "hi": "शीतकालीन सत्र में कितनी बैठकें होंगी?"
              },
              "options": {
                "en": [
                  "Seven",
                  "Ten",
                  "Fifteen"
                ],
                "hi": [
                  "सात",
                  "दस",
                  "पंद्रह"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which party held its National Executive meeting in Delhi?",
                "hi": "किस दल की राष्ट्रीय कार्यकारिणी बैठक दिल्ली में हुई?"
              },
              "options": {
                "en": [
                  "Congress",
                  "Samajwadi Party",
                  "BJP"
                ],
                "hi": [
                  "कांग्रेस",
                  "समाजवादी पार्टी",
                  "भाजपा"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-21-b",
          "unlock": "2026-12-21",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "🏦",
          "title": {
            "en": "Bill would let foreign investors own up to 49% of government banks",
            "hi": "विधेयक से सरकारी बैंकों में 49% तक विदेशी निवेश की छूट मिलेगी"
          },
          "body": {
            "en": "The government plans to bring a new bill in the winter session that would change the rules for public sector banks, such as the State Bank of India.\n\nThe Banking Corporate Governance Reforms Bill, 2026 would raise the limit on foreign investment in these banks from 20% to 49%. The government says it will still own and control the banks.\n\nThe government says the change will help the banks raise money from around the world and bring their rules in line with good practice in other countries. The bill would also change how bank boards work. Every board would need at least one woman independent director, and the banks would look for directors with skills in technology, risk and green finance.\n\nThe bill would amend three older laws, including the State Bank of India Act of 1955.\n\nThe Congress has said it will oppose the bill strongly. Its leader Jairam Ramesh called it a first step towards selling off the banks, and linked it to the trade deal with the US, which he called one-sided.",
            "hi": "सरकार शीतकालीन सत्र में एक नया विधेयक लाने की तैयारी में है, जिससे भारतीय स्टेट बैंक जैसे सरकारी बैंकों के नियम बदलेंगे।\n\nबैंकिंग कॉरपोरेट गवर्नेंस सुधार विधेयक, 2026 के तहत इन बैंकों में विदेशी निवेश की सीमा 20% से बढ़ाकर 49% की जाएगी। सरकार का कहना है कि बैंकों का मालिकाना हक़ और नियंत्रण उसी के पास रहेगा।\n\nसरकार के मुताबिक़ इससे बैंक दुनिया भर से पैसा जुटा सकेंगे और उनके नियम दूसरे देशों के अच्छे तौर-तरीक़ों के बराबर होंगे। विधेयक से बैंकों के बोर्ड के कामकाज में भी बदलाव होगा। हर बोर्ड में कम से कम एक महिला स्वतंत्र निदेशक ज़रूरी होगी, और तकनीक, जोखिम और हरित वित्त की जानकारी रखने वाले निदेशक लाए जाएँगे।\n\nयह विधेयक तीन पुराने क़ानूनों में बदलाव करेगा, जिनमें 1955 का भारतीय स्टेट बैंक अधिनियम भी शामिल है।\n\nकांग्रेस ने कहा है कि वह इस विधेयक का पूरी ताक़त से विरोध करेगी। पार्टी नेता जयराम रमेश ने इसे बैंकों को बेचने की दिशा में पहला क़दम बताया और इसे अमेरिका के साथ हुए व्यापार समझौते से जोड़ा, जिसे उन्होंने एकतरफ़ा कहा।"
          },
          "points": {
            "en": [
              "Foreign investment limit in public sector banks to rise from 20% to 49%",
              "Government says it will keep ownership and control of the banks",
              "Every bank board must have at least one woman independent director",
              "Congress says it will oppose the bill, calling it a step towards privatisation"
            ],
            "hi": [
              "सरकारी बैंकों में विदेशी निवेश की सीमा 20% से बढ़कर 49% होगी",
              "सरकार का कहना है कि बैंकों का मालिकाना हक़ और नियंत्रण उसी के पास रहेगा",
              "हर बैंक बोर्ड में कम से कम एक महिला स्वतंत्र निदेशक ज़रूरी",
              "कांग्रेस ने विरोध का एलान किया, इसे निजीकरण की ओर क़दम बताया"
            ]
          },
          "source": {
            "name": "ETV Bharat",
            "url": "https://www.etvbharat.com/en/business/govt-to-introduce-bill-to-align-psu-banks-governance-with-modern-global-standards-enn26121708356"
          },
          "questions": [
            {
              "q": {
                "en": "What would the new limit on foreign investment in government banks be?",
                "hi": "सरकारी बैंकों में विदेशी निवेश की नई सीमा कितनी होगी?"
              },
              "options": {
                "en": [
                  "26%",
                  "49%",
                  "74%"
                ],
                "hi": [
                  "26%",
                  "49%",
                  "74%"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "What is the limit on foreign investment in these banks now?",
                "hi": "अभी इन बैंकों में विदेशी निवेश की सीमा कितनी है?"
              },
              "options": {
                "en": [
                  "10%",
                  "35%",
                  "20%"
                ],
                "hi": [
                  "10%",
                  "35%",
                  "20%"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Which party said it will oppose the bill strongly?",
                "hi": "किस दल ने कहा कि वह विधेयक का पूरी ताक़त से विरोध करेगा?"
              },
              "options": {
                "en": [
                  "Congress",
                  "BJP",
                  "Shiv Sena"
                ],
                "hi": [
                  "कांग्रेस",
                  "भाजपा",
                  "शिवसेना"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-21-c",
          "unlock": "2026-12-21",
          "category": {
            "en": "Ambala",
            "hi": "अंबाला"
          },
          "icon": "🏥",
          "title": {
            "en": "Ultrasound tests stop for a day at Ambala City civil hospital",
            "hi": "अंबाला शहर के नागरिक अस्पताल में एक दिन ठप रही अल्ट्रासाउंड सेवा"
          },
          "body": {
            "en": "Patients who came for ultrasound tests at the civil hospital in Ambala City on Saturday had to go home without them.\n\nMany had booked their tests in advance. Older people, women and patients in pain from faraway villages waited outside the ultrasound room for hours, but no doctor came. A pregnant woman was among those waiting.\n\nPatients were told that the hospital's only radiologist, the doctor who does the scans, had been sent on duty to the hospital in Narayangarh. The doctor who was meant to stand in for him also did not come.\n\nPatients said they were given no clear information while they waited. Many worried that they would now have to pay for a scan at a private centre, on top of the money they had already spent on travel.\n\nChief Medical Officer Dr Renu Berry said another doctor had been arranged for ultrasound work for one day, and that Saturday's problem would be kept in mind in future.",
            "hi": "शनिवार को अंबाला शहर के नागरिक अस्पताल में अल्ट्रासाउंड कराने आए मरीज़ों को बिना जाँच के ही घर लौटना पड़ा।\n\nकई मरीज़ों ने पहले से जाँच का समय ले रखा था। बुज़ुर्ग, महिलाएँ और दूर के गाँवों से आए दर्द से परेशान मरीज़ घंटों अल्ट्रासाउंड कक्ष के बाहर इंतज़ार करते रहे, लेकिन कोई डॉक्टर नहीं आया। इंतज़ार करने वालों में एक गर्भवती महिला भी थी।\n\nमरीज़ों को बताया गया कि अस्पताल के इकलौते रेडियोलॉजिस्ट, यानी जाँच करने वाले डॉक्टर, की ड्यूटी नारायणगढ़ के अस्पताल में लगा दी गई है। जिस डॉक्टर को उनकी जगह आना था, वे भी नहीं आए।\n\nमरीज़ों का कहना था कि इंतज़ार के दौरान उन्हें कोई साफ़ जानकारी नहीं दी गई। कई लोगों को चिंता थी कि अब उन्हें किसी निजी केंद्र पर पैसे देकर जाँच करानी पड़ेगी, जबकि आने-जाने का ख़र्च वे पहले ही कर चुके थे।\n\nमुख्य चिकित्सा अधिकारी डॉ. रेणु बेरी ने कहा कि एक दिन के लिए अल्ट्रासाउंड के काम के लिए दूसरे डॉक्टर की व्यवस्था की गई थी, और शनिवार की परेशानी का आगे ध्यान रखा जाएगा।"
          },
          "points": {
            "en": [
              "No ultrasound tests at the Ambala City civil hospital on Saturday",
              "The only radiologist was on duty in Narayangarh; the stand-in did not come",
              "Patients, including older people and a pregnant woman, waited for hours",
              "The Chief Medical Officer says the problem will be kept in mind in future"
            ],
            "hi": [
              "शनिवार को अंबाला शहर के नागरिक अस्पताल में अल्ट्रासाउंड नहीं हुए",
              "इकलौते रेडियोलॉजिस्ट की ड्यूटी नारायणगढ़ में थी, उनकी जगह आने वाले डॉक्टर भी नहीं आए",
              "बुज़ुर्गों और एक गर्भवती महिला समेत मरीज़ घंटों इंतज़ार करते रहे",
              "मुख्य चिकित्सा अधिकारी ने कहा कि आगे इसका ध्यान रखा जाएगा"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/ultrasound-services-at-city-hospital-remained-suspended-patients-returned-disappointed-ambala-news-c-36-1-amb1002-174326-2026-12-20"
          },
          "questions": [
            {
              "q": {
                "en": "Where had the hospital's only radiologist been sent on duty?",
                "hi": "अस्पताल के इकलौते रेडियोलॉजिस्ट की ड्यूटी कहाँ लगाई गई थी?"
              },
              "options": {
                "en": [
                  "Narayangarh",
                  "Panchkula",
                  "Kurukshetra"
                ],
                "hi": [
                  "नारायणगढ़",
                  "पंचकूला",
                  "कुरुक्षेत्र"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "On which day did the ultrasound service stop?",
                "hi": "अल्ट्रासाउंड सेवा किस दिन ठप रही?"
              },
              "options": {
                "en": [
                  "Monday",
                  "Saturday",
                  "Wednesday"
                ],
                "hi": [
                  "सोमवार",
                  "शनिवार",
                  "बुधवार"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "What were many patients worried about?",
                "hi": "कई मरीज़ों को किस बात की चिंता थी?"
              },
              "options": {
                "en": [
                  "Losing their ration cards",
                  "The hospital closing for good",
                  "Paying for a scan at a private centre"
                ],
                "hi": [
                  "राशन कार्ड छिन जाने की",
                  "अस्पताल हमेशा के लिए बंद होने की",
                  "निजी केंद्र पर पैसे देकर जाँच कराने की"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-21-d",
          "unlock": "2026-12-21",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "India women beat South Africa by 130 runs to win ODI series",
            "hi": "भारतीय महिला टीम ने दक्षिण अफ़्रीका को 130 रन से हराकर वनडे सीरीज़ जीती"
          },
          "body": {
            "en": "India's women's cricket team has won the one-day series in South Africa with a match to spare. In the second ODI at Newlands in Cape Town, India won by 130 runs and took an unbeatable 2-0 lead in the three-match series.\n\nIndia batted first and made 366 for 5 in 50 overs, their highest ODI score against South Africa. Harmanpreet Kaur scored 98, just missing a century. Shafali Verma made 75 and Smriti Mandhana 66. Wicketkeeper Richa Ghosh hit an unbeaten 79 off only 47 balls.\n\nSouth Africa were bowled out for 236 in 46 overs. Nadine de Klerk was their top scorer with 56. For India, Sayali Satghare took 4 wickets for 43 runs.\n\nThe third and last ODI is in Bloemfontein on Tuesday. After that, the two teams move to Benoni for three T20 matches.",
            "hi": "भारतीय महिला क्रिकेट टीम ने एक मैच बाक़ी रहते दक्षिण अफ़्रीका में वनडे सीरीज़ जीत ली है। केप टाउन के न्यूलैंड्स में दूसरे वनडे में भारत ने 130 रन से जीत दर्ज की और तीन मैचों की सीरीज़ में 2-0 की अजेय बढ़त ले ली।\n\nभारत ने पहले बल्लेबाज़ी करते हुए 50 ओवर में 5 विकेट पर 366 रन बनाए। यह दक्षिण अफ़्रीका के ख़िलाफ़ वनडे में भारत का सबसे बड़ा स्कोर है। हरमनप्रीत कौर ने 98 रन बनाए और शतक से बस चूक गईं। शेफाली वर्मा ने 75 और स्मृति मंधाना ने 66 रन बनाए। विकेटकीपर ऋचा घोष ने सिर्फ़ 47 गेंदों पर नाबाद 79 रन ठोके।\n\nदक्षिण अफ़्रीका की टीम 46 ओवर में 236 रन पर सिमट गई। उसकी ओर से नादिन डी क्लर्क ने सबसे ज़्यादा 56 रन बनाए। भारत के लिए सायली सतघरे ने 43 रन देकर 4 विकेट लिए।\n\nतीसरा और आख़िरी वनडे मंगलवार को ब्लूमफ़ोन्टेन में होगा। इसके बाद दोनों टीमें तीन टी20 मैचों के लिए बेनोनी जाएँगी।"
          },
          "points": {
            "en": [
              "India women won the second ODI in Cape Town by 130 runs",
              "India's 366 for 5 is their best ODI score against South Africa",
              "Harmanpreet Kaur made 98; Sayali Satghare took 4 wickets",
              "Last ODI in Bloemfontein on Tuesday, then three T20s in Benoni"
            ],
            "hi": [
              "भारतीय महिलाओं ने केप टाउन में दूसरा वनडे 130 रन से जीता",
              "5 विकेट पर 366 रन दक्षिण अफ़्रीका के ख़िलाफ़ भारत का सबसे बड़ा वनडे स्कोर",
              "हरमनप्रीत कौर के 98 रन; सायली सतघरे के 4 विकेट",
              "आख़िरी वनडे मंगलवार को ब्लूमफ़ोन्टेन में, फिर बेनोनी में तीन टी20"
            ]
          },
          "source": {
            "name": "ETV Bharat",
            "url": "https://www.etvbharat.com/en/sports/ind-w-vs-sa-w-2nd-odi-india-win-series-with-130-run-victory-in-second-match-in-cape-town-enn26122000508"
          },
          "questions": [
            {
              "q": {
                "en": "By how many runs did India win the second ODI?",
                "hi": "भारत ने दूसरा वनडे कितने रन से जीता?"
              },
              "options": {
                "en": [
                  "96 runs",
                  "130 runs",
                  "13 runs"
                ],
                "hi": [
                  "96 रन",
                  "130 रन",
                  "13 रन"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How many runs did Harmanpreet Kaur score?",
                "hi": "हरमनप्रीत कौर ने कितने रन बनाए?"
              },
              "options": {
                "en": [
                  "98",
                  "79",
                  "66"
                ],
                "hi": [
                  "98",
                  "79",
                  "66"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Where will the third ODI be played?",
                "hi": "तीसरा वनडे कहाँ खेला जाएगा?"
              },
              "options": {
                "en": [
                  "Cape Town",
                  "Benoni",
                  "Bloemfontein"
                ],
                "hi": [
                  "केप टाउन",
                  "बेनोनी",
                  "ब्लूमफ़ोन्टेन"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-21-e",
          "unlock": "2026-12-21",
          "category": {
            "en": "Science",
            "hi": "विज्ञान"
          },
          "icon": "🔬",
          "title": {
            "en": "India's big science festival opens its labs to visitors in Pune",
            "hi": "पुणे में बड़ा विज्ञान महोत्सव, आम लोगों के लिए खुलीं प्रयोगशालाएँ"
          },
          "body": {
            "en": "The 12th India International Science Festival is under way in Pune. It began on 19 December and ends on Tuesday, 22 December. This is the first time Pune has hosted the festival.\n\nThe theme is \"India's Science, World's Future\". Events are being held in 17 working laboratories at five Pune institutions, including the National Chemical Laboratory and IISER Pune.\n\nThe festival is organised by the Department of Biotechnology together with Vijnana Bharati. Seven central ministries and departments and 16 national institutions are taking part.\n\nThere is plenty for ordinary visitors. A public exhibition shows India's work in space, defence and new technology, including Chandrayaan-3, Gaganyaan and the aircraft carrier INS Vikrant. Students can meet scientists, and children can join a \"science safari\" of hands-on activities.\n\nOne programme looks at the engineering of the Maratha forts. Nobel Prize winner Sir Tim Hunt is also giving a special lecture. The organisers expect about 60,000 visitors.",
            "hi": "12वाँ भारत अंतरराष्ट्रीय विज्ञान महोत्सव पुणे में चल रहा है। यह 19 दिसंबर को शुरू हुआ और मंगलवार, 22 दिसंबर को ख़त्म होगा। पुणे पहली बार इस महोत्सव की मेज़बानी कर रहा है।\n\nइसका विषय है \"भारत का विज्ञान, विश्व का भविष्य\"। कार्यक्रम पुणे के पाँच संस्थानों की 17 चालू प्रयोगशालाओं में हो रहे हैं, जिनमें राष्ट्रीय रासायनिक प्रयोगशाला और आईआईएसईआर पुणे शामिल हैं।\n\nमहोत्सव का आयोजन जैव प्रौद्योगिकी विभाग और विज्ञान भारती मिलकर कर रहे हैं। इसमें केंद्र के सात मंत्रालय और विभाग तथा 16 राष्ट्रीय संस्थान हिस्सा ले रहे हैं।\n\nआम लोगों के लिए भी यहाँ बहुत कुछ है। एक सार्वजनिक प्रदर्शनी में अंतरिक्ष, रक्षा और नई तकनीक में भारत का काम दिखाया जा रहा है, जिसमें चंद्रयान-3, गगनयान और विमानवाहक पोत आईएनएस विक्रांत शामिल हैं। विद्यार्थी वैज्ञानिकों से मिल सकते हैं और बच्चे ख़ुद करके सीखने वाली \"साइंस सफ़ारी\" में हिस्सा ले सकते हैं।\n\nएक कार्यक्रम मराठा किलों की इंजीनियरिंग पर है। नोबेल पुरस्कार विजेता सर टिम हंट का विशेष व्याख्यान भी है। आयोजकों को लगभग 60,000 लोगों के आने की उम्मीद है।"
          },
          "points": {
            "en": [
              "12th India International Science Festival in Pune, 19–22 December",
              "Theme: \"India's Science, World's Future\"",
              "Public exhibition on Chandrayaan-3, Gaganyaan and INS Vikrant",
              "About 60,000 visitors expected"
            ],
            "hi": [
              "12वाँ भारत अंतरराष्ट्रीय विज्ञान महोत्सव पुणे में, 19 से 22 दिसंबर",
              "विषय: \"भारत का विज्ञान, विश्व का भविष्य\"",
              "चंद्रयान-3, गगनयान और आईएनएस विक्रांत पर सार्वजनिक प्रदर्शनी",
              "लगभग 60,000 लोगों के आने की उम्मीद"
            ]
          },
          "source": {
            "name": "ETV Bharat",
            "url": "https://www.etvbharat.com/en/bharat/iisf-2026-to-showcase-indias-scientific-innovations-bring-together-students-researchers-and-industry-in-pune-from-december-19-enn26111807767"
          },
          "questions": [
            {
              "q": {
                "en": "Which city is hosting this year's science festival?",
                "hi": "इस साल का विज्ञान महोत्सव किस शहर में हो रहा है?"
              },
              "options": {
                "en": [
                  "Pune",
                  "Hyderabad",
                  "Goa"
                ],
                "hi": [
                  "पुणे",
                  "हैदराबाद",
                  "गोवा"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which edition of the festival is this?",
                "hi": "यह महोत्सव का कौन-सा संस्करण है?"
              },
              "options": {
                "en": [
                  "5th",
                  "12th",
                  "20th"
                ],
                "hi": [
                  "5वाँ",
                  "12वाँ",
                  "20वाँ"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which Indian space mission is shown at the public exhibition?",
                "hi": "सार्वजनिक प्रदर्शनी में भारत का कौन-सा अंतरिक्ष मिशन दिखाया जा रहा है?"
              },
              "options": {
                "en": [
                  "Apollo 11",
                  "Voyager",
                  "Chandrayaan-3"
                ],
                "hi": [
                  "अपोलो 11",
                  "वॉयेजर",
                  "चंद्रयान-3"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-22-a",
          "unlock": "2026-12-22",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🏛️",
          "title": {
            "en": "Winter session's first day: protests stop both Houses; GST bills introduced",
            "hi": "शीतकालीन सत्र का पहला दिन: हंगामे से दोनों सदन स्थगित, जीएसटी विधेयक पेश"
          },
          "body": {
            "en": "Parliament's winter session began on Monday, but both Houses were adjourned for the day after opposition protests.\n\nIn the Lok Sabha, opposition MPs led by Rahul Gandhi protested over the rights of tribal people in Chhattisgarh and the special revision of voter lists. Speaker Om Birla said he would not allow planned disruptions and asked members for meaningful debate. Question Hour ran for a short time, and the House was adjourned for the day at 3:31 pm.\n\nBefore that, Finance Minister Nirmala Sitharaman introduced three GST amendment bills. They raise the limit for prosecution in tax cases to ₹5 crore and promise faster refunds. Commerce Minister Piyush Goyal said the India–EU trade deal will give 99.5% of India's exports, by value, easier entry to Europe.\n\nIn the Rajya Sabha, Chairman C P Radhakrishnan turned down a notice from Mallikarjun Kharge on tribal rights, and Congress members walked out. Kharge said the session is too short and that Parliament should sit for at least 15 days. Prime Minister Narendra Modi asked all MPs to work together.",
            "hi": "संसद का शीतकालीन सत्र सोमवार को शुरू हुआ, लेकिन विपक्ष के विरोध के बाद दोनों सदनों की कार्यवाही दिन भर के लिए स्थगित कर दी गई।\n\nलोकसभा में राहुल गांधी के नेतृत्व में विपक्षी सांसदों ने छत्तीसगढ़ में आदिवासियों के अधिकारों और मतदाता सूचियों के विशेष पुनरीक्षण को लेकर विरोध किया। लोकसभा अध्यक्ष ओम बिरला ने कहा कि वे सोची-समझी रुकावट नहीं होने देंगे और सदस्यों से सार्थक बहस की अपील की। प्रश्नकाल थोड़ी देर चला, और दोपहर 3:31 बजे सदन दिन भर के लिए स्थगित हो गया।\n\nइससे पहले वित्त मंत्री निर्मला सीतारमण ने जीएसटी में बदलाव के तीन विधेयक पेश किए। इनमें टैक्स मामलों में मुक़दमे की सीमा बढ़ाकर ₹5 करोड़ की गई है और रिफ़ंड जल्दी देने का वादा है। वाणिज्य मंत्री पीयूष गोयल ने कहा कि भारत-यूरोपीय संघ व्यापार समझौते से मूल्य के हिसाब से भारत के 99.5% निर्यात को यूरोप में आसान पहुँच मिलेगी।\n\nराज्यसभा में सभापति सी. पी. राधाकृष्णन ने आदिवासी अधिकारों पर मल्लिकार्जुन खड़गे का नोटिस नामंज़ूर कर दिया, जिसके बाद कांग्रेस सदस्यों ने वॉकआउट किया। खड़गे ने कहा कि सत्र बहुत छोटा है और संसद को कम से कम 15 दिन चलना चाहिए। प्रधानमंत्री नरेंद्र मोदी ने सभी सांसदों से मिलकर काम करने को कहा।"
          },
          "points": {
            "en": [
              "Both Houses adjourned for the day amid opposition protests",
              "Opposition raised tribal rights in Chhattisgarh and the voter-list revision",
              "Three GST amendment bills introduced in the Lok Sabha",
              "Kharge says the session is too short; PM asks MPs to work together"
            ],
            "hi": [
              "विपक्ष के विरोध के बीच दोनों सदन दिन भर के लिए स्थगित",
              "विपक्ष ने छत्तीसगढ़ में आदिवासी अधिकारों और मतदाता सूची पुनरीक्षण का मुद्दा उठाया",
              "लोकसभा में जीएसटी में बदलाव के तीन विधेयक पेश",
              "खड़गे ने सत्र को बहुत छोटा बताया; प्रधानमंत्री ने सांसदों से मिलकर काम करने को कहा"
            ]
          },
          "source": {
            "name": "The Tribune",
            "url": "https://www.tribuneindia.com/live-blog/delhi/parliament-winter-session-live-sir-tribal-rights-price-rise-top-oppositions-agenda/"
          },
          "questions": [
            {
              "q": {
                "en": "How many GST amendment bills did the Finance Minister introduce?",
                "hi": "वित्त मंत्री ने जीएसटी में बदलाव के कितने विधेयक पेश किए?"
              },
              "options": {
                "en": [
                  "One",
                  "Two",
                  "Three"
                ],
                "hi": [
                  "एक",
                  "दो",
                  "तीन"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Which state's tribal rights did the opposition protest about?",
                "hi": "विपक्ष ने किस राज्य के आदिवासी अधिकारों को लेकर विरोध किया?"
              },
              "options": {
                "en": [
                  "Chhattisgarh",
                  "Odisha",
                  "Jharkhand"
                ],
                "hi": [
                  "छत्तीसगढ़",
                  "ओडिशा",
                  "झारखंड"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Who turned down Kharge's notice in the Rajya Sabha?",
                "hi": "राज्यसभा में खड़गे का नोटिस किसने नामंज़ूर किया?"
              },
              "options": {
                "en": [
                  "Om Birla",
                  "C P Radhakrishnan",
                  "Kiren Rijiju"
                ],
                "hi": [
                  "ओम बिरला",
                  "सी. पी. राधाकृष्णन",
                  "किरेन रिजिजू"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-22-b",
          "unlock": "2026-12-22",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📉",
          "title": {
            "en": "Government bank shares tumble; Sensex falls 377 points",
            "hi": "सरकारी बैंकों के शेयर लुढ़के; सेंसेक्स 377 अंक गिरा"
          },
          "body": {
            "en": "Share markets fell on Monday, led by a sharp drop in government-owned banks.\n\nThe Sensex closed 377 points lower at 83,278, and the Nifty fell 166 points to 25,563. The Nifty PSU Bank index, which tracks state-owned banks, dropped 4.3%, and all 12 banks in it ended lower.\n\nBank of Maharashtra fell the most, about 6.6%, after reports of a cyber fraud in which money was taken from some of its accounts. Bank of India, Indian Bank, Union Bank and Punjab National Bank fell between 5% and 6.5%. SBI slipped 2.6%.\n\nAnalysts also pointed to a delay in the plan to let foreign investors own up to 49% of government banks, and to worries about bad loans in drought-hit areas. Pharma shares were weak too: Dr Reddy's fell after a setback from the US drug regulator.\n\nCostly oil added to the pressure. Brent crude rose to about $90 a barrel because of attacks on oil facilities and tankers in the Middle East. Titan and Infosys were among the few gainers.",
            "hi": "सोमवार को शेयर बाज़ार गिरा, और सबसे ज़्यादा गिरावट सरकारी बैंकों में रही।\n\nसेंसेक्स 377 अंक गिरकर 83,278 पर बंद हुआ, और निफ़्टी 166 अंक गिरकर 25,563 पर आ गया। सरकारी बैंकों का हाल बताने वाला निफ़्टी पीएसयू बैंक सूचकांक 4.3% टूटा, और इसके सभी 12 बैंक नुक़सान में बंद हुए।\n\nसबसे ज़्यादा, लगभग 6.6%, बैंक ऑफ़ महाराष्ट्र गिरा। ख़बरें आई थीं कि साइबर धोखाधड़ी में इसके कुछ खातों से पैसा निकाल लिया गया। बैंक ऑफ़ इंडिया, इंडियन बैंक, यूनियन बैंक और पंजाब नेशनल बैंक 5% से 6.5% तक गिरे। एसबीआई 2.6% फिसला।\n\nविश्लेषकों ने यह भी कहा कि सरकारी बैंकों में विदेशी निवेशकों को 49% तक हिस्सेदारी देने की योजना में देरी हो रही है, और सूखे वाले इलाक़ों में कर्ज़ न लौटने की चिंता भी है। दवा कंपनियों के शेयर भी कमज़ोर रहे: अमेरिकी दवा नियामक से झटका लगने पर डॉ. रेड्डीज़ गिरा।\n\nमहँगे तेल ने भी दबाव बढ़ाया। पश्चिम एशिया में तेल ठिकानों और टैंकरों पर हमलों के कारण ब्रेंट कच्चा तेल लगभग 90 डॉलर प्रति बैरल पहुँच गया। टाइटन और इंफ़ोसिस उन गिने-चुने शेयरों में थे जो बढ़े।"
          },
          "points": {
            "en": [
              "Sensex fell 377 points to 83,278; Nifty closed at 25,563",
              "PSU Bank index dropped 4.3%, with all 12 banks lower",
              "Bank of Maharashtra fell most after reports of a cyber fraud",
              "Brent crude near $90 a barrel added pressure"
            ],
            "hi": [
              "सेंसेक्स 377 अंक गिरकर 83,278 पर; निफ़्टी 25,563 पर बंद",
              "पीएसयू बैंक सूचकांक 4.3% गिरा, सभी 12 बैंक नुक़सान में",
              "साइबर धोखाधड़ी की ख़बरों के बाद बैंक ऑफ़ महाराष्ट्र सबसे ज़्यादा गिरा",
              "ब्रेंट कच्चा तेल लगभग 90 डॉलर प्रति बैरल, बाज़ार पर दबाव"
            ]
          },
          "source": {
            "name": "Business Standard",
            "url": "https://www.business-standard.com/amp/markets/news/nifty-psu-bank-index-tumbles-4-3-as-cyberattack-fears-add-to-sector-woes-126122101053_1.html"
          },
          "questions": [
            {
              "q": {
                "en": "Which bank's shares fell the most?",
                "hi": "किस बैंक के शेयर सबसे ज़्यादा गिरे?"
              },
              "options": {
                "en": [
                  "SBI",
                  "Punjab National Bank",
                  "Bank of Maharashtra"
                ],
                "hi": [
                  "एसबीआई",
                  "पंजाब नेशनल बैंक",
                  "बैंक ऑफ़ महाराष्ट्र"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How much did the PSU Bank index fall?",
                "hi": "पीएसयू बैंक सूचकांक कितना गिरा?"
              },
              "options": {
                "en": [
                  "1.2%",
                  "4.3%",
                  "9.5%"
                ],
                "hi": [
                  "1.2%",
                  "4.3%",
                  "9.5%"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "About how much did Brent crude cost per barrel?",
                "hi": "ब्रेंट कच्चे तेल का दाम लगभग कितना प्रति बैरल था?"
              },
              "options": {
                "en": [
                  "$90",
                  "$60",
                  "$120"
                ],
                "hi": [
                  "90 डॉलर",
                  "60 डॉलर",
                  "120 डॉलर"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-22-c",
          "unlock": "2026-12-22",
          "category": {
            "en": "Regional",
            "hi": "क्षेत्रीय"
          },
          "icon": "🛏️",
          "title": {
            "en": "37 sleeping pods coming to Ambala Cantt railway station",
            "hi": "अंबाला छावनी रेलवे स्टेशन पर बनेंगे 37 स्लीपिंग पॉड"
          },
          "body": {
            "en": "Passengers waiting for trains at Ambala Cantonment railway station will soon be able to rest in a sleeping pod.\n\nThe station's old reservation centre is being turned into 37 modern pods, small private sleeping spaces with single and double beds. A cafeteria will also be built in the same place. A contracted agency has already started the work.\n\nPassengers will not have to pay for a whole day. The charge will be by the hour, much like a parking fee. A starting rate of ₹100 is being considered, but the railways have not yet given final approval. No date has been given for when the pods will open.\n\nAmbala Cantt is one of the busiest junctions in north India, and many travellers wait there for connecting trains, often late at night or early in the morning.",
            "hi": "अंबाला छावनी रेलवे स्टेशन पर ट्रेन का इंतज़ार करने वाले यात्री जल्द ही स्लीपिंग पॉड में आराम कर सकेंगे।\n\nस्टेशन के पुराने आरक्षण केंद्र को 37 आधुनिक पॉड में बदला जा रहा है। ये सोने के लिए छोटी, निजी जगहें होंगी, जिनमें सिंगल और डबल बेड होंगे। इसी जगह एक कैफ़ेटेरिया भी बनेगा। ठेके पर ली गई एक एजेंसी ने काम शुरू कर दिया है।\n\nयात्रियों को पूरे दिन का किराया नहीं देना होगा। पार्किंग शुल्क की तरह घंटे के हिसाब से पैसा लगेगा। शुरुआती दर ₹100 रखने पर विचार हो रहा है, लेकिन रेलवे की अंतिम मंज़ूरी अभी बाक़ी है। पॉड कब खुलेंगे, इसकी कोई तारीख़ नहीं बताई गई है।\n\nअंबाला छावनी उत्तर भारत के सबसे व्यस्त जंक्शनों में से एक है। बहुत से यात्री यहाँ दूसरी ट्रेन पकड़ने के लिए इंतज़ार करते हैं, अक्सर देर रात या सुबह-सुबह।"
          },
          "points": {
            "en": [
              "37 sleeping pods with single and double beds",
              "Built in the station's old reservation centre, with a cafeteria",
              "Hourly charge, like a parking fee; ₹100 starting rate under consideration",
              "Final railway approval for the rate still awaited"
            ],
            "hi": [
              "सिंगल और डबल बेड वाले 37 स्लीपिंग पॉड",
              "स्टेशन के पुराने आरक्षण केंद्र में बनेंगे, साथ में कैफ़ेटेरिया",
              "पार्किंग की तरह घंटे के हिसाब से शुल्क; ₹100 की शुरुआती दर पर विचार",
              "दर पर रेलवे की अंतिम मंज़ूरी अभी बाक़ी"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/37-sleeping-pods-will-be-built-at-the-cantonment-railway-station-ambala-news-c-36-1-amb1001-174344-2026-12-21"
          },
          "questions": [
            {
              "q": {
                "en": "How many sleeping pods are being built?",
                "hi": "कितने स्लीपिंग पॉड बनाए जा रहे हैं?"
              },
              "options": {
                "en": [
                  "17",
                  "37",
                  "73"
                ],
                "hi": [
                  "17",
                  "37",
                  "73"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How will passengers be charged?",
                "hi": "यात्रियों से पैसा किस हिसाब से लिया जाएगा?"
              },
              "options": {
                "en": [
                  "By the hour",
                  "By the week",
                  "A fixed yearly pass"
                ],
                "hi": [
                  "घंटे के हिसाब से",
                  "हफ़्ते के हिसाब से",
                  "सालाना पास से"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "What is the pods' space being made from?",
                "hi": "पॉड किस जगह को बदलकर बनाए जा रहे हैं?"
              },
              "options": {
                "en": [
                  "A parking lot",
                  "A waiting hall",
                  "The old reservation centre"
                ],
                "hi": [
                  "पार्किंग",
                  "प्रतीक्षालय",
                  "पुराना आरक्षण केंद्र"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-22-d",
          "unlock": "2026-12-22",
          "category": {
            "en": "Sport",
            "hi": "खेल"
          },
          "icon": "🏏",
          "title": {
            "en": "India's under-19 women keep the Asia Cup, beating Sri Lanka by 65 runs",
            "hi": "भारत की अंडर-19 महिला टीम ने श्रीलंका को 65 रन से हराकर एशिया कप बरकरार रखा"
          },
          "body": {
            "en": "India's under-19 women's cricket team won the T20 Asia Cup final in Dubai, beating Sri Lanka by 65 runs. It is India's second title in a row.\n\nBatting first, India made 172 for 4 in 20 overs. Ira Jadhav top-scored with 50 off 41 balls. Deeya Yadav made 40, and Nidhi Mahto hit a quick 34 not out off just 17 balls.\n\nSri Lanka never got going. They were 14 for 2 after the first six overs, and no batter scored more than 18. They finished on 107 for 9. Uma Kashvi took 2 wickets for 14 runs and was named Player of the Match. Maitry Maniyar took 2 for 11. The team is captained by Bhavika Ahire.\n\nAfter the match, the Indian players did not take the trophy from Mohsin Naqvi, who heads the Asian Cricket Council and Pakistan's cricket board. They celebrated on the stage without it, as India's men's team did after the 2025 Asia Cup.",
            "hi": "भारत की अंडर-19 महिला क्रिकेट टीम ने दुबई में टी20 एशिया कप के फ़ाइनल में श्रीलंका को 65 रन से हरा दिया। यह भारत का लगातार दूसरा ख़िताब है।\n\nपहले बल्लेबाज़ी करते हुए भारत ने 20 ओवर में 4 विकेट पर 172 रन बनाए। ईरा जाधव ने 41 गेंदों पर सबसे ज़्यादा 50 रन बनाए। दीया यादव ने 40 रन जोड़े, और निधि महतो ने सिर्फ़ 17 गेंदों पर तेज़ 34 रन बनाए और नाबाद रहीं।\n\nश्रीलंका की पारी कभी रफ़्तार नहीं पकड़ पाई। पहले छह ओवर के बाद स्कोर 2 विकेट पर 14 था, और कोई बल्लेबाज़ 18 से ज़्यादा रन नहीं बना सकी। टीम 9 विकेट पर 107 रन ही बना पाई। उमा कश्वी ने 14 रन देकर 2 विकेट लिए और प्लेयर ऑफ़ द मैच बनीं। मैत्री मनियार ने 11 रन देकर 2 विकेट लिए। टीम की कप्तान भाविका अहिरे हैं।\n\nमैच के बाद भारतीय खिलाड़ियों ने एशियाई क्रिकेट परिषद और पाकिस्तान क्रिकेट बोर्ड के प्रमुख मोहसिन नक़वी से ट्रॉफ़ी नहीं ली। उन्होंने ट्रॉफ़ी के बिना ही मंच पर जश्न मनाया, जैसा भारत की पुरुष टीम ने 2025 के एशिया कप के बाद किया था।"
          },
          "points": {
            "en": [
              "India beat Sri Lanka by 65 runs in the final in Dubai",
              "Second Asia Cup title in a row for India's under-19 women",
              "Ira Jadhav made 50; Uma Kashvi was Player of the Match",
              "Players did not take the trophy from Mohsin Naqvi"
            ],
            "hi": [
              "दुबई में फ़ाइनल में भारत ने श्रीलंका को 65 रन से हराया",
              "भारत की अंडर-19 महिला टीम का लगातार दूसरा एशिया कप ख़िताब",
              "ईरा जाधव ने 50 रन बनाए; उमा कश्वी प्लेयर ऑफ़ द मैच",
              "खिलाड़ियों ने मोहसिन नक़वी से ट्रॉफ़ी नहीं ली"
            ]
          },
          "source": {
            "name": "Onmanorama",
            "url": "https://www.onmanorama.com/sports/cricket/2026/12/21/india-u-19-women-win-asia-cup-refuse-trophy-from-naqvi.html"
          },
          "questions": [
            {
              "q": {
                "en": "Where was the final played?",
                "hi": "फ़ाइनल कहाँ खेला गया?"
              },
              "options": {
                "en": [
                  "Colombo",
                  "Mumbai",
                  "Dubai"
                ],
                "hi": [
                  "कोलंबो",
                  "मुंबई",
                  "दुबई"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "By how many runs did India win?",
                "hi": "भारत कितने रन से जीता?"
              },
              "options": {
                "en": [
                  "65 runs",
                  "25 runs",
                  "105 runs"
                ],
                "hi": [
                  "65 रन",
                  "25 रन",
                  "105 रन"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Who was named Player of the Match?",
                "hi": "प्लेयर ऑफ़ द मैच किसे चुना गया?"
              },
              "options": {
                "en": [
                  "Ira Jadhav",
                  "Uma Kashvi",
                  "Bhavika Ahire"
                ],
                "hi": [
                  "ईरा जाधव",
                  "उमा कश्वी",
                  "भाविका अहिरे"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-22-e",
          "unlock": "2026-12-22",
          "category": {
            "en": "Science",
            "hi": "विज्ञान"
          },
          "icon": "✈️",
          "title": {
            "en": "Made-in-India trainer plane 'Ankur' joins the Air Force today",
            "hi": "भारत में बना प्रशिक्षण विमान 'अंकुर' आज वायुसेना में शामिल होगा"
          },
          "body": {
            "en": "The Indian Air Force formally takes in its first HTT-40 trainer aircraft, named 'Ankur', today at Tambaram Air Force Station in Tamil Nadu.\n\nThree of the planes, built by Hindustan Aeronautics Limited (HAL), join the fleet. Air Force chief Air Chief Marshal Ashutosh Dixit and the head of Training Command, Air Marshal S Shrinivas, will fly them during the ceremony, which also includes an air display.\n\nThe HTT-40 is a two-seat propeller plane on which new pilots will learn the basics: take-off, landing, stunts, night flying and flying in formation. It has a modern glass cockpit with screens, air conditioning, and ejection seats. It can fly at up to 450 km an hour.\n\nThe defence ministry ordered 70 of these trainers from HAL in March 2023 for about ₹6,828 crore. About 56% of the plane is made in India, and the aim is to raise this above 60%. More than 100 small Indian firms supply parts for it.",
            "hi": "भारतीय वायुसेना आज तमिलनाडु के तांबरम वायुसेना स्टेशन पर अपने पहले एचटीटी-40 प्रशिक्षण विमानों को औपचारिक रूप से शामिल कर रही है। इन विमानों का नाम 'अंकुर' रखा गया है।\n\nहिंदुस्तान एयरोनॉटिक्स लिमिटेड (एचएएल) के बनाए तीन विमान बेड़े में शामिल होंगे। समारोह में वायुसेना प्रमुख एयर चीफ़ मार्शल आशुतोष दीक्षित और ट्रेनिंग कमांड के प्रमुख एयर मार्शल एस. श्रीनिवास इन्हें उड़ाएँगे। इस मौक़े पर हवाई प्रदर्शन भी होगा।\n\nएचटीटी-40 दो सीटों वाला प्रोपेलर विमान है, जिस पर नए पायलट उड़ान की बुनियादी बातें सीखेंगे: उड़ान भरना, उतरना, करतब, रात में उड़ना और कतार में उड़ना। इसमें स्क्रीन वाला आधुनिक ग्लास कॉकपिट, एयर कंडीशनिंग और इजेक्शन सीटें हैं। यह 450 किलोमीटर प्रति घंटे तक की रफ़्तार से उड़ सकता है।\n\nरक्षा मंत्रालय ने मार्च 2023 में एचएएल को लगभग ₹6,828 करोड़ में ऐसे 70 विमानों का ऑर्डर दिया था। विमान का लगभग 56% हिस्सा भारत में बना है, और इसे 60% से ऊपर ले जाने का लक्ष्य है। 100 से ज़्यादा छोटी भारतीय कंपनियाँ इसके पुर्ज़े बनाती हैं।"
          },
          "points": {
            "en": [
              "Three HTT-40 'Ankur' trainers join the Air Force at Tambaram today",
              "Built by HAL; new pilots will learn basic flying on it",
              "70 ordered in March 2023 for about ₹6,828 crore",
              "About 56% made in India, with a target above 60%"
            ],
            "hi": [
              "तीन एचटीटी-40 'अंकुर' विमान आज तांबरम में वायुसेना में शामिल",
              "एचएएल ने बनाए; नए पायलट इन पर बुनियादी उड़ान सीखेंगे",
              "मार्च 2023 में लगभग ₹6,828 करोड़ में 70 विमानों का ऑर्डर",
              "लगभग 56% हिस्सा भारत में बना, 60% से ऊपर का लक्ष्य"
            ]
          },
          "source": {
            "name": "Swarajya",
            "url": "https://swarajyamag.com/defence/indian-air-force-to-induct-hals-indigenous-htt-40-basic-trainer-aircraft-ankur-on-22-december"
          },
          "questions": [
            {
              "q": {
                "en": "What name has been given to the HTT-40 trainer?",
                "hi": "एचटीटी-40 प्रशिक्षण विमान को क्या नाम दिया गया है?"
              },
              "options": {
                "en": [
                  "Tejas",
                  "Ankur",
                  "Garuda"
                ],
                "hi": [
                  "तेजस",
                  "अंकुर",
                  "गरुड़"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which company built the plane?",
                "hi": "यह विमान किस कंपनी ने बनाया?"
              },
              "options": {
                "en": [
                  "Tata",
                  "Mahindra",
                  "HAL"
                ],
                "hi": [
                  "टाटा",
                  "महिंद्रा",
                  "एचएएल"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How many of these trainers did the defence ministry order?",
                "hi": "रक्षा मंत्रालय ने ऐसे कितने विमानों का ऑर्डर दिया?"
              },
              "options": {
                "en": [
                  "70",
                  "17",
                  "700"
                ],
                "hi": [
                  "70",
                  "17",
                  "700"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-23-a",
          "unlock": "2026-12-23",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🏛️",
          "title": {
            "en": "Parliament deadlock ends: tribal rights debate set for next week",
            "hi": "संसद में गतिरोध खत्म: अगले हफ़्ते आदिवासी अधिकारों पर बहस"
          },
          "body": {
            "en": "After two days of protests, the government and the opposition have agreed to hold a debate on tribal rights. Government sources say the Lok Sabha will discuss the issue on Monday, 28 December, and the Rajya Sabha on Tuesday, 29 December.\n\nThe deal came on Tuesday after a meeting of party floor leaders called by Speaker Om Birla. In the morning, Congress and Trinamool MPs protested in the Well of the Lok Sabha, and both Houses were adjourned until 2 pm. The Lok Sabha ran normally in the second half.\n\nThe opposition had demanded the debate after tribal protests in Chhattisgarh. Congress says tribal people have suffered because of mining and coal projects approved by the government. Parliamentary Affairs Minister Kiren Rijiju said the Modi government has done much for tribal welfare, and accused opposition MPs of disrupting the House to get attention.\n\nThe Rajya Sabha also passed a bill that protects slum dwellers, hawkers and unauthorised colonies in Delhi from demolition for four more years, until 31 December 2030.",
            "hi": "दो दिन के हंगामे के बाद सरकार और विपक्ष आदिवासी अधिकारों पर बहस कराने पर राज़ी हो गए हैं। सरकारी सूत्रों के मुताबिक़ लोकसभा में इस पर सोमवार, 28 दिसंबर को और राज्यसभा में मंगलवार, 29 दिसंबर को चर्चा होगी।\n\nयह सहमति मंगलवार को लोकसभा अध्यक्ष ओम बिरला की बुलाई दलों के नेताओं की बैठक के बाद बनी। सुबह कांग्रेस और तृणमूल के सांसदों ने लोकसभा के बीचोंबीच आकर विरोध किया, और दोनों सदन दोपहर 2 बजे तक स्थगित रहे। दूसरे हिस्से में लोकसभा की कार्यवाही सामान्य रूप से चली।\n\nविपक्ष छत्तीसगढ़ में आदिवासियों के आंदोलन के बाद इस बहस की मांग कर रहा था। कांग्रेस का कहना है कि सरकार की मंज़ूर की गई खनन और कोयला परियोजनाओं से आदिवासियों को नुकसान हुआ है। संसदीय कार्य मंत्री किरेन रिजिजू ने कहा कि मोदी सरकार ने आदिवासियों की भलाई के लिए बहुत काम किया है, और आरोप लगाया कि विपक्षी सांसद सुर्ख़ियों में आने के लिए सदन में रुकावट डाल रहे हैं।\n\nराज्यसभा ने एक विधेयक भी पारित किया, जो दिल्ली की झुग्गियों में रहने वालों, रेहड़ी-पटरी वालों और अनधिकृत कॉलोनियों को चार साल और, यानी 31 दिसंबर 2030 तक, तोड़-फोड़ से बचाएगा।"
          },
          "points": {
            "en": [
              "Lok Sabha to debate tribal rights on 28 December, Rajya Sabha on 29 December",
              "Deal reached after a floor leaders' meeting called by Speaker Om Birla",
              "Government says it has done much for tribal welfare; Congress blames mining and coal projects",
              "Rajya Sabha extends protection for Delhi's slums and unauthorised colonies to 2030"
            ],
            "hi": [
              "लोकसभा में 28 दिसंबर और राज्यसभा में 29 दिसंबर को आदिवासी अधिकारों पर बहस",
              "लोकसभा अध्यक्ष ओम बिरला की बुलाई नेताओं की बैठक के बाद सहमति",
              "सरकार ने आदिवासी कल्याण के काम गिनाए; कांग्रेस ने खनन और कोयला परियोजनाओं को ज़िम्मेदार बताया",
              "राज्यसभा ने दिल्ली की झुग्गियों और अनधिकृत कॉलोनियों की सुरक्षा 2030 तक बढ़ाई"
            ]
          },
          "source": {
            "name": "Deccan Herald",
            "url": "https://www.deccanherald.com/india/parliament-logjam-ends-as-government-agrees-to-discuss-tribal-issues-4264304"
          },
          "questions": [
            {
              "q": {
                "en": "On which day will the Lok Sabha debate tribal rights?",
                "hi": "लोकसभा में आदिवासी अधिकारों पर बहस किस दिन होगी?"
              },
              "options": {
                "en": [
                  "Thursday, 24 December",
                  "Monday, 28 December",
                  "Wednesday, 30 December"
                ],
                "hi": [
                  "गुरुवार, 24 दिसंबर",
                  "सोमवार, 28 दिसंबर",
                  "बुधवार, 30 दिसंबर"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Who called the meeting of floor leaders that led to the deal?",
                "hi": "सहमति बनाने वाली नेताओं की बैठक किसने बुलाई?"
              },
              "options": {
                "en": [
                  "Prime Minister Narendra Modi",
                  "Mallikarjun Kharge",
                  "Speaker Om Birla"
                ],
                "hi": [
                  "प्रधानमंत्री नरेंद्र मोदी",
                  "मल्लिकार्जुन खड़गे",
                  "लोकसभा अध्यक्ष ओम बिरला"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Until which year does the Delhi bill protect slums and unauthorised colonies?",
                "hi": "दिल्ली वाला विधेयक झुग्गियों और अनधिकृत कॉलोनियों को किस साल तक बचाएगा?"
              },
              "options": {
                "en": [
                  "2030",
                  "2027",
                  "2035"
                ],
                "hi": [
                  "2030",
                  "2027",
                  "2035"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-23-b",
          "unlock": "2026-12-23",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📉",
          "title": {
            "en": "Sensex falls for a second day; rupee weakens to 92.78",
            "hi": "सेंसेक्स लगातार दूसरे दिन गिरा; रुपया 92.78 पर कमज़ोर"
          },
          "body": {
            "en": "Share prices fell for a second day in a row on Tuesday. The BSE Sensex closed at 82,831, down 446 points, or about half a percent. The NSE Nifty ended at 25,465, down 97 points.\n\nCostly crude oil was the biggest worry. Brent crude, the world's main oil price, stayed above $90 a barrel. India buys most of its oil from abroad, so expensive oil can push up prices at home. Fears that interest rates may rise around the world, and selling after a strong rally in November, also pulled the market down.\n\nMore shares fell than rose: on the BSE, 2,850 shares declined and only 1,387 gained. Media shares fell the most, while pharma was the only sector to end higher. Titan and Power Grid were among the few gainers.\n\nThe rupee weakened by 40 paise to 92.78 against the US dollar. Foreign investors sold shares worth ₹9,430 crore on Monday, but they are still net buyers of Indian shares in December so far.",
            "hi": "मंगलवार को शेयर बाज़ार लगातार दूसरे दिन गिरा। बीएसई सेंसेक्स 446 अंक, यानी लगभग आधा प्रतिशत, टूटकर 82,831 पर बंद हुआ। एनएसई निफ़्टी 97 अंक गिरकर 25,465 पर रहा।\n\nसबसे बड़ी चिंता महंगा कच्चा तेल रहा। दुनिया में तेल का मुख्य भाव, ब्रेंट क्रूड, 90 डॉलर प्रति बैरल से ऊपर बना रहा। भारत अपना ज़्यादातर तेल बाहर से ख़रीदता है, इसलिए महंगा तेल देश में दाम बढ़ा सकता है। दुनिया भर में ब्याज दरें बढ़ने के डर और नवंबर की तेज़ बढ़त के बाद मुनाफ़ावसूली ने भी बाज़ार को नीचे खींचा।\n\nगिरने वाले शेयर ज़्यादा रहे: बीएसई पर 2,850 शेयर गिरे और सिर्फ़ 1,387 चढ़े। मीडिया शेयरों में सबसे ज़्यादा गिरावट आई, जबकि फ़ार्मा अकेला सेक्टर रहा जो बढ़त के साथ बंद हुआ। टाइटन और पावर ग्रिड गिने-चुने चढ़ने वाले शेयरों में रहे।\n\nरुपया 40 पैसे कमज़ोर होकर एक अमेरिकी डॉलर के मुक़ाबले 92.78 पर आ गया। विदेशी निवेशकों ने सोमवार को ₹9,430 करोड़ के शेयर बेचे, लेकिन दिसंबर में अब तक वे कुल मिलाकर भारतीय शेयरों के ख़रीदार ही हैं।"
          },
          "points": {
            "en": [
              "Sensex down 446 points at 82,831; Nifty down 97 at 25,465",
              "Brent crude stays above $90 a barrel",
              "Pharma the only sector to close higher; media fell the most",
              "Rupee weakens 40 paise to 92.78 a dollar"
            ],
            "hi": [
              "सेंसेक्स 446 अंक गिरकर 82,831 पर; निफ़्टी 97 अंक गिरकर 25,465 पर",
              "ब्रेंट क्रूड 90 डॉलर प्रति बैरल से ऊपर",
              "सिर्फ़ फ़ार्मा सेक्टर बढ़त में; मीडिया में सबसे ज़्यादा गिरावट",
              "रुपया 40 पैसे कमज़ोर होकर 92.78 प्रति डॉलर"
            ]
          },
          "source": {
            "name": "HDFC Sky",
            "url": "https://hdfcsky.com/news/market-close-report-today-december-22-2026-sensex-nifty-decline-for-second-day-as-oil-remains-on-boil"
          },
          "questions": [
            {
              "q": {
                "en": "Where did the rupee close against the US dollar?",
                "hi": "रुपया अमेरिकी डॉलर के मुक़ाबले कहाँ बंद हुआ?"
              },
              "options": {
                "en": [
                  "91.78",
                  "92.78",
                  "93.78"
                ],
                "hi": [
                  "91.78",
                  "92.78",
                  "93.78"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which was the only sector to close higher?",
                "hi": "कौन-सा अकेला सेक्टर बढ़त के साथ बंद हुआ?"
              },
              "options": {
                "en": [
                  "Pharma",
                  "Banking",
                  "Media"
                ],
                "hi": [
                  "फ़ार्मा",
                  "बैंकिंग",
                  "मीडिया"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Brent crude oil stayed above what price per barrel?",
                "hi": "ब्रेंट कच्चा तेल प्रति बैरल किस भाव से ऊपर रहा?"
              },
              "options": {
                "en": [
                  "$70",
                  "$80",
                  "$90"
                ],
                "hi": [
                  "70 डॉलर",
                  "80 डॉलर",
                  "90 डॉलर"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-23-c",
          "unlock": "2026-12-23",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🥛",
          "title": {
            "en": "New ₹300 crore milk plant planned for Ambala",
            "hi": "अंबाला में बनेगा ₹300 करोड़ का नया दूध प्लांट"
          },
          "body": {
            "en": "Haryana is setting up a big new milk plant in Ambala. Chief Minister Nayab Singh Saini said it will cost ₹300 crore and will be able to process 5 lakh litres of milk a day. A second plant of the same size and cost is coming up in Rewari, so the state is spending ₹600 crore in all.\n\nHe announced the plans on Monday while opening Dairy Expo-2026 at the veterinary university, LUVAS, in Hisar.\n\nThe state will also open 2,000 new Vita booths and milk parlours, with 20% of them kept for women in self-help groups. Thirty more mobile veterinary vans will join the 70 already running, so that every assembly constituency has one. Farmers can call the toll-free number 1962 for help.\n\nThe Chief Minister also spoke about adulterated milk and called for low-cost milk testing in every village. Haryana has about 1,142 grams of milk available per person each day, more than twice the national average.",
            "hi": "हरियाणा अंबाला में दूध का एक बड़ा नया प्लांट लगा रहा है। मुख्यमंत्री नायब सिंह सैनी ने बताया कि इस पर ₹300 करोड़ ख़र्च होंगे और इसमें रोज़ 5 लाख लीटर दूध की प्रोसेसिंग हो सकेगी। इतना ही बड़ा और इतनी ही लागत का दूसरा प्लांट रेवाड़ी में बन रहा है, यानी राज्य कुल ₹600 करोड़ ख़र्च कर रहा है।\n\nउन्होंने यह घोषणा सोमवार को हिसार के पशु चिकित्सा विश्वविद्यालय, लुवास, में डेयरी एक्सपो-2026 का उद्घाटन करते हुए की।\n\nराज्य में 2,000 नए वीटा बूथ और मिल्क पार्लर भी खुलेंगे, जिनमें से 20% स्वयं सहायता समूहों की महिलाओं के लिए रखे गए हैं। पहले से चल रही 70 मोबाइल पशु चिकित्सा गाड़ियों में 30 और जुड़ेंगी, ताकि हर विधानसभा क्षेत्र में एक गाड़ी हो। किसान मदद के लिए टोल-फ़्री नंबर 1962 पर फ़ोन कर सकते हैं।\n\nमुख्यमंत्री ने दूध में मिलावट की बात भी उठाई और हर गाँव में सस्ती दूध जाँच की सुविधा की ज़रूरत बताई। हरियाणा में प्रति व्यक्ति रोज़ाना लगभग 1,142 ग्राम दूध उपलब्ध है, जो राष्ट्रीय औसत के दोगुने से भी ज़्यादा है।"
          },
          "points": {
            "en": [
              "₹300 crore plant in Ambala to process 5 lakh litres of milk a day",
              "A similar plant is coming up in Rewari; ₹600 crore in all",
              "2,000 new Vita booths, 20% for women in self-help groups",
              "30 more mobile vet vans; farmers can call toll-free 1962"
            ],
            "hi": [
              "अंबाला में ₹300 करोड़ का प्लांट, रोज़ 5 लाख लीटर दूध की प्रोसेसिंग",
              "रेवाड़ी में भी ऐसा ही प्लांट; कुल ₹600 करोड़ का ख़र्च",
              "2,000 नए वीटा बूथ, 20% स्वयं सहायता समूहों की महिलाओं के लिए",
              "30 और मोबाइल पशु चिकित्सा गाड़ियाँ; किसान टोल-फ़्री 1962 पर फ़ोन कर सकते हैं"
            ]
          },
          "source": {
            "name": "UNI",
            "url": "https://www.uniindia.com/north-india/admin-haryana-dairy-cm/285302"
          },
          "questions": [
            {
              "q": {
                "en": "How much milk will the Ambala plant be able to process each day?",
                "hi": "अंबाला का प्लांट रोज़ कितना दूध प्रोसेस कर सकेगा?"
              },
              "options": {
                "en": [
                  "50,000 litres",
                  "5 lakh litres",
                  "50 lakh litres"
                ],
                "hi": [
                  "50,000 लीटर",
                  "5 लाख लीटर",
                  "50 लाख लीटर"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which other city is getting a similar milk plant?",
                "hi": "किस दूसरे शहर में भी ऐसा ही दूध प्लांट बन रहा है?"
              },
              "options": {
                "en": [
                  "Rewari",
                  "Karnal",
                  "Panipat"
                ],
                "hi": [
                  "रेवाड़ी",
                  "करनाल",
                  "पानीपत"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which toll-free number can farmers call for a mobile vet van?",
                "hi": "मोबाइल पशु चिकित्सा गाड़ी के लिए किसान किस टोल-फ़्री नंबर पर फ़ोन कर सकते हैं?"
              },
              "options": {
                "en": [
                  "112",
                  "1100",
                  "1962"
                ],
                "hi": [
                  "112",
                  "1100",
                  "1962"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-23-d",
          "unlock": "2026-12-23",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "Axar's four wickets help India win first T20 against Sri Lanka",
            "hi": "अक्षर के चार विकेट, भारत ने श्रीलंका से पहला टी20 जीता"
          },
          "body": {
            "en": "India beat Sri Lanka by five wickets in the first T20 international in Rajkot on Tuesday night, and now lead the three-match series 1-0.\n\nSri Lanka batted first and made 168 for 8 in 20 overs. Kamindu Mendis hit a fast 58 off just 26 balls, and Lahiru Udara made 45. India's spinners then took control. Axar Patel took 4 wickets for 26 runs, his best figures in T20 internationals, and Varun Chakravarthy took 1 for 20.\n\nIndia reached the target with 21 balls to spare, scoring 169 for 5 in 16.3 overs. Opener Abhishek Sharma smashed 48 off only 19 balls. Ishan Kishan made 41, young Vaibhav Sooryavanshi hit 23 off 9 balls, and Naman Dhir finished unbeaten on 28.\n\nShreyas Iyer is captaining India in this series. The second match is in Cuttack on Thursday, 24 December, and the third in Pune on Sunday, 27 December. Both start at 7 pm.",
            "hi": "भारत ने मंगलवार रात राजकोट में पहले टी20 अंतरराष्ट्रीय मैच में श्रीलंका को पाँच विकेट से हराया और तीन मैचों की सीरीज़ में 1-0 की बढ़त ले ली।\n\nश्रीलंका ने पहले बल्लेबाज़ी करते हुए 20 ओवर में 8 विकेट पर 168 रन बनाए। कमिंडु मेंडिस ने सिर्फ़ 26 गेंदों में तेज़ 58 रन बनाए और लाहिरु उदारा ने 45 रन जोड़े। इसके बाद भारत के स्पिनरों ने मैच पर पकड़ बना ली। अक्षर पटेल ने 26 रन देकर 4 विकेट लिए, जो टी20 अंतरराष्ट्रीय में उनका सबसे अच्छा प्रदर्शन है, और वरुण चक्रवर्ती ने 20 रन देकर 1 विकेट लिया।\n\nभारत ने 21 गेंदें बाक़ी रहते लक्ष्य हासिल किया और 16.3 ओवर में 5 विकेट पर 169 रन बनाए। सलामी बल्लेबाज़ अभिषेक शर्मा ने सिर्फ़ 19 गेंदों में 48 रन ठोके। ईशान किशन ने 41 रन बनाए, युवा वैभव सूर्यवंशी ने 9 गेंदों में 23 रन मारे, और नमन धीर 28 रन बनाकर नाबाद रहे।\n\nइस सीरीज़ में भारत की कप्तानी श्रेयस अय्यर कर रहे हैं। दूसरा मैच गुरुवार, 24 दिसंबर को कटक में और तीसरा रविवार, 27 दिसंबर को पुणे में होगा। दोनों मैच शाम 7 बजे शुरू होंगे।"
          },
          "points": {
            "en": [
              "India beat Sri Lanka by 5 wickets in Rajkot; lead series 1-0",
              "Axar Patel takes 4 for 26, his best in T20 internationals",
              "Abhishek Sharma hits 48 off 19 balls as India chase 169 in 16.3 overs",
              "Next match in Cuttack on 24 December"
            ],
            "hi": [
              "राजकोट में भारत ने श्रीलंका को 5 विकेट से हराया; सीरीज़ में 1-0 की बढ़त",
              "अक्षर पटेल के 26 रन पर 4 विकेट, टी20 अंतरराष्ट्रीय में उनका सबसे अच्छा प्रदर्शन",
              "अभिषेक शर्मा के 19 गेंदों में 48 रन, भारत ने 16.3 ओवर में 169 रन बनाए",
              "अगला मैच 24 दिसंबर को कटक में"
            ]
          },
          "source": {
            "name": "Telangana Today",
            "url": "https://telanganatoday.com/india-beat-sri-lanka-by-five-wickets"
          },
          "questions": [
            {
              "q": {
                "en": "How many wickets did Axar Patel take?",
                "hi": "अक्षर पटेल ने कितने विकेट लिए?"
              },
              "options": {
                "en": [
                  "2",
                  "3",
                  "4"
                ],
                "hi": [
                  "2",
                  "3",
                  "4"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Who was India's top scorer in the chase?",
                "hi": "लक्ष्य का पीछा करते हुए भारत के लिए सबसे ज़्यादा रन किसने बनाए?"
              },
              "options": {
                "en": [
                  "Ishan Kishan",
                  "Abhishek Sharma",
                  "Naman Dhir"
                ],
                "hi": [
                  "ईशान किशन",
                  "अभिषेक शर्मा",
                  "नमन धीर"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Where will the second match be played?",
                "hi": "दूसरा मैच कहाँ खेला जाएगा?"
              },
              "options": {
                "en": [
                  "Cuttack",
                  "Pune",
                  "Mumbai"
                ],
                "hi": [
                  "कटक",
                  "पुणे",
                  "मुंबई"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-23-e",
          "unlock": "2026-12-23",
          "category": {
            "en": "Science",
            "hi": "विज्ञान"
          },
          "icon": "🚀",
          "title": {
            "en": "Gaganyaan: ISRO tests system to keep the crew capsule upright at sea",
            "hi": "गगनयान: इसरो ने समुद्र में यान को सीधा रखने वाली प्रणाली परखी"
          },
          "body": {
            "en": "ISRO has tested an important safety system for Gaganyaan, India's mission to send astronauts into space.\n\nWhen the crew capsule returns from space, it will come down into the sea under parachutes. If it tips over in the water, it is harder for the astronauts to get out safely. The Crew Module Uprighting System is meant to stop this. It uses bottles of gas to quickly fill large floats, a bit like balloons, which turn the capsule the right way up and keep it floating. It can hold up a capsule weighing 6 tonnes.\n\nThe test was done on 18 December at ISRO's Liquid Propulsion Systems Centre in Thiruvananthapuram, Kerala. Engineers used a model of the crew module and filled three floats of 400 litres each at the same time, just as they would be on a real flight. ISRO said they filled within the required time.\n\nISRO called the test another milestone towards safe recovery of the crew. It also helps prepare for G1, the first Gaganyaan flight, which will fly without a crew.",
            "hi": "इसरो ने गगनयान के लिए एक अहम सुरक्षा प्रणाली का परीक्षण किया है। गगनयान भारत का अंतरिक्ष यात्रियों को अंतरिक्ष में भेजने का मिशन है।\n\nअंतरिक्ष से लौटते समय क्रू कैप्सूल पैराशूट के सहारे समुद्र में उतरेगा। अगर यह पानी में उलट जाए, तो अंतरिक्ष यात्रियों का सुरक्षित बाहर निकलना मुश्किल हो जाता है। क्रू मॉड्यूल अपराइटिंग सिस्टम इसी को रोकने के लिए है। इसमें गैस की बोतलों से बड़े-बड़े फ्लोट, यानी गुब्बारे जैसे थैले, तेज़ी से भरे जाते हैं, जो कैप्सूल को सीधा कर देते हैं और उसे तैरता रखते हैं। यह 6 टन तक के कैप्सूल को संभाल सकता है।\n\nयह परीक्षण 18 दिसंबर को केरल के तिरुवनंतपुरम में इसरो के लिक्विड प्रोपल्शन सिस्टम्स सेंटर में हुआ। इंजीनियरों ने क्रू मॉड्यूल के एक मॉडल पर 400-400 लीटर के तीन फ्लोट एक साथ भरे, ठीक वैसे ही जैसे असली उड़ान में भरे जाएँगे। इसरो ने बताया कि फ्लोट तय समय के भीतर भर गए।\n\nइसरो ने इस परीक्षण को अंतरिक्ष यात्रियों की सुरक्षित वापसी की दिशा में एक और पड़ाव बताया। इससे गगनयान की पहली उड़ान, जी1, की तैयारी में भी मदद मिलेगी, जो बिना अंतरिक्ष यात्रियों के जाएगी।"
          },
          "points": {
            "en": [
              "ISRO tested the Crew Module Uprighting System for Gaganyaan",
              "Gas-filled floats turn the capsule upright after it lands in the sea",
              "Three 400-litre floats filled at once in the test in Thiruvananthapuram",
              "A step towards G1, the first Gaganyaan flight without a crew"
            ],
            "hi": [
              "इसरो ने गगनयान के लिए क्रू मॉड्यूल अपराइटिंग सिस्टम परखा",
              "समुद्र में उतरने के बाद गैस से भरे फ्लोट कैप्सूल को सीधा करते हैं",
              "तिरुवनंतपुरम में परीक्षण के दौरान 400 लीटर के तीन फ्लोट एक साथ भरे गए",
              "बिना अंतरिक्ष यात्रियों वाली पहली गगनयान उड़ान, जी1, की ओर एक क़दम"
            ]
          },
          "source": {
            "name": "Millennium Post",
            "url": "https://www.millenniumpost.in/nation/isro-tests-crew-module-uprighting-system-for-gaganyaan-safety-687765"
          },
          "questions": [
            {
              "q": {
                "en": "How many floats were filled at the same time in the test?",
                "hi": "परीक्षण में एक साथ कितने फ्लोट भरे गए?"
              },
              "options": {
                "en": [
                  "Three",
                  "Five",
                  "Ten"
                ],
                "hi": [
                  "तीन",
                  "पाँच",
                  "दस"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "In which city was the test carried out?",
                "hi": "यह परीक्षण किस शहर में हुआ?"
              },
              "options": {
                "en": [
                  "Bengaluru",
                  "Sriharikota",
                  "Thiruvananthapuram"
                ],
                "hi": [
                  "बेंगलुरु",
                  "श्रीहरिकोटा",
                  "तिरुवनंतपुरम"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How heavy a capsule can the system keep afloat?",
                "hi": "यह प्रणाली कितने भारी कैप्सूल को तैरता रख सकती है?"
              },
              "options": {
                "en": [
                  "2 tonnes",
                  "6 tonnes",
                  "20 tonnes"
                ],
                "hi": [
                  "2 टन",
                  "6 टन",
                  "20 टन"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-24-a",
          "unlock": "2026-12-24",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🏛️",
          "title": {
            "en": "Lok Sabha has its first full Question Hour; GST changes debated",
            "hi": "लोकसभा में पहला पूरा प्रश्नकाल; जीएसटी बदलावों पर बहस"
          },
          "body": {
            "en": "On Wednesday the Lok Sabha held its first Question Hour of the winter session without any disruption. Speaker Om Birla asked members to keep it short so that all 20 listed questions could be taken up.\n\nFinance Minister Nirmala Sitharaman moved three bills to change the GST law. The government says they will make tax rules simpler and cut court cases. GST officers would lose the power to arrest, no demand notice would be sent for tax below ₹10,000, and only a senior officer could order a vehicle to be stopped.\n\nCoal Minister G Kishan Reddy told the House about the 13 December blast at the Chinakuri coal mine near Asansol in West Bengal. He said 61 workers were inside; 3 were rescued and 42 bodies have been found. He promised strict action against anyone responsible. Trinamool MPs protested outside Parliament, demanding accountability and a full inquiry into mine safety.\n\nIn the debate on a Delhi bill, Congress MP Rahul Kaswan said people in unauthorised colonies should get permanent rights, not just more years of protection.",
            "hi": "बुधवार को लोकसभा में शीतकालीन सत्र का पहला प्रश्नकाल बिना किसी रुकावट के चला। लोकसभा अध्यक्ष ओम बिरला ने सदस्यों से सवाल-जवाब छोटे रखने को कहा, ताकि सूची के सभी 20 सवाल लिए जा सकें।\n\nवित्त मंत्री निर्मला सीतारमण ने जीएसटी क़ानून बदलने वाले तीन विधेयक पेश किए। सरकार का कहना है कि इनसे टैक्स के नियम आसान होंगे और मुक़दमे कम होंगे। जीएसटी अफ़सरों से गिरफ़्तारी का अधिकार हट जाएगा, ₹10,000 से कम टैक्स पर माँग का नोटिस नहीं भेजा जाएगा, और गाड़ी रोकने का आदेश सिर्फ़ वरिष्ठ अफ़सर दे सकेगा।\n\nकोयला मंत्री जी किशन रेड्डी ने सदन को पश्चिम बंगाल में आसनसोल के पास चिनाकुड़ी कोयला खदान में 13 दिसंबर को हुए धमाके की जानकारी दी। उन्होंने बताया कि खदान में 61 मज़दूर थे; 3 को बचा लिया गया और 42 शव मिल चुके हैं। उन्होंने ज़िम्मेदार लोगों पर कड़ी कार्रवाई का वादा किया। तृणमूल के सांसदों ने संसद के बाहर प्रदर्शन किया और खदान सुरक्षा पर जवाबदेही और पूरी जाँच की माँग की।\n\nदिल्ली से जुड़े एक विधेयक पर बहस में कांग्रेस सांसद राहुल कस्वां ने कहा कि अनधिकृत कॉलोनियों के लोगों को सिर्फ़ कुछ और साल की सुरक्षा नहीं, बल्कि पक्के अधिकार मिलने चाहिए।"
          },
          "points": {
            "en": [
              "First Question Hour of the session ran without disruption",
              "GST bills would remove officers' power to arrest and skip notices for tax below ₹10,000",
              "Coal Minister: 61 workers were in the Chinakuri mine; 42 bodies found, strict action promised",
              "Trinamool MPs protested over mine safety; Congress wants permanent rights for Delhi colonies"
            ],
            "hi": [
              "सत्र का पहला प्रश्नकाल बिना रुकावट चला",
              "जीएसटी विधेयकों से अफ़सरों का गिरफ़्तारी का अधिकार हटेगा, ₹10,000 से कम टैक्स पर नोटिस नहीं",
              "कोयला मंत्री: चिनाकुड़ी खदान में 61 मज़दूर थे; 42 शव मिले, कड़ी कार्रवाई का वादा",
              "तृणमूल ने खदान सुरक्षा पर प्रदर्शन किया; कांग्रेस ने दिल्ली की कॉलोनियों के लिए पक्के अधिकार माँगे"
            ]
          },
          "source": {
            "name": "The Federal",
            "url": "https://thefederal.com/category/news/parliament-winter-session-live-gst-delhi-laws-and-anti-doping-bills-on-agenda-267122"
          },
          "questions": [
            {
              "q": {
                "en": "Under the GST bills, no demand notice would be sent for tax below how much?",
                "hi": "जीएसटी विधेयकों के तहत कितने से कम टैक्स पर माँग का नोटिस नहीं भेजा जाएगा?"
              },
              "options": {
                "en": [
                  "₹10,000",
                  "₹1,000",
                  "₹1 lakh"
                ],
                "hi": [
                  "₹10,000",
                  "₹1,000",
                  "₹1 लाख"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "In which state is the Chinakuri coal mine?",
                "hi": "चिनाकुड़ी कोयला खदान किस राज्य में है?"
              },
              "options": {
                "en": [
                  "Jharkhand",
                  "Chhattisgarh",
                  "West Bengal"
                ],
                "hi": [
                  "झारखंड",
                  "छत्तीसगढ़",
                  "पश्चिम बंगाल"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How many workers were inside the mine at the time of the blast?",
                "hi": "धमाके के समय खदान में कितने मज़दूर थे?"
              },
              "options": {
                "en": [
                  "36",
                  "61",
                  "83"
                ],
                "hi": [
                  "36",
                  "61",
                  "83"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-24-b",
          "unlock": "2026-12-24",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📈",
          "title": {
            "en": "Sensex ends two-day fall as oil gets cheaper; rupee slips again",
            "hi": "तेल सस्ता होने से सेंसेक्स की दो दिन की गिरावट थमी; रुपया फिर फिसला"
          },
          "body": {
            "en": "The share market rose on Wednesday after two days of losses. The Sensex closed at 82,965, up 134 points, and the Nifty ended at 25,526, up 61 points. Markets opened weak and stayed in the red for most of the day, but late buying lifted them.\n\nThe main reason was cheaper crude oil. Oil prices fell more than 2% after US President Donald Trump said there was no immediate plan for military action against Iran. India buys most of its oil from abroad, so cheaper oil helps keep prices and the import bill in check.\n\nShares of Bajaj Finance, Hindustan Unilever, ITC and Titan gained. IT companies fell, with Tech Mahindra the biggest loser. Maruti Suzuki also slipped after it said a fire at a parts supplier could cut production by about 35,000 cars.\n\nThe rupee weakened for the sixth day in a row and closed near 92.85 to the US dollar.\n\nMarkets will be closed on Friday for Christmas.",
            "hi": "दो दिन के नुकसान के बाद बुधवार को शेयर बाज़ार चढ़ा। सेंसेक्स 134 अंक बढ़कर 82,965 पर और निफ़्टी 61 अंक बढ़कर 25,526 पर बंद हुआ। बाज़ार कमज़ोर खुला था और दिन भर ज़्यादातर नीचे रहा, लेकिन आख़िरी घंटों की ख़रीदारी ने उसे ऊपर उठा दिया।\n\nसबसे बड़ी वजह कच्चे तेल का सस्ता होना रहा। अमेरिका के राष्ट्रपति डोनाल्ड ट्रंप के यह कहने के बाद कि ईरान पर फ़िलहाल सैन्य कार्रवाई की कोई योजना नहीं है, तेल के दाम 2% से ज़्यादा गिर गए। भारत अपना ज़्यादातर तेल बाहर से ख़रीदता है, इसलिए सस्ता तेल महँगाई और आयात के बिल को काबू में रखने में मदद करता है।\n\nबजाज फ़ाइनेंस, हिंदुस्तान यूनिलीवर, आईटीसी और टाइटन के शेयर चढ़े। आईटी कंपनियाँ गिरीं, जिनमें टेक महिंद्रा सबसे ज़्यादा टूटा। मारुति सुज़ुकी भी फिसली, क्योंकि कंपनी ने बताया कि एक पुर्ज़े बनाने वाली कंपनी में आग लगने से उसका उत्पादन लगभग 35,000 गाड़ियाँ कम हो सकता है।\n\nरुपया लगातार छठे दिन कमज़ोर हुआ और डॉलर के मुक़ाबले लगभग 92.85 पर बंद हुआ।\n\nक्रिसमस के कारण शुक्रवार को बाज़ार बंद रहेंगे।"
          },
          "points": {
            "en": [
              "Sensex up 134 points to 82,965; Nifty at 25,526",
              "Crude oil fell over 2%, easing worries about prices",
              "IT shares fell; Maruti expects about 35,000 fewer cars after a supplier fire",
              "Rupee fell for a sixth day to about 92.85 per dollar"
            ],
            "hi": [
              "सेंसेक्स 134 अंक बढ़कर 82,965 पर; निफ़्टी 25,526 पर",
              "कच्चा तेल 2% से ज़्यादा सस्ता हुआ, महँगाई की चिंता घटी",
              "आईटी शेयर गिरे; सप्लायर के यहाँ आग से मारुति को लगभग 35,000 गाड़ियाँ कम बनने का अंदेशा",
              "रुपया लगातार छठे दिन गिरकर डॉलर के मुक़ाबले लगभग 92.85 पर"
            ]
          },
          "source": {
            "name": "The Indian Wire",
            "url": "https://www.theindianwire.com/business/sensex-nifty-rise-crude-falls-rupee-december-23-2026-357156/"
          },
          "questions": [
            {
              "q": {
                "en": "Where did the Sensex close on Wednesday?",
                "hi": "बुधवार को सेंसेक्स कहाँ बंद हुआ?"
              },
              "options": {
                "en": [
                  "80,134",
                  "84,500",
                  "82,965"
                ],
                "hi": [
                  "80,134",
                  "84,500",
                  "82,965"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "What was the main reason for the market's rise?",
                "hi": "बाज़ार के चढ़ने की मुख्य वजह क्या थी?"
              },
              "options": {
                "en": [
                  "Crude oil got cheaper",
                  "The RBI cut interest rates",
                  "The rupee grew stronger"
                ],
                "hi": [
                  "कच्चा तेल सस्ता हुआ",
                  "आरबीआई ने ब्याज दरें घटाईं",
                  "रुपया मज़बूत हुआ"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Why will markets be closed on Friday?",
                "hi": "शुक्रवार को बाज़ार क्यों बंद रहेंगे?"
              },
              "options": {
                "en": [
                  "A national election",
                  "Christmas",
                  "A bank strike"
                ],
                "hi": [
                  "राष्ट्रीय चुनाव",
                  "क्रिसमस",
                  "बैंक हड़ताल"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-24-c",
          "unlock": "2026-12-24",
          "category": {
            "en": "Region",
            "hi": "क्षेत्र"
          },
          "icon": "🏙️",
          "title": {
            "en": "Ambala city council meets after five months; stray dogs and sewerage raised",
            "hi": "अंबाला नगर निगम की बैठक पाँच महीने बाद; आवारा कुत्ते और सीवरेज का मुद्दा उठा"
          },
          "body": {
            "en": "The Ambala City Municipal Corporation held a house meeting on Wednesday, its first in five months. Mayor Akshita Saini and the Municipal Commissioner were present.\n\nEight items on the agenda were passed in about 25 minutes. After that, BJP members walked out of the meeting. Opposition members called this an insult to the house and complained to the mayor. The BJP members came back after the mayor stepped in.\n\nThe meeting went on for about two hours. Members from both sides questioned officials about sewerage, cleanliness, a shortage of electricity staff, and not being told about development works in their wards.\n\nWard 8 member Gunjeet Kaur showed photographs and said five stray dogs had surrounded and bitten a person. She asked for a quick solution. The commissioner said a dog shelter would be built. When asked where it would be and what it would have, he said a proposal and a cost estimate would be prepared first.",
            "hi": "अंबाला शहर नगर निगम की सदन बैठक बुधवार को हुई, जो पाँच महीने में पहली बैठक थी। मेयर अक्षिता सैनी और नगर निगम आयुक्त मौजूद थे।\n\nएजेंडे के आठ प्रस्ताव लगभग 25 मिनट में पास हो गए। इसके बाद भाजपा के पार्षद बैठक से उठकर चले गए। विपक्षी पार्षदों ने इसे सदन का अपमान बताया और मेयर से शिकायत की। मेयर के दख़ल के बाद भाजपा पार्षद लौट आए।\n\nबैठक लगभग दो घंटे चली। दोनों तरफ़ के पार्षदों ने सीवरेज, सफ़ाई, बिजली कर्मचारियों की कमी, और अपने वार्ड में होने वाले विकास कामों की जानकारी न मिलने पर अफ़सरों से सवाल किए।\n\nवार्ड 8 की पार्षद गुनजीत कौर ने तस्वीरें दिखाईं और बताया कि पाँच आवारा कुत्तों ने एक व्यक्ति को घेरकर काट लिया। उन्होंने जल्द हल की माँग की। आयुक्त ने कहा कि कुत्तों के लिए शेल्टर बनाया जाएगा। जब पूछा गया कि यह कहाँ बनेगा और इसमें क्या सुविधाएँ होंगी, तो उन्होंने कहा कि पहले प्रस्ताव और ख़र्च का अनुमान तैयार होगा।"
          },
          "points": {
            "en": [
              "First house meeting of the Ambala City corporation in five months",
              "Eight agenda items passed in about 25 minutes; BJP members walked out, then returned",
              "Members raised sewerage, cleanliness and a shortage of electricity staff",
              "Commissioner says a shelter for stray dogs will be built"
            ],
            "hi": [
              "अंबाला शहर नगर निगम की पाँच महीने में पहली सदन बैठक",
              "आठ प्रस्ताव लगभग 25 मिनट में पास; भाजपा पार्षद उठकर गए, फिर लौटे",
              "पार्षदों ने सीवरेज, सफ़ाई और बिजली कर्मचारियों की कमी का मुद्दा उठाया",
              "आयुक्त ने कहा, आवारा कुत्तों के लिए शेल्टर बनेगा"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/eight-agenda-items-passed-in-25-minutes-opposition-outraged-as-bjp-councillors-walk-out-ambala-news-c-36-1-amb1002-174505-2026-12-24"
          },
          "questions": [
            {
              "q": {
                "en": "How long had it been since the council's last house meeting?",
                "hi": "नगर निगम की पिछली सदन बैठक को कितना समय हो गया था?"
              },
              "options": {
                "en": [
                  "Five months",
                  "One year",
                  "Two weeks"
                ],
                "hi": [
                  "पाँच महीने",
                  "एक साल",
                  "दो हफ़्ते"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "How many agenda items were passed in about 25 minutes?",
                "hi": "लगभग 25 मिनट में कितने प्रस्ताव पास हुए?"
              },
              "options": {
                "en": [
                  "Three",
                  "Eight",
                  "Twenty"
                ],
                "hi": [
                  "तीन",
                  "आठ",
                  "बीस"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "What did the commissioner say would be built?",
                "hi": "आयुक्त ने क्या बनाने की बात कही?"
              },
              "options": {
                "en": [
                  "A new bus stand",
                  "A sewage plant",
                  "A shelter for stray dogs"
                ],
                "hi": [
                  "नया बस अड्डा",
                  "सीवरेज प्लांट",
                  "आवारा कुत्तों के लिए शेल्टर"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-24-d",
          "unlock": "2026-12-24",
          "category": {
            "en": "Sport",
            "hi": "खेल"
          },
          "icon": "🏏",
          "title": {
            "en": "Mandhana and Shafali hit hundreds as India women sweep South Africa 3-0",
            "hi": "मंधाना और शेफ़ाली के शतक, भारतीय महिलाओं ने दक्षिण अफ़्रीका का 3-0 से सफ़ाया किया"
          },
          "body": {
            "en": "India's women won the third and last one-day match against South Africa in Bloemfontein by 154 runs, taking the series 3-0. India had already won the series with the second match.\n\nBatting first, India made 378 for 5 in 50 overs. Both openers scored big hundreds. Smriti Mandhana made 137 from 117 balls and Shafali Verma made 131 from 119 balls.\n\nIt was Mandhana's 15th hundred in one-day internationals. That equals the record of former Australia captain Meg Lanning for the most hundreds in women's ODIs.\n\nChasing 379, South Africa were all out for 224 in 38.3 overs.\n\nShafali Verma was named player of the match and also player of the series.\n\nIt is a strong end to the year for the women's team, which has now beaten South Africa in every match of the series on their home ground.",
            "hi": "भारत की महिला टीम ने ब्लोमफ़ोंटेन में दक्षिण अफ़्रीका के ख़िलाफ़ तीसरा और आख़िरी वनडे 154 रन से जीतकर सीरीज़ 3-0 से अपने नाम की। भारत दूसरे मैच के साथ ही सीरीज़ जीत चुका था।\n\nपहले बल्लेबाज़ी करते हुए भारत ने 50 ओवर में 5 विकेट पर 378 रन बनाए। दोनों सलामी बल्लेबाज़ों ने बड़े शतक लगाए। स्मृति मंधाना ने 117 गेंदों पर 137 और शेफ़ाली वर्मा ने 119 गेंदों पर 131 रन बनाए।\n\nयह मंधाना का वनडे में 15वाँ शतक था। इसके साथ उन्होंने महिला वनडे में सबसे ज़्यादा शतकों के ऑस्ट्रेलिया की पूर्व कप्तान मेग लैनिंग के रिकॉर्ड की बराबरी कर ली।\n\n379 रन का पीछा करते हुए दक्षिण अफ़्रीका की टीम 38.3 ओवर में 224 रन पर ऑल आउट हो गई।\n\nशेफ़ाली वर्मा को प्लेयर ऑफ़ द मैच के साथ प्लेयर ऑफ़ द सीरीज़ भी चुना गया।\n\nमहिला टीम के लिए यह साल का शानदार अंत है। टीम ने दक्षिण अफ़्रीका को उसी के घर में सीरीज़ के हर मैच में हराया।"
          },
          "points": {
            "en": [
              "India women won the third ODI by 154 runs and the series 3-0",
              "India scored 378 for 5; South Africa were all out for 224",
              "Mandhana's 15th ODI hundred equals Meg Lanning's record",
              "Shafali Verma (131) was player of the match and of the series"
            ],
            "hi": [
              "भारतीय महिलाओं ने तीसरा वनडे 154 रन से और सीरीज़ 3-0 से जीती",
              "भारत ने 5 विकेट पर 378 रन बनाए; दक्षिण अफ़्रीका 224 पर ऑल आउट",
              "मंधाना के 15वें वनडे शतक से मेग लैनिंग के रिकॉर्ड की बराबरी",
              "शेफ़ाली वर्मा (131) प्लेयर ऑफ़ द मैच और प्लेयर ऑफ़ द सीरीज़"
            ]
          },
          "source": {
            "name": "All India Radio News",
            "url": "https://newsonair.gov.in/india-wins-3-match-odi-series-against-south-africa-3-0/"
          },
          "questions": [
            {
              "q": {
                "en": "By how many runs did India win the third match?",
                "hi": "भारत ने तीसरा मैच कितने रन से जीता?"
              },
              "options": {
                "en": [
                  "54 runs",
                  "154 runs",
                  "254 runs"
                ],
                "hi": [
                  "54 रन",
                  "154 रन",
                  "254 रन"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Whose record did Smriti Mandhana equal?",
                "hi": "स्मृति मंधाना ने किसके रिकॉर्ड की बराबरी की?"
              },
              "options": {
                "en": [
                  "Mithali Raj",
                  "Ellyse Perry",
                  "Meg Lanning"
                ],
                "hi": [
                  "मिताली राज",
                  "एलिस पेरी",
                  "मेग लैनिंग"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Who was named player of the series?",
                "hi": "प्लेयर ऑफ़ द सीरीज़ किसे चुना गया?"
              },
              "options": {
                "en": [
                  "Shafali Verma",
                  "Smriti Mandhana",
                  "Harmanpreet Kaur"
                ],
                "hi": [
                  "शेफ़ाली वर्मा",
                  "स्मृति मंधाना",
                  "हरमनप्रीत कौर"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-24-e",
          "unlock": "2026-12-24",
          "category": {
            "en": "Culture",
            "hi": "संस्कृति"
          },
          "icon": "🎄",
          "title": {
            "en": "Christmas Eve today, and 40 years of India's consumer law",
            "hi": "आज क्रिसमस की पूर्व संध्या, और भारत के उपभोक्ता क़ानून के 40 साल"
          },
          "body": {
            "en": "Today, 24 December, is Christmas Eve. Churches across India will hold midnight Mass, and families will gather, decorate their homes and exchange gifts. Big celebrations are expected in Goa, Mumbai, Delhi, Bengaluru, Kolkata and Shillong. Christmas Day tomorrow is a holiday, and share markets will be closed.\n\nToday is also National Consumer Day. It marks the day in 1986 when the Consumer Protection Act received the President's assent, so this year the law turns 40.\n\nThe law gave ordinary buyers a way to complain about faulty goods, poor services, unfair trade practices and misleading advertisements. In 2019 it was replaced by a newer Consumer Protection Act. The new law also covers online shopping, makes companies responsible for harm caused by their products, allows disputes to be settled through mediation, and set up the Central Consumer Protection Authority.\n\nThe day is a reminder to keep bills, check products, and speak up when something sold is not as promised.",
            "hi": "आज, 24 दिसंबर, क्रिसमस की पूर्व संध्या है। देश भर के गिरजाघरों में आधी रात की प्रार्थना होगी, और परिवार इकट्ठा होकर घर सजाएँगे और तोहफ़े बाँटेंगे। गोवा, मुंबई, दिल्ली, बेंगलुरु, कोलकाता और शिलॉन्ग में बड़े जश्न की उम्मीद है। कल क्रिसमस की छुट्टी है, और शेयर बाज़ार भी बंद रहेंगे।\n\nआज राष्ट्रीय उपभोक्ता दिवस भी है। 1986 में इसी दिन उपभोक्ता संरक्षण अधिनियम को राष्ट्रपति की मंज़ूरी मिली थी, यानी इस साल यह क़ानून 40 साल का हो गया।\n\nइस क़ानून ने आम ख़रीदारों को ख़राब सामान, घटिया सेवा, अनुचित व्यापार और भ्रामक विज्ञापनों की शिकायत करने का रास्ता दिया। 2019 में इसकी जगह नया उपभोक्ता संरक्षण अधिनियम आया। नया क़ानून ऑनलाइन ख़रीदारी को भी शामिल करता है, अपने उत्पाद से हुए नुकसान के लिए कंपनियों को ज़िम्मेदार ठहराता है, आपसी बातचीत (मध्यस्थता) से विवाद सुलझाने की सुविधा देता है, और इसी से केंद्रीय उपभोक्ता संरक्षण प्राधिकरण बना।\n\nयह दिन याद दिलाता है कि बिल संभालकर रखें, सामान जाँचें, और वादे के मुताबिक़ चीज़ न मिले तो आवाज़ उठाएँ।"
          },
          "points": {
            "en": [
              "Christmas Eve today: midnight Mass and family celebrations across India",
              "National Consumer Day marks the 1986 Consumer Protection Act, now 40 years old",
              "A new law in 2019 added online shopping and product liability",
              "The 2019 law set up the Central Consumer Protection Authority"
            ],
            "hi": [
              "आज क्रिसमस की पूर्व संध्या: देश भर में आधी रात की प्रार्थना और पारिवारिक जश्न",
              "राष्ट्रीय उपभोक्ता दिवस 1986 के उपभोक्ता संरक्षण अधिनियम की याद में, जो अब 40 साल का",
              "2019 के नए क़ानून में ऑनलाइन ख़रीदारी और उत्पाद की ज़िम्मेदारी जुड़ी",
              "2019 के क़ानून से केंद्रीय उपभोक्ता संरक्षण प्राधिकरण बना"
            ]
          },
          "source": {
            "name": "Dainik Jagran English",
            "url": "https://english.dainikjagranmpcg.com/top-stories/december-24-2026-national-consumer-day-christmas-eve-india-vs/article-53766"
          },
          "questions": [
            {
              "q": {
                "en": "In which year did the first Consumer Protection Act get the President's assent?",
                "hi": "पहले उपभोक्ता संरक्षण अधिनियम को राष्ट्रपति की मंज़ूरी किस साल मिली?"
              },
              "options": {
                "en": [
                  "1976",
                  "1996",
                  "1986"
                ],
                "hi": [
                  "1976",
                  "1996",
                  "1986"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Which new area does the 2019 consumer law also cover?",
                "hi": "2019 का उपभोक्ता क़ानून किस नए क्षेत्र को भी शामिल करता है?"
              },
              "options": {
                "en": [
                  "Online shopping",
                  "Income tax",
                  "Railway tickets only"
                ],
                "hi": [
                  "ऑनलाइन ख़रीदारी",
                  "आयकर",
                  "सिर्फ़ रेल टिकट"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which day is celebrated alongside Christmas Eve on 24 December?",
                "hi": "24 दिसंबर को क्रिसमस की पूर्व संध्या के साथ कौन-सा दिवस मनाया जाता है?"
              },
              "options": {
                "en": [
                  "Teachers' Day",
                  "National Consumer Day",
                  "Republic Day"
                ],
                "hi": [
                  "शिक्षक दिवस",
                  "राष्ट्रीय उपभोक्ता दिवस",
                  "गणतंत्र दिवस"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-25-a",
          "unlock": "2026-12-25",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🏛️",
          "title": {
            "en": "Lok Sabha passes three GST bills: no more arrests by GST officers",
            "hi": "लोकसभा ने तीन GST विधेयक पास किए: GST अफ़सर अब गिरफ़्तारी नहीं कर सकेंगे"
          },
          "body": {
            "en": "On Thursday the Lok Sabha passed three bills that change the GST laws. They follow decisions taken by the GST Council in October.\n\nUnder the changes, GST officers will no longer have the power to arrest people for GST offences. Court cases for tax evasion will be possible only when more than ₹5 crore is involved. The compulsory six-month minimum jail term for some offences is removed, so courts can choose a fine instead. A GST notice will be sent only for amounts of ₹10,000 or more.\n\nFinance Minister Nirmala Sitharaman said the changes will build taxpayers' trust and make business easier. She said a new clause on notices covering several years will end confusion caused by different High Court rulings.\n\nOpposition members welcomed the end of arrest powers but raised concerns. Congress MP Sasikanth Senthil objected to the clause that makes old notices valid with retrospective effect. NCP (SP) MP Supriya Sule asked for safeguards against harsh enforcement, quick refunds and more help for small businesses.\n\nThe bills now go to the Rajya Sabha. Most changes take effect from 1 April 2027.",
            "hi": "गुरुवार को लोकसभा ने GST क़ानूनों में बदलाव वाले तीन विधेयक पास कर दिए। ये बदलाव अक्टूबर में GST परिषद के फ़ैसलों के आधार पर लाए गए हैं।\n\nनए नियमों के तहत GST अफ़सर अब GST से जुड़े अपराधों में किसी को गिरफ़्तार नहीं कर सकेंगे। टैक्स चोरी का मुक़दमा तभी चलेगा जब रक़म ₹5 करोड़ से ज़्यादा हो। कुछ अपराधों में छह महीने की अनिवार्य न्यूनतम जेल हटा दी गई है, यानी अदालत चाहे तो जुर्माना लगा सकेगी। GST नोटिस अब ₹10,000 या उससे ज़्यादा की रक़म पर ही भेजा जाएगा।\n\nवित्त मंत्री निर्मला सीतारमण ने कहा कि इन बदलावों से करदाताओं का भरोसा बढ़ेगा और कारोबार आसान होगा। उन्होंने कहा कि कई सालों के एक साथ भेजे गए नोटिसों पर नया प्रावधान अलग-अलग हाई कोर्ट के फ़ैसलों से पैदा हुई उलझन ख़त्म करेगा।\n\nविपक्ष के सदस्यों ने गिरफ़्तारी का अधिकार हटाने का स्वागत किया, पर कुछ चिंताएँ भी जताईं। कांग्रेस सांसद शशिकांत सेंथिल ने पुराने नोटिसों को पिछली तारीख़ से वैध बनाने वाले प्रावधान पर आपत्ति की। एनसीपी (एसपी) सांसद सुप्रिया सुले ने मनमानी कार्रवाई से बचाव, जल्दी रिफ़ंड और छोटे कारोबारों को ज़्यादा मदद की माँग की।\n\nअब ये विधेयक राज्यसभा में जाएँगे। ज़्यादातर बदलाव 1 अप्रैल 2027 से लागू होंगे।"
          },
          "points": {
            "en": [
              "GST officers lose the power to arrest for GST offences",
              "Prosecution only for tax evasion above ₹5 crore; minimum notice amount ₹10,000",
              "Government says it builds trust; opposition objects to making old notices valid retrospectively",
              "Bills now go to the Rajya Sabha; most changes from 1 April 2027"
            ],
            "hi": [
              "GST अफ़सरों से GST अपराधों में गिरफ़्तारी का अधिकार हटा",
              "मुक़दमा सिर्फ़ ₹5 करोड़ से ज़्यादा की टैक्स चोरी पर; नोटिस की न्यूनतम रक़म ₹10,000",
              "सरकार के मुताबिक़ भरोसा बढ़ेगा; विपक्ष को पुराने नोटिस पिछली तारीख़ से वैध करने पर आपत्ति",
              "अब विधेयक राज्यसभा में; ज़्यादातर बदलाव 1 अप्रैल 2027 से"
            ]
          },
          "source": {
            "name": "Business Today",
            "url": "https://www.businesstoday.in/latest/economy/story/lok-sabha-passes-three-gst-amendment-bills-arrest-powers-prosecution-threshold-and-tax-notices-in-focus-575574-2026-12-24"
          },
          "questions": [
            {
              "q": {
                "en": "Above what amount of tax evasion will court cases still be possible?",
                "hi": "कितनी रक़म से ज़्यादा की टैक्स चोरी पर अब भी मुक़दमा चल सकेगा?"
              },
              "options": {
                "en": [
                  "₹50 lakh",
                  "₹5 crore",
                  "₹100 crore"
                ],
                "hi": [
                  "₹50 लाख",
                  "₹5 करोड़",
                  "₹100 करोड़"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "What power will GST officers no longer have?",
                "hi": "GST अफ़सरों के पास अब कौन-सा अधिकार नहीं रहेगा?"
              },
              "options": {
                "en": [
                  "The power to arrest",
                  "The power to send notices",
                  "The power to collect tax"
                ],
                "hi": [
                  "गिरफ़्तारी का अधिकार",
                  "नोटिस भेजने का अधिकार",
                  "टैक्स वसूलने का अधिकार"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "What is the smallest amount for which a GST notice will be sent?",
                "hi": "कम से कम कितनी रक़म पर GST नोटिस भेजा जाएगा?"
              },
              "options": {
                "en": [
                  "₹1,000",
                  "₹5,000",
                  "₹10,000"
                ],
                "hi": [
                  "₹1,000",
                  "₹5,000",
                  "₹10,000"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-25-b",
          "unlock": "2026-12-25",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📉",
          "title": {
            "en": "Sensex drops 786 points before the Christmas holiday",
            "hi": "क्रिसमस की छुट्टी से पहले सेंसेक्स 786 अंक गिरा"
          },
          "body": {
            "en": "Share prices fell sharply on Thursday, the last trading day before Christmas. The Sensex lost 786 points, almost 1%, and closed at 82,179. The Nifty fell 246 points to 25,280.\n\nThe main worry came from America. Prices there are still rising fast, and traders now expect the US central bank may raise interest rates again in January. Such fears often make foreign investors cautious about markets like India. The price of Brent crude oil also stayed close to 90 dollars a barrel, which is costly for India because it buys most of its oil from abroad.\n\nEvery sector ended lower. Property, IT and FMCG companies, which make everyday goods like soap and biscuits, fell about 2% each. Tech Mahindra, Hindustan Unilever and Bharti Airtel were among the biggest losers. Adani Enterprises and Bajaj Auto were among the few that gained.\n\nThe rupee also weakened by 8 paise to 92.93 against the US dollar.\n\nMarkets are closed today, 25 December, for Christmas, and trading resumes on Monday.",
            "hi": "गुरुवार को, क्रिसमस से पहले के आख़िरी कारोबारी दिन, शेयर बाज़ार में तेज़ गिरावट रही। सेंसेक्स 786 अंक, यानी क़रीब 1%, गिरकर 82,179 पर बंद हुआ। निफ़्टी 246 अंक टूटकर 25,280 पर आ गया।\n\nसबसे बड़ी चिंता अमेरिका से आई। वहाँ महँगाई अब भी तेज़ी से बढ़ रही है, और कारोबारियों को लगता है कि अमेरिकी केंद्रीय बैंक जनवरी में फिर ब्याज दरें बढ़ा सकता है। ऐसे डर से विदेशी निवेशक अक्सर भारत जैसे बाज़ारों में सावधानी बरतते हैं। ब्रेंट कच्चा तेल भी क़रीब 90 डॉलर प्रति बैरल पर बना रहा, जो भारत के लिए महँगा है क्योंकि भारत अपना ज़्यादातर तेल बाहर से ख़रीदता है।\n\nहर सेक्टर नीचे बंद हुआ। प्रॉपर्टी, IT और FMCG, यानी साबुन-बिस्कुट जैसी रोज़मर्रा की चीज़ें बनाने वाली कंपनियाँ, क़रीब 2-2% गिरीं। टेक महिंद्रा, हिंदुस्तान यूनिलीवर और भारती एयरटेल सबसे ज़्यादा गिरने वालों में रहे। अदाणी एंटरप्राइज़ेज़ और बजाज ऑटो उन गिने-चुने शेयरों में थे जो चढ़े।\n\nरुपया भी 8 पैसे कमज़ोर होकर डॉलर के मुक़ाबले 92.93 पर पहुँच गया।\n\nआज, 25 दिसंबर, क्रिसमस की वजह से बाज़ार बंद हैं, और कारोबार सोमवार को फिर शुरू होगा।"
          },
          "points": {
            "en": [
              "Sensex fell 786 points to 82,179; Nifty closed at 25,280",
              "Fear of another US interest rate rise and oil near 90 dollars weighed on shares",
              "All sectors fell; property, IT and FMCG down about 2% each",
              "Rupee weakened to 92.93; markets shut today for Christmas"
            ],
            "hi": [
              "सेंसेक्स 786 अंक गिरकर 82,179 पर; निफ़्टी 25,280 पर बंद",
              "अमेरिका में फिर ब्याज दर बढ़ने का डर और 90 डॉलर के क़रीब तेल से शेयरों पर दबाव",
              "सभी सेक्टर गिरे; प्रॉपर्टी, IT और FMCG क़रीब 2-2% नीचे",
              "रुपया कमज़ोर होकर 92.93 पर; आज क्रिसमस पर बाज़ार बंद"
            ]
          },
          "source": {
            "name": "HDFC Sky",
            "url": "https://hdfcsky.com/news/market-close-report-today-december-24-2026-nifty-sensex-plunge-as-oil-fed-scare-stocks"
          },
          "questions": [
            {
              "q": {
                "en": "Where did the Sensex close on Thursday?",
                "hi": "गुरुवार को सेंसेक्स कहाँ बंद हुआ?"
              },
              "options": {
                "en": [
                  "85,500",
                  "79,900",
                  "82,179"
                ],
                "hi": [
                  "85,500",
                  "79,900",
                  "82,179"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "What worry from America pushed shares down?",
                "hi": "अमेरिका से जुड़ी किस चिंता ने शेयरों को नीचे धकेला?"
              },
              "options": {
                "en": [
                  "A possible new interest rate rise",
                  "A bank strike",
                  "A ban on Indian goods"
                ],
                "hi": [
                  "ब्याज दरें फिर बढ़ने की आशंका",
                  "बैंक हड़ताल",
                  "भारतीय सामान पर रोक"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Why are share markets closed today?",
                "hi": "आज शेयर बाज़ार क्यों बंद हैं?"
              },
              "options": {
                "en": [
                  "Diwali",
                  "Christmas",
                  "An election"
                ],
                "hi": [
                  "दिवाली",
                  "क्रिसमस",
                  "चुनाव"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-25-c",
          "unlock": "2026-12-25",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🙏",
          "title": {
            "en": "Three-day Shaheedi Jor Mela begins today at Dosadka near Ambala",
            "hi": "अंबाला के दोसड़का में आज से तीन दिन का शहीदी जोड़ मेला"
          },
          "body": {
            "en": "A three-day Shaheedi Jor Mela begins today, 25 December, at the Yadgar Gurdwara of Baba Zorawar Singh and Baba Fateh Singh in Dosadka, in the Mulana area of Ambala district.\n\nThe mela remembers the martyrdom of the younger Sahibzade, the two young sons of Guru Gobind Singh, and of their grandmother Mata Gujri. The gurdwara committee expects thousands of devotees from Haryana, Punjab and Uttar Pradesh.\n\nToday a large nagar kirtan, a religious procession, will leave the gurdwara and pass through several villages and markets before ending at Maujgarh. Gatka teams will show the traditional Sikh martial art along the way.\n\nTomorrow there will be amrit sanchar, a turban-tying competition, a poetry competition and a blood donation camp.\n\nOn 27 December a free health check-up camp will be held at the charitable hospital in Dosadka. The same day a large kirtan darbar will take place, with dhadi singers and preachers reciting gurbani and telling the history of the martyrdom.",
            "hi": "अंबाला ज़िले के मुलाना क्षेत्र में दोसड़का के यादगार गुरुद्वारा बाबा ज़ोरावर सिंह, बाबा फ़तेह सिंह में आज, 25 दिसंबर, से तीन दिन का शहीदी जोड़ मेला शुरू हो रहा है।\n\nयह मेला छोटे साहिबज़ादों, यानी गुरु गोबिंद सिंह जी के दो छोटे बेटों, और उनकी दादी माता गुजरी जी की शहादत की याद में होता है। गुरुद्वारा कमेटी को हरियाणा, पंजाब और उत्तर प्रदेश से हज़ारों श्रद्धालुओं के आने की उम्मीद है।\n\nआज गुरुद्वारे से एक विशाल नगर कीर्तन निकलेगा, जो कई गाँवों और बाज़ारों से होते हुए मौजगढ़ में समाप्त होगा। रास्ते में गतका दल सिखों की पारंपरिक युद्ध-कला का प्रदर्शन करेंगे।\n\nकल अमृत संचार, सुंदर दस्तार (पगड़ी बाँधने) की प्रतियोगिता, कविता प्रतियोगिता और रक्तदान शिविर होगा।\n\n27 दिसंबर को दोसड़का के चैरिटेबल अस्पताल में मुफ़्त स्वास्थ्य जाँच शिविर लगेगा। उसी दिन बड़ा कीर्तन दरबार सजेगा, जिसमें ढाडी जत्थे और कथावाचक गुरबाणी कीर्तन करेंगे और शहादत का इतिहास सुनाएँगे।"
          },
          "points": {
            "en": [
              "Three-day mela at Dosadka, Mulana area of Ambala, from 25 to 27 December",
              "It remembers the martyrdom of Guru Gobind Singh's younger sons and Mata Gujri",
              "Nagar kirtan today from Dosadka to Maujgarh, with gatka displays",
              "Blood donation camp tomorrow; free health check-up and kirtan darbar on 27 December"
            ],
            "hi": [
              "अंबाला के मुलाना क्षेत्र के दोसड़का में 25 से 27 दिसंबर तक तीन दिन का मेला",
              "गुरु गोबिंद सिंह जी के छोटे साहिबज़ादों और माता गुजरी जी की शहादत की याद",
              "आज दोसड़का से मौजगढ़ तक नगर कीर्तन, गतका प्रदर्शन के साथ",
              "कल रक्तदान शिविर; 27 दिसंबर को मुफ़्त स्वास्थ्य जाँच और कीर्तन दरबार"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/three-day-shaheedi-jorh-mela-to-be-held-at-dosadka-starting-december-25-ambala-news-c-36-1-amb1001-174456-2026-12-23"
          },
          "questions": [
            {
              "q": {
                "en": "Whose martyrdom does the Dosadka mela remember?",
                "hi": "दोसड़का का मेला किसकी शहादत की याद में होता है?"
              },
              "options": {
                "en": [
                  "Bhagat Singh and his friends",
                  "Guru Gobind Singh's younger sons and Mata Gujri",
                  "Soldiers of the 1965 war"
                ],
                "hi": [
                  "भगत सिंह और उनके साथी",
                  "गुरु गोबिंद सिंह जी के छोटे साहिबज़ादे और माता गुजरी जी",
                  "1965 के युद्ध के सैनिक"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Where does today's nagar kirtan end?",
                "hi": "आज का नगर कीर्तन कहाँ समाप्त होगा?"
              },
              "options": {
                "en": [
                  "Maujgarh",
                  "Ambala Cantt",
                  "Kurukshetra"
                ],
                "hi": [
                  "मौजगढ़",
                  "अंबाला छावनी",
                  "कुरुक्षेत्र"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which camp is planned for tomorrow, 26 December?",
                "hi": "कल, 26 दिसंबर, को कौन-सा शिविर लगेगा?"
              },
              "options": {
                "en": [
                  "An eye surgery camp",
                  "A vaccination camp",
                  "A blood donation camp"
                ],
                "hi": [
                  "आँखों के ऑपरेशन का शिविर",
                  "टीकाकरण शिविर",
                  "रक्तदान शिविर"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-25-d",
          "unlock": "2026-12-25",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "Ishan Kishan's 82 wins India the T20 series against Sri Lanka",
            "hi": "ईशान किशन के 82 रनों से भारत ने श्रीलंका से T20 सीरीज़ जीती"
          },
          "body": {
            "en": "India beat Sri Lanka by 30 runs in the second T20 match in Cuttack on Thursday. With a 2-0 lead in the three-match series, India have won the series with one game to spare.\n\nSri Lanka won the toss and asked India to bat. India lost early wickets, including captain Shreyas Iyer for a duck, but wicketkeeper-batter Ishan Kishan held the innings together. He hit 82 runs from 54 balls and was named Player of the Match. Tilak Varma made 30, and Kishan and Shivam Dube added 50 runs together late in the innings. India finished on 191 for 8.\n\nSri Lanka fought back through Kamindu Mendis and Dasun Shanaka, and Tharindu Ratnayake scored an unbeaten 50 at the end. But they could reach only 161 for 7. Arshdeep Singh took two wickets.\n\nKishan now has 1,343 international T20 runs in 2026, the most by a batter from a top cricket nation in one calendar year. India have not lost a home T20 series for seven years.\n\nThe last match is in Pune on Sunday, 27 December.",
            "hi": "गुरुवार को कटक में दूसरे T20 मैच में भारत ने श्रीलंका को 30 रन से हरा दिया। तीन मैचों की सीरीज़ में 2-0 की बढ़त के साथ भारत ने एक मैच बाक़ी रहते सीरीज़ जीत ली।\n\nश्रीलंका ने टॉस जीतकर भारत को बल्लेबाज़ी दी। भारत ने शुरू में कुछ विकेट जल्दी गँवाए, कप्तान श्रेयस अय्यर भी शून्य पर आउट हुए, लेकिन विकेटकीपर-बल्लेबाज़ ईशान किशन ने पारी संभाली। उन्होंने 54 गेंदों पर 82 रन बनाए और 'प्लेयर ऑफ़ द मैच' चुने गए। तिलक वर्मा ने 30 रन जोड़े, और आख़िरी ओवरों में किशन और शिवम दुबे ने मिलकर 50 रन जोड़े। भारत ने 8 विकेट पर 191 रन बनाए।\n\nश्रीलंका की ओर से कमिंदु मेंडिस और दसुन शनाका ने मुक़ाबला किया, और आख़िर में थरिंदु रत्नायके ने नाबाद 50 रन बनाए। फिर भी टीम 7 विकेट पर 161 रन तक ही पहुँच सकी। अर्शदीप सिंह ने दो विकेट लिए।\n\nकिशन के अब 2026 में अंतरराष्ट्रीय T20 में 1,343 रन हो गए हैं, जो किसी बड़े क्रिकेट देश के बल्लेबाज़ के एक कैलेंडर साल में सबसे ज़्यादा हैं। भारत सात साल से घर में कोई T20 सीरीज़ नहीं हारा है।\n\nआख़िरी मैच रविवार, 27 दिसंबर को पुणे में होगा।"
          },
          "points": {
            "en": [
              "India beat Sri Lanka by 30 runs in Cuttack and lead the series 2-0",
              "Ishan Kishan scored 82 off 54 balls and was Player of the Match",
              "India made 191 for 8; Sri Lanka reached 161 for 7",
              "Third and final match in Pune on 27 December"
            ],
            "hi": [
              "कटक में भारत ने श्रीलंका को 30 रन से हराया, सीरीज़ में 2-0 की बढ़त",
              "ईशान किशन ने 54 गेंदों पर 82 रन बनाए, बने 'प्लेयर ऑफ़ द मैच'",
              "भारत 191/8; श्रीलंका 161/7 तक ही पहुँचा",
              "तीसरा और आख़िरी मैच 27 दिसंबर को पुणे में"
            ]
          },
          "source": {
            "name": "ESPNcricinfo",
            "url": "https://www.espn.com/cricket/series/24286/report/1529239/india-vs-sri-lanka-2nd-t20i-24286"
          },
          "questions": [
            {
              "q": {
                "en": "How many runs did Ishan Kishan score?",
                "hi": "ईशान किशन ने कितने रन बनाए?"
              },
              "options": {
                "en": [
                  "64",
                  "82",
                  "101"
                ],
                "hi": [
                  "64",
                  "82",
                  "101"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "In which city was the second T20 match played?",
                "hi": "दूसरा T20 मैच किस शहर में खेला गया?"
              },
              "options": {
                "en": [
                  "Cuttack",
                  "Pune",
                  "Kolkata"
                ],
                "hi": [
                  "कटक",
                  "पुणे",
                  "कोलकाता"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "By how many runs did India win?",
                "hi": "भारत कितने रन से जीता?"
              },
              "options": {
                "en": [
                  "10 runs",
                  "55 runs",
                  "30 runs"
                ],
                "hi": [
                  "10 रन",
                  "55 रन",
                  "30 रन"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-25-e",
          "unlock": "2026-12-25",
          "category": {
            "en": "Festivals",
            "hi": "त्योहार"
          },
          "icon": "⭐",
          "title": {
            "en": "Christmas today, also marked as Good Governance Day",
            "hi": "आज क्रिसमस, साथ ही सुशासन दिवस भी"
          },
          "body": {
            "en": "Merry Christmas! Today, 25 December, Christians across India celebrate the birth of Jesus Christ. After midnight prayers, families visit churches, share cake and sweets, and meet friends and neighbours. Many people of other faiths join in too, and cities like Goa, Mumbai, Kolkata and Shillong are lit up with stars and lights.\n\nToday is also Good Governance Day, or Sushasan Diwas. It marks the birth anniversary of former Prime Minister Atal Bihari Vajpayee, who was born on this day in 1924 in Gwalior. The day was first observed in 2014.\n\nThe day ends Good Governance Week, held from 18 to 25 December. During the week, central and state offices and district officials hold camps to solve people's complaints. This year a campaign called \"Prashasan Gaon Ki Ore\", meaning administration goes to the village, has been held in around 800 districts.\n\n25 December is also the birth anniversary of educationist Madan Mohan Malaviya, the founder of Banaras Hindu University.\n\nAll government offices, banks and schools are closed today for the Christmas holiday.",
            "hi": "क्रिसमस की शुभकामनाएँ! आज, 25 दिसंबर को, देश भर के ईसाई ईसा मसीह का जन्मदिन मना रहे हैं। आधी रात की प्रार्थना के बाद परिवार गिरजाघर जाते हैं, केक और मिठाइयाँ बाँटते हैं, और दोस्तों-पड़ोसियों से मिलते हैं। दूसरे धर्मों के बहुत से लोग भी इसमें शामिल होते हैं, और गोवा, मुंबई, कोलकाता और शिलॉन्ग जैसे शहर सितारों और रोशनी से जगमगा उठते हैं।\n\nआज सुशासन दिवस भी है। यह पूर्व प्रधानमंत्री अटल बिहारी वाजपेयी की जयंती पर मनाया जाता है, जिनका जन्म 1924 में इसी दिन ग्वालियर में हुआ था। यह दिवस पहली बार 2014 में मनाया गया था।\n\nइसी दिन 18 से 25 दिसंबर तक चला सुशासन सप्ताह पूरा होता है। इस हफ़्ते में केंद्र और राज्यों के दफ़्तर और ज़िला अधिकारी लोगों की शिकायतें सुलझाने के लिए शिविर लगाते हैं। इस साल 'प्रशासन गाँव की ओर' नाम का अभियान क़रीब 800 ज़िलों में चलाया गया।\n\n25 दिसंबर शिक्षाविद् मदन मोहन मालवीय की भी जयंती है, जिन्होंने बनारस हिंदू विश्वविद्यालय की स्थापना की थी।\n\nक्रिसमस की छुट्टी के कारण आज सरकारी दफ़्तर, बैंक और स्कूल बंद हैं।"
          },
          "points": {
            "en": [
              "Christmas today: church prayers, cake and celebrations across India",
              "Good Governance Day marks Atal Bihari Vajpayee's birth anniversary (born 1924, Gwalior)",
              "Good Governance Week ran 18–25 December, with complaint camps in about 800 districts",
              "Also the birth anniversary of Madan Mohan Malaviya, founder of BHU"
            ],
            "hi": [
              "आज क्रिसमस: देश भर में गिरजाघरों में प्रार्थना, केक और जश्न",
              "सुशासन दिवस अटल बिहारी वाजपेयी की जयंती पर (जन्म 1924, ग्वालियर)",
              "18 से 25 दिसंबर तक सुशासन सप्ताह, क़रीब 800 ज़िलों में शिकायत शिविर",
              "आज BHU के संस्थापक मदन मोहन मालवीय की भी जयंती"
            ]
          },
          "source": {
            "name": "Vajiram & Ravi",
            "url": "https://vajiramandravi.com/current-affairs/good-governance-day-2026/"
          },
          "questions": [
            {
              "q": {
                "en": "Whose birth anniversary is marked as Good Governance Day?",
                "hi": "सुशासन दिवस किसकी जयंती पर मनाया जाता है?"
              },
              "options": {
                "en": [
                  "Atal Bihari Vajpayee",
                  "Lal Bahadur Shastri",
                  "Indira Gandhi"
                ],
                "hi": [
                  "अटल बिहारी वाजपेयी",
                  "लाल बहादुर शास्त्री",
                  "इंदिरा गांधी"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "In which year was Good Governance Day first observed?",
                "hi": "सुशासन दिवस पहली बार किस साल मनाया गया?"
              },
              "options": {
                "en": [
                  "2004",
                  "2019",
                  "2014"
                ],
                "hi": [
                  "2004",
                  "2019",
                  "2014"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Which university did Madan Mohan Malaviya found?",
                "hi": "मदन मोहन मालवीय ने किस विश्वविद्यालय की स्थापना की?"
              },
              "options": {
                "en": [
                  "Delhi University",
                  "Banaras Hindu University",
                  "Aligarh Muslim University"
                ],
                "hi": [
                  "दिल्ली विश्वविद्यालय",
                  "बनारस हिंदू विश्वविद्यालय",
                  "अलीगढ़ मुस्लिम विश्वविद्यालय"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-26-a",
          "unlock": "2026-12-26",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🏛️",
          "title": {
            "en": "Lok Sabha sets a record: 154 private members' bills in one day",
            "hi": "लोकसभा में रिकॉर्ड: एक दिन में 154 निजी विधेयक पेश"
          },
          "body": {
            "en": "The Lok Sabha set a new record on Thursday, 24 December, when members introduced 154 private members' bills in a single sitting. The earlier record was 145 bills, on 3 December 2021. Speaker Om Birla was in the chair.\n\nA private member's bill is a proposed law brought by an MP who is not a minister. MPs from different parties use these bills to draw attention to issues they care about.\n\nThis time the bills covered many subjects: a legal guarantee of crop prices (MSP), crop insurance, rules for artificial intelligence, children's safety online, cancer care, mental health, care of senior citizens, saving rivers, free city buses and rules for coaching centres. A Congress MP brought a bill to treat snakebite as a serious disease, to cut deaths from it. Other MPs asked for protection for lawyers.\n\nVery few such bills become law. Only 14 have done so since Independence, the last one in 1970. Most are withdrawn, often after the government responds to the issue raised.\n\nThe winter session of Parliament ends on 30 December.",
            "hi": "गुरुवार, 24 दिसंबर को लोकसभा में नया रिकॉर्ड बना। एक ही बैठक में सांसदों ने 154 निजी विधेयक (प्राइवेट मेंबर्स बिल) पेश किए। पिछला रिकॉर्ड 145 विधेयकों का था, जो 3 दिसंबर 2021 को बना था। गुरुवार की बैठक की अध्यक्षता लोकसभा अध्यक्ष ओम बिरला ने की।\n\nनिजी विधेयक वह प्रस्तावित क़ानून होता है जिसे कोई ऐसा सांसद लाता है जो मंत्री नहीं है। अलग-अलग दलों के सांसद इन विधेयकों के ज़रिए उन मुद्दों पर ध्यान खींचते हैं जो उन्हें ज़रूरी लगते हैं।\n\nइस बार विधेयक कई विषयों पर थे: फ़सल के दाम (MSP) की क़ानूनी गारंटी, फ़सल बीमा, आर्टिफ़िशियल इंटेलिजेंस के नियम, ऑनलाइन बच्चों की सुरक्षा, कैंसर का इलाज, मानसिक स्वास्थ्य, बुज़ुर्गों की देखभाल, नदियों को बचाना, शहरों में मुफ़्त बसें और कोचिंग सेंटरों के नियम। कांग्रेस के एक सांसद ने साँप के काटने को गंभीर बीमारी मानने का विधेयक रखा, ताकि इससे होने वाली मौतें घटें। कुछ सांसदों ने वकीलों की सुरक्षा की माँग की।\n\nऐसे बहुत कम विधेयक क़ानून बन पाते हैं। आज़ादी के बाद से सिर्फ़ 14 ही क़ानून बने हैं, आख़िरी 1970 में। ज़्यादातर वापस ले लिए जाते हैं, अक्सर तब जब सरकार उस मुद्दे पर जवाब दे देती है।\n\nसंसद का शीतकालीन सत्र 30 दिसंबर को ख़त्म होगा।"
          },
          "points": {
            "en": [
              "154 private members' bills introduced in the Lok Sabha on 24 December, a record",
              "The old record was 145 bills, on 3 December 2021",
              "Topics included MSP, rules for AI, children's online safety, cancer care and snakebite",
              "Only 14 such bills have become law since Independence"
            ],
            "hi": [
              "24 दिसंबर को लोकसभा में 154 निजी विधेयक पेश, यह एक रिकॉर्ड है",
              "पुराना रिकॉर्ड 3 दिसंबर 2021 को 145 विधेयकों का था",
              "विषयों में MSP, AI के नियम, बच्चों की ऑनलाइन सुरक्षा, कैंसर का इलाज और साँप का काटना शामिल",
              "आज़ादी के बाद से ऐसे सिर्फ़ 14 विधेयक क़ानून बने हैं"
            ]
          },
          "source": {
            "name": "Deccan Chronicle",
            "url": "https://www.deccanchronicle.com/nation/lok-sabha-sets-record-with-154-private-members-bills-in-a-day-2017357"
          },
          "questions": [
            {
              "q": {
                "en": "How many private members' bills were introduced in the Lok Sabha in one day?",
                "hi": "लोकसभा में एक दिन में कितने निजी विधेयक पेश हुए?"
              },
              "options": {
                "en": [
                  "145",
                  "154",
                  "104"
                ],
                "hi": [
                  "145",
                  "154",
                  "104"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How many private members' bills have become law since Independence?",
                "hi": "आज़ादी के बाद से कितने निजी विधेयक क़ानून बने हैं?"
              },
              "options": {
                "en": [
                  "14",
                  "40",
                  "140"
                ],
                "hi": [
                  "14",
                  "40",
                  "140"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "When does Parliament's winter session end?",
                "hi": "संसद का शीतकालीन सत्र कब ख़त्म होगा?"
              },
              "options": {
                "en": [
                  "26 December",
                  "15 January",
                  "30 December"
                ],
                "hi": [
                  "26 दिसंबर",
                  "15 जनवरी",
                  "30 दिसंबर"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-26-b",
          "unlock": "2026-12-26",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "🛒",
          "title": {
            "en": "RBI warns that rising prices are spreading; growth stays strong",
            "hi": "RBI की चेतावनी: महँगाई फैल रही है, पर विकास तेज़"
          },
          "body": {
            "en": "Prices in India are rising fast and are worrying the Reserve Bank of India (RBI), says its monthly bulletin, released on Thursday, 24 December.\n\nRetail inflation, the rise in everyday prices, was 6.17% in November, up from 6.09% in October. It is the second month in a row above 6%, the top of the RBI's comfort range. The bulletin says price rises are now spreading widely. Cereals, pulses, milk, eggs and cooking oil all became costlier. Bad weather has hurt crops, and sowing of winter (rabi) crops is slower than last year.\n\nTo control prices, the RBI raised its main interest rate, the repo rate, by half a percentage point to 6% earlier this month. This can make home and car loans dearer.\n\nThere is good news too. The economy grew 7.9% in July to September, and the bulletin says growth stayed strong after that. Goods exports grew for the eighth month running in November. But imports of gold and petroleum grew even faster, so the trade gap nearly doubled from a year ago.",
            "hi": "देश में दाम तेज़ी से बढ़ रहे हैं और इससे भारतीय रिज़र्व बैंक (RBI) चिंतित है। गुरुवार, 24 दिसंबर को जारी RBI के मासिक बुलेटिन में यह बात कही गई है।\n\nखुदरा महँगाई, यानी रोज़मर्रा की चीज़ों के दाम बढ़ने की दर, नवंबर में 6.17% रही। अक्टूबर में यह 6.09% थी। लगातार दूसरे महीने यह 6% से ऊपर रही, जो RBI की तय सीमा का ऊपरी छोर है। बुलेटिन के मुताबिक़ दाम अब हर तरफ़ बढ़ रहे हैं। अनाज, दालें, दूध, अंडे और खाने का तेल, सब महँगे हुए। ख़राब मौसम से फ़सलों को नुक़सान हुआ है और रबी की बुवाई पिछले साल से धीमी है।\n\nदाम काबू में रखने के लिए RBI ने इसी महीने अपनी मुख्य ब्याज दर, रेपो रेट, आधा प्रतिशत बढ़ाकर 6% कर दी थी। इससे घर और गाड़ी के क़र्ज़ महँगे हो सकते हैं।\n\nअच्छी ख़बर भी है। जुलाई से सितंबर में अर्थव्यवस्था 7.9% बढ़ी, और बुलेटिन कहता है कि उसके बाद भी रफ़्तार अच्छी रही। नवंबर में लगातार आठवें महीने सामान का निर्यात बढ़ा। लेकिन सोने और पेट्रोलियम का आयात उससे भी तेज़ बढ़ा, इसलिए व्यापार घाटा पिछले साल के मुक़ाबले क़रीब दोगुना हो गया।"
          },
          "points": {
            "en": [
              "Retail inflation 6.17% in November, above 6% for the second month",
              "Cereals, pulses, milk, eggs and cooking oil became costlier",
              "RBI raised the repo rate to 6% this month",
              "The economy grew 7.9% in July to September"
            ],
            "hi": [
              "नवंबर में खुदरा महँगाई 6.17%, लगातार दूसरे महीने 6% से ऊपर",
              "अनाज, दालें, दूध, अंडे और खाने का तेल महँगे हुए",
              "RBI ने इस महीने रेपो रेट बढ़ाकर 6% की",
              "जुलाई से सितंबर में अर्थव्यवस्था 7.9% बढ़ी"
            ]
          },
          "source": {
            "name": "The Indian Wire",
            "url": "https://www.theindianwire.com/business/rbi-bulletin-december-2026-inflation-entrenched-gdp-growth-357177/"
          },
          "questions": [
            {
              "q": {
                "en": "What was retail inflation in November?",
                "hi": "नवंबर में खुदरा महँगाई कितनी रही?"
              },
              "options": {
                "en": [
                  "4.5%",
                  "6.17%",
                  "7.9%"
                ],
                "hi": [
                  "4.5%",
                  "6.17%",
                  "7.9%"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "What is the RBI's repo rate now?",
                "hi": "अब RBI का रेपो रेट कितना है?"
              },
              "options": {
                "en": [
                  "5%",
                  "5.5%",
                  "6%"
                ],
                "hi": [
                  "5%",
                  "5.5%",
                  "6%"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How fast did the economy grow in July to September?",
                "hi": "जुलाई से सितंबर में अर्थव्यवस्था कितनी बढ़ी?"
              },
              "options": {
                "en": [
                  "7.9%",
                  "6.17%",
                  "3%"
                ],
                "hi": [
                  "7.9%",
                  "6.17%",
                  "3%"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-26-c",
          "unlock": "2026-12-26",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🏗️",
          "title": {
            "en": "Haryana gets ₹2,150 crore of projects on Good Governance Day",
            "hi": "सुशासन दिवस पर हरियाणा को ₹2,150 करोड़ की परियोजनाएँ"
          },
          "body": {
            "en": "Haryana Chief Minister Nayab Singh Saini opened and laid foundation stones for development projects worth more than ₹2,150 crore on Friday, 25 December. The state-level Good Governance Day event was held in Panchkula, and programmes were held in all 23 districts.\n\nAmong the projects, the Chief Minister opened a park and a gym in Pilkhani village in Ambala district.\n\nHe also started a statewide drive, the Atal Sushasan Samrasta Abhiyan. It runs until 20 February 2027 and covers cleanliness, saving water, planting trees, better traffic management, removing encroachments and making sure eligible people get the benefits of government schemes.\n\nA new mobile app, Jan Samvad, was launched. With it, people can check the progress of their complaints and see what action was taken.\n\nUnder a rural housing scheme, 3,916 families in 55 villages got allotment letters for plots of 100 or 50 square yards. Keys to 993 flats for poorer families were handed over in Faridabad, Rohtak, Rewari and Panipat.\n\nThe Chief Minister said good governance is not only about making schemes, but about making sure their benefits reach the right person.",
            "hi": "हरियाणा के मुख्यमंत्री नायब सिंह सैनी ने शुक्रवार, 25 दिसंबर को ₹2,150 करोड़ से ज़्यादा की विकास परियोजनाओं का उद्घाटन और शिलान्यास किया। सुशासन दिवस का राज्य-स्तरीय कार्यक्रम पंचकूला में हुआ, और सभी 23 ज़िलों में भी कार्यक्रम हुए।\n\nइन परियोजनाओं में मुख्यमंत्री ने अंबाला ज़िले के पिलखनी गाँव में एक पार्क और व्यायामशाला (जिम) का उद्घाटन भी किया।\n\nउन्होंने पूरे राज्य में 'अटल सुशासन समरसता अभियान' भी शुरू किया। यह 20 फ़रवरी 2027 तक चलेगा। इसमें सफ़ाई, पानी बचाना, पेड़ लगाना, यातायात सुधारना, अतिक्रमण हटाना और पात्र लोगों तक सरकारी योजनाओं का फ़ायदा पहुँचाना शामिल है।\n\n'जन संवाद' नाम का नया मोबाइल ऐप भी शुरू हुआ। इससे लोग अपनी शिकायत की स्थिति और उस पर हुई कार्रवाई देख सकेंगे।\n\nग्रामीण आवास योजना के तहत 55 गाँवों के 3,916 परिवारों को 100 या 50 गज़ के प्लॉट के आवंटन पत्र मिले। फ़रीदाबाद, रोहतक, रेवाड़ी और पानीपत में ग़रीब परिवारों के 993 फ़्लैटों की चाबियाँ सौंपी गईं।\n\nमुख्यमंत्री ने कहा कि सुशासन का मतलब सिर्फ़ योजनाएँ बनाना नहीं, बल्कि यह पक्का करना है कि उनका फ़ायदा सही व्यक्ति तक पहुँचे।"
          },
          "points": {
            "en": [
              "Projects worth over ₹2,150 crore at the Good Governance Day event in Panchkula",
              "A park and gym opened in Pilkhani village, Ambala district",
              "Statewide drive until 20 February 2027; Jan Samvad app to track complaints",
              "Plot letters for 3,916 families and keys to 993 flats"
            ],
            "hi": [
              "पंचकूला में सुशासन दिवस कार्यक्रम में ₹2,150 करोड़ से ज़्यादा की परियोजनाएँ",
              "अंबाला ज़िले के पिलखनी गाँव में पार्क और जिम का उद्घाटन",
              "20 फ़रवरी 2027 तक राज्यव्यापी अभियान; शिकायत देखने के लिए जन संवाद ऐप",
              "3,916 परिवारों को प्लॉट के पत्र और 993 फ़्लैटों की चाबियाँ"
            ]
          },
          "source": {
            "name": "Chandigarh City News",
            "url": "https://www.chandigarhcitynews.com/haryana-gets-dev-projects-worth-over-rs-2150-cr-on-good-governance-day-cm/"
          },
          "questions": [
            {
              "q": {
                "en": "Where was Haryana's state-level Good Governance Day event held?",
                "hi": "हरियाणा का राज्य-स्तरीय सुशासन दिवस कार्यक्रम कहाँ हुआ?"
              },
              "options": {
                "en": [
                  "Rohtak",
                  "Hisar",
                  "Panchkula"
                ],
                "hi": [
                  "रोहतक",
                  "हिसार",
                  "पंचकूला"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "What can people do with the new Jan Samvad app?",
                "hi": "नए जन संवाद ऐप से लोग क्या कर सकते हैं?"
              },
              "options": {
                "en": [
                  "Book train tickets",
                  "Track their complaints",
                  "Pay electricity bills"
                ],
                "hi": [
                  "रेल टिकट बुक करना",
                  "अपनी शिकायत की स्थिति देखना",
                  "बिजली का बिल भरना"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "In which Ambala district village were a park and gym opened?",
                "hi": "अंबाला ज़िले के किस गाँव में पार्क और जिम का उद्घाटन हुआ?"
              },
              "options": {
                "en": [
                  "Pilkhani",
                  "Barara",
                  "Mullana"
                ],
                "hi": [
                  "पिलखनी",
                  "बराड़ा",
                  "मुलाना"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-26-d",
          "unlock": "2026-12-26",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "Jaiswal hits a third hundred in a row as Mumbai win again",
            "hi": "जायसवाल का लगातार तीसरा शतक, मुंबई की फिर जीत"
          },
          "body": {
            "en": "Yashasvi Jaiswal scored his third century in a row in the Vijay Hazare Trophy, India's national one-day competition, on Thursday, 24 December.\n\nPlaying for Mumbai against Hyderabad near Bengaluru, Jaiswal made 133 not out from 106 balls, with 11 fours and five sixes. Mumbai reached 233 for 3 in just 37 overs and won by seven wickets. Musheer Khan scored 50 and added 145 runs with Jaiswal. Suryakumar Yadav was out first ball.\n\nEarlier, Hyderabad were all out for 230. Suryansh Shedge took four wickets for Mumbai.\n\nIt was Mumbai's fifth win in five matches. Jaiswal was not out in all three of his hundreds, after scores of 106 and 166 in the matches before. He now has 511 runs in five matches.\n\nIn other games, Haryana lost to Services by 80 runs despite 152 from Lakshya Dalal, and Jharkhand beat Gujarat by just three runs.",
            "hi": "यशस्वी जायसवाल ने गुरुवार, 24 दिसंबर को विजय हज़ारे ट्रॉफ़ी में लगातार तीसरा शतक लगाया। यह देश का राष्ट्रीय एकदिवसीय टूर्नामेंट है।\n\nबेंगलुरु के पास हैदराबाद के ख़िलाफ़ मुंबई के लिए खेलते हुए जायसवाल ने 106 गेंदों पर नाबाद 133 रन बनाए, जिनमें 11 चौके और पाँच छक्के थे। मुंबई ने सिर्फ़ 37 ओवर में 3 विकेट पर 233 रन बनाकर सात विकेट से मैच जीता। मुशीर ख़ान ने 50 रन बनाए और जायसवाल के साथ 145 रन जोड़े। सूर्यकुमार यादव पहली ही गेंद पर आउट हो गए।\n\nइससे पहले हैदराबाद की टीम 230 रन पर आउट हो गई थी। मुंबई के सूर्यांश शेडगे ने चार विकेट लिए।\n\nयह पाँच मैचों में मुंबई की पाँचवीं जीत थी। जायसवाल अपने तीनों शतकों में नाबाद रहे; पिछले मैचों में उन्होंने 106 और 166 रन बनाए थे। अब पाँच मैचों में उनके 511 रन हो गए हैं।\n\nदूसरे मैचों में लक्ष्य दलाल के 152 रनों के बावजूद हरियाणा सर्विसेज़ से 80 रन से हार गया, और झारखंड ने गुजरात को सिर्फ़ तीन रन से हराया।"
          },
          "points": {
            "en": [
              "Jaiswal 133 not out from 106 balls: his third straight hundred",
              "Mumbai beat Hyderabad by seven wickets with 13 overs to spare",
              "Fifth win in five matches for Mumbai; Jaiswal has 511 runs",
              "Haryana lost to Services despite Lakshya Dalal's 152"
            ],
            "hi": [
              "जायसवाल 106 गेंदों पर नाबाद 133: लगातार तीसरा शतक",
              "मुंबई ने हैदराबाद को 13 ओवर बाक़ी रहते सात विकेट से हराया",
              "पाँच मैचों में मुंबई की पाँचवीं जीत; जायसवाल के 511 रन",
              "लक्ष्य दलाल के 152 के बावजूद हरियाणा सर्विसेज़ से हारा"
            ]
          },
          "source": {
            "name": "Telangana Today",
            "url": "https://telanganatoday.com/jaiswal-ton-helps-mumbai-beat-hyderabad"
          },
          "questions": [
            {
              "q": {
                "en": "How many runs did Jaiswal score against Hyderabad?",
                "hi": "जायसवाल ने हैदराबाद के ख़िलाफ़ कितने रन बनाए?"
              },
              "options": {
                "en": [
                  "50",
                  "93",
                  "133 not out"
                ],
                "hi": [
                  "50",
                  "93",
                  "नाबाद 133"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Which team did Mumbai beat on Thursday?",
                "hi": "गुरुवार को मुंबई ने किस टीम को हराया?"
              },
              "options": {
                "en": [
                  "Hyderabad",
                  "Gujarat",
                  "Services"
                ],
                "hi": [
                  "हैदराबाद",
                  "गुजरात",
                  "सर्विसेज़"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "How many matches in a row have Mumbai won?",
                "hi": "मुंबई ने लगातार कितने मैच जीते हैं?"
              },
              "options": {
                "en": [
                  "Three",
                  "Five",
                  "Seven"
                ],
                "hi": [
                  "तीन",
                  "पाँच",
                  "सात"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-26-e",
          "unlock": "2026-12-26",
          "category": {
            "en": "Culture",
            "hi": "संस्कृति"
          },
          "icon": "🏅",
          "title": {
            "en": "Veer Baal Diwas today: 22 children receive national awards",
            "hi": "आज वीर बाल दिवस: 22 बच्चों को राष्ट्रीय पुरस्कार"
          },
          "body": {
            "en": "Today, 26 December, is Veer Baal Diwas, a day to remember the courage of young heroes.\n\nThe day honours the two youngest sons of Guru Gobind Singh, Sahibzada Zorawar Singh and Sahibzada Fateh Singh. More than 300 years ago at Sirhind, in today's Punjab, the two boys, still small children, refused to give up their faith and were put to death. The government began marking the day in 2022.\n\nThis morning at 11:30, President Droupadi Murmu will present the Pradhan Mantri Rashtriya Bal Puraskar to 22 children at Vigyan Bhawan in New Delhi. The children come from 16 states and union territories. The award honours children who have done something special in bravery, art and culture, the environment, science and technology, social service or sports.\n\nA national Veer Baal Diwas programme will also be held at Bharat Mandapam in Delhi, shown live from 2:30 in the afternoon. Defence Minister Rajnath Singh will give the main speech. The Ministry of Women and Child Development is organising the day.",
            "hi": "आज, 26 दिसंबर को वीर बाल दिवस है। यह दिन नन्हे वीरों के साहस को याद करने का है।\n\nयह दिन गुरु गोबिंद सिंह जी के दो छोटे साहिबज़ादों, साहिबज़ादा ज़ोरावर सिंह और साहिबज़ादा फ़तेह सिंह की याद में मनाया जाता है। 300 से ज़्यादा साल पहले आज के पंजाब के सरहिंद में इन दोनों छोटे बच्चों ने अपना धर्म छोड़ने से इनकार कर दिया और उन्हें मौत दे दी गई। सरकार ने 2022 से यह दिन मनाना शुरू किया।\n\nआज सुबह 11:30 बजे राष्ट्रपति द्रौपदी मुर्मु नई दिल्ली के विज्ञान भवन में 22 बच्चों को प्रधानमंत्री राष्ट्रीय बाल पुरस्कार देंगी। ये बच्चे 16 राज्यों और केंद्र शासित प्रदेशों से हैं। यह पुरस्कार उन बच्चों को मिलता है जिन्होंने बहादुरी, कला और संस्कृति, पर्यावरण, विज्ञान और तकनीक, समाज सेवा या खेल में कुछ ख़ास किया हो।\n\nदिल्ली के भारत मंडपम में वीर बाल दिवस का राष्ट्रीय कार्यक्रम भी होगा, जिसका सीधा प्रसारण दोपहर 2:30 बजे से होगा। रक्षा मंत्री राजनाथ सिंह मुख्य भाषण देंगे। यह आयोजन महिला एवं बाल विकास मंत्रालय कर रहा है।"
          },
          "points": {
            "en": [
              "Veer Baal Diwas honours Guru Gobind Singh's youngest sons, Zorawar Singh and Fateh Singh",
              "President Murmu gives Bal Puraskar to 22 children at Vigyan Bhawan at 11:30 am",
              "Awardees come from 16 states and union territories",
              "National programme at Bharat Mandapam, live from 2:30 pm"
            ],
            "hi": [
              "वीर बाल दिवस गुरु गोबिंद सिंह जी के छोटे साहिबज़ादों ज़ोरावर सिंह और फ़तेह सिंह की याद में",
              "राष्ट्रपति मुर्मु सुबह 11:30 बजे विज्ञान भवन में 22 बच्चों को बाल पुरस्कार देंगी",
              "पुरस्कार पाने वाले बच्चे 16 राज्यों और केंद्र शासित प्रदेशों से",
              "भारत मंडपम में राष्ट्रीय कार्यक्रम, दोपहर 2:30 बजे से सीधा प्रसारण"
            ]
          },
          "source": {
            "name": "DD News",
            "url": "https://ddnews.gov.in/en/president-murmu-to-confer-pradhan-mantri-rashtriya-bal-puraskar-on-22-children-on-december-26/"
          },
          "questions": [
            {
              "q": {
                "en": "How many children receive the Bal Puraskar today?",
                "hi": "आज कितने बच्चों को बाल पुरस्कार मिलेगा?"
              },
              "options": {
                "en": [
                  "16",
                  "22",
                  "50"
                ],
                "hi": [
                  "16",
                  "22",
                  "50"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Whose sons does Veer Baal Diwas honour?",
                "hi": "वीर बाल दिवस किनके पुत्रों की याद में मनाया जाता है?"
              },
              "options": {
                "en": [
                  "Guru Gobind Singh",
                  "Guru Nanak Dev",
                  "Guru Arjan Dev"
                ],
                "hi": [
                  "गुरु गोबिंद सिंह जी",
                  "गुरु नानक देव जी",
                  "गुरु अर्जन देव जी"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Who presents the awards to the children?",
                "hi": "बच्चों को पुरस्कार कौन देंगे?"
              },
              "options": {
                "en": [
                  "The Prime Minister",
                  "The Chief Justice",
                  "President Droupadi Murmu"
                ],
                "hi": [
                  "प्रधानमंत्री",
                  "मुख्य न्यायाधीश",
                  "राष्ट्रपति द्रौपदी मुर्मु"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-27-a",
          "unlock": "2026-12-27",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🗳️",
          "title": {
            "en": "Chandigarh civic poll: BJP-SAD win 18 wards, Congress 12, AAP 2",
            "hi": "चंडीगढ़ नगर निगम चुनाव: भाजपा-अकाली दल को 18 वार्ड, कांग्रेस को 12, आप को 2"
          },
          "body": {
            "en": "Votes in the Chandigarh Municipal Corporation election were counted on Saturday, 26 December. Results are out for 34 of the 35 wards. The BJP won 17 wards and its ally, the Shiromani Akali Dal (SAD), won one, making 18. Congress won 12 wards, the Aam Aadmi Party (AAP) won 2 and independents won 2. Ward 19 votes again today, 27 December, after a problem with a voting machine.\n\nIn 2021, AAP was the largest party with 14 wards. Congress had 8. This time Congress got the highest share of votes, about 33.8%, just ahead of the BJP's 32.7%. AAP got about 18%.\n\nPrime Minister Narendra Modi said that when Chandigarh speaks, the effect is felt far and wide. Punjab BJP chief Sunil Jakhar said the result shows what may happen in Punjab, which votes for a new Assembly in early 2027.\n\nCongress MP Manish Tewari said his party accepts the verdict with humility. AAP says the civic result says nothing about Punjab. It points out that the BJP swept Chandigarh in 2016 but won only three Punjab Assembly seats in 2017.\n\nA mayor needs 19 votes to be elected.",
            "hi": "चंडीगढ़ नगर निगम चुनाव के वोट शनिवार, 26 दिसंबर को गिने गए। 35 में से 34 वार्डों के नतीजे आ गए हैं। भाजपा ने 17 वार्ड जीते और उसके सहयोगी शिरोमणि अकाली दल ने एक, यानी कुल 18। कांग्रेस ने 12 वार्ड जीते, आम आदमी पार्टी (आप) ने 2 और निर्दलीयों ने 2। वार्ड 19 में आज, 27 दिसंबर को दोबारा वोट डाले जा रहे हैं, क्योंकि वहाँ एक वोटिंग मशीन में ख़राबी आ गई थी।\n\n2021 में आप सबसे बड़ी पार्टी थी, उसके पास 14 वार्ड थे और कांग्रेस के पास 8। इस बार सबसे ज़्यादा वोट कांग्रेस को मिले, लगभग 33.8 प्रतिशत, जो भाजपा के 32.7 प्रतिशत से थोड़े ज़्यादा हैं। आप को लगभग 18 प्रतिशत वोट मिले।\n\nप्रधानमंत्री नरेंद्र मोदी ने कहा कि जब चंडीगढ़ बोलता है तो उसका असर दूर-दूर तक जाता है। पंजाब भाजपा अध्यक्ष सुनील जाखड़ ने कहा कि यह नतीजा दिखाता है कि पंजाब में क्या हो सकता है। पंजाब में नई विधानसभा के लिए 2027 की शुरुआत में चुनाव होने हैं।\n\nकांग्रेस सांसद मनीष तिवारी ने कहा कि उनकी पार्टी जनता का फ़ैसला विनम्रता से स्वीकार करती है। आप का कहना है कि नगर निगम के नतीजे का पंजाब से कोई लेना-देना नहीं है। पार्टी याद दिलाती है कि 2016 में भाजपा ने चंडीगढ़ में भारी जीत पाई थी, लेकिन 2017 में पंजाब विधानसभा में उसे सिर्फ़ तीन सीटें मिलीं।\n\nमेयर बनने के लिए 19 वोट चाहिए।"
          },
          "points": {
            "en": [
              "BJP 17 and ally SAD 1 make 18 of 35 wards; Congress 12, AAP 2, independents 2",
              "Ward 19 votes again today after a voting machine problem",
              "Congress got the most votes, about 33.8%, just ahead of the BJP's 32.7%",
              "AAP, the largest party in 2021 with 14 wards, says the result has no bearing on Punjab"
            ],
            "hi": [
              "35 में से 18 वार्ड भाजपा (17) और सहयोगी अकाली दल (1) के; कांग्रेस 12, आप 2, निर्दलीय 2",
              "वोटिंग मशीन में ख़राबी के बाद वार्ड 19 में आज दोबारा मतदान",
              "सबसे ज़्यादा वोट कांग्रेस को, लगभग 33.8 प्रतिशत; भाजपा को 32.7 प्रतिशत",
              "2021 में 14 वार्डों के साथ सबसे बड़ी पार्टी रही आप का कहना है कि इसका पंजाब पर असर नहीं"
            ]
          },
          "source": {
            "name": "The Tribune",
            "url": "https://www.tribuneindia.com/news/punjab/chandigarh-mc-poll-results-wake-up-call-for-aap"
          },
          "questions": [
            {
              "q": {
                "en": "How many wards did the BJP and its ally SAD win together?",
                "hi": "भाजपा और उसके सहयोगी अकाली दल ने मिलकर कितने वार्ड जीते?"
              },
              "options": {
                "en": [
                  "12",
                  "18",
                  "14"
                ],
                "hi": [
                  "12",
                  "18",
                  "14"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which party got the highest share of votes?",
                "hi": "सबसे ज़्यादा वोट किस पार्टी को मिले?"
              },
              "options": {
                "en": [
                  "Congress",
                  "AAP",
                  "BJP"
                ],
                "hi": [
                  "कांग्रेस",
                  "आप",
                  "भाजपा"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "How many votes does a candidate need to become mayor?",
                "hi": "मेयर बनने के लिए कितने वोट चाहिए?"
              },
              "options": {
                "en": [
                  "35",
                  "14",
                  "19"
                ],
                "hi": [
                  "35",
                  "14",
                  "19"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-27-b",
          "unlock": "2026-12-27",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📉",
          "title": {
            "en": "Sensex and Nifty fall for a second week as foreign investors sell",
            "hi": "विदेशी निवेशकों की बिकवाली से सेंसेक्स और निफ़्टी लगातार दूसरे हफ़्ते गिरे"
          },
          "body": {
            "en": "India's share markets ended a short, four-day week lower. Markets were shut on Friday for Christmas. Over the week the Sensex fell 1,475 points, or 1.76%, to 82,179. The Nifty dropped 448 points to 25,280. It was the second weekly fall in a row.\n\nEvery sector lost ground. Shares of government banks fell the most, down about 3.6%, after reports that a plan to let foreign investors own more of these banks may be dropped. IT and consumer goods companies also fell.\n\nForeign investors sold shares worth about ₹13,804 crore during the week. Indian institutions such as mutual funds bought almost as much, about ₹13,357 crore, which kept the fall in check.\n\nThe rupee weakened to 92.85 against the US dollar. Brent crude oil rose to about $90.80 a barrel after attacks on ships in the Gulf. Costlier oil hurt airline shares.\n\nThe coming week is busy. Factory output figures for November come on Monday, 28 December. Wednesday, 31 December, is the last trading day of 2026.",
            "hi": "भारत के शेयर बाज़ार चार दिन के छोटे हफ़्ते में नीचे बंद हुए। शुक्रवार को क्रिसमस की छुट्टी थी। हफ़्ते भर में सेंसेक्स 1,475 अंक, यानी 1.76 प्रतिशत गिरकर 82,179 पर आ गया। निफ़्टी 448 अंक गिरकर 25,280 पर बंद हुआ। यह लगातार दूसरा हफ़्ता था जब बाज़ार गिरा।\n\nहर क्षेत्र के शेयर नीचे आए। सबसे ज़्यादा, लगभग 3.6 प्रतिशत, सरकारी बैंकों के शेयर गिरे। ख़बरें आईं कि इन बैंकों में विदेशी निवेशकों की हिस्सेदारी बढ़ाने की योजना शायद छोड़ दी जाए। आईटी और रोज़मर्रा के सामान बनाने वाली कंपनियों के शेयर भी गिरे।\n\nविदेशी निवेशकों ने हफ़्ते भर में लगभग 13,804 करोड़ रुपये के शेयर बेचे। म्यूचुअल फ़ंड जैसे भारतीय संस्थानों ने लगभग उतने ही, क़रीब 13,357 करोड़ रुपये के शेयर ख़रीदे, जिससे गिरावट ज़्यादा नहीं बढ़ी।\n\nरुपया कमज़ोर होकर एक डॉलर के मुक़ाबले 92.85 पर पहुँच गया। खाड़ी में जहाज़ों पर हमलों के बाद ब्रेंट कच्चा तेल लगभग 90.80 डॉलर प्रति बैरल हो गया। महँगे तेल से विमान कंपनियों के शेयरों को नुक़सान हुआ।\n\nअगला हफ़्ता अहम है। नवंबर में कारख़ानों के उत्पादन के आँकड़े सोमवार, 28 दिसंबर को आएँगे। बुधवार, 31 दिसंबर 2026 का आख़िरी कारोबारी दिन होगा।"
          },
          "points": {
            "en": [
              "Sensex fell 1,475 points (1.76%) in the week to 82,179; Nifty to 25,280",
              "Government bank shares fell the most, about 3.6%",
              "Foreign investors sold about ₹13,804 crore; Indian institutions bought about ₹13,357 crore",
              "Rupee weakened to 92.85 a dollar; Brent oil near $90.80"
            ],
            "hi": [
              "हफ़्ते में सेंसेक्स 1,475 अंक (1.76%) गिरकर 82,179 पर; निफ़्टी 25,280 पर",
              "सबसे ज़्यादा गिरावट सरकारी बैंकों के शेयरों में, लगभग 3.6 प्रतिशत",
              "विदेशी निवेशकों ने लगभग 13,804 करोड़ रुपये के शेयर बेचे; भारतीय संस्थानों ने लगभग 13,357 करोड़ के ख़रीदे",
              "रुपया कमज़ोर होकर 92.85 प्रति डॉलर; ब्रेंट तेल लगभग 90.80 डॉलर"
            ]
          },
          "source": {
            "name": "Marketcalls",
            "url": "https://www.marketcalls.in/futures-and-options/weekly-market-roundup-26-december-2026.html"
          },
          "questions": [
            {
              "q": {
                "en": "Which group of shares fell the most during the week?",
                "hi": "हफ़्ते में किस तरह के शेयर सबसे ज़्यादा गिरे?"
              },
              "options": {
                "en": [
                  "Pharma companies",
                  "Government banks",
                  "Car makers"
                ],
                "hi": [
                  "दवा कंपनियाँ",
                  "सरकारी बैंक",
                  "कार कंपनियाँ"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Where did the rupee end the week against the US dollar?",
                "hi": "हफ़्ते के अंत में रुपया एक डॉलर के मुक़ाबले कहाँ था?"
              },
              "options": {
                "en": [
                  "82.18",
                  "90.80",
                  "92.85"
                ],
                "hi": [
                  "82.18",
                  "90.80",
                  "92.85"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Which day is the last trading day of 2026?",
                "hi": "2026 का आख़िरी कारोबारी दिन कौन-सा है?"
              },
              "options": {
                "en": [
                  "31 December",
                  "28 December",
                  "1 January"
                ],
                "hi": [
                  "31 दिसंबर",
                  "28 दिसंबर",
                  "1 जनवरी"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-27-c",
          "unlock": "2026-12-27",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🚆",
          "title": {
            "en": "Daulatpur Chowk–Ambala DEMU train stays cancelled till 30 December",
            "hi": "दौलतपुर चौक–अंबाला डेमू ट्रेन 30 दिसंबर तक रद्द रहेगी"
          },
          "body": {
            "en": "The Daulatpur Chowk–Ambala Cantt DEMU passenger train will stay cancelled in both directions until 30 December. The Ambala railway division has issued a fresh notice. The trains are numbered 74991 and 74992.\n\nThe service has been stopped since May. Railway officials say track renewal work is going on between Kharar and Mohali. Senior Commercial Manager Yashnjit Singh said the train had to be stopped for safety and technical reasons.\n\nThe train links Daulatpur Chowk and Una in Himachal Pradesh with Nangal Dam, Rupnagar, Morinda, Chandigarh and Ambala Cantt.\n\nMany people have been affected. Pilgrims going to Sri Anandpur Sahib, Chintpurni, Naina Devi and Jamasani Devi have found travel harder. So have patients going to PGI Chandigarh, people flying from Chandigarh airport, daily office-goers, and passengers who use Ambala Cantt to catch long-distance trains.\n\nThe notice does not say when the train will run again after 30 December. Passengers are advised to check with the railways before travelling.",
            "hi": "दौलतपुर चौक–अंबाला कैंट डेमू पैसेंजर ट्रेन 30 दिसंबर तक दोनों दिशाओं में रद्द रहेगी। रेलवे के अंबाला मंडल ने इसकी नई सूचना जारी की है। इन ट्रेनों के नंबर 74991 और 74992 हैं।\n\nयह ट्रेन मई से बंद है। रेलवे अधिकारियों के अनुसार खरड़ और मोहाली के बीच पटरी बदलने का काम चल रहा है। वरिष्ठ वाणिज्य प्रबंधक यशनजीत सिंह ने बताया कि सुरक्षा और तकनीकी कारणों से ट्रेन रोकनी पड़ी है।\n\nयह ट्रेन हिमाचल प्रदेश के दौलतपुर चौक और ऊना को नंगल डैम, रूपनगर, मोरिंडा, चंडीगढ़ और अंबाला कैंट से जोड़ती है।\n\nइससे बहुत लोगों को परेशानी हो रही है। श्री आनंदपुर साहिब, चिंतपूर्णी, नैना देवी और जमासनी देवी जाने वाले श्रद्धालुओं का सफ़र मुश्किल हो गया है। पीजीआई चंडीगढ़ जाने वाले मरीज़, चंडीगढ़ हवाई अड्डे से उड़ान पकड़ने वाले, रोज़ आने-जाने वाले कर्मचारी और अंबाला कैंट से लंबी दूरी की ट्रेन पकड़ने वाले यात्री भी परेशान हैं।\n\nसूचना में यह नहीं बताया गया है कि 30 दिसंबर के बाद ट्रेन कब से चलेगी। यात्रियों को सलाह है कि सफ़र से पहले रेलवे से जानकारी ले लें।"
          },
          "points": {
            "en": [
              "DEMU trains 74991/74992 between Daulatpur Chowk and Ambala Cantt cancelled till 30 December",
              "The service has been stopped since May",
              "Reason: track renewal work between Kharar and Mohali",
              "Pilgrims, PGI patients and daily travellers are affected"
            ],
            "hi": [
              "दौलतपुर चौक और अंबाला कैंट के बीच डेमू ट्रेन 74991/74992 30 दिसंबर तक रद्द",
              "यह सेवा मई से बंद है",
              "कारण: खरड़ और मोहाली के बीच पटरी बदलने का काम",
              "श्रद्धालु, पीजीआई के मरीज़ और रोज़ के यात्री परेशान"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/daulatpur-chowk-ambala-demu-to-remain-cancelled-until-the-30th-ambala-news-c-36-1-amb1001-174604-2026-12-26"
          },
          "questions": [
            {
              "q": {
                "en": "Until what date will the DEMU train stay cancelled?",
                "hi": "डेमू ट्रेन किस तारीख़ तक रद्द रहेगी?"
              },
              "options": {
                "en": [
                  "15 January",
                  "30 December",
                  "26 December"
                ],
                "hi": [
                  "15 जनवरी",
                  "30 दिसंबर",
                  "26 दिसंबर"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Why has the train been stopped?",
                "hi": "ट्रेन क्यों रोकी गई है?"
              },
              "options": {
                "en": [
                  "Track renewal work between Kharar and Mohali",
                  "Fog on the route",
                  "A shortage of engines"
                ],
                "hi": [
                  "खरड़ और मोहाली के बीच पटरी बदलने का काम",
                  "रास्ते में कोहरा",
                  "इंजनों की कमी"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Since when has the service been stopped?",
                "hi": "यह सेवा कब से बंद है?"
              },
              "options": {
                "en": [
                  "Since November",
                  "Since last week",
                  "Since May"
                ],
                "hi": [
                  "नवंबर से",
                  "पिछले हफ़्ते से",
                  "मई से"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-27-d",
          "unlock": "2026-12-27",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "Shafali Verma's 61 gives India women a win in the first T20 against South Africa",
            "hi": "शेफ़ाली वर्मा के 61 रन से भारतीय महिलाओं ने दक्षिण अफ़्रीका को पहले टी20 में हराया"
          },
          "body": {
            "en": "India's women's cricket team beat South Africa by five wickets in the first T20 match at Benoni, South Africa, on Saturday, 26 December. India now lead the three-match series 1-0.\n\nCaptain Smriti Mandhana won the toss and chose to bowl. Renuka Singh struck in the very first over, bowling South Africa captain Laura Wolvaardt. Tazmin Brits made 51 and Annerie Dercksen 40, but South Africa finished on 157 for 9. Four of their batters were run out. Renuka took 2 wickets for 23 runs.\n\nIndia started badly. Marizanne Kapp dismissed Mandhana and Jemimah Rodrigues for 8 each, and India were 22 for 2. Then Shafali Verma took charge. She stayed to the end with 61 not out from 45 balls. Wicketkeeper Richa Ghosh finished the match with a six, with 15 balls to spare.\n\nThis win follows India's 3-0 sweep of South Africa in the one-day series.\n\nThe second T20 match is in Potchefstroom on 29 December.",
            "hi": "भारतीय महिला क्रिकेट टीम ने शनिवार, 26 दिसंबर को दक्षिण अफ़्रीका के बेनोनी में पहले टी20 मैच में दक्षिण अफ़्रीका को पाँच विकेट से हरा दिया। तीन मैचों की सीरीज़ में भारत अब 1-0 से आगे है।\n\nकप्तान स्मृति मंधाना ने टॉस जीतकर पहले गेंदबाज़ी चुनी। रेणुका सिंह ने पहले ही ओवर में दक्षिण अफ़्रीका की कप्तान लॉरा वोल्वार्ट को बोल्ड कर दिया। तज़मिन ब्रिट्स ने 51 और एनेरी डर्कसन ने 40 रन बनाए, लेकिन दक्षिण अफ़्रीका 9 विकेट पर 157 रन ही बना सका। उसके चार बल्लेबाज़ रन आउट हुए। रेणुका ने 23 रन देकर 2 विकेट लिए।\n\nभारत की शुरुआत ख़राब रही। मारिज़ान कैप ने मंधाना और जेमिमा रॉड्रिग्स को 8-8 रन पर आउट किया और भारत का स्कोर 2 विकेट पर 22 हो गया। फिर शेफ़ाली वर्मा ने मोर्चा संभाला। वे 45 गेंदों पर 61 रन बनाकर नाबाद रहीं। विकेटकीपर ऋचा घोष ने छक्का लगाकर 15 गेंद बाक़ी रहते मैच ख़त्म किया।\n\nइससे पहले भारत ने वनडे सीरीज़ में दक्षिण अफ़्रीका को 3-0 से हराया था।\n\nदूसरा टी20 मैच 29 दिसंबर को पोचेफ़स्ट्रूम में होगा।"
          },
          "points": {
            "en": [
              "India women beat South Africa by five wickets in Benoni and lead the series 1-0",
              "South Africa made 157 for 9, with four run-outs; Renuka Singh took 2 for 23",
              "Shafali Verma scored 61 not out from 45 balls; Richa Ghosh hit the winning six",
              "The second match is in Potchefstroom on 29 December"
            ],
            "hi": [
              "भारतीय महिलाओं ने बेनोनी में दक्षिण अफ़्रीका को पाँच विकेट से हराया, सीरीज़ में 1-0 की बढ़त",
              "दक्षिण अफ़्रीका ने 9 विकेट पर 157 रन बनाए, चार रन आउट; रेणुका सिंह के 23 रन पर 2 विकेट",
              "शेफ़ाली वर्मा 45 गेंदों पर 61 रन बनाकर नाबाद; ऋचा घोष ने जिताऊ छक्का लगाया",
              "दूसरा मैच 29 दिसंबर को पोचेफ़स्ट्रूम में"
            ]
          },
          "source": {
            "name": "Outlook India",
            "url": "https://www.outlookindia.com/sports/cricket/india-vs-south-africa-womens-1st-t20i-2026-match-report"
          },
          "questions": [
            {
              "q": {
                "en": "Who scored 61 not out for India?",
                "hi": "भारत के लिए 61 रन बनाकर नाबाद कौन रहीं?"
              },
              "options": {
                "en": [
                  "Smriti Mandhana",
                  "Jemimah Rodrigues",
                  "Shafali Verma"
                ],
                "hi": [
                  "स्मृति मंधाना",
                  "जेमिमा रॉड्रिग्स",
                  "शेफ़ाली वर्मा"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How many runs did South Africa score?",
                "hi": "दक्षिण अफ़्रीका ने कितने रन बनाए?"
              },
              "options": {
                "en": [
                  "157",
                  "175",
                  "137"
                ],
                "hi": [
                  "157",
                  "175",
                  "137"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Where is the second T20 match?",
                "hi": "दूसरा टी20 मैच कहाँ होगा?"
              },
              "options": {
                "en": [
                  "Benoni",
                  "Potchefstroom",
                  "Cape Town"
                ],
                "hi": [
                  "बेनोनी",
                  "पोचेफ़स्ट्रूम",
                  "केप टाउन"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-27-e",
          "unlock": "2026-12-27",
          "category": {
            "en": "Science",
            "hi": "विज्ञान"
          },
          "icon": "🛰️",
          "title": {
            "en": "Anil Menon, astronaut with Kerala roots, goes out on a spacewalk again today",
            "hi": "केरल से जुड़ी जड़ों वाले अंतरिक्ष यात्री अनिल मेनन आज फिर स्पेसवॉक पर"
          },
          "body": {
            "en": "NASA astronaut Anil Menon is due to step outside the International Space Station again today, 27 December, to finish an important repair. His father came to the United States from Kerala.\n\nOne of the station's cooling pumps has failed. The station has two loops that carry a cold liquid called ammonia to take heat away from its machines. Losing one loop means some systems must be switched off. Losing both could force most of the American part of the station to shut down.\n\nOn Christmas Eve, Menon and Canadian astronaut Joshua Kutryk went out to replace the pump, which weighs about 780 pounds, roughly 350 kilos. But one small coolant pipe would not come loose, even with a socket wrench and a crowbar. After about four hours, mission control told them to stop and do other work.\n\nThe next spacewalk was moved from Saturday to Sunday to give engineers time to find a fix. If the pipe comes free, the job may be done without a third spacewalk.\n\nMenon is also a doctor who trained in emergency medicine.",
            "hi": "नासा के अंतरिक्ष यात्री अनिल मेनन आज, 27 दिसंबर को एक ज़रूरी मरम्मत पूरी करने के लिए फिर अंतरराष्ट्रीय अंतरिक्ष स्टेशन से बाहर निकलेंगे। उनके पिता केरल से अमेरिका गए थे।\n\nस्टेशन का एक कूलिंग पंप ख़राब हो गया है। स्टेशन में दो लूप हैं, जिनमें अमोनिया नाम का ठंडा तरल बहता है और मशीनों की गर्मी बाहर ले जाता है। एक लूप बंद होने पर कुछ उपकरण बंद करने पड़ते हैं। दोनों बंद हो जाएँ तो स्टेशन का ज़्यादातर अमेरिकी हिस्सा बंद करना पड़ सकता है।\n\nक्रिसमस की पूर्व संध्या पर मेनन और कनाडा के अंतरिक्ष यात्री जोशुआ कुत्रिक लगभग 350 किलो वज़नी पंप बदलने बाहर निकले थे। लेकिन कूलेंट का एक छोटा पाइप रिंच और लोहे की छड़ लगाने पर भी नहीं खुला। लगभग चार घंटे बाद मिशन कंट्रोल ने उन्हें यह काम रोककर दूसरे काम करने को कहा।\n\nअगला स्पेसवॉक शनिवार से हटाकर रविवार को रखा गया, ताकि इंजीनियर कोई हल ढूँढ सकें। अगर पाइप खुल गया तो तीसरे स्पेसवॉक के बिना ही काम पूरा हो सकता है।\n\nमेनन डॉक्टर भी हैं और उन्होंने आपातकालीन चिकित्सा की पढ़ाई की है।"
          },
          "points": {
            "en": [
              "Anil Menon, whose father is from Kerala, has a second repair spacewalk today",
              "A failed cooling pump on the space station must be replaced",
              "On Christmas Eve a stuck coolant pipe stopped the work after about four hours",
              "He works with Canadian astronaut Joshua Kutryk"
            ],
            "hi": [
              "अनिल मेनन, जिनके पिता केरल से हैं, आज मरम्मत के लिए दूसरी बार स्पेसवॉक करेंगे",
              "अंतरिक्ष स्टेशन का ख़राब कूलिंग पंप बदलना है",
              "क्रिसमस की पूर्व संध्या पर एक अटके पाइप के कारण लगभग चार घंटे बाद काम रुका",
              "उनके साथ कनाडा के अंतरिक्ष यात्री जोशुआ कुत्रिक हैं"
            ]
          },
          "source": {
            "name": "CBS News",
            "url": "https://www.cbsnews.com/news/spacewalk-christmas-eve-space-station-repair/"
          },
          "questions": [
            {
              "q": {
                "en": "Which Indian state did Anil Menon's father come from?",
                "hi": "अनिल मेनन के पिता भारत के किस राज्य से थे?"
              },
              "options": {
                "en": [
                  "Kerala",
                  "Punjab",
                  "Gujarat"
                ],
                "hi": [
                  "केरल",
                  "पंजाब",
                  "गुजरात"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "What part of the space station needs replacing?",
                "hi": "अंतरिक्ष स्टेशन का कौन-सा हिस्सा बदलना है?"
              },
              "options": {
                "en": [
                  "A solar panel",
                  "A window",
                  "A cooling pump"
                ],
                "hi": [
                  "एक सोलर पैनल",
                  "एक खिड़की",
                  "एक कूलिंग पंप"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "What stopped the Christmas Eve repair?",
                "hi": "क्रिसमस की पूर्व संध्या की मरम्मत किस वजह से रुकी?"
              },
              "options": {
                "en": [
                  "A storm on Earth",
                  "A stuck coolant pipe",
                  "A broken spacesuit"
                ],
                "hi": [
                  "धरती पर तूफ़ान",
                  "अटका हुआ कूलेंट पाइप",
                  "ख़राब स्पेससूट"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-28-a",
          "unlock": "2026-12-28",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🗳️",
          "title": {
            "en": "Rahul Gandhi says Bihar voters were added to UP lists; BJP calls it baseless",
            "hi": "राहुल गांधी का आरोप, बिहार के मतदाता यूपी की सूची में जोड़े गए; भाजपा ने बताया बेबुनियाद"
          },
          "body": {
            "en": "Congress leader Rahul Gandhi has made a new charge of \"vote chori\", or vote theft, ahead of the 2027 Uttar Pradesh Assembly election.\n\nOn Sunday he pointed to a newspaper investigation by Dainik Bhaskar. It looked at 20 Assembly seats on the UP–Bihar border. It said some people from Bihar had been added to voter lists in UP as well. In one example, five voters had the same details and photos on the lists of Valmikinagar in Bihar and Khadda in UP. Rahul Gandhi blamed the BJP and the Election Commission. Congress president Mallikarjun Kharge also attacked the Chief Election Commissioner.\n\nThe BJP rejected the charge. Its spokesperson Tuhin Sinha called it baseless and said Rahul Gandhi's earlier claims were propaganda. He said the Election Commission would reply.\n\nThe Election Commission had not answered this new claim by Sunday evening. In the past it has rejected Rahul Gandhi's vote-theft charges as baseless.",
            "hi": "कांग्रेस नेता राहुल गांधी ने 2027 के उत्तर प्रदेश विधानसभा चुनाव से पहले \"वोट चोरी\" का नया आरोप लगाया है।\n\nरविवार को उन्होंने दैनिक भास्कर अख़बार की एक पड़ताल का हवाला दिया। इसमें यूपी–बिहार सीमा की 20 विधानसभा सीटों को देखा गया। पड़ताल के अनुसार बिहार के कुछ लोगों के नाम यूपी की मतदाता सूची में भी जोड़े गए। एक उदाहरण में पाँच मतदाताओं का ब्योरा और फ़ोटो बिहार के वाल्मीकिनगर और यूपी के खड्डा, दोनों की सूची में एक जैसा था। राहुल गांधी ने इसके लिए भाजपा और चुनाव आयोग को ज़िम्मेदार बताया। कांग्रेस अध्यक्ष मल्लिकार्जुन खड़गे ने भी मुख्य चुनाव आयुक्त पर निशाना साधा।\n\nभाजपा ने आरोप ख़ारिज कर दिया। पार्टी प्रवक्ता तुहिन सिन्हा ने इसे बेबुनियाद बताया और कहा कि राहुल गांधी के पहले के दावे भी प्रचार भर थे। उन्होंने कहा कि चुनाव आयोग इसका जवाब देगा।\n\nरविवार शाम तक चुनाव आयोग ने इस नए दावे पर कोई जवाब नहीं दिया था। पहले आयोग राहुल गांधी के वोट चोरी के आरोपों को बेबुनियाद बताकर ख़ारिज कर चुका है।"
          },
          "points": {
            "en": [
              "Rahul Gandhi says people from Bihar were also added to UP voter lists",
              "He cited a Dainik Bhaskar study of 20 seats on the UP–Bihar border",
              "BJP spokesperson Tuhin Sinha called the charge baseless",
              "The Election Commission has rejected such charges before"
            ],
            "hi": [
              "राहुल गांधी का कहना है कि बिहार के लोगों के नाम यूपी की मतदाता सूची में भी जोड़े गए",
              "उन्होंने यूपी–बिहार सीमा की 20 सीटों पर दैनिक भास्कर की पड़ताल का हवाला दिया",
              "भाजपा प्रवक्ता तुहिन सिन्हा ने आरोप को बेबुनियाद बताया",
              "चुनाव आयोग पहले भी ऐसे आरोप ख़ारिज कर चुका है"
            ]
          },
          "source": {
            "name": "Outlook India",
            "url": "https://www.outlookindia.com/elections/baseless-allegations-bjp-hits-back-at-rahul-gandhi-over-up-vote-chori-charge"
          },
          "questions": [
            {
              "q": {
                "en": "Voters from which state were allegedly added to UP lists?",
                "hi": "आरोप के अनुसार किस राज्य के मतदाता यूपी की सूची में जोड़े गए?"
              },
              "options": {
                "en": [
                  "Madhya Pradesh",
                  "Bihar",
                  "Uttarakhand"
                ],
                "hi": [
                  "मध्य प्रदेश",
                  "बिहार",
                  "उत्तराखंड"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How many border Assembly seats did the newspaper study look at?",
                "hi": "अख़बार की पड़ताल में सीमा की कितनी विधानसभा सीटें देखी गईं?"
              },
              "options": {
                "en": [
                  "20",
                  "50",
                  "100"
                ],
                "hi": [
                  "20",
                  "50",
                  "100"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "How did the BJP describe the charge?",
                "hi": "भाजपा ने इस आरोप को क्या बताया?"
              },
              "options": {
                "en": [
                  "A serious matter to investigate",
                  "Partly true",
                  "Baseless"
                ],
                "hi": [
                  "जाँच लायक गंभीर मामला",
                  "आंशिक रूप से सही",
                  "बेबुनियाद"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-28-b",
          "unlock": "2026-12-28",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "🏦",
          "title": {
            "en": "From 1 January, online fraud victims can get up to ₹25,000 back from their bank",
            "hi": "1 जनवरी से ऑनलाइन ठगी के शिकार लोगों को बैंक से 25,000 रुपये तक वापस मिल सकेंगे"
          },
          "body": {
            "en": "New Reserve Bank of India rules to help victims of online banking fraud start on 1 January 2027, this Friday.\n\nIf someone loses up to ₹50,000 in a digital fraud, the bank can pay back 85 percent of the loss or ₹25,000, whichever is less. This help can be claimed only once in a lifetime.\n\nTo claim it, the victim must report the fraud quickly: to the bank, and also to the cyber crime helpline 1930 or the national cyber crime portal, within five calendar days. Earlier the time limit for some cases was only three working days.\n\nBanks must also settle complaints faster: in 45 days for payments inside India, down from 90 days. If a bank says the customer was careless, the bank has to prove it.\n\nThe advice stays the same: never share an OTP or PIN, and call 1930 at once if money goes missing.",
            "hi": "ऑनलाइन बैंकिंग ठगी के शिकार लोगों की मदद के लिए भारतीय रिज़र्व बैंक के नए नियम 1 जनवरी 2027, यानी इसी शुक्रवार से लागू होंगे।\n\nअगर किसी के डिजिटल ठगी में 50,000 रुपये तक डूब जाते हैं, तो बैंक नुक़सान का 85 प्रतिशत या 25,000 रुपये, जो भी कम हो, लौटा सकता है। यह मदद ज़िंदगी में सिर्फ़ एक बार ली जा सकती है।\n\nइसके लिए पीड़ित को जल्दी शिकायत करनी होगी: पाँच दिन के अंदर बैंक को, और साथ में साइबर क्राइम हेल्पलाइन 1930 या राष्ट्रीय साइबर क्राइम पोर्टल पर। पहले कुछ मामलों में यह समय सीमा सिर्फ़ तीन कामकाजी दिन थी।\n\nबैंकों को शिकायतें भी जल्दी निपटानी होंगी: देश के अंदर के भुगतान में 90 की जगह 45 दिन में। अगर बैंक कहे कि ग्राहक ने लापरवाही की, तो यह बैंक को साबित करना होगा।\n\nसलाह वही है: OTP या PIN कभी किसी को न बताएँ, और पैसे कटें तो फ़ौरन 1930 पर फ़ोन करें।"
          },
          "points": {
            "en": [
              "New RBI fraud rules start on 1 January 2027",
              "For losses up to ₹50,000: 85% back, at most ₹25,000, once in a lifetime",
              "Report to the bank and to 1930 or the cyber crime portal within five days",
              "Banks must settle complaints in 45 days instead of 90"
            ],
            "hi": [
              "आरबीआई के ठगी से जुड़े नए नियम 1 जनवरी 2027 से लागू",
              "50,000 रुपये तक के नुक़सान पर 85% वापसी, अधिकतम 25,000 रुपये, ज़िंदगी में एक बार",
              "पाँच दिन में बैंक और 1930 या साइबर क्राइम पोर्टल पर शिकायत करें",
              "बैंकों को 90 की जगह 45 दिन में शिकायत निपटानी होगी"
            ]
          },
          "source": {
            "name": "Business Today",
            "url": "https://www.businesstoday.in/personal-finance/story/rbi-rules-2027-from-rs25000-fraud-compensation-to-fd-rates-9-banking-changes-you-should-know-575368-2026-12-23"
          },
          "questions": [
            {
              "q": {
                "en": "What is the most a fraud victim can get back under the new rules?",
                "hi": "नए नियमों में ठगी के शिकार को ज़्यादा से ज़्यादा कितने रुपये वापस मिल सकते हैं?"
              },
              "options": {
                "en": [
                  "₹10,000",
                  "₹50,000",
                  "₹25,000"
                ],
                "hi": [
                  "10,000 रुपये",
                  "50,000 रुपये",
                  "25,000 रुपये"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Within how many days must the fraud be reported?",
                "hi": "ठगी की शिकायत कितने दिन के अंदर करनी होगी?"
              },
              "options": {
                "en": [
                  "Five days",
                  "Thirty days",
                  "One day"
                ],
                "hi": [
                  "पाँच दिन",
                  "तीस दिन",
                  "एक दिन"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which helpline number is for cyber crime?",
                "hi": "साइबर क्राइम की हेल्पलाइन का नंबर क्या है?"
              },
              "options": {
                "en": [
                  "112",
                  "1930",
                  "108"
                ],
                "hi": [
                  "112",
                  "1930",
                  "108"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-28-c",
          "unlock": "2026-12-28",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🏠",
          "title": {
            "en": "CM Saini visits Anil Vij in Ambala Cantt after his heart surgery",
            "hi": "दिल के ऑपरेशन के बाद मुख्यमंत्री सैनी अंबाला छावनी में अनिल विज से मिले"
          },
          "body": {
            "en": "Haryana Chief Minister Nayab Singh Saini went to Ambala Cantonment on Sunday to see Anil Vij, the state's Energy, Transport and Labour Minister.\n\nVij came home from hospital on Saturday after doctors fitted a pacemaker, a small device that keeps the heartbeat steady. The Chief Minister met him at his home, asked about his health and wished him a quick recovery. The two leaders also talked about several other matters.\n\nVij thanked the Chief Minister for setting up a committee on an old problem in Ambala Cantonment. Many properties in the cantonment's Excised Area are still held on old grants or leases, so families do not fully own them. The state formed a five-member committee on 18 December, on Vij's suggestion, to study whether these can be made freehold, meaning full ownership.\n\nThe committee will look at old land records, ownership rights and the legal side. It has been asked to give its suggestions within 30 days.",
            "hi": "हरियाणा के मुख्यमंत्री नायब सिंह सैनी रविवार को अंबाला छावनी में राज्य के ऊर्जा, परिवहन और श्रम मंत्री अनिल विज से मिलने पहुँचे।\n\nशनिवार को डॉक्टरों ने विज को पेसमेकर लगाया था, जो एक छोटा उपकरण है और दिल की धड़कन को ठीक रखता है। इसके बाद उन्हें अस्पताल से घर भेज दिया गया। मुख्यमंत्री ने उनके घर जाकर उनका हालचाल पूछा और जल्दी ठीक होने की कामना की। दोनों नेताओं ने कई और मुद्दों पर भी बात की।\n\nविज ने अंबाला छावनी की एक पुरानी समस्या पर समिति बनाने के लिए मुख्यमंत्री का धन्यवाद किया। छावनी के एक्साइज़्ड एरिया में कई संपत्तियाँ अब भी पुराने ग्रांट या लीज़ पर हैं, इसलिए परिवार उनके पूरे मालिक नहीं हैं। विज के सुझाव पर राज्य सरकार ने 18 दिसंबर को पाँच सदस्यों की समिति बनाई, जो देखेगी कि क्या इन्हें फ़्रीहोल्ड, यानी पूरे मालिकाना हक़ वाली संपत्ति बनाया जा सकता है।\n\nसमिति पुराने भूमि रिकॉर्ड, मालिकाना हक़ और क़ानूनी पहलुओं को देखेगी। उसे 30 दिन के अंदर अपने सुझाव देने को कहा गया है।"
          },
          "points": {
            "en": [
              "CM Nayab Singh Saini met Anil Vij at his Ambala Cantonment home on Sunday",
              "Vij left hospital on Saturday after a pacemaker was fitted",
              "A five-member committee will study freehold rights for old cantonment properties",
              "The committee has 30 days to give its suggestions"
            ],
            "hi": [
              "मुख्यमंत्री नायब सिंह सैनी रविवार को अंबाला छावनी में अनिल विज के घर पहुँचे",
              "पेसमेकर लगने के बाद विज शनिवार को अस्पताल से घर लौटे",
              "पाँच सदस्यों की समिति छावनी की पुरानी संपत्तियों को फ़्रीहोल्ड करने पर विचार करेगी",
              "समिति को 30 दिन में सुझाव देने हैं"
            ]
          },
          "source": {
            "name": "The Tribune",
            "url": "https://www.tribuneindia.com/news/haryana/cm-meets-vij-in-ambala-inquires-about-health/amp/"
          },
          "questions": [
            {
              "q": {
                "en": "What device did doctors fit for Anil Vij?",
                "hi": "डॉक्टरों ने अनिल विज को कौन सा उपकरण लगाया?"
              },
              "options": {
                "en": [
                  "A hearing aid",
                  "A pacemaker",
                  "A knee implant"
                ],
                "hi": [
                  "कान की मशीन",
                  "पेसमेकर",
                  "घुटने का इम्प्लांट"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How many members are on the new freehold committee?",
                "hi": "फ़्रीहोल्ड पर बनी नई समिति में कितने सदस्य हैं?"
              },
              "options": {
                "en": [
                  "Three",
                  "Seven",
                  "Five"
                ],
                "hi": [
                  "तीन",
                  "सात",
                  "पाँच"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Within how many days must the committee give its suggestions?",
                "hi": "समिति को कितने दिन में सुझाव देने हैं?"
              },
              "options": {
                "en": [
                  "30 days",
                  "90 days",
                  "7 days"
                ],
                "hi": [
                  "30 दिन",
                  "90 दिन",
                  "7 दिन"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-28-d",
          "unlock": "2026-12-28",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "Sooryavanshi's 66 off 25 balls helps India beat Sri Lanka 3-0",
            "hi": "सूर्यवंशी के 25 गेंदों पर 66 रन, भारत ने श्रीलंका को 3-0 से हराया"
          },
          "body": {
            "en": "India won the third and last T20 match against Sri Lanka in Pune on Sunday night by 17 runs. They had already won the series, and now they have won all three games, a 3-0 clean sweep.\n\nIndia batted first and made a huge 259 for 6 in their 20 overs. Young opener Vaibhav Sooryavanshi hit 66 from only 25 balls, with five fours and seven sixes.\n\nAfter some wickets fell in the middle overs, captain Shreyas Iyer and vice-captain Tilak Varma steadied the innings. Tilak made 54 from 31 balls and Iyer made 51 from 26 balls. Naman Dhir added a quick 30 not out at the end.\n\nSri Lanka chased hard and scored 242, but were all out with two balls left. Axar Patel and Shivam Dube took two wickets each.\n\nThe match was played at the Maharashtra Cricket Association Stadium.",
            "hi": "भारत ने रविवार रात पुणे में श्रीलंका के ख़िलाफ़ तीसरा और आख़िरी टी20 मैच 17 रन से जीत लिया। सीरीज़ भारत पहले ही जीत चुका था, और अब उसने तीनों मैच जीतकर 3-0 से सफ़ाया कर दिया।\n\nभारत ने पहले बल्लेबाज़ी करते हुए 20 ओवर में 6 विकेट पर 259 रन का बड़ा स्कोर बनाया। युवा ओपनर वैभव सूर्यवंशी ने सिर्फ़ 25 गेंदों में 66 रन बनाए, जिनमें पाँच चौके और सात छक्के थे।\n\nबीच के ओवरों में कुछ विकेट गिरने के बाद कप्तान श्रेयस अय्यर और उपकप्तान तिलक वर्मा ने पारी सँभाली। तिलक ने 31 गेंदों पर 54 और अय्यर ने 26 गेंदों पर 51 रन बनाए। आख़िर में नमन धीर ने तेज़ी से नाबाद 30 रन जोड़े।\n\nश्रीलंका ने ज़ोरदार पीछा किया और 242 रन बनाए, लेकिन दो गेंद बाक़ी रहते पूरी टीम आउट हो गई। अक्षर पटेल और शिवम दुबे ने दो-दो विकेट लिए।\n\nयह मैच महाराष्ट्र क्रिकेट एसोसिएशन स्टेडियम में खेला गया।"
          },
          "points": {
            "en": [
              "India beat Sri Lanka by 17 runs in Pune to win the series 3-0",
              "India made 259 for 6; Sri Lanka were all out for 242",
              "Vaibhav Sooryavanshi hit 66 from 25 balls with seven sixes",
              "Tilak Varma made 54 and captain Shreyas Iyer 51"
            ],
            "hi": [
              "भारत ने पुणे में श्रीलंका को 17 रन से हराकर सीरीज़ 3-0 से जीती",
              "भारत ने 6 विकेट पर 259 बनाए; श्रीलंका 242 पर ऑल आउट",
              "वैभव सूर्यवंशी ने 25 गेंदों में सात छक्कों के साथ 66 रन बनाए",
              "तिलक वर्मा ने 54 और कप्तान श्रेयस अय्यर ने 51 रन बनाए"
            ]
          },
          "source": {
            "name": "Free Press Journal",
            "url": "https://www.freepressjournal.in/sports/ind-vs-sl-3rd-t20i-india-beat-sri-lanka-by-17-runs-complete-3-0-series-clean-sweep"
          },
          "questions": [
            {
              "q": {
                "en": "In which city was the third T20 match played?",
                "hi": "तीसरा टी20 मैच किस शहर में खेला गया?"
              },
              "options": {
                "en": [
                  "Mumbai",
                  "Chennai",
                  "Pune"
                ],
                "hi": [
                  "मुंबई",
                  "चेन्नई",
                  "पुणे"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "By how many runs did India win?",
                "hi": "भारत कितने रन से जीता?"
              },
              "options": {
                "en": [
                  "17",
                  "5",
                  "30"
                ],
                "hi": [
                  "17",
                  "5",
                  "30"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Who is India's captain in this series?",
                "hi": "इस सीरीज़ में भारत के कप्तान कौन हैं?"
              },
              "options": {
                "en": [
                  "Tilak Varma",
                  "Shreyas Iyer",
                  "Axar Patel"
                ],
                "hi": [
                  "तिलक वर्मा",
                  "श्रेयस अय्यर",
                  "अक्षर पटेल"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-28-e",
          "unlock": "2026-12-28",
          "category": {
            "en": "Culture",
            "hi": "संस्कृति"
          },
          "icon": "📻",
          "title": {
            "en": "Last Mann Ki Baat of 2026: cheetahs, wetlands and Braille",
            "hi": "2026 की आख़िरी मन की बात: चीते, आर्द्रभूमि और ब्रेल"
          },
          "body": {
            "en": "Prime Minister Narendra Modi gave the last Mann Ki Baat radio talk of 2026 on Sunday, 27 December. It was the 141st episode.\n\nHe looked back on the year. He said India now has more than 60 cheetahs, and many of them were born here. Seven new Ramsar sites, which are wetlands of world importance, were added, taking India's total to 103. Sarnath joined the UNESCO World Heritage list, so India now has 45 heritage sites.\n\nAhead of World Braille Day on 4 January, he spoke about help for people who cannot see. Braille codes have been set for 13 Indian languages, and more than 2,000 railway stations now have Braille information.\n\nHe praised winter tourism in Uttarakhand, including skiing at Auli, and asked travellers to spend at least 5 percent of their trip budget on local products.\n\nHe also mentioned the India Biennale art show in Delhi, which runs until 21 March.",
            "hi": "प्रधानमंत्री नरेंद्र मोदी ने रविवार, 27 दिसंबर को 2026 की आख़िरी मन की बात रेडियो पर की। यह इसका 141वाँ एपिसोड था।\n\nउन्होंने पूरे साल पर नज़र डाली। उन्होंने बताया कि भारत में अब 60 से ज़्यादा चीते हैं और इनमें से कई यहीं पैदा हुए हैं। सात नई रामसर साइट जुड़ीं, जो दुनिया के लिए अहम आर्द्रभूमि होती हैं, और अब भारत में कुल 103 हैं। सारनाथ यूनेस्को की विश्व धरोहर सूची में शामिल हुआ, जिससे भारत की धरोहर जगहें 45 हो गई हैं।\n\n4 जनवरी को विश्व ब्रेल दिवस से पहले उन्होंने दृष्टिबाधित लोगों के लिए हुए कामों की बात की। 13 भारतीय भाषाओं के लिए ब्रेल कोड तय किए गए हैं, और 2,000 से ज़्यादा रेलवे स्टेशनों पर अब ब्रेल में जानकारी मिलती है।\n\nउन्होंने उत्तराखंड में सर्दियों के पर्यटन की तारीफ़ की, जिसमें औली की स्कीइंग भी शामिल है, और यात्रियों से कहा कि वे घूमने के बजट का कम से कम 5 प्रतिशत स्थानीय चीज़ों पर ख़र्च करें।\n\nउन्होंने दिल्ली में चल रही इंडिया बिएनाले कला प्रदर्शनी का भी ज़िक्र किया, जो 21 मार्च तक चलेगी।"
          },
          "points": {
            "en": [
              "The 141st Mann Ki Baat was the last of 2026",
              "India has more than 60 cheetahs and 103 Ramsar wetland sites",
              "Sarnath joined the UNESCO list; India now has 45 heritage sites",
              "Braille information is now at more than 2,000 railway stations"
            ],
            "hi": [
              "141वीं मन की बात 2026 की आख़िरी थी",
              "भारत में 60 से ज़्यादा चीते और 103 रामसर आर्द्रभूमि साइट हैं",
              "सारनाथ यूनेस्को सूची में शामिल; भारत में अब 45 धरोहर जगहें",
              "2,000 से ज़्यादा रेलवे स्टेशनों पर अब ब्रेल में जानकारी"
            ]
          },
          "source": {
            "name": "India TV",
            "url": "https://www.indiatvnews.com/news/india/mann-ki-baat-141st-episode-pm-modi-addresses-nation-today-key-highlights-2026-12-27-1062963"
          },
          "questions": [
            {
              "q": {
                "en": "Which episode of Mann Ki Baat was this?",
                "hi": "यह मन की बात का कौन सा एपिसोड था?"
              },
              "options": {
                "en": [
                  "100th",
                  "141st",
                  "125th"
                ],
                "hi": [
                  "100वाँ",
                  "141वाँ",
                  "125वाँ"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which place joined the UNESCO World Heritage list this year?",
                "hi": "इस साल कौन सी जगह यूनेस्को विश्व धरोहर सूची में शामिल हुई?"
              },
              "options": {
                "en": [
                  "Sarnath",
                  "Khajuraho",
                  "Hampi"
                ],
                "hi": [
                  "सारनाथ",
                  "खजुराहो",
                  "हम्पी"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "How many cheetahs does India now have?",
                "hi": "भारत में अब कितने चीते हैं?"
              },
              "options": {
                "en": [
                  "About 20",
                  "About 40",
                  "More than 60"
                ],
                "hi": [
                  "लगभग 20",
                  "लगभग 40",
                  "60 से ज़्यादा"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-29-a",
          "unlock": "2026-12-29",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🗳️",
          "title": {
            "en": "Lok Sabha tribal debate: uproar over Rahul Gandhi's 'vanvasi' remark",
            "hi": "लोकसभा में आदिवासी मुद्दों पर बहस: राहुल गांधी की 'वनवासी' टिप्पणी पर हंगामा"
          },
          "body": {
            "en": "The Lok Sabha held a debate on Monday on the rights and dignity of tribal people. The government had agreed to it after opposition protests earlier in the session. Many BJP MPs came dressed in traditional tribal clothes.\n\nLeader of the Opposition Rahul Gandhi said the tribal belt was \"under attack\". He alleged that tribal land had been handed over to big industrialists, and named the Adani group. Pointing at the government benches, he said the BJP's tribal MPs were \"vanvasi\", not Adivasi. He said \"vanvasi\" was the RSS's word, not his.\n\nThis caused an uproar. Parliamentary Affairs Minister Kiren Rijiju said every tribal MP sitting there was a real Adivasi, and asked Rahul Gandhi to prove his claim about the land. Speaker Om Birla said the word itself was not the problem, but saying the MPs were not real Adivasis was. BJP MP Dhaval Patel of Valsad in Gujarat, who comes from a tribal community, asked who Rahul Gandhi was to judge them.\n\nThe Rajya Sabha takes up a debate on tribal issues on Tuesday.",
            "hi": "सोमवार को लोकसभा में आदिवासियों के अधिकार और सम्मान पर बहस हुई। सत्र में पहले हुए विपक्ष के विरोध के बाद सरकार इस बहस के लिए तैयार हुई थी। भाजपा के कई सांसद पारंपरिक आदिवासी पोशाक पहनकर आए।\n\nविपक्ष के नेता राहुल गांधी ने कहा कि आदिवासी इलाक़ों पर \"हमला\" हो रहा है। उन्होंने आरोप लगाया कि आदिवासियों की ज़मीन बड़े उद्योगपतियों को दी गई, और अदाणी समूह का नाम लिया। सरकार की ओर इशारा करते हुए उन्होंने कहा कि भाजपा के आदिवासी सांसद \"वनवासी\" हैं, आदिवासी नहीं। उन्होंने कहा कि \"वनवासी\" शब्द आरएसएस का है, उनका नहीं।\n\nइस पर सदन में हंगामा हो गया। संसदीय कार्य मंत्री किरेन रिजिजू ने कहा कि यहाँ बैठे सभी आदिवासी सांसद असली आदिवासी हैं, और राहुल गांधी से ज़मीन वाले दावे का सबूत माँगा। लोकसभा अध्यक्ष ओम बिरला ने कहा कि दिक़्क़त शब्द से नहीं, बल्कि यह कहने से है कि ये सांसद असली आदिवासी नहीं हैं। गुजरात के वलसाड से भाजपा सांसद धवल पटेल, जो ख़ुद आदिवासी समाज से हैं, ने पूछा कि राहुल गांधी कौन होते हैं यह तय करने वाले।\n\nमंगलवार को राज्यसभा में आदिवासी मुद्दों पर बहस होगी।"
          },
          "points": {
            "en": [
              "The Lok Sabha debated tribal rights and dignity on Monday",
              "Rahul Gandhi alleged tribal land was given to industrialists, naming Adani",
              "His remark that BJP tribal MPs are \"vanvasi\", not Adivasi, caused an uproar",
              "Minister Kiren Rijiju said all of them are real Adivasis and asked for proof"
            ],
            "hi": [
              "सोमवार को लोकसभा में आदिवासियों के अधिकार और सम्मान पर बहस हुई",
              "राहुल गांधी ने आरोप लगाया कि आदिवासी ज़मीन उद्योगपतियों को दी गई, और अदाणी का नाम लिया",
              "भाजपा के आदिवासी सांसदों को \"वनवासी\" कहने पर हंगामा हुआ",
              "मंत्री किरेन रिजिजू ने कहा कि सभी असली आदिवासी हैं और सबूत माँगा"
            ]
          },
          "source": {
            "name": "NewsDrum (PTI)",
            "url": "https://www.newsdrum.in/national/rahul-gandhi-tribal-mps-not-adivasi-vanvasi-bjp-mp-dhaval-patel-fake-gandhi-12957563"
          },
          "questions": [
            {
              "q": {
                "en": "What word did Rahul Gandhi use for the BJP's tribal MPs?",
                "hi": "राहुल गांधी ने भाजपा के आदिवासी सांसदों के लिए कौन-सा शब्द इस्तेमाल किया?"
              },
              "options": {
                "en": [
                  "Vanvasi",
                  "Girijan",
                  "Pahadi"
                ],
                "hi": [
                  "वनवासी",
                  "गिरिजन",
                  "पहाड़ी"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which minister said all the tribal MPs were real Adivasis?",
                "hi": "किस मंत्री ने कहा कि सभी आदिवासी सांसद असली आदिवासी हैं?"
              },
              "options": {
                "en": [
                  "Amit Shah",
                  "Kiren Rijiju",
                  "Nitin Gadkari"
                ],
                "hi": [
                  "अमित शाह",
                  "किरेन रिजिजू",
                  "नितिन गडकरी"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which House debates tribal issues on Tuesday?",
                "hi": "मंगलवार को किस सदन में आदिवासी मुद्दों पर बहस होगी?"
              },
              "options": {
                "en": [
                  "Gujarat Assembly",
                  "Delhi Assembly",
                  "Rajya Sabha"
                ],
                "hi": [
                  "गुजरात विधानसभा",
                  "दिल्ली विधानसभा",
                  "राज्यसभा"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-29-b",
          "unlock": "2026-12-29",
          "category": {
            "en": "Weather",
            "hi": "मौसम"
          },
          "icon": "❄️",
          "title": {
            "en": "Heaviest snow in years: at least 11 dead in Jammu and Kashmir",
            "hi": "बरसों की सबसे भारी बर्फ़बारी: जम्मू-कश्मीर में कम से कम 11 की मौत"
          },
          "body": {
            "en": "Jammu and Kashmir has had its heaviest snowfall in years. It began on the night of 24 December, and the weather started to improve only on Monday. At least 11 people have died and about seven are missing.\n\nFour tourists from Odisha died when a boulder fell on their taxi near Banihal. In Bandipora district, three people died in an avalanche. Houses collapsed under the snow in Gurez and Ganderbal. In Ladakh, an avalanche near Drass killed two people, while 63 others were brought to safety.\n\nSrinagar got about 30 cm of snow in one day, its heaviest December day in more than ten years. Gulmarg got 67.5 cm. The Jammu–Srinagar highway has been shut since Friday, and many flights from Srinagar were cancelled. Trains kept running and carried more than 25,000 passengers over two days.\n\nThe Army, police and disaster teams began moving stranded people on Monday. Chief Minister Omar Abdullah ordered that power be restored to hospitals first. The weather office says more snow may come on 3 and 4 January.",
            "hi": "जम्मू-कश्मीर में बरसों बाद इतनी भारी बर्फ़ गिरी है। बर्फ़बारी 24 दिसंबर की रात शुरू हुई और मौसम सोमवार को जाकर सुधरने लगा। कम से कम 11 लोगों की जान गई है और लगभग सात लापता हैं।\n\nबनिहाल के पास ओडिशा के चार पर्यटकों की टैक्सी पर पत्थर गिरा, जिससे उनकी मौत हो गई। बांदीपोरा ज़िले में हिमस्खलन से तीन लोग मारे गए। गुरेज़ और गांदरबल में बर्फ़ के बोझ से घर गिर गए। लद्दाख में द्रास के पास हिमस्खलन में दो लोगों की मौत हुई, जबकि 63 लोगों को सुरक्षित निकाला गया।\n\nश्रीनगर में एक दिन में लगभग 30 सेंटीमीटर बर्फ़ गिरी, जो दस साल से ज़्यादा समय में दिसंबर के किसी एक दिन की सबसे ज़्यादा है। गुलमर्ग में 67.5 सेंटीमीटर बर्फ़ गिरी। जम्मू–श्रीनगर राजमार्ग शुक्रवार से बंद है और श्रीनगर से कई उड़ानें रद्द हुईं। रेलगाड़ियाँ चलती रहीं और दो दिनों में 25,000 से ज़्यादा यात्रियों को ले गईं।\n\nसोमवार को सेना, पुलिस और आपदा दलों ने फँसे लोगों को निकालना शुरू किया। मुख्यमंत्री उमर अब्दुल्ला ने सबसे पहले अस्पतालों की बिजली बहाल करने का आदेश दिया। मौसम विभाग के अनुसार 3 और 4 जनवरी को फिर बर्फ़ गिर सकती है।"
          },
          "points": {
            "en": [
              "At least 11 dead and about seven missing in Jammu and Kashmir",
              "Srinagar had its heaviest one-day December snow in over ten years",
              "The Jammu–Srinagar highway has been shut since Friday; flights were cancelled",
              "More snow is forecast for 3 and 4 January"
            ],
            "hi": [
              "जम्मू-कश्मीर में कम से कम 11 की मौत, लगभग सात लापता",
              "श्रीनगर में दस साल से ज़्यादा में दिसंबर के एक दिन की सबसे भारी बर्फ़",
              "जम्मू–श्रीनगर राजमार्ग शुक्रवार से बंद, उड़ानें रद्द",
              "3 और 4 जनवरी को फिर बर्फ़बारी का अनुमान"
            ]
          },
          "source": {
            "name": "Down To Earth",
            "url": "https://www.downtoearth.org.in/climate-change/kashmir-snowfall-11-dead-seven-missing-as-avalanches-hit-gurez"
          },
          "questions": [
            {
              "q": {
                "en": "Tourists from which state died when a boulder hit their taxi?",
                "hi": "टैक्सी पर पत्थर गिरने से किस राज्य के पर्यटकों की मौत हुई?"
              },
              "options": {
                "en": [
                  "Kerala",
                  "Odisha",
                  "Punjab"
                ],
                "hi": [
                  "केरल",
                  "ओडिशा",
                  "पंजाब"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "About how much snow fell in Srinagar in one day?",
                "hi": "श्रीनगर में एक दिन में लगभग कितनी बर्फ़ गिरी?"
              },
              "options": {
                "en": [
                  "1 metre",
                  "10 cm",
                  "30 cm"
                ],
                "hi": [
                  "1 मीटर",
                  "10 सेंटीमीटर",
                  "30 सेंटीमीटर"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "When is more snow forecast?",
                "hi": "अगली बर्फ़बारी का अनुमान कब है?"
              },
              "options": {
                "en": [
                  "3 and 4 January",
                  "31 December",
                  "15 January"
                ],
                "hi": [
                  "3 और 4 जनवरी",
                  "31 दिसंबर",
                  "15 जनवरी"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-29-c",
          "unlock": "2026-12-29",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📈",
          "title": {
            "en": "Sensex gains 340 points, but the rupee slips past 93 to the dollar",
            "hi": "सेंसेक्स 340 अंक चढ़ा, पर रुपया फिसलकर डॉलर के मुक़ाबले 93 के पार"
          },
          "body": {
            "en": "Share markets ended higher on Monday after a weak start. The Sensex rose 340 points to close at 82,519. The Nifty gained 110 points to end at 25,391.\n\nBuying was led by private banks, IT companies and property firms. Max Healthcare, Dr. Reddy's and Adani Ports were among the top gainers on the Nifty. Tata Consumer, Shriram Finance and Maruti Suzuki were among the losers. Experts said the rise was narrow, as many shares did not join in.\n\nSome bank shares were under pressure after reports of cyber security problems at Bank of India and Axis Bank. Government bank shares also fell.\n\nThe rupee weakened to 93.21 against the US dollar. A strong dollar, year-end demand for money and slower buying by foreign investors pulled it down. A weaker rupee makes imported goods such as oil and electronics costlier.\n\nCrude oil was cheaper, with Brent at around 88 to 90 dollars a barrel. Gold and silver prices also fell on the day.",
            "hi": "सोमवार को कमज़ोर शुरुआत के बाद शेयर बाज़ार बढ़त के साथ बंद हुए। सेंसेक्स 340 अंक चढ़कर 82,519 पर बंद हुआ। निफ़्टी 110 अंक बढ़कर 25,391 पर रहा।\n\nनिजी बैंकों, आईटी कंपनियों और रियल एस्टेट के शेयरों में ख़रीदारी सबसे ज़्यादा रही। निफ़्टी में मैक्स हेल्थकेयर, डॉ. रेड्डीज़ और अदाणी पोर्ट्स सबसे ज़्यादा चढ़ने वालों में थे। टाटा कंज़्यूमर, श्रीराम फ़ाइनेंस और मारुति सुज़ुकी गिरने वालों में रहे। जानकारों ने कहा कि बढ़त कुछ ही शेयरों तक सीमित रही।\n\nबैंक ऑफ़ इंडिया और एक्सिस बैंक में साइबर सुरक्षा से जुड़ी दिक़्क़तों की ख़बरों के बाद कुछ बैंक शेयरों पर दबाव रहा। सरकारी बैंकों के शेयर भी गिरे।\n\nरुपया कमज़ोर होकर एक अमेरिकी डॉलर के मुक़ाबले 93.21 पर पहुँच गया। मज़बूत डॉलर, साल के आख़िर में पैसे की माँग और विदेशी निवेशकों की धीमी ख़रीदारी ने इसे नीचे खींचा। रुपया कमज़ोर होने से तेल और इलेक्ट्रॉनिक सामान जैसी आयात की चीज़ें महँगी होती हैं।\n\nकच्चा तेल सस्ता हुआ और ब्रेंट लगभग 88 से 90 डॉलर प्रति बैरल पर रहा। उस दिन सोने और चाँदी के दाम भी गिरे।"
          },
          "points": {
            "en": [
              "The Sensex rose 340 points to 82,519; the Nifty ended at 25,391",
              "Private banks, IT and property shares led the gains",
              "The rupee weakened to 93.21 to the US dollar",
              "Crude oil, gold and silver were cheaper"
            ],
            "hi": [
              "सेंसेक्स 340 अंक चढ़कर 82,519 पर, निफ़्टी 25,391 पर बंद",
              "निजी बैंक, आईटी और रियल एस्टेट शेयरों ने बढ़त दिलाई",
              "रुपया कमज़ोर होकर डॉलर के मुक़ाबले 93.21 पर",
              "कच्चा तेल, सोना और चाँदी सस्ते हुए"
            ]
          },
          "source": {
            "name": "Asianet Newsable (ANI)",
            "url": "https://newsable.asianetnews.com/business/mumbai-equity-markets-recover-from-early-losses-to-close-higher-monday-articleshow-iscin3z"
          },
          "questions": [
            {
              "q": {
                "en": "How many points did the Sensex gain on Monday?",
                "hi": "सोमवार को सेंसेक्स कितने अंक चढ़ा?"
              },
              "options": {
                "en": [
                  "About 50",
                  "About 1,000",
                  "About 340"
                ],
                "hi": [
                  "लगभग 50",
                  "लगभग 1,000",
                  "लगभग 340"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Where did the rupee end against the US dollar?",
                "hi": "अमेरिकी डॉलर के मुक़ाबले रुपया कहाँ रहा?"
              },
              "options": {
                "en": [
                  "93.21",
                  "83.21",
                  "99.21"
                ],
                "hi": [
                  "93.21",
                  "83.21",
                  "99.21"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Cyber security problems were reported at Bank of India and which other bank?",
                "hi": "बैंक ऑफ़ इंडिया के अलावा किस बैंक में साइबर सुरक्षा की दिक़्क़त की ख़बर आई?"
              },
              "options": {
                "en": [
                  "HDFC Bank",
                  "Axis Bank",
                  "Canara Bank"
                ],
                "hi": [
                  "एचडीएफ़सी बैंक",
                  "एक्सिस बैंक",
                  "केनरा बैंक"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-29-d",
          "unlock": "2026-12-29",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🚌",
          "title": {
            "en": "Ambala City to get an electric bus depot and 20 new buses in 2027",
            "hi": "अंबाला सिटी को 2027 में मिलेगा इलेक्ट्रिक बस डिपो और 20 नई बसें"
          },
          "body": {
            "en": "Bus travellers in Ambala can look forward to some changes next year.\n\nA modern depot and workshop for electric buses is being built in Ambala City. It should be ready in 2027 and will be able to charge 10 buses at the same time. The Ambala Roadways depot also expects about 20 new ordinary buses, which will run on new routes.\n\nA new bus stand with nine bays is being built at Narayangarh, and it is also due next year. In Mulana, two new bus shelters on both sides of the highway are ready and will open in the new year. An underpass between the Ambala Cantt bus stand and the railway station has also been proposed.\n\nAshwani Dogra, general manager of the Ambala depot, shared the plans.\n\nThis year the Ambala depot got 25 electric buses. Ambala Cantt bus stand was repaired at a cost of about ₹92 lakh. Electric buses also started running from Ambala Cantt to Kalka–Baddi, Pinjore–Panchkula and Raipur Rani–Kurukshetra.",
            "hi": "अगले साल अंबाला के बस यात्रियों के लिए कुछ अच्छी ख़बरें हैं।\n\nअंबाला सिटी में इलेक्ट्रिक बसों के लिए एक आधुनिक डिपो और वर्कशॉप बन रहा है। यह 2027 में तैयार होना चाहिए और इसमें एक साथ 10 बसें चार्ज हो सकेंगी। अंबाला रोडवेज़ डिपो को लगभग 20 नई साधारण बसें भी मिलने की उम्मीद है, जो नए रास्तों पर चलेंगी।\n\nनारायणगढ़ में नौ काउंटर वाला नया बस अड्डा बन रहा है, जो अगले साल तक पूरा होना है। मुलाना में हाईवे के दोनों ओर दो नए बस शेल्टर बनकर तैयार हैं और नए साल में शुरू होंगे। अंबाला कैंट बस अड्डे और रेलवे स्टेशन के बीच एक अंडरपास का प्रस्ताव भी है।\n\nअंबाला डिपो के महाप्रबंधक अश्वनी डोगरा ने ये योजनाएँ बताईं।\n\nइस साल अंबाला डिपो को 25 इलेक्ट्रिक बसें मिलीं। अंबाला कैंट बस अड्डे की मरम्मत पर लगभग 92 लाख रुपये ख़र्च हुए। अंबाला कैंट से कालका–बद्दी, पिंजौर–पंचकूला और रायपुर रानी–कुरुक्षेत्र के लिए इलेक्ट्रिक बसें भी शुरू हुईं।"
          },
          "points": {
            "en": [
              "A new electric bus depot in Ambala City will charge 10 buses at once",
              "About 20 new buses are expected for Ambala Roadways",
              "A nine-bay bus stand is coming up at Narayangarh",
              "The Ambala depot got 25 electric buses in 2026"
            ],
            "hi": [
              "अंबाला सिटी के नए इलेक्ट्रिक डिपो में एक साथ 10 बसें चार्ज होंगी",
              "अंबाला रोडवेज़ को लगभग 20 नई बसें मिलने की उम्मीद",
              "नारायणगढ़ में नौ काउंटर वाला बस अड्डा बन रहा है",
              "2026 में अंबाला डिपो को 25 इलेक्ट्रिक बसें मिलीं"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/the-city-will-get-a-modern-electric-depot-and-20-new-buses-will-run-on-new-routes-ambala-news-c-36-1-sknl1003-174737-2026-12-29"
          },
          "questions": [
            {
              "q": {
                "en": "How many buses can the new depot charge at the same time?",
                "hi": "नए डिपो में एक साथ कितनी बसें चार्ज हो सकेंगी?"
              },
              "options": {
                "en": [
                  "10",
                  "4",
                  "50"
                ],
                "hi": [
                  "10",
                  "4",
                  "50"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Where is a new nine-bay bus stand being built?",
                "hi": "नौ काउंटर वाला नया बस अड्डा कहाँ बन रहा है?"
              },
              "options": {
                "en": [
                  "Barara",
                  "Saha",
                  "Narayangarh"
                ],
                "hi": [
                  "बराड़ा",
                  "साहा",
                  "नारायणगढ़"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How many electric buses did the Ambala depot get in 2026?",
                "hi": "2026 में अंबाला डिपो को कितनी इलेक्ट्रिक बसें मिलीं?"
              },
              "options": {
                "en": [
                  "10",
                  "25",
                  "100"
                ],
                "hi": [
                  "10",
                  "25",
                  "100"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-29-e",
          "unlock": "2026-12-29",
          "category": {
            "en": "Sport",
            "hi": "खेल"
          },
          "icon": "♟️",
          "title": {
            "en": "20-year-old Pranav Venkatesh becomes world rapid chess champion",
            "hi": "20 साल के प्रणव वेंकटेश बने विश्व रैपिड शतरंज चैंपियन"
          },
          "body": {
            "en": "India has a new world chess champion. Pranav Venkatesh, who is 20, won the World Rapid Chess Championship in Istanbul, Turkey, on Monday.\n\nHe scored 10 points out of 13 and finished ahead of Norway's Magnus Carlsen, the defending champion, who ended with 9.5. In the last round Pranav beat fellow Indian R Praggnanandhaa. Carlsen could only draw his final game, against Nodirbek Abdusattorov of Uzbekistan.\n\nViswanathan Anand is the only other Indian to have won this open world rapid title. In rapid chess, players get much less time for their moves than in a normal game.\n\nPranav said the win came as a surprise. He said he had drawn many games but won some important ones at the end. Carlsen, who had won the rapid title six times, said the result came out of nowhere and that this event often turns into a sprint at the finish.\n\nThe World Blitz Championship, an even faster form of chess, starts on Tuesday in the same city.",
            "hi": "भारत को शतरंज का एक नया विश्व चैंपियन मिला है। 20 साल के प्रणव वेंकटेश ने सोमवार को तुर्की के इस्तांबुल में विश्व रैपिड शतरंज चैंपियनशिप जीत ली।\n\nउन्होंने 13 में से 10 अंक बनाए और पिछले चैंपियन नॉर्वे के मैग्नस कार्लसन से आगे रहे, जिनके 9.5 अंक रहे। आख़िरी दौर में प्रणव ने भारत के ही आर प्रज्ञानानंदा को हराया। कार्लसन अपनी आख़िरी बाज़ी में उज़्बेकिस्तान के नोदिरबेक अब्दुसत्तोरोव से सिर्फ़ ड्रॉ खेल पाए।\n\nविश्वनाथन आनंद के अलावा कोई और भारतीय यह ओपन विश्व रैपिड ख़िताब नहीं जीत पाया था। रैपिड शतरंज में खिलाड़ियों को चालों के लिए सामान्य बाज़ी से काफ़ी कम समय मिलता है।\n\nप्रणव ने कहा कि यह जीत उनके लिए हैरानी भरी है। उन्होंने बताया कि उनकी कई बाज़ियाँ ड्रॉ रहीं, पर आख़िर में उन्होंने कुछ अहम बाज़ियाँ जीतीं। छह बार के रैपिड चैंपियन कार्लसन ने कहा कि यह नतीजा अचानक आया और यह प्रतियोगिता अक्सर आख़िर में तेज़ दौड़ बन जाती है।\n\nइससे भी तेज़ शतरंज वाली विश्व ब्लिट्ज़ चैंपियनशिप मंगलवार से इसी शहर में शुरू हो रही है।"
          },
          "points": {
            "en": [
              "Pranav Venkatesh, 20, won the world rapid chess title in Istanbul",
              "He scored 10 out of 13, half a point ahead of Magnus Carlsen",
              "He beat R Praggnanandhaa in the final round",
              "Viswanathan Anand is the only other Indian to win the open title"
            ],
            "hi": [
              "20 साल के प्रणव वेंकटेश ने इस्तांबुल में विश्व रैपिड शतरंज ख़िताब जीता",
              "उन्होंने 13 में से 10 अंक बनाए, मैग्नस कार्लसन से आधा अंक आगे",
              "आख़िरी दौर में उन्होंने आर प्रज्ञानानंदा को हराया",
              "विश्वनाथन आनंद के बाद यह ओपन ख़िताब जीतने वाले वे दूसरे भारतीय हैं"
            ]
          },
          "source": {
            "name": "ANI",
            "url": "https://www.aninews.in/news/sports/others/pranav-venkatesh-crowned-2026-world-rapid-champion-becomes-second-indian-after-viswanathan-anand20261228223543/"
          },
          "questions": [
            {
              "q": {
                "en": "In which city was the championship held?",
                "hi": "यह चैंपियनशिप किस शहर में हुई?"
              },
              "options": {
                "en": [
                  "Chennai",
                  "Dubai",
                  "Istanbul"
                ],
                "hi": [
                  "चेन्नई",
                  "दुबई",
                  "इस्तांबुल"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How many points did Pranav score?",
                "hi": "प्रणव ने कितने अंक बनाए?"
              },
              "options": {
                "en": [
                  "8 out of 13",
                  "10 out of 13",
                  "13 out of 13"
                ],
                "hi": [
                  "13 में से 8",
                  "13 में से 10",
                  "13 में से 13"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Whom did Pranav beat in the final round?",
                "hi": "आख़िरी दौर में प्रणव ने किसे हराया?"
              },
              "options": {
                "en": [
                  "R Praggnanandhaa",
                  "Magnus Carlsen",
                  "Viswanathan Anand"
                ],
                "hi": [
                  "आर प्रज्ञानानंदा",
                  "मैग्नस कार्लसन",
                  "विश्वनाथन आनंद"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-30-a",
          "unlock": "2026-12-30",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🏛️",
          "title": {
            "en": "Rajya Sabha debates tribal rights; Kharge and ministers trade charges",
            "hi": "राज्यसभा में आदिवासी अधिकारों पर बहस; खड़गे और मंत्रियों में तीखी नोकझोंक"
          },
          "body": {
            "en": "The Rajya Sabha held a debate on Tuesday on the rights and development of tribal people. The Lok Sabha had a similar debate the day before.\n\nLeader of the Opposition Mallikarjun Kharge said the government had weakened laws that protect tribal people, such as the Forest Rights Act and PESA, a law that gives village councils in tribal areas a say over their land. He said tribal rights over water, forest and land had been worn away over the last 12 years. He also objected to the word \"vanvasi\" (forest dweller), saying the right word is \"Adivasi\".\n\nParliamentary Affairs Minister Kiren Rijiju said Kharge had been given double his allotted time to speak. He said he was the first tribal person to hold his ministry, and gave the credit to Prime Minister Narendra Modi.\n\nTribal Affairs Minister Jual Oram replied to the debate and defended the word \"vanvasi\". During his reply he made a remark about Rahul Gandhi, and Congress MPs stood up to protest. He withdrew it at once, and the Chair said it would be removed from the record.",
            "hi": "मंगलवार को राज्यसभा में आदिवासियों के अधिकार और विकास पर बहस हुई। इससे एक दिन पहले लोकसभा में भी ऐसी ही बहस हुई थी।\n\nविपक्ष के नेता मल्लिकार्जुन खड़गे ने कहा कि सरकार ने आदिवासियों की रक्षा करने वाले क़ानूनों को कमज़ोर किया है, जैसे वन अधिकार क़ानून और पेसा क़ानून। पेसा क़ानून आदिवासी इलाक़ों की ग्राम सभाओं को अपनी ज़मीन से जुड़े फ़ैसलों में आवाज़ देता है। उन्होंने कहा कि पिछले 12 सालों में जल, जंगल और ज़मीन पर आदिवासियों के अधिकार घटे हैं। उन्होंने \"वनवासी\" शब्द पर भी आपत्ति की और कहा कि सही शब्द \"आदिवासी\" है।\n\nसंसदीय कार्य मंत्री किरेन रिजिजू ने कहा कि खड़गे को बोलने के लिए तय समय से दोगुना समय दिया गया। उन्होंने कहा कि वे इस मंत्रालय को संभालने वाले पहले आदिवासी हैं, और इसका श्रेय प्रधानमंत्री नरेंद्र मोदी को दिया।\n\nजनजातीय कार्य मंत्री जुएल ओराम ने बहस का जवाब दिया और \"वनवासी\" शब्द का बचाव किया। जवाब के दौरान उन्होंने राहुल गांधी पर एक टिप्पणी की, जिस पर कांग्रेस सांसद विरोध में खड़े हो गए। उन्होंने तुरंत वह टिप्पणी वापस ले ली, और सभापति ने कहा कि उसे रिकॉर्ड से हटा दिया जाएगा।"
          },
          "points": {
            "en": [
              "The Rajya Sabha debated tribal rights and development on Tuesday",
              "Kharge said laws such as the Forest Rights Act and PESA had been weakened",
              "Kiren Rijiju said Kharge was given double his allotted time",
              "Jual Oram withdrew a remark about Rahul Gandhi after Congress protests"
            ],
            "hi": [
              "मंगलवार को राज्यसभा में आदिवासियों के अधिकार और विकास पर बहस हुई",
              "खड़गे ने कहा कि वन अधिकार क़ानून और पेसा जैसे क़ानून कमज़ोर किए गए",
              "किरेन रिजिजू ने कहा कि खड़गे को तय समय से दोगुना समय मिला",
              "कांग्रेस के विरोध के बाद जुएल ओराम ने राहुल गांधी पर की गई टिप्पणी वापस ली"
            ]
          },
          "source": {
            "name": "Social News XYZ (IANS)",
            "url": "https://www.socialnews.xyz/2026/12/29/kharge-targets-centre-in-rajya-sabha-over-vanvasi-terminology-weakening-of-tribal-laws/"
          },
          "questions": [
            {
              "q": {
                "en": "Which House of Parliament held the tribal rights debate on Tuesday?",
                "hi": "मंगलवार को संसद के किस सदन में आदिवासी अधिकारों पर बहस हुई?"
              },
              "options": {
                "en": [
                  "Lok Sabha",
                  "Rajya Sabha",
                  "A state assembly"
                ],
                "hi": [
                  "लोकसभा",
                  "राज्यसभा",
                  "एक राज्य विधानसभा"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Who said that tribal protection laws had been weakened?",
                "hi": "किसने कहा कि आदिवासियों की रक्षा करने वाले क़ानून कमज़ोर किए गए?"
              },
              "options": {
                "en": [
                  "Mallikarjun Kharge",
                  "Kiren Rijiju",
                  "Jual Oram"
                ],
                "hi": [
                  "मल्लिकार्जुन खड़गे",
                  "किरेन रिजिजू",
                  "जुएल ओराम"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "What did Jual Oram do after Congress MPs protested his remark?",
                "hi": "कांग्रेस सांसदों के विरोध के बाद जुएल ओराम ने क्या किया?"
              },
              "options": {
                "en": [
                  "He repeated it",
                  "He walked out",
                  "He withdrew it"
                ],
                "hi": [
                  "उसे दोहराया",
                  "सदन से बाहर चले गए",
                  "उसे वापस ले लिया"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-30-b",
          "unlock": "2026-12-30",
          "category": {
            "en": "National",
            "hi": "देश"
          },
          "icon": "🚨",
          "title": {
            "en": "Seven men killed in an ambush in Manipur's Kamjong district",
            "hi": "मणिपुर के कामजोंग ज़िले में घात लगाकर हमला, सात लोगों की मौत"
          },
          "body": {
            "en": "Seven men from the Tangkhul Naga community were shot dead in an ambush in Manipur's Kamjong district on Monday evening. Two others were hurt, with gunshot wounds to their hands, and are being treated.\n\nThe attack happened on the Kamjong–Chatric road, about 16 km from the district headquarters. Those killed included four community leaders, a student activist and two village guards. A Naga body, the Tangkhul Naga Long, said the group was checking reports of militant activity, and it blamed Kuki militants. Police have not said who carried out the attack, and no group has claimed it.\n\nManipur Police said security forces have started search operations to catch the attackers. Former Chief Minister N. Biren Singh condemned the killings and called for a firm crackdown, and also for restraint. The state Congress blamed the BJP-led state government for a breakdown of law and order.\n\nTension between Naga and Kuki groups has grown this year. Three days before this attack, a Kuki man was reportedly killed in an ambush in the same district.",
            "hi": "सोमवार शाम मणिपुर के कामजोंग ज़िले में घात लगाकर किए गए हमले में तांगखुल नगा समुदाय के सात लोगों की गोली मारकर हत्या कर दी गई। दो और लोगों के हाथों में गोली लगी है और उनका इलाज चल रहा है।\n\nयह हमला कामजोंग–चात्रिक सड़क पर, ज़िला मुख्यालय से लगभग 16 किलोमीटर दूर हुआ। मारे गए लोगों में चार सामुदायिक नेता, एक छात्र कार्यकर्ता और दो ग्राम रक्षक थे। नगा संगठन तांगखुल नगा लॉन्ग ने कहा कि यह दल उग्रवादियों की गतिविधि की ख़बरों की जाँच करने गया था, और उसने कुकी उग्रवादियों पर आरोप लगाया। पुलिस ने अभी यह नहीं बताया है कि हमला किसने किया, और किसी समूह ने इसकी ज़िम्मेदारी नहीं ली है।\n\nमणिपुर पुलिस ने कहा कि सुरक्षा बलों ने हमलावरों को पकड़ने के लिए तलाशी अभियान शुरू कर दिया है। पूर्व मुख्यमंत्री एन. बीरेन सिंह ने हत्याओं की निंदा की और कड़ी कार्रवाई के साथ संयम बरतने की भी अपील की। राज्य कांग्रेस ने क़ानून-व्यवस्था बिगड़ने के लिए भाजपा के नेतृत्व वाली राज्य सरकार को ज़िम्मेदार ठहराया।\n\nइस साल नगा और कुकी समूहों के बीच तनाव बढ़ा है। इस हमले से तीन दिन पहले इसी ज़िले में घात लगाकर किए गए एक हमले में एक कुकी व्यक्ति के मारे जाने की ख़बर आई थी।"
          },
          "points": {
            "en": [
              "Seven Tangkhul Naga men were killed in an ambush on Monday evening",
              "It happened on the Kamjong–Chatric road in Manipur",
              "Police have started search operations; no group has claimed the attack",
              "Biren Singh called for a crackdown; Congress blamed the state government"
            ],
            "hi": [
              "सोमवार शाम घात लगाकर किए गए हमले में तांगखुल नगा समुदाय के सात लोग मारे गए",
              "यह हमला मणिपुर में कामजोंग–चात्रिक सड़क पर हुआ",
              "पुलिस ने तलाशी अभियान शुरू किया; किसी समूह ने ज़िम्मेदारी नहीं ली",
              "बीरेन सिंह ने कड़ी कार्रवाई माँगी; कांग्रेस ने राज्य सरकार को ज़िम्मेदार ठहराया"
            ]
          },
          "source": {
            "name": "The Wire",
            "url": "https://m.thewire.in/article/security/no-end-in-sight-to-manipur-violence-seven-nagas-killed-in-latest-ambush"
          },
          "questions": [
            {
              "q": {
                "en": "In which district of Manipur did the ambush take place?",
                "hi": "यह हमला मणिपुर के किस ज़िले में हुआ?"
              },
              "options": {
                "en": [
                  "Ukhrul",
                  "Kamjong",
                  "Senapati"
                ],
                "hi": [
                  "उखरुल",
                  "कामजोंग",
                  "सेनापति"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How many people were killed in the ambush?",
                "hi": "इस हमले में कितने लोग मारे गए?"
              },
              "options": {
                "en": [
                  "Seven",
                  "Five",
                  "Nine"
                ],
                "hi": [
                  "सात",
                  "पाँच",
                  "नौ"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "What did Manipur Police say security forces have started?",
                "hi": "मणिपुर पुलिस के अनुसार सुरक्षा बलों ने क्या शुरू किया है?"
              },
              "options": {
                "en": [
                  "A curfew",
                  "Peace talks",
                  "Search operations"
                ],
                "hi": [
                  "कर्फ़्यू",
                  "शांति वार्ता",
                  "तलाशी अभियान"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-30-c",
          "unlock": "2026-12-30",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📉",
          "title": {
            "en": "Sensex falls 337 points as oil rises after attacks on ships near Hormuz",
            "hi": "होर्मुज़ के पास जहाज़ों पर हमलों से तेल महँगा, सेंसेक्स 337 अंक गिरा"
          },
          "body": {
            "en": "Indian share markets fell on Tuesday. The Sensex dropped 337 points to close at 82,182, and the Nifty lost 116 points to end at 25,275. In the afternoon the Sensex was down nearly 700 points, but buying late in the day cut the loss.\n\nOil prices rose after attacks on ships in the Strait of Hormuz, an important sea route for oil from the Gulf. India buys most of its oil from abroad, so costlier oil can raise prices at home.\n\nGovernment bank shares fell the most. Bharat Electronics and Tata Consumer were among the biggest losers, while Trent, Bajaj Auto and Sun Pharma gained.\n\nThe rupee touched a one-month low of about 93.78 to the US dollar during the day. Government banks sold dollars from time to time, and the rupee ended at 93.57.\n\nBoth the Sensex and the Nifty are down more than 3% so far in 2026. Unless they rise sharply in the last two trading days, this will be their first yearly loss in 11 years.",
            "hi": "मंगलवार को भारतीय शेयर बाज़ार गिरे। सेंसेक्स 337 अंक टूटकर 82,182 पर बंद हुआ, और निफ़्टी 116 अंक गिरकर 25,275 पर रहा। दोपहर में सेंसेक्स लगभग 700 अंक नीचे था, लेकिन दिन के आख़िर में ख़रीदारी से नुक़सान कुछ कम हुआ।\n\nहोर्मुज़ जलडमरूमध्य में जहाज़ों पर हमलों के बाद तेल के दाम बढ़ गए। यह खाड़ी देशों से तेल लाने का एक अहम समुद्री रास्ता है। भारत अपना ज़्यादातर तेल विदेश से ख़रीदता है, इसलिए तेल महँगा होने से देश में भी चीज़ें महँगी हो सकती हैं।\n\nसबसे ज़्यादा गिरावट सरकारी बैंकों के शेयरों में रही। भारत इलेक्ट्रॉनिक्स और टाटा कंज़्यूमर सबसे ज़्यादा गिरने वाले शेयरों में थे, जबकि ट्रेंट, बजाज ऑटो और सन फ़ार्मा बढ़त में रहे।\n\nदिन में रुपया एक महीने के सबसे निचले स्तर, लगभग 93.78 प्रति डॉलर तक गया। सरकारी बैंकों ने बीच-बीच में डॉलर बेचे, और रुपया 93.57 पर बंद हुआ।\n\n2026 में अब तक सेंसेक्स और निफ़्टी दोनों 3% से ज़्यादा नीचे हैं। अगर आख़िरी दो कारोबारी दिनों में तेज़ बढ़त नहीं हुई, तो 11 साल में पहली बार इनका साल घाटे में ख़त्म होगा।"
          },
          "points": {
            "en": [
              "The Sensex fell 337 points to 82,182; the Nifty ended at 25,275",
              "Oil rose after attacks on ships in the Strait of Hormuz",
              "The rupee ended at 93.57 to the dollar after a one-month low",
              "Both indices are heading for their first yearly loss in 11 years"
            ],
            "hi": [
              "सेंसेक्स 337 अंक गिरकर 82,182 पर; निफ़्टी 25,275 पर बंद हुआ",
              "होर्मुज़ जलडमरूमध्य में जहाज़ों पर हमलों के बाद तेल महँगा हुआ",
              "एक महीने के निचले स्तर के बाद रुपया 93.57 प्रति डॉलर पर बंद हुआ",
              "दोनों सूचकांक 11 साल में पहली बार सालाना घाटे की ओर हैं"
            ]
          },
          "source": {
            "name": "HDFC Sky",
            "url": "https://hdfcsky.com/news/market-close-report-today-december-29-2026-sensex-nifty-end-lower-as-oil-expiry-day-weigh"
          },
          "questions": [
            {
              "q": {
                "en": "By how many points did the Sensex fall on Tuesday?",
                "hi": "मंगलवार को सेंसेक्स कितने अंक गिरा?"
              },
              "options": {
                "en": [
                  "116",
                  "700",
                  "337"
                ],
                "hi": [
                  "116",
                  "700",
                  "337"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Why did oil prices rise?",
                "hi": "तेल के दाम क्यों बढ़े?"
              },
              "options": {
                "en": [
                  "Attacks on ships in the Strait of Hormuz",
                  "A cold winter in Europe",
                  "A strike at Indian ports"
                ],
                "hi": [
                  "होर्मुज़ जलडमरूमध्य में जहाज़ों पर हमले",
                  "यूरोप में कड़ी सर्दी",
                  "भारतीय बंदरगाहों पर हड़ताल"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Where did the rupee end against the US dollar?",
                "hi": "रुपया डॉलर के मुक़ाबले किस स्तर पर बंद हुआ?"
              },
              "options": {
                "en": [
                  "About 90",
                  "About 93.6",
                  "About 95"
                ],
                "hi": [
                  "लगभग 90",
                  "लगभग 93.6",
                  "लगभग 95"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-30-d",
          "unlock": "2026-12-30",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🔭",
          "title": {
            "en": "Experts inspect the science centre coming up in Ambala Cantt",
            "hi": "अंबाला कैंट में बन रहे विज्ञान केंद्र का विशेषज्ञों ने किया निरीक्षण"
          },
          "body": {
            "en": "A science centre being built in Ambala Cantt is taking shape. A joint team has inspected the construction work. It included officials from the National Council of Science Museums, Haryana's science and technology department and the Public Works Department.\n\nThe centre will be named after Dr Syama Prasad Mookerjee and will cost about ₹36 crore. It stands on five acres beside GT Road, next to the War Memorial. A 100-foot statue of Dr Mookerjee, costing about ₹20 crore more, will also come up at the site.\n\nThe centre is meant to be a place where students and visitors from across North India can learn about science up close. Plans for the four-storey building include a planetarium, a virtual reality theatre, a 132-seat auditorium, and galleries on sports science, defence technology and biotechnology.\n\nThe foundation stone was laid in 2019, but work stopped for a long time. It restarted about a year ago, after fresh tenders were issued. No opening date has been announced yet.",
            "hi": "अंबाला कैंट में बन रहा विज्ञान केंद्र अब आकार ले रहा है। एक संयुक्त टीम ने निर्माण कार्य का निरीक्षण किया है। इस टीम में राष्ट्रीय विज्ञान संग्रहालय परिषद, हरियाणा के विज्ञान और प्रौद्योगिकी विभाग और लोक निर्माण विभाग के अधिकारी थे।\n\nयह केंद्र डॉ. श्यामा प्रसाद मुखर्जी के नाम पर होगा और इस पर लगभग 36 करोड़ रुपये ख़र्च होंगे। यह जीटी रोड के किनारे, युद्ध स्मारक के पास, पाँच एकड़ ज़मीन पर बन रहा है। यहाँ डॉ. मुखर्जी की 100 फ़ुट ऊँची प्रतिमा भी लगेगी, जिस पर लगभग 20 करोड़ रुपये और ख़र्च होंगे।\n\nइस केंद्र का मक़सद है कि पूरे उत्तर भारत के छात्र और लोग यहाँ आकर विज्ञान को क़रीब से समझ सकें। चार मंज़िला इमारत में तारामंडल, वर्चुअल रियलिटी थिएटर, 132 सीटों वाला सभागार, और खेल विज्ञान, रक्षा तकनीक और जैव प्रौद्योगिकी की दीर्घाएँ बनाने की योजना है।\n\nइसकी नींव 2019 में रखी गई थी, लेकिन काम लंबे समय तक रुका रहा। नए टेंडर निकलने के बाद लगभग एक साल पहले काम फिर शुरू हुआ। इसके खुलने की तारीख़ अभी घोषित नहीं हुई है।"
          },
          "points": {
            "en": [
              "A joint team inspected the science centre being built in Ambala Cantt",
              "Named after Dr Syama Prasad Mookerjee; it will cost about ₹36 crore",
              "A 100-foot statue of Dr Mookerjee will also come up at the site",
              "Plans include a planetarium and a virtual reality theatre"
            ],
            "hi": [
              "संयुक्त टीम ने अंबाला कैंट में बन रहे विज्ञान केंद्र का निरीक्षण किया",
              "डॉ. श्यामा प्रसाद मुखर्जी के नाम पर; लागत लगभग 36 करोड़ रुपये",
              "यहाँ डॉ. मुखर्जी की 100 फ़ुट ऊँची प्रतिमा भी लगेगी",
              "तारामंडल और वर्चुअल रियलिटी थिएटर बनाने की योजना है"
            ]
          },
          "source": {
            "name": "UNI",
            "url": "https://www.uniindia.com/north-india/admin-ambala-science-centre/293659"
          },
          "questions": [
            {
              "q": {
                "en": "Whose name will the Ambala science centre carry?",
                "hi": "अंबाला का विज्ञान केंद्र किसके नाम पर होगा?"
              },
              "options": {
                "en": [
                  "C. V. Raman",
                  "Dr Syama Prasad Mookerjee",
                  "A. P. J. Abdul Kalam"
                ],
                "hi": [
                  "सी. वी. रमन",
                  "डॉ. श्यामा प्रसाद मुखर्जी",
                  "ए. पी. जे. अब्दुल कलाम"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "About how much will the science centre cost?",
                "hi": "विज्ञान केंद्र पर लगभग कितना ख़र्च होगा?"
              },
              "options": {
                "en": [
                  "₹36 crore",
                  "₹100 crore",
                  "₹5 crore"
                ],
                "hi": [
                  "36 करोड़ रुपये",
                  "100 करोड़ रुपये",
                  "5 करोड़ रुपये"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "How tall will the statue at the site be?",
                "hi": "वहाँ लगने वाली प्रतिमा कितनी ऊँची होगी?"
              },
              "options": {
                "en": [
                  "50 feet",
                  "75 feet",
                  "100 feet"
                ],
                "hi": [
                  "50 फ़ुट",
                  "75 फ़ुट",
                  "100 फ़ुट"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-30-e",
          "unlock": "2026-12-30",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "Tryon's five wickets help South Africa level the T20 series against India women",
            "hi": "ट्रायन के पाँच विकेट, दक्षिण अफ़्रीका ने भारतीय महिलाओं से टी20 सीरीज़ बराबर की"
          },
          "body": {
            "en": "South Africa beat India by 29 runs in the second women's T20 match at Potchefstroom on Tuesday. The three-match series is now level at 1-1.\n\nIndia won the toss and chose to bowl. South Africa made 179 for 6 in their 20 overs. Marizanne Kapp led the way with 71 runs from just 39 balls.\n\nIndia needed 180 to win but never got going. Chloe Tryon took 5 wickets for 16 runs, the best figures of her T20 career, and was named Player of the Match. Kapp also took two wickets. India finished on 150 for 9. Amanjot Kaur was not out on 39, and captain Smriti Mandhana made 27.\n\nIt was India's first defeat on this tour. They had won all three one-day matches and the first T20 match.\n\nThe third and deciding match is at the same ground today, Wednesday, 30 December.",
            "hi": "मंगलवार को पोचेफ़स्ट्रूम में दूसरे महिला टी20 मैच में दक्षिण अफ़्रीका ने भारत को 29 रनों से हरा दिया। तीन मैचों की सीरीज़ अब 1-1 से बराबर है।\n\nभारत ने टॉस जीतकर पहले गेंदबाज़ी चुनी। दक्षिण अफ़्रीका ने 20 ओवर में 6 विकेट पर 179 रन बनाए। मारिज़ान कैप ने सिर्फ़ 39 गेंदों पर 71 रन बनाए।\n\nभारत को जीत के लिए 180 रन चाहिए थे, लेकिन पारी कभी रफ़्तार नहीं पकड़ पाई। क्लोई ट्रायन ने 16 रन देकर 5 विकेट लिए, जो उनके टी20 करियर का सबसे अच्छा प्रदर्शन है, और वे प्लेयर ऑफ़ द मैच बनीं। कैप ने भी दो विकेट लिए। भारत 9 विकेट पर 150 रन ही बना सका। अमनजोत कौर 39 रन बनाकर नाबाद रहीं, और कप्तान स्मृति मंधाना ने 27 रन बनाए।\n\nइस दौरे पर यह भारत की पहली हार है। भारत ने तीनों वनडे मैच और पहला टी20 मैच जीता था।\n\nतीसरा और निर्णायक मैच आज, बुधवार 30 दिसंबर को, इसी मैदान पर है।"
          },
          "points": {
            "en": [
              "South Africa beat India women by 29 runs; the series is 1-1",
              "Marizanne Kapp scored 71 from 39 balls",
              "Chloe Tryon took 5 wickets for 16 runs",
              "The deciding third match is today at Potchefstroom"
            ],
            "hi": [
              "दक्षिण अफ़्रीका ने भारतीय महिलाओं को 29 रनों से हराया; सीरीज़ 1-1",
              "मारिज़ान कैप ने 39 गेंदों पर 71 रन बनाए",
              "क्लोई ट्रायन ने 16 रन देकर 5 विकेट लिए",
              "निर्णायक तीसरा मैच आज पोचेफ़स्ट्रूम में है"
            ]
          },
          "source": {
            "name": "ESPN",
            "url": "https://www.espn.com/cricket/series/24559/report/1548869/south-africa-women-vs-india-women-2nd-t20i-24559"
          },
          "questions": [
            {
              "q": {
                "en": "By how many runs did South Africa win?",
                "hi": "दक्षिण अफ़्रीका कितने रनों से जीता?"
              },
              "options": {
                "en": [
                  "19",
                  "29",
                  "39"
                ],
                "hi": [
                  "19",
                  "29",
                  "39"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Who took 5 wickets for South Africa?",
                "hi": "दक्षिण अफ़्रीका के लिए 5 विकेट किसने लिए?"
              },
              "options": {
                "en": [
                  "Marizanne Kapp",
                  "Laura Wolvaardt",
                  "Chloe Tryon"
                ],
                "hi": [
                  "मारिज़ान कैप",
                  "लौरा वोल्वार्ट",
                  "क्लोई ट्रायन"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "How many runs did Marizanne Kapp score?",
                "hi": "मारिज़ान कैप ने कितने रन बनाए?"
              },
              "options": {
                "en": [
                  "71",
                  "51",
                  "39"
                ],
                "hi": [
                  "71",
                  "51",
                  "39"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2026-12-31-a",
          "unlock": "2026-12-31",
          "category": {
            "en": "National",
            "hi": "देश"
          },
          "icon": "🏛️",
          "title": {
            "en": "Parliament's winter session ends; government and Congress blame each other",
            "hi": "संसद का शीतकालीन सत्र समाप्त; सरकार और कांग्रेस ने एक-दूसरे पर आरोप लगाए"
          },
          "body": {
            "en": "Parliament's short winter session ended on Wednesday, 30 December, when both Houses were adjourned for an indefinite break. The session began on 21 December and had seven sittings.\n\nSeven government bills were passed by both Houses, including three bills changing GST rules and a bill amending the Railways Act. Speaker Om Birla said the Lok Sabha worked for more than 141% of its planned time. The Rajya Sabha's figure was about 119%.\n\nThe last days were taken up by a long debate on tribal communities. In the Lok Sabha it ran for over 12 and a half hours, until about 1 am.\n\nParliamentary Affairs Minister Kiren Rijiju said most Congress MPs had left before the Tribal Affairs Minister's reply, and accused the party of not respecting Parliament.\n\nCongress leader Pawan Khera said the opposition walked out of the Rajya Sabha because the government did not answer the demands of tribal people, or their questions about Manipur. Trinamool Congress MPs also walked out after their request for an urgent discussion was turned down.",
            "hi": "संसद का छोटा शीतकालीन सत्र बुधवार, 30 दिसंबर को समाप्त हो गया, जब दोनों सदनों को अनिश्चित काल के लिए स्थगित कर दिया गया। सत्र 21 दिसंबर को शुरू हुआ था और इसमें सात बैठकें हुईं।\n\nदोनों सदनों ने सरकार के सात विधेयक पारित किए, जिनमें GST नियम बदलने वाले तीन विधेयक और रेलवे कानून में संशोधन का विधेयक शामिल हैं। लोकसभा अध्यक्ष ओम बिरला ने कहा कि लोकसभा ने तय समय से 141% से भी ज़्यादा काम किया। राज्यसभा का आँकड़ा लगभग 119% रहा।\n\nआख़िरी दिनों में आदिवासी समुदायों पर लंबी बहस चली। लोकसभा में यह साढ़े बारह घंटे से ज़्यादा, लगभग रात 1 बजे तक चली।\n\nसंसदीय कार्य मंत्री किरेन रिजिजू ने कहा कि जनजातीय कार्य मंत्री के जवाब से पहले ही कांग्रेस के ज़्यादातर सांसद चले गए थे, और उन्होंने पार्टी पर संसद का सम्मान न करने का आरोप लगाया।\n\nकांग्रेस नेता पवन खेड़ा ने कहा कि विपक्ष ने राज्यसभा से बहिर्गमन इसलिए किया क्योंकि सरकार ने आदिवासियों की माँगों और मणिपुर पर उनके सवालों का जवाब नहीं दिया। तृणमूल कांग्रेस के सांसदों ने भी तत्काल चर्चा की उनकी माँग ठुकराए जाने के बाद बहिर्गमन किया।"
          },
          "keyPoints": {
            "en": [
              "Session ran 21–30 December, seven sittings",
              "Seven bills passed, including three on GST",
              "Lok Sabha productivity over 141%",
              "Government and Congress traded blame over tribal debate"
            ],
            "hi": [
              "सत्र 21 से 30 दिसंबर तक, सात बैठकें",
              "सात विधेयक पारित, इनमें तीन GST पर",
              "लोकसभा की उत्पादकता 141% से ज़्यादा",
              "आदिवासी बहस पर सरकार और कांग्रेस में आरोप-प्रत्यारोप"
            ]
          },
          "source": {
            "name": "Dainik Jagran English",
            "url": "https://english.dainikjagranmpcg.com/politics/rijiju-attacks-congress-over-walkout-during-tribal-debate/article-55420"
          },
          "questions": [
            {
              "q": {
                "en": "How many sittings did the winter session have?",
                "hi": "शीतकालीन सत्र में कितनी बैठकें हुईं?"
              },
              "options": {
                "en": [
                  "Seven",
                  "Ten",
                  "Fifteen"
                ],
                "hi": [
                  "सात",
                  "दस",
                  "पंद्रह"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "What productivity did Speaker Om Birla report for the Lok Sabha?",
                "hi": "ओम बिरला ने लोकसभा की उत्पादकता कितनी बताई?"
              },
              "options": {
                "en": [
                  "About 90%",
                  "More than 141%",
                  "Exactly 100%"
                ],
                "hi": [
                  "लगभग 90%",
                  "141% से ज़्यादा",
                  "ठीक 100%"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which Congress leader explained the Rajya Sabha walkout?",
                "hi": "राज्यसभा से बहिर्गमन की वजह किस कांग्रेस नेता ने बताई?"
              },
              "options": {
                "en": [
                  "Shashi Tharoor",
                  "Jairam Ramesh",
                  "Pawan Khera"
                ],
                "hi": [
                  "शशि थरूर",
                  "जयराम रमेश",
                  "पवन खेड़ा"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-31-b",
          "unlock": "2026-12-31",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📉",
          "title": {
            "en": "Sensex falls 636 points; rupee weakens to 93.67",
            "hi": "सेंसेक्स 636 अंक गिरा; रुपया कमज़ोर होकर 93.67 पर"
          },
          "body": {
            "en": "Share prices fell on Wednesday, 30 December, after a good start to the day.\n\nIn early trading, both the Sensex and the Nifty rose by almost 1%, as the price of crude oil dropped. But by midday the gains had gone, and selling took over.\n\nThe Sensex closed 636 points lower, at 81,546. The Nifty fell 196 points to 25,079. Both were down by about 0.8%.\n\nBanks, finance companies and metal companies fell the most. The share price of the BSE, which runs the stock exchange, dropped nearly 5%. Bajaj Finserv and Tata Steel also fell. Shares of property companies did better, and Trent and TCS were among the few that rose.\n\nTrading was thin, as many investors are away for the year-end holidays.\n\nThe rupee also became a little weaker, closing at 93.67 to the US dollar.\n\nWith one trading day left in 2026, the Sensex is down about 4% for the year.",
            "hi": "बुधवार, 30 दिसंबर को अच्छी शुरुआत के बाद शेयरों के दाम गिर गए।\n\nशुरुआती कारोबार में कच्चे तेल के दाम घटने से सेंसेक्स और निफ़्टी दोनों लगभग 1% चढ़ गए थे। लेकिन दोपहर तक यह बढ़त ख़त्म हो गई और बिकवाली हावी हो गई।\n\nसेंसेक्स 636 अंक गिरकर 81,546 पर बंद हुआ। निफ़्टी 196 अंक गिरकर 25,079 पर रहा। दोनों में लगभग 0.8% की गिरावट आई।\n\nसबसे ज़्यादा गिरावट बैंकों, वित्त कंपनियों और धातु कंपनियों में रही। शेयर बाज़ार चलाने वाली BSE का शेयर लगभग 5% गिरा। बजाज फ़िनसर्व और टाटा स्टील भी गिरे। प्रॉपर्टी कंपनियों के शेयरों ने बेहतर प्रदर्शन किया, और ट्रेंट व TCS उन कुछ शेयरों में थे जो चढ़े।\n\nकारोबार कम रहा, क्योंकि साल के आख़िर की छुट्टियों में कई निवेशक बाहर हैं।\n\nरुपया भी थोड़ा कमज़ोर होकर एक अमेरिकी डॉलर के मुक़ाबले 93.67 पर बंद हुआ।\n\n2026 में कारोबार का एक दिन बचा है, और इस साल सेंसेक्स लगभग 4% नीचे है।"
          },
          "keyPoints": {
            "en": [
              "Sensex down 636 points to 81,546",
              "Nifty down 196 points to 25,079",
              "Banks, finance and metal shares fell most",
              "Rupee at 93.67 to the dollar"
            ],
            "hi": [
              "सेंसेक्स 636 अंक गिरकर 81,546 पर",
              "निफ़्टी 196 अंक गिरकर 25,079 पर",
              "बैंक, वित्त और धातु शेयर सबसे ज़्यादा गिरे",
              "रुपया डॉलर के मुक़ाबले 93.67 पर"
            ]
          },
          "source": {
            "name": "HDFC Sky",
            "url": "https://hdfcsky.com/news/market-close-report-today-december-30-2026-sensex-nifty-plunge-as-oil-fails-to-inspire-initial-gains"
          },
          "questions": [
            {
              "q": {
                "en": "By how many points did the Sensex fall?",
                "hi": "सेंसेक्स कितने अंक गिरा?"
              },
              "options": {
                "en": [
                  "196",
                  "636",
                  "1,036"
                ],
                "hi": [
                  "196",
                  "636",
                  "1,036"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "What happened in early trading?",
                "hi": "शुरुआती कारोबार में क्या हुआ?"
              },
              "options": {
                "en": [
                  "Shares rose as oil got cheaper",
                  "Trading was stopped",
                  "Shares fell sharply"
                ],
                "hi": [
                  "तेल सस्ता होने से शेयर चढ़े",
                  "कारोबार रोक दिया गया",
                  "शेयर तेज़ी से गिरे"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Where did the rupee close against the dollar?",
                "hi": "डॉलर के मुक़ाबले रुपया कहाँ बंद हुआ?"
              },
              "options": {
                "en": [
                  "91.20",
                  "92.78",
                  "93.67"
                ],
                "hi": [
                  "91.20",
                  "92.78",
                  "93.67"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-31-c",
          "unlock": "2026-12-31",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🧹",
          "title": {
            "en": "Ambala council workers protest with brooms held upside down",
            "hi": "अंबाला में नगर परिषद कर्मियों ने उल्टी झाड़ू लेकर प्रदर्शन किया"
          },
          "body": {
            "en": "Workers of the Ambala Sadar municipal council marched through the main markets of Ambala on Wednesday, 30 December, carrying their brooms upside down as a sign of protest. It was the second day in a row of their protest.\n\nThe protest was called by the Haryana municipal employees' union, the Nagar Palika Karmchari Sangh.\n\nThe workers say the state government broke its word. Union leaders said that in an agreement on 11 September, the government promised to make temporary workers permanent within 45 days. Now 110 days have passed, and they say the process has not even started.\n\nThey also said that the two sides had agreed on dozens of other demands, but the official orders for them have still not been issued.\n\nThe union has warned that if the agreement is not put in place in time, workers will hold a hunger strike in turns on 5 and 6 January.",
            "hi": "अंबाला सदर नगर परिषद के कर्मचारियों ने बुधवार, 30 दिसंबर को विरोध जताने के लिए झाड़ू उल्टी पकड़कर अंबाला के मुख्य बाज़ारों में मार्च किया। यह उनके प्रदर्शन का लगातार दूसरा दिन था।\n\nयह प्रदर्शन हरियाणा के नगर निकाय कर्मचारियों के संगठन, नगर पालिका कर्मचारी संघ, के आह्वान पर हुआ।\n\nकर्मचारियों का कहना है कि राज्य सरकार ने अपना वादा तोड़ा है। संघ के नेताओं ने कहा कि 11 सितंबर के समझौते में सरकार ने 45 दिनों में कच्चे कर्मचारियों को पक्का करने का वादा किया था। अब 110 दिन बीत चुके हैं, और उनके अनुसार यह प्रक्रिया शुरू भी नहीं हुई है।\n\nउन्होंने यह भी कहा कि दोनों पक्षों में दर्जनों दूसरी माँगों पर भी सहमति बनी थी, लेकिन उनके सरकारी आदेश अब तक जारी नहीं हुए हैं।\n\nसंघ ने चेतावनी दी है कि अगर समय पर समझौता लागू नहीं हुआ, तो कर्मचारी 5 और 6 जनवरी को क्रमिक भूख हड़ताल करेंगे।"
          },
          "keyPoints": {
            "en": [
              "Ambala Sadar council workers protest for a second day",
              "Brooms carried upside down",
              "Promise to make temporary workers permanent not kept, they say",
              "Hunger strike warned for 5–6 January"
            ],
            "hi": [
              "अंबाला सदर नगर परिषद कर्मियों का दूसरे दिन प्रदर्शन",
              "झाड़ू उल्टी पकड़कर विरोध",
              "कच्चे कर्मचारियों को पक्का करने का वादा पूरा नहीं हुआ, उनका कहना",
              "5–6 जनवरी को भूख हड़ताल की चेतावनी"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/video/haryana/ambala/video-in-ambala-municipal-council-employees-staged-a-protest-against-the-breach-of-promises-by-holding-their-brooms-upside-down-2026-12-30"
          },
          "questions": [
            {
              "q": {
                "en": "How did the workers carry their brooms?",
                "hi": "कर्मचारियों ने झाड़ू कैसे पकड़ी?"
              },
              "options": {
                "en": [
                  "On their shoulders",
                  "Upside down",
                  "Tied together"
                ],
                "hi": [
                  "कंधों पर",
                  "उल्टी",
                  "एक साथ बाँधकर"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Within how many days was the government to make temporary workers permanent?",
                "hi": "सरकार को कितने दिनों में कच्चे कर्मचारियों को पक्का करना था?"
              },
              "options": {
                "en": [
                  "45 days",
                  "90 days",
                  "110 days"
                ],
                "hi": [
                  "45 दिन",
                  "90 दिन",
                  "110 दिन"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "When have the workers warned of a hunger strike?",
                "hi": "कर्मचारियों ने भूख हड़ताल की चेतावनी किस तारीख़ के लिए दी है?"
              },
              "options": {
                "en": [
                  "1 and 2 January",
                  "26 January",
                  "5 and 6 January"
                ],
                "hi": [
                  "1 और 2 जनवरी",
                  "26 जनवरी",
                  "5 और 6 जनवरी"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2026-12-31-d",
          "unlock": "2026-12-31",
          "category": {
            "en": "Sport",
            "hi": "खेल"
          },
          "icon": "🏏",
          "title": {
            "en": "South Africa beat India women by 7 wickets to win the T20 series 2-1",
            "hi": "दक्षिण अफ़्रीका ने भारतीय महिला टीम को 7 विकेट से हराकर T20 सीरीज़ 2-1 से जीती"
          },
          "body": {
            "en": "India's women's cricket team lost the final T20 match against South Africa in Potchefstroom, and with it the three-match series, 2-1.\n\nIndia had won the first match, and South Africa the second, so this game decided the series.\n\nIndia batted first and made only 134 runs for 7 wickets in their 20 overs. Captain Smriti Mandhana scored the most, 37 runs off 28 balls. Deepti Sharma made 29. South African bowler Tumi Sekhukhune took 4 wickets for just 20 runs.\n\nSouth Africa reached the target easily, scoring 136 for 3 with 16 balls left. Sune Luus made 66 not out, and captain Laura Wolvaardt scored 54. Deepti Sharma took two wickets for India.\n\nThe loss ends India's year on a sad note. Earlier on this tour, India had beaten South Africa 3-0 in the one-day series.",
            "hi": "भारतीय महिला क्रिकेट टीम पोचेफ़स्ट्रूम में दक्षिण अफ़्रीका के ख़िलाफ़ आख़िरी T20 मैच हार गई, और इसके साथ तीन मैचों की सीरीज़ भी 2-1 से गँवा दी।\n\nपहला मैच भारत ने जीता था और दूसरा दक्षिण अफ़्रीका ने, इसलिए इसी मैच से सीरीज़ का फ़ैसला होना था।\n\nभारत ने पहले बल्लेबाज़ी की और 20 ओवर में 7 विकेट पर सिर्फ़ 134 रन बनाए। कप्तान स्मृति मंधाना ने सबसे ज़्यादा 28 गेंदों पर 37 रन बनाए। दीप्ति शर्मा ने 29 रन जोड़े। दक्षिण अफ़्रीका की गेंदबाज़ तुमी सेखुखुने ने सिर्फ़ 20 रन देकर 4 विकेट लिए।\n\nदक्षिण अफ़्रीका ने आसानी से लक्ष्य हासिल किया और 16 गेंद बाक़ी रहते 3 विकेट पर 136 रन बना लिए। सून लूस 66 रन बनाकर नाबाद रहीं, और कप्तान लौरा वोल्वार्ट ने 54 रन बनाए। भारत के लिए दीप्ति शर्मा ने दो विकेट लिए।\n\nइस हार से भारत का साल निराशा के साथ ख़त्म हुआ। इसी दौरे पर पहले भारत ने वनडे सीरीज़ में दक्षिण अफ़्रीका को 3-0 से हराया था।"
          },
          "keyPoints": {
            "en": [
              "South Africa won by 7 wickets, series 2-1",
              "India made 134 for 7; Mandhana top-scored with 37",
              "Sekhukhune took 4 for 20",
              "Luus 66 not out, Wolvaardt 54"
            ],
            "hi": [
              "दक्षिण अफ़्रीका 7 विकेट से जीता, सीरीज़ 2-1",
              "भारत ने 7 विकेट पर 134 बनाए; मंधाना के सबसे ज़्यादा 37",
              "सेखुखुने ने 20 रन देकर 4 विकेट लिए",
              "लूस नाबाद 66, वोल्वार्ट 54"
            ]
          },
          "source": {
            "name": "The Tribune (ANI)",
            "url": "https://www.tribuneindia.com/news/india-vs-south-africa/3rd-t20i-south-africa-women-clinch-t20i-series-2-1-with-7-wicket-victory-over-india"
          },
          "questions": [
            {
              "q": {
                "en": "How many runs did India score?",
                "hi": "भारत ने कितने रन बनाए?"
              },
              "options": {
                "en": [
                  "134",
                  "156",
                  "178"
                ],
                "hi": [
                  "134",
                  "156",
                  "178"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Who scored 66 not out for South Africa?",
                "hi": "दक्षिण अफ़्रीका के लिए नाबाद 66 रन किसने बनाए?"
              },
              "options": {
                "en": [
                  "Laura Wolvaardt",
                  "Chloe Tryon",
                  "Sune Luus"
                ],
                "hi": [
                  "लौरा वोल्वार्ट",
                  "क्लोई ट्रायन",
                  "सून लूस"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "What was the final T20 series score?",
                "hi": "T20 सीरीज़ का अंतिम नतीजा क्या रहा?"
              },
              "options": {
                "en": [
                  "3-0 to India",
                  "2-1 to South Africa",
                  "1-1 draw"
                ],
                "hi": [
                  "भारत 3-0 से जीता",
                  "दक्षिण अफ़्रीका 2-1 से जीता",
                  "1-1 बराबर"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2026-12-31-e",
          "unlock": "2026-12-31",
          "category": {
            "en": "Festivals",
            "hi": "त्योहार"
          },
          "icon": "🎆",
          "title": {
            "en": "Goodbye 2026: cities get ready for New Year's Eve tonight",
            "hi": "अलविदा 2026: आज रात नए साल के स्वागत के लिए शहर तैयार"
          },
          "body": {
            "en": "Today, 31 December, is the last day of 2026, and cities across India are getting ready to welcome 2027 tonight.\n\nPolice have made big plans to keep the celebrations safe.\n\nIn Bengaluru, more than 20,000 police staff will be on duty. MG Road and Brigade Road will be closed to vehicles from 8 pm to 2 am, and the Metro will run until 3 am.\n\nIn Chennai, about 19,000 police staff will be out. Celebrations at hotels and clubs must end by 1 am, and people may not go onto the beaches or into the sea tonight.\n\nIn Kolkata, about 4,500 police will be on duty, more than half of them around the famous Park Street.\n\nIn Delhi, police have set up about 45 flying squads and double barricades at Connaught Place. They will also check for drunk driving.\n\nWherever you are, a happy and healthy New Year!",
            "hi": "आज, 31 दिसंबर, 2026 का आख़िरी दिन है, और देश भर के शहर आज रात 2027 के स्वागत की तैयारी में हैं।\n\nजश्न को सुरक्षित रखने के लिए पुलिस ने बड़ी तैयारी की है।\n\nबेंगलुरु में 20,000 से ज़्यादा पुलिसकर्मी ड्यूटी पर रहेंगे। MG रोड और ब्रिगेड रोड रात 8 बजे से 2 बजे तक गाड़ियों के लिए बंद रहेंगी, और मेट्रो रात 3 बजे तक चलेगी।\n\nचेन्नई में लगभग 19,000 पुलिसकर्मी तैनात रहेंगे। होटलों और क्लबों में जश्न रात 1 बजे तक ख़त्म करना होगा, और आज रात लोग समुद्र तटों पर या समुद्र में नहीं जा सकेंगे।\n\nकोलकाता में लगभग 4,500 पुलिसकर्मी ड्यूटी पर रहेंगे, जिनमें आधे से ज़्यादा मशहूर पार्क स्ट्रीट के आसपास होंगे।\n\nदिल्ली में पुलिस ने लगभग 45 उड़न दस्ते बनाए हैं और कनॉट प्लेस पर दोहरी बैरिकेडिंग की है। शराब पीकर गाड़ी चलाने वालों की जाँच भी होगी।\n\nआप जहाँ भी हों, नया साल आपके लिए सुख और सेहत लेकर आए!"
          },
          "keyPoints": {
            "en": [
              "Today is the last day of 2026",
              "Bengaluru: 20,000+ police, Metro till 3 am",
              "Chennai: beaches closed tonight, parties end by 1 am",
              "Delhi: 45 flying squads, drunk-driving checks"
            ],
            "hi": [
              "आज 2026 का आख़िरी दिन",
              "बेंगलुरु: 20,000+ पुलिसकर्मी, मेट्रो रात 3 बजे तक",
              "चेन्नई: आज रात समुद्र तट बंद, जश्न 1 बजे तक",
              "दिल्ली: 45 उड़न दस्ते, शराब पीकर गाड़ी चलाने की जाँच"
            ]
          },
          "source": {
            "name": "Free Press Journal",
            "url": "https://www.freepressjournal.in/india/new-year-2027-delhi-mumbai-bengaluru-chennai-kolkata-announce-restrictions-check-whats-allowed"
          },
          "questions": [
            {
              "q": {
                "en": "Until what time will Bengaluru's Metro run tonight?",
                "hi": "आज रात बेंगलुरु की मेट्रो कब तक चलेगी?"
              },
              "options": {
                "en": [
                  "Midnight",
                  "1 am",
                  "3 am"
                ],
                "hi": [
                  "आधी रात",
                  "रात 1 बजे",
                  "रात 3 बजे"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Which city has closed its beaches for tonight?",
                "hi": "किस शहर ने आज रात के लिए समुद्र तट बंद किए हैं?"
              },
              "options": {
                "en": [
                  "Chennai",
                  "Kolkata",
                  "Delhi"
                ],
                "hi": [
                  "चेन्नई",
                  "कोलकाता",
                  "दिल्ली"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which famous Kolkata street gets more than half the city's police tonight?",
                "hi": "आज रात कोलकाता की किस मशहूर सड़क के आसपास आधी से ज़्यादा पुलिस रहेगी?"
              },
              "options": {
                "en": [
                  "MG Road",
                  "Park Street",
                  "Marine Drive"
                ],
                "hi": [
                  "MG रोड",
                  "पार्क स्ट्रीट",
                  "मरीन ड्राइव"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2027-01-01-a",
          "unlock": "2027-01-01",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🗺️",
          "title": {
            "en": "New commission starts redrawing seats for women's quota; opposition questions its fairness",
            "hi": "महिला आरक्षण के लिए सीटें दोबारा तय करने वाला नया आयोग शुरू; विपक्ष ने निष्पक्षता पर सवाल उठाए"
          },
          "body": {
            "en": "A new Delimitation Commission has started work. It will redraw the boundaries of Lok Sabha and state assembly seats so that one-third of seats can be reserved for women in elections after 2029.\n\nThe government issued the notification late on Wednesday, after Parliament's session ended. The chairman, retired Supreme Court judge Satish Chandra Sharma, took charge on Thursday. Chief Election Commissioner Gyanesh Kumar is a member. The commission has two years, and the new boundaries will be based on the 2011 Census. It will publish draft proposals and hold public hearings before giving final orders.\n\nOpposition parties questioned whether the panel will be fair. Congress leader Rahul Gandhi alleged the result had been decided in advance to help the BJP. The CPI(M), Trinamool Congress and CPI also objected, pointing out that Justice Sharma's son is a lawyer for the Election Commission. The CPI(M) asked for the notification to be withdrawn.\n\nBJP spokesperson Pradeep Bhandari rejected the charges. He said the Chief Election Commissioner has been a member of such commissions since 1952, including under Congress governments.",
            "hi": "नया परिसीमन आयोग काम पर लग गया है। यह लोकसभा और विधानसभा सीटों की सीमाएँ दोबारा तय करेगा, ताकि 2029 के बाद के चुनावों में एक-तिहाई सीटें महिलाओं के लिए आरक्षित की जा सकें।\n\nसरकार ने संसद सत्र खत्म होने के बाद बुधवार देर रात इसकी अधिसूचना जारी की। आयोग के अध्यक्ष, सुप्रीम कोर्ट के सेवानिवृत्त न्यायाधीश सतीश चंद्र शर्मा ने गुरुवार को कार्यभार संभाला। मुख्य चुनाव आयुक्त ज्ञानेश कुमार इसके सदस्य हैं। आयोग के पास दो साल हैं, और नई सीमाएँ 2011 की जनगणना के आधार पर बनेंगी। अंतिम आदेश से पहले आयोग मसौदा प्रस्ताव जारी करेगा और जन सुनवाई करेगा।\n\nविपक्षी दलों ने सवाल उठाया कि क्या आयोग निष्पक्ष रहेगा। कांग्रेस नेता राहुल गांधी ने आरोप लगाया कि नतीजा भाजपा की मदद के लिए पहले से तय है। माकपा, तृणमूल कांग्रेस और भाकपा ने भी आपत्ति जताई और कहा कि न्यायमूर्ति शर्मा के बेटे चुनाव आयोग के वकील हैं। माकपा ने अधिसूचना वापस लेने की माँग की।\n\nभाजपा प्रवक्ता प्रदीप भंडारी ने आरोपों को खारिज किया। उन्होंने कहा कि मुख्य चुनाव आयुक्त 1952 से ऐसे आयोगों के सदस्य रहे हैं, कांग्रेस सरकारों के समय भी।"
          },
          "keyPoints": {
            "en": [
              "Commission will redraw seats so one-third can be reserved for women",
              "Chaired by retired judge Satish Chandra Sharma; two-year term",
              "Boundaries to be based on the 2011 Census",
              "Opposition doubts its fairness; BJP says it follows long practice"
            ],
            "hi": [
              "आयोग सीटें दोबारा तय करेगा ताकि एक-तिहाई महिलाओं के लिए आरक्षित हों",
              "अध्यक्ष सेवानिवृत्त न्यायाधीश सतीश चंद्र शर्मा; कार्यकाल दो साल",
              "सीमाएँ 2011 की जनगणना के आधार पर",
              "विपक्ष को निष्पक्षता पर शक; भाजपा ने कहा, पुरानी परंपरा के अनुसार"
            ]
          },
          "source": {
            "name": "Millennium Post",
            "url": "https://millenniumpost.in/big-stories/oppn-questions-delimitation-panel-members-impartiality-689137"
          },
          "questions": [
            {
              "q": {
                "en": "How long does the Delimitation Commission have to finish its work?",
                "hi": "परिसीमन आयोग के पास अपना काम पूरा करने के लिए कितना समय है?"
              },
              "options": {
                "en": [
                  "Two years",
                  "Six months",
                  "Five years"
                ],
                "hi": [
                  "दो साल",
                  "छह महीने",
                  "पाँच साल"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which census will the new seat boundaries be based on?",
                "hi": "नई सीटों की सीमाएँ किस जनगणना के आधार पर बनेंगी?"
              },
              "options": {
                "en": [
                  "2001",
                  "2011",
                  "2021"
                ],
                "hi": [
                  "2001",
                  "2011",
                  "2021"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Who is the chairman of the new commission?",
                "hi": "नए आयोग के अध्यक्ष कौन हैं?"
              },
              "options": {
                "en": [
                  "Gyanesh Kumar",
                  "Om Birla",
                  "Satish Chandra Sharma"
                ],
                "hi": [
                  "ज्ञानेश कुमार",
                  "ओम बिरला",
                  "सतीश चंद्र शर्मा"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2027-01-01-b",
          "unlock": "2027-01-01",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "📈",
          "title": {
            "en": "Sensex jumps 703 points on the last day, but 2026 ends in a loss",
            "hi": "आख़िरी दिन सेंसेक्स 703 अंक उछला, पर 2026 घाटे में खत्म"
          },
          "body": {
            "en": "Indian share markets ended 2026 on a good day, but the year as a whole was a losing one.\n\nOn Thursday, 31 December, the Sensex rose 703 points, or 0.86%, to close at 82,249. The Nifty gained 231 points to 25,310. Metal, car and bank shares led the rise, and Hindalco was the Nifty's top gainer. Shares of medicine companies fell.\n\nEven with this gain, both indices lost more than 3% over 2026. This ends a run of ten years in a row in which the markets finished the year higher.\n\nThe rupee also had a better last day. It gained 26 paise to close at 93.45 to the US dollar. But it fell about 4% during the year, its ninth yearly fall in a row. In 2026 it slid from around 89 to nearly 97 before recovering.\n\nExperts blamed foreign investors taking money out, high imports and costly crude oil for the year's weakness. They said steps taken by the RBI helped the rupee recover late in the year.",
            "hi": "भारतीय शेयर बाज़ारों ने 2026 को एक अच्छे दिन के साथ विदा किया, लेकिन पूरा साल घाटे का रहा।\n\nगुरुवार, 31 दिसंबर को सेंसेक्स 703 अंक यानी 0.86% चढ़कर 82,249 पर बंद हुआ। निफ्टी 231 अंक बढ़कर 25,310 पर पहुँचा। धातु, गाड़ियों और बैंकों के शेयरों ने तेज़ी की अगुवाई की, और हिंडाल्को निफ्टी में सबसे ज़्यादा चढ़ा। दवा कंपनियों के शेयर गिरे।\n\nइस बढ़त के बावजूद दोनों सूचकांक 2026 में 3% से ज़्यादा नीचे रहे। इससे वह सिलसिला टूट गया जिसमें बाज़ार लगातार दस साल तक साल के अंत में ऊपर रहे थे।\n\nरुपये के लिए भी आख़िरी दिन बेहतर रहा। वह 26 पैसे मज़बूत होकर डॉलर के मुकाबले 93.45 पर बंद हुआ। लेकिन साल भर में वह करीब 4% गिरा, जो लगातार नौवीं सालाना गिरावट है। 2026 में रुपया लगभग 89 से फिसलकर करीब 97 तक गया, फिर कुछ सँभला।\n\nविशेषज्ञों ने साल की कमज़ोरी के लिए विदेशी निवेशकों के पैसा निकालने, ज़्यादा आयात और महँगे कच्चे तेल को ज़िम्मेदार बताया। उनके मुताबिक़ RBI के कदमों से साल के आख़िर में रुपया सँभला।"
          },
          "keyPoints": {
            "en": [
              "Sensex up 703 points to 82,249; Nifty at 25,310",
              "Both indices fell more than 3% in 2026, ending a ten-year winning run",
              "Rupee closed at 93.45 to the dollar, down about 4% for the year",
              "Foreign selling, imports and costly oil blamed"
            ],
            "hi": [
              "सेंसेक्स 703 अंक चढ़कर 82,249 पर; निफ्टी 25,310 पर",
              "दोनों सूचकांक 2026 में 3% से ज़्यादा गिरे, दस साल की बढ़त का सिलसिला टूटा",
              "रुपया डॉलर के मुकाबले 93.45 पर, साल में करीब 4% कमज़ोर",
              "विदेशी बिकवाली, आयात और महँगा तेल वजह बताए गए"
            ]
          },
          "source": {
            "name": "Kotak Neo",
            "url": "https://www.kotakneo.com/news/market-news/closing-bell-31-december-2026-sensex-jumps-703-points-and-nifty-50-crosses-25300-as-market-ends-2026-on-a-strong-note/"
          },
          "questions": [
            {
              "q": {
                "en": "By how many points did the Sensex rise on 31 December?",
                "hi": "31 दिसंबर को सेंसेक्स कितने अंक चढ़ा?"
              },
              "options": {
                "en": [
                  "About 300",
                  "About 703",
                  "About 1,200"
                ],
                "hi": [
                  "लगभग 300",
                  "लगभग 703",
                  "लगभग 1,200"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "How did the share markets do over the whole of 2026?",
                "hi": "पूरे 2026 में शेयर बाज़ारों का हाल कैसा रहा?"
              },
              "options": {
                "en": [
                  "They rose 10%",
                  "They stayed the same",
                  "They fell more than 3%"
                ],
                "hi": [
                  "10% चढ़े",
                  "जस के तस रहे",
                  "3% से ज़्यादा गिरे"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "At what level did the rupee close against the dollar?",
                "hi": "रुपया डॉलर के मुकाबले किस स्तर पर बंद हुआ?"
              },
              "options": {
                "en": [
                  "93.45",
                  "89.00",
                  "97.00"
                ],
                "hi": [
                  "93.45",
                  "89.00",
                  "97.00"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2027-01-01-c",
          "unlock": "2027-01-01",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🚰",
          "title": {
            "en": "Clean RO drinking water coming to Ambala's 778 government schools",
            "hi": "अंबाला के 778 सरकारी स्कूलों में जल्द मिलेगा RO का साफ़ पानी"
          },
          "body": {
            "en": "Children in government schools in Ambala district will soon get clean, RO-filtered drinking water.\n\nHaryana's Director of School Education has written to all district education officers, asking them to make sure schools have safe drinking water. The letter, dated 29 December, follows a high-level meeting chaired by the Chief Minister.\n\nUnder the order, the water in schools must be tested to check that it is not polluted. RO machines will be installed, and damaged water sources will be repaired.\n\nAmbala district has 778 government schools across six education blocks. Ambala City block has the most, 186, followed by Naraingarh with 138 and Barara with 125. Ambala Cantt block has 120 schools.\n\nDistrict Education Officer Sudhir Kalda said a list is being made of schools that have too little water or water of poor quality. Officials will work with the district administration so that these schools get purified water soon.",
            "hi": "अंबाला ज़िले के सरकारी स्कूलों के बच्चों को जल्द ही RO से साफ़ किया गया पीने का पानी मिलेगा।\n\nहरियाणा के स्कूल शिक्षा निदेशक ने सभी ज़िला शिक्षा अधिकारियों को पत्र लिखकर कहा है कि स्कूलों में पीने का सुरक्षित पानी पक्का किया जाए। 29 दिसंबर का यह पत्र मुख्यमंत्री की अध्यक्षता में हुई एक उच्च स्तरीय बैठक के बाद आया है।\n\nआदेश के तहत स्कूलों के पानी की जाँच होगी कि वह दूषित तो नहीं है। RO मशीनें लगाई जाएँगी और खराब जल स्रोतों की मरम्मत होगी।\n\nअंबाला ज़िले में छह शिक्षा खंडों में 778 सरकारी स्कूल हैं। सबसे ज़्यादा 186 स्कूल अंबाला शहर खंड में हैं, फिर नारायणगढ़ में 138 और बराड़ा में 125। अंबाला छावनी खंड में 120 स्कूल हैं।\n\nज़िला शिक्षा अधिकारी सुधीर कालड़ा ने बताया कि उन स्कूलों की सूची बनाई जा रही है जहाँ पानी कम है या उसकी गुणवत्ता खराब है। अधिकारी ज़िला प्रशासन के साथ मिलकर काम करेंगे ताकि इन स्कूलों को जल्द साफ़ पानी मिले।"
          },
          "keyPoints": {
            "en": [
              "State order to provide RO drinking water in government schools",
              "School water to be tested; damaged sources repaired",
              "Ambala district has 778 government schools in six blocks",
              "List of schools with water problems being prepared"
            ],
            "hi": [
              "सरकारी स्कूलों में RO का पानी देने का राज्य का आदेश",
              "स्कूलों के पानी की जाँच होगी; खराब स्रोत ठीक होंगे",
              "अंबाला ज़िले में छह खंडों में 778 सरकारी स्कूल",
              "पानी की दिक्कत वाले स्कूलों की सूची बन रही है"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/children-in-government-schools-will-soon-have-access-to-ro-purified-water-ambala-news-c-36-1-amb1001-174856-2027-01-01"
          },
          "questions": [
            {
              "q": {
                "en": "How many government schools are there in Ambala district?",
                "hi": "अंबाला ज़िले में कितने सरकारी स्कूल हैं?"
              },
              "options": {
                "en": [
                  "186",
                  "778",
                  "1,200"
                ],
                "hi": [
                  "186",
                  "778",
                  "1,200"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which education block has the most schools?",
                "hi": "किस शिक्षा खंड में सबसे ज़्यादा स्कूल हैं?"
              },
              "options": {
                "en": [
                  "Barara",
                  "Naraingarh",
                  "Ambala City"
                ],
                "hi": [
                  "बराड़ा",
                  "नारायणगढ़",
                  "अंबाला शहर"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Who chaired the meeting that led to the order?",
                "hi": "जिस बैठक के बाद यह आदेश आया, उसकी अध्यक्षता किसने की?"
              },
              "options": {
                "en": [
                  "The Chief Minister",
                  "The Prime Minister",
                  "The Governor"
                ],
                "hi": [
                  "मुख्यमंत्री",
                  "प्रधानमंत्री",
                  "राज्यपाल"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2027-01-01-d",
          "unlock": "2027-01-01",
          "category": {
            "en": "Cricket",
            "hi": "क्रिकेट"
          },
          "icon": "🏏",
          "title": {
            "en": "Zimbabwe arrive for first series in India since 2002; first ODI on Sunday",
            "hi": "2002 के बाद भारत में पहली सीरीज़ के लिए ज़िम्बाब्वे पहुँचा; पहला वनडे रविवार को"
          },
          "body": {
            "en": "Zimbabwe's cricket team has arrived in Kolkata for a three-match one-day series against India. It is Zimbabwe's first visit to India for a series of its own since 2002.\n\nThe first match is on Sunday, 3 January, at Eden Gardens in Kolkata. The second is in Hyderabad on 6 January, and the third at Mumbai's Wankhede Stadium on 9 January. All three start at 2 pm.\n\nShreyas Iyer will captain India, with Ishan Kishan as vice-captain and wicketkeeper. Senior batters Virat Kohli and Rohit Sharma are in the squad, along with spinner Kuldeep Yadav and fast bowler Mohammed Siraj.\n\nZimbabwe are led by all-rounder Sikandar Raza. He said playing in Indian conditions is important for his team's growth, and that he is excited about the tour.\n\nZimbabwe had mixed results recently in the UAE against Afghanistan: they won a Test series but lost all three T20 matches. India start as favourites after recent wins over New Zealand and Sri Lanka.",
            "hi": "ज़िम्बाब्वे की क्रिकेट टीम भारत के खिलाफ़ तीन मैचों की वनडे सीरीज़ के लिए कोलकाता पहुँच गई है। 2002 के बाद यह पहली बार है जब ज़िम्बाब्वे अपनी अलग सीरीज़ खेलने भारत आया है।\n\nपहला मैच रविवार, 3 जनवरी को कोलकाता के ईडन गार्डन्स में होगा। दूसरा 6 जनवरी को हैदराबाद में और तीसरा 9 जनवरी को मुंबई के वानखेड़े स्टेडियम में होगा। तीनों मैच दोपहर 2 बजे शुरू होंगे।\n\nश्रेयस अय्यर भारत की कप्तानी करेंगे, और ईशान किशन उपकप्तान व विकेटकीपर होंगे। टीम में वरिष्ठ बल्लेबाज़ विराट कोहली और रोहित शर्मा के साथ स्पिनर कुलदीप यादव और तेज़ गेंदबाज़ मोहम्मद सिराज भी हैं।\n\nज़िम्बाब्वे की कप्तानी ऑलराउंडर सिकंदर रज़ा कर रहे हैं। उन्होंने कहा कि भारतीय परिस्थितियों में खेलना उनकी टीम की तरक्की के लिए अहम है, और वे इस दौरे को लेकर उत्साहित हैं।\n\nहाल में UAE में अफ़ग़ानिस्तान के खिलाफ़ ज़िम्बाब्वे के नतीजे मिले-जुले रहे: उसने टेस्ट सीरीज़ जीती, लेकिन तीनों T20 मैच हार गया। न्यूज़ीलैंड और श्रीलंका पर हाल की जीतों के बाद भारत को जीत का दावेदार माना जा रहा है।"
          },
          "keyPoints": {
            "en": [
              "Three ODIs: Kolkata 3 Jan, Hyderabad 6 Jan, Mumbai 9 Jan",
              "Zimbabwe's first series in India since 2002",
              "Shreyas Iyer captains India; Kohli and Rohit in the squad",
              "Sikandar Raza leads Zimbabwe"
            ],
            "hi": [
              "तीन वनडे: कोलकाता 3 जनवरी, हैदराबाद 6 जनवरी, मुंबई 9 जनवरी",
              "2002 के बाद भारत में ज़िम्बाब्वे की पहली सीरीज़",
              "श्रेयस अय्यर भारत के कप्तान; कोहली और रोहित टीम में",
              "सिकंदर रज़ा ज़िम्बाब्वे के कप्तान"
            ]
          },
          "source": {
            "name": "DD India",
            "url": "https://ddindia.co.in/2026/12/zimbabwe-cricket-team-arrives-for-odi-series-against-india/"
          },
          "questions": [
            {
              "q": {
                "en": "Where will the first match be played?",
                "hi": "पहला मैच कहाँ खेला जाएगा?"
              },
              "options": {
                "en": [
                  "Wankhede Stadium, Mumbai",
                  "Hyderabad",
                  "Eden Gardens, Kolkata"
                ],
                "hi": [
                  "वानखेड़े स्टेडियम, मुंबई",
                  "हैदराबाद",
                  "ईडन गार्डन्स, कोलकाता"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Who will captain India in this series?",
                "hi": "इस सीरीज़ में भारत की कप्तानी कौन करेगा?"
              },
              "options": {
                "en": [
                  "Shreyas Iyer",
                  "Virat Kohli",
                  "Shubman Gill"
                ],
                "hi": [
                  "श्रेयस अय्यर",
                  "विराट कोहली",
                  "शुभमन गिल"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Who leads the Zimbabwe team?",
                "hi": "ज़िम्बाब्वे की टीम का कप्तान कौन है?"
              },
              "options": {
                "en": [
                  "Brendan Taylor",
                  "Sikandar Raza",
                  "Ryan Burl"
                ],
                "hi": [
                  "ब्रेंडन टेलर",
                  "सिकंदर रज़ा",
                  "रयान बर्ल"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2027-01-01-e",
          "unlock": "2027-01-01",
          "category": {
            "en": "Festivals",
            "hi": "त्योहार"
          },
          "icon": "🎆",
          "title": {
            "en": "Happy New Year! India welcomes 2027 with lights, music and prayers",
            "hi": "नया साल मुबारक! भारत ने रोशनी, संगीत और प्रार्थना के साथ 2027 का स्वागत किया"
          },
          "body": {
            "en": "India welcomed 2027 with crowds, music, lights and fireworks on Thursday night.\n\nIn Delhi, large crowds gathered at India Gate and Kartavya Path. Roads near India Gate and Connaught Place were jammed, and metro stations had long queues. In nearby Gurugram, markets, malls and hotels were busy from early evening.\n\nIn the hills, tourists and local people danced on the Ridge in Shimla, while visitors celebrated on Mall Road in Manali. In Goa, beaches saw heavy traffic, and guests partied on a cruise boat on the Mandovi River.\n\nIn the south, Mysuru Palace was lit up before the midnight fireworks. Others marked the day with prayer: large numbers of devotees visited the Tirumala Venkateswara temple in Andhra Pradesh.\n\nAcross the country, restaurants, cafes, bakeries and shops were crowded, and shopping centres were decorated with lights. In Bengaluru, metro trains ran later than usual on New Year's Eve.\n\nWishing you a happy and healthy 2027!",
            "hi": "भारत ने गुरुवार रात भीड़, संगीत, रोशनी और आतिशबाज़ी के साथ 2027 का स्वागत किया।\n\nदिल्ली में इंडिया गेट और कर्तव्य पथ पर भारी भीड़ जुटी। इंडिया गेट और कनॉट प्लेस के पास सड़कों पर जाम लगा, और मेट्रो स्टेशनों पर लंबी कतारें दिखीं। पास के गुरुग्राम में बाज़ार, मॉल और होटल शाम से ही भरे रहे।\n\nपहाड़ों में शिमला के रिज पर पर्यटकों और स्थानीय लोगों ने नाच-गाकर जश्न मनाया, जबकि मनाली के मॉल रोड पर भी सैलानियों ने खुशियाँ मनाईं। गोवा में समुद्र तटों पर भारी ट्रैफ़िक रहा, और मांडवी नदी पर एक क्रूज़ नाव पर मेहमानों ने पार्टी की।\n\nदक्षिण में आधी रात की आतिशबाज़ी से पहले मैसूर पैलेस रोशनी से जगमगा उठा। कुछ लोगों ने प्रार्थना के साथ दिन मनाया: आंध्र प्रदेश के तिरुमला वेंकटेश्वर मंदिर में बड़ी संख्या में श्रद्धालु पहुँचे।\n\nदेश भर में रेस्तराँ, कैफ़े, बेकरी और दुकानें भरी रहीं, और शॉपिंग सेंटर रोशनी से सजाए गए। बेंगलुरु में नए साल की पूर्व संध्या पर मेट्रो देर तक चली।\n\nआपको 2027 की ढेरों शुभकामनाएँ, नया साल सुखद और सेहतमंद हो!"
          },
          "keyPoints": {
            "en": [
              "Big crowds at India Gate and Kartavya Path in Delhi",
              "Tourists celebrated in Shimla, Manali and Goa",
              "Mysuru Palace lit up; devotees at Tirumala temple",
              "Bengaluru metro ran late on New Year's Eve"
            ],
            "hi": [
              "दिल्ली में इंडिया गेट और कर्तव्य पथ पर भारी भीड़",
              "शिमला, मनाली और गोवा में सैलानियों का जश्न",
              "मैसूर पैलेस जगमगाया; तिरुमला मंदिर में श्रद्धालु",
              "नए साल की पूर्व संध्या पर बेंगलुरु मेट्रो देर तक चली"
            ]
          },
          "source": {
            "name": "ETV Bharat",
            "url": "https://www.etvbharat.com/en/bharat/india-rings-in-2027-with-fireworks-and-celebrations-across-the-country-enn26123107393"
          },
          "questions": [
            {
              "q": {
                "en": "Where did large crowds gather in Delhi?",
                "hi": "दिल्ली में भारी भीड़ कहाँ जुटी?"
              },
              "options": {
                "en": [
                  "Red Fort",
                  "India Gate and Kartavya Path",
                  "Qutub Minar"
                ],
                "hi": [
                  "लाल किला",
                  "इंडिया गेट और कर्तव्य पथ",
                  "क़ुतुब मीनार"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which palace was lit up before the midnight fireworks?",
                "hi": "आधी रात की आतिशबाज़ी से पहले कौन-सा महल जगमगाया?"
              },
              "options": {
                "en": [
                  "Mysuru Palace",
                  "City Palace, Udaipur",
                  "Hawa Mahal"
                ],
                "hi": [
                  "मैसूर पैलेस",
                  "सिटी पैलेस, उदयपुर",
                  "हवा महल"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "In which hill town did people dance on the Ridge?",
                "hi": "किस पहाड़ी शहर में लोगों ने रिज पर नाच-गाकर जश्न मनाया?"
              },
              "options": {
                "en": [
                  "Manali",
                  "Darjeeling",
                  "Shimla"
                ],
                "hi": [
                  "मनाली",
                  "दार्जिलिंग",
                  "शिमला"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2027-01-02-a",
          "unlock": "2027-01-02",
          "category": {
            "en": "National",
            "hi": "देश"
          },
          "icon": "🏔️",
          "title": {
            "en": "Gurez avalanche: teenager found alive after five days as the search goes on",
            "hi": "गुरेज़ हिमस्खलन: पाँच दिन बाद किशोर ज़िंदा निकला, तलाश जारी"
          },
          "body": {
            "en": "Rescue teams are still searching for people buried by a huge avalanche in Gurez, a remote valley in north Kashmir close to the Line of Control.\n\nThe avalanche hit Gund Gul Sheikh village in Bandipora district on 27 December, after Kashmir's heaviest December snowfall in 36 years. Deep snow and bad weather kept rescuers away for days.\n\nBy Friday evening, reports put the number of dead at 51, though officials have not confirmed a final figure. The Army said about 163 people were in the area and 107 had been rescued.\n\nOn Friday, a 17-year-old boy was pulled out alive after five days under the snow. A 12-year-old boy was rescued the day before. About 120 people were taken out of the area on Friday.\n\nThe Army, the Air Force, the NDRF, the police and local volunteers are all part of the rescue work.\n\nPrime Minister Narendra Modi phoned Chief Minister Omar Abdullah and promised all possible help from the Centre.",
            "hi": "उत्तर कश्मीर में नियंत्रण रेखा के पास की दूर-दराज़ गुरेज़ घाटी में एक बड़े हिमस्खलन में दबे लोगों की तलाश अब भी जारी है।\n\nयह हिमस्खलन 27 दिसंबर को बांदीपोरा ज़िले के गुंड गुल शेख गाँव पर गिरा। इससे पहले कश्मीर में 36 साल की सबसे भारी दिसंबर की बर्फ़बारी हुई थी। गहरी बर्फ़ और खराब मौसम के कारण बचाव दल कई दिन तक वहाँ नहीं पहुँच पाए।\n\nशुक्रवार शाम तक की खबरों में मरने वालों की संख्या 51 बताई गई, हालाँकि अधिकारियों ने अंतिम आँकड़े की पुष्टि नहीं की है। सेना के अनुसार इलाके में करीब 163 लोग थे, जिनमें से 107 को बचा लिया गया।\n\nशुक्रवार को 17 साल का एक लड़का पाँच दिन बर्फ़ में दबे रहने के बाद ज़िंदा निकाला गया। उससे एक दिन पहले 12 साल के एक लड़के को बचाया गया था। शुक्रवार को करीब 120 लोगों को इलाके से बाहर निकाला गया।\n\nसेना, वायुसेना, NDRF, पुलिस और स्थानीय स्वयंसेवक सभी बचाव काम में लगे हैं।\n\nप्रधानमंत्री नरेंद्र मोदी ने मुख्यमंत्री उमर अब्दुल्ला को फ़ोन किया और केंद्र की ओर से हर संभव मदद का भरोसा दिया।"
          },
          "keyPoints": {
            "en": [
              "Avalanche hit Gund Gul Sheikh village in Gurez on 27 December",
              "Reports put the dead at 51; final figure not yet confirmed",
              "A 17-year-old was rescued alive after five days under snow",
              "PM Modi called CM Omar Abdullah and promised help"
            ],
            "hi": [
              "27 दिसंबर को गुरेज़ के गुंड गुल शेख गाँव पर हिमस्खलन",
              "खबरों में 51 मौतें; अंतिम आँकड़े की पुष्टि अभी नहीं",
              "17 साल का लड़का पाँच दिन बाद बर्फ़ से ज़िंदा निकला",
              "प्रधानमंत्री मोदी ने उमर अब्दुल्ला से बात कर मदद का भरोसा दिया"
            ]
          },
          "source": {
            "name": "The Hawk",
            "url": "https://www.thehawk.in/news/states-and-uts/jammu-and-kashmir/evening-update-gurez-avalanche-tragedy-death-toll-reported-at-51-17-year-old-rescued-alive-after-five-days"
          },
          "questions": [
            {
              "q": {
                "en": "How long was the 17-year-old under the snow before he was rescued?",
                "hi": "17 साल का लड़का बचाए जाने से पहले कितने दिन बर्फ़ में दबा रहा?"
              },
              "options": {
                "en": [
                  "Two days",
                  "Five days",
                  "Ten days"
                ],
                "hi": [
                  "दो दिन",
                  "पाँच दिन",
                  "दस दिन"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "In which district is Gund Gul Sheikh village?",
                "hi": "गुंड गुल शेख गाँव किस ज़िले में है?"
              },
              "options": {
                "en": [
                  "Leh",
                  "Anantnag",
                  "Bandipora"
                ],
                "hi": [
                  "लेह",
                  "अनंतनाग",
                  "बांदीपोरा"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Who phoned Chief Minister Omar Abdullah and promised help?",
                "hi": "मुख्यमंत्री उमर अब्दुल्ला को फ़ोन करके मदद का भरोसा किसने दिया?"
              },
              "options": {
                "en": [
                  "Prime Minister Narendra Modi",
                  "The President",
                  "The Chief Justice"
                ],
                "hi": [
                  "प्रधानमंत्री नरेंद्र मोदी",
                  "राष्ट्रपति",
                  "मुख्य न्यायाधीश"
                ]
              },
              "answer": 0
            }
          ]
        },
        {
          "id": "2027-01-02-b",
          "unlock": "2027-01-02",
          "category": {
            "en": "Politics",
            "hi": "राजनीति"
          },
          "icon": "🌾",
          "title": {
            "en": "Karnataka rejects ₹3,957 crore drought aid as too little; BJP thanks the Centre",
            "hi": "कर्नाटक ने ₹3,957 करोड़ की सूखा राहत को कम बताकर ठुकराया; भाजपा ने केंद्र का धन्यवाद किया"
          },
          "body": {
            "en": "A row has broken out between Karnataka and the Centre over money for the state's drought.\n\nThe Centre has approved ₹3,957 crore in drought relief for Karnataka from the National Disaster Response Fund. The aid was cleared after a central team visited the state and sent its report.\n\nOn Friday, Chief Minister D.K. Shivakumar of the Congress said the state cannot accept it, calling it unjust. Karnataka had asked for ₹22,400 crore and puts its losses at ₹62,000 crore or more. He said only about ₹2,662 crore of the money is new help, and that under the rules the state should get at least ₹7,000 crore. He said the state may go to the Supreme Court, and the Cabinet will decide the next step.\n\nKarnataka BJP leaders, including state president B.Y. Vijayendra and former Chief Minister Basavaraj Bommai, thanked Prime Minister Narendra Modi for the aid. Bommai asked the state government to spend the money on drinking water, electricity and drought work, and not on other bills.",
            "hi": "कर्नाटक और केंद्र के बीच राज्य के सूखे के लिए मिलने वाली रकम को लेकर विवाद छिड़ गया है।\n\nकेंद्र ने राष्ट्रीय आपदा मोचन कोष से कर्नाटक के लिए ₹3,957 करोड़ की सूखा राहत मंज़ूर की है। यह मदद एक केंद्रीय दल के राज्य का दौरा करने और अपनी रिपोर्ट देने के बाद मंज़ूर हुई।\n\nशुक्रवार को कांग्रेस के मुख्यमंत्री डी.के. शिवकुमार ने कहा कि राज्य इसे स्वीकार नहीं कर सकता और इसे अन्यायपूर्ण बताया। कर्नाटक ने ₹22,400 करोड़ माँगे थे और अपना नुकसान कम से कम ₹62,000 करोड़ आँकता है। उन्होंने कहा कि इसमें से सिर्फ़ करीब ₹2,662 करोड़ ही नई मदद है, और नियमों के हिसाब से राज्य को कम से कम ₹7,000 करोड़ मिलने चाहिए। उन्होंने कहा कि राज्य सुप्रीम कोर्ट जा सकता है और अगला कदम मंत्रिमंडल तय करेगा।\n\nकर्नाटक भाजपा के नेताओं, जिनमें प्रदेश अध्यक्ष बी.वाई. विजयेंद्र और पूर्व मुख्यमंत्री बसवराज बोम्मई शामिल हैं, ने इस मदद के लिए प्रधानमंत्री नरेंद्र मोदी का धन्यवाद किया। बोम्मई ने राज्य सरकार से कहा कि यह पैसा पीने के पानी, बिजली और सूखे से जुड़े कामों पर खर्च हो, दूसरे बिलों पर नहीं।"
          },
          "keyPoints": {
            "en": [
              "Centre approved ₹3,957 crore drought relief for Karnataka",
              "State had asked for ₹22,400 crore; CM Shivakumar calls the aid unjust",
              "Karnataka may go to the Supreme Court",
              "State BJP leaders thanked PM Modi for the aid"
            ],
            "hi": [
              "केंद्र ने कर्नाटक के लिए ₹3,957 करोड़ की सूखा राहत मंज़ूर की",
              "राज्य ने ₹22,400 करोड़ माँगे थे; मुख्यमंत्री शिवकुमार ने इसे अन्यायपूर्ण बताया",
              "कर्नाटक सुप्रीम कोर्ट जा सकता है",
              "प्रदेश भाजपा नेताओं ने मदद के लिए प्रधानमंत्री मोदी का धन्यवाद किया"
            ]
          },
          "source": {
            "name": "Nation Press",
            "url": "https://www.nationpress.com/national/shivakumar-rejects-centres-drought-relief"
          },
          "questions": [
            {
              "q": {
                "en": "How much drought relief had Karnataka asked for?",
                "hi": "कर्नाटक ने कितनी सूखा राहत माँगी थी?"
              },
              "options": {
                "en": [
                  "₹3,957 crore",
                  "₹22,400 crore",
                  "₹62,000 crore"
                ],
                "hi": [
                  "₹3,957 करोड़",
                  "₹22,400 करोड़",
                  "₹62,000 करोड़"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "Which court did the Chief Minister say the state may go to?",
                "hi": "मुख्यमंत्री के अनुसार राज्य किस अदालत में जा सकता है?"
              },
              "options": {
                "en": [
                  "The Supreme Court",
                  "A district court",
                  "The High Court"
                ],
                "hi": [
                  "सुप्रीम कोर्ट",
                  "ज़िला अदालत",
                  "हाई कोर्ट"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which Karnataka BJP leader thanked the Prime Minister for the aid?",
                "hi": "कर्नाटक भाजपा के किस नेता ने मदद के लिए प्रधानमंत्री का धन्यवाद किया?"
              },
              "options": {
                "en": [
                  "D.K. Shivakumar",
                  "Mallikarjun Kharge",
                  "B.Y. Vijayendra"
                ],
                "hi": [
                  "डी.के. शिवकुमार",
                  "मल्लिकार्जुन खड़गे",
                  "बी.वाई. विजयेंद्र"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2027-01-02-c",
          "unlock": "2027-01-02",
          "category": {
            "en": "Economy",
            "hi": "अर्थव्यवस्था"
          },
          "icon": "🧾",
          "title": {
            "en": "December GST collection jumps 24% to over ₹2.16 lakh crore",
            "hi": "दिसंबर में GST वसूली 24% बढ़कर ₹2.16 लाख करोड़ के पार"
          },
          "body": {
            "en": "The government collected more than ₹2.16 lakh crore in GST in December, 24% more than in December last year, according to figures released on Friday.\n\nAfter refunds were paid back to businesses, the net amount was ₹1.75 lakh crore, up nearly 20%. Refunds themselves rose sharply, by 44%, to about ₹41,800 crore.\n\nGST on imports grew fastest, up 38% to about ₹71,900 crore. GST from buying and selling within India rose about 18%.\n\nAn expert said part of the jump comes from higher prices, because GST is charged on the value of goods. December 2025 was also a weak month, which makes this year's growth look bigger. December's collections mostly reflect business done in November.\n\nSeparately, the share market began 2027 quietly. On Friday, the first trading day of the year, the Sensex slipped 95 points to 82,154 and the Nifty ended at 25,275, as crude oil prices rose.",
            "hi": "शुक्रवार को जारी आँकड़ों के अनुसार सरकार ने दिसंबर में ₹2.16 लाख करोड़ से ज़्यादा GST वसूला, जो पिछले साल दिसंबर से 24% अधिक है।\n\nकारोबारियों को रिफ़ंड लौटाने के बाद शुद्ध रकम ₹1.75 लाख करोड़ रही, जो करीब 20% ज़्यादा है। रिफ़ंड भी 44% बढ़कर करीब ₹41,800 करोड़ हो गए।\n\nआयात पर GST सबसे तेज़ी से बढ़ा, 38% बढ़कर करीब ₹71,900 करोड़। देश के अंदर की खरीद-बिक्री से GST करीब 18% बढ़ा।\n\nएक जानकार ने कहा कि इस उछाल का कुछ हिस्सा बढ़ी हुई कीमतों से है, क्योंकि GST सामान की कीमत पर लगता है। दिसंबर 2025 भी एक कमज़ोर महीना था, जिससे इस साल की बढ़त ज़्यादा दिखती है। दिसंबर की वसूली ज़्यादातर नवंबर के कारोबार को दिखाती है।\n\nउधर, शेयर बाज़ार ने 2027 की शुरुआत शांत ढंग से की। शुक्रवार को, साल के पहले कारोबारी दिन, कच्चे तेल के दाम बढ़ने से सेंसेक्स 95 अंक गिरकर 82,154 पर और निफ़्टी 25,275 पर बंद हुआ।"
          },
          "keyPoints": {
            "en": [
              "Gross GST in December: over ₹2.16 lakh crore, up 24%",
              "Net GST after refunds: ₹1.75 lakh crore",
              "GST on imports rose 38%",
              "Sensex slipped 95 points on the first trading day of 2027"
            ],
            "hi": [
              "दिसंबर में कुल GST: ₹2.16 लाख करोड़ से ज़्यादा, 24% बढ़त",
              "रिफ़ंड के बाद शुद्ध GST: ₹1.75 लाख करोड़",
              "आयात पर GST 38% बढ़ा",
              "2027 के पहले कारोबारी दिन सेंसेक्स 95 अंक गिरा"
            ]
          },
          "source": {
            "name": "The Tribune",
            "url": "https://www.tribuneindia.com/news/business/gst-revenue-rises-24-to-over-2-16-lakh-crore"
          },
          "questions": [
            {
              "q": {
                "en": "How much GST was collected in December?",
                "hi": "दिसंबर में कितना GST वसूला गया?"
              },
              "options": {
                "en": [
                  "About ₹1.16 lakh crore",
                  "Over ₹2.16 lakh crore",
                  "About ₹3.16 lakh crore"
                ],
                "hi": [
                  "करीब ₹1.16 लाख करोड़",
                  "₹2.16 लाख करोड़ से ज़्यादा",
                  "करीब ₹3.16 लाख करोड़"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "By how much did December's GST collection grow compared with last year?",
                "hi": "पिछले साल की तुलना में दिसंबर की GST वसूली कितनी बढ़ी?"
              },
              "options": {
                "en": [
                  "24%",
                  "12%",
                  "50%"
                ],
                "hi": [
                  "24%",
                  "12%",
                  "50%"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "What did the Sensex do on the first trading day of 2027?",
                "hi": "2027 के पहले कारोबारी दिन सेंसेक्स का क्या हाल रहा?"
              },
              "options": {
                "en": [
                  "It rose 700 points",
                  "It stayed exactly the same",
                  "It slipped 95 points"
                ],
                "hi": [
                  "700 अंक चढ़ा",
                  "बिल्कुल वहीं रहा",
                  "95 अंक गिरा"
                ]
              },
              "answer": 2
            }
          ]
        },
        {
          "id": "2027-01-02-d",
          "unlock": "2027-01-02",
          "category": {
            "en": "Haryana",
            "hi": "हरियाणा"
          },
          "icon": "🚆",
          "title": {
            "en": "New rail timetable: several Ambala trains change times and numbers",
            "hi": "रेलवे की नई समय-सारणी: अंबाला की कई ट्रेनों का समय और नंबर बदला"
          },
          "body": {
            "en": "Rail passengers in Ambala should check their train times before they travel. Northern Railway brought in a new timetable on 1 January, and several trains running through Ambala now leave or arrive at different times.\n\nThe Jalandhar City–Ambala Cantt train (74646) now leaves at 5:20 am instead of 5:40 am. The Delhi–Ambala Cantt train (14521) now arrives at 6:55, fifteen minutes later than before. The Ambala Cantt–Saharanpur train (64504) now arrives at 9:05 instead of 8:45.\n\nSome trains also have new numbers. The Patliputra–Chandigarh trains, 22355 and 22356, become 13255 and 13256.\n\nAcross the Northern Railway network, 58 trains now leave earlier and 52 leave later. Numbers are changing for 78 trains, and 10 trains have a new starting or ending station. Some timings have moved by just five minutes, others by more than an hour.\n\nChief Public Relations Officer Himanshu Shekhar Upadhyay asked passengers to check the latest times on NTES or by calling 139.",
            "hi": "अंबाला के रेल यात्री सफ़र से पहले अपनी ट्रेन का समय ज़रूर देख लें। उत्तर रेलवे ने 1 जनवरी से नई समय-सारणी लागू की है, और अंबाला से गुज़रने वाली कई ट्रेनें अब अलग समय पर चलती या पहुँचती हैं।\n\nजालंधर सिटी–अंबाला छावनी ट्रेन (74646) अब सुबह 5:40 की जगह 5:20 बजे चलती है। दिल्ली–अंबाला छावनी ट्रेन (14521) अब 6:55 पर पहुँचती है, यानी पहले से पंद्रह मिनट देर से। अंबाला छावनी–सहारनपुर ट्रेन (64504) अब 8:45 की जगह 9:05 पर पहुँचती है।\n\nकुछ ट्रेनों के नंबर भी बदले हैं। पाटलिपुत्र–चंडीगढ़ ट्रेनें 22355 और 22356 अब 13255 और 13256 होंगी।\n\nपूरे उत्तर रेलवे में 58 ट्रेनें अब पहले और 52 बाद में चलती हैं। 78 ट्रेनों के नंबर बदल रहे हैं, और 10 ट्रेनों का शुरू या खत्म होने वाला स्टेशन बदला है। कुछ ट्रेनों का समय सिर्फ़ पाँच मिनट बदला है, तो कुछ का एक घंटे से भी ज़्यादा।\n\nमुख्य जनसंपर्क अधिकारी हिमांशु शेखर उपाध्याय ने यात्रियों से कहा कि वे ताज़ा समय NTES पर या 139 पर फ़ोन करके देख लें।"
          },
          "keyPoints": {
            "en": [
              "Northern Railway's new timetable started on 1 January",
              "Jalandhar City–Ambala Cantt train now leaves at 5:20 am",
              "Patliputra–Chandigarh trains get new numbers 13255/13256",
              "Check times on NTES or call 139 before travelling"
            ],
            "hi": [
              "उत्तर रेलवे की नई समय-सारणी 1 जनवरी से लागू",
              "जालंधर सिटी–अंबाला छावनी ट्रेन अब सुबह 5:20 बजे चलती है",
              "पाटलिपुत्र–चंडीगढ़ ट्रेनों के नए नंबर 13255/13256",
              "सफ़र से पहले NTES पर समय देखें या 139 पर फ़ोन करें"
            ]
          },
          "source": {
            "name": "Amar Ujala",
            "url": "https://www.amarujala.com/haryana/ambala/changes-in-the-timings-and-numbers-of-several-trains-including-ambala-chandigarh-ambala-news-c-36-1-amb1001-174910-2027-01-02"
          },
          "questions": [
            {
              "q": {
                "en": "From which date is the new timetable in force?",
                "hi": "नई समय-सारणी किस तारीख से लागू है?"
              },
              "options": {
                "en": [
                  "1 January",
                  "15 January",
                  "26 January"
                ],
                "hi": [
                  "1 जनवरी",
                  "15 जनवरी",
                  "26 जनवरी"
                ]
              },
              "answer": 0
            },
            {
              "q": {
                "en": "Which number can passengers call for the latest train times?",
                "hi": "ट्रेन का ताज़ा समय जानने के लिए यात्री कौन सा नंबर मिला सकते हैं?"
              },
              "options": {
                "en": [
                  "100",
                  "112",
                  "139"
                ],
                "hi": [
                  "100",
                  "112",
                  "139"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "When does the Jalandhar City–Ambala Cantt train now leave?",
                "hi": "जालंधर सिटी–अंबाला छावनी ट्रेन अब कितने बजे चलती है?"
              },
              "options": {
                "en": [
                  "5:40 am",
                  "5:20 am",
                  "6:55 am"
                ],
                "hi": [
                  "सुबह 5:40",
                  "सुबह 5:20",
                  "सुबह 6:55"
                ]
              },
              "answer": 1
            }
          ]
        },
        {
          "id": "2027-01-02-e",
          "unlock": "2027-01-02",
          "category": {
            "en": "Sport",
            "hi": "खेल"
          },
          "icon": "🏑",
          "title": {
            "en": "Hockey India League starts in Mohali on Sunday, for men and women",
            "hi": "हॉकी इंडिया लीग रविवार से मोहाली में, पुरुष और महिला दोनों टीमें"
          },
          "body": {
            "en": "Top-level hockey returns on Sunday. The Hockey India League begins in Mohali, Punjab, on 3 January, with both men's and women's teams taking part.\n\nAll the matches will be played at the Olympian Balbir Singh Senior International Hockey Stadium, which seats about 11,000 people.\n\nOn the opening day, the women's defending champions, APL Pipers, led by Navneet Kaur, play Ranchi at 4 pm. At 6:30 pm, the APL Pipers men's team, captained by Hardik Singh, takes on Hyderabad Toofans.\n\nFour women's teams will play each other twice, and the top two will meet in the final on 17 January.\n\nFive men's teams will also play each other twice, with the top four going through to the playoffs. The men's final is on 24 January. Kalinga Lancers are the men's defending champions.\n\nThe players' auction for this season was held in New Delhi on 7 December.",
            "hi": "रविवार से ऊँचे स्तर की हॉकी लौट रही है। हॉकी इंडिया लीग 3 जनवरी से पंजाब के मोहाली में शुरू हो रही है, जिसमें पुरुष और महिला दोनों टीमें खेलेंगी।\n\nसभी मैच ओलंपियन बलबीर सिंह सीनियर अंतरराष्ट्रीय हॉकी स्टेडियम में होंगे, जिसमें करीब 11,000 लोग बैठ सकते हैं।\n\nपहले दिन शाम 4 बजे महिलाओं की पिछली विजेता APL पाइपर्स, जिसकी कप्तान नवनीत कौर हैं, रांची से खेलेगी। शाम 6:30 बजे हार्दिक सिंह की कप्तानी वाली APL पाइपर्स की पुरुष टीम हैदराबाद तूफ़ान्स से भिड़ेगी।\n\nमहिलाओं की चार टीमें आपस में दो-दो बार खेलेंगी, और शीर्ष दो टीमें 17 जनवरी को फ़ाइनल में आमने-सामने होंगी।\n\nपुरुषों की पाँच टीमें भी आपस में दो-दो बार खेलेंगी, और शीर्ष चार टीमें प्लेऑफ़ में जाएँगी। पुरुषों का फ़ाइनल 24 जनवरी को है। कलिंगा लांसर्स पुरुषों की पिछली विजेता है।\n\nइस सीज़न के लिए खिलाड़ियों की नीलामी 7 दिसंबर को नई दिल्ली में हुई थी।"
          },
          "keyPoints": {
            "en": [
              "Hockey India League runs in Mohali from 3 to 24 January",
              "Four women's teams and five men's teams take part",
              "Women's final on 17 January; men's final on 24 January",
              "APL Pipers (women) and Kalinga Lancers (men) are defending champions"
            ],
            "hi": [
              "हॉकी इंडिया लीग मोहाली में 3 से 24 जनवरी तक",
              "महिलाओं की चार और पुरुषों की पाँच टीमें",
              "महिलाओं का फ़ाइनल 17 जनवरी को, पुरुषों का 24 जनवरी को",
              "APL पाइपर्स (महिला) और कलिंगा लांसर्स (पुरुष) पिछली विजेता"
            ]
          },
          "source": {
            "name": "The Tribune",
            "url": "https://www.tribuneindia.com/news/sports/mohali-to-host-mens-womens-hockey-india-league-matches-from-january-3"
          },
          "questions": [
            {
              "q": {
                "en": "In which city is the Hockey India League being played?",
                "hi": "हॉकी इंडिया लीग किस शहर में खेली जा रही है?"
              },
              "options": {
                "en": [
                  "Bhubaneswar",
                  "Mohali",
                  "Ranchi"
                ],
                "hi": [
                  "भुवनेश्वर",
                  "मोहाली",
                  "रांची"
                ]
              },
              "answer": 1
            },
            {
              "q": {
                "en": "When is the men's final?",
                "hi": "पुरुषों का फ़ाइनल कब है?"
              },
              "options": {
                "en": [
                  "3 January",
                  "17 January",
                  "24 January"
                ],
                "hi": [
                  "3 जनवरी",
                  "17 जनवरी",
                  "24 जनवरी"
                ]
              },
              "answer": 2
            },
            {
              "q": {
                "en": "Which team are the men's defending champions?",
                "hi": "पुरुषों की पिछली विजेता टीम कौन सी है?"
              },
              "options": {
                "en": [
                  "Kalinga Lancers",
                  "Tamil Nadu Strikers",
                  "Hyderabad Toofans"
                ],
                "hi": [
                  "कलिंगा लांसर्स",
                  "तमिलनाडु स्ट्राइकर्स",
                  "हैदराबाद तूफ़ान्स"
                ]
              },
              "answer": 0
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
