// =============================================================
// 今日のニュース（この日付の時点で調べた内容）。毎朝の自動更新で入れ替わります。
// 各項目3記事。いま話題になっている新しい情報を選んでいます。
// 記事ごとに：region（日本 か 世界）/ telop / title / summary / detail（スポーツなどの短い説明）/
//   world（日本発信のものだけ：世界からどう見られているか・世界の似たもの）/ sources
// 「今日の天気」と「占い」はアプリが自動で作るので、ここには入れません。
// 「四季と暦」は、節気と旬をアプリが自動で足すので、ここには季節のニュースを1件だけ入れます。
// =============================================================
window.KURAGE_NEWS = {
  "date": "2026-12-18",
  "sections": {
    "today": [
      {
        "region": "日本",
        "telop": "国の税収 初の90兆円超",
        "title": "今年度の国の税収、初めて90兆円を超える見通し",
        "summary": "当初の見込みを上回り、法人税や所得税、消費税が増えたことが主な理由です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de92987"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "盗まれた半導体 発見",
        "title": "アメリカで盗まれたトレーラーから、2億ドルを超えるエヌビディアの半導体が見つかる",
        "summary": "カリフォルニア州で見つかったトレーラー2台に積まれていた半導体は、日本円で320億円を超えるとされています。",
        "detail": "エヌビディアは、AIを動かすコンピューターに欠かせない半導体をつくるアメリカの会社です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93195"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "北海道 暴風と猛吹雪",
        "title": "北海道では18日から暴風が吹き、猛吹雪のおそれ",
        "summary": "気象予報士が注意点を解説しています。最新の気象情報に注意が必要です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93223"
          }
        ]
      }
    ],
    "ishikawa": [
      {
        "region": "日本",
        "telop": "金沢の初雪 記録的遅さ",
        "title": "金沢の初雪、記録的に遅くなる可能性　23日以降なら110年ぶりの記録更新",
        "summary": "これまでで最も遅い初雪は12月22日です。週明けのあとは気温が高めになる見込みと伝えられています。",
        "sources": [
          {
            "name": "北國新聞",
            "url": "https://www.hokkoku.co.jp/articles/-/2324914"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "玉川図書館 18日から",
        "title": "金沢市玉川図書館の改修が完了、18日から先行オープン",
        "summary": "カフェを移し、学習スペースを広げ、自動貸出機も入りました。",
        "sources": [
          {
            "name": "北國新聞",
            "url": "https://www.hokkoku.co.jp/articles/-/2324318"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "スマホのルール 児童が",
        "title": "宝達志水町の小学校で、児童がスマホやSNSの使い方のルールを話し合う",
        "summary": "SNSのトラブルを防ごうと、子どもたちが自分たちで決まりを考えました。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93196"
          }
        ]
      }
    ],
    "kosodate": [
      {
        "region": "日本",
        "telop": "出産無償化 大筋了承",
        "title": "出産費用の無償化、基本の単価55万円程度とする制度設計を国の審議会が大筋で了承",
        "summary": "医師や看護師の人数など、病院の受け入れ態勢に応じて加算する方針です。始まった当初は、地域の平均費用に応じて単価を調整する案も示されました。",
        "sources": [
          {
            "name": "産経新聞（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/6e681f9be7043d42a5e601b156e5528514378bb7"
          },
          {
            "name": "テレビ朝日系（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/b3a6160063d77dac339ba41ea5311995219d500e"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "分べん休止で妊婦を支援",
        "title": "島根県浜田市、病院の分べん休止に合わせて妊産婦を支える補正予算を可決",
        "summary": "来年4月から市内の病院が出産の受け入れを休むため、妊産婦を支援する事業費などを盛り込みました。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93190"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "病院内保育所でクリスマス",
        "title": "静岡県藤枝市の病院の中にある保育所で、クリスマス会",
        "summary": "市立病院の中にある保育所で、子どもたちがクリスマス会を楽しみました。",
        "detail": "病院内保育所は、夜勤もある医療スタッフが安心して働けるよう、職場の中に作られた保育所です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de92934"
          }
        ]
      }
    ],
    "kids": [
      {
        "region": "日本",
        "telop": "ARで災害を疑似体験",
        "title": "AR（拡張現実）を使って、地震や水害の怖さを体験する防災講座",
        "summary": "山口県美祢市の小学校で、子どもたちと地域の人が、災害に備える大切さを学びました。",
        "detail": "ARは、カメラの映像にコンピューターの絵を重ねて、目の前にあるように見せる技術です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93128"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "模擬投票で選挙を学ぶ",
        "title": "小学校で選挙の出前講座、模擬投票で選挙のしくみを体験",
        "summary": "北海道釧路市の小学校で、将来投票する子どもたちが選挙について学びました。",
        "detail": "日本では、18歳になると選挙で投票できます。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93116"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "縁起物「宝来」づくり",
        "title": "和歌山県高野町の小学生が、新年の縁起物の切り絵「宝来」づくり",
        "summary": "高野山の小学校で、全校の子どもたちが、玄関や床の間に飾る切り絵を作りました。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93025"
          }
        ]
      }
    ],
    "sports": [
      {
        "region": "日本",
        "telop": "りくりゅう プロスポーツ大賞",
        "title": "フィギュアスケートペアの「りくりゅう」が日本プロスポーツ大賞に",
        "summary": "三浦璃来さんと木原龍一さんのペアは、ミラノ・コルティナ五輪で日本のペアとして初めての金メダルを取りました。フィギュアの選手が大賞に選ばれるのは初めてと伝えられています。",
        "detail": "ペアは、男女2人で滑る種目です。男性が女性を高く持ち上げるリフトや、投げてジャンプさせるスロージャンプが見どころです。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93326"
          },
          {
            "name": "THE DIGEST（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/ed869fb5c3e3bad341b82082c4d1d34758a56f3a"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "群馬 12勝目",
        "title": "バレーボールSVリーグ女子、群馬が姫路を3対1で破って12勝目",
        "summary": "群馬は12勝3敗、姫路は11勝6敗となりました。",
        "detail": "SVリーグは日本のバレーボールのトップリーグです。バレーは先に3セットを取ったチームの勝ちです。",
        "sources": [
          {
            "name": "共同通信（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/807ac5e38d02dff624da86ef18f28d9b000ed8f6"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "U-18日本 韓国に惜敗",
        "title": "サッカーU-18日本代表、SBS杯の初戦で韓国に1対3で敗れる",
        "summary": "後半に続けて点を取られ、突き放されました。監督は「悔しい負け」と話しています。",
        "detail": "U-18は「18歳以下」という意味で、高校生年代の日本代表です。",
        "sources": [
          {
            "name": "スポーツ報知（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/1309d9cf71e5021e73b250a0cd7e575428d261fb"
          }
        ]
      }
    ],
    "music": [
      {
        "region": "日本",
        "telop": "夢を追う人への応援歌",
        "title": "ONE LOVE ONE HEARTが新曲「拝啓 大人の少年たちよ」のミュージックビデオを公開",
        "summary": "夢を追い続ける人に向けた応援歌です。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/703433"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "曽我部恵一の新曲",
        "title": "曽我部恵一さんの新曲、コントライブのテーマ曲として20日に配信",
        "summary": "とても難産だったという曲で、お笑いのコントライブのテーマ曲になっています。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/703427"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "ふぉ～ゆ～ いきなりベスト",
        "title": "ふぉ～ゆ～、これまでの26曲を詰め込んだ「いきなり、ベスト。」をリリース",
        "summary": "あわせて、ファンが好きな曲を選ぶ「楽曲総選挙」の企画も始まりました。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/703436"
          }
        ]
      }
    ],
    "science": [
      {
        "region": "日本",
        "telop": "シジミの良し悪しを音で",
        "title": "出荷に向かないシジミを、落としたときの音でAIが見分ける",
        "summary": "島根大学などのチームが実証実験に成功したと発表しました。選別を自動で行う装置の開発を目指しています。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93277"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "新しい光免疫療法 治験",
        "title": "がん細胞を光で壊す新しい光免疫療法、神戸大学などで治験が始まる",
        "summary": "がん細胞の表面にある「PD-L1」というたんぱく質をねらい、レーザー光を当てて壊すしくみです。",
        "detail": "治験は、新しい治療が安全で効くかどうかを、患者さんの協力で確かめる試験です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de92756"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "CO2からプラスチック",
        "title": "二酸化炭素を原料にしてプラスチックをつくる新技術、理化学研究所などが発表",
        "summary": "地球温暖化の原因となる二酸化炭素を、ものづくりの材料として使う研究です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261218de93410"
          }
        ]
      }
    ],
    "anatomy": [
      {
        "region": "日本",
        "telop": "異常細胞の見張り役",
        "title": "体の中の異常な細胞を、まわりの細胞が見つけて取り除く「見張り」のしくみを発見",
        "summary": "大阪大学のグループが、ゼブラフィッシュの受精卵で見つけました。人の体でも同じようなしくみが働いている可能性があるとしています。",
        "detail": "ゼブラフィッシュは体が透けて見える小さな魚で、体のしくみを調べる研究によく使われます。",
        "sources": [
          {
            "name": "ABCニュース（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/9997e7739a6525255c22542c38d2bbaab3f91e3e"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "肝臓は再生する臓器",
        "title": "体の中でいちばん大きな臓器「肝臓」は、一部を失っても元の重さに戻る",
        "summary": "栄養をためたり、胆汁をつくったり、アルコールや薬を分解したりと、たくさんの仕事をしています。",
        "detail": "肝臓は、おなかの右上、横隔膜のすぐ下にあります。",
        "sources": [
          {
            "name": "ナゾロジー図鑑",
            "url": "https://nazology.kusuguru.co.jp/zukan/karada/kanzo"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "胃の壁は5層",
        "title": "食べ物をためて混ぜる「胃」、食後は1〜1.5リットルほどにふくらむ",
        "summary": "胃の中は強い酸性ですが、粘液が胃の壁を守っています。",
        "detail": "胃は、食べ物を胃液と混ぜて、少しずつ小腸へ送り出します。壁は5つの層でできています。",
        "sources": [
          {
            "name": "ナゾロジー図鑑",
            "url": "https://nazology.kusuguru.co.jp/zukan/karada/ibukuro"
          }
        ]
      }
    ],
    "phyto": [
      {
        "region": "世界",
        "telop": "台湾の薬草「青草」",
        "title": "台湾には「青草」と呼ばれるハーブで体調を整える習慣、台北の老舗薬草店を紹介",
        "summary": "寝不足や目の疲れなど、悩みに合わせた青草茶が紹介されています。",
        "sources": [
          {
            "name": "CREA WEB（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/64a1aefa3e7c54929fe07d2a95ca2f8bb30a1382"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "CICAのハーブティー",
        "title": "美容向けのCICAハーブティーが新発売",
        "summary": "ゴツコラ（CICA）は、アーユルヴェーダや漢方などで古くから使われてきたハーブとされています。",
        "detail": "ゴツコラは「ツボクサ」とも呼ばれるセリ科の植物です。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000129.000005289.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "生薬の温活入浴剤",
        "title": "寒さで冷えた体に、生薬やミネラルを使った冬の入浴剤",
        "summary": "生薬系やミネラル系の、温まりを楽しめる入浴剤が紹介されています。",
        "sources": [
          {
            "name": "VOCE（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/56caf3f36d916554483d2bcf5cf77482b742ebd3"
          }
        ]
      }
    ],
    "aroma": [
      {
        "region": "日本",
        "telop": "香水の香りをお香に",
        "title": "日本香堂のフレグランスブランド「nowas」から、お香4種を発売",
        "summary": "オードパルファムの4つの香りを、お香で表現しました。12月18日発売です。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000120.000049915.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "カシスの新しい香水",
        "title": "KT36.5℃ CLASSICの新しい香水「Colette」、21日発売",
        "summary": "カシスを中心にしたフルーティーフローラルの香りです。",
        "detail": "フルーティーフローラルは、果物の甘さと花の香りを合わせた、人気の香りのタイプです。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000010.000141587.html"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "日本のヒノキの香り",
        "title": "イタリア・フィレンツェのブランドが、日本のヒノキをイメージしたホームフレグランスを日本で先行発売",
        "summary": "VRANJES FIRENZEの新作「BOSCO DI HINOKI」です。",
        "detail": "「ボスコ」はイタリア語で「森」という意味です。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000014.000169557.html"
          }
        ]
      }
    ],
    "sinary": [
      {
        "region": "日本",
        "telop": "COLLAGEN ZJ ひざと肌",
        "title": "COLLAGEN ZJは、ひざ関節・筋肉量・肌の弾力について届け出た機能性表示食品",
        "summary": "1本にコラーゲンペプチド4,000mgと、プロテオグリカン・コラーゲン複合体40mg。複合体の原料はサケの鼻の軟骨です。",
        "detail": "話したくなる豆知識：サケの鼻の軟骨は「氷頭（ひず）」と呼ばれ、酢の物の「氷頭なます」は北国のお正月料理として知られます。",
        "sources": [
          {
            "name": "シナリー公式サイト（COLLAGEN ZJ）",
            "url": "https://www.sinary.com/products/item.aspx?id=CZJ"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "パル ブランのローズマリー",
        "title": "パルファン ブランには、ローズマリーやダマスクローズなど植物の精油",
        "summary": "ローズマリー葉油、ダマスクバラ花油、レモン果皮油などの天然の精油が、エタノールと合わせて使われています。",
        "detail": "話したくなる豆知識：ローズマリーの名前は、ラテン語で「海のしずく（海の露）」という意味の言葉からといわれます。海辺の崖に多いことが由来とされます。",
        "sources": [
          {
            "name": "シナリー公式サイト（パルファン ブラン）",
            "url": "https://sinary.com/products/item.aspx?id=PA-2"
          },
          {
            "name": "コトバンク（ローズマリー）",
            "url": "https://kotobank.jp/word/%E3%82%8D%E3%83%BC%E3%81%9A%E3%81%BE%E3%82%8A%E3%83%BC-3176567"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "肌のしくみ⑧ 最大の器官",
        "title": "肌（皮膚）は、体でいちばん大きな器官ともいわれます",
        "summary": "体全体を包んで守るいちばん外側の器官です。シナリーは、肌がもともと持つ力を大切にし、効果効能はひかえめにする考え方を公式サイトで説明しています。",
        "detail": "話したくなる豆知識：重さで比べると、体の中でいちばん大きな臓器は肝臓。でも皮膚を「器官」として数えると、皮膚がいちばんとする見方があります。",
        "sources": [
          {
            "name": "ナゾロジー図鑑（肝臓）",
            "url": "https://nazology.kusuguru.co.jp/zukan/karada/kanzo"
          },
          {
            "name": "シナリー公式サイト（About）",
            "url": "https://www.sinary.com/concept.aspx"
          }
        ]
      }
    ],
    "realestate": [
      {
        "region": "日本",
        "telop": "賃料査定をシステムで",
        "title": "賃貸管理ソフト「ITANDI 賃貸管理」に、データを使った賃料査定の機能",
        "summary": "12月17日から、物件の管理画面で賃料の査定ができるようになりました。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000445.000014691.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "愛知の人気駅は新栄町",
        "title": "アットホームの賃貸・駅ランキング愛知県編、閲覧数1位は「新栄町」駅",
        "summary": "名古屋市営地下鉄東山線の駅です。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000815.000051123.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "愛犬のために住まい改修",
        "title": "愛犬家1777人の調査、45.1%が愛犬のために住まいの設備や内装を変更",
        "summary": "大型犬の飼い主では61.5%にのぼりました。賃貸に住む人でも32.6%が変えていたと伝えられています。",
        "detail": "ペットと暮らしやすい設備は、賃貸物件の選ばれる理由にもなります。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000072.000078906.html"
          }
        ]
      }
    ],
    "nutrition": [
      {
        "region": "世界",
        "telop": "天然の着色料と血圧",
        "title": "「天然」の食品着色料でも、多くとる人は高血圧のリスクが高かったという研究",
        "summary": "最も多くとっていた人は、最も少ない人より7年間で高血圧になるリスクが平均39%高かったと報じられています。野菜を丸ごと食べた場合は関係が見られませんでした。【根拠の強さ：中くらい。観察研究で、原因とまでは言えません】",
        "sources": [
          {
            "name": "CNN.co.jp（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/15b12e926a16d9e11364dd2a6c74e9a1bf36e270"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "納豆は週に数パック",
        "title": "65歳以上の男性約1500人を12年追跡、納豆を週に数パック食べる人は死亡リスクが約40%低い",
        "summary": "毎日食べることによる上乗せは、はっきりとは確認されなかったと報じられています。【根拠の強さ：中くらい。観察研究で、原因とまでは言えません】",
        "sources": [
          {
            "name": "プレジデントオンライン（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/6639be89a575f2bd85b4a17febaeca96e7fda695"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "ナッツは一日一つかみ",
        "title": "一日30〜35グラムほどのナッツが、高血圧のリスクの低さと関係",
        "summary": "いくつもの研究をまとめたメタ分析の結果と伝えられています。【根拠の強さ：中くらい。研究をまとめたものですが、もとは観察研究が中心です】",
        "detail": "ナッツには、マグネシウムやカリウム、良質な脂質などが含まれています。",
        "sources": [
          {
            "name": "ELLE（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/7aa0d332aff0ef3e783c83f6349be73bf066fed7"
          }
        ]
      }
    ],
    "spiritual": [
      {
        "region": "日本",
        "telop": "今日は友引",
        "title": "12月18日は六曜の「友引」",
        "summary": "お祝いごとにはよいとされ、お葬式は避けられることが多い日です。",
        "detail": "暦の吉凶は言い伝えなので、楽しむ程度に。",
        "sources": [
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/2026/12/tomobiki"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "冬至は「ん」で運盛り",
        "title": "22日の冬至に向けて、「ん」のつく食べ物で運を呼びこむ「運盛り」",
        "summary": "かぼちゃは「なんきん」で「ん」が2つ。にんじん、れんこん、ぎんなんなども縁起がよいとされます。",
        "detail": "冬至は「一陽来復」ともいい、この日を境に運が上向くと考えられてきました。",
        "sources": [
          {
            "name": "FNNプライムオンライン（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/70f954df233fa8e2275e179d9308bc8462e12a4b"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "運盛りの味をふるさとから",
        "title": "岡山県瀬戸内市、冬至の「運盛り」にちなんだふるさと納税の味覚を紹介",
        "summary": "うどんやちりめん、きびだんごなど、地元の味が紹介されています。",
        "detail": "うどんは昔「うんどん」と呼ばれていたので、運盛りの仲間に入るといわれます。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000196.000184040.html"
          }
        ]
      }
    ],
    "legend": [
      {
        "region": "日本",
        "telop": "マイナでの本人確認禁止？",
        "title": "「マイナンバーカードでの本人確認が禁止される」は誤り",
        "summary": "まとめサイトの見出しから広がった話です。実際は、カードの画像を送るなどの非対面の確認方法をやめる方針で、ICチップを読み取る確認は続けられると報じられています。",
        "detail": "判定：誤り。2025年に検証された話題ですが、くり返し広がることがあります。",
        "sources": [
          {
            "name": "日本ファクトチェックセンター",
            "url": "https://www.factcheckcenter.jp/fact-check/politics/false-mynumber-verification-banned-2/"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "マイナ偽造で334億円？",
        "title": "「偽造マイナンバーカードで4か月に334億円盗まれた」は誤り",
        "summary": "この金額は、警察庁が公表したSNS型投資詐欺の被害額で、マイナンバーカードとは関係ありません。",
        "detail": "判定：誤り。数字は、どこから出たものかを確かめると見分けやすくなります。",
        "sources": [
          {
            "name": "日本ファクトチェックセンター",
            "url": "https://www.factcheckcenter.jp/fact-check/economics/false-334-billion-yen-fraud-mynacard/"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "「人工地震」はデマ",
        "title": "地震のたびに広がる「人工地震」の話、政府も注意を呼びかけ",
        "summary": "今年の熊本の地震でも、AIで作った偽の動画などとともに広がりました。",
        "detail": "判定：根拠なし。地震の情報は、気象庁など公式の発表で確かめましょう。",
        "sources": [
          {
            "name": "FNNプライムオンライン（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/4ae614546a1a5da5867ce5234b7e99ec1001cec3"
          }
        ]
      }
    ],
    "season": [
      {
        "region": "日本",
        "telop": "名古屋港のイルミネーション",
        "title": "名古屋港を冬のイルミネーションが彩る",
        "summary": "港の夜を、たくさんの光がきらびやかに飾っています。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261217de93171"
          }
        ]
      }
    ]
  }
};
