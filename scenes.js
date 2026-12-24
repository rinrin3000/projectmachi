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
     {put:who, to:"spot"}  {phone:1|0}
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
}
];
