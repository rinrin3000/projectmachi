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
     {say:"…"}                    a line of narration, never spoken
     {wait:ms}
     {choice:[{en, steps:[…]}, …]} the learner picks; in Watch mode the first one plays
   voice: maria | clerk | izakaya | pa      via: room | pa | phone  (how it sounds)                                */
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
}
];
