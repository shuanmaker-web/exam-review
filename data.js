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
,
{
id: "bbk115-e3",
name: "北北基模考 E3",
sub: "北北基 115 學年度第二次學測聯合模擬考試・英文考科（115-E3）",
secs: [

/* ───────── 一、詞彙題 ───────── */
{id:"voc", tab:"詞彙題", range:"1–10", title:"一、詞彙題", info:"第 1–10 題・每題 1 分・共 10 分",
groups:[
{label:"1–5", items:[
{n:1, s:"Pearl checked the mailbox every day after placing an order online, and when the {1} finally arrived, she tore it open excitedly.",
 o:["cargo","bundle","parcel","luggage"], g:["（船、飛機的）貨物","一捆；一束","包裹","行李"], a:"C",
 x:"網購、每天查看信箱、拆開 → 寄來的「包裹」。<b>parcel</b>＝package。cargo 是大宗貨運，luggage 是旅行行李，都不會寄到信箱。"},
{n:2, s:"Chloe looks surprisingly {2} in that black dress. Is it the color, or has she actually lost some weight?",
 o:["superior","eloquent","expressive","slender"], g:["較優秀的","口才好的","富有表情的","苗條的"], a:"D",
 x:"後句 has she actually lost some weight（真的瘦了嗎）是線索 → 穿黑洋裝看起來很「苗條」。<b>slender</b>＝slim。"},
{n:3, s:"Doctors warn that the painkiller contains a highly addictive {3} that could leave patients dependent on it within weeks.",
 o:["composition","substance","resource","presence"], g:["組成；作品","物質","資源","存在；出席"], a:"B",
 x:"止痛藥含有容易成癮的「物質」。<b>an addictive substance</b>；substance abuse 是藥物濫用。leave sb dependent on N 使某人依賴…。"},
{n:4, s:"If you prefer a milder flavor, you can {4} the chili powder from the recipe when you make the Thai curry.",
 o:["withdraw","dismiss","neglect","omit"], g:["提（款）；撤回","解散；不予考慮","忽視；疏忽","省略；刪去"], a:"D",
 x:"想要口味溫和一點 → 從食譜中「省略」辣椒粉。<b>omit A from B</b> 從 B 中刪去 A（n. omission）。neglect 是「疏忽、沒照顧好」，是不小心的，不是刻意不加。"},
{n:5, s:"Don’t put those clothes into the closet while they are still {5}. Otherwise, they may start to smell.",
 o:["damp","stale","coarse","rusty"], g:["潮濕的","不新鮮的；陳腐的","粗糙的","生鏽的"], a:"A",
 x:"衣服還「濕」就收進衣櫃會發臭。<b>damp</b>＝slightly wet。stale 形容食物、空氣不新鮮，不是收衣服前的狀態。"}
]},
{label:"6–10", items:[
{n:6, s:"The English final exam contains 100 multiple-choice questions; it’s {6} impossible to finish them all in just one hour!",
 o:["urgently","practically","intensively","roughly"], g:["緊急地","幾乎；實際上","密集地","粗略地；大約"], a:"B",
 x:"一小時寫一百題「幾乎」不可能。<b>practically impossible</b>＝almost／virtually impossible。roughly 修飾數字（roughly 100），不修飾 impossible。"},
{n:7, s:"I can’t explain how I knew. I just had an {7} that Lily would cancel the date before she even called me.",
 o:["association","explanation","observation","intuition"], g:["聯想；協會","解釋","觀察","直覺"], a:"D",
 x:"I can’t explain how I knew（說不出為什麼知道）→ 是「直覺」。<b>have an intuition that + 子句</b>（adj. intuitive）。explanation 和前句「無法解釋」矛盾。"},
{n:8, s:"It’s hard to find a physical bookstore now, as so many have been forced to {8} operations due to competition from online sellers.",
 o:["mend","resume","cease","vary"], g:["修補","恢復；重新開始","停止","變化"], a:"C",
 x:"實體書店難找，因為很多被迫「停止」營業。<b>cease operations</b> 停業（n. ceasefire 停火）。resume operations 是「恢復營業」，方向相反。"},
{n:9, s:"It was such an {9} day for a picnic, with soft sunshine, a gentle breeze, and clear, cloudless skies.",
 o:["available","agreeable","eligible","evident"], g:["可取得的；有空的","宜人的；令人愉快的","有資格的","明顯的"], a:"B",
 x:"陽光柔和、微風、晴空 → 「宜人的」野餐天。<b>agreeable weather／day</b>。注意冠詞 an，四個選項都以母音開頭，要靠語意判斷。"},
{n:10, s:"The dishonest police officer {10} an innocent man for the robbery by secretly placing stolen jewelry in his apartment.",
 o:["framed","provoked","suspected","pursued"], g:["陷害；栽贓","激怒；引起","懷疑","追捕；追求"], a:"A",
 x:"偷偷把贓物放進無辜者的公寓 → 「栽贓」。<b>frame sb for N</b> 誣陷某人犯某罪。suspect 是 suspect sb <b>of</b> N，介系詞不合。"}
]}
]},

/* ───────── 二、綜合測驗 ───────── */
{id:"cloze", side:true, tab:"綜合測驗", range:"11–20", title:"二、綜合測驗", info:"第 11–20 題・每題 1 分・共 10 分",
groups:[
{label:"11–15 頻率錯覺", text:[
"Have you ever heard a new song or learned a new word, and [[11|suddenly it seems that you’re hearing or seeing it everywhere]]? You might be tempted to call it {11}, or even interpret it as some sign from the universe, but there’s actually a term for this occurrence: the Baader-Meinhof phenomenon.",
"The name can be traced back to 1994, when someone noticed the German far-left group “Baader-Meinhof” mentioned twice within a single day shortly after first hearing of it. He wrote in to a newspaper, many others related, and the unusual label {12}. [[12|Now, the Baader-Meinhof phenomenon has a more clinical term]]: frequency illusion.",
"Two cognitive processes are at work in creating the illusion. The first is selective attention: [[13|the brain’s tendency to focus on something newly learned]] and {13} everything else. Once it enters our awareness, the brain prioritizes it even though it has always been there. Confirmation bias then strengthens this effect. As we expect to see the new thing more often each {14} sighting [[14|confirms our belief]] that the world is suddenly filled with what has caught our eye.",
"The Baader-Meinhof phenomenon may grow troubling if left unchecked. For instance, a newly diagnosed patient may over-report symptoms they have always had. To be frank, {15} to turn off this mechanism, [[15|as it is a part of how the brain operates]]. But understanding this can remind us that our perception is rarely objective. Next time the world seems to echo back what you’ve just learned, pause: the frequency hasn’t changed. Your attention has."
], items:[
{n:11, o:["a shocking revelation","a popular myth","a curious coincidence","an unexpected encounter"], g:["驚人的揭露","流行的迷思","奇妙的巧合","意外的相遇"], a:"C",
 x:"剛學會的字突然到處都看得到 → 你可能會說這是「奇妙的巧合」，甚至當成宇宙的徵兆。<b>a curious coincidence</b>（curious 在此是「奇怪的」）。encounter 是遇見人，不是對這種現象的稱呼。"},
{n:12, o:["stuck","retained","reserved","forwarded"], g:["（名稱）沿用下來","保留；保持","預訂；保留","轉寄"], a:"A",
 x:"很多人投書附和，這個特別的名稱就「沿用下來」了，後句 Now…has a more clinical term 也證明這名稱一直被使用。<b>the name／label stuck</b>（stick 不及物：被沿用）。retain 是及物動詞，後面要有受詞。"},
{n:13, o:["single out","tune out","pitch in","give in"], g:["挑出；單獨挑選","不理會；忽略","出力幫忙","讓步；屈服"], a:"B",
 x:"選擇性注意：大腦專注在新學的東西，並「忽略」其他一切。focus on A and <b>tune out</b> everything else，前後語意相對。single out 是「特別挑出」，方向剛好相反。"},
{n:14, o:["subsequent","automatic","dynamic","fundamental"], g:["隨後的；後續的","自動的","有活力的","基本的"], a:"A",
 x:"確認偏誤：我們預期會更常看到它，於是「之後」每一次看見都證實了這個想法。<b>each subsequent sighting</b> 每一次後續的目擊（adv. subsequently）。"},
{n:15, o:["it’s never too late","there’s a need","it’s worth a try","there’s no way"], g:["永遠不嫌晚","有必要","值得一試","不可能；沒辦法"], a:"D",
 x:"as 表原因：因為這是大腦運作的一部分 → 「沒辦法」關掉這個機制。<b>there’s no way to V</b> 不可能…。下一句 But understanding this can remind us 也表示只能「理解」它，無法關閉。"}
]},
{label:"16–20 怪奇物語", text:[
"Flickering lights, a missing child, a strange girl with psychic powers, and a terrifying monster that shouldn’t exist. From its very first episode, Stranger Things puts viewers {16}, and [[16|never quite lets them relax again]]. Since its debut on Netflix in July 2016, the show has grown into one of the most talked-about television series in recent memory, inspiring fan theories, themed merchandise, and a cultural obsession that [[17|few shows]] {17}.",
"So what explains its extraordinary appeal? The ingredients are many. [[18|Masterful ‘80s nostalgia, a lovable cast, genuinely terrifying monsters, and a beating heart of friendship and loyalty]], skillfully woven into every episode, [[18|all]] {18} their part. Stranger Things is set in a world that feels instantly familiar and deeply relatable. Hawkins, the town where all the stories take place, looks like every small American town. The electronic soundtrack, the warm visuals, and the deliberate {19} [[19|to some beloved films and novels that audiences would immediately recognize, like E.T., The Goonies, and the works of Stephen King]], work together to evoke a fond childhood memory for viewers young and old.",
"At its core, Stranger Things is a story about what it means to grow up. The characters’ bonds and stubborn loyalties tap into something universal. When watching the characters fight against evil, audiences root for them as if rooting for old friends. [[20|That emotional investment]] built across multiple seasons is, {20}, [[20|what transformed a clever Netflix original into a once-in-a-generation phenomenon]]."
], items:[
{n:16, o:["at a loss","on edge","on the spot","at risk"], g:["不知所措","緊張不安","當場；立刻","有危險"], a:"B",
 x:"從第一集就讓觀眾「緊張不安」，而且再也沒讓他們放鬆過（never quite lets them relax again）。<b>put sb on edge</b> 使人神經緊繃。at a loss 是「困惑、不知道怎麼辦」，和 relax 不成對比。"},
{n:17, o:["are most likely to form","have hardly become","have yet to develop","have ever achieved"], g:["最有可能形成","幾乎沒有成為","尚未發展出","曾經達到過"], a:"D",
 x:"a cultural obsession that <b>few shows have ever achieved</b>：很少影集「曾經達到」的文化熱潮，強調它的成就罕見。few 本身已有否定意味，再接 hardly／have yet to 會變成雙重否定，語意矛盾。"},
{n:18, o:["to play","playing","play","played"], g:["不定詞","現在分詞","原形（複數動詞）","過去式／過去分詞"], a:"C",
 x:"找主要動詞：主詞是前面列出的四項元素，<b>all</b> 是同位語（它們全部），skillfully woven into every episode 是插入的分詞片語 → 句子還缺動詞，主詞複數、描述現在 → <b>play</b>。<b>play one’s part</b> 發揮作用。"},
{n:19, o:["references","promotion","contributions","expansion"], g:["提及；致敬","促銷；升遷","貢獻","擴展"], a:"A",
 x:"後面列出觀眾一看就認得的經典電影、小說（E.T.、The Goonies、Stephen King）→ 刻意「致敬、引用」。<b>references to N</b> 對…的提及。contribution to 語意不通：影集沒有「貢獻」給這些作品。"},
{n:20, o:["in due time","against all odds","above all else","for the time being"], g:["在適當的時候","儘管困難重重","最重要的是","暫時"], a:"C",
 x:"第二段列了很多成功因素，最後一段說情感投入「最重要」，是讓它成為現象級作品的關鍵。<b>above all (else)</b> 最重要的是。against all odds 指克服困難，文中沒有提到困難。"}
]}
]},

/* ───────── 三、文意選填 ───────── */
{id:"fill", side:true, tab:"文意選填", range:"21–30", title:"三、文意選填", info:"第 21–30 題・每題 1 分・共 10 分",
groups:[
{label:"腸腦連結",
bank:[["A","in check","phr. 受到控制"],["B","hospitable","adj. 適宜生存的；好客的"],["C","nutrition","n. 營養"],["D","exchange","v. 交換"],["E","present","adj. 存在的"],["F","investigation","n. 研究；調查"],["G","arise","v. 出現；發生"],["H","enhance","v. 提升；增強"],["I","lead","n. 帶領；引導"],["J","in action","phr. 在運作中"]],
text:[
"Have you ever had [[21|butterflies in your stomach or a sudden urge to go to the bathroom when nervous]]? If so, you’ve experienced the gut-brain connection {21}. For decades, scientists assumed [[22|the gut simply followed]] the brain’s {22}. [[22|But research now suggests that the trillions of microbes in the digestive tract exert considerable control over the brain as well.]]",
"These microbes, collectively known as the gut microbiome, do far more than simply [[23|help digest food]] to provide {23}. Through multiple channels, they constantly interact with the brain. Most directly, they {24} [[24|signals with the brain via the vagus nerve, a physical link between the brain and the gut]]. These microbes also influence the production of neurotransmitters like serotonin and GABA, both of which assist in the regulation of mood, stress, and memory. Additionally, the microbiome works with the immune system to [[25|keep inflammation]] {25}, [[25|preventing it from interfering with normal brain function]]. A balanced microbiome supports healthy brain function; however, [[26|when this delicate balance is disrupted, cognitive and emotional problems may]] {26}.",
"Animal research has shown that mice raised without any gut bacteria tend to be more anxious, less sociable, and more hyperactive, with a reduced ability to learn or remember. Yet after specific probiotics are introduced, they show improved social and cognitive function. Human studies also suggest probiotics’ potential for boosting memory and stabilizing mood, but [[27|they remain limited in scale and require further]] {27}. In contrast, long-term antibiotic use, which can wipe out [[28|beneficial bacteria originally]] {28} [[28|in the gut]], has been linked to poorer cognitive performance and mental health issues.",
"To {29} [[29|our cognitive and emotional well-being]], we can nurture the gut microbiome through simple daily habits. Consuming fiber-rich and fermented foods, getting adequate sleep, and engaging in regular exercise all help create a(n) {30} [[30|environment for beneficial gut bacteria]]. By taking good care of the gut microbiome, we are investing in both our mental and cognitive health."
], items:[
{n:21, a:"J", x:"緊張時胃裡七上八下、突然想上廁所 → 你已經體驗過腸腦連結「實際運作」了。句子已完整（experienced the connection），空格只能放副詞性片語 → <b>in action</b>。"},
{n:22, a:"I", x:"the brain’s ___：所有格後面要名詞。腸道只是「跟隨」大腦的指揮 → <b>follow sb’s lead</b> 聽從某人帶領（lead 在此是名詞）。下一句 But…microbes exert control over the brain as well 是反轉。"},
{n:23, a:"C", x:"provide 後面要名詞：幫忙消化食物以提供「營養」→ <b>nutrition</b>（adj. nutritious）。"},
{n:24, a:"D", x:"主詞 they 後缺動詞，後面接 signals with the brain → <b>exchange A with B</b> 和 B 交換 A；迷走神經是腸腦之間的實體連結，訊號雙向往來。"},
{n:25, a:"A", x:"<b>keep N in check</b> 控制、抑制…。後面 preventing it from interfering with brain function（防止它干擾大腦）說明控制發炎的目的。"},
{n:26, a:"G", x:"助動詞 may 後接原形動詞，且句子不缺受詞 → 不及物動詞：平衡被打亂時，認知與情緒問題可能「出現」→ <b>arise</b>。"},
{n:27, a:"F", x:"further 後面要名詞：人體研究規模有限，需要「進一步研究」→ <b>further investigation</b>。"},
{n:28, a:"E", x:"bacteria originally ___ in the gut：省略 which are 的形容詞片語 → 原本「存在」於腸道的益菌。<b>present</b> 作形容詞「在場的、存在的」，要放在名詞後面。"},
{n:29, a:"H", x:"To + 原形動詞，受詞是 well-being → 為了「提升」認知與情緒健康。<b>enhance</b>＝improve。"},
{n:30, a:"B", x:"a(n) ___ environment：冠詞與名詞之間要形容詞；能讓益菌生存的「適宜」環境 → <b>hospitable</b>（以 h 發音開頭，所以題目寫 a(n)）。"}
]}
]},

/* ───────── 四、篇章結構 ───────── */
{id:"struct", side:true, tab:"篇章結構", range:"31–34", title:"四、篇章結構", info:"第 31–34 題・每題 2 分・共 8 分",
groups:[
{label:"31–34 Z 世代與絨毛玩具",
bank:[["A","Loneliness is an equally pressing issue for Gen Z."],["B","Rather, this trend reflects an adaptive coping mechanism."],["C","This explanation, however, only captures part of the picture."],["D","As a result, many Gen Zers have abandoned traditional milestones like homeownership."],["E","Gen Zers are defining traditional notions of success and social status on their own terms."]],
text:[
"Walk into any Gen Zer’s bedroom today and you might find shelves lined with collectibles — plushies like Labubu and Jellycat. Clearly, plush toys are no longer just for kids. This trend reflects something deeper about the generation driving it.",
"[[31|On the surface, this phenomenon is fueled by nostalgia.]] Plush toys offer a rare source of uncomplicated happiness in an overwhelming world. [[31|Psychologists interpret this as a form of the “Peter Pan effect,”]] where young adults cling to childhood artifacts to escape the responsibilities of maturity. {31}",
"[[31|The economic realities facing Gen Z shed further light on this trend.]] Many feel they cannot afford the kind of adult life they had once imagined. [[32|Economic turmoil and skyrocketing costs of living have put immense pressure on them]], while footage of war on social media deepens their sense of uncertainty and instability. {32} [[32|Rather than saving for goals that now feel unattainable, they redirect their income toward small, manageable sources of happiness.]]",
"{33} For many, buying and collecting plush toys offers unexpected [[33|relief from it]]. By joining online collector communities and attending immersive pop-up events, they transform solitary objects into shared social currency and [[33|gain a sense of belonging]] that modern life often fails to provide.",
"[[34|The popularity of plushies among Gen Z is not a sign of immaturity.]] {34} [[34|Faced with uncertainty and pressure, they are finding new ways to experience joy and connection.]] While these choices may seem childish at times, they reveal a deliberate effort to build meaning in an increasingly unpredictable world."
], items:[
{n:31, a:"C", x:"本段說表面上是懷舊、彼得潘效應；下一段開頭 shed <b>further</b> light（進一步說明）帶出經濟因素 → 中間要 (C)：<b>This explanation</b> 回指懷舊的解釋，<b>however, only…part of the picture</b> 說它只說明了一部分，順勢接到下一段。"},
{n:32, a:"D", x:"前句：經濟動盪、生活成本飆漲帶來巨大壓力（原因）→ (D) <b>As a result</b> 放棄買房等傳統里程碑（結果）→ 後句 Rather than saving for goals that now feel unattainable 的 goals 就是 (D) 的 milestones。"},
{n:33, a:"A", x:"段首要引出新主題。後句 relief from <b>it</b>、a sense of belonging → it 指「孤獨」→ (A)。<b>equally</b> pressing 表示與前段的經濟壓力並列，是另一個同樣嚴重的問題。"},
{n:34, a:"B", x:"前句 <b>not</b> a sign of immaturity → (B) <b>Rather</b>（而是）反映一種調適機制；後句「面對不確定與壓力，找到新的方式獲得快樂與連結」正是在說明 coping mechanism。(E) 談成功與社會地位的定義，文中沒有討論，是干擾選項。"}
]}
]},

/* ───────── 五、閱讀測驗 ───────── */
{id:"read", side:true, tab:"閱讀測驗", range:"35–46", title:"五、閱讀測驗", info:"第 35–46 題・每題 2 分・共 24 分",
groups:[
{label:"35–38 恐狼復活？", text:[
"Their names are Romulus, Remus and Khaleesi, and they’re the first dire wolves to walk the Earth in over 10,000 years — [[35|or at least that’s what one biotech company would like you to believe]].",
"In 2024, Colossal Biosciences announced the births of three dire wolves, extinct since the last ice age. While the young wolves have sparked great hype on social media, [[35|what Colossal did is not genuine de-extinction, but a case of conservation-washing]]. Its scientists extracted dire wolf DNA from ancient fossilized remains. After careful analysis, [[36|they isolated a handful of genes]] by identifying key genetic markers. They then edited <b>those</b> into the genomes of modern grey wolves. The modified cells were used to create embryos, which were implanted into surrogate dogs. [[38|The pups exhibit some traits of dire wolves: broader shoulders, larger bodies and pale coats.]] Impressive as this technological feat is, these pups are, at best, hybrids. [[35|Colossal’s claim that it has brought back a once-eradicated species for the first time in human history is misleading.]] It’s simply a ploy of clever marketing and emotional appeal.",
"Before the dire wolf project, Colossal used a similar technique to engineer a “wooly mouse” — a rodent genetically modified to have mammoth-like pelts. As the leading company in the growing de-extinction movement in the US, it promises that its technologies will help restore ecological balance and bring back other extinct creatures. Meanwhile, in Europe, a group of startups is [[37|applying technology in more grounded, practical ways]]. For instance, Stream Ocean from Switzerland has developed facial recognition software to monitor fish species, and Germany’s Soilytix tracks soil health using environmental DNA. [[37|This is where technology can genuinely support biodiversity restoration]] — not through Frankensteinian genetic manipulations.",
"Colossal has broadcast the message that extinction is reversible, but it’s not. [[35|This may create a dangerous distraction from proven solutions to the biodiversity crisis.]] The Trump administration has already cited Colossal’s claims as an excuse to reduce endangered species protections. While the public marvels at the adorable “dire-ish” wolves, biodiversity loss is snowballing. Instead of playing God with long-extinct creatures, [[35|humanity’s true priority should be to safeguard existing biodiversity and restore what’s been damaged]]."
], items:[
{n:35, s:"What is the main purpose of the passage?", o:["To voice concerns about a misleading biotech project.","To criticize a policy on endangered species protection.","To urge the public to protest against a biotech company.","To call for stricter restrictions on acts of conservation-washing."], g:["對一個誤導人的生技計畫表達疑慮。","批評一項瀕危物種保護政策。","呼籲大眾抗議一家生技公司。","要求更嚴格限制「保育漂綠」的行為。"], a:"A",
 x:"作者一開頭就質疑（or at least that’s what…would like you to believe），接著說這不是真正的復育、宣稱有誤導性（misleading），最後提醒會分散保育焦點 → (A)。(B) 川普政府只是一句例子；(C)(D) 文中沒有呼籲抗議或要求立法限制。"},
{n:36, s:"What does “those” refer to in the second paragraph?", o:["Dire wolf DNA.","Fossilized remains.","Isolated genes.","Genetic markers."], g:["恐狼 DNA。","化石遺骸。","分離出來的基因。","基因標記。"], a:"C",
 x:"They then edited <b>those</b> into the genomes of modern grey wolves：被編輯進灰狼基因組的是前一句分離出來的 <b>a handful of genes</b> → (C)。genetic markers 只是用來「辨識」基因的標記。"},
{n:37, s:"Why does the author mention the examples of European startups in the third paragraph?", o:["To indicate that interest in species revival is not limited to the U.S.","To imply that Europe is a global leader in conservation innovation.","To illustrate some truly effective approaches to biodiversity restoration.","To expose the flawed research design of Colossal Biosciences’ projects."], g:["指出對物種復活的興趣不限於美國。","暗示歐洲是保育創新的全球領導者。","舉例說明真正有效的生物多樣性復育做法。","揭露 Colossal 計畫的研究設計缺陷。"], a:"C",
 x:"Meanwhile 帶出對比：歐洲新創用科技做「更實際」的事（魚類臉部辨識、環境 DNA 監測土壤），作者說 <b>This is where technology can genuinely support biodiversity restoration</b> → (C)。(A) 歐洲新創不是在做物種復活。"},
{n:38, s:"According to the passage, which of the following is true about Colossal Biosciences?", o:["The dire wolf project came after its failed attempt at engineering a wooly mouse.","It’s the first company dedicated to the growing de-extinction movement in the US.","It used advanced genome-editing technology to bring three dire wolves back to life.","The dire wolves it created display some dire wolf traits, like a larger body and pale fur."], g:["恐狼計畫是在長毛鼠實驗失敗之後進行的。","它是美國第一家投入物種復活運動的公司。","它用先進的基因編輯技術讓三隻恐狼復活。","它創造的「恐狼」帶有部分恐狼特徵，例如體型較大、毛色淺。"], a:"D",
 x:"第二段：The pups exhibit <b>some traits</b> of dire wolves: broader shoulders, <b>larger bodies</b> and <b>pale coats</b> → (D)。(A) 長毛鼠沒有說失敗；(B) 文中說 leading（領先的），不是 first；(C) 作者認為牠們頂多是混種，並沒有真正讓恐狼復活。"}
]},
{label:"39–42 女王的信", text:[
"In 1602, Queen Elizabeth I of England wrote a letter to the Emperor of China in the hope of opening up a trade route and starting friendly relations. She entrusted the letter to George Weymouth, who had been hired by the East India Company to seek a northwest passage to the Far East. This was part of England’s broader effort to find an alternative trade route to the east, where the Portuguese and Dutch held a strong grip on trade. Weymouth carried the letter in English, accompanied by copies in Latin, Spanish and Italian.",
"However, the letter did not arrive as planned. Weymouth, with 35 men aboard, set off from Ratcliffe on 2nd May 1602. The westward crossing of the Atlantic was uneventful, but the waters beyond proved far more challenging. Heavy fog and sheets of ice near southern Greenland blocked their path, but [[40|Weymouth pushed further into the narrow channel between Baffin Island and the Ungava Peninsula]], convinced that it might open westward into the Pacific. [[40|He led the expedition deeper into the channel, but had to turn back before reaching its far end.]] [[39|Ultimately, it was ill health that brought the exploration to a halt. On 26th July, with his crew increasingly unwell from the deprivations of the journey, Weymouth called off the voyage and headed for home]], arriving back in Dartmouth on 5th September.",
"Interestingly, [[42|had Weymouth made landfall in China, he might not have been able to deliver the letter to Emperor Wanli]]. From around 1582, Emperor Wanli had <b>grown estranged from his role</b>. [[41|Somehow he felt he no longer belonged on the throne]], becoming reluctant to engage in state affairs. The resulting internal power struggles weakened the Empire, which was eventually overthrown by the Manchu people from the north in 1644.",
"The letter itself, however, managed to survive. It was later found lining a bran bin on a Lancashire farm. How the letter ended up there has puzzled many. It eventually became the property of the Crosse family, who later passed it to the Lancashire County Record Office. Then in 1984, [[42|a copy was finally delivered to China]], completing the voyage Her Majesty had intended nearly four centuries earlier."
], items:[
{n:39, s:"What question can the passage answer?", o:["Why was the letter written in more than one language?","Why did Weymouth abandon the voyage and return to England?","How did Emperor Wanli resolve the internal power struggles?","How did the Crosse family acquire the letter?"], g:["為什麼這封信用多種語言寫？","Weymouth 為什麼放棄航行、返回英國？","萬曆皇帝如何解決內部權力鬥爭？","Crosse 家族如何取得這封信？"], a:"B",
 x:"第二段：<b>it was ill health that brought the exploration to a halt</b>，船員身體越來越差，所以返航 → (B) 有答案。(A) 只說附了其他語言的副本，沒說原因；(C) 文中說權力鬥爭削弱國力，沒有解決；(D) How the letter ended up there has puzzled many，信怎麼到農場、怎麼成為 Crosse 家財產都沒交代。"},
{n:40, s:"According to the passage, where did Weymouth turn back on his 1602 voyage?", img:"e3-q40.jpg", alt_img:"地圖：格陵蘭、巴芬島、Ungava 半島與大西洋，標有 A、B、C、D 四個位置", o:["A：巴芬島西側的水道","B：巴芬島北端","C：格陵蘭西南岸","D：巴芬島與 Ungava 半島之間的水道"], g:["不在兩地之間","離航線太北","只是起霧、浮冰擋路的地方","符合原文描述"], a:"D",
 x:"他深入 <b>the narrow channel between Baffin Island and the Ungava Peninsula</b>，在到達盡頭前折返 → 地圖上夾在巴芬島與 Ungava 半島之間的 (D)。(C) 格陵蘭南方只是遇到濃霧、浮冰的地方，他之後仍繼續前進。"},
{n:41, s:"Which of the following idioms is closest in meaning to “grown estranged from his role” in the third paragraph?", o:["Missed the mark.","Sat on the fence.","Felt out of place.","Beaten around the bush."], g:["沒達到目標；失準。","騎牆觀望；不表態。","覺得格格不入。","拐彎抹角。"], a:"C",
 x:"下一句是同義說明：<b>he felt he no longer belonged on the throne</b>（覺得自己不再屬於王位）→ <b>feel out of place</b> 格格不入。estranged from 是「與…疏遠」。"},
{n:42, s:"Which of the following statements is true, according to the passage?", o:["The Crosse family eventually revealed how the letter ended up on a Lancashire farm.","Arriving in China was no guarantee that the letter would reach its intended recipient.","The Queen wrote the letter, hoping to be the first to establish trade relations with China.","Nearly 400 years after the expedition, the Queen’s original letter finally made it to China."], g:["Crosse 家族最後揭開信件為何出現在農場。","就算抵達中國，也不保證信能送到收件人手上。","女王寫信，希望成為第一個與中國建立貿易關係的國家。","遠征近 400 年後，女王的信件原件終於送到中國。"], a:"B",
 x:"第三段：<b>had Weymouth made landfall in China, he might not have been able to deliver the letter</b>（倒裝的假設語氣＝If he had made landfall…），因為萬曆皇帝不理朝政 → (B)。(A) 至今仍是謎；(C) 葡萄牙、荷蘭早已掌控東方貿易，不是「第一個」；(D) 送到中國的是 <b>a copy</b>（副本），不是原件。"}
]},
{label:"43–46 猴麵包樹", text:[
"In Disney’s The Lion King, the wise mandrill Rafiki makes his home in a massive, ancient tree. In reality, this is the baobab, an African icon often called the “Tree of Life,” for it supports entire ecosystems with its thick, water-storing trunk. Yet, the survival of the baobab itself depends on the partnerships its flowers forge with creatures of the night: bats and moths.",
"Across Africa, the baobab blooms only once a year, and its blossoms open at dusk and [[45|fade by dawn]]. Each night, just a few unfold while the rest wait for their turn. [[45|The white blossoms all hang down from the branches like lanterns]], guiding their nocturnal pollinators to visit.",
"[[43|To attract specific visitors, baobabs in different regions have developed distinct flowers.]] [[44|In West Africa, the flowers emit a sulfur-like scent to draw the key pollinator: the large straw-colored fruit bat.]] The flowers here are big, with petals folding back, [[45|long stalks]], and deep pools of nectar, perfectly suited for the bat to feed while hanging upside down. In East Africa, the baobab blossoms are sturdier and more compact, with shorter stalks and less nectar. They have the same irresistible smell that caters to the smaller Egyptian fruit bat, [[45|which feeds by grasping the flowers rather than hanging upside down]]. [[44|Further south, the bats vanish entirely and moths take over. A sweet fragrance replaces sulfur to appeal to moths, while the flowers shrink, petals curve back only slightly, and nectar reduces to mere drops.]]",
"[[44|Clearly, each baobab has locked its future to a single group of partners.]] Yet these alliances are surprisingly fragile. After all, it takes thousands of years for the baobab to shape its floral traits. Since birds, bees, and beetles do not pollinate baobab flowers, [[46|if climate change or habitat loss causes these bats and moths to disappear, the baobab’s reproduction would halt entirely. With no new trees growing, the survival of the species would be threatened.]] Therefore, [[46|protecting the baobab isn’t just about saving the “Tree of Life”; it’s about safeguarding the silent winged creatures of the night]] — the true Rafikis of the “Circle of Life.”"
], items:[
{n:43, s:"What is the third paragraph mainly about?", o:["The distribution of baobab trees across Africa.","The adaptation of baobab flowers to their pollinators.","The significance of baobab trees in African ecosystems.","The threats from climate change to the survival of baobab trees."], g:["猴麵包樹在非洲的分布。","猴麵包樹的花如何適應授粉者。","猴麵包樹在非洲生態系的重要性。","氣候變遷對猴麵包樹生存的威脅。"], a:"B",
 x:"主題句：為了吸引特定訪客，各地的猴麵包樹發展出不同的花；接著比較西非、東非、南部的氣味、花型、花蜜量 → (B)。(A) 地區只是比較的框架；(C) 是第一段；(D) 是最後一段。"},
{n:44, s:"According to the passage, what would most likely happen if a baobab tree from southern Africa were planted in West Africa?", o:["The baobab tree would fail to reproduce.","The baobab tree would attract more bats.","The baobab flower would smell like sulfur.","The baobab flower would produce more nectar."], g:["這棵猴麵包樹將無法繁殖。","這棵樹會吸引更多蝙蝠。","它的花會散發硫磺味。","它的花會產生更多花蜜。"], a:"A",
 x:"推論題：南部的花是為蛾設計的（甜香、小花、花蜜只有幾滴），西非的授粉者是大型果蝠（被硫磺味吸引、需要大量花蜜）。每棵樹 locked its future to a single group of partners，而花的特徵要幾千年才能改變 → 種到西非很可能沒有合適的授粉者，無法繁殖 → (A)。(C)(D) 花的特徵不會因為移植就立刻改變。"},
{n:45, s:"Which of the following statements is true?", o:["Baobab flowers across different regions of Africa face downward.","Baobab flowers in West Africa have shorter stalks to support larger bats.","Baobab flowers remain in full bloom for over a day to maximize pollination.","Bats in East Africa feed on nectar while hanging upside down from baobab flowers."], g:["非洲各地的猴麵包樹花都朝下開。","西非的花梗較短，以支撐較大的蝙蝠。","花會盛開超過一天，以增加授粉機會。","東非的蝙蝠倒掛在花上吸食花蜜。"], a:"A",
 x:"第二段 Across Africa…<b>The white blossoms all hang down</b> from the branches → (A)。(B) 西非是 <b>long</b> stalks；(C) 黃昏開、黎明謝（fade by dawn），不到一天；(D) 東非的蝙蝠是抓住花朵進食，<b>rather than hanging upside down</b>。"},
{n:46, s:"How does the author conclude the passage in the last paragraph?", o:["By providing a famous quote.","By proposing practical solutions.","By giving an ecological warning.","By summarizing research findings."], g:["引用名言。","提出實際的解決方法。","提出生態警訊。","總結研究發現。"], a:"C",
 x:"最後一段：若氣候變遷或棲地喪失使蝙蝠和蛾消失，猴麵包樹的繁殖會完全停止、物種生存受威脅，所以要保護這些夜間授粉者 → 生態警訊 (C)。(A) Circle of Life 只是呼應獅子王，不是引用名言；(B) 沒有提出具體做法。"}
]}
]},

/* ───────── 第貳部分：混合題 ───────── */
{id:"mix", tab:"混合題", range:"47–50", title:"第貳部分：混合題", info:"第 47–50 題・共 10 分（47–48 填空 4 分、49 多選 4 分、50 簡答 2 分）",
groups:[
{label:"47–50 拉帕努伊展覽", text:[
"The exhibition <i>Rapa Nui: Echoes of the Moai</i> explores the heritage of the Rapa Nui, a civilization developed on [[47|one of the most isolated islands on Earth]]. The Moai, their iconic stone statues, are only part of their story. The six galleries ahead take you on a journey into their enduring legacy.",
"<b>A. The Navel of the World</b><br>The Rapa Nui called their home <i>Te Pito o Te Henua</i>, “the Navel of the World,” as it was the very center of their universe. Guided only by instinct, the first Polynesians crossed the vast Pacific and [[48|prospered]] with limited resources. Step closer to a model of a <i>va’a</i> canoe and ancient fishing tools, and discover how they made the island their home.",
"<b>B. The Moai Workshop</b><br>At the foot of the Rano Raraku volcano, hundreds of Moai still rest unfinished in the earth. How did a stone-age society carve gigantic statues without metal? The quarry landscape, unfinished figures, and stone tools known as <i>toki</i> reveal how a people [[48|at the height of their prosperity]] transformed volcanic rock into monumental works.",
"<b>C. Guardians of Rapa Nui</b><br>In front of you stands a full-scale Moai replica set against an ocean backdrop. Like the originals, it faces inland, watching over the living. [[49|The Rapa Nui believed that each Moai carried <i>mana</i> — a sacred spiritual force that protected those before it.]] But how did an 80-ton giant travel across the island? Look closer and discover how the Moai “walked.”",
"<b>D. Between Two Worlds</b><br>What connects the world of the living and the dead? Meet the Moai Kavakava, carved wooden figures representing deceased ancestors. They were often hung in homes as protection against evil. [[49|Alongside them are the Rongorongo tablets, which preserved sacred chants sung to connect with ancestors.]] To this day, the script remains one of the world’s undeciphered writings.",
"<b>E. The Birdman Cult</b><br>After Moai-based beliefs declined in the 16th century, a new religious order emerged to ease tribal conflict. Step into an interactive simulation of the Birdman ritual, where you become a warrior, racing against rivals to retrieve the first sooty tern egg. [[49|The winner will be recognized as the divinely chosen leader.]] Will you be the one?",
"<b>F. Legacy of Resilience</b><br>What does it take to bring a culture back from the edge of collapse? In the 19th century, [[50|resources were few and far between]]. Disease, forced labor, and displacement nearly silenced their culture for good. Yet their story did not end there. Today, the Rapa Nui, guided by their <i>mana</i>, continue to reclaim their language, traditions, and identity."
],
items:[
{n:47, qn:"47–48", s:"下列簡短敘述摘記上方文章重點。請從文章中找出兩個單詞，分別填入下列句子空格中，並視句型結構需要做適當的字形變化，使句子語意完整，語法正確，並符合全文文意。每格限填一個單詞（word）。（填充題，4 分）<br>The exhibition <i>Rapa Nui: Echoes of the Moai</i> highlights how the resilient Rapa Nui, despite living in {47} from the rest of the world, left behind a remarkable legacy. Their monumental Moai, ancestral artifacts, and sacred rituals reflect a once-{48} civilization that reached its peak before the 19th-century crises.", f:"isolation", a:"isolation",
 x:"開頭：one of the most <b>isolated</b> islands on Earth → 介系詞 in 後面要名詞 → <b>isolation</b>。<b>live in isolation from N</b> 與…隔絕地生活。寫 isolated 會因詞性錯誤被扣分。"},
{n:48, f:"prosperous", a:"prosperous",
 x:"A 展廳 <b>prospered</b>、B 展廳 at the height of their <b>prosperity</b> → 空格在冠詞 a 和名詞 civilization 之間，要形容詞 → <b>prosperous</b>（once-prosperous 曾經繁榮的）。後面 reached its peak 呼應「繁榮」。"},
{n:49, m:true, s:"A student group is filming a micro-documentary titled “The Sacred Spirit of the Rapa Nui.” They need more information on the following topics:<br>(1) the texts of ancestral chants<br>(2) the icons of sacred power<br>(3) the selection of divine leaders<br>Which galleries can provide them with the information they need?<br>請選出展廳名稱前的英文大寫字母（如 A、B、C 等）。（多選題，4 分）", img:"e3-gallery.jpg", alt_img:"展覽平面圖：A. The Navel of the World、B. The Moai Workshop、C. Guardians of Rapa Nui、D. Between Two Worlds、E. The Birdman Cult、F. Legacy of Resilience", o:["The Navel of the World","The Moai Workshop","Guardians of Rapa Nui","Between Two Worlds","The Birdman Cult","Legacy of Resilience"], g:["世界的肚臍（定居與繁榮）","石像工坊（雕刻技術）","拉帕努伊的守護者（Moai 與 mana）","兩個世界之間（祖先、頌歌文字）","鳥人祭儀（選出神選領袖）","韌性的傳承（19 世紀危機與復興）"], a:"CDE",
 x:"(1) 祖先頌歌的文字 → D：Rongorongo tablets preserved <b>sacred chants</b> sung to connect with <b>ancestors</b>。(2) 神聖力量的象徵 → C：each Moai carried <b>mana — a sacred spiritual force</b>。(3) 神選領袖的選拔 → E：贏家 recognized as the <b>divinely chosen leader</b>。B 雖然有 Moai，但講的是雕刻技術，不是神聖力量。"},
{n:50, s:"Which <b>phrase</b> in Gallery F is used to describe things that are “rare or hard to find”?（簡答題，2 分） {50}", f:"few and far between", a:"few and far between",
 x:"F 展廳：In the 19th century, resources were <b>few and far between</b>（稀少、難得）。題目問 phrase，要寫完整的四個字，照原文抄寫即可。"}
]}
]},

/* ───────── 第參部分：非選擇題 ───────── */
{id:"open", tab:"非選擇題", range:"中譯英・作文", title:"第參部分：非選擇題", info:"中譯英 2 題共 8 分・英文作文 20 分",
groups:[
{label:"中譯英", note:"每題 4 分", items:[
{n:51, d:"譯1", t:"tr", s:"曾在外語教學中佔有重要地位的文法，如今已不再受到多數學習者的重視。", f:"參考譯文", a:"譯",
 r:"Grammar, which once played an important role in foreign language teaching, is no longer valued by most learners.",
 rs:["Grammar, which used to play a significant role in foreign language education, is now no longer valued by most learners.","Grammar once held an important place in foreign language teaching, but it is no longer valued by most learners today.","Grammar, which once occupied an important position in foreign language instruction, is now no longer taken seriously by most learners.","Most learners no longer attach importance to grammar, which once played a vital part in foreign language teaching."],
 alt:["play an important role in → play an important part in／hold an important place in／occupy an important position in","once → used to V","important → significant／vital／key","teaching → education／instruction","no longer → not…any longer／not…anymore","be valued by → be taken seriously by／attach importance to N（主動）"],
 x:"主幹：<b>Grammar is no longer valued by most learners</b>（被動：文法「受到」重視）。「曾在…佔有重要地位的」用非限定關係子句 <b>, which once played…,</b> 補充說明，前後要有逗號。once 搭配過去式，如今用現在式，時態要分清楚。no longer 放在 be 動詞後面。"},
{n:52, d:"譯2", t:"tr", s:"事實上，能正確使用文法確實可以幫助我們有效溝通並避免不必要的誤解。", f:"參考譯文", a:"譯",
 r:"In fact, being able to use grammar correctly can indeed help us communicate effectively and avoid unnecessary misunderstandings.",
 rs:["In fact, the ability to use grammar correctly can indeed help us communicate effectively and avoid needless misunderstandings.","Actually, being able to use grammar properly does help us communicate efficiently and prevent unnecessary misunderstandings.","As a matter of fact, if we can use grammar correctly, we can indeed communicate effectively and avoid unnecessary misunderstandings.","In fact, using grammar accurately can truly enable us to communicate effectively and avoid unnecessary misunderstandings."],
 alt:["in fact → actually／as a matter of fact","being able to V → the ability to V","correctly → properly／accurately","indeed → truly／does + 原形（加強語氣）","help sb (to) V → enable sb to V","avoid → prevent","unnecessary → needless"],
 x:"主詞是一件事 → 動名詞片語 <b>being able to use grammar correctly</b>（或 the ability to V）。<b>help us + 原形 V and 原形 V</b>：communicate 和 avoid 要平行。「確實」可用 indeed，或用助動詞 do／does 加強語氣（does help）。misunderstanding 可數，「誤解」泛指用複數。和第 1 題連貫：第 1 題說文法不受重視，第 2 題轉折說它其實很有用。"}
]},
{label:"英文作文", note:"至少 120 字", items:[
{n:53, d:"作文", t:"es", s:"提示：在學校課程中，學生有許多上台報告的機會，報告的形式也很多元。請參照圖A和圖B，寫一篇英文作文。第一段描述並比較這兩種報告形式，說明它們各自帶給學生的優點和挑戰；第二段則根據你個人經驗，說明哪一種報告形式對你最有幫助，並解釋原因。", img:"e3-essay.jpg", alt_img:"圖A：一位學生獨自在書桌前用電腦準備，再獨自上台報告。圖B：一組學生圍著電腦討論，再一起站在台上報告。", f:"範文", a:"範",
 r:"<p>Picture A shows a student preparing and giving a presentation alone, while Picture B shows students discussing their ideas and presenting as a team. An individual presentation allows students to work at their own pace and develop independent thinking. However, one person must handle every task and face the audience alone. A group presentation, by contrast, enables students to share the workload and learn from different viewpoints. Its main challenges include arranging meetings, dividing tasks fairly, and making sure everyone contributes.</p><p>For me, group presentations have been more helpful. Last semester, my classmates and I gave a report on plastic waste. I was responsible for organizing the information, while others designed the slides and prepared examples. During practice, a teammate noticed that my explanation was unclear and suggested a simpler way to express it. Her advice helped me speak more confidently. Although we sometimes disagreed, we learned to listen and reach compromises. Through this experience, I not only improved my speaking skills but also became a more cooperative and responsible learner.</p>",
 alt:["give a presentation 上台報告","individual／group presentation 個人／小組報告","work at one’s own pace 依自己的步調","independent thinking 獨立思考","share the workload 分擔工作量","divide tasks fairly 公平分工","stage fright 怯場","free rider 搭便車的組員","reach a compromise 達成妥協","by contrast／on the other hand 相較之下"],
 x:"<b>第一段</b>：用 while／whereas 對照兩張圖，再分別寫個人報告、小組報告的「優點」和「挑戰」，四點都要寫到，用 However、by contrast 讓比較清楚。<b>第二段</b>：一開始就表明選哪一種（For me, …），接著寫一個具體的報告經驗（主題、分工、遇到的問題），最後寫學到什麼、回應「為什麼最有幫助」。字數至少 120 字，範文約 171 字；範文中的個人經驗為示範用。"}
]}
]},

/* ───────── 答案總表 ───────── */
{id:"key", tab:"答案總表", range:"1–50", title:"答案總表", info:"點格子顯示答案，或用「全部顯示」", key:true}
]
},

{
id: "bbk115-e4",
name: "北北基模考 E4",
sub: "北北基 115 學年度學測聯合模擬考試・英文考科（115-E4）",
secs: [

/* ───────── 一、詞彙題 ───────── */
{id:"voc", tab:"詞彙題", range:"1–10", title:"一、詞彙題", info:"第 1–10 題・每題 1 分・共 10 分",
groups:[
{label:"1–5", items:[
{n:1, s:"David's bedroom is not air-conditioned, so he has to {1} the heat during hot summer days.",
 o:["lighten","tolerate","recover","retain"], g:["減輕；照亮","忍受","恢復","保留"], a:"B",
 x:"房間沒有冷氣，夏天只好「忍受」炎熱。<b>tolerate the heat／noise</b> 忍受高溫／噪音（n. tolerance, adj. tolerable）。"},
{n:2, s:"The tired hiker {2} over wet rocks while climbing the mountain and was badly injured.",
 o:["tripped","embarked","insisted","framed"], g:["絆倒","登上（船、飛機）；著手","堅持","陷害；裝框"], a:"A",
 x:"在濕滑岩石上「絆倒」而受重傷。<b>trip over N</b> 被…絆倒。embark on 是「著手、開始」，insist on 是「堅持」，後面都不接 over。"},
{n:3, s:"This new smartphone is {3} to the old one because it has many new features.",
 o:["suitable","reliable","definite","superior"], g:["適合的","可靠的","明確的","較優秀的"], a:"D",
 x:"關鍵是後面的 to the old one：<b>be superior to N</b> 優於…（不用 than）。反義 be inferior to。suitable 雖可接 for／to，但「適合舊手機」語意不通。"},
{n:4, s:"Steve has been scolded by his teacher for over 20 minutes. {4}, she is unhappy with his repeated mistakes on the exam.",
 o:["Obviously","Originally","Punctually","Individually"], g:["顯然地","原本；起初","準時地","個別地"], a:"A",
 x:"被罵了二十多分鐘 → 老師「顯然」對他一再犯錯很不滿。前一句是證據，後一句是推論，用 <b>Obviously</b> 連接。"},
{n:5, s:"The world-class museum has no other {5} in the world. There is nothing else like it.",
 o:["disguise","inflation","parallel","hazard"], g:["偽裝","通貨膨脹","相匹敵者；相似之物","危險"], a:"C",
 x:"There is nothing else like it 是同義改寫 → 世上沒有可「匹敵」的博物館。<b>have no parallel</b>＝be without parallel 無與倫比（adj. unparalleled）。"}
]},
{label:"6–10", items:[
{n:6, s:"The company remained {6} to cyberattacks because its employees still reused weak passwords daily.",
 o:["hesitant","peculiar","vulnerable","minimum"], g:["猶豫的","奇特的","易受傷害的","最低的"], a:"C",
 x:"員工每天重複使用弱密碼 → 公司仍「容易受到」網路攻擊。<b>be vulnerable to N</b> 易受…傷害。"},
{n:7, s:"To end the long argument, both friends made small {7} and finally reached a peaceful and happy agreement.",
 o:["facilities","supplements","dimensions","concessions"], g:["設施","補充品","尺寸；面向","讓步"], a:"D",
 x:"雙方各退一步才達成協議。<b>make concessions (to sb)</b> 做出讓步（v. concede）。"},
{n:8, s:"You must {8} funds from your old account to your new one if you want to move your money.",
 o:["evaluate","discard","stretch","transfer"], g:["評估","丟棄","伸展","轉移；轉帳"], a:"D",
 x:"from A to B、move your money → <b>transfer A from B to C</b> 把…從 B 轉到 C，transfer funds 轉帳。"},
{n:9, s:"Since Eric felt nervous carrying the wedding cake upstairs, his {9} movements almost caused the cake to drop.",
 o:["intimate","clumsy","flexible","portable"], g:["親密的","笨拙的","靈活的","可攜帶的"], a:"B",
 x:"緊張 → 動作「笨拙」→ 蛋糕差點掉下來。<b>clumsy movements</b>。flexible 是反義，與「差點掉」矛盾。"},
{n:10, s:"After years of tireless research, scientists celebrated a major {10} in finding treatment for the rare but deadly disease.",
 o:["breakthrough","competence","productivity","realization"], g:["突破","能力","生產力","實現；領悟"], a:"A",
 x:"多年研究後慶祝重大「突破」。<b>a major breakthrough in N</b> 在…方面的重大突破。"}
]}
]},

/* ───────── 二、綜合測驗 ───────── */
{id:"cloze", side:true, tab:"綜合測驗", range:"11–20", title:"二、綜合測驗", info:"第 11–20 題・每題 1 分・共 10 分",
groups:[
{label:"11–15 AI", text:[
"The rise of artificial intelligence (AI) has sparked heated debates about its potential to replace humans in various industries. While AI can [[11|work around the clock]] without {11}, humans bring creativity, empathy, and moral judgment to the table — qualities machines cannot fully replicate. For instance, in healthcare, AI excels at {12} [[12|diseases based on patterns]], but doctors' ability to connect with patients and provide emotional support remains unmatched. Similarly, in creative fields like writing or art, AI can {13} [[13|content in the blink of an eye]], but it often lacks the soul and originality that human creators put into their work. While AI may transform how tasks are performed, replacing humans entirely seems unlikely.",
"On the flip side, some worry that the rapid development of AI is a double-edged sword. [[14|Automation]] has already led to {14} in industries like manufacturing and customer service, [[14|leaving many people feeling like they are walking on thin ice]]. [[15|However]], history shows that technological advancements also create {15}. [[15|The key lies in adapting to the changing landscape by embracing lifelong learning and developing skills that complement AI]] rather than compete with it. Instead of fearing the rise of machines, humans can focus on roles that require uniquely human traits."
], items:[
{n:11, o:["saving a penny","breaking a sweat","making a comeback","burning the midnight oil"], g:["省一分錢","流汗；費力","東山再起","熬夜（工作、讀書）"], a:"B",
 x:"AI 可以全天候工作而「毫不費力、不會累」。<b>without breaking a sweat</b> 輕而易舉、毫不費力。burn the midnight oil 是熬夜，和 work around the clock 意思重疊，放在 without 後面語意不通。"},
{n:12, o:["diagnosing","infecting","transmitting","evacuating"], g:["診斷","感染","傳播","撤離"], a:"A",
 x:"醫療領域中 AI 擅長依據模式「診斷」疾病。<b>excel at V-ing</b> 擅長…，所以四個選項都是動名詞，要看語意：<b>diagnose diseases</b>。"},
{n:13, o:["generate","exploit","intensify","magnify"], g:["產生","剝削；利用","加強","放大"], a:"A",
 x:"AI 能在一眨眼間「產生」內容（寫作、藝術）。<b>generate content</b>，生成式 AI 就是 generative AI。"},
{n:14, o:["labor shortage","job cuts","pay raise","power failure"], g:["勞力短缺","裁員","加薪","停電"], a:"B",
 x:"自動化導致製造業、客服業「裁員」，讓很多人如履薄冰（walking on thin ice）。labor shortage 與自動化取代人力的方向相反。"},
{n:15, o:["high cost","income inequality","brain drain","new opportunities"], g:["高成本","所得不均","人才外流","新機會"], a:"D",
 x:"However 轉折：科技進步雖然淘汰工作，也會創造「新機會」；後句說要靠終身學習、培養與 AI 互補的技能來把握。"}
]},
{label:"16–20 挑西瓜", text:[
"Selecting a ripe and tasty watermelon can sometimes feel like a wild goose chase. But, with some tips and tricks, you can hit the jackpot every time. First, find a watermelon with a {16}; [[16|irregularities might indicate poor growth affecting taste]]. A good watermelon should be heavy for its size, indicating it's full of water and juice, and not a dry disappointment.",
"Next, {17} [[17|the watermelon's color and texture]]. The underside should have a creamy yellow spot, called a field spot, which shows it ripened naturally on the ground. If this spot is white or missing, the fruit {18} [[18|too early]]. The skin should appear dull; a shiny one could mean it's under-ripe.",
"[[19|Give the watermelon a gentle tap with your knuckles.]] A ripe one will produce a deep, hollow {19}, while an unripe or overripe melon will [[19|sound dull]]. The surface should be firm and free from soft spots, cuts, or bruises. [[20|Look for a watermelon with a dull, rather than shiny, surface]] — a shiny {20} suggests it's not yet ripe.",
"Lastly, check for sugar spots and webbing on the skin. These brown patches indicate sweetness and high sugar content, showing the watermelon has developed its flavor well. With these tips in hand, finding the perfect watermelon becomes a piece of cake."
], items:[
{n:16, o:["same taste","consistent shape","delicious texture","shiny skin"], g:["相同的味道","一致（勻稱）的形狀","美味的口感","有光澤的外皮"], a:"B",
 x:"分號後面說「不規則（irregularities）可能代表生長不良」→ 要找形狀「勻稱」的西瓜。(D) shiny skin 在下一段說是還沒熟的徵兆。"},
{n:17, o:["sample","describe","examine","outline"], g:["試吃；抽樣","描述","檢查","概述"], a:"C",
 x:"挑西瓜的步驟：接著「檢查」顏色和紋理，後面就在說明底部黃斑、外皮光澤要怎麼看。<b>examine</b>。"},
{n:18, o:["might have picked","might pick","might be picking","might have been picked"], g:["可能已經摘了（主動）","可能會摘","可能正在摘","可能太早被摘了（被動）"], a:"D",
 x:"兩個判斷：① 西瓜是「被摘」→ 被動；② 對過去的推測 → <b>might have + p.p.</b>。合起來是 <b>might have been picked</b>。"},
{n:19, o:["tone","stripe","flaw","button"], g:["聲音；音調","條紋","瑕疵","按鈕"], a:"A",
 x:"用指節輕敲 → 熟的西瓜會發出低沉空洞的「聲音」，後面對照 will sound dull。<b>a deep, hollow tone</b>。"},
{n:20, o:["confession","distinction","appearance","experiment"], g:["自白","區別；殊榮","外觀","實驗"], a:"C",
 x:"前面說要找表面霧面、不發亮的西瓜 → 「外觀」發亮表示還沒熟。<b>a shiny appearance</b>。"}
]}
]},

/* ───────── 三、文意選填 ───────── */
{id:"fill", side:true, tab:"文意選填", range:"21–30", title:"三、文意選填", info:"第 21–30 題・每題 1 分・共 10 分",
groups:[
{label:"南極藍鯨",
bank:[["A","sound","n. 聲音"],["B","travel","v. 移動；旅行"],["C","swallowing","V-ing 吞下"],["D","consume","v. 吃；消耗"],["E","inhabit","v. 居住於"],["F","referred to","p.p. 被稱為"],["G","feeding","V-ing 進食"],["H","endangered","adj. 瀕臨絕種的"],["I","hunted","p.p. 獵捕"],["J","aim to","v. 旨在"]],
text:[
"The Antarctic blue whale, a subspecies of the blue whale, is one of the largest animals ever to have lived on Earth. As their name indicates, Antarctic blue whales primarily {21} [[21|the waters of the Southern Hemisphere]], particularly around Antarctica. They are often found in the Southern Ocean, {22} [[22|in the rich, krill-filled waters]] near the edge of the Antarctic ice pack. They are [[23|specialized feeders]] that primarily {23} krill, which are tiny, shrimp-like crustaceans. As filter feeders, they use baleen plates in their mouths to strain vast amounts of water, [[24|filtering out]] and {24} the krill.",
"Antarctic blue whales are known to undertake [[25|long-distance migrations]] between their feeding and breeding grounds. They {25} to the Antarctic waters to feed during the austral summer and may migrate to warmer, lower-latitude waters for breeding and calving during the austral winter. Antarctic blue whales were heavily {26} during the 20th century, [[26|particularly during the era of commercial whaling]]. As a result, their populations were severely reduced, and they are currently listed as {27} [[27|on the IUCN Red List]]. Conservation efforts, including international bans on whaling and protected areas, {28} support the recovery of these magnificent creatures.",
"Like other whales, Antarctic blue whales use {29} for communication, navigation, and locating prey. They produce [[29|low-frequency vocalizations]], often {30} [[30|as “songs,”]] which can travel long distances underwater. These vocalizations play a role in social interactions and may also help individuals locate potential mates."
], items:[
{n:21, a:"E", x:"主詞 whales 後面要原形動詞，受詞是 the waters → <b>inhabit N</b> 居住於（及物動詞，不加 in）。"},
{n:22, a:"G", x:"逗號後接分詞構句補充說明：牠們在南冰洋「覓食」於富含磷蝦的水域。<b>feeding in…</b>。"},
{n:23, a:"D", x:"specialized feeders that primarily ___ krill：關係子句缺動詞，先行詞 feeders 為複數 → 原形 <b>consume</b>（吃）。"},
{n:24, a:"C", x:"and 前後對等：filtering out and <b>swallowing</b> the krill（濾出磷蝦並吞下）。"},
{n:25, a:"B", x:"前句講長距離遷徙 → 牠們「移動」到南極水域覓食。<b>travel to N</b>。後面 may migrate 是同一個概念。"},
{n:26, a:"I", x:"were heavily ___ → 被動語態要過去分詞；20 世紀商業捕鯨時期被大量「獵捕」→ <b>hunted</b>，下一句族群銳減是結果。"},
{n:27, a:"H", x:"<b>be listed as endangered</b> 被列為瀕危，IUCN 紅色名錄就是瀕危物種名單。"},
{n:28, a:"J", x:"主詞 efforts，後面還有原形動詞 support → 需要「動詞＋to」：保育措施「旨在」支持復育。<b>aim to V</b>。"},
{n:29, a:"A", x:"use ___ for communication, navigation… → 名詞；下一句 low-frequency vocalizations（低頻發聲）是說明 → <b>sound</b>（聲音）。"},
{n:30, a:"F", x:"vocalizations, often ___ as “songs” → 省略關係代名詞的被動分詞片語：<b>(which are) referred to as</b> 被稱為。"}
]}
]},

/* ───────── 四、篇章結構 ───────── */
{id:"struct", side:true, tab:"篇章結構", range:"31–34", title:"四、篇章結構", info:"第 31–34 題・每題 2 分・共 8 分",
groups:[
{label:"31–34 芮氏規模",
bank:[["A","A magnitude 2 or 3 earthquake might barely cause a ripple."],["B","That is, a magnitude 6 earthquake packs a punch ten times more potent than a magnitude 5 quake."],["C","It's a tool that helps us quantify the strength of these earth-shattering events."],["D","It is impossible to avoid injuries entirely during a major seismic event."],["E","While the Richter scale has become a household name, it's not the only game in town."]],
text:[
"When the ground beneath our feet starts to shake and tremble, we know that Mother Nature is throwing a tantrum. Earthquakes, those sudden and often violent movements of the Earth's crust, are nature's way of letting off steam. But how do we measure the intensity of these seismic outbursts? Enter the Richter scale, a game-changer in the world of seismology.",
"Developed in 1935 by Charles F. Richter, an American seismologist, the Richter scale is [[31|a logarithmic scale that measures the magnitude of earthquakes]]. {31} [[31|Thus, it gives us a better understanding of their potential for destruction.]]",
"Here's the kicker: the Richter scale is a relative scale, meaning that [[32|each whole number increase represents a tenfold increase in the amplitude of the seismic waves]]. {32} [[32|It's like comparing a gentle breeze to a full-blown hurricane]] — the difference is night and day.",
"But the Richter scale isn't just about numbers; it's also about the impact on our lives. {33} [[33|However, when the needle starts creeping towards 7 or higher, it's an entirely different matter.]] These high-magnitude quakes can bring cities to their knees, toppling buildings and infrastructure like a house of cards.",
"{34} [[34|Modern seismologists also rely on other scales]], like the Moment Magnitude Scale, which takes into account the actual size of the fault rupture and the amount of energy released. But the Richter scale remains a cornerstone in our understanding of these earth-shaking events, helping us stay one step ahead of nature's most powerful tantrums."
], items:[
{n:31, a:"C", x:"前句說芮氏規模用來測量地震規模 → (C) 進一步說它是「量化」地震強度的工具；後句 <b>Thus</b>…their potential for destruction 的 their 回指 (C) 的 these earth-shattering events。"},
{n:32, a:"B", x:"前句說每增加 1 級振幅就增加 10 倍 → (C) 用 <b>That is</b>（也就是說）舉例：6 級比 5 級強 10 倍；後句再用微風和颶風比喻。"},
{n:33, a:"A", x:"本段講對生活的影響；後句 <b>However</b>…7 級以上就完全不同 → 前面要先講小地震影響很小：2、3 級地震幾乎「連漣漪都激不起」。"},
{n:34, a:"E", x:"段首要引出「其他規模」：(E) 芮氏規模雖然家喻戶曉，但不是唯一的選擇（not the only game in town）→ 後句 Modern seismologists <b>also</b> rely on other scales。(D) 避免受傷文中沒有談到，是干擾選項。"}
]}
]},

/* ───────── 五、閱讀測驗 ───────── */
{id:"read", side:true, tab:"閱讀測驗", range:"35–46", title:"五、閱讀測驗", info:"第 35–46 題・每題 2 分・共 24 分",
groups:[
{label:"35–38 Amish", text:[
"The Amish culture in North America is a distinctive and well-known community that [[35 38|traces its roots back to the Anabaptist movement of the 16th century]]. The Amish, primarily concentrated in rural areas of the United States and Canada, are known for their commitment to [[37|simple living, traditional practices]], and strong sense of community.",
"[[35 38|The Amish emerged as a distinct group in Europe]] during the Protestant Reformation, particularly in Switzerland and Alsace. Persecuted for their beliefs, many Amish migrated to North America in the 18th and 19th centuries, seeking religious freedom and isolation from the secular world.",
"Central to Amish life is a deep commitment to the Christian faith, emphasizing humility, pacifism, and community. They adhere strictly to the teachings of the Bible and the Ordnung, a set of unwritten rules governing behavior, dress, and daily life. Practices such as adult baptism, foot washing, and promoting submission to God's will, are integral to their religious observance.",
"The Amish prioritize simplicity and [[37 38|reject many modern conveniences]] to maintain a focus on community and faith. This includes [[37|abandoning electricity, automobiles, and telephones in favor of horse-drawn carriages, manual tools, and gas-powered appliances]]. [[38|The absence of certain technologies is not a rejection of progress but a deliberate choice to preserve a way of life centered on family, community, and spiritual values.]]",
"Amish communities, known as “church districts,” are tightly-knit, with close ties based on shared beliefs, traditions, and mutual support. Decision-making is often communal, with church leaders, known as bishops, ministers, and deacons, guiding the community's spiritual and practical affairs. Social events, such as weddings, barn raisings, and Sunday gatherings, strengthen bonds and foster a sense of belonging.",
"Amish children typically attend [[36|one-room schoolhouses run by the community, focusing on basic education and practical skills]]. [[36|Higher education beyond the eighth grade is generally discouraged, as it may lead to worldly influences contrary to Amish beliefs.]] Work is viewed as a form of worship, with most Amish engaged in [[37|farming]], craftsmanship, or other trades that support their self-sufficient lifestyle.",
"[[35|The Amish culture in North America is a testament to the enduring values of faith, community, and simplicity.]] Despite the challenges of modernity and external pressures, the Amish continue to uphold their traditions, [[38|preserving a way of life]] that resonates with principles of humility, mutual support, and devotion to God."
], items:[
{n:35, s:"What is the passage mainly about?", o:["To encourage people to live a simple life.","To describe how the European Protestants became the Amish.","To introduce the history and culture of the Amish.","To explain how the Amish follow the teachings of the Bible."], g:["鼓勵人們過簡樸生活。","描述歐洲新教徒如何成為 Amish。","介紹 Amish 的歷史與文化。","說明 Amish 如何遵循聖經教導。"], a:"C",
 x:"全文先講起源與遷徙（歷史），再講信仰、生活方式、社群、教育（文化），最後總結 → (C)。(B)(D) 都只是其中一段的細節；(A) 文章是介紹，沒有在「勸」讀者。"},
{n:36, s:"Which of the following is <b>NOT</b> true about the Amish education?", o:["The Amish emphasize practical skills in everyday life.","The Amish associate education with their religious beliefs.","The Amish attend school run by the community.","The Amish want their children to pursue higher education."], g:["重視日常生活的實用技能。","把教育和宗教信仰連在一起。","上社區經營的學校。","希望孩子追求高等教育。"], a:"D",
 x:"第六段：八年級以上的高等教育 generally <b>discouraged</b>（不被鼓勵），因為可能帶來違背信仰的世俗影響 → (D) 錯。(B) 正確：限制教育的理由就是宗教信仰。"},
{n:37, s:"Which of the following best describes the lifestyle of the Amish?", img:"e4-q37.jpg", alt_img:"四張圖：(A) 農舍旁停著汽車 (B) 馬車與人力耕作的農村 (C) 城市工地與起重機 (D) 帳篷營地與營火", o:["農村住宅，但門口停著汽車","馬車、人力耕作的農村","城市建築工地、起重機","帳篷營地、圍著營火"], g:["有汽車 → 不符","馬車、手工具、農耕 → 符合","都市、機械 → 不符","這是另一種原住民文化 → 不符"], a:"B",
 x:"Amish 放棄電、汽車、電話，改用 <b>horse-drawn carriages</b>（馬車）和 <b>manual tools</b>（手工具），多數務農 → (B)。(A) 雖是農村，但有汽車。"},
{n:38, s:"What can we learn about the Amish from the passage?", o:["The origins of the Amish can be traced back to North America in the 16th century.","The Amish value both a simple lifestyle and modern technology.","The Amish reject social progress and have a strong sense of individualism.","The Amish try hard to preserve their family values and spiritual way of life."], g:["Amish 起源可追溯到 16 世紀的北美。","Amish 同時重視簡樸生活與現代科技。","Amish 拒絕社會進步，個人主義強烈。","Amish 努力保存家庭價值與心靈生活方式。"], a:"D",
 x:"第四段：不用某些科技 not a rejection of progress，而是為了 <b>preserve a way of life centered on family, community, and spiritual values</b> → (D)。(A) 起源於歐洲，18–19 世紀才移民北美；(B) 他們拒絕許多現代便利；(C) 不是拒絕進步，而且重視的是社群而非個人主義。"}
]},
{label:"39–42 選教宗", text:[
"The Pope is chosen through a process known as a papal conclave. [[42|When the Pope dies or resigns (as happened with Pope Benedict XVI in 2013)]], the process to elect a new Pope begins. Before the conclave begins, there is a period of mourning and preparation. [[40|Cardinals from around the world gather in Vatican City for a series of meetings known as General Congregations. These meetings allow the cardinals to discuss the needs of the Church and to get to know each other better.]] After that, the conclave officially begins with a Mass called the [[42|“Pro Eligendo Romano Pontifice” (For the Election of the Roman Pontiff)]]. The cardinals then enter the Sistine Chapel, where the conclave takes place. [[40|The cardinals are isolated in the Sistine Chapel until a new Pope is elected.]] They reside in a nearby residence called the Domus Sanctae Marthae. During this time, they vote once in the morning and once in the afternoon [[42|(with the exception of the first day, when only one vote is taken)]].",
"To be elected Pope, a candidate must receive a two-thirds majority of the votes. After each vote, the ballots are burned. Chemicals are added to the ballots to produce either black smoke (indicating no result) or [[39|white smoke (indicating the election of a Pope)]]. Once a Pope is elected, the senior cardinal deacon announces “Habemus Papam!” (“We have a Pope!”). The newly elected Pope is asked if he accepts the election. If he does, he chooses a papal name [[42|(though he is not obligated to)]]. Once he accepts, he is dressed in the white papal vestments and receives the homage of the cardinals. The new Pope then appears on the central balcony of St. Peter's Basilica to give his first blessing as Pope and to introduce himself to the world. While the conclave has evolved over time, its strict secrecy ultimately serves a timeless purpose: [[41|allowing the cardinals to vote free from external pressures]] to choose a spiritual leader for the global church."
], items:[
{n:39, s:"When do people know that a new Pope has been elected?", o:["The cardinals gather for General Congregations.","White smoke rises from the burning ballots.","The papal conclave begins with a Mass.","A Mass is celebrated before the cardinals enter the Sistine Chapel."], g:["樞機主教聚集參加大會時。","燒選票冒出白煙時。","教宗選舉以彌撒開始時。","樞機主教進入西斯汀禮拜堂前舉行彌撒時。"], a:"B",
 x:"選票燒掉時加化學物質：黑煙＝沒有結果，<b>白煙＝選出教宗</b>。(A)(C)(D) 都是選舉開始前的流程。"},
{n:40, s:"Which of the following is <b>NOT</b> mentioned about General Congregations according to the passage?", o:["The cardinals stay in the Sistine Chapel during the General Congregations.","These general meetings are held in Vatican City.","The cardinals know more about each other at these meetings.","The cardinals discuss matters about the Church in there."], g:["大會期間樞機主教待在西斯汀禮拜堂。","大會在梵蒂岡舉行。","樞機主教在會中更認識彼此。","樞機主教在會中討論教會事務。"], a:"A",
 x:"被隔離在西斯汀禮拜堂是 <b>conclave（選舉）</b> 開始之後的事，不是 General Congregations 期間 → (A) 未提及。(B)(C)(D) 都在第一段的大會描述中。"},
{n:41, s:"Why is the conclave conducted in secret according to the passage?", o:["To help the cardinals to form General Congregations.","To prevent outside interference from others.","To ensure that the new Pope is a cardinal.","To make sure the ballots are burned correctly."], g:["幫助樞機主教組成大會。","防止外界干擾。","確保新教宗是樞機主教。","確保選票正確燒毀。"], a:"B",
 x:"最後一句：嚴格保密是為了讓樞機主教 <b>vote free from external pressures</b>（不受外界壓力投票）＝ prevent outside interference。"},
{n:42, s:"Which of the following is <b>TRUE</b> about the Pope according to the passage?", o:["The newly elected Pope is required to choose a papal name.","A new Pope should be elected only after the former one is dead.","The vote of the Pope always takes place twice every day.","The “Pro Eligendo Romano Pontifice” is mainly for electing the Pope."], g:["新教宗必須選一個教宗名號。","前任教宗過世後才能選新教宗。","每天一定投票兩次。","Pro Eligendo Romano Pontifice 彌撒是為了選出教宗。"], a:"D",
 x:"這場彌撒的名稱意思就是 <b>For the Election of the Roman Pontiff</b>（為選舉羅馬教宗）→ (D)。(A) though he is not obligated to；(B) 教宗辭職也會選新教宗（本篤十六世）；(C) 第一天只投一次，always 錯。"}
]},
{label:"43–46 豬心移植", text:[
"In the realm of medical science, the boundaries of possibility are constantly shifting. One such frontier is the transplantation of organs from animals to humans, known as xenotransplantation. [[43|Among the most promising developments in this field is the transplantation of pig hearts into human bodies.]]",
"Xenotransplantation offers a potential solution to [[45|the critical shortage of human organs available for transplantation. With millions of patients worldwide awaiting life-saving organ transplants]], the ability to utilize organs from other species could alleviate <b>this burden</b> and save countless lives.",
"Pig hearts are particularly attractive candidates for transplantation due to their anatomical and physiological similarities to human hearts. Pigs, like humans, are mammals, and [[46|their hearts have similar sizes and structures]]. Additionally, [[46|advancements in genetic engineering have enabled scientists to modify pig organs to be more compatible with the human immune system, reducing the risk of rejection]].",
"The process of pig-to-human heart transplantation involves several complex steps. First, [[46|a suitable donor pig is selected, typically one that has been genetically modified to minimize the risk of immune rejection]]. The heart is then harvested and carefully preserved for transplantation. Prior to the surgery, the recipient undergoes rigorous screening and preparation to ensure compatibility and minimize the risk of complications.",
"The transplantation surgery itself is a highly intricate procedure performed by a skilled surgical team. The pig heart is implanted into the recipient's chest cavity, replacing their damaged or failing heart. Careful attention is paid to ensure proper vascular connections and [[46|minimize the risk of bleeding or infection]].",
"While the concept of pig-to-human heart transplantation shows great promise, significant challenges remain. One of the primary concerns is [[44|the risk of cross-species transmission of viruses or other pathogens, known as xenozoonosis]]. Efforts to address this risk include thorough screening of donor pigs and ongoing research into developing methods to prevent viral transmission."
], items:[
{n:43, s:"What is the best title for the passage?", o:["Human Transplantation: A High Risk Surgery","Pig Hearts: They Are Like Humans'","A Leap in Transplantation: From Pigs to Humans","Complex Transplantation: Pigs become Humans"], g:["人體移植：高風險手術","豬心：和人心很像","移植的一大躍進：從豬到人","複雜的移植：豬變成人"], a:"C",
 x:"全文談異種移植中最有前景的豬心移植：優點、流程、挑戰 → (C)。(A) 主題不是人對人的移植；(B) 相似性只是第三段；(D) 豬變成人，語意錯誤。"},
{n:44, s:"Why is xenozoonosis a major concern?", o:["There is not enough scientific evidence to prove it safe.","There is a shortage of organ donors, and surgery is still risky.","Humans might have cross-species infection after transplant.","Bleeding or other complications still can't be prevented during surgery."], g:["沒有足夠科學證據證明安全。","器官捐贈者不足，手術仍有風險。","人類移植後可能發生跨物種感染。","手術中仍無法防止出血或其他併發症。"], a:"C",
 x:"最後一段定義：xenozoonosis ＝ <b>cross-species transmission of viruses or other pathogens</b>（病毒或病原體跨物種傳染）→ (C)。"},
{n:45, s:"What does “this burden” in paragraph 2 refer to?", o:["The high risks involved in organ transplantation.","The large number of patients waiting for organ transplants.","The life-threatening nature of organ failure.","Patients' preference for receiving human hearts."], g:["器官移植的高風險。","大量等待器官移植的病人。","器官衰竭危及生命的本質。","病人偏好接受人類心臟。"], a:"B",
 x:"前文：人類器官嚴重短缺、全球有數百萬病人在 <b>awaiting</b>（等待）移植 → 異種器官可以減輕「這個負擔」＝等待移植的大量病人。"},
{n:46, s:"Which of the following is <b>NOT</b> true according to the passage?", o:["Pig hearts are inexpensive and similar in size to human hearts.","Genetically modified pig hearts are less likely to be rejected by the human body.","Donor pigs are carefully selected to reduce immune-related problems.","During transplantation, there is a risk of bleeding and complications."], g:["豬心便宜，而且大小與人心相似。","基因改造的豬心較不會被人體排斥。","捐贈豬經過仔細挑選，以減少免疫問題。","移植時有出血與併發症的風險。"], a:"A",
 x:"文中只說大小、結構相似，<b>沒有提到價格便宜</b> → (A) 不正確。這種「一半對、一半沒提到」的選項要整句檢查。"}
]}
]},

/* ───────── 第貳部分：混合題 ───────── */
{id:"mix", tab:"混合題", range:"47–50", title:"第貳部分：混合題", info:"第 47–50 題・共 10 分（47–48 填空 4 分、49 簡答 2 分、50 多選 4 分）",
groups:[
{label:"47–50 安靜的力量", text:[
"In a world filled with constant notifications, conversations, and background noise, silence has become surprisingly difficult to find. Many people consider silence an empty space that should be filled with music, podcasts, or social media. Yet researchers have increasingly suggested that periods of quiet may play an important role in maintaining mental well-being and improving our ability to think.",
"One possible explanation is that the brain needs opportunities to recover from the continuous processing of information. When people are exposed to a steady stream of sounds and messages, [[50|their attention must repeatedly shift from one stimulus to another. Even when these distractions seem harmless, they can slowly drain the mental energy]] and [[47|exhaust the resources required for concentration]]. A quiet environment, by contrast, may help the brain filter out competing signals that interfere with sustained attention.",
"Silence may also encourage a different kind of thinking. When external stimulation is reduced, people have more opportunities to [[48|reflect on their experiences]], organize their thoughts, and examine problems from different perspectives. This may explain why some people unexpectedly arrive at creative ideas while walking alone or sitting quietly rather than actively searching for a solution. In such moments, [[49 50|unconscious mental processes may come into play, allowing connections that are difficult to make during intense concentration to emerge naturally]].",
"However, this does not mean that silence is always beneficial. For some individuals, complete quiet can make them more aware of unpleasant thoughts or feelings. [[50|Others may find moderate background noise more comfortable and productive.]] The value of silence, therefore, depends partly on the individual and the situation.",
"[[50|The important point is not that people should eliminate noise from their lives.]] Rather, they may benefit from deliberately creating short periods in which they are not required to respond to anything. In a society that increasingly rewards constant connection, choosing not to be constantly stimulated may itself be a form of mental rest."
],
items:[
{n:47, qn:"47–48", s:"請從文中選出兩個非 be 動詞的不同單詞，視語法需要做適當的字形變化，填入空格，使句子語意完整、語法正確且符合全文文意。（填充題，4 分）<br>The passage points out that constantly dealing with information or other forms of stimulation may gradually cause mental {47}, while quiet moments can provide opportunities for deeper {48} and clearer thinking.", f:"exhaustion", a:"exhaustion",
 x:"第二段：不斷切換注意力會 drain the mental energy and <b>exhaust</b> the resources → 動詞 exhaust 改成名詞 <b>exhaustion</b>（mental exhaustion 心理疲勞）。cause 後面要名詞，寫 exhaust 會被扣分。"},
{n:48, f:"reflection", a:"reflection",
 x:"第三段：安靜時人們有更多機會 <b>reflect</b> on their experiences → deeper 後面要名詞 <b>reflection</b>（深入反思），和 clearer thinking 對等。"},
{n:49, s:"Which phrase in the passage carries the meaning of “becoming important or starting having an effect in a particular situation”?（簡答題，2 分） {49}", f:"come into play", a:"come into play",
 x:"第三段：In such moments, unconscious mental processes may <b>come into play</b>（開始發揮作用）。題目問 phrase，要寫完整片語，照原文的原形即可。"},
{n:50, m:true, s:"According to the passage, which of the following statements are true?（多選題，4 分）", o:["Frequent interruptions can gradually reduce the mental capacity needed to stay focused.","The brain can process information more efficiently when people continuously switch their attention between different stimuli.","Quiet environments may help people develop new ideas by allowing unconscious mental processes to operate more freely.","People generally benefit more from complete silence than from moderate background noise.","Creative ideas usually appear only when people intentionally search for solutions.","Reducing external stimulation can completely prevent negative thoughts and feelings.","The main purpose of creating periods of silence is to eliminate all forms of modern communication."],
 g:["頻繁干擾會逐漸降低專注所需的心力。","持續在不同刺激間切換注意力，大腦處理資訊更有效率。","安靜環境讓潛意識運作更自由，有助產生新想法。","一般來說完全安靜比適度背景音更有益。","創意通常只在刻意尋找解法時出現。","減少外在刺激能完全避免負面想法與感受。","創造安靜時段的主要目的是消除所有現代通訊。"], a:"AC",
 x:"(A) 第二段 drain mental energy、exhaust the resources for concentration ✔。(C) 第三段 unconscious mental processes come into play ✔。(B) 與第二段相反；(D) 第四段說有人覺得適度背景音更舒服；(E) 第三段說創意常在 <b>not</b> actively searching 時出現；(F) 第四段說完全安靜反而可能讓人更意識到負面想法，completely 錯；(G) 最後一段說重點不是消除噪音。多選題每個選項獨立判斷，答錯 k 個得 (n−2k)/n 的分數。"}
]}
]},

/* ───────── 第參部分：非選擇題 ───────── */
{id:"open", tab:"非選擇題", range:"中譯英・作文", title:"第參部分：非選擇題", info:"中譯英 2 題共 8 分・英文作文 20 分",
groups:[
{label:"中譯英", note:"每題 4 分", items:[
{n:51, d:"譯1", t:"tr", s:"網路詐騙經常利用假網站、吸引人的廣告和緊急訊息，誘騙民眾洩露個人資料。", f:"參考譯文", a:"譯",
 r:"Online scams often use fake websites, attractive advertisements, and urgent messages to trick people into revealing their personal information.",
 rs:["Internet fraud frequently makes use of fake websites, appealing ads, and urgent messages to deceive people into disclosing their personal data.","Online scammers often take advantage of fake websites, eye-catching advertisements, and urgent messages to lure people into giving away their personal information.","Fake websites, attractive advertisements, and urgent messages are often used in online scams to trick the public into revealing personal information.","Online fraud often relies on fake websites, tempting advertisements, and urgent messages to fool people into leaking their personal data."],
 alt:["online scams → online fraud／Internet fraud","use → make use of／take advantage of／exploit","attractive → appealing／eye-catching／tempting","advertisements → ads","trick sb into V-ing → deceive／fool／lure sb into V-ing","reveal → disclose／leak／give away","personal information（不可數，不加 s）→ personal data"],
 x:"句型：<b>S + use A, B, and C + to V</b>（利用…來…）。「誘騙某人做某事」用 <b>trick／deceive sb into V-ing</b>，into 後面接動名詞。information 不可數，不能寫 informations。三個名詞並列要用逗號＋and。"},
{n:52, d:"譯2", t:"tr", s:"學會查證資訊並注意警訊，可以大幅降低成為網路詐騙受害者的風險。", f:"參考譯文", a:"譯",
 r:"Learning to verify information and pay attention to warning signs can greatly reduce the risk of becoming a victim of online scams.",
 rs:["Learning how to check facts and watch out for warning signs can significantly lower the risk of falling victim to online fraud.","If people learn to verify information and notice red flags, they can greatly reduce the risk of becoming victims of online scams.","By learning to verify information and paying attention to warning signs, we can considerably reduce our chances of being cheated online.","Knowing how to verify information and being alert to warning signs can sharply reduce the risk of becoming a victim of Internet fraud."],
 alt:["verify information → check facts／fact-check","pay attention to → watch out for／be alert to／notice","warning signs → red flags","greatly → significantly／considerably／sharply","reduce → lower／decrease","become a victim of → fall victim to"],
 x:"主詞是兩個動作 → 用動名詞 <b>Learning to V… and V…</b>，動名詞主詞視為單數（can 後面不受影響，但若用現在式要加 s）。<b>learn to verify… and (to) pay attention to…</b> 兩個原形對等。「…的風險」<b>the risk of V-ing</b>，of 後接 becoming。和第 1 題連貫，主題都是 online scams。"}
]},
{label:"英文作文", note:"至少 120 字", items:[
{n:53, d:"作文", t:"es", s:"提示：以下左右兩圖各為 John 去年上、下半年下班後的休閒活動示意圖。請寫一篇英文作文，文分兩段。第一段描述兩圖所呈現的活動類型的改變。第二段寫出你下課（或下班）後會從事何種活動來紓壓，促進身心健康。", img:"e4-essay.jpg", alt_img:"左圖：John 癱在沙發上吃洋芋片、披薩、爆米花看電視，地上滿是垃圾食物。右圖：John 在健身房舉啞鈴，身材結實。", f:"範文", a:"範",
 r:"<p>The two pictures show how John's after-work activities changed over the past year. In the first half of the year, John spent his evenings slumped on the sofa, munching on chips, pizza, and popcorn while staring at the TV. Junk food and empty boxes were scattered all over the floor, and he grew overweight and sluggish. In the second half of the year, however, John turned over a new leaf. Instead of being a couch potato, he started going to the gym after work. By lifting weights regularly, he built strong muscles and looked full of energy and determination.</p><p>As for me, I usually relieve stress after school by jogging along the riverbank near my home. When I run, I can leave my worries about tests behind and simply enjoy the fresh air and the sunset. Jogging not only keeps me physically fit but also clears my mind, so I sleep better at night and focus better in class the next day. Sometimes I invite my friends to run with me, which makes exercising even more fun. I believe a healthy body and a relaxed mind go hand in hand, and that is why jogging has become part of my daily routine.</p>",
 alt:["couch potato 整天看電視的懶人","junk food 垃圾食物","slumped on the sofa 癱在沙發上","turn over a new leaf 改過自新、重新開始","work out／hit the gym 健身","relieve／release stress 紓壓","clear my mind 讓頭腦清醒","keep fit／stay in shape 保持健康身材","go hand in hand 相輔相成"],
 x:"<b>第一段</b>：描述「改變」，用過去式；上半年 vs. 下半年要有轉折詞（however／in contrast／instead of），兩張圖各寫出 2–3 個看得到的細節（吃什麼、做什麼、身材）。<b>第二段</b>：用現在式寫自己的習慣，要包含「什麼活動」＋「怎麼紓壓」＋「對身心的好處」，最好有一個具體情境或例子。字數至少 120 字，範文約 210 字。"}
]}
]},

/* ───────── 答案總表 ───────── */
{id:"key", tab:"答案總表", range:"1–50", title:"答案總表", info:"點格子顯示答案，或用「全部顯示」", key:true}
]
},
{
id: "zj-rc4",
name: "形容詞子句 (4)",
sub: "趙捷英文・形容詞子句（4）・1150QE0204-B",
secs: [

/* ───────── 選擇題 ───────── */
{id:"mc", tab:"選擇題", range:"1–25", title:"形容詞子句（4）", info:"第 1–25 題・單選",
groups:[
{label:"1–5", items:[
{n:1, s:"This room, {1}, looks very cozy.",
 o:["whose furniture includes an antique table","which there is antique furniture","where are many pieces of antique furniture","which furniture is made of wood"], a:"A",
 x:"<b>whose＋N</b> 表所有格：the room's furniture → whose furniture，子句 whose furniture includes an antique table 完整。(B) which 後面 there is… 已完整，沒有缺主詞或受詞；(C) 要寫 where <b>there are</b> many pieces…；(D) which 不能直接修飾名詞，應為 whose furniture。"},
{n:2, s:"We need a secretary {2}.",
 o:["who's English skills are good","with a high level of proficiency in English","whose is good at English","that English is fluent"], a:"B",
 x:"介系詞片語 <b>with＋N</b> 也能當形容詞修飾名詞（＝who has a high level of proficiency in English）。(A) who's＝who is，應為 whose English skills；(C) whose 後面要接名詞；(D) that 後面 English is fluent 已完整，關代沒有作用。"},
{n:3, s:"The local residents, half of {3} having developed cancer, are asking for compensation from the nuclear power plant.",
 o:["which","who","whom","them"], a:"D",
 x:"空格後是 <b>having developed</b>（分詞），不是限定動詞，所以這裡不是關係子句，而是<b>獨立分詞構句</b>：half of them having developed cancer（＝and half of them have developed cancer）。若用關代要寫 half of whom <b>have</b> developed cancer。"},
{n:4, s:"The jury didn't believe the reasons {4} the defendant said for his being at the scene of the murder.",
 o:["which","why","what","how"], a:"A",
 x:"子句 the defendant said ___ 中 said 缺受詞，要用關代 <b>which</b>（先行詞 the reasons 當 said 的受詞）。why 是關係副詞，後面要接完整子句（the reason why he was there），不能補受詞；what 本身含先行詞，不能接在 the reasons 後。"},
{n:5, s:"Chinese New Year is the time {5} family members get together and welcome the coming year.",
 o:["what","where","which","when"], a:"D",
 x:"先行詞 the time 表時間，子句 family members get together… 完整 → 關係副詞 <b>when</b>（＝at which）。"}
]},
{label:"6–10", items:[
{n:6, s:"That suspect doesn't look like such a man {6} would kill a person.",
 o:["that","as","whom","like"], a:"B",
 x:"先行詞前有 <b>such</b>，關代用 <b>as</b>（準關係代名詞）：such a man as would kill a person。同理 the same … as、as … as。"},
{n:7, s:"In such a globalized world, {7} happens on the other side of the world will also affect us.",
 o:["which","what","where","whichever"], a:"B",
 x:"空格引導名詞子句當主詞，且在子句中當 happens 的主詞 → <b>what</b>（＝the thing that）。which 需要先行詞；whichever 指「有範圍的任一個」，這裡沒有選項範圍。"},
{n:8, s:"There is no student in my class {8} knows this simple word, apple. That is, everyone knows what the word means.",
 o:["which","whom","but","that"], a:"C",
 x:"準關係代名詞 <b>but</b>＝who…not，用在否定先行詞後：no student but knows＝no student who doesn't know → 人人都知道（呼應 That is, everyone knows…）。用 that 意思會變成「沒有人知道」，與後句矛盾。"},
{n:9, s:"Pam is the youngest model {9} on the cover of this fashion magazine.",
 o:["appeared","to appear","who appear","appears"], a:"B",
 x:"先行詞有 <b>the＋最高級／the first／the only</b> 時，可用 <b>to V</b> 修飾：the youngest model to appear＝who has appeared。(C) who 指 model（單數），動詞應為 appears；(D) 缺關代。"},
{n:10, s:"Michael Jackson, {10}, still has many fans worldwide after his death.",
 o:["whom was already a legend while alive","that many people have admired","who was admired by many people","with whom many reporters interviewed"], a:"C",
 x:"逗號後的非限定用法，指人用 <b>who</b>（主格）。(A) 當主詞要用 who，不是 whom；(B) 非限定用法不能用 that；(D) interview 是及物動詞（interview sb），不需介系詞 with。"}
]},
{label:"11–15", items:[
{n:11, s:"National Taiwan University, {11} I graduated, is considered to be one of the most prestigious universities in Taiwan.",
 o:["which","from which","there","that"], a:"B",
 x:"<b>graduate from</b> 某校 → 介系詞移到關代前：from which I graduated（＝which I graduated from）。graduate 是不及物，所以單用 which 會缺介系詞；非限定用法不用 that。"},
{n:12, s:"The dishes in this restaurant cost more {12} they are really worth.",
 o:["what","than","which","as"], a:"B",
 x:"前面有比較級 <b>more</b> → 用 <b>than</b>（準關係代名詞，代替 worth 的受詞）：cost more than they are really worth 價格高於實際價值。"},
{n:13, s:"Let's not put the blame on anyone. I believe that there is no one on the team but {13}.",
 o:["wants to lose the game","doesn't want to lose the game","wants to win the game","doesn't want to win the game"], a:"C",
 x:"<b>no one but＋V</b>＝no one who doesn't V。不要怪任何人 → 相信隊上「沒有人不想贏」：no one but wants to win the game。(B)(D) but 已含否定，再加 doesn't 會雙重否定，意思相反。"},
{n:14, s:"We want to know the way {14} you win the girl's heart.",
 o:["how","which","that","where"], a:"C",
 x:"<b>the way 與 how 不能並用</b>：寫 the way／how／the way that／the way in which。which 後面要缺主詞或受詞，這裡 you win the girl's heart 完整。"},
{n:15, s:"{15} has listened to his music will be fascinated by the elegant melody.",
 o:["Those who","No matter who","Whoever","Who"], a:"C",
 x:"<b>Whoever</b>＝anyone who，引導名詞子句當主詞，動詞用單數 has listened。(A) Those who 要接複數動詞 have listened；(B) No matter who 引導副詞子句，不能當主詞。"}
]},
{label:"16–20", items:[
{n:16, s:"{16} is often the case, the boys in this class are good at math, physics, and chemistry, while girls are good at English, history, and geography.",
 o:["Which","That","As","What"], a:"C",
 x:"<b>As is often the case</b>（這是常有的事）是固定用法，as 代替後面整個主要子句，可放句首。Which is often the case 只能放在主要子句後面（…, which is often the case）。"},
{n:17, s:"The island is surrounded by about 100 other islands, some of {17} being just rocks sticking out of the sea.",
 o:["which","them","that","what"], a:"B",
 x:"空格後是 <b>being</b>（分詞），不是限定動詞 → 獨立分詞構句：some of them being just rocks。若用關代要寫 some of which <b>are</b> just rocks。（與第 3 題同類）"},
{n:18, s:"The teacher hopes that {18} reads this article will be motivated to study harder.",
 o:["no matter who","whoever","who","those who"], a:"B",
 x:"空格引導名詞子句當 that 子句的主詞 → <b>whoever</b>（＝anyone who），單數動詞 reads。(D) those who 要接複數 read；no matter who 不能當主詞。"},
{n:19, s:"Lisa is a volunteer {19} ambition in life is to help more poor children.",
 o:["whose","who","that","whom"], a:"A",
 x:"the volunteer's ambition → <b>whose ambition</b>，空格後直接接名詞，用所有格關代。"},
{n:20, s:"I want to thank my parents and teachers for making me {20} I am today.",
 o:["who","whom","that","what"], a:"D",
 x:"<b>what I am today</b>（今天的我）是固定用法，what＝the person that，名詞子句當 making me 的受詞補語。"}
]},
{label:"21–25", items:[
{n:21, s:"There are five models of laptops for you to choose from, three of {21} cost more than 50,000 dollars.",
 o:["whichever","them","that","which"], a:"D",
 x:"逗號後有限定動詞 <b>cost</b>，兩個子句之間沒有連接詞 → 要用關代連接：three of <b>which</b> cost…（＝and three of them cost…）。用 them 會變成兩句逗號相連；of 後面不能接 that。與第 3、17 題對照：後面是分詞用 them，是動詞用 which。"},
{n:22, s:"Disneyland is a marvelous place {22} will bring your childhood dreams back to life.",
 o:["which","at which","where","what"], a:"A",
 x:"子句 ___ will bring… 缺主詞 → 關代 <b>which</b>。先行詞是地方不一定用 where：where 是關係副詞，後面要接完整子句。"},
{n:23, s:"The way {23} the clouds change the colors when the sun sets is a natural wonder at this scenic spot.",
 o:["that","which","how","from which"], a:"A",
 x:"the way 後可接 <b>that</b> 或 in which（也可省略），但 <b>the way how</b> 不可並用。the clouds change the colors 完整，所以 which 不行。（原卷印作 the clouds changes，主詞 clouds 是複數，應為 change。）"},
{n:24, s:"The cup {24} I bought yesterday is on the desk.",
 o:["which","of which","who","whom"], a:"A",
 x:"先行詞 the cup 是物，當 bought 的受詞 → <b>which</b>（也可用 that 或省略）。who／whom 指人。"},
{n:25, s:"A video game {25} the plot of school shootings caused serious controversy by allowing players to play either as the shooter or as a police officer.",
 o:["which characterizes","features","featured by","characterized by"], a:"D",
 x:"主要動詞是 caused，空格要修飾 a video game。<b>characterized by N</b>（以…為特色）＝which is characterized by。(A) 遊戲「描述特徵」劇情，方向相反；(B) 缺關代，兩個動詞；(C) 應為主動 featuring the plot（＝which features）。"}
]}
]},

/* ───────── 答案總表 ───────── */
{id:"key", tab:"答案總表", range:"1–25", title:"答案總表", info:"點格子顯示答案，或用「全部顯示」", key:true}
]
}

];
