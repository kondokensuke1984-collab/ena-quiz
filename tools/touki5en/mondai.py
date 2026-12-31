# coding: utf-8
# 栄光 小5 冬期講習 英語。単語と表現は標準新演習 冬期 英語 小5 に合わせ、文・対話は書きおろし。
# C=えらぶ（正解を先頭に書く） M=○× I=入力 S=自分で丸つけ。say=問題で流す英語、sayE=解説で流す英語、listen=きいて答える（文字では見せない）
Q=[]
def C(u,q,o,e,**k): Q.append(dict(u=u,q=q,o=o,a=0,e=e,**k))
def M(u,q,ok,e,**k): Q.append(dict(u=u,q=q,o=['○','×'],a=0 if ok else 1,keep=1,e=e,**k))
def I(u,q,a,e,**k): Q.append(dict(u=u,q=q,inp=a,e=e,**k))
def S(u,q,a,e,**k): Q.append(dict(u=u,q=q,sj=a,e=e,**k))

W={'1':[('get up','起きる','「ねる」は go to bed。セットで覚えよう。'),('wash my face','（わたしの）顔をあらう','wash ＝ あらう、face ＝ 顔。wash the dishes なら「皿をあらう」。'),
('eat breakfast','朝食を食べる','昼食は lunch、夕食は dinner。'),('go to school','学校に行く','go to ＋ 場所 で「〜に行く」。'),('go home','家に帰る','go home には to をつけない。× go to home'),
('do my homework','（わたしの）宿題をする','homework ＝ 宿題。「する」は do を使う。'),('walk my dog','（わたしの）イヌの散歩をする','walk ＝ 歩く、散歩させる。'),
('clean my room','（わたしの）部屋をそうじする','clean ＝ そうじする、room ＝ 部屋。'),('take a bath','おふろに入る','bath ＝ おふろ。take を使うのがポイント。'),('go to bed','ねる','bed は「ベッド」。ベッドに行く → ねる。')],
'2':[('tennis','テニス','n を2つ重ねる。'),('soccer','サッカー','c を2つ重ねる。'),('baseball','野球','base（ベース）＋ ball（ボール）。'),('basketball','バスケットボール','basket（かご）＋ ball（ボール）。'),
('volleyball','バレーボール','l を2つ重ねる。v の発音は、下くちびるに前歯を軽くあてる。'),('table tennis','卓球','table（台）の上でする tennis（テニス）。ping-pong ともいう。'),('badminton','バドミントン','bad・min・ton と区切って覚えよう。'),
('dodgeball','ドッジボール','dodge ＝ さっとよける。d をわすれずに。'),('hockey','ホッケー','ck のあとに ey。')],
'3':[('Australia','オーストラリア','Austria（オーストリア）は別の国。'),('Egypt','エジプト','ピラミッドで有名な国。y の位置に注意。'),('China','中国','パンダで有名な国。'),('Japan','日本','「日本の・日本語」は Japanese。'),
('New Zealand','ニュージーランド','2語とも大文字で始める。'),('Mongolia','モンゴル','草原と、ゲルという家で有名な国。'),('Korea','韓国','K で始める。C ではない。'),
('the U.K.','イギリス','the United Kingdom を短くした書き方。'),('the U.S.A.','アメリカ','the United States of America を短くした書き方。'),('Vietnam','ベトナム','V で始める。B ではない。')],
'4':[('bag','かばん','3文字の短い単語。最後に u はつかない。'),('cap','（つばが前にある）ぼうし','まわり全部につばがあるぼうしは hat。cup（カップ）とまちがえない。'),('stapler','ホッチキス','「ホッチキス」は英語ではそのまま通じない。'),
('handkerchief','ハンカチ','hand（手）＋ kerchief（布）。d は書くけれど、発音しない。'),('key','かぎ','ピアノなどの「けんばん」も key。'),('eraser','消しゴム','「1つの消しゴム」は an eraser。'),('cup','カップ、茶わん','cap（ぼうし）とまちがえない。'),
('box','箱','2つ以上のときは boxes。'),('sofa','ソファー','アラビア語から英語になった単語。'),('table','テーブル','勉強などに使う「つくえ」は desk。')]}
for l,ws in W.items():
    for j,(en,ja,m) in enumerate(ws):
        C(l+'t',f'"{en}" の意味はどれですか？',[ja]+[ws[(j+d)%len(ws)][1] for d in (2,3,5)],f'{en} ＝ {ja}\n{m}',say=en)
    for j,(en,ja,m) in enumerate(ws):
        if '.' in en:
            o={'the U.K.':['the U.K.','the U.S.A.','The u.k.','a U.K.'],'the U.S.A.':['the U.S.A.','the U.K.','the u.s.a.','an U.S.A.']}[en]
            C(l+'t',f'「{ja}」を英語で正しく書いたものはどれですか？',o,f'{ja} ＝ {en}\n{m}\nthe は小文字、国をあらわす文字は大文字で書く。',sayE=en); continue
        n=en.split(' '); h='・'.join(f'{w[0]} で始まる{len(w)}文字' for w in n)
        x='国の名前は大文字で始める。' if l=='3' else ''
        I(l+'t',f'「{ja}」を英語で書きなさい。{x}\nヒント：{f"{len(n)}語。" if len(n)>1 else ""}{h}',en,f'{ja} ＝ {en}\n{m}',sayE=en)

# ── Lesson 1 一日の生活
u='1b'
C(u,'「何時ですか。」を英語で言うと、どれですか？',['What time is it?','What is it?','Where is it?','When do you go?'],'What time is it? ＝ 何時ですか。\nこの it は時こくをあらわすときに使う言葉で、「それは」とは訳さない。',sayE='What time is it?')
for t,en,x in [('t0730','seven thirty','six thirty|eight thirty|seven thirteen'),('t0400','four','five|twelve|fourteen'),('t0915','nine fifteen','nine fifty|three nine|ten fifteen'),('t1030','ten thirty','eleven thirty|six ten|ten thirteen')]:
    ja={'t0730':'7時30分','t0400':'4時','t0915':'9時15分','t1030':'10時30分'}[t]
    C(u,'時計を見て、（　）に入る言葉をえらびなさい。\nA: What time is it?\nB: It\'s (　　).',[en]+x.split('|'),f'時計は{ja}。It\'s {en}. ＝ {ja}です。\n英語の時こくは「時」→「分」の順に数を言うだけでよい。',fig=t,sayE=f"It's {en}.")
C(u,'"I usually get up at six." の意味はどれですか？',['わたしはふだん6時に起きます。','わたしはときどき6時に起きます。','わたしはふだん6時にねます。','わたしは決して6時に起きません。'],'usually ＝ ふだん、at six ＝ 6時に。',say='I usually get up at six.')
C(u,'（　）に入る言葉をえらびなさい。\nわたしは8時におふろに入ります。\nI take a bath (　　) eight.',['at','in','on','to'],'「〜時に」は at ＋ 数字。\n月は in（in April）、曜日は on（on Sunday）。',sayE='I take a bath at eight.')
C(u,'（　）に入る言葉をえらびなさい。\nわたしはときどき夕食のあとにイヌの散歩をします。\nI (　　) walk my dog after dinner.',['sometimes','always','never','usually'],'always（いつも）→ usually（ふだん）→ sometimes（ときどき）→ never（決して〜ない）の順に、回数が少なくなる。',sayE='I sometimes walk my dog after dinner.')
C(u,'"I never eat breakfast at five." の意味はどれですか？',['わたしは5時に朝食を食べることは決してありません。','わたしはいつも5時に朝食を食べます。','わたしはときどき5時に朝食を食べます。','わたしは5時に夕食を食べません。'],'never ＝ 決して〜ない。don\'t がなくても「〜ない」の意味になる。',say='I never eat breakfast at five.')
C(u,'（　）に入る言葉をえらびなさい。\nあなたは何時に家に帰りますか。\nWhat time (　　) go home?',['do you','are you','can you','is it'],'「あなたは何時に〜しますか。」＝ What time do you 〜?',sayE='What time do you go home?')
C(u,'相手に「あなたは何時に部屋をそうじしますか。」とたずねる文はどれですか？',['What time do you clean your room?','What time do you clean my room?','What time is your room?','Do you clean your room?'],'相手の部屋のことなので my（わたしの）を your（あなたの）にかえる。',sayE='What time do you clean your room?')
C(u,'"What time do you do your homework?" と聞かれました。正しい答え方はどれですか？',['I usually do my homework at five.','It\'s five.','Yes, I do.','I like my homework.'],'「何時にしますか」と聞かれたので、「わたしは〜時に…します」と答える。\nIt\'s five. は「（今）5時です」で、What time is it? への答え。',sayE='I usually do my homework at five.')
C(u,'「わたしはふだん7時に学校に行きます。」を正しく書いた英文はどれですか？',['I usually go to school at seven.','I go usually to school at seven.','I usually go school at seven.','I usually go to school in seven.'],'usually は動作をあらわす言葉（go）の前に置く。「学校に」の to もわすれずに。',sayE='I usually go to school at seven.')
N='\n※使わない言葉が1つあります。文のはじめは大文字にすること。'
def R(u,ja,ws,a,e): S(u,f'（　）の言葉をならべかえて、日本文に合う英文を書きなさい。\n{ja}\n( {ws} )'+N,a,e+'\nつづり・大文字・文の終わりの記号まで合っていれば正解。',sayE=a)
R(u,'何時ですか。','it / what / where / is / time','What time is it?','What time（何時）を先に置く。使わないのは where（どこ）。')
R(u,'あなたは何時に朝食を食べますか。','you / breakfast / what / eat / do / dinner / time','What time do you eat breakfast?','What time do you 〜? の形。使わないのは dinner（夕食）。')
R(u,'わたしはふだん9時にねます。','bed / I / nine / usually / at / get / go to','I usually go to bed at nine.','「ねる」は go to bed。使わないのは get。')
R(u,'わたしはときどき6時に部屋をそうじします。','at / room / sometimes / my / six / I / never / clean','I sometimes clean my room at six.','sometimes は clean の前。使わないのは never（決して〜ない）。')

# ── Lesson 2 スポーツ
u='2b'
C(u,'"I can play soccer well." の意味はどれですか？',['わたしは上手にサッカーをすることができます。','わたしはサッカーが好きです。','わたしはサッカーをすることができません。','あなたは上手にサッカーをすることができますか。'],'can ＝ 〜することができる、well ＝ 上手に。',say='I can play soccer well.')
C(u,'"I can\'t play hockey." の意味はどれですか？',['わたしはホッケーをすることができません。','わたしはホッケーをすることができます。','わたしはホッケーが好きではありません。','わたしはホッケーを見ません。'],'can\'t ＝ 〜することができない。can の反対。\n「好きではない」は don\'t like。',say="I can't play hockey.")
C(u,'（　）に入る言葉をえらびなさい。\nわたしは上手にバドミントンをすることができます。\nI (　　) badminton well.',['can play','play can','am play','can like'],'can のすぐあとに、動作をあらわす言葉（play）を置く。',sayE='I can play badminton well.')
C(u,'（　）に入る言葉をえらびなさい。\nわたしは上手に野球をすることができません。\nI (　　) play baseball well.',['can\'t','don\'t','can','am'],'「〜できない」は can\'t。\ndon\'t play だと「（ふだん）しない」という意味になる。',sayE="I can't play baseball well.")
C(u,'（　）に入る言葉をえらびなさい。\nあなたは上手に卓球をすることができますか。\n(　　) play table tennis well?',['Can you','Do you','You can','Are you'],'「〜できますか」とたずねるときは can を前に出して Can you 〜?',sayE='Can you play table tennis well?')
C(u,'"Can you play volleyball well?" と聞かれて、「はい、できます。」と答えるときはどれですか？',['Yes, I can.','Yes, I do.','Yes, I am.','No, I can\'t.'],'Can you 〜? には can を使って答える。\nはい → Yes, I can. ／ いいえ → No, I can\'t.',sayE='Yes, I can.')
C(u,'"Can you play dodgeball well?" と聞かれて、「いいえ、できません。」と答えるときはどれですか？',['No, I can\'t.','No, I don\'t.','No, I\'m not.','No, you can\'t.'],'can で聞かれたら can\'t で答える。答えるのは自分なので I を使う。',sayE="No, I can't.")
C(u,'well（上手に）を正しい場所に入れた文はどれですか？',['I can play basketball well.','I can well play basketball.','Well I can play basketball.','I well can play basketball.'],'well は play ＋ スポーツ のあと、ふつうは文の最後に置く。',sayE='I can play basketball well.')
C(u,'次の返事に合う質問はどれですか？\nA: (　　　　)\nB: No, I can\'t. I can play tennis well.',['Can you play hockey well?','Do you like hockey?','What time do you play hockey?','Where is my ball?'],'B が can\'t で答えているので、A は Can you 〜? とたずねている。',sayE='Can you play hockey well?')
C(u,'"How about you?" の意味はどれですか？',['あなたはどうですか。','お元気ですか。','あなたはだれですか。','いくつですか。'],'自分のことを言ったあと、同じことを相手にたずねるときに使う。\n「お元気ですか」は How are you?',say='How about you?')
C(u,'「わたしはテニスをします。」を正しく書いた英文はどれですか？',['I play tennis.','I play the tennis.','I am tennis.','I do play a tennis.'],'スポーツの名前の前には a や the をつけない。\n楽器のときは play the piano のように the をつける。',sayE='I play tennis.')
R(u,'わたしは上手にドッジボールをすることができます。','well / dodgeball / I / like / play / can','I can play dodgeball well.','can ＋ play ＋ スポーツ ＋ well の順。使わないのは like。')
R(u,'わたしは上手にサッカーをすることができません。','play / can\'t / soccer / I\'m / I / well','I can\'t play soccer well.','使わないのは I\'m（わたしは〜です）。')
R(u,'あなたは上手に野球をすることができますか。','baseball / you / well / play / basketball / can','Can you play baseball well?','Can を文のはじめに置く。使わないのは basketball。')
S(u,'相手に「あなたは上手に卓球をすることができますか。」とたずねる英文を書きなさい。','Can you play table tennis well?','Can you play 〜 well? の形。\n大文字の C と、最後の「?」もたしかめよう。Can you play ping-pong well? でも正解。',sayE='Can you play table tennis well?')

# ── Lesson 3 国
u='3b'
C(u,'"Where do you want to go?" の意味はどれですか？',['あなたはどこに行きたいですか。','あなたはいつ行きたいですか。','あなたは何がほしいですか。','あなたはどこにいますか。'],'where ＝ どこ、want to go ＝ 行きたい。',say='Where do you want to go?')
C(u,'"I want to go to Mongolia." の意味はどれですか？',['わたしはモンゴルに行きたいです。','わたしはモンゴルに行きます。','わたしはモンゴルが好きです。','わたしはモンゴルに行きたくありません。'],'want to go to ＋ 場所 ＝ 〜に行きたい。',say='I want to go to Mongolia.')
C(u,'（　）に入る言葉をえらびなさい。\nわたしはオーストラリアに行きたいです。\nI (　　) go to Australia.',['want to','want','like to be','can'],'want だけだと「〜がほしい」。want to ＋ 動作 で「〜したい」になる。',sayE='I want to go to Australia.')
C(u,'（　）に入る言葉をえらびなさい。\nわたしは8月にベトナムに行きたいです。\nI want to go to Vietnam (　　) August.',['in','at','on','to'],'「〜月に」は in ＋ 月の名前。\n時こくは at、曜日は on。',sayE='I want to go to Vietnam in August.')
C(u,'（　）に入る言葉をえらびなさい。\nあなたはどこに行きたいですか。\n(　　) do you want to go?',['Where','What','When','Who'],'Where ＝ どこ、What ＝ 何、When ＝ いつ、Who ＝ だれ。',sayE='Where do you want to go?')
C(u,'"Where do you want to go?" と聞かれました。正しい答え方はどれですか？',['I want to go to Egypt.','Yes, I do.','It\'s on the table.','I go to bed at ten.'],'行きたい場所を聞かれているので I want to go to 〜. で答える。',sayE='I want to go to Egypt.')
C(u,'"I want to go to China in May." から分かることはどれですか？',['5月に中国に行きたい','3月に中国に行きたい','5月に日本に行きたい','5時に中国に行きたい'],'May ＝ 5月。3月は March。',say='I want to go to China in May.')
C(u,'国の名前の書き方が正しい文はどれですか？',['I like Korea.','I like korea.','i like Korea.','I like the Korea.'],'国の名前と I は、文の途中でもいつも大文字。\nthe をつけるのは the U.K.、the U.S.A. など一部の国だけ。',sayE='I like Korea.')
C(u,'「わたしはイギリスに行きたいです。」を正しく書いた英文はどれですか？',['I want to go to the U.K.','I want to go to U.K.','I want go to the U.K.','I want to go to the U.K..'],'the U.K. の the をわすれない。\n文の最後に来ても「.」は1つだけでよい。',sayE='I want to go to the U.K.')
C(u,'次の国と、有名なものの組み合わせが正しいのはどれですか？',['Egypt ― ピラミッド','Mongolia ― コアラ','Vietnam ― ピラミッド','Australia ― 草原のゲル'],'エジプトはピラミッド、モンゴルは草原のゲル、オーストラリアはコアラやカンガルーで有名。')
C(u,'月の名前と意味の組み合わせが正しいのはどれですか？',['April ― 4月','March ― 5月','July ― 6月','August ― 10月'],'March 3月／April 4月／May 5月／June 6月／July 7月／August 8月。月の名前も大文字で始める。',sayE='March, April, May, June, July, August.')
R(u,'あなたはどこに行きたいですか。','go / where / want / you / to / what / do','Where do you want to go?','Where を先に置き、do you をつづける。使わないのは what。')
R(u,'わたしは韓国に行きたいです。','to / Korea / want / I / go / China / to','I want to go to Korea.','to は2回使う（want to と go to）。使わないのは China。')
R(u,'わたしは7月にニュージーランドに行きたいです。','July / to go to / I / in / New Zealand / at / want','I want to go to New Zealand in July.','「7月に」は in July で、文の最後に置く。使わないのは at。')
S(u,'「わたしはアメリカに行きたいです。」という英文を書きなさい。','I want to go to the U.S.A.','the U.S.A. の the をわすれずに。最後の「.」は1つでよい。',sayE='I want to go to the U.S.A.')

# ── Lesson 4 日用品と家具
u='4b'
C(u,'"Where is my handkerchief?" の意味はどれですか？',['わたしのハンカチはどこにありますか。','わたしのハンカチは何ですか。','あなたのハンカチはどこにありますか。','これはわたしのハンカチですか。'],'Where is 〜? ＝ 〜はどこにありますか。my ＝ わたしの。',say='Where is my handkerchief?')
for f,p,ja in [('p_on','on','〜の上に'),('p_in','in','〜の中に'),('p_under','under','〜の下に'),('p_by','by','〜のそばに')]:
    b='table' if p in('on','under') else 'box'; bj='テーブル' if b=='table' else '箱'
    C(u,f'絵を見て、（　）に入る言葉をえらびなさい。\nA: Where is my ball?\nB: It\'s (　　) the {b}.',[p]+[x for x in('on','in','under','by') if x!=p],f'ボールは{bj}{ja[1:]}ある。{p} ＝ {ja}\nIt\'s {p} the {b}.',fig=f,sayE=f"It's {p} the {b}.")
C(u,'"It\'s by the sofa." の意味はどれですか？',['それはソファーのそばにあります。','それはソファーの上にあります。','それはソファーの下にあります。','これはソファーです。'],'by ＝ 〜のそばに。It\'s は It is を短くした形。',say="It's by the sofa.")
C(u,'（　）に入る言葉をえらびなさい。\nわたしのホッチキスはどこにありますか。\n(　　) my stapler?',['Where is','What is','Where do','Is it'],'物の場所をたずねるときは Where is 〜?\nWhere do は「どこに〜しますか」とたずねるとき（Where do you want to go?）。',sayE='Where is my stapler?')
C(u,'"Where is my key?" と聞かれました。正しい答え方はどれですか？',['It\'s in the bag.','Yes, it is.','It\'s seven thirty.','I want a key.'],'場所を聞かれているので It\'s ＋ on・in・by・under ＋ the 〜. で答える。',sayE="It's in the bag.")
C(u,'（　）に入る言葉をえらびなさい。\nわたしは消しゴムがほしいです。\nI want (　　) eraser.',['an','a','two','to'],'eraser は「ア・イ・ウ・エ・オ」に近い音で始まるので an をつける。\na cup、a key、an eraser、an apple',sayE='I want an eraser.')
C(u,'"Thank you. Do you have a pencil?" の意味はどれですか？',['ありがとう。あなたはえんぴつを持っていますか。','ありがとう。わたしのえんぴつはどこですか。','どうぞ。これはえんぴつです。','ありがとう。えんぴつが好きですか。'],'Do you have 〜? ＝ 〜を持っていますか。答えは Yes, I do. ／ No, I don\'t.',say='Thank you. Do you have a pencil?')
C(u,'"Let\'s play tennis." の意味はどれですか？',['テニスをしましょう。','テニスができます。','テニスが好きです。','テニスをしますか。'],'Let\'s 〜. ＝ 〜しましょう（さそうときの言い方）。',say="Let's play tennis.")
C(u,'cap と cup の説明で正しいものはどれですか？',['cap はぼうし、cup はカップ','cap はカップ、cup はぼうし','どちらもぼうし','どちらもカップ'],'a と u の1文字ちがい。発音もにているので、つづりと音をセットで覚えよう。',sayE='cap. cup. cap. cup.')
R(u,'わたしの消しゴムはどこにありますか。','my / is / eraser / when / where','Where is my eraser?','Where is ＋ my 〜? の順。使わないのは when（いつ）。')
R(u,'それはいすの下にあります。','chair / it\'s / the / on / under','It\'s under the chair.','under the chair ＝ いすの下に。使わないのは on（〜の上に）。')
R(u,'それは箱のそばにあります。','the / by / in / box / it\'s','It\'s by the box.','by ＝ 〜のそばに。使わないのは in（〜の中に）。')
S(u,'「わたしのかばんはどこにありますか。」とたずねる英文を書きなさい。','Where is my bag?','Where is my 〜? の形。短くした Where\'s my bag? でも正解。',sayE='Where is my bag?')

# ── きいて答える（リスニング）。クエストには出さない
u='k'
K='英語をきいて答えなさい（何回きいてもよい）。\n'
for en,o in [('volleyball','バレーボール|野球|バドミントン|バスケットボール'),('cap','（つばが前にある）ぼうし|カップ|かばん|かぎ'),('go home','家に帰る|学校に行く|ねる|起きる'),('Mongolia','モンゴル|中国|オーストラリア|ニュージーランド'),('eraser','消しゴム|ホッチキス|ハンカチ|かぎ'),('take a bath','おふろに入る|顔をあらう|ねる|部屋をそうじする'),('table tennis','卓球|テニス|テーブル|ホッケー'),('Vietnam','ベトナム|エジプト|韓国|イギリス')]:
    C(u,K+'きこえた言葉の意味はどれですか？',o.split('|'),f'{en} ＝ {o.split("|")[0]}',say=en,listen=1)
def OX(fig,line,ok,ja,e): M(u,K+'英語の内容が絵と合っていれば○、合っていなければ×をえらびなさい。',ok,f'「{line.replace(chr(10)," ")}」\n{ja}\n{e}',say=line,listen=1,fig=fig)
OX('t0730',"It's seven thirty.",True,'7時30分です。','時計も7時30分なので○。')
OX('t0400','I usually go home at five.',False,'わたしはふだん5時に家に帰ります。','時計は4時（four）なので×。')
OX('t0915',"A:What time is it?\nB:It's nine fifty.",False,'何時ですか。／9時50分です。','時計は9時15分（nine fifteen）。fifteen（15）と fifty（50）を聞き分けよう。')
OX('p_under',"A:Where is my ball?\nB:It's under the table.",True,'わたしのボールはどこですか。／テーブルの下です。','絵もテーブルの下なので○。')
OX('p_by',"A:Where is my ball?\nB:It's in the box.",False,'わたしのボールはどこですか。／箱の中です。','絵は箱のそば（by the box）なので×。')
OX('p_on',"A:Where is my ball?\nB:It's on the table.",True,'わたしのボールはどこですか。／テーブルの上です。','on ＝ 〜の上に。絵と合っているので○。')
for en,ja,o in [('Can you play baseball well?','あなたは上手に野球をすることができますか。',"Yes, I can.|Yes, I am.|It's a ball.|I go home."),('Where is my cup?','わたしのカップはどこにありますか。',"It's on the table.|I want to go to Japan.|Yes, I can.|It's six thirty."),
 ('What time do you get up?','あなたは何時に起きますか。',"I get up at six.|It's in the box.|I go to bed.|No, I can't."),('Where do you want to go?','あなたはどこに行きたいですか。',"I want to go to Korea.|It's under the bed.|I can play hockey.|It's eight."),
 ('What time is it?','何時ですか。',"It's four thirty.|I have a clock.|It's by the clock.|Yes, it is.")]:
    C(u,K+'質問に合う答えはどれですか？',o.split('|'),f'質問は「{en}」（{ja}）\n答えは「{o.split("|")[0]}」',say=en,listen=1)
P="Hello. My name is Emma. I like sports. I can play basketball well. I can't play tennis well. I play badminton on Saturdays. I usually get up at six. I want to go to Egypt."
PJ='\n\n【きいた英語】\n'+P+'\nこんにちは。わたしの名前はエマです。スポーツが好きです。上手にバスケットボールをすることができます。テニスは上手にできません。土曜日にバドミントンをします。ふだん6時に起きます。エジプトに行きたいです。'
for q,o,e in [('エマが上手にできるスポーツは何ですか？','バスケットボール|テニス|バドミントン|サッカー','I can play basketball well. と言っている。'),('エマが上手にできないスポーツは何ですか？','テニス|バスケットボール|バドミントン|野球',"I can't play tennis well. と言っている。can と can't を聞き分けよう。"),
 ('エマが土曜日にするスポーツは何ですか？','バドミントン|テニス|バスケットボール|バレーボール','I play badminton on Saturdays. と言っている。'),('エマは、ふだん何時に起きますか？','6時|7時|5時|8時','I usually get up at six. と言っている。'),('エマが行きたい国はどこですか？','エジプト|イギリス|オーストラリア|アメリカ','I want to go to Egypt. と言っている。')]:
    C(u,K+'エマ（Emma）の自己しょうかいです。'+q,o.split('|'),e+PJ,say=P,listen=1)
for d,dj,q,o,e in [("A:Where is my handkerchief?\nB:It's by the bag, Tom.\nA:Thank you.",'わたしのハンカチはどこですか。／かばんのそばですよ、トム。／ありがとう。','トムのハンカチはどこにありますか？','かばんのそば|かばんの中|かばんの下|いすの上','by the bag ＝ かばんのそば。'),
 ("A:What time is it?\nB:It's five thirty. I usually eat dinner at seven. How about you?\nA:I usually eat dinner at six.",'何時ですか。／5時30分です。わたしはふだん7時に夕食を食べます。あなたは？／わたしはふだん6時に夕食を食べます。','今の時こくは何時ですか？','5時30分|6時|7時|5時13分',"It's five thirty. と言っている。6時と7時は夕食の時こく。"),
 ("A:Can you play hockey well?\nB:No, I can't. I can play volleyball well. How about you?\nA:I can play soccer well.",'上手にホッケーができますか。／いいえ。バレーボールが上手にできます。あなたは？／サッカーが上手にできます。','2番目に話した人が上手にできるスポーツは何ですか？','バレーボール|ホッケー|サッカー|野球','2番目の人は I can play volleyball well. と言っている。')]:
    C(u,K+q,o.split('|'),e+'\n\n【きいた英語】\n'+d.replace('A:','A: ').replace('B:','B: ')+'\n'+dj,say=d,listen=1)

# ── 対話文
u='r'
D1="Lisa: What time is it, Ken?\nKen: It's four thirty.\nLisa: I usually go home at five. How about you?\nKen: I usually go home at six. I sometimes walk my dog at seven."
D2="Mia: I can play badminton well. Can you play badminton, Ryo?\nRyo: No, I can't. I can play table tennis well.\nMia: Great! I can't play table tennis. I like volleyball, too."
D3="Ben: Where do you want to go, Aya?\nAya: I want to go to Australia. I like koalas. How about you?\nBen: I want to go to China in July.\nAya: Do you like pandas?\nBen: Yes, I do."
D4="Yui: Where is my cap, Leo?\nLeo: It's under the desk.\nYui: Thank you. Do you have a ball?\nLeo: Yes, I do. It's in the bag.\nYui: Let's play dodgeball!"
D4=D4.replace('Leo','Sam')
D1=D1.replace('Ken','Jun')
T={'1':(D1,'リサ：何時ですか、純。／純：4時30分です。／リサ：わたしはふだん5時に家に帰ります。あなたはどうですか。／純：ふだん6時に家に帰ります。ときどき7時にイヌの散歩をします。'),
'2':(D2,'ミア：わたしは上手にバドミントンができます。亮、あなたはバドミントンができますか。／亮：いいえ、できません。ぼくは上手に卓球ができます。／ミア：すごい。わたしは卓球ができません。バレーボールも好きです。'),
'3':(D3,'ベン：あなたはどこに行きたいですか、あや。／あや：オーストラリアに行きたいです。コアラが好きです。あなたは？／ベン：ぼくは7月に中国に行きたいです。／あや：パンダは好きですか。／ベン：はい、好きです。'),
'4':(D4,'ゆい：わたしのぼうしはどこですか、サム。／サム：つくえの下です。／ゆい：ありがとう。ボールを持っていますか。／サム：はい、持っています。かばんの中です。／ゆい：ドッジボールをしましょう。')}
def V(t,q,e,o=None,ok=None):
    d,j=T[t]; q='対話文を読んで答えなさい。\n'+d+'\n\n'+q; e+='\n\n【意味】\n'+j.replace('／','\n')
    (C(u,q,o.split('|'),e,sayE=d) if o else M(u,q,ok,e,sayE=d))
V('1','今、何時ですか？','純が It\'s four thirty. と答えている。','4時30分|5時|6時|7時')
V('1','内容と合っていれば○、合っていなければ×をえらびなさい。\n「リサはふだん5時に家に帰る。」','I usually go home at five. と言っている。',ok=True)
V('1','内容と合っていれば○、合っていなければ×をえらびなさい。\n「純はいつも7時にイヌの散歩をする。」','sometimes ＝ ときどき。「いつも」は always なので×。',ok=False)
V('2','亮が上手にできるスポーツはどれですか？','I can play table tennis well. と言っている。','卓球|バドミントン|バレーボール|テニス')
V('2','ミアができないスポーツはどれですか？','I can\'t play table tennis. と言っている。','卓球|バドミントン|バレーボール|ホッケー')
V('2','内容と合っていれば○、合っていなければ×をえらびなさい。\n「ミアはバレーボールが好きだ。」','I like volleyball, too. の too は「〜も」。バレーボールも好きと言っている。',ok=True)
V('3','あやが行きたい国はどこですか？','I want to go to Australia. と言っている。','オーストラリア|中国|エジプト|アメリカ')
V('3','ベンはいつ中国に行きたいと言っていますか？','in July ＝ 7月に。June（6月）とまちがえない。','7月|6月|4月|1月')
V('3','ベンが好きな動物はどれですか？','Do you like pandas? に Yes, I do. と答えている。','パンダ|コアラ|イヌ|ネコ')
V('4','ゆいのぼうしはどこにありますか？','under the desk ＝ つくえの下。','つくえの下|つくえの上|かばんの中|かばんのそば')
V('4','サムのボールはどこにありますか？','It\'s in the bag. と言っている。','かばんの中|つくえの下|箱の中|かばんの上')
V('4','2人はこれから何をしますか？','Let\'s play dodgeball! ＝ ドッジボールをしましょう。','ドッジボール|野球|サッカー|宿題')

# ── 総合問題
u='s'
C(u,'「何時ですか。」になるように、（　）に入る言葉をえらびなさい。\nWhat time (　　)?',['is it','do you','are you','can it'],'What time is it? ＝ 何時ですか。',sayE='What time is it?')
C(u,'「あなたは何時にねますか。」になるように、（　）に入る言葉をえらびなさい。\n(　　) do you go to bed?',['What time','Where','Can','What'],'What time do you 〜? ＝ 何時に〜しますか。',sayE='What time do you go to bed?')
C(u,'「あなたはハンカチを持っていますか。」になるように、（　）に入る言葉をえらびなさい。\n(　　) have a handkerchief?',['Do you','Are you','Where is','Can'],'Do you have 〜? ＝ 〜を持っていますか。',sayE='Do you have a handkerchief?')
C(u,'対話が成り立つように、（　）に入る文をえらびなさい。\nA: What time do you eat breakfast?\nB: (　　　　)',['I eat breakfast at seven.','I can eat breakfast.','It\'s on the table.','I like breakfast.'],'何時かを聞かれているので、at ＋ 時こく のある文で答える。',sayE='I eat breakfast at seven.')
C(u,'対話が成り立つように、（　）に入る文をえらびなさい。\nA: (　　　　)\nB: It\'s by the sofa.',['Where is my bag?','What time is it?','Do you like my bag?','Where do you want to go?'],'by the sofa（ソファーのそば）と場所を答えているので、Where is 〜? とたずねている。',sayE='Where is my bag?')
C(u,'対話が成り立つように、（　）に入る文をえらびなさい。\nA: I want to go to the U.K. How about you?\nB: (　　　　)',['I want to go to Vietnam.','It\'s in the U.K.','Yes, I can.','I get up at six.'],'How about you? は「あなたはどこに行きたい？」という意味になる。',sayE='I want to go to Vietnam.')
C(u,'（　）に入る言葉の組み合わせで正しいのはどれですか？\nI go to bed (①) nine.\nI want to go to Egypt (②) April.',['① at　② in','① in　② at','① on　② in','① at　② on'],'時こくは at、月は in。',sayE='I go to bed at nine. I want to go to Egypt in April.')
C(u,'日本文に合う英文はどれですか？\nわたしは上手にホッケーをすることができません。',['I can\'t play hockey well.','I don\'t like hockey.','I can play hockey well.','Can you play hockey well?'],'「〜することができません」は can\'t。',sayE="I can't play hockey well.")
C(u,'次の文のうち、大文字・小文字の使い方が正しいのはどれですか？',['I want to go to Japan in May.','I want to go to japan in May.','i want to go to Japan in May.','I want to go to Japan in may.'],'文のはじめ・I・国の名前・月の名前は大文字で始める。',sayE='I want to go to Japan in May.')
C(u,'1つだけ仲間がちがう言葉はどれですか？',['stapler','soccer','hockey','badminton'],'stapler（ホッチキス）だけが文ぼうぐ。ほかはスポーツ。')
C(u,'1つだけ仲間がちがう言葉はどれですか？',['key','China','Egypt','Korea'],'key（かぎ）だけが物の名前。ほかは国の名前。')
R(u,'わたしはふだん8時に宿題をします。','homework / usually / I / eight / my / at / do / in','I usually do my homework at eight.','時こくには at を使う。使わないのは in。')
R(u,'わたしは4月に中国に行きたいです。','to / April / go / China / want / I / on / to / in','I want to go to China in April.','to は2回使う。月には in を使うので、使わないのは on。')
R(u,'わたしのぼうしはどこにありますか。','cap / where / my / cup / is','Where is my cap?','ぼうしは cap。使わないのは cup（カップ）。')
S(u,'相手に、どこに行きたいかをたずねる英文を書きなさい。','Where do you want to go?','Where do you want to go? ＝ あなたはどこに行きたいですか。',sayE='Where do you want to go?')
S(u,'相手に、何時に起きるかをたずねる英文を書きなさい。','What time do you get up?','What time do you get up? ＝ あなたは何時に起きますか。',sayE='What time do you get up?')
