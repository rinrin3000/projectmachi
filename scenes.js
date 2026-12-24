/* 町 — SCENES. All the content lives here; index.html is only the engine that plays it.
   To add a scene, add one object to SCENES. Nothing else has to change unless it needs a new place.

   Step types
     {who, ja, en, act?, n?}      a line. who = a key in cast. "you" = the learner's line (the game pauses for it).
                                  ja: {漢字|よみ} puts furigana on top. n = a short usage note (shown in the script).
                                  act: bow | nod | point | think
     {go:who, to:"spot"}          walk to a named spot (spots are in index.html, SPOTS)
     {face:who, to:who|"spot"}    turn
     {sfx:"chime|ticket|print|beep|ring|pickup|hold|hangup|thud|door|micro"}
     {prop:"parcel", at:"you|counter|scale|gone"}
     {prop:"card|form|rx|letter|book|meds|spray", at:"you|<SURF name>|gone"}   more things: see thing() in index.html
     {say:"…"}                    a line of narration, never spoken
     {wait:ms}
     {choice:[{en, steps:[…]}, …], q?, setup?}  the learner picks. In Watch mode the first one plays, unless setup:1
     {rand:[[…],[…]]}             one of these happens, at random
     {hub:[{en, steps}], q, out:{en, steps}}  topics in any order until the learner picks out
     {use:"name"}                 play SHARED steps (list the name in the scene's uses:[…])
     {set:"flag"} {if:"flag", steps} {unless:"flag", steps}   flags of a finished scene stay readable as "scene-id.flag"
     {put:who, to:"spot"}  {phone:1|0}  {dark:0..1}  {grip:who}   dim the room / hands on a steering wheel
     scene option arrive:"spot": where the learner stands after finishing (default: the scene's own place)
   voice: see V in tools/voices.py      via: room | pa | phone  (how it sounds)                                */
/* Steps used by more than one scene: {use:"name"}. Each one gets its own voice file, and a scene lists it in uses:[…]. */
window.SHARED = {
"friend-chat":[
  {put:"kenta", to:"izStreet"}, {go:"kenta", to:"izSeat2"},
  {who:"kenta", ja:"ごめん、{待|ま}った？", en:"Sorry, were you waiting long?", act:"bow"},
  {who:"you", ja:"ううん、{今|いま}{来|き}たところ。", en:"No, I just got here.", n:"〜たところ = just did. This is the classic reply, true or not. ううん is casual いいえ."},
  {who:"kenta", ja:"よかった。じゃあ、とりあえず{乾杯|かんぱい}しよう。お{疲|つか}れさま！", en:"Good. Well, let's start with a toast. Cheers!", n:"とりあえず = for now, first of all. お疲れさま works as a toast after work or class."},
  {prop:"beer2", at:"izTable"},
  {who:"you", ja:"{乾杯|かんぱい}！{久|ひさ}しぶりだね。{元気|げんき}だった？", en:"Cheers! It's been a while. How have you been?"},
  {who:"kenta", ja:"うん、{元気|げんき}だよ。{年末|ねんまつ}だから、{仕事|しごと}がバタバタしてるけどね。そっちは？", en:"Yeah, good. Work's hectic because it's the end of the year, though. How about you?", n:"バタバタしてる = rushing around. そっちは？ = and you?"},
  {who:"you", ja:"まあまあかな。{最近|さいきん}、ちょっと{寝不足|ねぶそく}。", en:"So-so, I guess. I haven't been sleeping enough lately."},
  {hub:[
    {en:"Video games", steps:[
      {who:"you", ja:"{最近|さいきん}、{何|なに}かゲームやってる？", en:"Been playing any games lately?", n:"やってる = やっている. In casual speech the い disappears."},
      {who:"kenta", ja:"やってるよ。{新|あたら}しいRPGにハマってて、{昨日|きのう}も{三時|さんじ}まで{起|お}きてた。", en:"I have. I'm hooked on a new RPG. I was up until three again last night.", n:"〜にハマる = to get hooked on."},
      {choice:[
        {en:"You like RPGs too", steps:[
          {who:"you", ja:"わかる。「あと{一回|いっかい}だけ」って{言|い}いながら、{朝|あさ}になるよね。", en:"I know the feeling. You say “just one more” and then it's morning.", n:"わかる！ = I totally get it. 〜ながら = while."},
          {who:"kenta", ja:"そうそう！で、レベルは{上|あ}がるけど、{仕事|しごと}のやる{気|き}は{下|さ}がる。", en:"Exactly! My level goes up, but my motivation at work goes down.", act:"nod"}]},
        {en:"You prefer relaxing games", steps:[
          {who:"you", ja:"{私|わたし}は、のんびり{畑|はたけ}を{作|つく}るゲームのほうが{好|す}き。", en:"I prefer games where you take it easy and grow crops."},
          {who:"kenta", ja:"いいね。でも、あれも{気|き}づいたら{朝|あさ}だよ。", en:"Nice. But with those, too, it's morning before you know it.", n:"気づいたら = before I knew it."}]}
      ]},
      {who:"kenta", ja:"{今度|こんど}、{一緒|いっしょ}にオンラインでやらない？", en:"Want to play online together sometime?", n:"〜ない？ is the casual 〜ませんか."},
      {who:"you", ja:"やりたい！{下手|へた}だけど、{怒|おこ}らないでね。", en:"I'd love to! I'm bad at it, so don't get mad."}]},
    {en:"Anime", steps:[
      {who:"you", ja:"そういえば、おすすめのアニメある？", en:"By the way, any anime you'd recommend?", n:"そういえば = come to think of it. The best topic changer in Japanese."},
      {who:"kenta", ja:"どんなのが{好|す}き？バトル{系|けい}？それとも{日常系|にちじょうけい}？", en:"What kind do you like? Action? Or slice of life?", n:"〜系 = -type. 日常系 = slice of life."},
      {choice:[
        {en:"Slice of life", steps:[
          {who:"you", ja:"{日常系|にちじょうけい}かな。{普段|ふだん}{使|つか}える{日本語|にほんご}が{多|おお}いから。", en:"Slice of life, I guess. It has more Japanese I can actually use."},
          {who:"kenta", ja:"たしかに。{料理|りょうり}のアニメなんか、いいんじゃない？お{腹|なか}すくけど。", en:"True. How about a cooking anime? It'll make you hungry, though.", act:"nod", n:"たしかに = good point. 〜なんか = something like."}]},
        {en:"Action", steps:[
          {who:"you", ja:"バトル{系|けい}！でも、{刀|かたな}を{持|も}った{人|ひと}の{話|はな}し{方|かた}を{覚|おぼ}えちゃって、{先生|せんせい}に{笑|わら}われた。", en:"Action! But I picked up how the guys with swords talk, and my teacher laughed at me.", n:"覚えちゃって = 覚えてしまって: did it without meaning to. 笑われた = got laughed at."},
          {who:"kenta", ja:"コンビニで「かたじけない」って{言|い}ったら、{最高|さいこう}だよ。", en:"If you said “I am in thy debt” at a konbini, that would be amazing.", n:"かたじけない is samurai for ありがとう. Please do try it once."}]}
      ]},
      {who:"you", ja:"{字幕|じまく}なしで{見|み}られるようになりたいな。", en:"I want to be able to watch without subtitles.", n:"〜ようになりたい = want to get to the point where I can…"},
      {who:"kenta", ja:"もう{半分|はんぶん}ぐらいは{聞|き}き{取|と}れてるでしょ？", en:"You can already catch about half of it, right?"},
      {who:"you", ja:"{半分|はんぶん}は{言|い}いすぎ！", en:"Half is an exaggeration!", n:"言いすぎ = saying too much. Good for modesty and for jokes."}]},
    {en:"Language school", steps:[
      {who:"kenta", ja:"{日本語学校|にほんごがっこう}はどう？", en:"How's language school?"},
      {who:"you", ja:"{楽|たの}しいけど、{毎週|まいしゅう}{漢字|かんじ}のテストがあって{大変|たいへん}。", en:"It's fun, but it's tough because there's a kanji test every week."},
      {who:"kenta", ja:"うわ、{毎週|まいしゅう}？{俺|おれ}でも{落|お}ちそう。", en:"Wow, every week? Even I might fail.", n:"俺 = I, casual and mostly used by men. 落ちそう = looks like I'd fail."},
      {who:"you", ja:"{昨日|きのう}は「{待|ま}つ」と「{持|も}つ」を{間違|まちが}えた。", en:"Yesterday I mixed up 待つ and 持つ."},
      {who:"kenta", ja:"ああ、{似|に}てるもんね。で、{卒業|そつぎょう}したらどうするの？", en:"Ah, they do look alike. So what will you do after you graduate?", n:"〜もんね = because it is, isn't it. A sympathetic ending."},
      {choice:[
        {en:"You want to work in Japan", steps:[
          {who:"you", ja:"{日本|にほん}で{働|はたら}きたいから、{今|いま}、{仕事|しごと}を{探|さが}してるところ。", en:"I want to work in Japan, so I'm looking for a job right now."},
          {who:"kenta", ja:"おお、{応援|おうえん}してる。{履歴書|りれきしょ}、{見|み}てあげようか？", en:"Ooh, I'm rooting for you. Want me to look over your résumé?", n:"〜てあげようか = shall I … for you?"},
          {who:"you", ja:"え、いいの？すごく{助|たす}かる！", en:"Really? That would help so much!", n:"助かる = that's a big help. More natural than ありがとう for a favor."}]},
        {en:"You haven't decided yet", steps:[
          {who:"you", ja:"まだ{決|き}めてない。もう{少|すこ}し{勉強|べんきょう}するか、{働|はたら}くか、{迷|まよ}ってる。", en:"I haven't decided. I'm torn between studying a bit longer and working.", n:"〜か、〜か、迷ってる = can't decide between A and B."},
          {who:"kenta", ja:"{焦|あせ}らなくていいよ。ゆっくり{考|かんが}えなよ。", en:"No need to rush. Take your time and think about it.", n:"考えなよ: soft, friendly advice. Not a rude order."}]}
      ]}]},
    {en:"Visas", steps:[
      {who:"kenta", ja:"そういえば、ビザの{更新|こうしん}、もう{終|お}わった？", en:"By the way, is your visa renewal done yet?"},
      {who:"you", ja:"まだ。{先週|せんしゅう}{申請|しんせい}して、{今|いま}は{結果|けっか}を{待|ま}ってる。", en:"Not yet. I applied last week, and now I'm waiting for the result.", n:"申請する = to apply. 結果 = result."},
      {who:"kenta", ja:"{入管|にゅうかん}って、{混|こ}んでるんでしょ？", en:"The immigration office is crowded, isn't it?", n:"入管 is short for 出入国在留管理局."},
      {who:"you", ja:"うん、{三時間|さんじかん}も{待|ま}ったよ。{本|ほん}を{一冊|いっさつ}{読|よ}み{終|お}わった。", en:"Yeah, I waited three whole hours. I finished an entire book.", n:"三時間も: も adds “a whole three hours!”"},
      {who:"kenta", ja:"{大変|たいへん}だなあ。{書類|しょるい}もいっぱいあるの？", en:"That's rough. Is there a lot of paperwork, too?"},
      {who:"you", ja:"いっぱいあるよ。しかも、{手数料|てすうりょう}も{高|たか}くなったし。", en:"Tons. And on top of that, the fee's gone up.", n:"しかも = and on top of that. Fees rose sharply for applications from October 2026."},
      {who:"kenta", ja:"そうなんだ。{全然|ぜんぜん}{知|し}らなかった。{手伝|てつだ}えることがあったら、{言|い}ってね。", en:"I see. I had no idea. If there's anything I can help with, tell me."},
      {who:"you", ja:"ありがとう。じゃあ、まず{唐揚|からあ}げを{一個|いっこ}ちょうだい。", en:"Thanks. In that case, start by giving me a piece of karaage.", n:"ちょうだい = casual “give me”. For friends and family only."}]},
    {en:"Winter and summer plans", steps:[
      {who:"kenta", ja:"{年末年始|ねんまつねんし}は{何|なに}するの？", en:"What are you doing over New Year?", n:"年末年始 = the end and start of the year."},
      {choice:[
        {en:"Stay in and eat", steps:[
          {who:"you", ja:"こたつでみかんを{食|た}べて、ゴロゴロする{予定|よてい}。", en:"The plan is to laze around under the kotatsu eating mandarins.", n:"ゴロゴロする = to laze about. A completely respectable New Year plan."},
          {who:"kenta", ja:"{完璧|かんぺき}な{日本|にほん}の{正月|しょうがつ}だね。", en:"That's the perfect Japanese New Year.", act:"nod"}]},
        {en:"Go to a hot spring", steps:[
          {who:"you", ja:"{温泉|おんせん}に{行|い}きたいんだけど、もう{予約|よやく}でいっぱいかな。", en:"I'd like to go to a hot spring, but I wonder if they're all booked up."},
          {who:"kenta", ja:"{年末|ねんまつ}は{高|たか}いよ。{一月|いちがつ}の{平日|へいじつ}がねらい{目|め}。", en:"It's expensive at year end. A weekday in January is your best bet.", n:"ねらい目 = the smart time or thing to go for."}]}
      ]},
      {who:"kenta", ja:"{元日|がんじつ}に、{一緒|いっしょ}に{初詣|はつもうで}に{行|い}かない？", en:"Want to go to the shrine together on New Year's Day?", n:"初詣 = the first shrine or temple visit of the year."},
      {who:"you", ja:"{行|い}く！おみくじも{引|ひ}きたい。", en:"I'm in! I want to draw a fortune, too.", n:"おみくじを引く: fortunes are “drawn”."},
      {who:"kenta", ja:"{夏|なつ}は？{国|くに}に{帰|かえ}るの？", en:"What about summer? Are you going back home?"},
      {who:"you", ja:"{夏|なつ}は{日本|にほん}にいるつもり。{花火|はなび}とお{祭|まつ}りに{行|い}きたいから。", en:"I plan to be in Japan for the summer, because I want to go to fireworks and festivals.", n:"つもり = intend to. 予定 = it's already scheduled."},
      {who:"kenta", ja:"じゃあ、{浴衣|ゆかた}{着|き}なよ。{暑|あつ}くて{死|し}ぬけど。", en:"Then wear a yukata. You'll die of heat, though."}]},
    {en:"Family visiting", steps:[
      {who:"you", ja:"{実|じつ}は、{春|はる}に{家族|かぞく}が{日本|にほん}に{来|く}るんだ。", en:"Actually, my family's coming to Japan in spring.", n:"実は…んだ: how you open with news."},
      {who:"kenta", ja:"え、いいね！{初|はじ}めて？", en:"Oh, nice! Is it their first time?"},
      {who:"you", ja:"うん、{初|はじ}めて。どこに{連|つ}れて{行|い}けばいいと{思|おも}う？", en:"Yes, first time. Where do you think I should take them?", n:"連れて行く = to take a person somewhere. For things it's 持って行く."},
      {who:"kenta", ja:"{京都|きょうと}もいいけど、すごく{混|こ}むからなあ。{小|ちい}さい{温泉|おんせん}の{町|まち}とか、どう？", en:"Kyoto's nice, but it gets so crowded. How about a little hot spring town or something?"},
      {who:"you", ja:"いいかも。でも、{父|ちち}がお{風呂|ふろ}で{恥|は}ずかしがりそう。", en:"That could be good. But my dad would probably be shy about the baths.", n:"恥ずかしがる describes someone else feeling shy. For yourself: 恥ずかしい."},
      {who:"kenta", ja:"{貸切|かしきり}のお{風呂|ふろ}があるところにすれば{大丈夫|だいじょうぶ}。", en:"Pick a place with a private bath and he'll be fine.", n:"貸切 = reserved just for you."},
      {who:"you", ja:"それだ！ずっと{通訳|つうやく}だから、{私|わたし}は{休|やす}めないけどね。", en:"That's it! I'll be interpreting the whole time, though, so no rest for me."}]}
   ],
   q:"What do you want to talk about?",
   out:{en:"Time to go home…", steps:[
     {choice:[
       {en:"Early start tomorrow", steps:[
         {who:"you", ja:"ごめん、{明日|あした}{早|はや}いから、そろそろ{帰|かえ}るね。", en:"Sorry, I've got an early start tomorrow, so I'd better get going.", n:"そろそろ = it's about time. This plus a reason is the standard polite exit."},
         {who:"kenta", ja:"もうこんな{時間|じかん}か。{了解|りょうかい}！", en:"Is it that late already? Got it!"}]},
       {en:"The last train", steps:[
         {who:"you", ja:"あ、{終電|しゅうでん}がなくなるから、もう{行|い}かなきゃ。", en:"Oh, I'll miss the last train, so I have to go.", n:"行かなきゃ = 行かなければならない. Nobody argues with the 終電."},
         {who:"kenta", ja:"やばい、{走|はし}って！", en:"Uh-oh, run!"}]},
       {en:"Kenta won't stop talking", steps:[
         {who:"kenta", ja:"あ、そうだ、もう{一個|いっこ}だけ{聞|き}いて！", en:"Oh, right, listen, just one more thing!"},
         {who:"you", ja:"すごく{聞|き}きたいんだけど、{続|つづ}きは{今度|こんど}ね！", en:"I'd really love to hear it, but save the rest for next time!", n:"続きは今度ね = to be continued. Friendly, and it works."},
         {who:"kenta", ja:"えー、わかった。じゃあ、あとで{長|なが}いメッセージ{送|おく}る。", en:"Aww, okay. I'll send you a long message later, then."}]}
     ]},
     {who:"you", ja:"{今日|きょう}は{楽|たの}しかった。また{飲|の}もうね。", en:"Today was fun. Let's do this again."},
     {who:"kenta", ja:"うん、また{連絡|れんらく}するね。", en:"Yeah, I'll be in touch.", act:"nod"}
   ]}}
]
};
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
},
{
  id:"izakaya-visit", place:"izakaya", start:"izDoor", icon:"🍢", uses:["friend-chat"],
  t:"{居酒屋|いざかや}で{晩|ばん}ご{飯|はん}を{食|た}べる", en:"Izakaya: dinner, with or without a reservation",
  level:"N4 to N3", mins:"5 to 12 min",
  intro:"Dinner at Yūnagi. If you've booked by phone from home, your reservation is waiting. Or just walk in and see what happens: it isn't the same every time. A friend can join you, too.",
  tip:"お通し is a small dish many izakaya serve to everyone and charge for, usually a few hundred yen each. It isn't a mistake on your bill. Prices here are made up. The visa fee Maria grumbles about is real: for online applications, a one-year renewal went from ¥5,500 to ¥27,000 on 1 October 2026.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, staff:{name:"Izakaya staff", voice:"izakaya", npc:"izst"}, kenta:{name:"Kenta", voice:"kenta", npc:"kenta"} },
  steps:[
    {go:"you", to:"izIn"},
    {who:"staff", ja:"いらっしゃいませ！ご{予約|よやく}はされていますか。", en:"Welcome! Do you have a reservation?", act:"bow", n:"されていますか = していますか, one step more respectful."},
    {setup:1, q:"Do you have a reservation?", choice:[
      {en:"Yes, you booked by phone", steps:[
        {unless:"izakaya-call.late", steps:[
          {who:"you", ja:"はい、{六時|ろくじ}に{予約|よやく}したマリアです。", en:"Yes, I'm Maria. I booked for six o'clock.", n:"Time + に予約した + name + です. That's all you need at the door."}]},
        {if:"izakaya-call.late", steps:[
          {who:"you", ja:"はい、{八時半|はちじはん}に{予約|よやく}したマリアです。", en:"Yes, I'm Maria. I booked for eight thirty.", n:"Time + に予約した + name + です. That's all you need at the door."}]},
        {who:"staff", ja:"マリア{様|さま}、{四名様|よんめいさま}ですね。お{待|ま}ちしておりました。", en:"Maria, party of four. We've been expecting you.", act:"nod"},
        {who:"you", ja:"すみません、ほかの{人|ひと}は{少|すこ}し{遅|おく}れて{来|き}ます。", en:"Sorry, the others will be a little late."},
        {who:"staff", ja:"かしこまりました。{先|さき}にお{席|せき}へご{案内|あんない}いたします。", en:"Certainly. I'll show you to your table first.", n:"ご案内する = to show someone the way."}, {set:"seated"}]},
      {en:"No, just walk in", steps:[
        {who:"you", ja:"いいえ、{予約|よやく}していないんですが、{入|はい}れますか。", en:"No, I don't have a reservation, but can we get in?"},
        {who:"staff", ja:"{何名様|なんめいさま}でしょうか。", en:"How many people?"},
        {who:"you", ja:"{二人|ふたり}です。もう{一人|ひとり}は、あとから{来|き}ます。", en:"Two. The other person is coming later."},
        {rand:[
          [ {who:"staff", ja:"{申|もう}し{訳|わけ}ございません。ただいま{満席|まんせき}でして、{四十分|よんじゅっぷん}ほどお{待|ま}ちいただくことになりますが、いかがなさいますか。", en:"I'm very sorry. We're full right now, and the wait will be about forty minutes. What would you like to do?", act:"bow", n:"いかがなさいますか = どうしますか. It means the decision is yours."},
            {choice:[
              {en:"Wait for a table", steps:[
                {who:"you", ja:"じゃあ、{待|ま}ちます。{外|そと}に{出|で}ていてもいいですか。", en:"Then we'll wait. Is it all right if I go outside?"},
                {who:"staff", ja:"はい。お{電話番号|でんわばんごう}をいただければ、お{席|せき}が{空|あ}きしだい、お{電話|でんわ}いたします。", en:"Yes. If you give me your number, I'll call as soon as a table opens up.", n:"〜しだい = as soon as. A useful N2 pattern you'll really hear."},
                {who:"you", ja:"{助|たす}かります。お{願|ねが}いします。", en:"That's a big help. Thank you."},
                {go:"you", to:"izStreet"}, {say:"You look at the sea for forty minutes. Then your phone rings."}, {go:"you", to:"izIn"},
                {who:"staff", ja:"お{待|ま}たせいたしました。お{席|せき}のご{用意|ようい}ができました。", en:"Thank you for waiting. Your table is ready.", act:"bow"}, {set:"seated"}]},
              {en:"Ask if it could be sooner", steps:[
                {who:"you", ja:"もう{少|すこ}し{早|はや}く{入|はい}れそうな{席|せき}はありませんか。", en:"Is there any table that might open up a little sooner?", n:"A negative question sounds softer than ありますか."},
                {who:"staff", ja:"そうですね…。{奥|おく}のお{席|せき}が、そろそろお{会計|かいけい}ですので、{十分|じゅっぷん}ほどでご{案内|あんない}できるかもしれません。", en:"Let me see… The table at the back is about to pay, so I may be able to seat you in about ten minutes."},
                {who:"you", ja:"じゃあ、ここで{待|ま}たせてください。", en:"Then please let me wait here.", n:"〜させてください = please let me. Polite and clear."},
                {go:"you", to:"izWait"}, {say:"Twelve minutes later…"},
                {who:"staff", ja:"お{待|ま}たせいたしました。お{席|せき}へどうぞ。", en:"Thank you for waiting. This way to your table."}, {set:"seated"}]},
              {en:"Give up and go elsewhere", steps:[
                {who:"you", ja:"{今日|きょう}はちょっと{時間|じかん}がないので、また{来|き}ます。", en:"I don't have much time today, so I'll come again.", n:"また来ます is the polite way to walk away. No excuse needed after it."},
                {who:"staff", ja:"{申|もう}し{訳|わけ}ございません。またのお{越|こ}しをお{待|ま}ちしております。", en:"I'm very sorry. We hope to see you again.", act:"bow"}]}
            ]} ],
          [ {who:"staff", ja:"{申|もう}し{訳|わけ}ございません。{本日|ほんじつ}はご{予約|よやく}でいっぱいでして…。", en:"I'm very sorry. We're fully booked today…", act:"bow", n:"The sentence just stops. That's the no."},
            {choice:[
              {en:"Offer to eat quickly", steps:[
                {who:"you", ja:"{一時間|いちじかん}だけでも、{難|むずか}しいですか。", en:"Would even just one hour be difficult?", n:"難しいですか gives them room to say no. Much softer than だめですか."},
                {who:"staff", ja:"{少々|しょうしょう}お{待|ま}ちください。…{次|つぎ}のご{予約|よやく}までの{一時間|いちじかん}でよろしければ、ご{案内|あんない}できます。", en:"One moment, please… If an hour is all right, until the next booking, I can seat you."},
                {who:"you", ja:"{大丈夫|だいじょうぶ}です。ありがとうございます！", en:"That's fine. Thank you!"}, {set:"seated"}]},
              {en:"Ask when it will be quieter", steps:[
                {who:"you", ja:"{何時|なんじ}ごろなら{空|あ}いていますか。", en:"Around what time would you have space?"},
                {who:"staff", ja:"{二十一時以降|にじゅういちじいこう}でしたら、ご{用意|ようい}できます。", en:"From 21:00 on, we could have a table for you.", n:"以降 = from then on. 二十一時 = 9 p.m."},
                {who:"you", ja:"じゃあ、{九時|くじ}に{二人|ふたり}で{予約|よやく}できますか。マリアです。", en:"Then can I book for two at nine? My name's Maria."},
                {who:"staff", ja:"かしこまりました。{二十一時|にじゅういちじ}に{二名様|にめいさま}、マリア{様|さま}ですね。お{待|ま}ちしております。", en:"Certainly. Two people at 21:00, under Maria. We'll be expecting you.", act:"bow"},
                {go:"you", to:"izStreet"}, {say:"You come back at nine, very hungry."}, {go:"you", to:"izIn"},
                {who:"staff", ja:"マリア{様|さま}、お{待|ま}ちしておりました。お{席|せき}へどうぞ。", en:"Maria, we've been expecting you. This way, please."}, {set:"seated"}]},
              {en:"Book another day instead", steps:[
                {who:"you", ja:"そうですか。{明日|あした}の{夜|よる}は{空|あ}いていますか。", en:"I see. Do you have space tomorrow evening?"},
                {who:"staff", ja:"{明日|あした}でしたら、{十九時|じゅうくじ}からご{用意|ようい}できます。", en:"Tomorrow, we could have a table from 19:00."},
                {who:"you", ja:"じゃあ、{明日|あした}の{七時|しちじ}に、{二人|ふたり}でお{願|ねが}いします。", en:"Then tomorrow at seven, for two, please."},
                {who:"staff", ja:"かしこまりました。{明日|あした}、お{待|ま}ちしております。", en:"Certainly. We'll see you tomorrow.", act:"bow"}]}
            ]} ]
        ]}]}
    ]},
    {unless:"seated", steps:[{go:"you", to:"izDoor"}, {say:"Dinner is from the konbini tonight. Try again and it may go differently."}]},
    {if:"seated", steps:[
      {go:"you", to:"izSeat"}, {go:"staff", to:"izServe"},
      {who:"staff", ja:"おしぼりをどうぞ。{先|さき}にお{飲|の}み{物|もの}をお{伺|うかが}いします。", en:"Here's a hand towel. Can I get your drinks first?", n:"伺う = ask, humbly. Drinks come first at an izakaya."},
      {choice:[
        {en:"A draft beer", steps:[{who:"you", ja:"とりあえず、{生|なま}で。", en:"A draft beer to start with.", n:"生 = 生ビール. Probably the most-used sentence in any izakaya."}, {set:"beer"}]},
        {en:"Oolong tea", steps:[{who:"you", ja:"お{酒|さけ}は{飲|の}めないので、ウーロン{茶|ちゃ}をお{願|ねが}いします。", en:"I can't drink alcohol, so oolong tea, please."}]}
      ]},
      {who:"staff", ja:"かしこまりました。", en:"Certainly."},
      {go:"staff", to:"izHost"}, {wait:700}, {go:"staff", to:"izServe"}, {if:"beer", steps:[{prop:"beer", at:"izTable"}]}, {unless:"beer", steps:[{prop:"tea", at:"izTable"}]}, {prop:"otoshi", at:"izTable"}, {sfx:"thud"},
      {who:"staff", ja:"お{待|ま}たせしました。こちら、お{通|とお}しです。", en:"Here you are. And this is your appetizer."},
      {who:"you", ja:"あの、これは{頼|たの}んでいないんですが…。", en:"Um, I didn't order this…", n:"頼む = to order. 〜ていないんですが… points out a problem without accusing anyone."},
      {who:"staff", ja:"お{通|とお}しは、お{席代|せきだい}として{皆様|みなさま}にお{出|だ}ししております。お{一人様|ひとりさま}{四百円|よんひゃくえん}です。", en:"We serve it to everyone as a table charge. It's 400 yen per person.", n:"席代 = seat charge. 〜として = as."},
      {who:"you", ja:"あ、そうなんですね。わかりました。{今日|きょう}のおすすめは{何|なん}ですか。", en:"Oh, I see. All right. What do you recommend today?"},
      {who:"staff", ja:"{本日|ほんじつ}は、ぶりの{照|て}り{焼|や}きがおすすめです。{今|いま}が{旬|しゅん}ですよ。", en:"Today I recommend the teriyaki yellowtail. It's in season now.", n:"旬 = in season. Yellowtail is a winter fish."},
      {who:"you", ja:"じゃあ、それと、{唐揚|からあ}げと{焼|や}き{鳥|とり}をください。", en:"Then that, and karaage and yakitori, please."},
      {who:"staff", ja:"{焼|や}き{鳥|とり}は、タレと{塩|しお}、どちらになさいますか。", en:"Would you like the yakitori with sauce or salt?"},
      {choice:[
        {en:"Sauce", steps:[{who:"you", ja:"タレでお{願|ねが}いします。", en:"With sauce, please."}]},
        {en:"Salt", steps:[{who:"you", ja:"{塩|しお}でお{願|ねが}いします。", en:"With salt, please."}]},
        {en:"Half and half", steps:[{who:"you", ja:"{半分|はんぶん}ずつにできますか。", en:"Could you do half and half?"}, {who:"staff", ja:"はい、できますよ。", en:"Yes, we can.", act:"nod"}]}
      ]},
      {who:"you", ja:"あと、えびアレルギーなんですが、えびが{入|はい}っているものはありますか。", en:"Also, I'm allergic to shrimp. Does any of it have shrimp in it?", n:"Say アレルギー, not just 食べられない, so they take it seriously."},
      {who:"staff", ja:"{確認|かくにん}してまいります。…お{待|ま}たせしました。{材料|ざいりょう}には{入|はい}っておりませんが、{同|おな}じ{油|あぶら}でえびを{揚|あ}げております。", en:"I'll go and check… Thank you for waiting. There's none in the ingredients, but we fry shrimp in the same oil.", n:"同じ油 = the same oil. That matters with an allergy, and staff may not say so unless you ask."},
      {who:"you", ja:"じゃあ、{唐揚|からあ}げはやめて、{枝豆|えだまめ}にします。", en:"Then I'll skip the karaage and have edamame.", n:"〜はやめて、〜にします: the easy way to change an order."},
      {who:"staff", ja:"かしこまりました。", en:"Certainly.", act:"nod"},
      {go:"staff", to:"izHost"}, {wait:900}, {go:"staff", to:"izServe"}, {prop:"food", at:"izTable"}, {sfx:"thud"},
      {who:"staff", ja:"お{待|ま}たせしました。ごゆっくりどうぞ。", en:"Here you are. Enjoy your meal."}, {go:"staff", to:"izHost"},
      {setup:1, q:"Does your friend Kenta turn up?", choice:[
        {en:"Yes, let's chat", steps:[{use:"friend-chat"}]},
        {en:"No, just eat tonight", steps:[
          {who:"you", ja:"いただきます。", en:"Let's eat."}, {say:"Kenta texts: stuck at work. More yakitori for you."}]}
      ]},
      {who:"you", ja:"すみません、お{会計|かいけい}お{願|ねが}いします。", en:"Excuse me, could we have the bill?", n:"Call すみません loudly. Nobody will come until you do."},
      {go:"staff", to:"izServe"},
      {who:"staff", ja:"ありがとうございます。お{会計|かいけい}は、{四千八百円|よんせんはっぴゃくえん}でございます。", en:"Thank you. That comes to 4,800 yen."},
      {choice:[
        {en:"Pay it all together", steps:[
          {who:"you", ja:"{一緒|いっしょ}で。カード、{使|つか}えますか。", en:"All together. Can I use a card?"},
          {who:"staff", ja:"はい、こちらにお{願|ねが}いします。", en:"Yes, here please."}]},
        {en:"Ask to split it", steps:[
          {who:"you", ja:"{別々|べつべつ}に{払|はら}えますか。", en:"Can we pay separately?", n:"別々に = separately. 割り勘 = splitting evenly."},
          {who:"staff", ja:"{申|もう}し{訳|わけ}ございません、お{会計|かいけい}はテーブルごとでお{願|ねが}いしております。", en:"I'm very sorry, we ask for one payment per table.", n:"〜ごと = per."},
          {who:"you", ja:"わかりました。じゃあ、カードでお{願|ねが}いします。", en:"I see. By card then, please."}]}
      ]},
      {sfx:"beep"},
      {who:"you", ja:"ごちそうさまでした。{美味|おい}しかったです。", en:"Thank you for the meal. It was delicious."},
      {who:"staff", ja:"ありがとうございました！またお{待|ま}ちしております。", en:"Thank you very much! Please come again.", act:"bow"},
      {go:"you", to:"izDoor"}]}
  ]
},
{
  id:"friend-only", place:"izakaya", start:"izDoor", icon:"💬", uses:["friend-chat"],
  t:"{友達|ともだち}のケンタとしゃべる", en:"Izakaya: just the chat with Kenta",
  level:"N4 to N3, casual speech", mins:"3 to 10 min",
  intro:"Skip the ordering and go straight to the conversation. Pick topics in any order, and leave whenever you've had enough.",
  tip:"This is casual Japanese: no です or ます, dropped particles, short endings. Great with friends, too familiar for staff, teachers or your boss.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, kenta:{name:"Kenta", voice:"kenta", npc:"kenta"} },
  steps:[ {prop:"tea", at:"izTable"}, {prop:"food", at:"izTable"}, {go:"you", to:"izSeat"}, {use:"friend-chat"}, {go:"you", to:"izDoor"} ]
},
{
  id:"gomi-call", place:"home", start:"phone", icon:"🛋️",
  t:"{電話|でんわ}で{粗大|そだい}ごみを{申|もう}し{込|こ}む", en:"Phone call: book a large trash pickup",
  level:"N3", mins:"3 min",
  intro:"Your old sofa has to go. Large items aren't collected with normal trash: you book first, then buy stickers, then put it out.",
  tip:"The order is the same in most cities: book, buy the stickers, write on them, put the item out that morning. Prices, sticker types and put-out times differ, so check your own city's site. Many cities also take bookings online. This follows the steps on Setagaya's and Sakai's sites, with made-up prices.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, center:{name:"Large trash center", voice:"recep", via:"phone"} },
  steps:[
    {sfx:"ring"}, {sfx:"pickup"},
    {who:"center", ja:"はい、みなと{市|し}{粗大|そだい}ごみ{受付|うけつけ}センターです。", en:"Hello, Minato City Large Trash Center.", n:"粗大ごみ = trash too big for the normal collection."},
    {who:"you", ja:"{粗大|そだい}ごみの{収集|しゅうしゅう}をお{願|ねが}いしたいんですが。", en:"I'd like to arrange a large trash pickup…", n:"収集 = collection."},
    {who:"center", ja:"はい。{何|なに}をお{出|だ}しになりますか。", en:"Certainly. What are you putting out?"},
    {choice:[
      {en:"Just the sofa", steps:[{who:"you", ja:"ソファーを{一|ひと}つお{願|ねが}いします。", en:"One sofa, please."}]},
      {en:"Ask about a fridge, too", steps:[
        {who:"you", ja:"ソファーと、{小|ちい}さい{冷蔵庫|れいぞうこ}です。", en:"A sofa and a small fridge."},
        {who:"center", ja:"{申|もう}し{訳|わけ}ございません。{冷蔵庫|れいぞうこ}は{家電|かでん}リサイクル{法|ほう}の{対象|たいしょう}ですので、こちらでは{収集|しゅうしゅう}できません。", en:"I'm very sorry. Fridges come under the appliance recycling law, so we can't collect them.", n:"Fridges, freezers, TVs, washing machines, dryers and air conditioners go through a shop or a recycler instead."},
        {who:"you", ja:"わかりました。じゃあ、ソファーだけお{願|ねが}いします。", en:"I see. Then just the sofa, please."}]}
    ]},
    {who:"center", ja:"ソファーは、{一人掛|ひとりが}けですか、{二人掛|ふたりが}け{以上|いじょう}ですか。", en:"Is the sofa a one-seater, or for two or more?", n:"〜人掛け = seats that many people."},
    {who:"you", ja:"{二人掛|ふたりが}けです。{幅|はば}は{百四十|ひゃくよんじゅう}センチぐらいです。", en:"It's a two-seater. It's about 140 centimeters wide.", n:"幅 = width. Measure before you call: 幅, 奥行き (depth), 高さ (height)."},
    {who:"center", ja:"では、{手数料|てすうりょう}は{千円|せんえん}です。{五百円|ごひゃくえん}の{処理券|しょりけん}を{二枚|にまい}、コンビニなどでお{買|か}い{求|もと}めください。", en:"The fee is 1,000 yen, then. Please buy two 500-yen stickers at a convenience store or similar.", n:"処理券 = the prepaid sticker. お買い求めください = please buy."},
    {who:"you", ja:"{五百円|ごひゃくえん}の{券|けん}を{二枚|にまい}ですね。{収集日|しゅうしゅうび}はいつですか。", en:"Two 500-yen stickers. When is the pickup day?"},
    {who:"center", ja:"{一番|いちばん}{早|はや}い{日|ひ}で、{来週|らいしゅう}の{木曜日|もくようび}です。よろしいですか。", en:"The earliest is next Thursday. Would that be all right?"},
    {who:"you", ja:"はい、お{願|ねが}いします。{何時|なんじ}までに{出|だ}せばいいですか。", en:"Yes, please. What time do I need to put it out by?", n:"までに = by. まで = until."},
    {who:"center", ja:"{当日|とうじつ}の{朝|あさ}{八時|はちじ}までに、{建物|たてもの}の{前|まえ}に{出|だ}してください。{立|た}ち{会|あ}いは{必要|ひつよう}ありません。", en:"Please put it out in front of the building by eight that morning. You don't need to be there.", n:"当日 = on the day. 立ち会い = being present."},
    {who:"center", ja:"{受付番号|うけつけばんごう}は、{三一五二|さんいちごうに}です。{処理券|しょりけん}に、{受付番号|うけつけばんごう}かお{名前|なまえ}を{書|か}いて、{貼|は}ってください。", en:"Your reception number is 3152. Write that number or your name on the stickers and stick them on."},
    {who:"you", ja:"{三一五二|さんいちごうに}ですね。ありがとうございます。", en:"3152. Thank you.", n:"On the phone, 5 is often stretched to ごう and 2 to にい so nobody mishears."},
    {who:"center", ja:"お{電話|でんわ}ありがとうございました。{失礼|しつれい}いたします。", en:"Thank you for calling. Goodbye."}, {sfx:"hangup"}
  ]
},
{
  id:"konbini-lunch", place:"konbini", start:"konDoor", icon:"🍱",
  t:"コンビニでお{弁当|べんとう}を{買|か}う", en:"Konbini: lunch, warmed up",
  level:"N5 lines, fast N4 listening", mins:"2 min",
  intro:"Short lines, but fast. The clerk asks the same few questions every time, though not always in the same order.",
  tip:"The five questions: warm it up? bag? chopsticks? point card? how will you pay? Plastic bags have cost money since July 2020, and some chains now charge for plastic spoons and forks. 大丈夫です means “no thanks” here.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, konb:{name:"Clerk", voice:"konbini", npc:"konb"} },
  steps:[
    {sfx:"door"}, {go:"you", to:"konShelf"}, {wait:800}, {prop:"bento", at:"you"}, {go:"you", to:"konReg"}, {prop:"bento", at:"konDesk"}, {prop:"drink", at:"konDesk"},
    {who:"konb", ja:"いらっしゃいませ。ポイントカードはお{持|も}ちですか。", en:"Hello. Do you have a point card?", act:"bow"},
    {choice:[
      {en:"No", steps:[{who:"you", ja:"いいえ、{大丈夫|だいじょうぶ}です。", en:"No, that's all right."}]},
      {en:"It's on your phone", steps:[{who:"you", ja:"あ、アプリがあります。ちょっと{待|ま}ってください。", en:"Oh, I have the app. Just a moment."}, {sfx:"beep"}, {who:"konb", ja:"ありがとうございます。", en:"Thank you."}]}
    ]},
    {who:"konb", ja:"お{弁当|べんとう}、{温|あたた}めますか。", en:"Shall I warm up your bento?", n:"温めますか sounds like “will you warm it?”, but the clerk is offering to do it."},
    {choice:[
      {en:"Yes, please", steps:[{who:"you", ja:"はい、お{願|ねが}いします。", en:"Yes, please."}, {set:"hot"}]},
      {en:"No, it's fine as it is", steps:[{who:"you", ja:"いえ、そのままで{大丈夫|だいじょうぶ}です。", en:"No, it's fine as it is.", n:"そのままで = as it is. It also works for “no bag needed”."}]}
    ]},
    {rand:[
      [ {who:"konb", ja:"お{箸|はし}は{何膳|なんぜん}お{付|つ}けしますか。", en:"How many pairs of chopsticks would you like?", n:"膳 counts pairs of chopsticks: 一膳, 二膳."},
        {who:"you", ja:"{一膳|いちぜん}お{願|ねが}いします。あと、おしぼりももらえますか。", en:"One pair, please. And could I have a wet wipe, too?"} ],
      [ {who:"konb", ja:"お{箸|はし}とスプーン、どちらをお{付|つ}けしますか。スプーンは{有料|ゆうりょう}です。", en:"Would you like chopsticks or a spoon? Spoons cost extra.", n:"有料 = there's a charge. 無料 = free."},
        {who:"you", ja:"お{箸|はし}でお{願|ねが}いします。", en:"Chopsticks, please."} ]
    ]},
    {who:"you", ja:"それと、からあげを{一|ひと}つください。", en:"And one karaage, please.", n:"Point at the hot case and say これを一つ if you don't know the name."},
    {who:"konb", ja:"からあげですね。レジ{袋|ぶくろ}はご{利用|りよう}ですか。", en:"One karaage. Would you like a bag?", n:"ご利用ですか = will you be using one?"},
    {choice:[
      {en:"Yes, one bag", steps:[{who:"you", ja:"はい、{一枚|いちまい}お{願|ねが}いします。", en:"Yes, one please."}, {who:"konb", ja:"{温|あたた}かいものと{冷|つめ}たいもの、{袋|ふくろ}をお{分|わ}けしますか。", en:"Shall I bag the hot and cold items separately?"}, {who:"you", ja:"いえ、{一緒|いっしょ}で{大丈夫|だいじょうぶ}です。", en:"No, together is fine."}]},
      {en:"No, you brought your own", steps:[{who:"you", ja:"{袋|ふくろ}は{持|も}っています。", en:"I have my own bag."}]}
    ]},
    {who:"konb", ja:"お{会計|かいけい}、{九百八十円|きゅうひゃくはちじゅうえん}です。お{支払|しはら}い{方法|ほうほう}を、{画面|がめん}でお{選|えら}びください。", en:"That's 980 yen. Please choose how to pay on the screen.", act:"point", n:"画面 = the screen. お選びください = please choose."},
    {wait:700}, {sfx:"beep"},
    {if:"hot", steps:[{go:"konb", to:"konMicro"}, {sfx:"micro"}, {go:"konb", to:"konIn"}, {who:"konb", ja:"お{待|ま}たせしました。お{熱|あつ}いので、お{気|き}をつけください。", en:"Here you are. It's hot, so please be careful."}]},
    {who:"you", ja:"ありがとうございます。", en:"Thank you."}, {prop:"drink", at:"gone"}, {prop:"bento", at:"you"},
    {who:"konb", ja:"ありがとうございました。", en:"Thank you very much.", act:"bow"},
    {go:"you", to:"konDoor"}
  ]
},
{
  id:"konbini-bills", place:"konbini", start:"konDoor", icon:"🧾",
  t:"コンビニで{保険料|ほけんりょう}を{払|はら}って、{粗大|そだい}ごみの{券|けん}を{買|か}う", en:"Konbini: pay a health insurance bill and buy large trash stickers",
  level:"N4 to N3", mins:"4 min",
  intro:"You have a 国民健康保険 payment slip and some other bills, and you need stickers for that sofa. Not every bill goes through.",
  tip:"Slips generally can't be paid at a konbini after the due date, over ¥300,000, or if the barcode won't scan. Then you pay at a bank or city hall. Slip payments are cash only as a rule. If you can't afford the insurance, talk to city hall before the due date: they can discuss installments or a reduction.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, konb:{name:"Clerk", voice:"konbini", npc:"konb"} },
  steps:[
    {sfx:"door"}, {prop:"slip", at:"you"}, {go:"you", to:"konReg"},
    {who:"konb", ja:"いらっしゃいませ。", en:"Hello.", act:"bow"},
    {who:"you", ja:"すみません、これの{支払|しはら}いをお{願|ねが}いします。", en:"Excuse me, I'd like to pay these, please.", n:"This one sentence works for any slip: insurance, gas, water, tax."}, {prop:"slip", at:"konDesk"},
    {who:"konb", ja:"はい、お{預|あず}かりします。{三枚|さんまい}ですね。", en:"Certainly, let me take those. Three slips."}, {sfx:"beep"}, {wait:300}, {sfx:"beep"},
    {rand:[
      [ {who:"konb", ja:"お{客様|きゃくさま}、こちらの{一枚|いちまい}は{期限|きげん}が{切|き}れているので、コンビニではお{支払|しはら}いできないんです。", en:"I'm sorry, this one is past its due date, so it can't be paid at a convenience store.", n:"期限が切れる = to expire."},
        {who:"you", ja:"え、そうなんですか。どこで{払|はら}えますか。", en:"Oh, really? Where can I pay it?"},
        {who:"konb", ja:"{銀行|ぎんこう}か{市役所|しやくしょ}で{払|はら}えると{思|おも}います。{用紙|ようし}に{書|か}いてある{番号|ばんごう}に、{電話|でんわ}で{確認|かくにん}してみてください。", en:"I think you can pay at a bank or city hall. Try calling the number on the form to check.", n:"用紙 = the form. 書いてある = is written on it."},
        {who:"you", ja:"わかりました。じゃあ、{残|のこ}りの{二枚|にまい}をお{願|ねが}いします。", en:"I see. Then the other two, please."} ],
      [ {who:"konb", ja:"お{客様|きゃくさま}、こちらのバーコードが{読|よ}み{取|と}れないんですが…。", en:"I'm sorry, this barcode won't scan…", n:"読み取る = to scan."},
        {who:"you", ja:"あ、{折|お}れているからでしょうか。もう{一度|いちど}、{試|ため}してもらえますか。", en:"Oh, maybe because it's creased? Could you try it again?"}, {sfx:"beep"},
        {who:"konb", ja:"あ、{通|とお}りました。{大丈夫|だいじょうぶ}です。", en:"Ah, it went through. It's fine now.", act:"nod"} ]
    ]},
    {who:"konb", ja:"{金額|きんがく}をご{確認|かくにん}の{上|うえ}、{画面|がめん}の「{確認|かくにん}」ボタンを{押|お}してください。", en:"Please check the amount, then press the “Confirm” button on the screen.", act:"point", n:"〜の上 = after doing. Formal, and on every register."}, {wait:600}, {sfx:"beep"},
    {who:"you", ja:"カードで{払|はら}えますか。", en:"Can I pay by card?"},
    {who:"konb", ja:"{申|もう}し{訳|わけ}ございません。こちらは{現金|げんきん}のみとなっております。", en:"I'm sorry. These are cash only.", n:"のみ = only. The formal だけ on signs and at registers."},
    {who:"you", ja:"じゃあ、{現金|げんきん}で。それから、{粗大|そだい}ごみの{処理券|しょりけん}もください。", en:"Cash, then. And I'd like some large trash stickers, too."},
    {who:"konb", ja:"みなと{市|し}のですね。いくらの{券|けん}を、{何枚|なんまい}ですか。", en:"The Minato City ones. Which price, and how many?"},
    {who:"you", ja:"{五百円|ごひゃくえん}の{券|けん}を{二枚|にまい}お{願|ねが}いします。", en:"Two of the 500-yen ones, please."}, {prop:"stickers", at:"konDesk"},
    {who:"konb", ja:"{払|はら}い{戻|もど}しはできませんが、よろしいですか。", en:"They can't be refunded. Is that all right?", n:"払い戻し = refund."},
    {who:"you", ja:"はい、{大丈夫|だいじょうぶ}です。これ、{何|なに}を{書|か}けばいいですか。", en:"Yes, that's fine. What do I write on them?"},
    {who:"konb", ja:"お{名前|なまえ}か{受付番号|うけつけばんごう}と、{収集日|しゅうしゅうび}です。{見|み}えるところに{貼|は}ってください。", en:"Your name or reception number, and the pickup date. Stick them where they can be seen.", act:"nod"},
    {who:"konb", ja:"こちら、{領収書|りょうしゅうしょ}です。{大切|たいせつ}に{保管|ほかん}してください。", en:"Here are your receipts. Please keep them safe.", n:"The stamped stub is your proof of payment. Keep it: you may need it at tax time or for a visa application."},
    {prop:"stickers", at:"gone"}, {prop:"slip", at:"you"},
    {who:"you", ja:"はい、ありがとうございました。", en:"I will. Thank you."},
    {who:"konb", ja:"ありがとうございました。", en:"Thank you very much.", act:"bow"},
    {go:"you", to:"konDoor"}
  ]
},
{
  id:"city-pin", place:"city", start:"cityDoor", icon:"🔐",
  t:"{市役所|しやくしょ}でマイナンバーカードの{暗証番号|あんしょうばんごう}を{再設定|さいせってい}する", en:"City hall: reset your My Number Card PIN",
  level:"N3 to N2", mins:"6 min",
  intro:"You tried to apply for something online, typed the wrong PIN too many times, and now the card is locked. Time for city hall.",
  tip:"Checked in December 2026 on Hiroshima's, Yokohama's and Bunkyō's city sites. A 4-digit PIN locks after 3 wrong tries, the 6 to 16 character one after 5. Bring the card and another photo ID. Some locks can be cleared at a konbini copier, but not if you've forgotten both PINs. For residents with a time limit on their stay, the card's expiry isn't extended automatically when the visa is: go to city hall before the card runs out, or a new one costs ¥1,000.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, city:{name:"City hall clerk", voice:"city", npc:"city"}, pa:{name:"Announcement", voice:"pa", via:"pa"} },
  steps:[
    {go:"you", to:"cityTicket"}, {sfx:"ticket"}, {go:"you", to:"citySeat"}, {wait:900}, {say:"Thirty-five minutes later…"}, {sfx:"chime"},
    {who:"pa", ja:"{番号札|ばんごうふだ}、{八十七番|はちじゅうななばん}のお{客様|きゃくさま}、{三番|さんばん}{窓口|まどぐち}へお{越|こ}しください。", en:"Ticket number 87, please come to window 3.", n:"お越しください = please come."},
    {go:"you", to:"cityDesk"},
    {who:"city", ja:"お{待|ま}たせいたしました。{本日|ほんじつ}はどのようなご{用件|ようけん}でしょうか。", en:"Thank you for waiting. What can I help you with today?", act:"bow", n:"ご用件 = your business. The city hall version of どうしましたか."},
    {who:"you", ja:"マイナンバーカードの{暗証番号|あんしょうばんごう}を{何回|なんかい}か{間違|まちが}えて、ロックされてしまったんですが。", en:"I got my My Number Card PIN wrong several times, and now it's locked…", n:"〜てしまった = and unfortunately it happened."},
    {who:"city", ja:"{暗証番号|あんしょうばんごう}の{再設定|さいせってい}ですね。オンラインで{手続|てつづ}きをされていたんですか。", en:"So you need to reset the PIN. Were you doing something online?", n:"再設定 = reset. 手続き = procedure, paperwork."},
    {who:"you", ja:"はい。サイトで{何度|なんど}やってもエラーが{出|で}て、{結局|けっきょく}できませんでした。", en:"Yes. I kept getting an error on the site no matter how many times I tried, and in the end I couldn't do it.", n:"何度やっても = no matter how many times. 結局 = in the end."},
    {who:"city", ja:"そうでしたか。{大変|たいへん}でしたね。マイナンバーカードと、ご{本人確認|ほんにんかくにん}ができるものを、もう{一点|いってん}お{願|ねが}いします。", en:"I see. That must have been a pain. May I have your My Number Card and one more form of ID?", act:"nod", n:"本人確認 = identity check. 一点 counts documents."},
    {who:"you", ja:"{在留|ざいりゅう}カードでいいですか。", en:"Is my residence card all right?"}, {prop:"card", at:"cityDesk"},
    {who:"city", ja:"はい、{結構|けっこう}です。{四桁|よんけた}の{番号|ばんごう}と、{英数字|えいすうじ}の{長|なが}い{番号|ばんごう}、どちらがロックされましたか。", en:"Yes, that's fine. Which one is locked, the four-digit PIN or the long one with letters and numbers?", n:"結構です here = that's fine. When you're offered something, it means no thank you. 桁 = digits."},
    {choice:[
      {en:"You're not sure", steps:[
        {who:"you", ja:"すみません、{違|ちが}いがよくわからないんですが…。", en:"Sorry, I don't really know the difference…"},
        {who:"city", ja:"{四桁|よんけた}は、コンビニで{住民票|じゅうみんひょう}を{取|と}るときなどに{使|つか}います。{長|なが}いほうは、{確定申告|かくていしんこく}など、{書類|しょるい}を{送|おく}るときに{使|つか}います。", en:"The four-digit one is for things like getting a residence certificate at a konbini. The long one is for sending documents, such as a tax return.", n:"住民票 = residence certificate. 確定申告 = tax return."},
        {who:"you", ja:"じゃあ、{両方|りょうほう}、{再設定|さいせってい}していただけますか。", en:"Then could you reset both?", n:"両方 = both. If you're here anyway, do both."}]},
      {en:"Both of them", steps:[
        {who:"you", ja:"{両方|りょうほう}です。もう、どれがどれだかわからなくて…。", en:"Both. I can't tell which is which any more…", n:"どれがどれだかわからない = can't tell which is which."},
        {who:"city", ja:"{大丈夫|だいじょうぶ}ですよ。{同|おな}じことをおっしゃる{方|かた}、{多|おお}いです。", en:"Don't worry. A lot of people say the same.", act:"nod"}]}
    ]},
    {prop:"form", at:"cityDesk"},
    {who:"city", ja:"では、こちらの{申請書|しんせいしょ}に、ご{住所|じゅうしょ}、お{名前|なまえ}、{生年月日|せいねんがっぴ}をご{記入|きにゅう}ください。", en:"Then please write your address, name and date of birth on this application form.", act:"point", n:"申請書 = application form. 生年月日 = date of birth."},
    {who:"you", ja:"{名前|なまえ}は、カタカナですか。それとも、アルファベットですか。", en:"Should my name be in katakana, or in the alphabet?", n:"それとも = or. Always worth asking: it has to match the card."},
    {who:"city", ja:"カードと{同|おな}じ{書|か}き{方|かた}で、アルファベットでお{願|ねが}いします。", en:"In the alphabet, the same way as on the card, please."}, {wait:1200}, {prop:"form", at:"gone"},
    {who:"city", ja:"ありがとうございます。では、こちらの{画面|がめん}で、{新|あたら}しい{暗証番号|あんしょうばんごう}を{入力|にゅうりょく}してください。{生年月日|せいねんがっぴ}など、わかりやすい{番号|ばんごう}は{避|さ}けてください。", en:"Thank you. Now please enter a new PIN on this screen. Avoid easy numbers such as your date of birth.", n:"入力する = to enter, to type. 避ける = to avoid."},
    {wait:700}, {sfx:"beep"},
    {who:"city", ja:"{次|つぎ}に、{六文字|ろくもじ}から{十六文字|じゅうろくもじ}で、{英語|えいご}の{大文字|おおもじ}と{数字|すうじ}を{両方|りょうほう}{使|つか}ったものをお{願|ねが}いします。", en:"Next, one of 6 to 16 characters that uses both capital letters and numbers.", n:"大文字 = capital letters, 小文字 = lowercase."},
    {wait:900}, {sfx:"beep"},
    {who:"you", ja:"{入力|にゅうりょく}しました。これで、もう{使|つか}えますか。", en:"I've entered it. Can I use it now?"},
    {who:"city", ja:"はい、すぐにお{使|つか}いいただけます。{番号|ばんごう}は、こちらの{控|ひか}えに{書|か}いて、カードとは{別|べつ}に{保管|ほかん}してください。", en:"Yes, you can use it right away. Write the numbers on this slip and keep it separate from the card.", n:"〜とは別に = separately from."},
    {who:"city", ja:"それから、{在留期間|ざいりゅうきかん}を{更新|こうしん}されたら、マイナンバーカードの{有効期限|ゆうこうきげん}も、{窓口|まどぐち}で{延長|えんちょう}が{必要|ひつよう}です。{自動|じどう}では{変|か}わりませんので、ご{注意|ちゅうい}ください。", en:"Also, when you extend your period of stay, you need to come to the counter to extend the My Number Card's expiry date, too. It doesn't change automatically, so please be careful.", n:"The most useful line in this scene. 有効期限 = expiry date, 延長 = extension, 自動では = automatically."},
    {who:"you", ja:"{知|し}りませんでした。{更新|こうしん}したら、すぐに{来|き}ます。", en:"I didn't know that. I'll come as soon as I've renewed."},
    {who:"city", ja:"はい、カードの{期限|きげん}が{切|き}れる{前|まえ}にお{願|ねが}いします。ほかに、ご{不明|ふめい}な{点|てん}はございますか。", en:"Yes, before the card expires, please. Is there anything else that's unclear?", n:"ご不明な点 = anything unclear. The standard last question."},
    {who:"you", ja:"いいえ、{大丈夫|だいじょうぶ}です。{丁寧|ていねい}に{教|おし}えていただいて、ありがとうございました。", en:"No, I'm fine. Thank you for explaining it so carefully."},
    {prop:"card", at:"gone"},
    {who:"city", ja:"お{疲|つか}れさまでした。お{気|き}をつけてお{帰|かえ}りください。", en:"All done. Take care on your way home.", act:"bow"},
    {go:"you", to:"cityDoor"}
  ]
},
{
  id:"police-stop", place:"koban", start:"copStart", icon:"👮",
  t:"{警察官|けいさつかん}に{声|こえ}をかけられる", en:"Police: stopped and asked for a bag search",
  level:"N3", mins:"4 min",
  intro:"You're walking home when two officers call out to you. You've done nothing wrong. Practice staying calm, understanding what's being asked, and answering clearly.",
  tip:"General information, not legal advice. You must carry your residence card (16 and over) and show it when an officer asks in the course of duty. Questioning and bag searches are, as a rule, voluntary: you can ask why, ask to see their ID, or decline. In practice declining can make the stop longer, so it's your call. Never push past, touch or shout at an officer. If you're arrested, you can ask for a lawyer (弁護士), an interpreter (通訳) and contact with your embassy.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, cop:{name:"Police officer", voice:"cop", npc:"cop"}, cop2:{name:"Second officer", voice:"cop2", npc:"cop2"} },
  steps:[
    {go:"you", to:"copYou"}, {go:"cop", to:"copMe"}, {go:"cop2", to:"copTwo"},
    {who:"cop", ja:"こんばんは。すみません、ちょっとよろしいですか。", en:"Good evening. Excuse me, do you have a moment?", act:"nod", n:"It sounds optional and friendly. It's how nearly every stop begins."},
    {who:"you", ja:"はい、{何|なん}でしょうか。", en:"Yes, what is it?", n:"Calm, polite, and gives nothing away. A good default."},
    {who:"cop", ja:"この{辺|へん}で{自転車|じてんしゃ}の{盗難|とうなん}が{増|ふ}えていまして、{皆|みな}さんに{声|こえ}をかけているんです。{今|いま}、どちらへ{行|い}かれるところですか。", en:"Bicycle thefts have been increasing around here, so we're speaking to everyone. Where are you headed right now?", n:"盗難 = theft. 声をかける = to speak to someone."},
    {who:"you", ja:"{家|いえ}に{帰|かえ}るところです。", en:"I'm on my way home.", n:"〜るところ = just about to. Short and true is best."},
    {who:"cop", ja:"そうですか。{在留|ざいりゅう}カードを{見|み}せていただけますか。", en:"I see. Could you show me your residence card?"},
    {choice:[
      {en:"Show it", steps:[
        {who:"you", ja:"はい、どうぞ。", en:"Yes, here you are."}, {prop:"card", at:"you"}]},
      {en:"Ask to see police ID first", steps:[
        {who:"you", ja:"はい。その{前|まえ}に、{警察手帳|けいさつてちょう}を{見|み}せていただけますか。", en:"Yes. Before that, could you show me your police ID?", n:"警察手帳 = police ID. A fair question, asked politely. Fake officers do exist."},
        {who:"cop", ja:"はい、こちらです。{港|みなと}{警察署|けいさつしょ}の{田中|たなか}と{申|もう}します。", en:"Yes, here it is. I'm Tanaka, from Minato Police Station.", act:"point"},
        {who:"you", ja:"ありがとうございます。これが{在留|ざいりゅう}カードです。", en:"Thank you. This is my residence card."}, {prop:"card", at:"you"}]}
    ]},
    {wait:1000},
    {who:"cop", ja:"ありがとうございます。お{仕事|しごと}は{何|なに}をされていますか。", en:"Thank you. What do you do?"},
    {who:"you", ja:"{日本語学校|にほんごがっこう}の{学生|がくせい}です。", en:"I'm a student at a language school."}, {prop:"card", at:"gone"},
    {who:"cop2", ja:"{念|ねん}のため、かばんの{中|なか}を{見|み}せてもらってもいいですか。", en:"Just to be sure, would you mind showing us what's in your bag?", n:"〜てもらってもいいですか is a request for permission. So there are two possible answers."},
    {choice:[
      {en:"Agree", steps:[
        {who:"you", ja:"いいですよ。どうぞ。", en:"That's fine. Go ahead."}, {prop:"bag", at:"you"}, {wait:900},
        {who:"cop2", ja:"これは{何|なん}ですか。", en:"What's this?"},
        {who:"you", ja:"アレルギーの{薬|くすり}です。{病院|びょういん}でもらいました。お{薬手帳|くすりてちょう}もあります。", en:"It's allergy medicine. I got it from the clinic. I have my medicine notebook, too.", n:"The medicine notebook earns its keep again."},
        {who:"cop2", ja:"わかりました。{問題|もんだい}ありません。", en:"I see. No problem.", act:"nod"}, {prop:"bag", at:"gone"}]},
      {en:"Ask why, and if it's voluntary", steps:[
        {who:"you", ja:"すみません、{理由|りゆう}を{教|おし}えていただけますか。これは{任意|にんい}ですか。", en:"Excuse me, could you tell me the reason? Is this voluntary?", n:"任意 = voluntary. The key word in this scene. The opposite is 強制."},
        {who:"cop", ja:"はい、{任意|にんい}です。{最近|さいきん}{事件|じけん}があったので、ご{協力|きょうりょく}をお{願|ねが}いしています。", en:"Yes, it's voluntary. There was an incident recently, so we're asking for people's cooperation.", n:"ご協力をお願いします: a request, not an order."},
        {who:"you", ja:"わかりました。じゃあ、{自分|じぶん}で{開|あ}けて{見|み}せます。", en:"I see. Then I'll open it and show you myself.", n:"A middle way: you cooperate, and you stay in control of your own things."}, {prop:"bag", at:"you"}, {wait:900},
        {who:"cop2", ja:"はい、{結構|けっこう}です。ありがとうございます。", en:"Yes, that's all. Thank you.", act:"nod"}, {prop:"bag", at:"gone"}]},
      {en:"Decline politely", steps:[
        {who:"you", ja:"{申|もう}し{訳|わけ}ないんですが、かばんの{中|なか}はお{見|み}せしたくないです。", en:"I'm sorry, but I don't want to show you what's in my bag.", n:"Clear, and still polite. A vague ちょっと… can be taken as a maybe here."},
        {who:"cop2", ja:"{何|なに}か、{見|み}せられない{理由|りゆう}があるんですか。", en:"Is there some reason you can't show us?"},
        {who:"you", ja:"いいえ、{個人的|こじんてき}なものが{入|はい}っているだけです。もう{行|い}ってもいいですか。", en:"No, it's just that there are personal things in it. May I go now?", n:"もう行ってもいいですか = am I free to go? Ask it, and wait for the answer."},
        {who:"cop", ja:"{少|すこ}しだけ、お{時間|じかん}をいただけませんか。", en:"Could you give us just a little more time?"},
        {who:"you", ja:"すみません、{急|いそ}いでいるので、{失礼|しつれい}します。", en:"I'm sorry, I'm in a hurry, so I'll be going."},
        {who:"cop", ja:"…わかりました。{気|き}をつけてお{帰|かえ}りください。", en:"…All right. Get home safely."}]},
      {en:"You don't understand: ask for help", steps:[
        {who:"you", ja:"すみません、{日本語|にほんご}がよくわかりません。ゆっくり{話|はな}していただけますか。", en:"I'm sorry, I don't understand Japanese well. Could you speak slowly?", n:"Better to say this than to nod along. はい can be heard as agreement."},
        {who:"cop2", ja:"かばん、{中|なか}、{見|み}せてください。いいですか。", en:"Bag. Inside. Please show us. Is that OK?"},
        {who:"you", ja:"{通訳|つうやく}をお{願|ねが}いできますか。", en:"Could I have an interpreter?", n:"通訳 = interpreter. Some police forces can connect one by phone."},
        {who:"cop", ja:"{電話|でんわ}で{通訳|つうやく}につなぎますね。{少|すこ}し{待|ま}ってください。", en:"I'll connect us to an interpreter by phone. Please wait a moment.", act:"nod"},
        {say:"With the interpreter's help, it's sorted out in a few minutes."}]}
    ]},
    {who:"cop", ja:"ご{協力|きょうりょく}ありがとうございました。{夜|よる}は{暗|くら}いので、{気|き}をつけてください。", en:"Thank you for your cooperation. It's dark at night, so please take care.", act:"bow"},
    {who:"you", ja:"はい。お{疲|つか}れさまです。", en:"I will. Good night.", n:"お疲れさまです here means something like “thanks for your work”. Optional, but a smooth way out."},
    {go:"you", to:"copGo"}
  ]
},
{
  id:"train-delay", place:"station", start:"ekiDoor", icon:"🚉",
  t:"{駅|えき}で{遅延証明書|ちえんしょうめいしょ}をもらう", en:"Station: get proof that your train was late",
  level:"N4 to N3", mins:"4 min",
  intro:"The train stopped for forty minutes and you've already missed first period. Call the school, then get a delay certificate from the station office.",
  tip:"Most railways issue a 遅延証明書 for delays of about 5 minutes or more. You can get a paper one at the station, or from the railway's website, where recent ones stay up for a while. It proves the train was late, but whether your school then counts you as present is the school's rule, so ask.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, eki:{name:"Station staff", voice:"eki", npc:"eki"}, teacher:{name:"School office", voice:"recep", via:"phone"}, pa:{name:"Announcement", voice:"pa", via:"pa"} },
  steps:[
    {go:"you", to:"ekiPhone"}, {sfx:"chime"},
    {who:"pa", ja:"お{知|し}らせいたします。{車両点検|しゃりょうてんけん}の{影響|えいきょう}で、{列車|れっしゃ}に{約|やく}{四十分|よんじゅっぷん}の{遅|おく}れが{出|で}ております。ご{迷惑|めいわく}をおかけし、{申|もう}し{訳|わけ}ございません。", en:"Attention, please. Due to a vehicle inspection, trains are running about 40 minutes late. We apologize for the inconvenience.", n:"影響で = due to. Other reasons you'll hear: 信号トラブル, 人身事故, 強風."},
    {phone:1}, {sfx:"ring"}, {sfx:"pickup"},
    {who:"teacher", ja:"はい、みなと{日本語学校|にほんごがっこう}です。", en:"Hello, Minato Japanese Language School."},
    {who:"you", ja:"もしもし、{初級|しょきゅう}{二|に}クラスのマリアです。{電車|でんしゃ}が{遅|おく}れていて、{一時間目|いちじかんめ}に{間|ま}に{合|あ}いません。", en:"Hello, this is Maria from Beginner Class 2. The train is delayed and I won't make first period.", n:"間に合わない = won't be in time. 一時間目 = first period."},
    {who:"teacher", ja:"わかりました。{何時|なんじ}ごろ{着|つ}きそうですか。", en:"I see. Around what time do you think you'll arrive?"},
    {who:"you", ja:"{十時|じゅうじ}ごろになると{思|おも}います。", en:"I think it'll be around ten.", n:"Give a time, even a rough one. It's the thing they need."},
    {who:"teacher", ja:"では、{先生|せんせい}に{伝|つた}えておきます。{駅|えき}で{遅延証明書|ちえんしょうめいしょ}をもらってきてください。", en:"I'll let your teacher know. Please get a delay certificate at the station and bring it with you.", n:"もらってきて = get it and come."},
    {who:"you", ja:"はい、わかりました。{失礼|しつれい}します。", en:"Yes, I will. Goodbye."}, {sfx:"hangup"}, {phone:0},
    {go:"you", to:"ekiDesk"},
    {who:"you", ja:"すみません、{遅延証明書|ちえんしょうめいしょ}をいただけますか。", en:"Excuse me, could I have a delay certificate?", n:"いただけますか = could I have. Politer than ください."},
    {who:"eki", ja:"はい。どちらの{駅|えき}から{乗|の}られましたか。", en:"Yes. Which station did you get on at?", act:"nod"},
    {who:"you", ja:"{山川駅|やまかわえき}です。{七時五十分|しちじごじゅっぷん}の{電車|でんしゃ}に{乗|の}りました。", en:"Yamakawa Station. I took the 7:50 train."},
    {rand:[
      [ {who:"eki", ja:"{四十分|よんじゅっぷん}の{遅|おく}れですね。はい、こちらです。", en:"That's a 40-minute delay. Here you are."}, {prop:"proof", at:"ekiDesk"} ],
      [ {who:"eki", ja:"{紙|かみ}の{証明書|しょうめいしょ}は、{今|いま}ちょうど{切|き}らしておりまして…。ホームページからも{出|だ}せますよ。", en:"We've just run out of paper certificates, I'm afraid… You can also get one from our website.", n:"切らしている = to be out of. Shops say it, too."},
        {who:"you", ja:"{学校|がっこう}に{紙|かみ}で{出|だ}さないといけないんですが…。", en:"I have to hand it in on paper at school, though…", n:"〜ないといけない = have to."},
        {who:"eki", ja:"では、{今|いま}{印刷|いんさつ}しますので、{少々|しょうしょう}お{待|ま}ちください。", en:"Then I'll print one now. One moment, please."}, {sfx:"print"}, {prop:"proof", at:"ekiDesk"} ]
    ]},
    {who:"you", ja:"ありがとうございます。{日付|ひづけ}と{時間|じかん}も{入|はい}っていますか。", en:"Thank you. Does it have the date and the time on it?", n:"日付 = date."},
    {who:"eki", ja:"はい、{今日|きょう}の{日付|ひづけ}と、{遅|おく}れた{時間|じかん}が{入|はい}っています。", en:"Yes, it has today's date and the length of the delay.", act:"nod"},
    {who:"you", ja:"{次|つぎ}の{電車|でんしゃ}は、{何番線|なんばんせん}ですか。", en:"Which platform is the next train?", n:"番線 = platform number."},
    {who:"eki", ja:"{二番線|にばんせん}です。まもなくまいります。ご{迷惑|めいわく}をおかけしました。", en:"Platform 2. It'll be here shortly. We're sorry for the trouble.", act:"bow"}, {prop:"proof", at:"you"},
    {who:"you", ja:"いえ、ありがとうございました。", en:"Not at all. Thank you very much."},
    {go:"you", to:"ekiDoor"}
  ]
},
{
  id:"ebike", place:"bike", start:"bikeDoor", icon:"🚲",
  t:"{電動|でんどう}アシスト{自転車|じてんしゃ}を{買|か}って、{防犯登録|ぼうはんとうろく}をする", en:"Bike shop: buy an electric-assist bike and register it",
  level:"N3", mins:"6 min",
  intro:"Your commute has a serious hill in it. You're buying an electric-assist bike, and it has to be registered before you ride off.",
  tip:"Registering a bike (防犯登録) is required by law. Setagaya lists ¥660, and proof of your name and address. Keep your copy: you need it if you move, sell the bike or have it stolen, and it can't be reissued in Tokyo. Many prefectures also require bicycle insurance. Since 1 April 2026, riders aged 16 and over can get “blue ticket” fines. Bike price and battery range here are examples.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, bike:{name:"Bike shop owner", voice:"bike", npc:"bike"} },
  steps:[
    {put:"bike", to:"bikeGuy"}, {go:"you", to:"bikeLook"},
    {who:"bike", ja:"いらっしゃいませ。{何|なに}かお{探|さが}しですか。", en:"Hello. Are you looking for something?", act:"nod", n:"お探しですか = are you looking for…? If you're only browsing: 見ているだけです."},
    {who:"you", ja:"{電動|でんどう}アシスト{自転車|じてんしゃ}を{探|さが}しています。{毎日|まいにち}、{坂|さか}を{上|のぼ}って{学校|がっこう}に{行|い}くんです。", en:"I'm looking for an electric-assist bike. I ride up a hill to school every day.", n:"坂 = hill, slope. Saying what it's for gets you better advice."},
    {who:"bike", ja:"それなら、こちらがおすすめです。バッテリーが{大|おお}きくて、{坂道|さかみち}も{楽|らく}ですよ。", en:"In that case, I'd recommend this one. It has a big battery, and hills are easy.", act:"point", n:"それなら = in that case. 楽 (らく) = easy on you."},
    {choice:[
      {en:"Ask about the battery", steps:[
        {who:"you", ja:"{一回|いっかい}の{充電|じゅうでん}で、どのぐらい{走|はし}れますか。", en:"How far can it go on one charge?", n:"充電 = charging. It's also what you say for phones."},
        {who:"bike", ja:"{使|つか}い{方|かた}にもよりますが、{五十|ごじゅっ}キロぐらいです。{坂|さか}が{多|おお}いと、{少|すこ}し{短|みじか}くなります。", en:"It depends how you use it, but about 50 kilometers. A bit less if there are a lot of hills.", n:"〜にもよりますが = it depends on…, but."}]},
      {en:"Ask for a test ride", steps:[
        {who:"you", ja:"{乗|の}ってみてもいいですか。", en:"May I try riding it?", n:"〜てみてもいいですか = may I try…ing? Also for clothes: 着てみてもいいですか."},
        {who:"bike", ja:"もちろんです。{最初|さいしょ}は{急|きゅう}に{進|すす}むので、ゆっくりこいでください。", en:"Of course. It jumps forward at first, so pedal slowly.", n:"こぐ = to pedal. 急に = suddenly."}, {say:"You go once around the block. The hill has never been so short."}]}
    ]},
    {who:"you", ja:"いいですね。いくらですか。", en:"That's nice. How much is it?"},
    {who:"bike", ja:"{税込|ぜいこ}みで、{十二万九千八百円|じゅうにまんきゅうせんはっぴゃくえん}です。", en:"129,800 yen including tax.", n:"税込み = tax included, 税抜き = before tax. Big numbers count in 万 (10,000)."},
    {choice:[
      {en:"Buy it", steps:[
        {who:"you", ja:"じゃあ、これにします。", en:"Then I'll take this one."}]},
      {en:"Ask for something cheaper", steps:[
        {who:"you", ja:"うーん、{少|すこ}し{予算|よさん}オーバーです。もう{少|すこ}し{安|やす}いのはありますか。", en:"Hmm, that's a bit over my budget. Do you have anything a little cheaper?", n:"予算オーバー = over budget."},
        {who:"bike", ja:"{去年|きょねん}のモデルでしたら、{十一万円|じゅういちまんえん}にできますよ。{性能|せいのう}はほとんど{同|おな}じです。", en:"I could do last year's model for 110,000 yen. The performance is almost the same.", act:"nod"},
        {who:"you", ja:"じゃあ、{去年|きょねん}のモデルにします。", en:"Then I'll go for last year's model."}]}
    ]},
    {who:"bike", ja:"ありがとうございます。{法律|ほうりつ}で{防犯登録|ぼうはんとうろく}が{必要|ひつよう}ですので、こちらで{手続|てつづ}きしますね。", en:"Thank you. The law requires you to register it, so I'll do the paperwork here.", n:"防犯登録 = anti-theft registration. It's what police check when they stop a cyclist."},
    {go:"bike", to:"bikeIn"}, {go:"you", to:"bikePay"},
    {who:"bike", ja:"お{名前|なまえ}とご{住所|じゅうしょ}がわかるものはお{持|も}ちですか。", en:"Do you have something that shows your name and address?"},
    {who:"you", ja:"{在留|ざいりゅう}カードでいいですか。", en:"Is my residence card all right?"}, {prop:"card", at:"bikeDesk"},
    {who:"bike", ja:"はい、{大丈夫|だいじょうぶ}です。{登録料|とうろくりょう}は{六百六十円|ろっぴゃくろくじゅうえん}です。", en:"Yes, that's fine. The registration fee is 660 yen."}, {prop:"card", at:"gone"}, {prop:"form", at:"bikeDesk"},
    {who:"you", ja:"{引|ひ}っ{越|こ}したら、どうすればいいですか。", en:"What should I do if I move?"},
    {who:"bike", ja:"{住所|じゅうしょ}の{変更|へんこう}が{必要|ひつよう}です。この{控|ひか}えをなくさないようにしてください。{盗|ぬす}まれたときにも{使|つか}います。", en:"You'll need to change the address. Please don't lose this copy. You'll need it if the bike's stolen, too.", n:"なくさないように = so as not to lose it. 盗まれる = to have something stolen."},
    {who:"bike", ja:"それから、{自転車保険|じてんしゃほけん}には{入|はい}っていますか。この{県|けん}では{義務|ぎむ}なんです。", en:"Also, do you have bicycle insurance? It's compulsory in this prefecture.", n:"保険に入る = to take out insurance. 義務 = obligation."},
    {choice:[
      {en:"No: ask about it", steps:[
        {who:"you", ja:"いいえ、まだです。ここで{入|はい}れますか。", en:"No, not yet. Can I sign up here?"},
        {who:"bike", ja:"はい、{一年|いちねん}で{三千円|さんぜんえん}ぐらいのものがあります。スマホからも{申|もう}し{込|こ}めますよ。", en:"Yes, there's one for around 3,000 yen a year. You can also apply from your phone."},
        {who:"you", ja:"じゃあ、それもお{願|ねが}いします。", en:"Then I'll have that as well, please."}]},
      {en:"You may already be covered", steps:[
        {who:"you", ja:"{学校|がっこう}の{保険|ほけん}に{入|はい}っていますが、{自転車|じてんしゃ}も{大丈夫|だいじょうぶ}ですか。", en:"I'm on the school's insurance. Does that cover the bike, too?"},
        {who:"bike", ja:"{保険|ほけん}によって{違|ちが}うので、{学校|がっこう}に{確認|かくにん}してみてください。", en:"It depends on the insurance, so please check with your school.", n:"〜によって違う = it differs by. A phrase for everything in Japan."}]}
    ]},
    {who:"bike", ja:"ヘルメットはどうされますか。{義務|ぎむ}ではありませんが、かぶるようにしてください。", en:"What about a helmet? It isn't compulsory, but please try to wear one.", n:"Officially a 努力義務: everyone is asked to make the effort, with no penalty."},
    {who:"you", ja:"じゃあ、{白|しろ}いのをください。", en:"I'll take a white one, then."},
    {who:"bike", ja:"ありがとうございます。{鍵|かぎ}は{二本|にほん}です。バッテリーの{鍵|かぎ}も{同|おな}じです。", en:"Thank you. There are two keys. They also fit the battery."},
    {who:"you", ja:"カードでお{願|ねが}いします。", en:"By card, please."}, {sfx:"beep"}, {prop:"form", at:"gone"},
    {who:"bike", ja:"{一か月後|いっかげつご}に、{無料|むりょう}で{点検|てんけん}しますので、また{来|き}てください。お{気|き}をつけて！", en:"I'll check it over for free in a month, so please come back. Ride safely!", act:"bow", n:"点検 = check-up. Brakes and spokes loosen on a new bike, so do go."},
    {who:"you", ja:"はい、ありがとうございました！", en:"I will. Thank you very much!"},
    {go:"you", to:"bikeOut"}
  ]
},
{
  id:"car-buy", place:"dealer", start:"carDoor", icon:"🚗",
  t:"{中古車|ちゅうこしゃ}を{買|か}う", en:"Car 1: buy a used car",
  level:"N3 to N2", mins:"7 min",
  intro:"Step one of four. A little yellow car has caught your eye. Ask the right questions, then decide whether the dealer does the registration or you do it yourself.",
  tip:"Dealers have had to show the 支払総額 (total price) since October 2023. It covers the car plus the costs needed to drive it legally. Extras such as your own insurance, optional warranties and long-distance delivery come on top. Never accept a promise that isn't on the 契約書 (contract). This is about regular cars: kei cars have simpler paperwork. Prices are made up.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, dealer:{name:"Salesperson", voice:"dealer", npc:"dealer"} },
  steps:[
    {go:"you", to:"carLook"}, {go:"dealer", to:"carGuy"},
    {who:"dealer", ja:"いらっしゃいませ。{気|き}になるお{車|くるま}はございますか。", en:"Welcome. Is there a car that interests you?", act:"bow", n:"気になる = that catches your interest. In the clinic the same word meant “worries you”."},
    {who:"you", ja:"この{黄色|きいろ}い{車|くるま}なんですが、{何年式|なんねんしき}ですか。", en:"About this yellow car: what year is it?", n:"〜年式 = model year. なんですが sets the topic, then you ask."},
    {who:"dealer", ja:"{二千十九年式|にせんじゅうきゅうねんしき}で、{走行距離|そうこうきょり}は{四万|よんまん}キロです。{車検|しゃけん}は{来年|らいねん}の{十月|じゅうがつ}まで{残|のこ}っています。", en:"It's a 2019 model with 40,000 kilometers on it. The inspection is valid until next October.", act:"point", n:"走行距離 = mileage. 車検 = the compulsory inspection, normally every two years. The more months left, the better."},
    {choice:[
      {en:"Ask if it's been in an accident", steps:[
        {who:"you", ja:"{事故|じこ}や{修理|しゅうり}の{記録|きろく}はありますか。", en:"Is there any record of accidents or repairs?", n:"The formal term is 修復歴 (repair history of the car's frame)."},
        {who:"dealer", ja:"{修復歴|しゅうふくれき}はございません。バンパーに{小|ちい}さい{傷|きず}がありますが、{走|はし}りには{問題|もんだい}ありません。", en:"It has no structural repair history. There's a small scratch on the bumper, but it drives without any problem.", n:"傷 = scratch. 走り = how it drives."},
        {who:"you", ja:"その{傷|きず}を{見|み}せてもらえますか。", en:"Could you show me that scratch?"},
        {who:"dealer", ja:"もちろんです。こちらです。", en:"Of course. It's here.", act:"point"}]},
      {en:"Ask for a test drive", steps:[
        {who:"you", ja:"{試乗|しじょう}できますか。", en:"Can I take a test drive?", n:"試乗 = test drive. 試着 = trying on clothes. 試 is “try”."},
        {who:"dealer", ja:"はい、できます。{免許証|めんきょしょう}を{確認|かくにん}させていただけますか。", en:"Yes, you can. May I check your license?"},
        {say:"You drive once around the harbor. Nothing rattles, which is a good sign."}]}
    ]},
    {who:"you", ja:"この{六十八万円|ろくじゅうはちまんえん}に、{全部|ぜんぶ}{入|はい}っていますか。", en:"Is everything included in this 680,000 yen?"},
    {who:"dealer", ja:"はい、{支払総額|しはらいそうがく}ですので、{税金|ぜいきん}や{自賠責保険|じばいせきほけん}、{登録|とうろく}の{費用|ひよう}も{含|ふく}まれています。{任意保険|にんいほけん}は{別|べつ}になります。", en:"Yes, it's the total price, so tax, compulsory insurance and the registration costs are included. Voluntary insurance is separate.", n:"自賠責 = compulsory insurance, which only covers injuries to other people. 任意保険 = voluntary insurance. Get it before you drive away."},
    {who:"you", ja:"わかりました。これにします。", en:"All right. I'll take it."},
    {who:"dealer", ja:"ありがとうございます！では、あちらで{手続|てつづ}きをいたしましょう。", en:"Thank you very much! Let's do the paperwork over there.", act:"bow"},
    {go:"dealer", to:"carIn"}, {go:"you", to:"carPay"}, {prop:"papers", at:"carDesk"},
    {who:"dealer", ja:"{登録|とうろく}には、{印鑑証明書|いんかんしょうめいしょ}と、{車庫証明|しゃこしょうめい}が{必要|ひつよう}です。", en:"For the registration, you need a seal certificate and a parking space certificate.", n:"印鑑証明書: from city hall, proves the stamp is yours. 車庫証明: from the police, proves you have a parking space."},
    {who:"you", ja:"{車庫証明|しゃこしょうめい}って{何|なん}ですか。", en:"What's a “shako shōmei”?", n:"〜って何ですか = what is this “…”? The best question in any office."},
    {who:"dealer", ja:"{駐車場|ちゅうしゃじょう}があるという{証明|しょうめい}です。お{住|す}まいから{二|に}キロ{以内|いない}の{駐車場|ちゅうしゃじょう}が{必要|ひつよう}で、{警察署|けいさつしょ}で{申請|しんせい}します。", en:"It's proof that you have a parking space. It has to be within two kilometers of your home, and you apply at the police station.", act:"nod", n:"No parking space, no car. Sort out the space first."},
    {who:"dealer", ja:"{登録|とうろく}の{手続|てつづ}きは、こちらで{代行|だいこう}いたしましょうか。それとも、ご{自分|じぶん}でなさいますか。", en:"Shall we handle the registration for you? Or will you do it yourself?", n:"代行 = doing it on your behalf. なさる = する, respectful."},
    {setup:1, q:"Who will register the car?", choice:[
      {en:"Do it yourself", steps:[
        {who:"you", ja:"{自分|じぶん}でやってみたいです。{難|むずか}しいですか。", en:"I'd like to try doing it myself. Is it difficult?"},
        {who:"dealer", ja:"{平日|へいじつ}に{何|なん}か{所|しょ}か{回|まわ}る{必要|ひつよう}がありますが、できますよ。その{分|ぶん}、{代行費用|だいこうひよう}の{三万円|さんまんえん}はお{引|ひ}きします。", en:"You'll have to go around several places on weekdays, but you can do it. We'll take off the 30,000 yen handling fee.", n:"その分 = by that much, in exchange. お引きする = take off the price."}, {set:"diy"}]},
      {en:"Let the dealer do it", steps:[
        {who:"you", ja:"{代行|だいこう}をお{願|ねが}いします。{何|なに}を{用意|ようい}すればいいですか。", en:"Please do it for me. What do I need to get ready?"},
        {who:"dealer", ja:"{印鑑証明書|いんかんしょうめいしょ}と、{実印|じついん}をお{持|も}ちください。{委任状|いにんじょう}は、こちらでご{用意|ようい}します。", en:"Please bring your seal certificate and your registered seal. We'll prepare the letter of authorization.", n:"実印 = your registered seal. 委任状 = letter letting someone act for you."}, {set:"dealer"}]}
    ]},
    {who:"dealer", ja:"では、こちらが{契約書|けいやくしょ}です。{内容|ないよう}をご{確認|かくにん}の{上|うえ}、サインをお{願|ねが}いいたします。", en:"Here is the contract, then. Please check the contents and sign.", n:"契約書 = contract."},
    {who:"you", ja:"{大事|だいじ}なことなので、{家|いえ}で{読|よ}んでから{決|き}めてもいいですか。", en:"This is important, so may I read it at home before I decide?", n:"A completely normal thing to ask. Take a photo or a copy home."},
    {who:"dealer", ja:"もちろんです。{三日間|みっかかん}、お{車|くるま}を{押|お}さえておきますね。", en:"Of course. I'll hold the car for you for three days.", act:"nod", n:"押さえておく = to keep something reserved."},
    {prop:"papers", at:"you"}, {who:"you", ja:"{助|たす}かります。ありがとうございます。", en:"That's a big help. Thank you."},
    {who:"dealer", ja:"ありがとうございました。ご{連絡|れんらく}をお{待|ま}ちしております。", en:"Thank you very much. We look forward to hearing from you.", act:"bow"},
    {go:"you", to:"carDoor"}
  ]
},
{
  id:"city-seal", place:"city", start:"cityDoor", icon:"🔴",
  t:"{市役所|しやくしょ}で{印鑑登録|いんかんとうろく}をする", en:"Car 2: register your seal at city hall",
  level:"N3 to N2", mins:"4 min",
  intro:"Step two of four. To own a regular car on paper, you need a registered seal (実印) and a certificate for it. You've had a stamp made with your name on it.",
  tip:"Based on Hiroshima's and Kitakyushu's rules for foreign residents: the stamp has to be bigger than an 8 mm square and fit inside a 25 mm square, no rubber stamps, and it must match your registered name. Which spellings are allowed, and katakana, depend on what's on your resident record, so ask before you order a stamp. Going in person with your residence card usually means same-day registration. Fees vary by city. Keep the registration card and the seal in different places.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, city:{name:"City hall clerk", voice:"city", npc:"city"} },
  steps:[
    {go:"you", to:"cityTicket"}, {sfx:"ticket"}, {go:"you", to:"citySeat"}, {wait:900}, {sfx:"chime"}, {go:"you", to:"cityDesk"},
    {who:"city", ja:"お{待|ま}たせいたしました。どのようなご{用件|ようけん}でしょうか。", en:"Thank you for waiting. What can I help you with?", act:"bow"},
    {who:"you", ja:"{車|くるま}を{買|か}うので、{印鑑登録|いんかんとうろく}をしたいんですが。", en:"I'm buying a car, so I'd like to register my seal…", n:"印鑑 = seal, stamp. はんこ is the everyday word."},
    {who:"city", ja:"{登録|とうろく}する{印鑑|いんかん}と、{在留|ざいりゅう}カードをお{持|も}ちですか。", en:"Do you have the seal you want to register, and your residence card?"},
    {who:"you", ja:"はい、これです。カタカナで「マリア」と{彫|ほ}ってもらいました。", en:"Yes, here they are. I had it engraved with “Maria” in katakana.", n:"彫る = to carve. 〜てもらう = to have someone do it."}, {prop:"seal", at:"sealDesk"}, {prop:"card", at:"sealDesk"},
    {who:"city", ja:"{確認|かくにん}いたします。…{住民票|じゅうみんひょう}に{登録|とうろく}されているお{名前|なまえ}と{合|あ}っているか、お{調|しら}べしますね。", en:"Let me check… I'll look up whether it matches the name on your resident record.", n:"〜と合っているか = whether it matches."},
    {rand:[
      [ {who:"city", ja:"はい、カタカナの{表記|ひょうき}も{登録|とうろく}されていますので、{大丈夫|だいじょうぶ}です。", en:"Yes, the katakana spelling is registered too, so it's fine.", act:"nod", n:"表記 = how something is written."} ],
      [ {who:"city", ja:"{申|もう}し{訳|わけ}ございません。{住民票|じゅうみんひょう}に、カタカナの{表記|ひょうき}がまだ{入|はい}っていないようです。", en:"I'm sorry. It seems the katakana spelling isn't on your resident record yet.", act:"bow"},
        {who:"you", ja:"え、じゃあ、{登録|とうろく}できないんですか。", en:"Oh, so I can't register it?"},
        {who:"city", ja:"いえ、{今|いま}、{一緒|いっしょ}に{手続|てつづ}きできます。こちらの{用紙|ようし}もご{記入|きにゅう}ください。", en:"No, we can do that now at the same time. Please fill in this form, too.", n:"いえ here means “no, don't worry”. She's correcting your fear, not refusing you."},
        {who:"you", ja:"よかった…。お{願|ねが}いします。", en:"Phew… Yes, please."} ]
    ]},
    {prop:"form", at:"cityDesk"}, {wait:1200}, {prop:"form", at:"gone"},
    {who:"city", ja:"{登録|とうろく}ができました。こちらが{印鑑登録証|いんかんとうろくしょう}のカードです。{証明書|しょうめいしょ}は{何通|なんつう}{必要|ひつよう}ですか。", en:"You're registered. This is your seal registration card. How many certificates do you need?", act:"nod", n:"通 counts official documents: 一通, 二通."},
    {choice:[
      {en:"Just one", steps:[{who:"you", ja:"{一通|いっつう}お{願|ねが}いします。", en:"One, please."}]},
      {en:"Ask how long it stays valid", steps:[
        {who:"you", ja:"{証明書|しょうめいしょ}に{期限|きげん}はありますか。", en:"Is there an expiry date on the certificate?"},
        {who:"city", ja:"{期限|きげん}は{書|か}いてありませんが、{車|くるま}の{登録|とうろく}では、{三か月以内|さんかげついない}のものが{必要|ひつよう}です。", en:"There's no date written on it, but to register a car you need one issued within the last three months."},
        {who:"you", ja:"じゃあ、{一通|いっつう}だけお{願|ねが}いします。", en:"Then just one, please."}]}
    ]},
    {prop:"papers", at:"cityDesk"},
    {who:"city", ja:"{登録|とうろく}した{印鑑|いんかん}は、{大切|たいせつ}な{契約|けいやく}に{使|つか}うものです。{人|ひと}に{貸|か}さないでください。", en:"The seal you've registered is used for important contracts. Please don't lend it to anyone.", n:"Whoever holds the seal and the certificate can sign as you. Take this one seriously."},
    {who:"you", ja:"わかりました。{気|き}をつけます。", en:"Understood. I'll be careful."}, {prop:"seal", at:"gone"}, {prop:"card", at:"gone"}, {prop:"papers", at:"you"},
    {who:"city", ja:"お{疲|つか}れさまでした。", en:"All done.", act:"bow"}, {go:"you", to:"cityDoor"}
  ]
},
{
  id:"parking-proof", place:"police", start:"polDoor", icon:"🅿️",
  t:"{警察署|けいさつしょ}で{車庫証明|しゃこしょうめい}を{申請|しんせい}する", en:"Car 3: parking space certificate at the police station",
  level:"N3 to N2", mins:"4 min",
  intro:"Step three of four. You've rented a parking space near home. Now the police need to confirm it exists and that your car fits.",
  tip:"The space must be within 2 km of home, with room for the whole car. You bring the application, a map and layout drawing, and proof you may use the space: a consent form (使用承諾証明書) from the owner or a copy of the lease. Fees and times differ by prefecture: Shizuoka lists ¥2,400, Kyoto ¥2,280 and 7 working days. The transport office wants a certificate less than 40 days old. The windshield sticker was abolished in April 2025.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, police:{name:"Police counter", voice:"recep", npc:"polC"} },
  steps:[
    {prop:"papers", at:"you"}, {go:"you", to:"polDesk"},
    {who:"you", ja:"すみません、{車庫証明|しゃこしょうめい}の{申請|しんせい}に{来|き}ました。", en:"Excuse me, I've come to apply for a parking space certificate.", n:"〜に来ました = I've come to… A clear opener at any counter."},
    {who:"police", ja:"はい。{申請書|しんせいしょ}と、{駐車場|ちゅうしゃじょう}の{地図|ちず}をお{願|ねが}いします。", en:"All right. Your application and the map of the parking space, please.", act:"nod"}, {prop:"papers", at:"polTop"},
    {who:"police", ja:"{駐車場|ちゅうしゃじょう}は、ご{自分|じぶん}の{土地|とち}ですか。{借|か}りていますか。", en:"Is the parking space on your own land, or are you renting it?"},
    {who:"you", ja:"{借|か}りています。アパートの{隣|となり}の{月極駐車場|つきぎめちゅうしゃじょう}です。", en:"I'm renting it. It's the monthly parking lot next to my apartment.", n:"月極 is read つきぎめ: rented by the month. Not the name of a nationwide parking company, whatever it looks like."},
    {rand:[
      [ {who:"police", ja:"では、{使用承諾証明書|しようしょうだくしょうめいしょ}はお{持|も}ちですか。", en:"Then do you have the owner's consent form?", n:"承諾 = consent."},
        {who:"you", ja:"はい、{大家|おおや}さんに{書|か}いてもらいました。", en:"Yes, I had the landlord fill it in.", n:"大家さん = landlord."},
        {who:"police", ja:"はい、{確認|かくにん}しました。{日付|ひづけ}も{大丈夫|だいじょうぶ}です。", en:"Yes, I've checked it. The date's fine, too.", act:"nod"} ],
      [ {who:"police", ja:"{使用承諾証明書|しようしょうだくしょうめいしょ}がないようですが…。", en:"There doesn't seem to be a consent form from the owner…", n:"〜ようですが… = it seems that… Your cue to explain or fix it."},
        {who:"you", ja:"あ、{忘|わす}れました。{駐車場|ちゅうしゃじょう}の{契約書|けいやくしょ}のコピーでもいいですか。", en:"Oh, I forgot it. Would a copy of the parking contract do?", n:"〜でもいいですか = would … do instead? Always worth a try."},
        {who:"police", ja:"はい、{契約書|けいやくしょ}で{確認|かくにん}できれば{結構|けっこう}です。", en:"Yes, that's fine as long as we can confirm it from the contract.", act:"nod"} ]
    ]},
    {who:"police", ja:"この{図|ず}に、{道|みち}の{幅|はば}と、{駐車場|ちゅうしゃじょう}の{長|なが}さを{書|か}いてください。", en:"On this drawing, please write the width of the road and the length of the parking space.", act:"point", n:"図 = drawing. The drawing is where most people get sent back, so measure first."},
    {who:"you", ja:"{道|みち}は{四|よん}メートル、{駐車場|ちゅうしゃじょう}は{五|ご}メートルです。", en:"The road is 4 meters, and the space is 5 meters."}, {wait:900},
    {who:"police", ja:"{手数料|てすうりょう}は{二千四百円|にせんよんひゃくえん}です。", en:"The fee is 2,400 yen."}, {wait:500}, {sfx:"beep"},
    {who:"you", ja:"いつごろできますか。", en:"When will it be ready?"},
    {who:"police", ja:"{確認|かくにん}に{行|い}きますので、{一週間|いっしゅうかん}ほどかかります。{来週|らいしゅう}の{水曜日以降|すいようびいこう}に、この{引換券|ひきかえけん}を{持|も}ってきてください。", en:"We go and check the space, so it takes about a week. Please bring this slip on or after next Wednesday.", n:"引換券 = claim slip."},
    {who:"you", ja:"{土曜日|どようび}も{開|あ}いていますか。", en:"Are you open on Saturdays, too?"},
    {who:"police", ja:"いえ、{平日|へいじつ}の{午前九時|ごぜんくじ}から{午後五時|ごごごじ}までです。", en:"No, weekdays from 9 a.m. to 5 p.m."},
    {who:"you", ja:"わかりました。ありがとうございました。", en:"I see. Thank you very much."}, {prop:"papers", at:"gone"},
    {who:"police", ja:"お{疲|つか}れさまでした。", en:"All done.", act:"bow"}, {go:"you", to:"polDoor"},
    {say:"A week later, you pick up the certificate. One office to go."}
  ]
},
{
  id:"car-register", place:"unyu", start:"unDoor", icon:"📋",
  t:"{運輸支局|うんゆしきょく}で{車|くるま}を{登録|とうろく}する", en:"Car 4: register the car at the transport office",
  level:"N2 listening, N3 lines", mins:"6 min",
  intro:"The final step. You have your seal certificate, the parking certificate and the dealer's papers. Three windows stand between you and your number plate.",
  tip:"Putting a used car in your name is called 移転登録 (everyone says 名義変更). Checked in December 2026 on the transport ministry's sites: ¥700 at the counter since April 2026, seal certificate under 3 months old, parking certificate under 40 days old, and the inspection must still be valid. Offices only open on weekdays, and number plates cost extra. If the plate changes, the car has to be there so the seal can be put on. A dealer or an administrative scrivener (行政書士) can do all this for you.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, unyu:{name:"Transport office clerk", voice:"unyu", npc:"unyu"}, pa:{name:"Announcement", voice:"pa", via:"pa"} },
  steps:[
    {prop:"papers", at:"you"}, {go:"you", to:"un1"},
    {who:"you", ja:"すみません、{車|くるま}の{名義変更|めいぎへんこう}をしたいんですが、{初|はじ}めてで…。", en:"Excuse me, I'd like to transfer a car into my name, but it's my first time…", n:"名義変更 = change of the registered name. 初めてで… gets you patience and extra help."},
    {who:"unyu", ja:"はい、{大丈夫|だいじょうぶ}ですよ。{書類|しょるい}を{順番|じゅんばん}に{確認|かくにん}しましょう。{車検証|しゃけんしょう}はありますか。", en:"That's all right. Let's check your papers in order. Do you have the vehicle certificate?", act:"nod", n:"車検証 = the car's registration and inspection certificate."},
    {who:"you", ja:"はい。あと、{譲渡証明書|じょうとしょうめいしょ}と{印鑑証明書|いんかんしょうめいしょ}と{車庫証明|しゃこしょうめい}です。", en:"Yes. And the transfer certificate, seal certificate and parking certificate.", n:"譲渡証明書: the seller's proof that they've handed the car over. The dealer gives it to you."}, {prop:"papers", at:"un1Top"},
    {who:"unyu", ja:"{全部|ぜんぶ}そろっていますね。では、この{申請書|しんせいしょ}に{記入|きにゅう}して、{七百円|ななひゃくえん}の{印紙|いんし}を{貼|は}ってください。", en:"You have everything. Now fill in this application and stick on a 700-yen stamp.", n:"そろっている = all there, complete. 印紙 = a revenue stamp, how you pay the fee. You buy it in the same building."},
    {choice:[
      {en:"Ask for help with the form", steps:[
        {who:"you", ja:"この「{使用|しよう}の{本拠|ほんきょ}の{位置|いち}」は、{何|なに}を{書|か}けばいいですか。", en:"What should I write for “principal place of use”?", n:"使用の本拠の位置: usually just your home address, in very impressive clothes."},
        {who:"unyu", ja:"お{住|す}まいの{住所|じゅうしょ}と{同|おな}じでしたら、{空欄|くうらん}で{結構|けっこう}です。", en:"If it's the same as your home address, you can leave it blank.", n:"空欄 = blank space."}]},
      {en:"Ask if there's an example to copy", steps:[
        {who:"you", ja:"{記入例|きにゅうれい}はありますか。", en:"Is there a sample form?", n:"記入例 = a filled-in example. Nearly every office has one. Ask for it by name."},
        {who:"unyu", ja:"はい、あちらの{机|つくえ}にあります。{鉛筆|えんぴつ}で{書|か}くところもありますので、{気|き}をつけてください。", en:"Yes, on the desk over there. Some parts have to be filled in with pencil, so be careful.", act:"point", n:"Yes, really: parts of this form are read by a machine."}]}
    ]},
    {prop:"papers", at:"you"}, {go:"you", to:"unSeat"}, {wait:1200}, {say:"You fill in the form. Twice."}, {go:"unyu", to:"un2In"}, {go:"you", to:"un2"}, {prop:"papers", at:"un2Top"},
    {who:"you", ja:"お{願|ねが}いします。", en:"Here you are."},
    {rand:[
      [ {who:"unyu", ja:"お{預|あず}かりします。…はい、{問題|もんだい}ありません。お{名前|なまえ}が{呼|よ}ばれるまで、お{待|ま}ちください。", en:"Let me take those… Yes, no problems. Please wait until your name is called.", act:"nod"} ],
      [ {who:"unyu", ja:"お{預|あず}かりします。…あ、ここの{住所|じゅうしょ}が、{印鑑証明書|いんかんしょうめいしょ}と{少|すこ}し{違|ちが}いますね。", en:"Let me take those… Ah, the address here is slightly different from your seal certificate."},
        {who:"you", ja:"{本当|ほんとう}ですね。「{三丁目|さんちょうめ}」を「3」と{書|か}いてしまいました。", en:"You're right. I wrote “3” instead of “3-chōme”.", n:"Copy the address exactly as it's printed on the certificate, 丁目 and all."},
        {who:"unyu", ja:"こちらで{直|なお}していただければ{大丈夫|だいじょうぶ}です。{証明書|しょうめいしょ}の{通|とお}りに{書|か}いてください。", en:"If you correct it here, it's fine. Please write it just as it is on the certificate.", n:"〜の通りに = exactly as."},
        {who:"you", ja:"はい、{直|なお}しました。これでいいですか。", en:"I've corrected it. Is this all right?"},
        {who:"unyu", ja:"はい、{結構|けっこう}です。お{名前|なまえ}が{呼|よ}ばれるまで、お{待|ま}ちください。", en:"Yes, that's fine. Please wait until your name is called.", act:"nod"} ]
    ]},
    {prop:"papers", at:"gone"}, {go:"you", to:"unSeat"}, {wait:900}, {sfx:"chime"},
    {who:"pa", ja:"マリア{様|さま}、{三番|さんばん}{窓口|まどぐち}までお{越|こ}しください。", en:"Maria, please come to window 3."}, {go:"unyu", to:"un3In"}, {go:"you", to:"un3"}, {prop:"papers", at:"un3Top"},
    {who:"unyu", ja:"{新|あたら}しい{車検証|しゃけんしょう}です。お{名前|なまえ}とご{住所|じゅうしょ}に{間違|まちが}いがないか、ご{確認|かくにん}ください。", en:"Here's your new vehicle certificate. Please check that there are no mistakes in your name and address.", n:"間違いがないか = whether there are any mistakes. Do check: fixing it later means another weekday off."},
    {who:"you", ja:"はい、{合|あ}っています。", en:"Yes, it's correct."},
    {who:"unyu", ja:"では、{古|ふる}いナンバープレートを{外|はず}して、{返|かえ}してください。{新|あたら}しいのは、こちらです。", en:"Then please take off the old number plates and return them. These are the new ones.", n:"外す = to take off, detach. 返す = to give back."}, {prop:"plate", at:"un3Top"},
    {who:"you", ja:"{自分|じぶん}で{付|つ}けるんですか。", en:"Do I put them on myself?"},
    {who:"unyu", ja:"はい、ドライバーをお{貸|か}しします。{後|うし}ろのプレートは、{最後|さいご}に{係|かかり}の{者|もの}が{封印|ふういん}をします。", en:"Yes, we'll lend you a screwdriver. For the rear plate, a member of staff puts the seal on at the end.", n:"封印 = the small metal cap on the rear plate. Never remove it yourself. ドライバー here is the tool, not you."},
    {prop:"papers", at:"gone"}, {prop:"plate", at:"you"}, {go:"you", to:"unCar"}, {put:"unyu", to:"unDoor"}, {go:"unyu", to:"unCarMan"}, {wait:1200}, {prop:"plate", at:"gone"}, {sfx:"thud"},
    {who:"unyu", ja:"はい、{封印|ふういん}も{終|お}わりました。これで{手続|てつづ}きは{完了|かんりょう}です。", en:"There, the seal's on, too. That completes the procedure.", act:"nod", n:"完了 = complete. The most beautiful word in Japanese bureaucracy."},
    {who:"you", ja:"やっと{終|お}わった！…すみません、ありがとうございました。", en:"Finally done! …Sorry, I mean, thank you very much.", n:"やっと = at last, after a struggle."},
    {who:"unyu", ja:"お{疲|つか}れさまでした。{任意保険|にんいほけん}もお{忘|わす}れなく。{安全運転|あんぜんうんてん}でお{帰|かえ}りください。", en:"Well done. Don't forget the voluntary insurance. Drive home safely.", act:"bow", n:"お忘れなく = don't forget. 安全運転 = safe driving."}
  ]
},
/* ---------- calls when something at home breaks ---------- */
{
  id:"power-call", place:"home", start:"phone", icon:"⚡",
  t:"{停電|ていでん}で{電力会社|でんりょくがいしゃ}に{電話|でんわ}する", en:"Phone call: the power is out",
  level:"N3 to N2", mins:"4 min",
  intro:"It's evening and every light in your apartment just went out. The neighbors still have power. The operator talks you through the breaker box.",
  tip:"If the whole neighborhood is dark, wait and check the grid company's outage page. If it's only you, look at the 分電盤 first. The order here follows TEPCO's guide: small switches off, 漏電ブレーカー on, then small switches on one at a time. With a smart meter there may be no separate アンペアブレーカー. Smoke, a burning smell or water near the box means don't touch it, and call for help.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, op:{name:"Power company", voice:"power", via:"phone"} },
  steps:[
    {sfx:"click"}, {dark:1}, {say:"Click. Every light goes out."}, {sfx:"ring"}, {sfx:"pickup"},
    {who:"op", ja:"お{電話|でんわ}ありがとうございます。みなと{電力|でんりょく}でございます。どうなさいましたか。", en:"Thank you for calling. This is Minato Electric. What seems to be the trouble?"},
    {who:"you", ja:"すみません、{急|きゅう}に{部屋|へや}の{電気|でんき}が{全部|ぜんぶ}{消|き}えてしまいました。", en:"Excuse me, all the lights in my apartment suddenly went out.", n:"〜てしまいました adds “unfortunately”. 電気が消える = the lights go out. 電気を消す = you turn them off."},
    {who:"op", ja:"ご{不便|ふべん}をおかけしております。{近所|きんじょ}の{電気|でんき}は、ついていますか。", en:"I'm sorry for the inconvenience. Are the lights on in your neighborhood?", n:"This question decides everything: is it the area, or only your home?"},
    {who:"you", ja:"{隣|となり}の{部屋|へや}はついています。うちだけみたいです。", en:"The apartment next door has light. It seems to be only mine.", n:"うち = my place. みたいです = it seems."},
    {who:"op", ja:"では、{分電盤|ぶんでんばん}を{見|み}ていただけますか。{玄関|げんかん}や{洗面所|せんめんじょ}の{上|うえ}のほうにあることが{多|おお}いです。", en:"Then could you look at your breaker box? It's often high up in the entrance or the washroom.", n:"分電盤 = breaker box."},
    {who:"you", ja:"スイッチがたくさん{並|なら}んでいる{箱|はこ}ですね。{見|み}つけました。", en:"The box with lots of switches in a row, right? Found it.", n:"Don't know the word? Describe the thing. It works every time."},
    {who:"op", ja:"{暗|くら}いので、{足元|あしもと}にお{気|き}をつけください。{真|ま}ん{中|なか}の「{漏電|ろうでん}ブレーカー」は、{上|あ}がっていますか、{下|さ}がっていますか。", en:"It's dark, so watch your step. Is the “rōden breaker” in the middle up, or down?", n:"漏電ブレーカー = the one that trips when electricity leaks. 上がっている = up, on. 下がっている = down, off."},
    {who:"you", ja:"{下|さ}がっています。", en:"It's down."},
    {who:"op", ja:"そうしますと、どこかで{電気|でんき}が{漏|も}れている{可能性|かのうせい}があります。{濡|ぬ}れた{手|て}では、{絶対|ぜったい}に{触|さわ}らないでください。", en:"In that case, electricity may be leaking somewhere. Never touch it with wet hands.", n:"絶対に〜ないで = absolutely don't."},
    {who:"you", ja:"わかりました。まず、{何|なに}をすればいいですか。", en:"Understood. What should I do first?", n:"まず = first of all."},
    {who:"op", ja:"まず、{小|ちい}さいブレーカーを、{全部|ぜんぶ}「{切|きり}」にしてください。", en:"First, please set all the small breakers to “off”.", n:"On the box, 入 (いり) = on and 切 (きり) = off."},
    {sfx:"click"}, {sfx:"click"},
    {who:"you", ja:"はい、{全部|ぜんぶ}{切|き}りました。", en:"OK, they're all off."},
    {who:"op", ja:"では、{漏電|ろうでん}ブレーカーを{上|あ}げてください。そのあと、{小|ちい}さいブレーカーを、{一|ひと}つずつ{上|あ}げてください。", en:"Now please push the leakage breaker up. After that, push the small ones up one at a time.", n:"一つずつ = one by one."},
    {sfx:"click"}, {dark:.4}, {say:"Bedroom, on. Bathroom, on. Kitchen…"}, {sfx:"thud"}, {dark:1},
    {who:"you", ja:"あっ、また{消|き}えました。「{台所|だいどころ}」を{上|あ}げたら、{落|お}ちたんです。", en:"Oh, it went out again. When I pushed up “kitchen”, it tripped.", n:"ブレーカーが落ちる = the breaker trips. 〜たら = when I did."},
    {who:"op", ja:"それでは、{台所|だいどころ}の{配線|はいせん}か、{台所|だいどころ}で{使|つか}っている{電化製品|でんかせいひん}が{原因|げんいん}ですね。もう{一度|いちど}{同|おな}じようにして、{台所|だいどころ}だけ「{切|きり}」のままにしてください。", en:"Then the cause is the kitchen wiring, or an appliance you use in the kitchen. Please do the same again, but leave only the kitchen off.", n:"〜のままにする = leave it as it is."},
    {sfx:"click"}, {sfx:"click"}, {dark:0},
    {who:"you", ja:"つきました！{台所|だいどころ}{以外|いがい}は、{大丈夫|だいじょうぶ}です。", en:"The lights are on! Everything except the kitchen is fine.", n:"以外 = except."},
    {who:"op", ja:"よかったです。{台所|だいどころ}は、{点検|てんけん}が{終|お}わるまで{使|つか}わないでください。{賃貸|ちんたい}でしたら、{管理会社|かんりがいしゃ}にご{連絡|れんらく}ください。", en:"I'm glad. Please don't use the kitchen circuit until it has been checked. If you're renting, contact the management company.", n:"賃貸 = rented home. 管理会社 = the company that looks after the building."},
    {choice:[
      {en:"Ask about the fridge", steps:[
        {who:"you", ja:"{冷蔵庫|れいぞうこ}も{台所|だいどころ}なんですが、どうしたらいいですか。", en:"The fridge is in the kitchen too. What should I do?"},
        {who:"op", ja:"プラグを{抜|ぬ}いて、{点検|てんけん}をお{待|ま}ちください。{扉|とびら}は、なるべく{開|あ}けないほうがいいです。", en:"Unplug it and wait for the check. It's best to open the door as little as possible.", n:"なるべく = as much as possible. 〜ないほうがいい = better not to."}]},
      {en:"Ask what to do if the whole area is dark", steps:[
        {who:"you", ja:"{近所|きんじょ}も{全部|ぜんぶ}{消|き}えていたら、どうすればいいですか。", en:"If the whole neighborhood is dark, what should I do?"},
        {who:"op", ja:"{地域|ちいき}の{停電|ていでん}ですので、{復旧|ふっきゅう}をお{待|ま}ちください。ホームページで、{停電|ていでん}の{情報|じょうほう}をご{確認|かくにん}いただけます。", en:"That's an area outage, so please wait for power to be restored. You can check outage information on our website.", n:"停電 = power cut. 復旧 = getting back to normal after a breakdown."}]}
    ]},
    {who:"you", ja:"{助|たす}かりました。ありがとうございました。", en:"You really helped me. Thank you very much."},
    {who:"op", ja:"{何|なに}かございましたら、またご{連絡|れんらく}ください。{失礼|しつれい}いたします。", en:"If anything else comes up, please contact us again. Goodbye."},
    {sfx:"hangup"}
  ]
},
{
  id:"water-call", place:"home", start:"phone", icon:"🚰",
  t:"{水漏|みずも}れで{管理会社|かんりがいしゃ}に{電話|でんわ}する", en:"Phone call: water is leaking",
  level:"N3", mins:"4 min",
  intro:"There's a puddle under the kitchen sink and it's growing. You rent, so the first call goes to the management company.",
  tip:"In a rental, call the 管理会社 or the landlord before any plumber. Find your 止水栓 and 元栓 today, while it's dry. Cheap online ads for emergency plumbers can turn into huge bills: the consumer hotline is 188. If you're pressed into signing something on the spot, you may be able to cancel within eight days (クーリング・オフ).",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, kanri:{name:"Management company", voice:"kanri", via:"phone"} },
  steps:[
    {sfx:"water"}, {sfx:"ring"}, {sfx:"pickup"},
    {who:"kanri", ja:"はい、みなとハウス{管理|かんり}です。", en:"Hello, Minato House Management."},
    {who:"you", ja:"{二〇一号室|にーまるいちごうしつ}のマリアです。{台所|だいどころ}の{流|なが}しの{下|した}から、{水|みず}が{漏|も}れているんです。", en:"This is Maria in room 201. Water is leaking from under the kitchen sink.", n:"Room number, name, place, problem: say it in that order. 流し = sink. 漏れる = to leak. Zero in room numbers is often read まる."},
    {who:"kanri", ja:"それは{大変|たいへん}ですね。{水|みず}は、{今|いま}も{出続|でつづ}けていますか。", en:"Oh no, that's trouble. Is the water still coming out now?", n:"〜続ける = keep doing. 出続ける = keep coming out."},
    {who:"you", ja:"はい、どんどん{出|で}ています。", en:"Yes, more and more.", n:"どんどん = steadily, faster and faster. For a slow drip, say ぽたぽた."},
    {who:"kanri", ja:"では、{流|なが}しの{下|した}に、「{止水栓|しすいせん}」はありますか。ハンドルか、ねじのようなものです。", en:"Then is there a “shisuisen” under the sink? It looks like a handle or a screw.", n:"止水栓 = shut-off valve. 止 stop, 水 water, 栓 plug."},
    {setup:1, q:"What happens with the valve?", choice:[
      {en:"It turns", steps:[
        {who:"you", ja:"ありました。どちらに{回|まわ}しますか。", en:"Found it. Which way do I turn it?"},
        {who:"kanri", ja:"{右|みぎ}です。{止|と}まるまで、ゆっくり{回|まわ}してください。", en:"To the right. Turn it slowly until it stops.", n:"Right closes, left opens, as on most taps."},
        {sfx:"click"}, {who:"you", ja:"{水|みず}が{止|と}まりました！", en:"The water has stopped!"}]},
      {en:"It's stuck", steps:[
        {who:"you", ja:"ありましたが、{固|かた}くて{回|まわ}りません。", en:"I found it, but it's stiff and won't turn."},
        {who:"kanri", ja:"{無理|むり}に{回|まわ}さないでください。{玄関|げんかん}の{外|そと}のメーターボックスに、{元栓|もとせん}があります。そちらを{右|みぎ}に{回|まわ}してください。", en:"Please don't force it. There's a main valve in the meter box outside your front door. Turn that one to the right.", n:"無理に = by force. 元栓 = main valve for the whole apartment."},
        {sfx:"click"}, {who:"you", ja:"{元栓|もとせん}を{閉|し}めました。{水|みず}が{止|と}まりました。", en:"I closed the main valve. The water has stopped."},
        {who:"kanri", ja:"{家|いえ}じゅうの{水|みず}が{止|と}まっていますので、しばらくトイレも{使|つか}えません。", en:"All the water in your home is off now, so you can't use the toilet for a while either.", n:"家じゅう = the whole house. じゅう = throughout."}]}
    ]},
    {who:"kanri", ja:"よかったです。{床|ゆか}は{濡|ぬ}れていますか。{下|した}の{階|かい}に{漏|も}れると、{大変|たいへん}なので。", en:"Good. Is the floor wet? It would be serious if it leaked to the floor below."},
    {who:"you", ja:"{少|すこ}し{濡|ぬ}れています。{今|いま}、タオルで{拭|ふ}いています。", en:"It's a little wet. I'm wiping it up with a towel now."},
    {who:"kanri", ja:"ありがとうございます。{写真|しゃしん}も{撮|と}っておいてください。では、{業者|ぎょうしゃ}を{手配|てはい}しますね。", en:"Thank you. Please take some photos too. I'll arrange a plumber, then.", n:"撮っておく = take them now, for later. 業者 = contractor. 手配する = arrange."},
    {who:"you", ja:"{修理代|しゅうりだい}は、{私|わたし}が{払|はら}うんですか。", en:"Will I have to pay for the repair?", n:"Ask before the work starts. 〜代 = the charge for something."},
    {who:"kanri", ja:"{部品|ぶひん}が{古|ふる}くなったのが{原因|げんいん}でしたら、{大家|おおや}さんが{払|はら}います。{使|つか}い{方|かた}が{原因|げんいん}の{場合|ばあい}は、お{客様|きゃくさま}のご{負担|ふたん}になることもあります。", en:"If the cause is an old part, the landlord pays. If the cause is how it was used, the cost may be yours.", n:"原因 = cause. ご負担 = cost you bear."},
    {choice:[
      {en:"Ask about a cheap plumber you saw online", steps:[
        {who:"you", ja:"ネットで{安|やす}い{業者|ぎょうしゃ}を{見|み}つけたんですが、{自分|じぶん}で{頼|たの}んでもいいですか。", en:"I found a cheap company online. May I hire them myself?"},
        {who:"kanri", ja:"いえ、こちらで{手配|てはい}しますので、お{待|ま}ちください。あとから{高|たか}い{料金|りょうきん}を{請求|せいきゅう}されるトラブルが{多|おお}いんです。", en:"No, we'll arrange it, so please wait. There are a lot of cases where people are charged high fees afterwards.", n:"請求される = be billed."}]},
      {en:"Ask what to do until they come", steps:[
        {who:"you", ja:"{業者|ぎょうしゃ}さんが{来|く}るまで、{何|なに}かしておくことはありますか。", en:"Is there anything I should do before the plumber comes?"},
        {who:"kanri", ja:"{流|なが}しの{下|した}の{物|もの}を、{全部|ぜんぶ}{出|だ}しておいていただけると{助|たす}かります。", en:"It would help if you could take everything out from under the sink.", n:"〜ていただけると助かります = a kind way to ask."}]}
    ]},
    {who:"kanri", ja:"{今日|きょう}の{三時|さんじ}から{五時|ごじ}の{間|あいだ}に{伺|うかが}えますが、ご{在宅|ざいたく}ですか。", en:"They can come between three and five today. Will you be at home?", n:"ご在宅 = at home, polite. 伺う = visit, humble."},
    {who:"you", ja:"はい、{家|いえ}にいます。", en:"Yes, I'll be home."},
    {who:"kanri", ja:"では、{伺|うかが}う{前|まえ}に、{業者|ぎょうしゃ}からお{電話|でんわ}します。", en:"Then the plumber will call you before coming."},
    {who:"you", ja:"わかりました。よろしくお{願|ねが}いします。", en:"All right. Thank you."},
    {sfx:"hangup"}
  ]
},
{
  id:"net-call", place:"home", start:"phone", icon:"🛜",
  t:"インターネットの{故障|こしょう}で{電話|でんわ}する", en:"Phone call: the internet is down",
  level:"N3 to N2", mins:"4 min",
  intro:"No internet since last night. First a machine answers, then a person. Know your lamp colors.",
  tip:"Have your customer number (お客様番号) ready and stand near the box while you call. The ONU is the box that turns light from the fiber into internet; the router shares it around the apartment. Lamp names differ by maker. Many companies also take fault reports online, which can be easier than the phone.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, guide:{name:"Recorded voice", voice:"pa", via:"phone"}, op:{name:"Support center", voice:"net", via:"phone"} },
  steps:[
    {sfx:"ring"}, {sfx:"pickup"},
    {who:"guide", ja:"お{電話|でんわ}ありがとうございます。みなと{光|ひかり}です。ご{契約|けいやく}については{一|いち}を、{故障|こしょう}や、つながらない{場合|ばあい}は{二|に}を{押|お}してください。", en:"Thank you for calling Minato Hikari. For your contract, press 1. For faults or connection problems, press 2.", n:"The number comes at the end, so listen for your problem first: 契約 (contract), 料金 (fees), 故障 (fault)."},
    {q:"Which number do you press?", setup:1, choice:[
      {en:"Press 2", steps:[{sfx:"beep"}, {sfx:"hold"},
        {who:"op", ja:"お{待|ま}たせいたしました。サポートセンターでございます。", en:"Thank you for waiting. This is the support center."}]},
      {en:"Press 1", steps:[{sfx:"beep"}, {sfx:"hold"},
        {who:"op", ja:"こちらはご{契約|けいやく}の{窓口|まどぐち}ですが、{故障|こしょう}のお{問|と}い{合|あ}わせでしょうか。{担当|たんとう}におつなぎいたします。", en:"This is the contracts desk. Are you calling about a fault? I'll connect you to the right person.", n:"担当 = the person in charge. おつなぎする = connect your call. No harm done."},
        {sfx:"hold"}]}
    ]},
    {who:"you", ja:"{昨日|きのう}の{夜|よる}から、インターネットがつながらないんですが。", en:"The internet hasn't been working since last night…", n:"つながらない = won't connect. んですが leaves room for them to help."},
    {who:"op", ja:"ご{不便|ふべん}をおかけして、{申|もう}し{訳|わけ}ございません。ご{契約者様|けいやくしゃさま}のお{名前|なまえ}と、お{客様番号|きゃくさまばんごう}をお{願|ねが}いいたします。", en:"I'm very sorry for the trouble. May I have the account holder's name and your customer number?", n:"契約者 = the person whose name is on the contract."},
    {who:"you", ja:"マリアです。お{客様番号|きゃくさまばんごう}は、どこに{書|か}いてありますか。", en:"It's Maria. Where is the customer number written?"},
    {who:"op", ja:"{契約|けいやく}の{書類|しょるい}に{書|か}いてございます。お{電話番号|でんわばんごう}でも、お{調|しら}べできますよ。", en:"It's on your contract papers. I can also look it up by phone number."},
    {who:"you", ja:"じゃあ、この{電話番号|でんわばんごう}でお{願|ねが}いします。", en:"Then this phone number, please."},
    {who:"op", ja:"{確認|かくにん}できました。{壁|かべ}の{近|ちか}くに、ランプがついた{箱|はこ}はありますか。「ONU」と{書|か}いてあります。", en:"I've found you. Is there a box with lamps near the wall? It says “ONU” on it."},
    {who:"you", ja:"はい、あります。ランプが{四|よっ}つ{並|なら}んでいます。", en:"Yes, there is. It has four lamps in a row."},
    {who:"op", ja:"「{光回線|ひかりかいせん}」というランプは、{何色|なにいろ}ですか。", en:"What color is the lamp marked “hikari kaisen”?", n:"光回線 = fiber line. 何色 is なにいろ."},
    {setup:1, q:"What do you see?", choice:[
      {en:"It's green", steps:[
        {who:"you", ja:"{緑|みどり}です。ほかのランプも、{全部|ぜんぶ}ついています。", en:"Green. All the other lamps are on too."}, {set:"green"}]},
      {en:"It's off", steps:[
        {who:"you", ja:"{光回線|ひかりかいせん}のランプだけ、{消|き}えています。", en:"Only the fiber line lamp is off."}]}
    ]},
    {who:"op", ja:"では、{一度|いちど}、{電源|でんげん}を{入|い}れ{直|なお}してみましょう。ONUとルーターのプラグを、{両方|りょうほう}{抜|ぬ}いてください。", en:"Let's try turning the power off and on again. Please pull out both plugs, the ONU and the router.", n:"〜直す = do again. 電源を入れ直す = restart."},
    {sfx:"click"}, {who:"you", ja:"はい、{抜|ぬ}きました。", en:"OK, they're out."},
    {who:"op", ja:"{少|すこ}し{待|ま}ってから、{先|さき}にONUを、そのあとでルーターをつないでください。", en:"Wait a little, then plug in the ONU first, and the router after that.", n:"先に A、そのあとで B = A first, then B."},
    {sfx:"click"}, {sfx:"click"}, {wait:900},
    {if:"green", steps:[
      {sfx:"beep"},
      {who:"you", ja:"あ、つながりました！", en:"Oh, it's working!"},
      {who:"op", ja:"よかったです。{何度|なんど}も{同|おな}じことが{起|お}きるようでしたら、ルーターの{買|か}い{替|か}えもご{検討|けんとう}ください。", en:"I'm glad. If the same thing keeps happening, please consider replacing the router.", n:"買い替え = buying a new one to replace the old. 検討する = consider."}]},
    {unless:"green", steps:[
      {who:"you", ja:"やっぱり、ランプがつきません。", en:"The lamp still won't come on.", n:"やっぱり = as I feared."},
      {who:"op", ja:"{光|ひかり}が{届|とど}いていないようですね。{係|かかり}の{者|もの}が{伺|うかが}って、{点検|てんけん}いたします。{一番|いちばん}{早|はや}くて、あさってですが、{午前|ごぜん}と{午後|ごご}、どちらがよろしいですか。", en:"It seems the light isn't reaching you. One of our staff will visit and check it. The earliest is the day after tomorrow. Morning or afternoon?", n:"届く = reach. 係の者 = our person in charge, humble. 一番早くて = at the earliest."},
      {choice:[
        {en:"Morning", steps:[{who:"you", ja:"{午前|ごぜん}でお{願|ねが}いします。", en:"The morning, please."}]},
        {en:"Afternoon", steps:[{who:"you", ja:"{午後|ごご}でお{願|ねが}いします。", en:"The afternoon, please."}]}]},
      {who:"you", ja:"{点検|てんけん}に、お{金|かね}はかかりますか。", en:"Does the check cost anything?"},
      {who:"op", ja:"{設備|せつび}の{故障|こしょう}でしたら、{無料|むりょう}です。ケーブルを{切|き}ってしまった{場合|ばあい}などは、{有料|ゆうりょう}になることがあります。", en:"If our equipment is at fault, it's free. If, for example, the cable was cut by accident, there may be a charge.", n:"無料 = free, 有料 = charged. The 有 and 無 pair: have and have not."}]},
    {who:"you", ja:"わかりました。ありがとうございました。", en:"I understand. Thank you very much."},
    {who:"op", ja:"お{電話|でんわ}ありがとうございました。{失礼|しつれい}いたします。", en:"Thank you for calling. Goodbye."},
    {sfx:"hangup"}
  ]
},
/* ---------- the ski trip with Kenta ---------- */
{
  id:"hotel-call", place:"home", start:"phone", icon:"🏨",
  t:"{電話|でんわ}でホテルを{予約|よやく}する", en:"Trip 1: phone and book the hotel",
  level:"N4 lines, N3 listening", mins:"4 min",
  intro:"You and Kenta are going to the snow. Book two rooms at Hotel Shirakaba. What you choose here is waiting for you at the front desk.",
  tip:"一泊二食付き means one night with dinner and breakfast, 素泊まり means room only. Ask about the cancellation fee (キャンセル料) before you hang up. Prices are made up. Reading a date aloud: 十五日 is じゅうごにち, but 一日 to 十日 have their own readings.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, hotel:{name:"Hotel Shirakaba", voice:"hotel", via:"phone"} },
  steps:[
    {sfx:"ring"}, {sfx:"pickup"},
    {who:"hotel", ja:"お{電話|でんわ}ありがとうございます。ホテル{白樺|しらかば}でございます。", en:"Thank you for calling. This is Hotel Shirakaba.", n:"白樺 = white birch."},
    {who:"you", ja:"{宿泊|しゅくはく}の{予約|よやく}をお{願|ねが}いしたいんですが。", en:"I'd like to book a stay, please.", n:"宿泊 = staying overnight."},
    {who:"hotel", ja:"かしこまりました。お{日|ひ}にちと、ご{人数|にんずう}をお{願|ねが}いいたします。", en:"Certainly. What date, and for how many people?"},
    {who:"you", ja:"{来月|らいげつ}の{十五日|じゅうごにち}から{一泊|いっぱく}、{大人|おとな}{二人|ふたり}です。", en:"One night from the 15th of next month, two adults.", n:"一泊 いっぱく, 二泊 にはく, 三泊 さんぱく."},
    {who:"hotel", ja:"お{部屋|へや}は、ご{一緒|いっしょ}でよろしいでしょうか。", en:"Would you like to share a room?"},
    {who:"you", ja:"いえ、{友達|ともだち}なので、{一部屋|ひとへや}ずつお{願|ねが}いします。", en:"No, we're friends, so one room each, please.", n:"〜ずつ = each."},
    {who:"hotel", ja:"では、{二部屋|ふたへや}ですね。{和室|わしつ}と{洋室|ようしつ}がございますが、どちらになさいますか。", en:"Two rooms, then. We have Japanese-style and Western-style rooms. Which would you like?", n:"和室 = tatami and futon. 洋室 = beds."},
    {setup:1, q:"Which rooms?", choice:[
      {en:"Tatami rooms", steps:[
        {who:"you", ja:"{和室|わしつ}をお{願|ねが}いします。{布団|ふとん}で{寝|ね}てみたいので。", en:"Japanese-style, please. I'd like to try sleeping on a futon."}, {set:"tatami"}]},
      {en:"Rooms with beds", steps:[
        {who:"you", ja:"{洋室|ようしつ}をお{願|ねが}いします。ベッドのほうが{楽|らく}なので。", en:"Western-style, please. Beds are easier for me."}]}
    ]},
    {who:"hotel", ja:"かしこまりました。お{食事|しょくじ}は、{二食付|にしょくつ}きと、{朝食|ちょうしょく}のみがございます。", en:"Certainly. For meals, we have two meals included, or breakfast only.", n:"のみ = only, formal だけ."},
    {setup:1, q:"Which meals?", choice:[
      {en:"Dinner and breakfast", steps:[
        {who:"you", ja:"{二食付|にしょくつ}きでお{願|ねが}いします。あの、えびアレルギーがあるんですが。", en:"With both meals, please. Um, I have a shrimp allergy."},
        {who:"hotel", ja:"かしこまりました。えびを{使|つか}わないお{料理|りょうり}をご{用意|ようい}いたします。お{一人様|ひとりさま}、{一万四千円|いちまんよんせんえん}でございます。", en:"Understood. We'll prepare dishes without shrimp. That's 14,000 yen per person."}, {set:"dinner"}]},
      {en:"Breakfast only", steps:[
        {who:"you", ja:"{朝食|ちょうしょく}だけでお{願|ねが}いします。{夜|よる}は{外|そと}で{食|た}べます。", en:"Just breakfast, please. We'll eat out at night."},
        {who:"hotel", ja:"かしこまりました。お{一人様|ひとりさま}、{九千円|きゅうせんえん}でございます。", en:"Certainly. That's 9,000 yen per person."}]}
    ]},
    {choice:[
      {en:"Ask about parking", steps:[
        {who:"you", ja:"{車|くるま}で{行|い}くんですが、{駐車場|ちゅうしゃじょう}はありますか。", en:"We're coming by car. Do you have parking?"},
        {who:"hotel", ja:"はい、{無料|むりょう}でございます。{雪道|ゆきみち}になりますので、{冬用|ふゆよう}タイヤでお{越|こ}しください。", en:"Yes, it's free. The roads will be snowy, so please come with winter tires.", n:"お越しください = please come, respectful."}]},
      {en:"Ask about a big bath", steps:[
        {who:"you", ja:"{大|おお}きいお{風呂|ふろ}はありますか。", en:"Do you have a large bath?"},
        {who:"hotel", ja:"{館内|かんない}にはございませんが、{隣|となり}に{日帰|ひがえ}り{温泉|おんせん}がございます。ご{宿泊|しゅくはく}のお{客様|きゃくさま}は、{割引|わりびき}になります。", en:"Not in the building, but there's a day-use hot spring next door. Our guests get a discount.", n:"館内 = in the building. 日帰り温泉 = a hot spring you visit without staying."}]}
    ]},
    {who:"you", ja:"キャンセルは、いつまで{無料|むりょう}ですか。", en:"Until when can I cancel for free?"},
    {who:"hotel", ja:"{三日前|みっかまえ}まででございます。{二日前|ふつかまえ}からは、キャンセル{料|りょう}をいただいております。", en:"Up to three days before. From two days before, we charge a cancellation fee."},
    {who:"hotel", ja:"では、お{名前|なまえ}と、ご{到着|とうちゃく}のお{時間|じかん}をお{願|ねが}いいたします。チェックインは、{十五時|じゅうごじ}からでございます。", en:"May I have your name and arrival time? Check-in starts at 15:00.", n:"ご到着 = your arrival."},
    {who:"you", ja:"マリアです。{五時|ごじ}ごろ{着|つ}く{予定|よてい}です。", en:"It's Maria. We plan to arrive around five.", n:"〜予定です = the plan is."},
    {who:"hotel", ja:"マリア{様|さま}、{十七時|じゅうしちじ}ごろですね。{遅|おく}れる{場合|ばあい}は、お{電話|でんわ}ください。", en:"Maria, around 17:00. If you're going to be late, please call us."},
    {who:"you", ja:"はい。よろしくお{願|ねが}いします。{失礼|しつれい}します。", en:"I will. Thank you. Goodbye."},
    {who:"hotel", ja:"お{待|ま}ちしております。{失礼|しつれい}いたします。", en:"We look forward to seeing you. Goodbye."},
    {sfx:"hangup"}
  ]
},
{
  id:"trip-drive", place:"trip", start:"tripDoor", icon:"🚙", arrive:"gonDoor",
  t:"ケンタの{車|くるま}で{雪山|ゆきやま}へ", en:"Trip 2: talk in the car with Kenta",
  level:"N4 to N3, casual speech", mins:"3 to 8 min",
  intro:"Two and a half hours in the passenger seat. Pick any topic, in any order. When you've had enough, the mountain appears.",
  tip:"Offering to share gas and tolls is good manners, and a first いいよ is often just politeness, so offer twice. 割り勘 = splitting the bill. This is casual speech, for friends.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, kenta:{name:"Kenta", voice:"kenta", npc:"kenta"} },
  steps:[
    {put:"kenta", to:"drvKen"}, {put:"you", to:"drvYou"}, {grip:"kenta"}, {sfx:"thud"},
    {who:"kenta", ja:"おはよう！{荷物|にもつ}、{全部|ぜんぶ}{乗|の}った？", en:"Morning! Is all your stuff in?"},
    {who:"you", ja:"うん、{乗|の}った。{運転|うんてん}してくれて、ありがとうね。", en:"Yep, it's in. Thanks for driving.", n:"〜てくれて、ありがとう = thanks for doing that for me."},
    {who:"kenta", ja:"いいの、いいの。シートベルトした？じゃあ、{出発|しゅっぱつ}！", en:"No problem at all. Seat belt on? Right, off we go!", n:"Belts are required for every seat, front and back."},
    {who:"you", ja:"{山|やま}まで、どのぐらいかかる？", en:"How long does it take to the mountain?"},
    {who:"kenta", ja:"{高速|こうそく}で{二時間半|にじかんはん}ぐらいかな。{途中|とちゅう}で{休憩|きゅうけい}しよう。", en:"About two and a half hours on the expressway, I think. Let's take a break on the way.", n:"高速 = short for 高速道路. 途中で = on the way."},
    {q:"What do you talk about?", hub:[
      {en:"Music", steps:[
        {who:"you", ja:"{何|なに}か{音楽|おんがく}かけてもいい？", en:"Can I put some music on?", n:"音楽をかける = play music."},
        {who:"kenta", ja:"どうぞ。{助手席|じょしゅせき}の{人|ひと}がDJだからね。", en:"Go ahead. Whoever's in the passenger seat is the DJ.", n:"助手席 = passenger seat, literally the assistant's seat."},
        {who:"you", ja:"じゃあ、{日本|にほん}の{冬|ふゆ}の{歌|うた}、{教|おし}えて。", en:"Then teach me a Japanese winter song."},
        {who:"kenta", ja:"{冬|ふゆ}といえば、やっぱり{失恋|しつれん}ソングだね。", en:"Winter means heartbreak songs, of course.", n:"A といえば B = speaking of A, B. 失恋 = lost love."},
        {who:"you", ja:"なんで{冬|ふゆ}は、みんなふられるの？", en:"Why does everybody get dumped in winter?", n:"ふられる = be dumped."},
        {who:"kenta", ja:"{寒|さむ}いほうが、{歌詞|かし}が{心|こころ}にしみるんだよ。", en:"The lyrics sink into your heart better when it's cold.", n:"心にしみる = sink into your heart."}]},
      {en:"Getting a license", steps:[
        {who:"you", ja:"ケンタは、いつ{免許|めんきょ}{取|と}ったの？", en:"When did you get your license?"},
        {who:"kenta", ja:"{大学|だいがく}の{夏休|なつやす}み。{合宿|がっしゅく}で、{二週間|にしゅうかん}、{毎日|まいにち}{運転|うんてん}したよ。", en:"In the summer break at university. I went to a driving camp and drove every day for two weeks.", n:"合宿免許 = you stay at a driving school until you're done. Often cheaper than going from home."},
        {who:"you", ja:"{泊|と}まりで？{楽|たの}しそう！", en:"You stayed there? Sounds fun!"},
        {who:"kenta", ja:"{夜|よる}は{何|なに}もすることがなくてさ、みんなで{花火|はなび}したよ。", en:"There was nothing to do at night, so we all did fireworks.", n:"〜てさ = and, you know. Casual filler."},
        {who:"you", ja:"{私|わたし}も、{国|くに}の{免許|めんきょ}を{日本|にほん}のに{切|き}り{替|か}えたいんだ。", en:"I want to switch my license from home to a Japanese one, too.", n:"切り替える = switch. The process is called 外免切替 (がいめんきりかえ)."},
        {who:"kenta", ja:"{早|はや}めに{予約|よやく}したほうがいいよ。{混|こ}んでるらしいから。", en:"You'd better book early. I hear it's crowded.", n:"らしい = I hear."}]},
      {en:"You need the toilet", steps:[
        {who:"you", ja:"ごめん、トイレに{行|い}きたくなってきた…。", en:"Sorry, I'm starting to need the toilet…", n:"〜くなってきた = starting to."},
        {who:"kenta", ja:"{大丈夫|だいじょうぶ}。{次|つぎ}のサービスエリアまで、あと{五|ご}キロだから。", en:"It's OK. Only five kilometers to the next service area.", n:"サービスエリア (SA) = big expressway rest stop."},
        {who:"you", ja:"{五|ご}キロか…。{頑張|がんば}る。", en:"Five kilometers… I'll hold on."},
        {who:"kenta", ja:"ついでに、{何|なに}か{食|た}べよう。あそこの{肉|にく}まん、{有名|ゆうめい}なんだ。", en:"Let's eat something while we're there. Their pork buns are famous.", n:"ついでに = while we're at it."},
        {who:"you", ja:"いいね。でも、トイレが{先|さき}ね！", en:"Nice. But toilet first!"}]},
      {en:"Sharing the costs", steps:[
        {who:"you", ja:"ガソリン{代|だい}と{高速代|こうそくだい}、{半分|はんぶん}{払|はら}うよ。", en:"I'll pay half the gas and tolls."},
        {who:"kenta", ja:"いいよ、いいよ。{気|き}にしないで。", en:"No, no. Don't worry about it."},
        {who:"you", ja:"だめだめ。ちゃんと{割|わ}り{勘|かん}にしよう。", en:"No way. Let's split it properly.", n:"割り勘 = splitting the bill. ちゃんと = properly."},
        {who:"kenta", ja:"じゃあ、{高速代|こうそくだい}だけもらおうかな。ありがとう。", en:"Then maybe I'll just take the toll money. Thanks."},
        {who:"you", ja:"{帰|かえ}りのコーヒーも、{私|わたし}がおごるね。", en:"And the coffee on the way back is on me.", n:"おごる = treat someone."}]},
      {en:"Driving on snow", steps:[
        {who:"you", ja:"{雪道|ゆきみち}の{運転|うんてん}、{怖|こわ}くない？", en:"Isn't it scary, driving on snow?"},
        {who:"kenta", ja:"ゆっくり{走|はし}れば{大丈夫|だいじょうぶ}。{急|きゅう}ブレーキだけは、{絶対|ぜったい}だめ。", en:"It's fine if you go slowly. The one thing you never do is brake hard.", n:"急〜 = sudden. 急ブレーキ, 急ハンドル."},
        {who:"you", ja:"タイヤは、{冬用|ふゆよう}？", en:"Are these winter tires?"},
        {who:"kenta", ja:"もちろん。{先週|せんしゅう}、{替|か}えたばっかり。", en:"Of course. I changed them just last week.", n:"〜たばっかり = just did. ばかり, said casually."}]},
      {en:"You're sleepy", steps:[
        {who:"you", ja:"ちょっと{眠|ねむ}くなってきた。{寝|ね}てもいい？", en:"I'm getting a bit sleepy. Can I nap?"},
        {who:"kenta", ja:"えー、{助手席|じょしゅせき}で{寝|ね}るの？", en:"What, you're going to sleep in the passenger seat?"},
        {who:"you", ja:"{五分|ごふん}だけ！", en:"Only five minutes!"},
        {who:"kenta", ja:"いいよ。その{代|か}わり、{起|お}きたら{面白|おもしろ}い{話|はなし}してね。", en:"Fine. But in return, tell me a funny story when you wake up.", n:"その代わり = in return."}]}
    ], out:{en:"Look, the mountain!", steps:[
        {who:"you", ja:"あ、{見|み}て！{雪山|ゆきやま}が{見|み}えてきた！", en:"Oh, look! I can see the snowy mountain!", n:"見えてきた = has come into view."},
        {who:"kenta", ja:"おお、{真|ま}っ{白|しろ}！もうすぐ{着|つ}くよ。", en:"Wow, pure white! We're nearly there."},
        {who:"you", ja:"{運転|うんてん}、お{疲|つか}れさま！", en:"Thanks for all the driving!", n:"The set phrase when someone has finished driving you."}]}}
  ]
},
{
  id:"trip-gondola", place:"gondola", start:"gonDoor", icon:"🚡",
  t:"ゴンドラの{中|なか}でしゃべる", en:"Trip 3: talk in the gondola",
  level:"N4 to N3, casual speech", mins:"3 to 7 min",
  intro:"Ten minutes in a small glass box, high above the trees. Good for talking. Less good if you hate heights.",
  tip:"大丈夫です can mean yes or no, so watch the face and the hands. 結構です works the same way. A clear answer is はい、お願いします or いえ、いりません.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, kenta:{name:"Kenta", voice:"kenta", npc:"kenta"} },
  steps:[
    {put:"kenta", to:"gonKen"}, {put:"you", to:"gonYou"}, {sfx:"thud"},
    {who:"kenta", ja:"{上|うえ}まで、{十分|じゅっぷん}ぐらいだって。", en:"They say it's about ten minutes to the top.", n:"〜だって = I heard, it says."},
    {who:"you", ja:"うわあ、{高|たか}い…。もう{車|くるま}があんなに{小|ちい}さい。", en:"Wow, it's high… The cars look so small already."},
    {q:"What do you talk about?", hub:[
      {en:"You're scared of heights", steps:[
        {who:"you", ja:"{実|じつ}は、{高|たか}い{所|ところ}がちょっと{苦手|にがて}なんだ。", en:"Actually, I'm not great with heights.", n:"苦手 = not good with. Softer than 嫌い."},
        {who:"kenta", ja:"え、{先|さき}に{言|い}ってよ！{大丈夫|だいじょうぶ}？", en:"What, tell me that earlier! Are you OK?"},
        {who:"you", ja:"しゃべってれば{平気|へいき}。{何|なに}か{話|はな}して！", en:"I'm fine as long as we keep talking. Say something!", n:"平気 = fine, not bothered."},
        {who:"kenta", ja:"じゃあ、しりとりしよう。「ゆき」！", en:"OK, let's play shiritori. “Yuki”!", n:"しりとり = each word starts with the last sound of the one before. End on ん and you lose."},
        {who:"you", ja:"「き」…「きのこ」！", en:"“Ki”… “kinoko”!"},
        {who:"kenta", ja:"「こわい」！", en:"“Kowai”!", n:"Normally only nouns count. He's teasing."},
        {who:"you", ja:"やめて！", en:"Stop it!"}]},
      {en:"Skiing or snowboarding", steps:[
        {who:"you", ja:"ケンタは、スキーとスノボ、どっち{派|は}？", en:"Are you a ski person or a snowboard person?", n:"どっち派 = which camp are you in? Works for cats and dogs, coffee and tea."},
        {who:"kenta", ja:"スノボ。でも、{最初|さいしょ}の{三日|みっか}は、{転|ころ}んでばっかりだった。", en:"Snowboard. But the first three days I did nothing but fall.", n:"〜てばっかり = nothing but."},
        {who:"you", ja:"{私|わたし}は{初|はじ}めてだから、スキーにした。", en:"It's my first time, so I went with skis."},
        {who:"kenta", ja:"じゃあ、{初級|しょきゅう}コースから{行|い}こう。{止|と}まり{方|かた}だけ、{先|さき}に{覚|おぼ}えてね。", en:"Then let's start on the beginner slope. Just learn how to stop first.", n:"初級 = beginner, 中級 = intermediate, 上級 = advanced."},
        {who:"you", ja:"{止|と}まれなかったら、どうするの？", en:"What do I do if I can't stop?"},
        {who:"kenta", ja:"{自分|じぶん}で{転|ころ}ぶ。それが{一番|いちばん}{安全|あんぜん}。", en:"Fall over on purpose. That's the safest."}]},
      {en:"His job", steps:[
        {who:"you", ja:"{新|あたら}しい{仕事|しごと}、どう？", en:"How's the new job?"},
        {who:"kenta", ja:"{仕事|しごと}は{好|す}きなんだけど、{会議|かいぎ}が{長|なが}くてさ。", en:"I like the work, but the meetings are so long."},
        {who:"you", ja:"{何|なに}を{話|はな}すの？", en:"What do you talk about?"},
        {who:"kenta", ja:"{次|つぎ}の{会議|かいぎ}の{日|ひ}を{決|き}める。", en:"We decide the date of the next meeting."},
        {who:"you", ja:"それ、{本当|ほんとう}に{必要|ひつよう}？", en:"Is that really necessary?"},
        {who:"kenta", ja:"{誰|だれ}も{言|い}えないんだよ、それが。", en:"That's the thing nobody can say.", n:"それが at the end = that's exactly the problem."}]},
      {en:"Surprises in Japan", steps:[
        {who:"kenta", ja:"{日本|にほん}に{来|き}て、{一番|いちばん}びっくりしたことって、{何|なに}？", en:"What surprised you most when you came to Japan?"},
        {who:"you", ja:"{財布|さいふ}を{落|お}としたのに、{戻|もど}ってきたこと。", en:"I dropped my wallet, and it came back.", n:"のに = even though."},
        {who:"kenta", ja:"おお、{中身|なかみ}も？", en:"Oh, with everything in it?"},
        {who:"you", ja:"{全部|ぜんぶ}そのまま。{交番|こうばん}の{人|ひと}も、すごく{親切|しんせつ}だった。", en:"Everything, just as it was. The officer was really kind, too."},
        {who:"kenta", ja:"じゃあ、{困|こま}ったことは？", en:"And something that gave you trouble?"},
        {who:"you", ja:"「{大丈夫|だいじょうぶ}です」が、「はい」なのか「いいえ」なのか、わからない！", en:"I can't tell if “daijōbu desu” means yes or no!", n:"〜のか〜のか = whether A or B."},
        {who:"kenta", ja:"ごめん、{日本人|にほんじん}も、ときどきわからない。", en:"Sorry, Japanese people don't always know either."}]},
      {en:"A photo for your family", steps:[
        {who:"you", ja:"こういう{景色|けしき}、{国|くに}の{家族|かぞく}にも{見|み}せたいなあ。", en:"I'd love to show a view like this to my family back home."},
        {who:"kenta", ja:"じゃあ、{写真|しゃしん}{撮|と}って{送|おく}ろうよ。はい、チーズ！", en:"Then let's take a photo and send it. Say cheese!"},
        {who:"you", ja:"ちゃんと、{山|やま}も{入|い}れてね。", en:"Make sure you get the mountain in too."},
        {who:"kenta", ja:"あ、{指|ゆび}が{入|はい}った。", en:"Oh, my finger's in it.", n:"入れる = put in. 入る = be in, go in. A classic pair."},
        {who:"you", ja:"もう{一回|いっかい}！", en:"One more time!"}]}
    ], out:{en:"You're almost at the top", steps:[
        {who:"kenta", ja:"そろそろ{着|つ}くよ。{忘|わす}れ{物|もの}ない？", en:"We're almost there. Got everything?", n:"忘れ物 = something left behind."},
        {who:"you", ja:"{手袋|てぶくろ}、{帽子|ぼうし}、スマホ。うん、{全部|ぜんぶ}ある。", en:"Gloves, hat, phone. Yep, all here."},
        {who:"kenta", ja:"{降|お}りるとき、{足元|あしもと}に{気|き}をつけて。", en:"Watch your step when you get off."},
        {who:"you", ja:"じゃあ、お{先|さき}にどうぞ。", en:"After you, then."},
        {who:"kenta", ja:"{怖|こわ}いだけでしょ！", en:"You're just scared!"}]}}
  ]
},
{
  id:"hotel-in", place:"hotel", start:"hotDoor", icon:"🛎️",
  t:"ホテルにチェックインする", en:"Trip 4: check in at the hotel",
  level:"N4 lines, N3 listening", mins:"4 min",
  intro:"Tired legs, wet gloves, one front desk. If you made the phone booking, they remember which rooms and meals you asked for.",
  tip:"By law, foreign guests with no address in Japan show their passport and the hotel keeps a copy. If you live in Japan, you write your Japanese address. Some hotels ask anyway: 日本に住所があります is the sentence you need.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, hotel:{name:"Front desk", voice:"hotel", npc:"hotel"} },
  steps:[
    {sfx:"door"}, {go:"you", to:"hotDesk"},
    {who:"hotel", ja:"いらっしゃいませ。ようこそお{越|こ}しくださいました。", en:"Welcome. Thank you for coming.", act:"bow", n:"お越しくださる = come, respectful."},
    {who:"you", ja:"{予約|よやく}しているマリアです。", en:"I have a reservation. My name is Maria.", n:"予約している + name. That's all you need."},
    {who:"hotel", ja:"マリア{様|さま}、お{待|ま}ちしておりました。こちらに、お{名前|なまえ}と、ご{住所|じゅうしょ}と、お{電話番号|でんわばんごう}をお{願|ねが}いいたします。", en:"We've been expecting you. Please write your name, address and phone number here."},
    {prop:"form", at:"hotTop"},
    {who:"you", ja:"{日本|にほん}の{住所|じゅうしょ}でいいですか。", en:"Is my Japanese address all right?"},
    {who:"hotel", ja:"はい、{結構|けっこう}です。{海外|かいがい}にお{住|す}まいの{方|かた}には、パスポートをお{願|ねが}いしております。", en:"Yes, that's fine. We ask guests who live overseas for their passport.", n:"Here 結構です means “that's fine”. As an answer to an offer, it means “no, thank you”."},
    {wait:900}, {who:"you", ja:"{書|か}きました。これでいいですか。", en:"I've filled it in. Is this all right?"},
    {prop:"form", at:"gone"},
    {if:"hotel-call.tatami", steps:[{who:"hotel", ja:"ありがとうございます。{和室|わしつ}を{二部屋|ふたへや}、ご{用意|ようい}しております。お{布団|ふとん}は、{夜|よる}、{係|かかり}の{者|もの}が{敷|し}きに{伺|うかが}います。", en:"Thank you. We have two Japanese-style rooms ready. Our staff will come to lay out the futon in the evening.", n:"布団を敷く = lay out a futon."}]},
    {unless:"hotel-call.tatami", steps:[{who:"hotel", ja:"ありがとうございます。{洋室|ようしつ}を{二部屋|ふたへや}、ご{用意|ようい}しております。", en:"Thank you. We have two Western-style rooms ready."}]},
    {if:"hotel-call.dinner", steps:[
      {who:"hotel", ja:"ご{夕食|ゆうしょく}は、{十八時|じゅうはちじ}と{十九時半|じゅうくじはん}、どちらになさいますか。えびは{使|つか}わないよう、{料理長|りょうりちょう}に{伝|つた}えてあります。", en:"Would you like dinner at 18:00 or 19:30? We've told the chef not to use shrimp.", n:"料理長 = head chef. 伝えてある = it has been passed on."},
      {choice:[
        {en:"Six o'clock", steps:[{who:"you", ja:"{六時|ろくじ}でお{願|ねが}いします。お{腹|なか}がすきました。", en:"Six, please. I'm hungry."}]},
        {en:"Seven thirty", steps:[{who:"you", ja:"{七時半|しちじはん}でお{願|ねが}いします。{先|さき}に{温泉|おんせん}に{行|い}きたいので。", en:"Seven thirty, please. We want to go to the hot spring first."}]}]}]},
    {who:"hotel", ja:"ご{朝食|ちょうしょく}は、{七時|しちじ}から{九時|くじ}まで、{一階|いっかい}のレストランでございます。", en:"Breakfast is from seven to nine in the restaurant on the first floor.", n:"一階 is the ground floor in Japan."},
    {choice:[
      {en:"Ask about drying your ski clothes", steps:[
        {who:"you", ja:"スキーウェアを{乾|かわ}かす{所|ところ}はありますか。", en:"Is there somewhere to dry our ski clothes?", n:"乾かす = dry something. 乾く = get dry."},
        {who:"hotel", ja:"{一階|いっかい}に、{乾燥室|かんそうしつ}がございます。{朝|あさ}までには{乾|かわ}きますよ。", en:"There's a drying room on the first floor. They'll be dry by morning.", act:"point"}]},
      {en:"Ask them to keep your bags tomorrow", steps:[
        {who:"you", ja:"{明日|あした}、チェックアウトのあと、{荷物|にもつ}を{預|あず}かってもらえますか。", en:"Could you keep our bags after we check out tomorrow?", n:"預かる = look after something for someone. 預ける = leave it with them."},
        {who:"hotel", ja:"もちろんです。お{帰|かえ}りまで、こちらでお{預|あず}かりいたします。", en:"Of course. We'll keep them here until you leave.", act:"nod"}]}
    ]},
    {who:"you", ja:"{隣|となり}に{温泉|おんせん}があると{聞|き}いたんですが。", en:"I heard there's a hot spring next door."},
    {who:"hotel", ja:"はい、「{雪|ゆき}の{湯|ゆ}」でございます。こちらの{割引券|わりびきけん}をお{使|つか}いください。", en:"Yes, it's called Yuki no Yu. Please use this discount ticket.", n:"湯 = hot water, and the sign for a bath. 割引券 = discount ticket."},
    {prop:"slip", at:"you"},
    {who:"hotel", ja:"では、お{部屋|へや}は{三階|さんがい}、{三〇五号室|さんまるごごうしつ}と{三〇六号室|さんまるろくごうしつ}です。こちらが{鍵|かぎ}でございます。", en:"Your rooms are on the third floor, 305 and 306. Here are your keys."},
    {prop:"slip", at:"gone"}, {prop:"key", at:"you"},
    {q:"How is the room?", setup:1, choice:[
      {en:"The heater won't come on", steps:[
        {go:"you", to:"hotDoor"}, {say:"Ten minutes later. The room is freezing."}, {go:"you", to:"hotDesk"},
        {who:"you", ja:"すみません、{部屋|へや}の{暖房|だんぼう}がつかないんですが。", en:"Excuse me, the heating in my room won't come on.", n:"暖房 = heating, 冷房 = cooling. つかない = doesn't come on."},
        {who:"hotel", ja:"{申|もう}し{訳|わけ}ございません。すぐに{確認|かくにん}いたします。{別|べつ}のお{部屋|へや}に{替|か}えることもできますが、いかがなさいますか。", en:"I'm very sorry. We'll check it right away. We could also move you to another room. What would you like to do?", act:"bow"},
        {choice:[
          {en:"Change rooms", steps:[{who:"you", ja:"{部屋|へや}を{替|か}えていただけますか。", en:"Could you change my room, please?"}]},
          {en:"Have it checked", steps:[{who:"you", ja:"じゃあ、{見|み}てもらえますか。{温泉|おんせん}に{行|い}っているので。", en:"Could you have a look, then? I'll be at the hot spring."}]}]},
        {who:"hotel", ja:"かしこまりました。ご{迷惑|めいわく}をおかけいたします。", en:"Certainly. I'm sorry for the trouble.", act:"bow"}]},
      {en:"The room is perfect", steps:[
        {who:"you", ja:"ありがとうございます。お{世話|せわ}になります。", en:"Thank you. We're in your care.", n:"お世話になります = a warm thing to say when you arrive somewhere to stay."},
        {who:"hotel", ja:"ごゆっくりお{過|す}ごしください。", en:"Please enjoy your stay.", act:"bow"}]}
    ]},
    {prop:"key", at:"gone"}, {go:"you", to:"hotDoor"}
  ]
},
{
  id:"onsen", place:"onsen", start:"onsDoor", icon:"♨️",
  t:"{初|はじ}めて{温泉|おんせん}に{入|はい}る", en:"Trip 5: your first onsen",
  level:"N4 to N3", mins:"6 min",
  intro:"Everyone else seems to know the rules. Kenta helps up to the curtain. After that it's you, a small towel, and a very kind regular.",
  tip:"The order: shoes off, tickets, the curtain with your 湯 (女 or 男), everything off in the changing room, wash, then soak. Towel and hair stay out of the water, no swimsuits, no phones. Dry yourself before you go back to the changing room. Tattoo rules differ: some places say no, some let you cover it, some have private baths (貸切風呂). Ask first. Go easy on the heat and on alcohol, and drink water.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, kenta:{name:"Kenta", voice:"kenta", npc:"kenta"}, ban:{name:"Reception", voice:"bandai", npc:"ban"}, obaa:{name:"A regular", voice:"obaa", npc:"obaa"} },
  steps:[
    {put:"kenta", to:"onsKen"}, {go:"you", to:"onsShoes"},
    {who:"kenta", ja:"{靴|くつ}はここで{脱|ぬ}いで、この{箱|はこ}に{入|い}れるんだよ。", en:"You take your shoes off here and put them in this box.", act:"point", n:"脱ぐ = take off. 下駄箱 (げたばこ) = shoe locker."},
    {who:"you", ja:"わかった。{温泉|おんせん}、{初|はじ}めてだから{緊張|きんちょう}する…。", en:"OK. It's my first onsen, so I'm nervous…", n:"緊張する = be nervous."},
    {who:"kenta", ja:"{大丈夫|だいじょうぶ}。{困|こま}ったら、{周|まわ}りの{人|ひと}のまねをすればいいよ。", en:"You'll be fine. If you're stuck, just copy the people around you.", n:"まねをする = imitate."},
    {go:"you", to:"onsDesk"},
    {who:"ban", ja:"いらっしゃいませ。{日帰|ひがえ}り{入浴|にゅうよく}ですか。", en:"Welcome. Are you here for a day-use bath?", act:"bow"},
    {who:"you", ja:"はい、{大人|おとな}{二人|ふたり}です。{割引券|わりびきけん}もあります。", en:"Yes, two adults. We have a discount ticket, too."}, {prop:"slip", at:"onsTop"},
    {who:"ban", ja:"ありがとうございます。お{二人|ふたり}で{千六百円|せんろっぴゃくえん}です。タオルはお{持|も}ちですか。", en:"Thank you. That's 1,600 yen for two. Do you have towels?"},
    {choice:[
      {en:"Rent towels", steps:[
        {who:"you", ja:"いえ、ありません。{借|か}りられますか。", en:"No, I don't. Can I rent some?"},
        {who:"ban", ja:"はい、{大|おお}きいタオルと{小|ちい}さいタオルのセットで、{三百円|さんびゃくえん}です。", en:"Yes, a set of a big towel and a small one is 300 yen."}]},
      {en:"You brought your own", steps:[
        {who:"you", ja:"はい、{持|も}ってきました。", en:"Yes, I brought mine."},
        {who:"ban", ja:"では、お{風呂|ふろ}には、{小|ちい}さいタオルだけお{持|も}ちください。", en:"Then please take only the small towel into the bath area.", n:"The big towel waits in the changing room."}]}
    ]},
    {setup:1, q:"Anything to mention?", choice:[
      {en:"You have a small tattoo", steps:[
        {who:"you", ja:"あの、{腕|うで}に{小|ちい}さいタトゥーがあるんですが、{大丈夫|だいじょうぶ}ですか。", en:"Um, I have a small tattoo on my arm. Is that all right?", n:"Asking first saves everyone an awkward moment."},
        {rand:[
          [{who:"ban", ja:"そのぐらいでしたら、このシールで{隠|かく}していただければ、{大丈夫|だいじょうぶ}ですよ。", en:"If it's only that size, it's fine as long as you cover it with this sticker.", act:"nod", n:"隠す = hide, cover."},
           {who:"you", ja:"よかった。{一枚|いちまい}ください。", en:"That's a relief. One, please."}],
          [{who:"ban", ja:"{申|もう}し{訳|わけ}ございません。{大浴場|だいよくじょう}は、ご{遠慮|えんりょ}いただいております。{貸切風呂|かしきりぶろ}でしたら、ご{利用|りよう}いただけますが。", en:"I'm sorry, we ask guests with tattoos not to use the main bath. You could use the private bath, though.", act:"bow", n:"ご遠慮いただいております = a polite no. 貸切風呂 = a bath you book just for yourself."},
           {who:"you", ja:"{貸切風呂|かしきりぶろ}は、いくらですか。", en:"How much is the private bath?"},
           {who:"ban", ja:"{五十分|ごじゅっぷん}で、{二千円|にせんえん}です。", en:"It's 2,000 yen for fifty minutes."},
           {who:"you", ja:"じゃあ、お{願|ねが}いします。", en:"I'll take that, then."}, {set:"private"}]]}]},
      {en:"No, nothing", steps:[]}
    ]},
    {unless:"private", steps:[
      {who:"ban", ja:"{女湯|おんなゆ}は{赤|あか}いのれん、{男湯|おとこゆ}は{青|あお}いのれんです。どうぞ、ごゆっくり。", en:"The women's bath has the red curtain, the men's has the blue one. Please take your time.", act:"point", n:"のれん = the cloth curtain at the entrance. Some places swap the two baths, so read the kanji: 女 or 男."},
      {who:"kenta", ja:"じゃあ、{一時間後|いちじかんご}に、ここで{待|ま}ち{合|あ}わせね。", en:"OK, let's meet here in an hour.", n:"待ち合わせ = meeting up at a set time and place."},
      {who:"you", ja:"うん、またあとで。", en:"Yep, see you later."},
      {go:"you", to:"onsNoren"}, {say:"In the changing room, everything goes into a basket. Only the small towel comes with you."},
      {put:"you", to:"onsWash"}, {sfx:"water"},
      {who:"obaa", ja:"あら、{温泉|おんせん}は{初|はじ}めて？", en:"Oh, is this your first onsen?"},
      {who:"you", ja:"はい。{先|さき}に、{体|からだ}を{洗|あら}うんですよね。", en:"Yes. You wash first, right?", n:"んですよね = checking something you think you know."},
      {who:"obaa", ja:"そうよ。きれいに{洗|あら}ってから、お{湯|ゆ}に{入|はい}るの。{髪|かみ}は、お{湯|ゆ}につかないように、{結|むす}んでおくといいわよ。", en:"That's right. You wash well, then get in. It's good to tie your hair up so it doesn't touch the water.", n:"結ぶ = tie. ように = so that."},
      {who:"you", ja:"このシャンプーは、{使|つか}ってもいいんですか。", en:"Is it all right to use this shampoo?"},
      {who:"obaa", ja:"ええ、みんな{使|つか}っていいのよ。{最後|さいご}に、いすと{桶|おけ}を{流|なが}しておいてね。", en:"Yes, everyone can use it. Rinse the stool and the bucket when you finish.", n:"桶 = wash bucket. 流す = rinse, wash away."},
      {who:"you", ja:"はい。タオルは、どうすればいいですか。", en:"All right. What do I do with the towel?"},
      {who:"obaa", ja:"お{湯|ゆ}に{入|い}れちゃだめよ。{頭|あたま}の{上|うえ}に、のせておきなさい。", en:"Don't let it go in the water. Put it on top of your head.", n:"〜ちゃだめ = casual “you mustn't”. 〜なさい = a firm but kindly instruction."},
      {put:"you", to:"onsBath"}, {prop:"towel", at:"onsHead"}, {sfx:"water"},
      {who:"you", ja:"はあ…。{気持|きも}ちいい！", en:"Ahh… This feels amazing!"},
      {who:"obaa", ja:"ふふ。こういうときは、「{極楽|ごくらく}、{極楽|ごくらく}」って{言|い}うのよ。", en:"Hee hee. At times like this, we say “gokuraku, gokuraku”.", n:"極楽 = paradise. An old-fashioned, funny thing to sigh in a bath."},
      {who:"you", ja:"{極楽|ごくらく}、{極楽|ごくらく}！", en:"Gokuraku, gokuraku!"},
      {choice:[
        {en:"Ask if she comes often", steps:[
          {who:"you", ja:"ここには、よくいらっしゃるんですか。", en:"Do you come here often?"},
          {who:"obaa", ja:"{毎日|まいにち}よ。もう{四十年|よんじゅうねん}になるわね。", en:"Every day. It's been forty years now."},
          {who:"you", ja:"{四十年|よんじゅうねん}！だから、お{元気|げんき}なんですね。", en:"Forty years! So that's why you're so well."},
          {who:"obaa", ja:"まあ、お{上手|じょうず}ね。", en:"Oh, you flatterer.", n:"お上手 here = you're good at compliments."}]},
        {en:"Ask about the outdoor bath", steps:[
          {who:"you", ja:"{外|そと}にも、お{風呂|ふろ}がありますか。", en:"Is there a bath outside too?"},
          {who:"obaa", ja:"あのドアの{向|む}こうに、{露天風呂|ろてんぶろ}があるわよ。{雪|ゆき}を{見|み}ながら{入|はい}れるの。", en:"There's an open-air bath beyond that door. You can soak while you watch the snow.", n:"露天風呂 = open-air bath."},
          {who:"you", ja:"すてきですね。あとで{行|い}ってみます。", en:"How lovely. I'll go and try it later."}]}
      ]},
      {who:"you", ja:"ちょっと、のぼせてきました…。", en:"I'm getting a bit dizzy from the heat…", n:"のぼせる = feel dizzy from staying in hot water too long."},
      {who:"obaa", ja:"{無理|むり}しないで、もう{上|あ}がりなさい。お{水|みず}も{飲|の}むのよ。", en:"Don't push yourself, get out now. And drink some water.", n:"お風呂から上がる = get out of the bath."},
      {who:"you", ja:"はい。いろいろ{教|おし}えてくださって、ありがとうございました。お{先|さき}に{失礼|しつれい}します。", en:"I will. Thank you for teaching me so much. Excuse me for leaving first."},
      {who:"obaa", ja:"{出|で}る{前|まえ}に、{体|からだ}を{拭|ふ}いてね。{床|ゆか}が{濡|ぬ}れるから。", en:"Dry yourself before you go out. The floor gets wet otherwise."}]},
    {if:"private", steps:[
      {who:"ban", ja:"では、ご{案内|あんない}します。{体|からだ}を{洗|あら}ってから、お{湯|ゆ}に{入|はい}ってください。タオルは、お{湯|ゆ}に{入|い}れないようにお{願|ねが}いします。", en:"I'll show you the way. Please wash before you get into the bath, and keep your towel out of the water.", n:"〜ないようにお願いします = please make sure not to."},
      {who:"you", ja:"わかりました。{時間|じかん}になったら、どうすればいいですか。", en:"I see. What do I do when the time is up?"},
      {who:"ban", ja:"{五分前|ごふんまえ}に、お{部屋|へや}の{電話|でんわ}でお{知|し}らせします。", en:"We'll let you know on the room phone five minutes before."},
      {who:"kenta", ja:"じゃあ、あとで、ここで{待|ま}ち{合|あ}わせね。", en:"OK, let's meet here afterwards."},
      {go:"you", to:"onsNoren"}, {put:"obaa", to:"off"}, {put:"you", to:"onsBath"}, {prop:"towel", at:"onsHead"}, {sfx:"water"},
      {who:"you", ja:"はあ…。{一人|ひとり}で、こんなに{広|ひろ}いお{風呂|ふろ}。{最高|さいこう}！", en:"Ahh… Such a big bath, all to myself. The best!"},
      {say:"Fifty minutes go by very quickly."}]},
    {prop:"towel", at:"gone"}, {prop:"slip", at:"gone"}, {put:"kenta", to:"onsRest2"}, {put:"you", to:"onsRest1"},
    {who:"kenta", ja:"おかえり。どうだった？", en:"Welcome back. How was it?"},
    {who:"you", ja:"{最高|さいこう}だった！もう、{全然|ぜんぜん}{怖|こわ}くない。", en:"It was the best! I'm not scared at all any more.", n:"全然 + negative = not at all."},
    {who:"kenta", ja:"よかった。じゃあ、お{風呂上|ふろあ}がりは、これでしょ。コーヒー{牛乳|ぎゅうにゅう}とフルーツ{牛乳|ぎゅうにゅう}、どっちがいい？", en:"Great. Now, after a bath it has to be this. Coffee milk or fruit milk?", n:"お風呂上がり = just after a bath."},
    {choice:[
      {en:"Coffee milk", steps:[{who:"you", ja:"コーヒー{牛乳|ぎゅうにゅう}！", en:"Coffee milk!"}]},
      {en:"Fruit milk", steps:[{who:"you", ja:"フルーツ{牛乳|ぎゅうにゅう}がいい。", en:"Fruit milk for me."}]}]},
    {prop:"milk", at:"you"},
    {who:"kenta", ja:"{腰|こし}に{手|て}を{当|あ}てて、{一気|いっき}に{飲|の}む。これが{伝統|でんとう}。", en:"Hand on your hip, and drink it in one go. That's the tradition.", n:"一気に = in one go."},
    {who:"you", ja:"{本当|ほんとう}に？", en:"Really?"},
    {who:"kenta", ja:"たぶん。", en:"Probably."},
    {prop:"milk", at:"gone"}
  ]
},
/* ---------- finding a place to live ---------- */
{
  id:"rent-search", place:"agency", start:"agDoor", icon:"🔎",
  t:"{不動産屋|ふどうさんや}で{部屋|へや}を{探|さが}す", en:"Rent 1: look for an apartment",
  level:"N4 to N3", mins:"5 min",
  intro:"You need a place from next month. Say what you want, learn what the first bill is made of, and don't be shy about the key money.",
  tip:"The first payment is often four to five months' rent in total. 敷金 is a deposit, 礼金 is a gift to the landlord and doesn't come back. The agency fee for renting is capped at one month plus tax. Some landlords still turn foreign tenants away: ask the agency to check before you fall for a place. The land ministry has a free renting guide in many languages. Numbers here are made up.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, fudo:{name:"Ms. Sasaki, agent", voice:"fudo", npc:"fudo"} },
  steps:[
    {sfx:"door"}, {go:"you", to:"agDesk"},
    {who:"fudo", ja:"いらっしゃいませ。お{部屋|へや}をお{探|さが}しですか。", en:"Welcome. Are you looking for an apartment?", act:"bow", n:"お部屋 here means a flat or apartment, not just one room."},
    {who:"you", ja:"はい。{来月|らいげつ}から{住|す}める{部屋|へや}を{探|さが}しています。", en:"Yes. I'm looking for a place I can move into from next month."},
    {who:"fudo", ja:"かしこまりました。ご{予算|よさん}は、{管理費|かんりひ}{込|こ}みで、どのぐらいですか。", en:"Certainly. What's your budget, including the management fee?", n:"管理費 = monthly fee for the shared parts of the building, paid on top of rent. 〜込み = including."},
    {who:"you", ja:"{七万円|ななまんえん}ぐらいまででお{願|ねが}いします。", en:"Up to about 70,000 yen, please."},
    {who:"fudo", ja:"{場所|ばしょ}や{広|ひろ}さのご{希望|きぼう}はありますか。", en:"Do you have any preference for the location or size?"},
    {setup:1, q:"What matters more to you?", choice:[
      {en:"Close to the station", steps:[
        {who:"you", ja:"{狭|せま}くてもいいので、{駅|えき}から{近|ちか}い{部屋|へや}がいいです。", en:"Small is fine, so I'd like one near the station.", n:"〜てもいいので = I don't mind if…, so."},
        {who:"fudo", ja:"では、こちらはいかがでしょう。{駅|えき}から{歩|ある}いて{五分|ごふん}、「{1K|ワンケー}」で、{六万八千円|ろくまんはっせんえん}です。", en:"How about this one, then? Five minutes' walk from the station, a 1K, 68,000 yen."}, {prop:"papers", at:"agTop"}]},
      {en:"Plenty of space", steps:[
        {who:"you", ja:"{駅|えき}から{遠|とお}くてもいいので、{広|ひろ}い{部屋|へや}がいいです。", en:"I don't mind being far from the station, so I'd like a big place."},
        {who:"fudo", ja:"では、こちらはいかがでしょう。{駅|えき}から{歩|ある}いて{二十分|にじゅっぷん}ですが、「{2DK|ニーディーケー}」で、{六万八千円|ろくまんはっせんえん}です。", en:"How about this one, then? It's twenty minutes' walk from the station, but it's a 2DK for 68,000 yen."}, {prop:"papers", at:"agTop"}, {set:"wide"}]}
    ]},
    {who:"you", ja:"すみません、この{数字|すうじ}とアルファベットは、どういう{意味|いみ}ですか。", en:"Excuse me, what do this number and these letters mean?"},
    {who:"fudo", ja:"{数字|すうじ}は、{部屋|へや}の{数|かず}です。Kはキッチン、Dはダイニング、Lはリビングのことです。", en:"The number is how many rooms there are. K is for kitchen, D for dining, L for living room.", act:"point", n:"The layout is called 間取り (まどり). 1K = one room and a small separate kitchen."},
    {who:"you", ja:"なるほど。{外国人|がいこくじん}でも、{借|か}りられますか。", en:"I see. Can foreigners rent it?"},
    {who:"fudo", ja:"はい、{大丈夫|だいじょうぶ}です。{保証会社|ほしょうがいしゃ}の{審査|しんさ}がありますので、{在留|ざいりゅう}カードと、{収入|しゅうにゅう}がわかる{書類|しょるい}をご{用意|ようい}ください。", en:"Yes, that's fine. There's a check by a guarantor company, so please bring your residence card and proof of income.", act:"nod", n:"保証会社 = pays the landlord if you don't, and you pay it a fee. 審査 = screening."},
    {who:"you", ja:"{最初|さいしょ}に、{全部|ぜんぶ}でいくらかかりますか。", en:"How much will it all cost at the start?", n:"The most useful question here. The total is called 初期費用 (しょきひよう)."},
    {who:"fudo", ja:"{敷金|しききん}と{礼金|れいきん}が{一|いっ}か{月分|げつぶん}ずつ、それから、{仲介手数料|ちゅうかいてすうりょう}や{保険|ほけん}などで、{三十万円|さんじゅうまんえん}ぐらいです。", en:"One month each for the deposit and key money, then the agency fee, insurance and so on: about 300,000 yen."},
    {who:"you", ja:"{敷金|しききん}と{礼金|れいきん}は、{返|かえ}ってきますか。", en:"Do the deposit and the key money come back?"},
    {who:"fudo", ja:"{礼金|れいきん}は、{大家|おおや}さんへのお{礼|れい}ですので、{戻|もど}りません。{敷金|しききん}は、{出|で}るときに、{修理代|しゅうりだい}などを{引|ひ}いて、お{返|かえ}しします。", en:"Key money is a thank-you to the landlord, so it isn't returned. The deposit is returned when you leave, minus any repair costs.", n:"大家さん = landlord. 引く = subtract."},
    {choice:[
      {en:"Ask for a place with no key money", steps:[
        {who:"you", ja:"{礼金|れいきん}がない{部屋|へや}も、ありますか。", en:"Do you have places with no key money, too?"},
        {who:"fudo", ja:"ございます。ただ、その{分|ぶん}、{家賃|やちん}が{少|すこ}し{高|たか}いこともあります。{全部|ぜんぶ}の{金額|きんがく}で{比|くら}べるのがおすすめです。", en:"We do. But sometimes the rent is a little higher instead. I'd recommend comparing the total amounts.", act:"nod"}]},
      {en:"Ask for a discount", steps:[
        {who:"you", ja:"{礼金|れいきん}を、{少|すこ}し{安|やす}くしてもらえませんか。", en:"Could you lower the key money a little?", n:"〜てもらえませんか = a polite way to push."},
        {who:"fudo", ja:"{大家|おおや}さんに{聞|き}いてみますね。{時期|じき}によっては、{相談|そうだん}できることもあります。", en:"I'll ask the landlord. Depending on the time of year, there may be some room to talk.", act:"nod", n:"January to March is the busy season, so it's harder then."}]}
    ]},
    {who:"you", ja:"この{部屋|へや}を、{見|み}てみたいです。", en:"I'd like to see this place."},
    {who:"fudo", ja:"では、{今|いま}からご{案内|あんない}しましょうか。{歩|ある}いてすぐです。", en:"Shall I show you now, then? It's a short walk away.", n:"Seeing a place is called 内見 (ないけん)."},
    {who:"you", ja:"はい、お{願|ねが}いします！", en:"Yes, please!"},
    {prop:"papers", at:"gone"}, {go:"you", to:"agDoor"}
  ]
},
{
  id:"rent-view", place:"apart", start:"apDoor", icon:"🚪",
  t:"アパートの{部屋|へや}を{見|み}に{行|い}く", en:"Rent 2: tour the apartment",
  level:"N4 to N3", mins:"4 to 7 min",
  intro:"Room 202, empty and full of echoes. Look, knock, measure, and ask everything you'd regret not asking.",
  tip:"Bring a tape measure. Check phone signal, sockets, sunlight, water pressure and the trash area, and stand still for a minute to listen. 木造 (wood) lets more sound through than 鉄筋コンクリート (reinforced concrete). An empty apartment often has no lights, no curtains and no stove: you bring them.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, fudo:{name:"Ms. Sasaki, agent", voice:"fudo", npc:"fudo"} },
  steps:[
    {put:"fudo", to:"apHall"}, {sfx:"door"},
    {who:"fudo", ja:"こちらが{二〇二号室|にーまるにごうしつ}です。どうぞ、お{入|はい}りください。", en:"This is room 202. Please come in.", act:"bow"},
    {who:"you", ja:"おじゃまします。{靴|くつ}は、ここで{脱|ぬ}ぎますね。", en:"Excuse me for coming in. I'll take my shoes off here.", n:"おじゃまします = what you say when you enter someone's place. It works for viewings too."},
    {if:"rent-search.wide", steps:[{who:"fudo", ja:"{駅|えき}からは{少|すこ}し{遠|とお}いですが、{静|しず}かで{広|ひろ}いですよ。", en:"It's a bit far from the station, but it's quiet and roomy."}]},
    {unless:"rent-search.wide", steps:[{who:"fudo", ja:"{駅|えき}に{近|ちか}くて、コンビニもすぐそこです。", en:"It's near the station, and there's a convenience store right there."}]},
    {go:"fudo", to:"apKitA"}, {go:"you", to:"apKit"},
    {who:"fudo", ja:"こちらがキッチンです。ガスコンロは、ご{自分|じぶん}でご{用意|ようい}ください。", en:"This is the kitchen. You'd need to bring your own gas stove.", act:"point", n:"Check the gas type (都市ガス or プロパン) before you buy a stove. They aren't interchangeable."},
    {who:"you", ja:"{冷蔵庫|れいぞうこ}は、どこに{置|お}けますか。", en:"Where can I put a fridge?"},
    {who:"fudo", ja:"こちらです。{幅|はば}は{六十|ろくじゅっ}センチですので、{買|か}う{前|まえ}に{測|はか}ってくださいね。", en:"Here. It's sixty centimeters wide, so please measure before you buy.", act:"point", n:"幅 = width, 高さ = height, 奥行き = depth. 測る = measure."},
    {who:"you", ja:"お{風呂|ふろ}とトイレは、{別|べつ}ですか。", en:"Are the bath and toilet separate?"},
    {who:"fudo", ja:"はい、{別|べつ}です。{洗濯機|せんたくき}も、{中|なか}に{置|お}けますよ。", en:"Yes, they're separate. The washing machine can go inside, too.", act:"nod", n:"バス・トイレ別 = separate bath and toilet. ユニットバス usually means both in one small room."},
    {go:"fudo", to:"apWinA"}, {go:"you", to:"apWin"},
    {who:"you", ja:"わあ、{明|あか}るいですね。どちら{向|む}きですか。", en:"Wow, it's bright. Which way does it face?"},
    {who:"fudo", ja:"{南向|みなみむ}きです。{洗濯物|せんたくもの}も、よく{乾|かわ}きますよ。", en:"It faces south. Laundry dries well, too.", n:"南向き = south-facing, popular and usually a little more expensive."},
    {q:"What do you check?", hub:[
      {en:"Noise from the neighbors", steps:[
        {who:"you", ja:"{隣|となり}の{部屋|へや}の{音|おと}は、{聞|き}こえますか。", en:"Can you hear noise from next door?"},
        {who:"fudo", ja:"{木造|もくぞう}ですので、{少|すこ}し{聞|き}こえるかもしれません。", en:"It's a wooden building, so you may hear a little."},
        {who:"you", ja:"{壁|かべ}を、{軽|かる}くたたいてみてもいいですか。", en:"May I knock on the wall lightly?", n:"〜てみてもいいですか = may I try…?"},
        {who:"fudo", ja:"ええ、どうぞ。", en:"Yes, go ahead."}, {sfx:"thud"}, {sfx:"thud"},
        {who:"you", ja:"うーん、ちょっと{薄|うす}いですね。", en:"Hmm, it's a bit thin.", n:"薄い = thin (walls, books, taste)."}]},
      {en:"Storage", steps:[
        {go:"you", to:"apClo"},
        {who:"you", ja:"{物|もの}を{入|い}れる{所|ところ}は、ここだけですか。", en:"Is this the only storage?"},
        {who:"fudo", ja:"はい。でも、{奥行|おくゆ}きがありますので、{布団|ふとん}も{入|はい}りますよ。", en:"Yes. But it's deep, so a futon fits in as well.", n:"A closet with sliding doors is 押し入れ (おしいれ)."},
        {go:"you", to:"apWin"}]},
      {en:"Internet", steps:[
        {who:"you", ja:"インターネットは、すぐに{使|つか}えますか。", en:"Can I use the internet right away?"},
        {who:"fudo", ja:"いえ、ご{自分|じぶん}で{契約|けいやく}していただきます。{工事|こうじ}に{時間|じかん}がかかることもありますので、{早|はや}めがいいですよ。", en:"No, you'd sign up for it yourself. The installation can take time, so earlier is better.", n:"工事 = installation or construction work."}]},
      {en:"Trash", steps:[
        {who:"you", ja:"ごみは、どこに{出|だ}せばいいですか。", en:"Where do I put out the trash?"},
        {who:"fudo", ja:"{建物|たてもの}の{横|よこ}に、ごみ{置|お}き{場|ば}があります。{曜日|ようび}と{時間|じかん}は、{必|かなら}ず{守|まも}ってくださいね。", en:"There's a trash area beside the building. Please be sure to keep to the days and times.", act:"point", n:"守る = keep (rules, promises). Trash is the top cause of trouble with neighbors."}]},
      {en:"Phone signal", steps:[
        {who:"you", ja:"スマホの{電波|でんぱ}を、{確認|かくにん}してもいいですか。", en:"May I check my phone signal?", n:"電波 = signal."},
        {who:"fudo", ja:"もちろんです。", en:"Of course."}, {wait:700},
        {who:"you", ja:"{大丈夫|だいじょうぶ}です。ちゃんと{入|はい}ります。", en:"It's fine. The signal's good.", n:"電波が入る = there is signal."}]},
      {en:"A cat", steps:[
        {who:"you", ja:"{猫|ねこ}を{飼|か}ってもいいですか。", en:"May I keep a cat?", n:"飼う = keep an animal. Same sound as 買う (buy)."},
        {who:"fudo", ja:"{申|もう}し{訳|わけ}ございません。こちらは、ペット{不可|ふか}です。", en:"I'm sorry. Pets aren't allowed here.", act:"bow", n:"不可 = not allowed. The opposite is 可, as in ペット可."},
        {who:"you", ja:"そうですか。いつか、{猫|ねこ}と{暮|く}らしたいです。", en:"I see. I'd like to live with a cat someday."}]}
    ], out:{en:"Decide", steps:[
      {setup:1, q:"Do you want it?", choice:[
        {en:"Apply for it", steps:[
          {who:"you", ja:"{気|き}に{入|い}りました。{申|もう}し{込|こ}みたいです。", en:"I like it. I'd like to apply.", n:"気に入る = take a liking to. Read いる here, not はいる."},
          {who:"fudo", ja:"ありがとうございます。では、お{店|みせ}で{申込書|もうしこみしょ}を{書|か}いていただきます。{審査|しんさ}は、{一週間|いっしゅうかん}ぐらいです。", en:"Thank you very much. Then we'll have you fill in the application at the office. Screening takes about a week.", act:"bow"}]},
        {en:"Think about it", steps:[
          {who:"you", ja:"いい{部屋|へや}ですが、{少|すこ}し{考|かんが}えてもいいですか。", en:"It's a nice place, but may I think about it a little?"},
          {who:"fudo", ja:"もちろんです。ただ、{人気|にんき}の{物件|ぶっけん}ですので、お{早|はや}めにご{連絡|れんらく}ください。", en:"Of course. It is a popular property, though, so please get in touch soon.", act:"nod", n:"物件 = property. “It's popular” is true about half the time."},
          {who:"you", ja:"{今週中|こんしゅうちゅう}に{連絡|れんらく}します。", en:"I'll contact you by the end of this week."}]}
      ]}]}},
    {go:"you", to:"apDoor"}
  ]
},
{
  id:"rent-contract", place:"agency", start:"agDoor", icon:"🖊️",
  t:"アパートの{契約|けいやく}をする", en:"Rent 3: sign the contract and get the keys",
  level:"N3 to N2", mins:"6 min",
  intro:"You passed the screening. Before you sign, a licensed agent has to explain the important points. This is your moment to ask.",
  tip:"By law, the 重要事項説明 comes before the contract, from a licensed 宅地建物取引士. The land ministry's guideline says ordinary wear and sun fading are the landlord's cost, and damage from carelessness is yours. Take dated photos on day one. Renewal fees and early-exit penalties differ by contract and region.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, fudo:{name:"Ms. Sasaki, agent", voice:"fudo", npc:"fudo"} },
  steps:[
    {sfx:"door"}, {go:"you", to:"agDesk"},
    {who:"fudo", ja:"お{待|ま}ちしておりました。{審査|しんさ}が{通|とお}りましたので、{今日|きょう}は{契約|けいやく}のご{説明|せつめい}をいたします。", en:"I've been expecting you. You passed the screening, so today I'll explain the contract.", act:"bow", n:"審査が通る = pass the screening. 審査に落ちる = fail it."},
    {who:"you", ja:"よかったです。よろしくお{願|ねが}いします。", en:"I'm glad. Thank you."}, {prop:"papers", at:"agTop"},
    {who:"fudo", ja:"まず、{大切|たいせつ}な{点|てん}をまとめた、「{重要事項説明|じゅうようじこうせつめい}」をいたします。", en:"First, I'll do the “explanation of important matters”, which sums up the key points."},
    {who:"you", ja:"{難|むずか}しい{言葉|ことば}が{多|おお}いので、ゆっくりお{願|ねが}いできますか。", en:"There are a lot of difficult words, so could you go slowly, please?"},
    {who:"fudo", ja:"わかりました。わからない{所|ところ}は、いつでも{聞|き}いてください。", en:"Certainly. Please ask any time something isn't clear.", act:"nod"},
    {who:"fudo", ja:"{契約|けいやく}は{二年間|にねんかん}です。{更新|こうしん}するときは、{更新料|こうしんりょう}として、{家賃|やちん}{一|いっ}か{月分|げつぶん}をいただきます。", en:"The contract is for two years. When you renew, there's a renewal fee of one month's rent.", n:"更新 = renewal. The fee is common around Tokyo and rarer elsewhere."},
    {who:"you", ja:"{途中|とちゅう}で{引|ひ}っ{越|こ}す{場合|ばあい}は、どうなりますか。", en:"What happens if I move out partway through?"},
    {who:"fudo", ja:"{一|いっ}か{月前|げつまえ}までにご{連絡|れんらく}ください。ただし、{一年以内|いちねんいない}ですと、{違約金|いやくきん}がかかります。", en:"Please tell us at least one month ahead. However, within the first year there's a penalty.", n:"違約金 = penalty. ただし = however, the word to listen for in any contract."},
    {who:"you", ja:"{部屋|へや}を{出|で}るとき、{傷|きず}は{全部|ぜんぶ}、{私|わたし}が{払|はら}うんですか。", en:"When I leave, do I pay for every scratch?"},
    {who:"fudo", ja:"いえ、{普通|ふつう}に{使|つか}っていてできた{傷|いた}みは、{大家|おおや}さんの{負担|ふたん}です。{不注意|ふちゅうい}で{壊|こわ}した{場合|ばあい}は、お{客様|きゃくさま}の{負担|ふたん}になります。", en:"No, wear from normal use is the landlord's cost. If you break something through carelessness, it's yours.", n:"傷み (いたみ) = wear. 傷 (きず) = a scratch. Same kanji, different words. The topic is called 原状回復."},
    {who:"you", ja:"{最初|さいしょ}からある{傷|きず}は、どうすればいいですか。", en:"What should I do about scratches that are already there?"},
    {who:"fudo", ja:"{入居|にゅうきょ}した{日|ひ}に{写真|しゃしん}を{撮|と}って、このチェック{表|ひょう}に{書|か}いて{出|だ}してください。", en:"Take photos the day you move in, and fill in and hand in this checklist.", act:"point", n:"入居 = moving in, 退去 = moving out."},
    {who:"fudo", ja:"{緊急連絡先|きんきゅうれんらくさき}は、どなたにしますか。", en:"Who will be your emergency contact?", n:"An emergency contact is not a guarantor: they aren't asked to pay your rent."},
    {choice:[
      {en:"Your friend Kenta", steps:[
        {who:"you", ja:"{日本|にほん}にいる{友達|ともだち}でもいいですか。", en:"Can it be a friend in Japan?"},
        {who:"fudo", ja:"はい。{必|かなら}ず、ご{本人|ほんにん}に{聞|き}いてからお{書|か}きください。", en:"Yes. Please make sure you ask them before you write it down.", act:"nod"}]},
      {en:"You have nobody to ask", steps:[
        {who:"you", ja:"{頼|たの}める{人|ひと}がいないんですが…。", en:"I don't have anyone I can ask…"},
        {who:"fudo", ja:"{会社|かいしゃ}や{学校|がっこう}に{頼|たの}む{方|かた}もいます。{代|か}わりに{引|ひ}き{受|う}ける{会社|かいしゃ}もありますよ。", en:"Some people ask their workplace or school. There are also companies that will do it for you.", act:"nod", n:"引き受ける = take on, agree to do."}]}
    ]},
    {who:"you", ja:"{友達|ともだち}が{泊|と}まりに{来|く}るのは、{大丈夫|だいじょうぶ}ですか。", en:"Is it all right if a friend comes to stay?"},
    {who:"fudo", ja:"{二|に}、{三日|さんにち}でしたら、{大丈夫|だいじょうぶ}です。{一緒|いっしょ}に{住|す}む{場合|ばあい}は、{先|さき}にご{相談|そうだん}ください。", en:"Two or three days is fine. If they're going to live with you, please talk to us first."},
    {who:"fudo", ja:"では、こちらにサインをお{願|ねが}いいたします。", en:"Then please sign here.", act:"point"}, {wait:900},
    {who:"you", ja:"{書|か}きました。コピーをいただけますか。", en:"I've signed. May I have a copy?"},
    {who:"fudo", ja:"はい、こちらです。それから、{鍵|かぎ}が{二本|にほん}です。", en:"Yes, here it is. And here are two keys."}, {prop:"papers", at:"gone"}, {prop:"key", at:"you"},
    {who:"you", ja:"{電気|でんき}やガスは、{自分|じぶん}で{申|もう}し{込|こ}むんですか。", en:"Do I sign up for electricity and gas myself?"},
    {who:"fudo", ja:"はい。ガスは、{最初|さいしょ}の{日|ひ}に{立|た}ち{会|あ}いが{必要|ひつよう}ですので、{早|はや}めに{予約|よやく}してください。", en:"Yes. For gas, you need to be there on the first day, so please book early.", n:"立ち会い = being present while someone does a job."},
    {who:"fudo", ja:"{引|ひ}っ{越|こ}したら、{十四日以内|じゅうよっかいない}に、{市役所|しやくしょ}で{住所|じゅうしょ}を{変更|へんこう}してくださいね。", en:"After you move, please change your address at city hall within fourteen days.", n:"This is the law. Bring your residence card and My Number card."},
    {who:"you", ja:"わかりました。いろいろ、ありがとうございました。", en:"I will. Thank you for everything."},
    {prop:"key", at:"gone"}, {go:"you", to:"agDoor"}
  ]
},
{
  id:"house-view", place:"house", start:"hsDoor", icon:"🏡",
  t:"{中古|ちゅうこ}の{家|いえ}を{見|み}に{行|い}く", en:"Buy 1: tour a used house",
  level:"N3 to N2", mins:"5 to 8 min",
  intro:"Three rooms, a garden, and a brown stain nobody has mentioned yet. Ask before you fall in love.",
  tip:"Houses whose building permit was approved from June 1981 follow the newer earthquake standard. A home inspection (ホームインスペクション) before you sign can save you far more than it costs. Look at the city's ハザードマップ, and visit again at night and in the rain. Owning a house doesn't give you a visa.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, fudo:{name:"Ms. Sasaki, agent", voice:"fudo", npc:"fudo"} },
  steps:[
    {put:"fudo", to:"hsHall"}, {sfx:"door"},
    {who:"fudo", ja:"{今日|きょう}はありがとうございます。こちらが、{築|ちく}{三十五年|さんじゅうごねん}の{一戸建|いっこだ}てです。", en:"Thank you for coming today. This is the house. It's thirty-five years old.", act:"bow", n:"築〜年 = built … years ago. 一戸建て = a detached house."},
    {go:"fudo", to:"hsLivA"}, {go:"you", to:"hsLiv"},
    {who:"you", ja:"{思|おも}ったより、きれいですね。", en:"It's nicer than I expected.", n:"思ったより = more than I thought."},
    {who:"fudo", ja:"{五年前|ごねんまえ}に、{台所|だいどころ}とお{風呂|ふろ}をリフォームしました。", en:"The kitchen and bathroom were renovated five years ago.", act:"point", n:"リフォーム = renovation. A false friend: it isn't “reform”."},
    {who:"you", ja:"{地震|じしん}には{強|つよ}いですか。", en:"Is it strong against earthquakes?"},
    {who:"fudo", ja:"はい、{新|あたら}しい{耐震基準|たいしんきじゅん}で{建|た}てられています。{一九八一年|せんきゅうひゃくはちじゅういちねん}より{前|まえ}の{家|いえ}は、{注意|ちゅうい}が{必要|ひつよう}です。", en:"Yes, it was built to the newer earthquake standard. You need to be careful with houses from before 1981.", act:"nod", n:"耐震 = earthquake resistance. 新耐震 = new standard, 旧耐震 = old."},
    {go:"fudo", to:"hsWallA"}, {go:"you", to:"hsWall"},
    {who:"you", ja:"あの、この{茶色|ちゃいろ}いしみは、{雨漏|あまも}りですか。", en:"Um, is this brown stain from a leak in the roof?", act:"point", n:"しみ = stain. 雨漏り = rain leaking in."},
    {who:"fudo", ja:"はい。{三年前|さんねんまえ}に{屋根|やね}を{修理|しゅうり}しましたので、{今|いま}は{止|と}まっています。", en:"Yes. The roof was repaired three years ago, so it has stopped now."},
    {who:"you", ja:"{修理|しゅうり}の{記録|きろく}を、{見|み}せていただけますか。", en:"Could you show me the repair records?"},
    {who:"fudo", ja:"はい、あとでコピーをお{渡|わた}しします。", en:"Yes, I'll give you a copy later.", act:"nod"},
    {q:"What else do you ask?", hub:[
      {en:"Why it's for sale", steps:[
        {who:"you", ja:"{前|まえ}の{方|かた}は、どうして{売|う}るんですか。", en:"Why is the owner selling?"},
        {who:"fudo", ja:"お{子|こ}さんが{家|いえ}を{出|で}て、{駅|えき}の{近|ちか}くのマンションに{引|ひ}っ{越|こ}されたそうです。", en:"I hear the children left home, and the owners moved to a condo near the station.", n:"マンション = a condo or apartment in a solid building, not a mansion."}]},
      {en:"Termites", steps:[
        {who:"you", ja:"シロアリは、{大丈夫|だいじょうぶ}ですか。", en:"Are there any termite problems?", n:"シロアリ, “white ants” = termites."},
        {who:"fudo", ja:"{被害|ひがい}はありませんが、{予防|よぼう}は{五年前|ごねんまえ}です。もう{一度|いちど}したほうがいいですね。", en:"There's no damage, but the preventive treatment was five years ago. It would be better to do it again.", n:"被害 = damage suffered. 予防 = prevention, the same word as in 予防接種 (vaccination)."}]},
      {en:"A home inspection", steps:[
        {who:"you", ja:"{買|か}う{前|まえ}に、{専門家|せんもんか}に{調|しら}べてもらうことはできますか。", en:"Can I have an expert check it before I buy?"},
        {who:"fudo", ja:"はい、ホームインスペクションですね。{費用|ひよう}はかかりますが、おすすめです。", en:"Yes, a home inspection. There's a cost, but I recommend it.", act:"nod"}]},
      {en:"Floods and landslides", steps:[
        {who:"you", ja:"{大雨|おおあめ}のとき、この{辺|へん}は{大丈夫|だいじょうぶ}ですか。", en:"Is this area all right in heavy rain?"},
        {who:"fudo", ja:"ハザードマップでは、{洪水|こうずい}の{心配|しんぱい}はありません。ただ、{後|うし}ろの{山|やま}が{近|ちか}いので、{土砂崩|どしゃくず}れに{注意|ちゅうい}が{必要|ひつよう}です。", en:"On the hazard map there's no flood risk. But the hill behind is close, so you need to watch out for landslides.", act:"point", n:"洪水 = flood. 土砂崩れ = landslide."}]},
      {en:"Rebuilding one day", steps:[
        {who:"you", ja:"{将来|しょうらい}、{建|た}て{替|か}えることはできますか。", en:"Could I rebuild it in the future?", n:"建て替える = tear down and rebuild."},
        {who:"fudo", ja:"はい、{大丈夫|だいじょうぶ}です。{道路|どうろ}に{面|めん}していない{土地|とち}は、{建|た}て{替|か}えられないことがあります。", en:"Yes, no problem. Land that doesn't face a road sometimes can't be rebuilt on.", n:"Very cheap old houses are often 再建築不可: no rebuilding allowed."}]},
      {en:"The tatami room", steps:[
        {go:"fudo", to:"hsTatA"}, {go:"you", to:"hsTat"},
        {who:"you", ja:"{畳|たたみ}の{部屋|へや}もあるんですね。{落|お}ち{着|つ}きます。", en:"There's a tatami room, too. It's calming.", n:"落ち着く = calm down, feel at ease."},
        {who:"fudo", ja:"お{客様|きゃくさま}が{泊|と}まるときに、{便利|べんり}ですよ。", en:"It's handy when you have guests staying."},
        {go:"you", to:"hsLiv"}, {go:"fudo", to:"hsLivA"}]}
    ], out:{en:"Finish the tour", steps:[
      {who:"you", ja:"ありがとうございました。よく{考|かんが}えて、お{返事|へんじ}します。", en:"Thank you very much. I'll think it over and get back to you.", act:"nod"},
      {who:"fudo", ja:"はい。{夜|よる}と、{雨|あめ}の{日|ひ}にも、{一度|いちど}{見|み}に{来|き}てみてください。", en:"Of course. Do come and see it once at night, and once on a rainy day.", act:"bow", n:"A good agent says this. A great question to ask yourself if they don't."}]}},
    {go:"you", to:"hsDoor"}
  ]
},
{
  id:"house-buy", place:"agency", start:"agDoor", icon:"🔑",
  t:"{家|いえ}を{買|か}う", en:"Buy 2: offer, loan, contract, keys",
  level:"N2, slow and explained", mins:"7 min",
  intro:"Three meetings in one: the offer, the contract, and the day you get the keys. Big words, but the questions stay simple.",
  tip:"Foreigners can buy property in Japan on any status. The loan is the hard part: many banks want permanent residency, and those that don't often ask for around 20% down. Costs on top of the price include taxes, registration, the agency fee and loan fees. Since October 5, 2026, new owners also state their nationality when they register; it isn't shown in the public register. This is a language scene, not legal advice: for a real purchase, get your own professional.",
  cast:{ you:{name:"You (Maria)", voice:"maria"}, fudo:{name:"Ms. Sasaki, agent", voice:"fudo", npc:"fudo"} },
  steps:[
    {sfx:"door"}, {go:"you", to:"agDesk"},
    {who:"you", ja:"{先日|せんじつ}{見|み}た{家|いえ}を、{買|か}いたいと{思|おも}っています。", en:"I'd like to buy the house I saw the other day."},
    {who:"fudo", ja:"ありがとうございます。{価格|かかく}は、{千九百八十万円|せんきゅうひゃくはちじゅうまんえん}です。", en:"Thank you very much. The price is 19.8 million yen.", act:"bow", n:"万 = ten thousand. 1980万円 = 19,800,000 yen."},
    {setup:1, q:"What do you offer?", choice:[
      {en:"Ask for a lower price", steps:[
        {who:"you", ja:"もう{少|すこ}し、{安|やす}くなりませんか。", en:"Could it be a little cheaper?"},
        {who:"fudo", ja:"では、{千八百八十万円|せんはっぴゃくはちじゅうまんえん}で、{申込書|もうしこみしょ}を{出|だ}してみましょう。", en:"Then let's try an offer at 18.8 million yen."},
        {say:"Three days later, the seller answers."},
        {rand:[
          [{who:"fudo", ja:"{売主|うりぬし}さんから、その{価格|かかく}でいいとお{返事|へんじ}がありました。", en:"The seller replied that your price is fine.", act:"nod", n:"売主 = seller, 買主 (かいぬし) = buyer."},
           {who:"you", ja:"{本当|ほんとう}ですか。うれしいです！", en:"Really? I'm so happy!"}],
          [{who:"fudo", ja:"{売主|うりぬし}さんは、{千九百三十万円|せんきゅうひゃくさんじゅうまんえん}ならいいそうです。", en:"The seller says 19.3 million would be all right."},
           {who:"you", ja:"わかりました。その{価格|かかく}でお{願|ねが}いします。", en:"I understand. I'll go with that price."}]]}]},
      {en:"Offer the full price", steps:[
        {who:"you", ja:"その{価格|かかく}でお{願|ねが}いします。ほかの{人|ひと}に{売|う}れてしまうと、{困|こま}るので。", en:"At that price, please. I'd hate for someone else to get it."},
        {who:"fudo", ja:"かしこまりました。すぐに、{申込書|もうしこみしょ}を{出|だ}しましょう。", en:"Certainly. Let's send in the offer right away.", act:"nod"}]}
    ]},
    {who:"you", ja:"{申込書|もうしこみしょ}を{出|だ}したら、もうやめられませんか。", en:"Once I hand in the offer, can I no longer back out?"},
    {who:"fudo", ja:"いえ、まだ{契約|けいやく}ではありませんので、やめることはできます。", en:"No, it isn't a contract yet, so you can still back out.", n:"Don't make offers lightly, though. The seller may turn others away while waiting for you."},
    {who:"you", ja:"{永住権|えいじゅうけん}がないんですが、ローンは{借|か}りられますか。", en:"I don't have permanent residency. Can I get a loan?", n:"永住権 = permanent residency."},
    {who:"fudo", ja:"{銀行|ぎんこう}によります。{頭金|あたまきん}を、{二割|にわり}ぐらい{用意|ようい}できると、{借|か}りやすくなります。", en:"It depends on the bank. It gets easier if you can put down about twenty percent.", n:"頭金 = down payment. 一割 = 10%, 二割 = 20%."},
    {who:"fudo", ja:"まず、{銀行|ぎんこう}の{事前審査|じぜんしんさ}を{受|う}けてみましょう。", en:"Let's start with the bank's preliminary screening."},
    {say:"Two weeks later. The bank said yes, and today is contract day."}, {prop:"papers", at:"agTop"},
    {who:"fudo", ja:"{今日|きょう}は、{重要事項|じゅうようじこう}の{説明|せつめい}と、{契約|けいやく}です。{一時間以上|いちじかんいじょう}かかりますので、ゆっくり{進|すす}めましょう。", en:"Today is the explanation of important matters, and the contract. It takes over an hour, so let's go slowly.", act:"bow"},
    {who:"you", ja:"{家|いえ}の{価格|かかく}のほかに、{何|なに}にお{金|かね}がかかりますか。", en:"Apart from the price of the house, what costs money?"},
    {who:"fudo", ja:"{税金|ぜいきん}、{登記|とうき}、{仲介手数料|ちゅうかいてすうりょう}、ローンの{手数料|てすうりょう}などです。こちらに、{全部|ぜんぶ}{書|か}いてあります。", en:"Taxes, registration, our agency fee, loan fees and so on. It's all written here.", act:"point", n:"These extras are called 諸費用 (しょひよう). 登記 = registering who owns it."},
    {who:"fudo", ja:"{今日|きょう}は、{手付金|てつけきん}として、{百万円|ひゃくまんえん}をお{預|あず}かりします。", en:"Today we'll take one million yen as the deposit.", n:"手付金 = deposit paid at the contract, often 5 to 10% of the price."},
    {who:"you", ja:"もし、ローンがだめになったら、どうなりますか。", en:"What happens if the loan falls through?"},
    {who:"fudo", ja:"「ローン{特約|とくやく}」がありますので、{契約|けいやく}はなくなって、{手付金|てつけきん}も{戻|もど}ります。", en:"There's a loan clause, so the contract is cancelled and your deposit comes back.", act:"nod", n:"Check that this clause is in your contract before you sign."},
    {who:"you", ja:"{自分|じぶん}の{都合|つごう}で、やめた{場合|ばあい}は？", en:"And if I back out for my own reasons?", n:"都合 = circumstances, convenience."},
    {who:"fudo", ja:"その{場合|ばあい}、{手付金|てつけきん}は{戻|もど}りません。", en:"In that case, the deposit isn't returned."},
    {who:"you", ja:"{住|す}んでから、また{雨漏|あまも}りしたら、どうすればいいですか。", en:"What do I do if the roof leaks again after I move in?"},
    {who:"fudo", ja:"この{契約|けいやく}では、{三|さん}か{月以内|げついない}に{連絡|れんらく}していただければ、{売主|うりぬし}さんが{直|なお}します。", en:"Under this contract, if you let us know within three months, the seller will repair it.", act:"point", n:"The seller's duty here is 契約不適合責任. The period is whatever your contract says, and some say none at all."},
    {who:"you", ja:"わかりました。では、サインします。", en:"I understand. I'll sign, then."}, {wait:900},
    {say:"One month later. The money is paid, and it's moving day."}, {prop:"papers", at:"gone"},
    {who:"fudo", ja:"{登記|とうき}のために、{在留|ざいりゅう}カードを{確認|かくにん}させてください。{国籍|こくせき}も{届|とど}け{出|で}るんです。", en:"For the registration, please let me check your residence card. You also have to report your nationality.", n:"New since October 2026, for every buyer, Japanese people included."},
    {who:"you", ja:"はい、お{願|ねが}いします。", en:"Yes, here you are."}, {prop:"card", at:"agTop"}, {wait:800}, {prop:"card", at:"gone"},
    {who:"fudo", ja:"これで{全部|ぜんぶ}{終|お}わりました。こちらが、お{家|うち}の{鍵|かぎ}です。おめでとうございます！", en:"That's everything. Here are the keys to your home. Congratulations!", act:"bow"}, {prop:"key", at:"you"},
    {who:"you", ja:"ありがとうございます！やっと、{自分|じぶん}の{家|いえ}だ！", en:"Thank you so much! At last, a home of my own!"},
    {go:"you", to:"agDoor"}, {prop:"key", at:"gone"}
  ]
}
];
