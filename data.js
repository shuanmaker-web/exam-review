/* 段考講評 — exam data.
   One object per exam in EXAMS. Markup inside text:
   {16}            → numbered blank for question 16 (tap to reveal)
   [[52|text]]     → evidence span, highlighted when question 52 is revealed ([[52 49|…]] for several)
   <i> <b> <u>     → as printed on the paper
   Section field side:true → 選項放在右欄：選擇題的題幹與選項放進解析卡（綜合測驗、閱讀測驗）；bank 選項固定在右欄上方（文意選填、篇章結構）
   Item fields: n 題號, s 題幹, o 選項, g 選項中譯, a 答案, f 填入文字(預設為正解選項), h 提示(字首字尾), x 解析, r 翻譯參考答案, rs 其他可接受的完整譯文, alt 其他寫法 */
window.EXAMS = [
{
id: "ss115-1-m2",
name: "高三 第二次期中考",
sub: "松山高中 115 學年度第一學期・高三英文",
secs: [

/* ───────── 一、詞彙題 ───────── */
{id:"voc", tab:"詞彙題", range:"1–15", title:"一、詞彙題", info:"第 1–15 題・每題 1 分・共 15 分",
groups:[
{label:"1–5", items:[
{n:1, s:"Only students with excellent grades and outstanding character are {1} for this highly competitive academic scholarship.",
 o:["liable","valid","eligible","manifest"], g:["應負責的；易於…的","有效的","有資格的","明顯的"], a:"C",
 x:"成績優異、品格出眾的學生才「有資格」申請獎學金。<b>be eligible for N／to V</b> 有資格獲得。liable 常見 be liable for（對…負法律責任）、be liable to V（容易…），語意不合。"},
{n:2, s:"Scientists warn that global temperatures are approaching a dangerous {2} that could lead to irreversible damage to our planet's ecosystems.",
 o:["intervention","breakthrough","assumption","threshold"], g:["介入；干預","突破","假設","門檻；臨界點"], a:"D",
 x:"氣溫正逼近危險的「臨界點」，一旦越過就會造成 irreversible（不可逆的）傷害。threshold 常與 <b>approach／reach／cross a threshold</b> 搭配。"},
{n:3, s:"Despite warnings that the startup might fail, the ambitious college graduate {3} to invest all his savings in it.",
 o:["ceased","ventured","scrambled","tempted"], g:["停止","冒險（做…）","爭奪；攀爬","引誘"], a:"B",
 x:"Despite warnings → 不顧勸告「冒險」投入積蓄。<b>venture to V</b> 冒險／斗膽做…。tempt 要用 tempt sb to V 或被動 <b>be tempted to V</b>，這裡沒有受詞也不是被動，所以不行；cease to V 與 despite 語意矛盾。"},
{n:4, s:"The {4} of computer technology into regular classroom activities allows students to access digital resources and receive immediate feedback.",
 o:["delegation","submission","elaboration","integration"], g:["代表團；授權","提交；服從","詳細說明","整合；融入"], a:"D",
 x:"關鍵是介系詞 into：<b>the integration of A into B</b> 把 A 融入 B（動詞 integrate A into B）。"},
{n:5, s:"Even after numerous setbacks, the student {5} to the belief that she would one day become a doctor.",
 o:["clung","resorted","yielded","testified"], g:["緊抓；堅守（cling to）","訴諸（resort to）","屈服（yield to）","作證"], a:"A",
 x:"屢遭挫折仍「堅守」信念：<b>cling to the belief</b>。四個選項都能接 to，要看語意：resort to 後接手段（resort to violence）、yield to 是屈服，都與「堅持夢想」不合。"}
]},
{label:"6–10", items:[
{n:6, s:"Children possess seemingly {6} energy, which allows them to run around the playground for hours without getting tired.",
 o:["adverse","viable","boundless","consecutive"], g:["不利的","可行的","無窮的","連續的"], a:"C",
 x:"跑好幾個小時都不累 → 精力「無窮」。<b>boundless energy</b> 是常見搭配。"},
{n:7, s:"No academic pressure can {7} cheating on an exam, as such behavior violates the basic principle of honesty.",
 o:["forge","justify","contemplate","acknowledge"], g:["偽造；打造","證明…正當；為…辯護","沉思；考慮","承認"], a:"B",
 x:"任何課業壓力都不能「合理化」作弊，因為作弊違反誠實原則。<b>Nothing can justify N</b> 是常見句型。"},
{n:8, s:"Nowadays, many schools have abandoned {8} rules about uniforms, so students have the freedom to wear their own outfits to class.",
 o:["rigid","premature","cognitive","legitimate"], g:["嚴格的；死板的","過早的","認知的","合法的；正當的"], a:"A",
 x:"so 之後說學生有穿著自由 → 被廢除的是「死板的」服裝規定。<b>rigid rules</b> 常見搭配。legitimate 是陷阱：放棄「正當的」規定語意不通。"},
{n:9, s:"The store remained closed during regular business hours, {9} because of the family emergency that the owner had mentioned the previous day.",
 o:["inevitably","relatively","presumably","coincidentally"], g:["不可避免地","相對地","推測；大概","巧合地"], a:"C",
 x:"說話者並不確定原因，只是「推測」跟老闆前一天提過的家中急事有關 → <b>presumably</b> = probably。coincidentally 不合：原因是事先就提過的事，不是巧合。"},
{n:10, s:"Before traveling to a country, it is highly recommended that you {10} yourself with basic social customs to avoid accidental rudeness.",
 o:["identify","deceive","console","acquaint"], g:["辨認；認同（identify with）","欺騙","安慰","使熟悉"], a:"D",
 x:"<b>acquaint oneself with N</b> 使自己熟悉…。另注意 it is recommended that S (should) VR，所以用原形 acquaint。"}
]},
{label:"11–15", items:[
{n:11, s:"The main characters in the fantasy video game set out on a dangerous {11} to find the lost magic sword and save the kingdom.",
 o:["quest","hazard","illusion","migration"], g:["追尋；探索之旅","危險","錯覺；幻象","遷徙"], a:"A",
 x:"<b>set out on a quest to V</b> 踏上…的旅程，後面的 to find the lost magic sword 就是追尋的目標。"},
{n:12, s:"If our school team does not practice harder this week, our rivals will easily {12} us in the tournament rankings.",
 o:["overturn","overestimate","oversee","overtake"], g:["推翻；翻轉","高估","監督","超越；趕上"], a:"D",
 x:"不努力練習，對手就會在排名上「超越」我們。<b>overtake sb</b>。四個字都是 over- 開頭，要分清楚字根：turn 翻、estimate 估計、see 看、take 拿（追上）。"},
{n:13, s:"Please add me to the project group chat so that I can stay in the {13} and receive updates on our progress.",
 o:["loop","domain","wreath","segment"], g:["環；圈","領域","花圈","部分；片段"], a:"A",
 x:"<b>stay／keep sb in the loop</b> 隨時掌握最新消息；相反是 out of the loop。"},
{n:14, s:"Anyone who violates a legally binding government {14} could face a fine or even imprisonment.",
 o:["mandate","discourse","sponsorship","forum"], g:["命令；法令","論述；談話","贊助","論壇"], a:"A",
 x:"違反後會被罰款甚至坐牢 → 有法律效力的政府「命令」。<b>legally binding</b> 具法律約束力的。"},
{n:15, s:"The confident director chose to {15} the negative reviews from critics, focusing instead on the overwhelmingly positive feedback from general audiences.",
 o:["foul up","shrug off","meddle with","compensate for"], g:["搞砸","不理會；不當一回事","干預；亂碰","彌補"], a:"B",
 x:"focusing instead on… 轉而關注正面回饋 → 對負評「不予理會」。<b>shrug off</b> 字面是「聳肩甩掉」。"}
]}
]},

/* ───────── 二、綜合測驗 ───────── */
{id:"cloze", side:true, tab:"綜合測驗", range:"16–30", title:"二、綜合測驗", info:"第 16–30 題・每題 1 分・共 15 分",
groups:[
{label:"(A) 石虎", text:[
"Leopard cats, Taiwan's last remaining native wild felines, face growing threats from habitat loss and human activities. In spite of their declining numbers, these adaptable predators can be {16} key guardians of local ecosystems. [[16|By preying on rodents, they naturally keep pest populations in check]], which helps protect crops and curb disease. However, because of their {17} to leopards, [[17|particularly their striking spotted fur, they are frequently mistaken for them]] and targeted by poachers. Worse yet, many are struck and killed by vehicles near highways that slice through their territory.",
"To tackle these threats, various sectors across Taiwan have worked together to safeguard the animals and their environment. As an initial step, non-governmental conservation groups have worked to establish safe ecological corridors. In addition, wildlife agencies are launching public awareness campaigns and community initiatives, such as the “Leopard Cat Rice” farming project, to {18} these creatures [[18|from human disturbance and harmful agricultural chemicals]]. Above all else, local governments must continue to prioritize the preservation of natural habitats, {19} building new highways and tourist facilities through these habitats offers [[19|a tempting revenue boost]].",
"In sum, the survival of the leopard cat {20} the effective implementation of conservation measures. [[20|Only through sustained conservation efforts can these majestic felines roam our forests safely.]]"
], items:[
{n:16, o:["confined to","accompanied by","attributed to","referred to as"], g:["侷限於","由…陪同","歸因於","被稱作"], a:"D",
 x:"石虎可「被稱為」生態系的關鍵守護者，下一句捕食鼠類就是在說明牠的守護功能。<b>refer to A as B</b> → 被動 A be referred to as B。"},
{n:17, o:["limited lifespan","geographic boundary","lasting dependability","physical resemblance"], g:["有限的壽命","地理界線","持久的可靠性","外表相似"], a:"D",
 x:"particularly their striking spotted fur 說的是外觀，而且因此常被誤認為豹 → 「外表相似」。<b>resemblance to N</b> 與…相似。"},
{n:18, o:["vary","dodge","shield","prohibit"], g:["變化","閃避","保護；遮擋","禁止"], a:"C",
 x:"<b>shield A from B</b> 保護 A 不受 B 傷害。prohibit sb from V-ing 是「禁止某人做…」，後面要接動名詞，而且語意不合。"},
{n:19, o:["only if","even if","now that","except that"], g:["只有在…的情況下","即使","既然","除了…之外"], a:"B",
 x:"政府必須優先保護棲地，「即使」開路蓋觀光設施能帶來誘人的收入 → 讓步語氣 <b>even if</b>。"},
{n:20, o:["sheds light on","loses access to","comes down to","takes advantage of"], g:["闡明；揭示","失去取得…的管道","歸結於；取決於","利用"], a:"C",
 x:"In sum 總結：石虎能否存活「取決於」保育措施是否確實執行，下一句 Only through sustained conservation efforts… 也在呼應。<b>come down to N</b>。"}
]},
{label:"(B) 臺灣漫遊錄", text:[
"<i>Taiwan Travelogue</i> has achieved a remarkable milestone in Taiwanese literature. Written by Yang Shuang-zi and beautifully translated by Lin King, this compelling novel made history by winning the prestigious 2026 International Booker Prize.",
"Set in 1930s Taiwan under Japanese colonial rule, <i>Taiwan Travelogue</i> may, [[21|at first glance, appear to be a simple account]] of local scenery and customs. {21} this initial impression, the novel [[21|delves into the complex relationships]] between the local population and their colonial rulers through a fictional travel memoir. Readers follow a Japanese novelist and her Taiwanese interpreter as they {22} [[22|the island's diverse geographical and social landscapes]]. Throughout their journey, the two characters discover a wide variety of local delicacies, many of {23} reflect the social inequalities and tensions that shaped everyday life under foreign rule.",
"Even {24} earning this historic British award, the book [[24|had already gained]] significant international attention by winning the 2024 U.S. National Book Award for Translated Literature. Critics contend that it is by {25} universal human emotions and exploring themes of romance, language barriers, and postcolonial identity that the novel derives its narrative power. With its exquisite prose, <i>Taiwan Travelogue</i> will continue to captivate global readers and stand out as a monumental achievement for Taiwanese literature on the world stage."
], items:[
{n:21, o:["In place of","By means of","Owing to","Contrary to"], g:["代替","藉由","由於","與…相反"], a:"D",
 x:"前面說乍看之下像單純的風土記錄（simple），後面說其實深入探討複雜的殖民關係（complex）→ 「與這個第一印象相反」。<b>Contrary to N</b>。"},
{n:22, o:["circulate","navigate","thrive","feature"], g:["流通；傳閱","穿越；遊歷；應對","茁壯","以…為特色"], a:"B",
 x:"兩人一起「穿越、走過」島上多元的地理與社會風貌，<b>navigate</b> 是及物動詞，可直接接 landscapes。thrive 是不及物動詞，後面不能接受詞。"},
{n:23, o:["those","them","which","whom"], g:["那些","他們／它們","which（關係代名詞）","whom（關係代名詞）"], a:"C",
 x:"逗號前已有完整句子（discover…），後面又有動詞 reflect，需要連接詞 → 關係代名詞。先行詞 delicacies 是物 → <b>many of which</b>。用 them 會變成兩個句子沒有連接詞；whom 只能指人。"},
{n:24, o:["prior to","subsequent to","in pursuit of","in an effort to"], g:["在…之前","在…之後","追求","為了；努力要"], a:"A",
 x:"had already gained（過去完成式）說明拿美國國家圖書獎是更早的事 → 「在」得布克獎「之前」。<b>prior to + N／V-ing</b>。in an effort to 後面接原形動詞，不能接 earning。"},
{n:25, o:["turning into","giving off","separating from","tapping into"], g:["變成","散發（氣味、熱）","與…分開","觸及；善用；挖掘"], a:"D",
 x:"小說的力量來自「觸動」人類共通的情感。<b>tap into</b> 原意是從…取用，引申為觸及、善用（tap into emotions／potential）。強調句型：It is by V-ing … that S + V。"}
]},
{label:"(C) 石頭城", text:[
"Few places tell a story of commercial prosperity and human suffering as vividly as Stone Town of Zanzibar in Tanzania. While this historical settlement has charmed travelers from around the world, it is, in fact, {26} a tourist attraction. [[26|It once served as a major trading hub]] where international merchants exchanged spices, textiles, ivory, and other goods and brought their cultural traditions to the town.",
"The town's architecture provides {27} of this cultural fusion. [[27|Its winding streets are lined with buildings made from coral stone and mangrove timber, traditional construction materials of the East African coast. Typical Indian-style houses with elaborately carved wooden doors and open courtyards can be found throughout the town.]] {28} the combined influence of Swahili, Arab, Indian, and European traditions, the town [[28|would not have developed]] such a unique style.",
"Beneath this cultural richness, however, lies a darker past rooted in Stone Town's role as a major hub of the East African slave trade. Not until 1873, under British pressure, did the Sultan of Zanzibar agree to close the slave market. Today, Christ Church Anglican Cathedral stands on the former market site, {29} visitors [[29|of the suffering of the enslaved people]]. The town thus bears witness to the horrors of slavery.",
"In 2000, UNESCO recognized Stone Town as a World Heritage Site for its exceptional significance. Yet, this prestigious status does not make its historic buildings any less {30} to deterioration. [[30|As modern tourism places additional pressure on the area, restoring and protecting this heritage requires careful planning.]]"
], items:[
{n:26, o:["more than","more or less","far from","nothing but"], g:["不只是","或多或少","一點也不","只不過是"], a:"A",
 x:"While 帶出對比：雖然吸引觀光客，但它其實「不只是」觀光景點，下一句說它曾是貿易重鎮。far from 會變成「根本不是觀光景點」，和前半句矛盾。"},
{n:27, o:["solid growth","overall protection","economic mobility","clear evidence"], g:["穩定成長","全面保護","經濟流動性","明確的證據"], a:"D",
 x:"後面舉珊瑚石建築、印度式房屋為例 → 建築是文化融合的「明證」。<b>provide evidence of N</b>。"},
{n:28, o:["But for","Thanks to","Given only","Even under"], g:["要不是","多虧","只要給予（不自然）","即使在…之下"], a:"A",
 x:"主要子句 would not have developed 是與過去事實相反的假設語氣 → <b>But for N</b> = Without N = If it had not been for N。Thanks to 是陳述事實，不能搭配假設語氣。"},
{n:29, o:["robbing","curbing","reminding","granting"], g:["搶奪","抑制","提醒","授予"], a:"C",
 x:"分詞構句：大教堂蓋在舊奴隸市場上，「提醒」遊客奴隸所受的苦難。<b>remind A of B</b>。rob A of B 結構相同，是陷阱，但語意是「搶奪」。"},
{n:30, o:["indifferent","vulnerable","obedient","resistant"], g:["漠不關心的","易受傷害的","順從的","有抵抗力的"], a:"B",
 x:"世界遺產的光環並不會讓古蹟比較「不容易」損壞，下一句說觀光壓力大、需要謹慎規劃。<b>be vulnerable to N</b>。resistant 放進去意思相反：not any less resistant＝並沒有比較不耐損，和下文不合。"}
]}
]},

/* ───────── 三、文意選填 ───────── */
{id:"fill", side:true, tab:"文意選填", range:"31–40", title:"三、文意選填", info:"第 31–40 題・每題 1 分・共 10 分",
groups:[
{label:"真人版動畫電影",
bank:[["A","appeal","v. 吸引"],["B","informed","adj. 消息靈通的"],["C","distinctively","adv. 獨特地"],["D","characteristics","n. 特徵"],["E","exclusively","adv. 完全；專門地"],["AB","short","adj. 不足的"],["AC","imaginary","adj. 想像的"],["AD","intended","adj. 為…設計的"],["AE","mutual","adj. 互相的"],["BC","chances","n. 可能性"]],
text:[
"In recent years, Hollywood has increasingly adapted beloved animated films into live-action productions. When a film is {31} for both modern audiences and longtime fans, filmmakers seek to retain the nostalgic charm of the original while achieving a greater sense of realism. To accomplish this, studios rely heavily on CGI (Computer-Generated Imagery), a digital technology used to create realistic images. Yet transforming flat cartoon characters into three-dimensional figures can easily fall {32} of public expectations.",
"Before the introduction of digital animation, the visual designs of cartoon characters depended almost {33} on artists' drawing skills. Their craftsmanship largely determined how these characters looked and behaved. Today, digital artists must remain faithful to the original designs while giving the characters a convincing physical presence. For instance, in <i>How to Train Your Dragon</i>, the story centers on the {34} affection between Hiccup and Toothless, a boy and a dragon who [[34|gradually learn to trust and protect each other]]. If the dragon appears as a terrifying reptile rather than an adorable companion, the film may fail to {35} to longtime fans.",
"In <i>Lilo &amp; Stitch</i>, reproducing Stitch's alien {36} while making him believable in a live-action setting is equally demanding. His chaotic yet lovable personality comes through in his expressive movements and unpredictable actions. Recreating his {37} quirky behavior requires great precision, since even minor changes in his gestures or expressions can alter his personality on screen. The smallest digital imperfections may also make the character appear artificial. {38} are, noticeable flaws will draw complaints from moviegoers. After all, today's audiences are well {39} about digital filmmaking techniques and have little tolerance for poorly executed visual effects.",
"Ultimately, technical sophistication alone cannot guarantee the success of live-action adaptations. Filmmakers must bring these {40} worlds into a believable physical environment without sacrificing the personalities and emotional connections that made the original films memorable."
], items:[
{n:31, a:"AD", x:"is ___ for → 被動的過去分詞。<b>be intended for N</b> 為…而設計，「同時要給新觀眾和老影迷看」。"},
{n:32, a:"AB", x:"<b>fall short of expectations</b> 未達期望，固定片語。"},
{n:33, a:"E", x:"almost 後面修飾副詞，修飾 depended on → <b>depend almost exclusively on</b> 幾乎完全依賴（相對於後來的數位技術）。"},
{n:34, a:"AE", x:"the ___ affection between A and B → 形容詞。後面說兩者「彼此」信任、保護 → <b>mutual affection</b> 互相的情感。"},
{n:35, a:"A", x:"fail to 後接原形動詞，且後面有 to longtime fans → <b>appeal to sb</b> 吸引某人。"},
{n:36, a:"D", x:"所有格 Stitch's 後面要名詞 → <b>alien characteristics</b> 外星人的特徵。"},
{n:37, a:"C", x:"his ___ quirky behavior：所有格和形容詞 quirky 之間，要修飾形容詞的副詞 → <b>distinctively quirky</b> 獨特古怪的。"},
{n:38, f:"Chances", a:"BC", x:"<b>Chances are (that) S + V</b> 很可能…，固定句型，放句首要大寫。"},
{n:39, a:"B", x:"<b>be well informed about N</b> 對…很了解，下半句 have little tolerance for poorly executed visual effects 呼應。"},
{n:40, a:"AC", x:"these ___ worlds：動畫世界是「虛構的」，要帶進 believable physical environment（逼真的實景）→ <b>imaginary</b>，和 physical 形成對比。"}
]}
]},

/* ───────── 四、篇章結構 ───────── */
{id:"struct", side:true, tab:"篇章結構", range:"41–48", title:"四、篇章結構", info:"第 41–48 題・每題 2 分・共 16 分",
groups:[
{label:"41–44 固態電池",
bank:[["A","Furthermore, these batteries may exhibit greater longevity."],["B","Nevertheless, commercializing this technology remains a daunting challenge."],["C","To overcome these hurdles, industry experts are turning to solid-state batteries."],["D","Manufacturers prefer advanced coolants to lower the temperature of liquid electrolytes."],["E","In contrast, solid-state batteries replace these hazardous electrolytes with solid materials."]],
text:[
"The global automotive industry is undergoing a major transformation as demand for electric vehicles (EVs) surges to unprecedented levels. Driven by stricter environmental regulations and a growing emphasis on sustainability, major automakers are stepping up their transition toward electric vehicles. However, the widespread adoption of electric cars is still limited by [[41|the relatively short driving ranges and long charging times]] associated with conventional batteries. {41} [[41|This emerging technology]] could transform the next generation of electric mobility.",
"The core difference between conventional lithium-ion batteries and solid-state batteries lies in their internal chemistry, particularly the electrolyte. Traditional lithium-ion batteries rely on a liquid electrolyte to transport ions between the anode and cathode. Although effective, [[42|these liquid electrolytes are often flammable]] and may increase the risk of fire if a battery is damaged or overheats. {42} [[42|This liquid-free design]] could substantially reduce the risk of leakage and fire, potentially making EVs safer for everyday use.",
"Beyond safety, solid-state technology offers several potential performance advantages. By supporting more compact battery designs and higher-capacity electrodes, it could significantly increase energy density. This means that electric cars equipped with solid-state batteries could travel farther on a single charge. Advances in battery design may also allow for shorter charging times. {43} [[43|Some designs may also withstand repeated charge cycles with less capacity loss, potentially extending battery lifespan.]]",
"{44} [[44|Manufacturing solid-state batteries remains complex and costly]] because production requires specialized equipment and carefully controlled conditions. Additionally, maintaining reliable contact between solid components during repeated charging and discharging presents a technical difficulty. Although some premium electric vehicles may adopt these batteries first, widespread production will require further technological advances and substantial cost reductions. Even with these obstacles, solid-state batteries could play an important role in the transition toward cleaner transportation."
], items:[
{n:41, a:"C", x:"前句講傳統電池的兩個限制（續航短、充電久）→ (C) 的 <b>these hurdles</b>；(C) 提到 solid-state batteries，後句 <b>This emerging technology</b> 就是回指它。"},
{n:42, a:"E", x:"前句說液態電解質易燃 → (E) 的 <b>these hazardous electrolytes</b>；In contrast 帶出固態電池改用固體材料，後句 <b>This liquid-free design</b> 回指。"},
{n:43, a:"A", x:"本段在列舉優點：能量密度 → 充電時間 → <b>Furthermore</b> 壽命更長（longevity）；後句「耐重複充放電、延長電池壽命」是在補充說明 longevity。"},
{n:44, a:"B", x:"前一段都在講優點，本段開始講困難（complex and costly、technical difficulty）→ 段首需要轉折 <b>Nevertheless</b>，(B) 當主題句。(D) 冷卻液文中完全沒有提到，是干擾選項。"}
]},
{label:"45–48 威尼斯",
bank:[["A","The land, however, could not simply regain its former elevation."],["B","Yet the growing fascination with Venice tells only part of the story."],["C","Protecting Venice also requires the public and private sectors to join hands."],["D","The threat to Venice comes not only from the sea but also from beneath the city."],["E","The operation and maintenance of this complex system, however, come at a high cost."]],
text:[
"Renowned for its picturesque canals, centuries-old bridges, and elegant gondolas, Venice has fascinated writers, painters, and travelers for generations. Enchanting though it appears, the city may one day become uninhabitable.",
"During the colder months, Venice often experiences <i>acqua alta</i>, or exceptionally high water, which can become more severe under strong winds. Streets disappear beneath water, businesses close, and residents struggle to go about their daily lives. {45} During the twentieth century, mainland factories [[45|pumped large quantities of groundwater]] for industrial use. This extraction compressed underground sediments and aggravated land subsidence, causing Venice to sink further relative to sea level. In 1966, the city experienced its worst recorded flood, with water levels reaching 1.94 meters above the local reference level. [[46|Industrial groundwater pumping was subsequently restricted]] by the Italian government. {46}",
"[[46|In 2019, another flood struck]], with water levels reaching 1.87 meters. More alarmingly, Venice experienced five floods with water levels exceeding 1.40 meters in that same year. To protect the city, engineers constructed [[47|MOSE, a system of movable flood barriers]] that first went into operation in 2020. {47} [[47|Such expenses]] pose an additional challenge to the city's long-term preservation efforts.",
"Ironically, the possibility of Venice's eventual disappearance has become part of its attraction. Water buses, known as vaporetti, transport visitors between its islands, while expensive meals and tourist taxes hardly discourage travelers. As concerns about the city's uncertain future mount, [[48|more tourists are eager to see its beauty]] before it changes forever. {48} [[48|Behind the crowds of visitors are residents who must confront the rising waters]] long after the tourists have gone home."
], items:[
{n:45, a:"D", x:"前面講海水倒灌（from the sea），後面講抽地下水造成地層下陷（from beneath the city）→ (D) <b>not only… but also…</b> 承上啟下。"},
{n:46, a:"A", x:"政府限制抽地下水之後，「然而」下陷的土地回不到原本的高度 → 所以下一段 2019 年又淹大水。<b>regain its former elevation</b> 呼應 sink further。"},
{n:47, a:"E", x:"(E) 的 <b>this complex system</b> 指前句的 MOSE；high cost 對應後句的 <b>Such expenses</b>。"},
{n:48, a:"B", x:"前句說遊客越來越多，後句說人潮背後是得面對淹水的居民 → <b>Yet</b>「觀光熱潮只是故事的一部分」。(C) 公私部門合作文中沒有提到，是干擾選項。"}
]}
]},

/* ───────── 五、閱讀測驗 ───────── */
{id:"read", side:true, tab:"閱讀測驗", range:"49–56", title:"五、閱讀測驗", info:"第 49–56 題・每題 2 分・共 16 分",
groups:[
{label:"49–52 南極探險", text:[
"Defined by frozen shores, bitter winds, and endless winter nights, Antarctica has long stood as one of Earth's most isolated and captivating regions. For centuries, explorers were fascinated by this <u>enigmatic region</u>, yet its extreme climate discouraged them from entering its interior. By the turn of the 20th century, however, curiosity had developed into fierce ambition, [[49|giving rise to the Heroic Age of Antarctic Exploration, a period marked by daring expeditions and extraordinary human endurance]].",
"During this era, several nations [[52|sought the prestige of reaching the South Pole first]]. The pursuit of national glory [[50|eventually <b>culminated</b> in a historic race]] between Norwegian explorer Roald Amundsen and British naval officer Robert Falcon Scott. [[52|On December 14, 1911]], Amundsen and his team became the first people to reach the geographic South Pole, [[52|relying on skilled skiers and well-trained sled dogs]] to cross the <u>frozen void</u>. Scott's party, [[52|which used motorized sledges and ponies]] during parts of its journey, [[52|arrived a month later]], only to discover the Norwegian flag already flying. Tragically, all five men died from exhaustion, starvation, and extreme cold on their return.",
"While these two expeditions sought national recognition, Australian explorer Sir Douglas Mawson pursued [[51|beyond the <u>charted zone</u> of the Southern Ocean before setting foot on the Antarctic continent]]. His mission turned disastrous when [[52|two companions died, leaving him alone]] with limited supplies. Despite severe frostbite and extreme hunger, Mawson trekked over 100 miles across the ice before finally reaching safety.",
"Another extraordinary survival story concerns Sir Ernest Shackleton. After pack ice crushed his ship in 1915, he led his crew across drifting ice floes. Together with five other men, Shackleton later sailed a small lifeboat approximately 800 miles through treacherous seas to South Georgia Island, where he organized efforts to rescue those left behind. Eventually, every member of his ship's crew survived.",
"[[49|Although their objectives differed, these adventurers expanded geographical knowledge and laid the foundations for modern Antarctic research. Their remarkable journeys demonstrated the determination and resilience required to survive]] in the <u>untamed wilderness</u> at the edge of the world."
], items:[
{n:49, s:"What is this passage mainly about?", o:["Modern scientific research on the extreme glacial climate in Antarctica.","The ways early Antarctic explorers sought to survive the extreme conditions there.","The adventures and survival stories of early Antarctic explorers during the Heroic Age.","The ultimate triumph of Norwegian tactics over British naval strategy in the polar race."], a:"C",
 x:"全文依序介紹英雄時代的 Amundsen 與 Scott、Mawson、Shackleton 的探險與求生故事。(A) 現代研究只在結尾一句帶過；(B) 文章沒有說明「求生的方法」；(D) 只是第二段的細節。"},
{n:50, s:"Which of the following is closest in meaning to “<b>culminated</b>” in the second paragraph?", o:["Had its origins.","Came to a halt.","Reached its peak.","Changed its course."], a:"C",
 x:"各國爭取榮耀，「最終」（eventually）演變成一場歷史性的競賽 → <b>culminate in N</b> 以…告終、達到最高點 = reached its peak。"},
{n:51, s:"Which of the following expressions does <b>NOT</b> refer to Antarctica in the passage?", o:["Frozen void.","Charted zone.","Enigmatic region.","Untamed wilderness."], a:"B",
 x:"Mawson 先越過南冰洋「已被測繪的海域」（charted zone of the Southern Ocean），之後才登上南極大陸，所以 charted zone 指的是海域，不是南極。其他三個都是南極的代稱。"},
{n:52, s:"Which of the following statements is true according to the passage?", o:["Scott's expedition arrived at the geographic South Pole in January 1911.","Both Mawson and Shackleton guided their companions to safety in the end.","Heroic Age explorers journeyed into Antarctica with pure scientific ambition.","Both Amundsen's and Scott's expeditions utilized animals during their journeys."], a:"D",
 x:"Amundsen 用雪橇犬（sled dogs），Scott 用小馬（ponies）→ 都用了動物。(A) Amundsen 1911 年 12 月抵達，Scott 晚一個月 → 1912 年 1 月；(B) Mawson 的兩位同伴死亡；(C) 文中說他們追求的是國家榮耀（prestige、national glory），不是單純的科學目的。"}
]},
{label:"53–56 樹冠羞避", text:[
"Crown shyness is a natural phenomenon in which neighboring tree crowns are separated by narrow, channel-like gaps. [[55|This pattern is observed in certain tree species in Southeast Asia, Australia, and North America.]] Continuous canopies, by comparison, form when neighboring tree crowns touch or overlap, creating an unbroken layer of foliage above the forest floor. [[53 55|The arrangement of tree crowns plays a significant role in shaping the conditions beneath the forest canopy.]]",
"Two main mechanisms have been proposed to explain crown shyness. [[54|The gaps may develop when strong winds cause neighboring branches to collide repeatedly]], damaging young shoots and preventing them from growing toward one another. Another possible explanation is that trees detect nearby vegetation through changes in light and adjust their growth patterns accordingly. Whatever the exact cause may be, these gaps offer several ecological benefits. [[56|They allow more sunlight to reach the forest floor]], creating favorable conditions for light-demanding plants. In addition, [[54|the gaps both improve air circulation and reduce the spread of leaf-eating insects as well as certain fungal diseases]] between neighboring trees.",
"Continuous canopies influence forest ecosystems differently. Their dense foliage intercepts much of the sunlight before it reaches the ground, [[56|helping maintain cooler, more humid conditions beneath the trees]]. Such environments favor shade-tolerant plants over species that require abundant light. Furthermore, [[54|connected branches provide pathways for certain animals to travel between trees]] without descending to the ground. These factors make continuous canopies important habitats for species adapted to shaded forest environments.",
"[[53|Neither canopy pattern is necessarily superior in ecological terms, as each creates conditions that favor different species.]] [[56|In forests where both patterns occur, they can provide different habitats within the same ecosystem.]]"
], items:[
{n:53, s:"Which of the following is the best title for the passage?", o:["The Forces That Affect Forests.","Diverse Ways Forests Support Life.","Nature's Search for Ecological Balance.","The Struggle for Survival in Forest Ecosystems."], a:"B",
 x:"全文比較兩種樹冠型態如何各自為「不同物種」創造合適的環境，結論是兩者並無優劣 → 森林以多種方式支持生命。(A) 只對應第二段的成因（風）；(C)(D) 文中都沒有談。"},
{n:54, s:"Which of the following cause-and-effect relationships is <b>NOT</b> mentioned in the passage?", o:["Connected branches → Easier animal movement between trees","Repeated branch collisions → Gaps between tree crowns","Increased sunlight → Reduced spread of fungal diseases","Gaps between tree crowns → Improved air circulation"], a:"C",
 x:"文中是「縫隙（gaps）」減少真菌疾病的傳播，不是「陽光增加」造成的。把兩個並列的結果硬接成因果，是因果題常見的陷阱。"},
{n:55, s:"Which of the following questions can be answered based on the passage?", o:["In which countries can each canopy pattern be found?","Which tree species are most likely to exhibit crown shyness?","How do crown shyness and continuous canopies affect forest ecosystems?","Why are continuous canopies more common than crown shyness in forests?"], a:"C",
 x:"第二、三段分別說明兩種樹冠對生態的影響。(A) 文中只列出 crown shyness 的地區，而且是區域不是國家；(B) 只說 certain tree species，沒有說是哪些；(D) 文中沒有比較兩者哪個常見。"},
{n:56, s:"What can be inferred from the passage?", o:["The growth of fungi relies on humid conditions.","A forest may contain both shaded and sunlit areas.","Plant diseases seldom occur in continuous canopies.","Sunlight and air circulation benefit all plants in forests."], a:"B",
 x:"最後一句：兩種型態可以出現在同一個森林 → 同一座森林裡可以同時有遮蔭處（continuous canopies）與向陽處（crown shyness 的縫隙）。(A)(C) 文中沒有提到；(D) all plants 過度推論，喜陰植物（shade-tolerant plants）就不需要大量陽光。"}
]}
]},

/* ───────── 第貳部分：混合題 ───────── */
{id:"mix", tab:"混合題", range:"57–60", title:"第貳部分：混合題", info:"第 57–60 題・共 10 分（57 選擇 2 分、58–59 填充 6 分、60 簡答 2 分）",
groups:[
{label:"57–60 培養肉",
text:["Cultivated meat, also known as lab-grown meat, has sparked online discussions about whether consumers are willing to try this alternative food. The following eight comments express different attitudes toward cultivated meat."],
cards:[
["A","Olivia","Absolutely YES! Cultivated meat is made from animal cells, so [[57|fewer animals would be killed for food]]. Even if it costs more or tastes a little different, I'd still try it."],
["B","Brandon","I'm not opposed to the idea itself. What concerns me most is whether large-scale production [[57|would use less land and water than conventional farming]]. [[58|If further studies confirm its environmental benefits, I'd probably try it.]]"],
["C","Chloe","Even if scientists could guarantee that cultivated meat poses [[57|no health risks]] (though I highly doubt it), [[59|I would still refuse it]]. Food should come from traditional farms, not laboratories that grow animal tissue. My objection is simply a matter of personal preference."],
["D","Daniel","I am curious about cultivated meat, but [[57|its price is still unreasonably high]]. [[58|I would consider it only if it becomes more affordable.]] I also have doubts about its flavor. Could it taste as good as conventional meat?"],
["E","Evelyn","I'm a Buddhist, so I believe in [[60|reincarnation]]. Who knows? I might be reborn as a cow in my next life, and I certainly wouldn't want to end up on someone's dinner plate! Even if no animals are killed, cultivated meat still comes from animal cells. [[57 59|It doesn't fit with my religious beliefs.]]"],
["F","Felix","My doctor advised me to [[57|eat only natural and unprocessed foods]], and I've followed his advice ever since. [[59|I see no reason to make an exception for lab-grown meat.]]"],
["G","Grace","I've heard that cultivated meat might cause cancer, and honestly, I'm not sure what to believe. Some reports say it's better for the environment, while others say the opposite. I'm also not sure if it's as nutritious as regular meat. [[59|With so many unanswered questions, I have no intention of trying cultivated meat.]]"],
["H","Henry","I think it is savage to kill animals simply to satisfy our appetite, so cultivated meat meets my ethical standards. I love trying new foods, so why not?"]
],
items:[
{n:57, s:"Which of the following concerns is <b>NOT</b> mentioned in any of the eight comments?（選擇題，2 分）", o:["Animal Welfare","Environmental Impact","Convenience","Health and Nutrition","Religion","Affordability"], a:"C",
 x:"逐一對照：動物福利 Olivia、Henry；環境 Brandon、Grace；健康營養 Chloe、Felix、Grace；宗教 Evelyn；價格 Daniel。只有「方便性」沒有人提到。"},
{n:58, qn:"58–59", s:"Based on comments (A)–(H), classify the eight respondents according to their attitudes toward cultivated meat. <u>Letters (A) and (H) are given as examples. Use each of the remaining six letters only once.</u> The order of the letters within each category does not matter.（填充題，6 分）<table class='tbl'><tr><th>Attitude Toward Cultivated Meat</th><th>Respondents</th></tr><tr><td>Willing to accept or try it</td><td>A, H (Example)</td></tr><tr><td>Willing to consider it under certain conditions</td><td>{58}</td></tr><tr><td>Unwilling to accept or try it</td><td>{59}</td></tr></table>", h:"(1) (2)", f:"B、D", a:"B、D",
 x:"關鍵是條件句：Brandon「<b>If</b> further studies confirm…, I'd probably try it」；Daniel「I would consider it <b>only if</b> it becomes more affordable」。兩格順序不拘。"},
{n:59, h:"(3) (4) (5) (6)", f:"C、E、F、G", a:"C、E、F、G",
 x:"Chloe：I would still refuse it；Evelyn：doesn't fit with my religious beliefs；Felix：no reason to make an exception；Grace：no intention of trying。四格順序不拘。注意 Grace 雖然提到環境，但最後是明確拒絕，不是「有條件考慮」。"},
{n:60, s:"Which word in the comments means “the belief that a dead person's spirit returns to life in another body”?（簡答題，2 分） {60}", f:"reincarnation", a:"reincarnation",
 x:"Evelyn：I believe in <b>reincarnation</b>（輪迴轉世），下一句 reborn as a cow in my next life 是線索。要寫原文的字，拼字要正確。"}
]}
]},

/* ───────── 第參部分：非選擇題 ───────── */
{id:"open", tab:"非選擇題", range:"61–72", title:"第參部分：非選擇題", info:"字彙填空 61–70 每題 1 分・中譯英 71–72 共 8 分",
groups:[
{label:"字彙填空 61–70", items:[
{n:61, s:"A massive wave {61} away hundreds of houses along the coast, and many families lost their homes.", h:"s___t", f:"swept", a:"swept",
 x:"<b>sweep away</b> 沖走、捲走；過去式 sweep–swept–swept，後面 lost 是過去式，時態要一致。"},
{n:62, s:"He deliberately {62} his opponent online with insulting comments to make him angry and draw him into an argument.", h:"p___ked", f:"provoked", a:"provoked",
 x:"<b>provoke</b> 激怒、挑釁（n. provocation, adj. provocative）。deliberately（故意地）、insulting comments 是線索。"},
{n:63, s:"Farmers use special chemicals to {63} the growth of crops so that they can harvest them sooner and meet market demand.", h:"a___e", f:"accelerate", a:"accelerate",
 x:"<b>accelerate</b> 加速（n. acceleration）。harvest them sooner 是線索。"},
{n:64, s:"The woman was {64} by memories of the tragic accident and struggled to sleep peacefully for years afterward.", h:"t___ted", f:"tormented", a:"tormented",
 x:"<b>be tormented by N</b> 受…折磨。注意不要寫成 tortured（拷打，多指肉體），字首字尾也對不上。"},
{n:65, s:"Political {65} has forced many people to flee their homes, as the government denies them basic freedoms and executes those who protest.", h:"o___n", f:"oppression", a:"oppression",
 x:"<b>political oppression</b> 政治壓迫（v. oppress, adj. oppressive）。主詞位置要名詞，常見錯誤是寫成動詞 oppress。"},
{n:66, s:"Word-for-word translations often sound unnatural because they follow the original text too {66} without considering differences in grammar and cultural context.", h:"l___ly", f:"literally", a:"literally",
 x:"<b>literally</b> 照字面地、逐字地。Word-for-word 是線索；拼字注意 lite<b>ra</b>lly 中間的 ra。"},
{n:67, s:"During election campaigns, some desperate candidates spread {67} rumors about their opponents to damage their reputations and gain votes.", h:"v___s", f:"vicious", a:"vicious",
 x:"<b>vicious rumors</b> 惡毒的謠言；vicious circle 惡性循環。注意不要和 visible、various 混淆。"},
{n:68, s:"The nursing home respects elderly residents' privacy and preserves their {68} even when they require help with personal care.", h:"d___y", f:"dignity", a:"dignity",
 x:"<b>preserve／maintain one's dignity</b> 維護尊嚴。"},
{n:69, s:"The government invested heavily in public {69}, such as roads, bridges, and water supply systems, to support the city's rapid growth.", h:"i___e", f:"infrastructure", a:"infrastructure",
 x:"<b>infrastructure</b> 基礎建設（不可數）。such as roads, bridges… 就是例子。"},
{n:70, s:"In his famous “I Have a Dream” speech, Martin Luther King Jr. used powerful {70} devices, such as repetition and metaphors, to inspire millions to demand racial equality.", h:"r___l", f:"rhetorical", a:"rhetorical",
 x:"<b>rhetorical devices</b> 修辭技巧（n. rhetoric）；rhetorical question 修辭性問句。"}
]},
{label:"中譯英 71–72", note:"連貫式翻譯・每題 4 分", items:[
{n:71, t:"tr", s:"心胸開放的人會擁抱不同觀點，而心胸狹窄的人則排斥相反意見。", f:"參考譯文", a:"譯",
 r:"Open-minded people embrace different viewpoints, while narrow-minded people reject opposing opinions.",
 rs:["People who are open-minded embrace different points of view, while those who are narrow-minded reject opposing opinions.","Broad-minded people welcome diverse perspectives, whereas narrow-minded people refuse to accept contrary views.","Those with an open mind embrace different viewpoints, but those with a narrow mind reject opinions that differ from their own.","While open-minded people embrace different viewpoints, closed-minded people reject opposing ideas."],
 alt:["open-minded → broad-minded","embrace → welcome／accept","viewpoints → perspectives／points of view","while → whereas","narrow-minded → closed-minded","reject → refuse to accept","opposing opinions → contrary／conflicting views"],
 x:"兩個對比的句子用 <b>while／whereas</b> 連接，前面加逗號。「擁抱」直接用 embrace；「心胸開放的人」用 open-minded people，不需要寫成 people who have an open mind。"},
{n:72, t:"tr", s:"前者會從別人的批評中學習，而後者卻把這些話當成人身攻擊。", f:"參考譯文", a:"譯",
 r:"The former learn from others' criticism, whereas the latter take these remarks as personal attacks.",
 rs:["The former learn from the criticism of others, while the latter regard these remarks as personal attacks.","The former learn from others' criticism, but the latter see such comments as attacks on them personally.","The former learn lessons from others' criticism, whereas the latter view these comments as personal attacks.","Open-minded people learn from criticism, while narrow-minded people treat it as a personal attack."],
 alt:["learn from others' criticism → learn from criticism from others","take A as B → regard／see／view A as B","these remarks → such comments","whereas → but","personal attacks → attacks on them personally"],
 x:"<b>the former／the latter</b> 指上一句的兩種人（複數），動詞用 learn、take，不加 s。「把 A 當成 B」：<b>take／regard／see A as B</b>。這兩句要和 71 題連貫，人稱和時態要一致。"}
]}
]},

/* ───────── 答案總表 ───────── */
{id:"key", tab:"答案總表", range:"1–72", title:"答案總表", info:"點格子顯示答案，或用「全部顯示」", key:true}
]
}
];
