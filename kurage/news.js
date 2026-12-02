// =============================================================
// 今日のニュース（この日付の時点で調べた内容）。毎朝の自動更新で入れ替わります。
// 各項目3記事。いま話題になっている新しい情報を選んでいます。
// 記事ごとに：region（日本 か 世界）/ telop / title / summary / detail（スポーツなどの短い説明）/
//   world（日本発信のものだけ：世界からどう見られているか・世界の似たもの）/ sources
// 「今日の天気」と「占い」はアプリが自動で作るので、ここには入れません。
// 「四季と暦」は、節気と旬をアプリが自動で足すので、ここには季節のニュースを1件だけ入れます。
// =============================================================
window.KURAGE_NEWS = {
  "date": "2026-12-03",
  "sections": {
    "today": [
      {
        "region": "世界",
        "telop": "キム総書記が訪中",
        "title": "北朝鮮のキム・ジョンウン総書記が中国を訪れ、習近平国家主席と会談",
        "summary": "アメリカとの首脳会談を見すえた動きではないかとみられています。",
        "world": "中国は北朝鮮にとっていちばん大きな後ろだてで、米朝が話し合う前に中国と足並みをそろえるのは、これまでにもあった流れです。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de85304"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "春闘「6％中心」",
        "title": "連合、来年の春闘で「6％を中心に5％以上」の賃上げを求める方針",
        "summary": "一方で、続く賃上げに「賃上げ疲れ」を感じる企業もあり、どう広げるかが課題です。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de85307"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "不正アクセスで情報流出か",
        "title": "テレビ東京で最大62万件あまり、ビューカードでも個人情報が漏れたおそれ",
        "summary": "どちらも外部からの不正アクセスが原因です。あやしいメールやSMSに気をつけましょう。",
        "sources": [
          {
            "name": "NHK（テレビ東京）",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de85339"
          },
          {
            "name": "NHK（ビューカード）",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de85157"
          }
        ]
      }
    ],
    "ishikawa": [
      {
        "region": "日本",
        "telop": "書道が無形文化遺産に",
        "title": "日本の「書道」がユネスコの無形文化遺産に。石川の関係者からも喜びの声",
        "summary": "「世界に広がっていく」と期待する声が上がっています。",
        "world": "筆と墨で文字を芸術にする文化は、中国や韓国にもあり、海外でも「SHODO」として習う人がふえています。",
        "sources": [
          {
            "name": "Yahoo!ニュース（テレビ金沢）",
            "url": "https://news.yahoo.co.jp/articles/e4946888f348567fcbd96c9008348aca4ff2daf6"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "インフル 金沢で2倍近く",
        "title": "インフルエンザの患者がふえ続け、金沢市では前の週の2倍近くに",
        "summary": "県内3つの小学校で集団かぜも出ています。手洗いと早めの休養を。",
        "sources": [
          {
            "name": "Yahoo!ニュース（MRO北陸放送）",
            "url": "https://news.yahoo.co.jp/articles/0b2dc4f9ebf419a657a27470a3d32f241491a08e"
          },
          {
            "name": "Yahoo!ニュース（北國新聞）",
            "url": "https://news.yahoo.co.jp/articles/e8a9b42327c979ec007937cf5485521cda1dd9d8"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "マック鈴木さんが授業",
        "title": "元メジャーリーガーのマック鈴木さん、七尾市の小学生に特別授業",
        "summary": "「頑張ったからすべてが叶うとは言えない。それでも諦めないで」と話しました。",
        "sources": [
          {
            "name": "Yahoo!ニュース（石川テレビ）",
            "url": "https://news.yahoo.co.jp/articles/e15e19e7878c88faed1febef3e8a6fd452480f4a"
          }
        ]
      }
    ],
    "kosodate": [
      {
        "region": "日本",
        "telop": "保育料は経費？裁判",
        "title": "「保育料を必要経費に」と国を訴えた裁判、東京地裁で結審",
        "summary": "働くための費用か、生活のための費用か。判決が注目されます。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de84848"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "小1のガイドブック",
        "title": "東京都、小学校入学前後の親子向けデジタルガイドブック「はじめていっぽ」を公開",
        "summary": "小1の保護者の約半数が、入学前から学校生活に不安を感じていたことが背景です。",
        "sources": [
          {
            "name": "リセマム",
            "url": "https://resemom.jp/article/2026/12/02/88520.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "園児とサンタが交通安全",
        "title": "奈良で、保育園の子どもたちがサンタと一緒に飲酒運転の防止を呼びかけ",
        "summary": "年末に向けて、かわいい声でドライバーに安全運転をお願いしました。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de85179"
          }
        ]
      }
    ],
    "kids": [
      {
        "region": "日本",
        "telop": "自分でとったそばを打つ",
        "title": "青森県黒石市の小学生、自分たちで収穫した「牡丹そば」でそば打ち",
        "summary": "地元の特産のそばを、育てるところから体験しました。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de85076"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "お正月の「花もち」",
        "title": "岐阜県高山市の小学生が、飛騨のお正月飾り「花もち」づくりを体験",
        "summary": "木の枝に紅白のおもちをつけて、花がさいたように飾ります。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de84775"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "たたら製鉄を体験",
        "title": "島根県奥出雲町の小学生が、昔ながらの鉄づくり「たたら」を体験",
        "summary": "炎が上がる炉の前で、町の人たちに支えられながら学びました。",
        "sources": [
          {
            "name": "Yahoo!ニュース（みんなの経済新聞）",
            "url": "https://news.yahoo.co.jp/articles/8a28dbf38132584ef21e2bfd05a48fecffad99f0"
          }
        ]
      }
    ],
    "sports": [
      {
        "region": "世界",
        "telop": "八村 ダンク2発で15点",
        "title": "NBA、八村塁選手が15得点。クリッパーズは連敗を7で止め、今季初めての敵地勝利",
        "summary": "八村選手はアメリカのプロバスケットボールNBAで活躍する、富山県出身のフォワードです。",
        "sources": [
          {
            "name": "Yahoo!ニュース（スポニチ）",
            "url": "https://news.yahoo.co.jp/articles/a1aa7076f542004c8724780f19b663c0ff968de8"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "鈴木唯人 50m独走ゴール",
        "title": "ドイツのフライブルク、鈴木唯人選手が約50mのドリブル独走から先制ゴール",
        "summary": "今季6点目でチームの勝利に貢献しました。フライブルクはドイツ1部ブンデスリーガのクラブです。",
        "sources": [
          {
            "name": "Yahoo!ニュース（フットボールチャンネル）",
            "url": "https://news.yahoo.co.jp/articles/336c1a0a7458eb0f28ffa2d8f1c92e3993082ef3"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "白鳥大珠がTKO勝ち",
        "title": "格闘技ONE、白鳥大珠選手がシュートボクシング王者の手塚翔太選手に2回TKO勝ち",
        "summary": "ONEはアジア発の大きな格闘技団体で、日本でも大会が開かれています。",
        "sources": [
          {
            "name": "Yahoo!ニュース（日刊スポーツ）",
            "url": "https://news.yahoo.co.jp/articles/9efea4f89571a00dd38cccf580c068c7394bb748"
          }
        ]
      }
    ],
    "music": [
      {
        "region": "世界",
        "telop": "Spotify 2026年まとめ",
        "title": "Spotifyの2026年ランキング発表。ミセス、米津玄師、M!LK、back number、嵐、Adoらが上位に",
        "summary": "1年間でいちばん聴かれた曲やアーティストがわかります。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/700865"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "ラルクの新曲",
        "title": "L'Arc-en-Ciel、約2年ぶりの新曲「総天然色」を配信。MVも公開",
        "summary": "ラルク・アン・シエルはフランス語で「虹」という意味です。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/700618"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "FNS歌謡祭 第1夜",
        "title": "「2026FNS歌謡祭」第1夜。M!LK、ミセス、ちいかわ、Snow Man、桑田佳祐さんらが出演",
        "summary": "歌う時間と曲目も発表されています。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/700655"
          }
        ]
      }
    ],
    "science": [
      {
        "region": "世界",
        "telop": "惑星の「もや」と生命",
        "title": "遠い惑星をおおう「もや」が水に出会うと、生命の材料に近い物質ができた",
        "summary": "実験で作ったもやを水にひたすと、糖やアミノ酸にかかわる分子の候補がたくさん現れました。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/213526"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "暗黒物質の周期表",
        "title": "見えない「暗黒物質」にも、独自の原子や周期表があるかもしれない",
        "summary": "計算で、暗黒物質の世界にも原子のようなものができうると示されました。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/213518"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "テッポウエビのヘルメット",
        "title": "「ヘルメット」をなくしたテッポウエビは、仲間の衝撃波でふらつく",
        "summary": "はさみで衝撃波を出すテッポウエビは、頭の殻で自分の身を守っていたようです。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/212894"
          }
        ]
      }
    ],
    "anatomy": [
      {
        "region": "日本",
        "telop": "イモリの再生と人の遺伝子",
        "title": "人の祖先が手放した遺伝子の仲間を、イモリは手足の再生に使っていた",
        "summary": "筑波大学と宇都宮大学のチームが、再生の出だしを後押ししている可能性を示しました。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/213506"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "空腹でも頭は働く",
        "title": "食事をぬいても、健康な大人の注意力や記憶力はほとんど変わらなかった",
        "summary": "70をこえる実験をまとめた結果です。ただし子どもや病気のある人は別に考えましょう。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/213558"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "急なダイエットは筋肉も",
        "title": "急に体重を落とすほど、減った体重の中のタンパク質（筋肉など）の割合が大きくなる",
        "summary": "ゆっくり減らすときにくらべて、その割合は2倍になりました。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/213566"
          }
        ]
      }
    ],
    "phyto": [
      {
        "region": "日本",
        "telop": "2つの生薬の便秘薬",
        "title": "大黄（ダイオウ）と甘草（カンゾウ）の2つの生薬でできた漢方便秘薬が新発売",
        "summary": "「大黄甘草湯」という昔からある処方です。オンラインのサービスで12月2日から。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000053.000054126.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "漢方薬局の今",
        "title": "漢方の全国学術総会で、規制の影響に悩む漢方薬局の声",
        "summary": "薬局で作る漢方薬を後押しする指針の見直しも話題になりました。",
        "sources": [
          {
            "name": "薬事日報",
            "url": "https://www.yakuji.co.jp/entry142442.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "北海道は生薬の産地",
        "title": "漢方薬の原料となる生薬、北海道が一大産地に",
        "summary": "若い世代のストレスや冷え症で漢方の需要がふえ、大手企業も栽培に乗り出しています。",
        "world": "生薬の原料は約8割が中国産。国内で育てる動きは、安定して届けるための大切な一歩です。",
        "sources": [
          {
            "name": "Yahoo!ニュース（HBC）",
            "url": "https://news.yahoo.co.jp/articles/0b9dacac9eeb8c14c160968af5ca2653f66f82bc"
          }
        ]
      }
    ],
    "aroma": [
      {
        "region": "日本",
        "telop": "お茶の香りのアロマストーン",
        "title": "天然石にオイルをたらして楽しむ、お茶の香りのアロマストーンが12月10日発売",
        "summary": "火も電気も使わないので、机やまくらもとに気軽に置けます。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000437.000073257.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "ひと足早い「さくら」",
        "title": "植物精油も入った消臭芳香剤から、さくらがテーマの香りが12月11日に数量限定で",
        "summary": "冬のうちに、春を感じる香りです。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000631.000010075.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "8種の精油のロールオン",
        "title": "8種類のオーガニック精油を3％配合したロールオン香油、追加製造分を販売",
        "summary": "12月12日から14日には長野県諏訪市でポップアップも開かれます。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000010.000137117.html"
          }
        ]
      }
    ],
    "sinary": [
      {
        "region": "日本",
        "telop": "パルファン ブラン",
        "title": "白いパルファン「ブラン」には、ローズマリーとベルガモットの精油",
        "summary": "天然香料だけでつくる「パルファン」の白です。58mLで税込5,720円。",
        "detail": "話したくなる豆知識：ローズマリーはラテン語で「海のしずく」。ベルガモットはイタリアの町ベルガモが名前の由来という説があります。",
        "sources": [
          {
            "name": "シナリー公式サイト（パルファン）",
            "url": "https://sinary.com/products/item.aspx?id=PA-2"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "ヒノキチオールの由来",
        "title": "ヘアカラーに入るヒノキチオールは「ヒノキ」由来で、配合目的は髪のコンディショニング",
        "summary": "シナリーの成分表には、由来と配合目的がいっしょに書かれています。",
        "detail": "話したくなる豆知識：ヒノキチオールは、1936年に日本の化学者・野副鉄男が台湾ヒノキから見つけた成分です。",
        "sources": [
          {
            "name": "シナリー公式サイト（ヘアカラー）",
            "url": "https://www.sinary.com/products/item.aspx?id=RH"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "肌のしくみ②",
        "title": "肌のしくみ②：いちばん外側の「角層」は、ラップ1枚ほどのうすさ",
        "summary": "表皮のいちばん上の角層が、水分を守り、外からの刺激をふせいでいます。シナリーは、この肌本来の力を大切にしたいと考えています。",
        "detail": "話したくなる豆知識：角層の厚さは約0.02mm。表皮の細胞は、生まれてから約4週間かけて表面にあがり、やがて自然にはがれます。",
        "sources": [
          {
            "name": "シナリー公式サイト（スキンケア）",
            "url": "https://www.sinary.com/products/skincare.aspx"
          }
        ]
      }
    ],
    "realestate": [
      {
        "region": "日本",
        "telop": "自然死は原則告げなくてよい",
        "title": "人が亡くなった部屋、自然死なら原則として告げなくてよい。国の指針の線引き",
        "summary": "国土交通省は、自然死も3年間は告げる必要があるという受けとめを「よくある誤解」としています。",
        "sources": [
          {
            "name": "Yahoo!ニュース（マネーの達人）",
            "url": "https://news.yahoo.co.jp/articles/f28adfc91a0c65cddc0d296197809d7d25c3ffa2"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "相続した築古アパート",
        "title": "築40年、駅から徒歩20分、10室中4室が空室のアパートを相続したら",
        "summary": "相続専門の税理士が、持ち出しが続く物件の出口の考え方を解説しています。",
        "sources": [
          {
            "name": "Yahoo!ニュース（ゴールドオンライン）",
            "url": "https://news.yahoo.co.jp/articles/f00ba78a19271b06d38dd6b92cd698a7debf9e8d"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "東京と地方の税収格差",
        "title": "自民党の税制調査会、東京と地方の税収の差をならす方法を詰めの検討へ",
        "summary": "来年度の税制改正で、どこまで見直すかが焦点です。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de85311"
          }
        ]
      }
    ],
    "nutrition": [
      {
        "region": "世界",
        "telop": "食物繊維が足りないと",
        "title": "食物繊維がとどかないと、腸内細菌は腸を守る粘液をエサにし始めた",
        "summary": "マウスの研究です。野菜、海そう、きのこなどで食物繊維をとることが、腸のバリアを守ることにつながりそうです。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/210699"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "腸内細菌と血管",
        "title": "脳ドックを受けた人で、首の血管の動脈硬化と腸内細菌のつながりに男女の差",
        "summary": "腸の中の環境が、血管の健康ともかかわっている可能性があります。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000039.000117848.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "プレバイオティクス308人",
        "title": "プレバイオティクスを続けてとっている308人の腸内細菌を調査",
        "summary": "プレバイオティクスは、オリゴ糖や食物繊維など、腸の善玉菌のエサになるものです。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000253.000135260.html"
          }
        ]
      }
    ],
    "spiritual": [
      {
        "region": "日本",
        "telop": "今日は3つの吉日",
        "title": "今日12月3日は六曜の「仏滅」。でも神吉日・大明日・天恩日が重なる日",
        "summary": "神吉日は神さまにかかわることによい日、大明日は何をするにもよい日とされます。",
        "sources": [
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/2026/12"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "明日は大安",
        "title": "明日12月4日は「大安」。神吉日と天恩日も重なります",
        "summary": "お祝いごとや新しいことを始めたい人は、明日がおすすめです。",
        "sources": [
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/2026/12/taian"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "16日は天赦日",
        "title": "12月16日は、最上の吉日といわれる「天赦日」",
        "summary": "天赦日は年に数回だけ。お財布の使い始めなどに選ぶ人も多い日です。",
        "sources": [
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/koyomi/tenshobi"
          }
        ]
      }
    ],
    "legend": [
      {
        "region": "日本",
        "telop": "12月がたった2日の年",
        "title": "明治5年の12月は、たった2日で終わった。これは本当の話",
        "summary": "旧暦の12月3日を新しい暦の明治6年1月1日にしたためです。今日12月3日が「カレンダーの日」になった由来です。",
        "sources": [
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/dates/kinenbi/4985"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "「土葬を再検討」は誤り",
        "title": "「宮城県知事が土葬を再び検討」という投稿は誤り",
        "summary": "県は、知事が撤回してから検討はしていないと否定しています。古い話が、また広がったものです。",
        "sources": [
          {
            "name": "日本ファクトチェックセンター",
            "url": "https://www.factcheckcenter.jp/fact-check/politics/miyagi-is-no-longer-considering-the-possibility-of-direct-burial-graveyards-2026/"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "AIのにせ動画に注意",
        "title": "AIで作ったにせの画像や動画がふえている。「確かめる気はない」人がいちばん多い",
        "summary": "気になる情報は、広める前に出どころを確かめるのが大切です。",
        "sources": [
          {
            "name": "日本ファクトチェックセンター",
            "url": "https://www.factcheckcenter.jp/explainer/others/info-integrity-2026-2/"
          }
        ]
      }
    ],
    "season": [
      {
        "region": "日本",
        "telop": "お餅の値段が高いまま",
        "title": "お正月を前に、お餅の値段が高いまま。正月準備にも影響",
        "summary": "売り場では、さまざまなくふうも見られます。今は七十二候の「橘始黄（たちばなはじめてきばむ）」、たちばなの実が黄色くなるころです。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261202de85269"
          }
        ]
      }
    ]
  }
};
