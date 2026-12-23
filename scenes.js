/* 町 — SCENES. All the content lives here; index.html is only the engine that plays it.
   To add a scene, add one object to SCENES. Nothing else has to change unless it needs a new place.

   Step types
     {who, ja, en, act?, n?}      a line. who = a key in cast. "you" = the learner's line (the game pauses for it).
                                  ja: {漢字|よみ} puts furigana on top. n = a short usage note (shown in the script).
                                  act: bow | nod | point | think
     {go:who, to:"spot"}          walk to a named spot (spots are in index.html, SPOTS)
     {face:who, to:who|"spot"}    turn
     {sfx:"chime|ticket|print|beep|ring|pickup|hold|hangup|thud"}
     {prop:"parcel", at:"you|counter|scale|gone"}
     {prop:"card|form|rx|letter|book|meds|spray", at:"you|desk|reader|rxDesk|outDesk|gone"}   (desk + reader = clinic, the rest = pharmacy)
     {say:"…"}                    a line of narration, never spoken
     {wait:ms}
     {choice:[{en, steps:[…]}, …]} the learner picks; in Watch mode the first one plays
   voice: maria | clerk | izakaya | pa | recep | doctor | pharm      via: room | pa | phone  (how it sounds)                                */
window.SCENES = [
{
  id:"post-us", place:"post", start:"postDoor", icon:"〒",
  t:"{郵便局|ゆうびんきょく}でアメリカに{荷物|にもつ}を{送|おく}る", en:"Post office: send a parcel to the US",
  level:"around N4", mins:"4 min",
  intro:"You have a birthday present for a friend in the US. You already filled in the label on your phone, so you have a QR code.",
  tip:"Checked against Japan Post's site in December 2026. A personal gift worth US$100 or less can go from an ordinary post office with no customs prepayment. Anything sold, or worth more, has extra steps. Prices are the up-to-1 kg rates and are due to rise on 1 February 2027. The delivery times spoken here are rough examples.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, clerk:{name:"Clerk", voice:"clerk", npc:"clerk"}, pa:{name:"Announcement", voice:"pa", via:"pa"} },
  steps:[
    {prop:"parcel", at:"you"},
    {say:"Take a number first."},
    {go:"you", to:"ticket"}, {sfx:"ticket"},
    {go:"you", to:"waiting"}, {wait:700}, {sfx:"chime"},
    {who:"pa", ja:"{番号札|ばんごうふだ}、{二十三番|にじゅうさんばん}でお{待|ま}ちのお{客様|きゃくさま}、{一番|いちばん}の{窓口|まどぐち}へどうぞ。", en:"Customer waiting with ticket number 23, please come to window 1.", n:"番号札 is the numbered ticket. Listen for your number, then the window number."},
    {go:"you", to:"counter"}, {prop:"parcel", at:"counter"},
    {who:"clerk", ja:"お{待|ま}たせいたしました。", en:"Thank you for waiting.", act:"bow"},
    {who:"you", ja:"すみません、これをアメリカに{送|おく}りたいんですが。", en:"Excuse me, I'd like to send this to America…", n:"〜たいんですが leaves the sentence open, so the clerk takes over. It works as an opener at almost any counter."},
    {who:"clerk", ja:"はい、アメリカですね。EMSと{航空便|こうくうびん}がございますが、どちらになさいますか。", en:"America, certainly. We have EMS and airmail. Which would you like?", n:"どちらになさいますか = どちらにしますか in polite service Japanese."},
    {choice:[
      {en:"Ask which one is faster", steps:[
        {who:"you", ja:"{早|はや}く{着|つ}くのはどちらですか。", en:"Which one arrives sooner?"},
        {who:"clerk", ja:"EMSのほうが{早|はや}いです。{追跡|ついせき}もできますよ。", en:"EMS is faster. You can track it, too.", act:"nod"},
        {who:"you", ja:"じゃあ、EMSでお{願|ねが}いします。", en:"Then EMS, please.", n:"Choice + でお願いします: the most useful way to pick anything."}, {set:"ems"}]},
      {en:"No rush: choose airmail", steps:[
        {who:"you", ja:"{急|いそ}いでいないので、{航空便|こうくうびん}でお{願|ねが}いします。", en:"I'm not in a hurry, so airmail, please."},
        {who:"clerk", ja:"EMSより{少|すこ}し{日数|にっすう}がかかりますが、よろしいですか。", en:"It takes a few more days than EMS. Is that all right?"},
        {who:"you", ja:"はい、{大丈夫|だいじょうぶ}です。", en:"Yes, that's fine."}, {set:"air"}]}
    ]},
    {who:"clerk", ja:"{送|おく}り{状|じょう}は、もうお{作|つく}りになりましたか。", en:"Have you already made the shipping label?", n:"送り状 is the shipping label. お作りになりました is the respectful form of 作りました."},
    {who:"you", ja:"はい、スマホで{作|つく}りました。QRコードがあります。", en:"Yes, I made it on my phone. I have a QR code."},
    {who:"clerk", ja:"では、あちらの{機械|きかい}にQRコードをかざして、{印刷|いんさつ}をお{願|ねが}いします。", en:"Then please hold the QR code over that machine to print it.", act:"point", n:"かざす: hold something over a reader. You'll hear it with IC cards and phones."},
    {go:"you", to:"printer"}, {sfx:"print"}, {wait:900}, {go:"you", to:"counter"},
    {who:"you", ja:"これでいいですか。", en:"Is this all right?", n:"Good for checking any form or label."},
    {who:"clerk", ja:"はい、ありがとうございます。{中身|なかみ}は{何|なん}でしょうか。", en:"Yes, thank you. What's inside?", act:"nod"},
    {who:"you", ja:"Tシャツと{本|ほん}です。{友達|ともだち}へのプレゼントです。", en:"A T-shirt and a book. It's a present for a friend."},
    {who:"clerk", ja:"{全部|ぜんぶ}でおいくらぐらいのものですか。", en:"About how much is it all worth?"},
    {who:"you", ja:"{八千円|はっせんえん}ぐらいです。", en:"About 8,000 yen."},
    {who:"clerk", ja:"{電池|でんち}やスプレーなど、{危険|きけん}なものは{入|はい}っていませんか。", en:"There's nothing dangerous in it, like batteries or sprays?", n:"A negative question."},
    {who:"you", ja:"はい、{入|はい}っていません。", en:"Right, there isn't.", n:"The trap: はい agrees with the negative question. In English you'd say “No, there isn't.”"},
    {who:"clerk", ja:"では、{重|おも}さをはかりますね。", en:"I'll weigh it, then."},
    {prop:"parcel", at:"scale"}, {sfx:"thud"}, {wait:900},
    {if:"ems", steps:[{who:"clerk", ja:"{九百|きゅうひゃく}グラムですので、{五千三百円|ごせんさんびゃくえん}でございます。", en:"It's 900 grams, so that will be 5,300 yen."}]},
    {if:"air", steps:[{who:"clerk", ja:"{九百|きゅうひゃく}グラムですので、{四千二百円|よんせんにひゃくえん}でございます。", en:"It's 900 grams, so that will be 4,200 yen."}]},
    {who:"you", ja:"カードは{使|つか}えますか。", en:"Can I use a card?"},
    {who:"clerk", ja:"はい、ご{利用|りよう}いただけます。こちらにタッチをお{願|ねが}いします。", en:"Yes, you can. Please tap here.", act:"point"},
    {wait:500}, {sfx:"beep"}, {prop:"parcel", at:"gone"},
    {who:"clerk", ja:"ありがとうございます。こちらが{控|ひか}えです。", en:"Thank you. Here's your copy.", n:"控え: your copy of a form or receipt. Keep it, the tracking number is on it."},
    {who:"you", ja:"どのぐらいで{着|つ}きますか。", en:"How long will it take to arrive?"},
    {if:"ems", steps:[{who:"clerk", ja:"{一週間|いっしゅうかん}から{二週間|にしゅうかん}ほどですが、{税関|ぜいかん}で{遅|おく}れることもございます。", en:"About one to two weeks, though it can be delayed at customs."}]},
    {if:"air", steps:[{who:"clerk", ja:"{二週間|にしゅうかん}ほどですが、{税関|ぜいかん}で{遅|おく}れることもございます。", en:"About two weeks, though it can be delayed at customs."}]},
    {who:"you", ja:"わかりました。ありがとうございました。", en:"I see. Thank you very much."},
    {who:"clerk", ja:"ありがとうございました。", en:"Thank you.", act:"bow"},
    {go:"you", to:"postDoor"}
  ]
},
{
  id:"izakaya-call", place:"home", start:"phone", icon:"☎",
  t:"{電話|でんわ}で{居酒屋|いざかや}を{予約|よやく}する", en:"Phone call: book a table at an izakaya",
  level:"N4 lines, N3 listening", mins:"3 min",
  intro:"Dinner for four this Saturday. You want seven o'clock. No face to read this time, only the voice.",
  tip:"Restaurants usually say times on the 24-hour clock, so 十九時 is 7 p.m. Repeat the time back if you aren't sure: 十九時、七時ですね。",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, staff:{name:"Izakaya staff", voice:"izakaya", via:"phone"} },
  steps:[
    {sfx:"ring"}, {sfx:"pickup"},
    {who:"staff", ja:"お{電話|でんわ}ありがとうございます。{居酒屋|いざかや}ゆうなぎでございます。", en:"Thank you for calling. This is Izakaya Yūnagi."},
    {who:"you", ja:"すみません、{予約|よやく}をお{願|ねが}いしたいんですが。", en:"Excuse me, I'd like to make a reservation…"},
    {who:"staff", ja:"ありがとうございます。ご{希望|きぼう}の{日|ひ}にちとお{時間|じかん}をお{願|ねが}いいたします。", en:"Thank you. What date and time would you like?", n:"ご希望の日にち is “the day you'd like”. It ends in お願いいたします, but it is a question for you."},
    {who:"you", ja:"{今週|こんしゅう}の{土曜日|どようび}、{七時|しちじ}からお{願|ねが}いします。", en:"This Saturday, from seven, please."},
    {who:"staff", ja:"{土曜日|どようび}の{十九時|じゅうくじ}ですね。{何名様|なんめいさま}でしょうか。", en:"Saturday at 19:00. For how many people?", n:"十九時 = 7 p.m. 何名様 is the polite 何人."},
    {who:"you", ja:"{四人|よにん}です。", en:"Four people.", n:"Answer with 人. 名様 is only for the staff to use about you."},
    {who:"staff", ja:"{少々|しょうしょう}お{待|ま}ちください。", en:"One moment, please."},
    {sfx:"hold"},
    {who:"staff", ja:"お{待|ま}たせいたしました。{申|もう}し{訳|わけ}ございません、{十九時|じゅうくじ}は{満席|まんせき}でして。{十八時|じゅうはちじ}か、{二十時半|にじゅうじはん}でしたらご{用意|ようい}できますが、いかがでしょうか。", en:"Thank you for waiting. I'm sorry, 19:00 is fully booked. We could offer 18:00 or 20:30. How would that be?", n:"満席でして trails off on purpose: a soft no. でしたら = なら, politely."},
    {choice:[
      {en:"Take six o'clock", steps:[
        {who:"you", ja:"じゃあ、{六時|ろくじ}でお{願|ねが}いします。", en:"Then six o'clock, please."},
        {who:"staff", ja:"かしこまりました。{土曜日|どようび}の{十八時|じゅうはちじ}、{四名様|よんめいさま}ですね。", en:"Certainly. Saturday at 18:00, for four."}, {set:"six"}]},
      {en:"Take eight thirty", steps:[
        {who:"you", ja:"じゃあ、{八時半|はちじはん}でお{願|ねが}いします。", en:"Then eight thirty, please."},
        {who:"staff", ja:"かしこまりました。{土曜日|どようび}の{二十時半|にじゅうじはん}、{四名様|よんめいさま}ですね。", en:"Certainly. Saturday at 20:30, for four."}, {set:"late"}]}
    ]},
    {who:"staff", ja:"お{席|せき}は{二時間制|にじかんせい}となっておりますが、よろしいでしょうか。", en:"Tables have a two-hour limit. Is that all right?", n:"〜制 is a system or rule: 二時間制 (two-hour limit), 予約制 (by reservation only)."},
    {who:"you", ja:"はい、{大丈夫|だいじょうぶ}です。", en:"Yes, that's fine."},
    {who:"staff", ja:"アレルギーや{苦手|にがて}な{食|た}べ{物|もの}はございますか。", en:"Do you have any allergies, or foods you don't eat?"},
    {who:"you", ja:"{一人|ひとり}、えびが{食|た}べられません。", en:"One of us can't eat shrimp.", n:"Put the number of people first, then the problem. If it is an allergy, say so: えびアレルギーです。"},
    {who:"staff", ja:"えびですね。かしこまりました。お{名前|なまえ}をお{願|ねが}いいたします。", en:"Shrimp, understood. May I have your name?"},
    {who:"you", ja:"マリアです。", en:"It's Maria."},
    {who:"staff", ja:"マリア{様|さま}ですね。お{電話番号|でんわばんごう}は、{今|いま}おかけの{番号|ばんごう}でよろしいでしょうか。", en:"Maria. Is the number you're calling from the right one for you?", n:"今おかけの番号 = the number you are calling from now."},
    {who:"you", ja:"はい、この{番号|ばんごう}でお{願|ねが}いします。", en:"Yes, this number, please."},
    {if:"six", steps:[{who:"staff", ja:"それでは、{土曜日|どようび}の{十八時|じゅうはちじ}にお{待|ま}ちしております。", en:"Then we look forward to seeing you on Saturday at 18:00."}]},
    {if:"late", steps:[{who:"staff", ja:"それでは、{土曜日|どようび}の{二十時半|にじゅうじはん}にお{待|ま}ちしております。", en:"Then we look forward to seeing you on Saturday at 20:30."}]},
    {who:"you", ja:"はい、よろしくお{願|ねが}いします。{失礼|しつれい}します。", en:"Thank you, see you then. Goodbye.", n:"失礼します is the normal way to end a call like this. じゃあね and バイバイ are for friends."},
    {who:"staff", ja:"{失礼|しつれい}いたします。", en:"Goodbye."},
    {sfx:"hangup"}
  ]
},
{
  id:"clinic-allergy", place:"clinic", start:"clinicDoor", icon:"🩺",
  t:"{内科|ないか}でアレルギーを{診|み}てもらう", en:"Clinic: see a doctor about allergies",
  level:"N3 lines, some N2 listening", mins:"7 min",
  intro:"Your nose has been running for two weeks, and lately you've been coughing at night. It's your first time at this clinic. You have your My Number Card with you.",
  tip:"Language practice, not medical advice. Checked in December 2026 on the health ministry's site: the old insurance cards are no longer valid, so you show a My Number Card registered as your insurance, or a 資格確認書. A prescription is good for 4 days counting the day it's written, weekends and holidays included. Large hospitals charge ¥7,000 or more extra for a first visit without a referral letter. The bill here is only a rough example.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, recep:{name:"Receptionist", voice:"recep", npc:"recep"}, doctor:{name:"Doctor", voice:"doctor", npc:"doctor"} },
  steps:[
    {go:"you", to:"reception"},
    {who:"recep", ja:"こんにちは。{今日|きょう}はどうなさいましたか。", en:"Hello. What brings you in today?", act:"bow", n:"どうなさいましたか is the standard medical “what's the matter?”. It's どうしましたか, one step politer."},
    {who:"you", ja:"{鼻水|はなみず}とくしゃみが{止|と}まらなくて、{診|み}ていただきたいんですが。", en:"I can't stop sneezing and my nose keeps running, so I'd like to see the doctor…", n:"診る (examine) is a different kanji from 見る. 診ていただきたいんですが is a polite way to ask to be seen."},
    {who:"recep", ja:"{当院|とういん}は{初|はじ}めてですか。", en:"Is this your first time at our clinic?", n:"当院 = this clinic or hospital, as staff say it."},
    {who:"you", ja:"はい、{初|はじ}めてです。", en:"Yes, it's my first time."},
    {who:"recep", ja:"マイナンバーカードか、{資格確認書|しかくかくにんしょ}はお{持|も}ちですか。", en:"Do you have your My Number Card, or an eligibility certificate?", n:"資格確認書 is what people without a registered My Number Card show now that the old insurance cards have ended."},
    {who:"you", ja:"マイナンバーカードがあります。", en:"I have my My Number Card."},
    {who:"recep", ja:"では、こちらの{機械|きかい}にカードを{置|お}いて、{顔認証|かおにんしょう}か{暗証番号|あんしょうばんごう}で{受付|うけつけ}をお{願|ねが}いします。", en:"Then please put the card on this machine and check in with face recognition or your PIN.", act:"point", n:"顔認証 = face recognition. 暗証番号 = PIN."},
    {go:"you", to:"reader"}, {prop:"card", at:"reader"}, {wait:1200}, {sfx:"beep"}, {prop:"card", at:"gone"},
    {go:"you", to:"reception"}, {prop:"form", at:"desk"},
    {who:"recep", ja:"ありがとうございます。こちらの{問診票|もんしんひょう}にご{記入|きにゅう}をお{願|ねが}いします。", en:"Thank you. Please fill in this medical questionnaire.", n:"問診票: the form about your symptoms, past illnesses, medicines and allergies."},
    {who:"you", ja:"あの、{漢字|かんじ}が{苦手|にがて}なので、ひらがなで{書|か}いてもいいですか。", en:"Um, I'm not good at kanji, so is it all right if I write in hiragana?"},
    {who:"recep", ja:"もちろん、{大丈夫|だいじょうぶ}ですよ。わからないところは、{遠慮|えんりょ}なく{聞|き}いてくださいね。", en:"Of course, that's fine. Please don't hesitate to ask about anything you don't understand.", act:"nod"},
    {prop:"form", at:"you"}, {go:"you", to:"clinicSeat"}, {wait:1200}, {say:"You fill in the form and hand it back. Fifteen minutes later…"}, {prop:"form", at:"gone"},
    {who:"recep", ja:"マリアさん、お{待|ま}たせしました。{診察室|しんさつしつ}へどうぞ。", en:"Maria, thank you for waiting. Please go through to the doctor's room.", n:"診察室 is the doctor's room, 待合室 the waiting room."},
    {go:"you", to:"patient"},
    {who:"doctor", ja:"こんにちは。{鼻水|はなみず}とくしゃみですね。いつごろからですか。", en:"Hello. A runny nose and sneezing, I see. Since about when?", act:"nod"},
    {who:"you", ja:"{二週間|にしゅうかん}ぐらい{前|まえ}からです。{掃除|そうじ}をすると、{特|とく}にひどくなります。", en:"Since about two weeks ago. It gets especially bad when I clean.", n:"〜すると、ひどくなります tells the doctor your trigger. Swap in 外に出ると or 猫をさわると."},
    {who:"doctor", ja:"{熱|ねつ}や、のどの{痛|いた}みはありますか。", en:"Any fever or sore throat?"},
    {who:"you", ja:"いいえ、ありません。でも、{目|め}がかゆいです。", en:"No. But my eyes are itchy."},
    {who:"doctor", ja:"なるほど。ほかに、{気|き}になることはありますか。", en:"I see. Is anything else bothering you?", n:"気になること = anything on your mind. This is your chance to mention the other thing."},
    {who:"you", ja:"{夜|よる}、{咳|せき}が{出|で}て、ときどき{胸|むね}がゼーゼーします。", en:"I cough at night, and sometimes my chest wheezes.", n:"ゼーゼー is the sound of wheezing. Sound words are normal here, and very useful: ズキズキ (throbbing), ヒリヒリ (stinging), ムカムカ (queasy)."},
    {who:"doctor", ja:"そうですか。ちょっと{胸|むね}の{音|おと}を{聞|き}かせてください。{大|おお}きく{息|いき}を{吸|す}って…{吐|は}いて。", en:"I see. Let me listen to your chest. Take a big breath in… and out.", act:"point", n:"吸って、吐いて (breathe in, breathe out). You'll hear it at X-rays, too."},
    {wait:1400},
    {who:"doctor", ja:"{今|いま}はきれいな{音|おと}ですね。{鼻|はな}のほうは、ハウスダストなどのアレルギーだと{思|おも}います。", en:"It sounds clear right now. As for your nose, I think it's an allergy to something like house dust."},
    {who:"doctor", ja:"{飲|の}み{薬|ぐすり}と{点鼻薬|てんびやく}を{二週間分|にしゅうかんぶん}{出|だ}しますね。{何|なに}か{心配|しんぱい}なことはありますか。", en:"I'll give you two weeks of tablets and a nasal spray. Do you have any concerns?", n:"薬を出す = to prescribe medicine. 点鼻薬 = nasal spray, 目薬 = eye drops. 〜分 = that many days' worth."},
    {choice:[
      {en:"You're worried about getting sleepy", steps:[
        {who:"you", ja:"{仕事中|しごとちゅう}に{眠|ねむ}くなると{困|こま}るんですが…。", en:"It would be a problem if I got sleepy at work…", n:"〜と困るんですが: a gentle way to say what you need without demanding it."},
        {who:"doctor", ja:"では、{眠|ねむ}くなりにくい{薬|くすり}にしておきますね。", en:"Then I'll make it one that's less likely to make you sleepy.", act:"nod", n:"〜にくい = less likely to, not “never”. The pharmacist will come back to this."}]},
      {en:"Ask if you can take it with other medicine", steps:[
        {who:"you", ja:"ほかの{薬|くすり}と{一緒|いっしょ}に{飲|の}んでも{大丈夫|だいじょうぶ}ですか。", en:"Is it all right to take it with other medicine?"},
        {who:"doctor", ja:"{今|いま}、{何|なに}か{飲|の}んでいますか。", en:"Are you taking anything at the moment?"},
        {who:"you", ja:"いいえ、{今|いま}は{飲|の}んでいません。", en:"No, not at the moment."},
        {who:"doctor", ja:"それなら{大丈夫|だいじょうぶ}です。{何|なに}か{飲|の}むときは、{薬剤師|やくざいし}さんに{確認|かくにん}してください。", en:"Then it's fine. If you do take something, please check with the pharmacist."}]}
    ]},
    {who:"doctor", ja:"それから、{咳|せき}のほうですが、{念|ねん}のため、{総合病院|そうごうびょういん}で{呼吸|こきゅう}の{検査|けんさ}を{受|う}けてみませんか。", en:"And about the cough: just in case, how about having a breathing test at the general hospital?", n:"念のため = just in case. 検査を受ける = to have a test."},
    {choice:[
      {en:"Ask what kind of test it is", steps:[
        {who:"you", ja:"どんな{検査|けんさ}ですか。{痛|いた}いですか。", en:"What kind of test is it? Does it hurt?"},
        {who:"doctor", ja:"いえ、{機械|きかい}に{息|いき}を{強|つよ}く{吹|ふ}き{込|こ}むだけです。{痛|いた}くありませんよ。", en:"No, you just blow hard into a machine. It isn't painful.", act:"nod"}]},
      {en:"Ask if it might be something serious", steps:[
        {who:"you", ja:"{何|なに}か{悪|わる}い{病気|びょうき}でしょうか。", en:"Could it be something serious?"},
        {who:"doctor", ja:"{心配|しんぱい}しすぎなくていいですよ。ただ、{喘息|ぜんそく}の{可能性|かのうせい}もあるので、{一度|いちど}{調|しら}べておきましょう。", en:"You needn't worry too much. But asthma is a possibility, so let's have it checked.", n:"喘息 = asthma. 〜の可能性がある = it's possible that it's…"}]}
    ]},
    {who:"you", ja:"わかりました。お{願|ねが}いします。", en:"All right. Yes, please."},
    {who:"doctor", ja:"では、{紹介状|しょうかいじょう}を{書|か}きます。もし{息|いき}がとても{苦|くる}しくなったら、{検査|けんさ}を{待|ま}たないで、すぐに{受診|じゅしん}してください。", en:"I'll write you a referral letter, then. If it gets very hard to breathe, don't wait for the test. Get medical care right away.", n:"紹介状 = referral letter. 受診する = to see a doctor. In an emergency, call 119."},
    {who:"you", ja:"はい、わかりました。ありがとうございました。", en:"Yes, I understand. Thank you very much."},
    {who:"doctor", ja:"お{大事|だいじ}に。", en:"Take care.", act:"nod", n:"Said to anyone who is ill. ありがとうございます is all you need in reply."},
    {go:"you", to:"clinicSeat"}, {say:"A few minutes later…"},
    {who:"recep", ja:"マリアさん、お{会計|かいけい}です。", en:"Maria, your bill is ready."},
    {go:"you", to:"reception"},
    {who:"recep", ja:"{今日|きょう}は{二千百円|にせんひゃくえん}です。", en:"It's 2,100 yen today."},
    {who:"you", ja:"カードでお{願|ねが}いします。", en:"By card, please.", n:"Some small clinics only take cash, so carry a little."},
    {sfx:"beep"}, {prop:"rx", at:"desk"}, {prop:"letter", at:"desk"},
    {who:"recep", ja:"こちらが{処方箋|しょほうせん}と{紹介状|しょうかいじょう}です。{処方箋|しょほうせん}は、{今日|きょう}を{入|い}れて{四日以内|よっかいない}に{薬局|やっきょく}へお{持|も}ちください。", en:"Here are your prescription and referral letter. Please take the prescription to a pharmacy within four days, counting today.", act:"point", n:"今日を入れて = counting today. Weekends and holidays count as well."},
    {who:"you", ja:"{病院|びょういん}の{予約|よやく}は、{自分|じぶん}でするんですか。", en:"Do I make the hospital appointment myself?", n:"〜んですか checks how something works. Some clinics book it for you, so it's worth asking."},
    {who:"recep", ja:"はい、お{電話|でんわ}で{予約|よやく}をお{願|ねが}いします。{紹介状|しょうかいじょう}は、{開|あ}けずに{病院|びょういん}へお{持|も}ちください。", en:"Yes, please book by phone. Take the letter to the hospital without opening it.", n:"開けずに = 開けないで, a little more formal."},
    {who:"you", ja:"わかりました。{薬局|やっきょく}は{近|ちか}くにありますか。", en:"I see. Is there a pharmacy nearby?"},
    {who:"recep", ja:"はい、すぐ{隣|となり}にございます。お{大事|だいじ}になさってください。", en:"Yes, right next door. Please take care of yourself.", act:"bow"},
    {prop:"letter", at:"gone"}, {prop:"rx", at:"you"},
    {go:"you", to:"clinicDoor"}
  ]
},
{
  id:"pharmacy-rx", place:"pharmacy", start:"pharmDoor", icon:"💊",
  t:"{薬局|やっきょく}で{薬|くすり}をもらう", en:"Pharmacy: fill the prescription",
  level:"N3 lines, some N2 listening", mins:"7 min",
  intro:"Straight from the clinic next door, with your prescription. You've never been to this pharmacy and you don't have a medicine notebook yet.",
  tip:"Language practice, not medical advice: always follow your own prescription. Checked in December 2026. A pharmacy may hand over what it has and send the rest once the pharmacist has explained the medicine to you, but whether it does, and who pays for postage, depends on the pharmacy. From 1 March 2027, some prescription medicines that resemble over-the-counter ones, including common allergy tablets, carry an extra charge of a quarter of the drug's cost, with exemptions. The bill here is only a rough example.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, pharm:{name:"Pharmacist", voice:"pharm", npc:"pharm"} },
  steps:[
    {prop:"rx", at:"you"}, {go:"you", to:"rxIn"},
    {who:"pharm", ja:"こんにちは。{処方箋|しょほうせん}をお{預|あず}かりします。", en:"Hello. I'll take your prescription.", act:"bow", n:"お預かりします: “I'll hold on to this for you”. Also said for cards and cash."},
    {prop:"rx", at:"rxDesk"},
    {who:"you", ja:"はい、お{願|ねが}いします。{初|はじ}めてなんですが。", en:"Here you are. It's my first time here, though."},
    {who:"pharm", ja:"ありがとうございます。お{薬手帳|くすりてちょう}はお{持|も}ちですか。", en:"Thank you. Do you have a medicine notebook?", n:"お薬手帳: the little booklet that records every medicine you're given. There are phone apps too."},
    {who:"you", ja:"いいえ、まだ{持|も}っていません。{作|つく}ってもらえますか。", en:"No, I don't have one yet. Could you make me one?", n:"〜てもらえますか = could you … for me? Good for almost any request."},
    {who:"pharm", ja:"はい、お{作|つく}りしますね。{今|いま}まで、{薬|くすり}でアレルギーが{出|で}たことはありますか。", en:"Certainly, I'll make you one. Have you ever had an allergic reaction to a medicine?", act:"nod"},
    {who:"you", ja:"いいえ、ありません。", en:"No, I haven't.", n:"If you have: 〜という薬で、じんましんが出ました (I got hives from a medicine called…)."},
    {who:"pharm", ja:"ほかに、{今|いま}{飲|の}んでいるお{薬|くすり}やサプリメントはありますか。", en:"Are you taking any other medicines or supplements now?"},
    {who:"you", ja:"いいえ、{特|とく}にありません。", en:"No, nothing in particular."},
    {who:"pharm", ja:"ジェネリック{医薬品|いやくひん}でもよろしいですか。", en:"Would generic medicine be all right?", n:"医薬品 is the formal word for 薬."},
    {choice:[
      {en:"Generic is fine", steps:[
        {who:"you", ja:"はい、ジェネリックでお{願|ねが}いします。", en:"Yes, generic, please."}]},
      {en:"Ask what the difference is", steps:[
        {who:"you", ja:"{普通|ふつう}の{薬|くすり}と{何|なに}が{違|ちが}うんですか。", en:"How is it different from the regular one?"},
        {who:"pharm", ja:"{有効成分|ゆうこうせいぶん}は{同|おな}じで、お{値段|ねだん}が{安|やす}くなります。", en:"The active ingredient is the same, and it costs less.", n:"有効成分 = active ingredient."},
        {who:"you", ja:"じゃあ、ジェネリックでお{願|ねが}いします。", en:"Then generic, please."}]}
    ]},
    {who:"pharm", ja:"かしこまりました。ご{用意|ようい}しますので、おかけになってお{待|ま}ちください。", en:"Certainly. I'll get it ready, so please have a seat.", n:"おかけになる = to sit down, respectfully. Nothing to do with phone calls this time."},
    {prop:"rx", at:"gone"}, {go:"you", to:"pharmSeat"}, {go:"pharm", to:"shelf"}, {wait:1800}, {go:"pharm", to:"pharmOut"}, {prop:"book", at:"outDesk"}, {prop:"meds", at:"outDesk"}, {prop:"spray", at:"outDesk"},
    {who:"pharm", ja:"マリアさん、お{待|ま}たせいたしました。こちらへどうぞ。", en:"Maria, thank you for waiting. This way, please."},
    {go:"you", to:"rxOut"},
    {who:"pharm", ja:"{申|もう}し{訳|わけ}ございません。{飲|の}み{薬|ぐすり}の{在庫|ざいこ}が{足|た}りなくて、{今日|きょう}は{一週間分|いっしゅうかんぶん}しかお{渡|わた}しできないんです。", en:"I'm very sorry. We don't have enough of the tablets in stock, so I can only give you one week's worth today.", act:"bow", n:"在庫が足りない = not enough stock. しか + negative = only."},
    {who:"you", ja:"そうですか。{残|のこ}りはどうなりますか。", en:"I see. What happens with the rest?", n:"残り = the rest. どうなりますか asks what happens next without sounding annoyed."},
    {who:"pharm", ja:"{明日|あした}{入|はい}る{予定|よてい}ですので、{残|のこ}りの{一週間分|いっしゅうかんぶん}は、ご{自宅|じたく}にお{送|おく}りするか、{取|と}りに{来|き}ていただくことになります。どうなさいますか。", en:"It's due in tomorrow, so we can send the remaining week's worth to your home, or you can come and pick it up. Which would you like?", n:"〜か、〜か: two options in one long sentence. Catch 送る and 取りに来る and you're fine."},
    {choice:[
      {en:"Have it sent to your home", steps:[
        {who:"you", ja:"{家|いえ}に{送|おく}ってもらえますか。{送料|そうりょう}はかかりますか。", en:"Could you send it to my home? Is there a delivery charge?", n:"送料 = postage. 〜がかかる = to cost."},
        {who:"pharm", ja:"いいえ、{今回|こんかい}は{送料|そうりょう}はいただきません。あさってには{届|とど}くと{思|おも}います。", en:"No, we won't charge for delivery this time. It should arrive by the day after tomorrow.", n:"いただきません here = we won't take (your money)."},
        {who:"you", ja:"{昼間|ひるま}は{仕事|しごと}なので、{夜|よる}に{届|とど}けてもらうことはできますか。", en:"I work during the day, so could it be delivered in the evening?"},
        {who:"pharm", ja:"はい、{夜|よる}の{時間|じかん}を{指定|してい}しておきますね。こちらに、ご{住所|じゅうしょ}とお{電話番号|でんわばんごう}をお{願|ねが}いします。", en:"Yes, I'll request an evening slot. Please write your address and phone number here.", act:"point", n:"時間を指定する = to choose a delivery time slot."}, {wait:1200}, {set:"send"}]},
      {en:"Come back and pick it up", steps:[
        {who:"you", ja:"{近|ちか}くに{住|す}んでいるので、{取|と}りに{来|き}ます。{何時|なんじ}まで{開|あ}いていますか。", en:"I live nearby, so I'll come and get it. What time are you open until?"},
        {who:"pharm", ja:"{夜|よる}{七時|しちじ}まで{開|あ}いています。お{薬|くすり}が{入|はい}りましたら、お{電話|でんわ}いたしますね。", en:"We're open until seven in the evening. I'll call you when it comes in."},
        {who:"you", ja:"はい、お{願|ねが}いします。", en:"Yes, please."}, {set:"pick"}]}
    ]},
    {who:"pharm", ja:"では、お{薬|くすり}の{説明|せつめい}をしますね。こちらの{錠剤|じょうざい}は、{一日二回|いちにちにかい}、{朝|あさ}と{夕方|ゆうがた}に{一錠|いちじょう}ずつ{飲|の}んでください。", en:"Now I'll explain your medicine. Take these tablets twice a day, one in the morning and one in the evening.", act:"point", n:"錠剤 = tablets, 一錠 = one tablet. ずつ = each time."},
    {who:"pharm", ja:"こちらの{点鼻薬|てんびやく}は、{一日一回|いちにちいっかい}、{左右|さゆう}の{鼻|はな}に{二回|にかい}ずつスプレーしてください。", en:"For this nasal spray, once a day, two sprays in each nostril.", act:"point", n:"左右 = left and right, so both sides. Listen for 一日一回 and 二回ずつ: two different “times”."},
    {who:"you", ja:"{錠剤|じょうざい}は{一日二回|いちにちにかい}で、スプレーは{一日一回|いちにちいっかい}ですね。", en:"So the tablets are twice a day, and the spray is once a day.", n:"Repeating it back with ですね is the best habit you can have at a pharmacy."},
    {who:"pharm", ja:"はい、そうです。スプレーは、すぐに{効果|こうか}を{感|かん}じなくても、{毎日|まいにち}{続|つづ}けてください。", en:"Yes, that's right. Please keep using the spray every day, even if you don't notice an effect right away.", act:"nod"},
    {who:"you", ja:"{眠|ねむ}くなることはありますか。", en:"Can it make me sleepy?"},
    {who:"pharm", ja:"{眠|ねむ}くなりにくいお{薬|くすり}ですが、{人|ひと}によっては{眠|ねむ}くなることもあります。{最初|さいしょ}は{様子|ようす}を{見|み}てくださいね。", en:"It's less likely to cause sleepiness, but it does happen to some people. See how you feel at first.", n:"人によっては = for some people. 様子を見る = wait and see how it goes."},
    {who:"you", ja:"もし{飲|の}み{忘|わす}れたら、どうすればいいですか。", en:"What should I do if I forget to take one?", n:"飲み忘れる = to forget to take. 〜たら、どうすればいいですか works for any “what if”."},
    {who:"pharm", ja:"{二回分|にかいぶん}を{一度|いちど}に{飲|の}まないでください。{迷|まよ}ったら、お{電話|でんわ}くださいね。", en:"Please don't take two doses at once. If you're unsure, give us a call."},
    {who:"pharm", ja:"{発疹|ほっしん}が{出|で}たり、{息|いき}が{苦|くる}しくなったりしたら、{飲|の}むのをやめて、すぐに{受診|じゅしん}してください。", en:"If you get a rash or have trouble breathing, stop taking it and see a doctor right away.", n:"発疹 = rash. 〜たり〜たりしたら lists examples of what to watch for."},
    {who:"you", ja:"はい、わかりました。", en:"Yes, I understand."},
    {who:"pharm", ja:"こちらがお{薬手帳|くすりてちょう}です。{今日|きょう}のお{薬|くすり}のシールを{貼|は}っておきました。{病院|びょういん}や{薬局|やっきょく}に{行|い}くときは、{毎回|まいかい}お{持|も}ちください。", en:"Here's your medicine notebook. I've put in the sticker for today's medicine. Please bring it every time you go to a hospital or pharmacy.", act:"point", n:"貼っておきました = stuck it in, ready for you. Take the notebook to the hospital test, too."},
    {who:"pharm", ja:"お{会計|かいけい}は、{千百円|せんひゃくえん}でございます。", en:"That will be 1,100 yen."},
    {who:"you", ja:"カードでお{願|ねが}いします。", en:"By card, please."},
    {sfx:"beep"}, {prop:"book", at:"gone"}, {prop:"spray", at:"gone"}, {prop:"meds", at:"you"},
    {if:"send", steps:[{who:"pharm", ja:"{残|のこ}りのお{薬|くすり}は、{明日|あした}お{送|おく}りします。お{大事|だいじ}になさってください。", en:"We'll send the rest of your medicine tomorrow. Please take care.", act:"bow"}]},
    {if:"pick", steps:[{who:"pharm", ja:"{残|のこ}りのお{薬|くすり}が{入|はい}りましたら、ご{連絡|れんらく}します。お{大事|だいじ}になさってください。", en:"We'll let you know when the rest of your medicine comes in. Please take care.", act:"bow"}]},
    {who:"you", ja:"ありがとうございました。", en:"Thank you very much."},
    {go:"you", to:"pharmDoor"}
  ]
}
];
