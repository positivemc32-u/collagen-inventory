// =============================================================
// 今日のニュース（この日付の時点で調べた内容）。毎朝の自動更新で入れ替わります。
// 各項目3記事。いま話題になっている新しい情報を選んでいます。
// 記事ごとに：region（日本 か 世界）/ telop / title / summary / detail（スポーツなどの短い説明）/
//   world（日本発信のものだけ：世界からどう見られているか・世界の似たもの）/ sources
// 「今日の天気」と「占い」はアプリが自動で作るので、ここには入れません。
// 「四季と暦」は、節気と旬をアプリが自動で足すので、ここには季節のニュースを1件だけ入れます。
// =============================================================
window.KURAGE_NEWS = {
  "date": "2026-12-05",
  "sections": {
    "today": [
      {
        "region": "日本",
        "telop": "インフル ゆるやかに増加",
        "title": "インフルエンザの患者、ゆるやかな増加が続く。1医療機関あたり15.74人",
        "summary": "11月29日までの1週間の全国の数字です。手洗いと、具合が悪いときは早めの休養を。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261204de86590"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "ルネサスが工場買収検討",
        "title": "半導体のルネサス、シャープの亀山第2工場（三重県）の買収を検討",
        "summary": "液晶パネルをつくってきた工場の、新しい使い道として注目されています。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261204de86165"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "線状降水帯 的中は29％",
        "title": "「線状降水帯の直前予測」、的中率は29％。始める前の想定を下回る",
        "summary": "気象庁は、予測の精度を上げる取り組みを続けます。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261204de86257"
          }
        ]
      }
    ],
    "ishikawa": [
      {
        "region": "日本",
        "telop": "輪島に仮設の食料品店",
        "title": "能登半島地震で被害を受けた輪島市の中心部に、食料品の仮設商店がオープン",
        "summary": "地元の人たちの毎日の買い物を支えます。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261204de86614"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "成長戦略を前倒し見直し",
        "title": "石川県の成長戦略、地震や豪雨を受けて1年前倒しで一部を見直しへ",
        "summary": "山野知事が県議会で方針を示しました。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261204de86329"
          },
          {
            "name": "Yahoo!ニュース（テレビ金沢）",
            "url": "https://news.yahoo.co.jp/articles/9f44da1a7df3d3283312534a4be80e7fda65e46d"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "サンタの人力車",
        "title": "金沢・東山で、サンタ姿の車夫が園児24人を人力車に乗せて街を案内",
        "summary": "人力車の会社が、地域への恩返しとして10年ほど続けている取り組みです。",
        "sources": [
          {
            "name": "北國新聞",
            "url": "https://www.hokkoku.co.jp/articles/-/2310583"
          },
          {
            "name": "Yahoo!ニュース（石川テレビ）",
            "url": "https://news.yahoo.co.jp/articles/9cf1d95a7df679adc7d8a3e8896626c1ba059071"
          }
        ]
      }
    ],
    "kosodate": [
      {
        "region": "日本",
        "telop": "保育所を多機能に",
        "title": "こども家庭庁、過疎地などの保育所の「多機能化」の支援を来年度から本格的に",
        "summary": "子どもがへる地域で、保育所が放課後の居場所なども担えるようにします。",
        "sources": [
          {
            "name": "Yahoo!ニュース（福祉新聞）",
            "url": "https://news.yahoo.co.jp/articles/0e06f6239408efbbf52e92f9f39ad5f497c09079"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "園児が餅つき",
        "title": "新年を前に、滋賀県草津市のこども園で園児が餅つきに挑戦",
        "summary": "地元の大人たちと一緒に、きねと臼でつきました。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261204de86274"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "「火の用心！」パレード",
        "title": "熊本市で、園児たちが地域をまわって防火を呼びかけるパレード",
        "summary": "空気が乾く冬は、火事に気をつけたい季節です。",
        "sources": [
          {
            "name": "Yahoo!ニュース（TKUテレビ熊本）",
            "url": "https://news.yahoo.co.jp/articles/857a0045f74c57d3523afe04720b194eace797c4"
          }
        ]
      }
    ],
    "kids": [
      {
        "region": "日本",
        "telop": "きのこの「菌打ち」",
        "title": "長野県茅野市の小学生が、木になめこの菌を植える「菌打ち」を体験",
        "summary": "使った木は、御柱祭で使うナラの木を間引いたものです。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261204de86331"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "警察学校で学ぶ",
        "title": "埼玉県の小学4年生が、警察学校で事故や犯罪から身を守る方法を学ぶ",
        "summary": "ふだんは警察官の卵が勉強している学校です。",
        "sources": [
          {
            "name": "Yahoo!ニュース（テレ玉）",
            "url": "https://news.yahoo.co.jp/articles/69dbe263f2b5c6537493bbe289e09460fbe4c983"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "和紙のクリスマスツリー",
        "title": "長野県飯山市の園児が、特産の和紙「内山紙」の飾りでツリーをかざる",
        "summary": "北陸新幹線の飯山駅ができたころから続く取り組みです。",
        "sources": [
          {
            "name": "Yahoo!ニュース（テレビ信州）",
            "url": "https://news.yahoo.co.jp/articles/f3f95ce4c7e8431e417c384937a13a7285343539"
          }
        ]
      }
    ],
    "sports": [
      {
        "region": "世界",
        "telop": "U-17 ベスト8へ",
        "title": "サッカーU-17W杯、日本がコロンビアに2対1で勝ちベスト8。次はフランス",
        "summary": "1次リーグの初戦で負けた相手にリベンジしました。2大会続けてのベスト8です。",
        "detail": "コロンビアは南米王者。南米のチームは個人技がうまく、日本はスピードと組織力で上回りました。",
        "sources": [
          {
            "name": "Yahoo!ニュース（FOOTBALL ZONE）",
            "url": "https://news.yahoo.co.jp/articles/6fbdcc47da87078721bcf10cbd92ba17076a9ad9"
          },
          {
            "name": "Yahoo!ニュース（フットボールチャンネル）",
            "url": "https://news.yahoo.co.jp/articles/724c526484da79f80c71c6f2f004578c250d41aa"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "卓球 9戦全勝で準決勝",
        "title": "卓球の混合団体W杯、日本がオーストラリアにも勝ち、1次リーグ9戦全勝で準決勝へ",
        "summary": "中国・成都で開かれている大会です。",
        "sources": [
          {
            "name": "Yahoo!ニュース（時事通信）",
            "url": "https://news.yahoo.co.jp/articles/5f63b5910c7e6a3185051732384711e53433638f"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "大学サッカー 8強",
        "title": "大学サッカーの日本一を決めるインカレ、日大・中大・流経大がベスト8入り",
        "summary": "大学サッカーからは、毎年たくさんのプロ選手が生まれています。",
        "sources": [
          {
            "name": "Yahoo!ニュース（ゲキサカ）",
            "url": "https://news.yahoo.co.jp/articles/04369fa90321febcbfa23ce595a3f650ddbfd358"
          }
        ]
      }
    ],
    "music": [
      {
        "region": "日本",
        "telop": "年間チャート1位は米津",
        "title": "ビルボードジャパン2026年間チャート、総合首位は米津玄師さん",
        "summary": "BTS、ミセス、M!LKらも各部門の1位に入りました。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/701075"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "M!LKが年間アーティスト",
        "title": "TikTok Awards Japan 2026、M!LKが「アーティスト・オブ・ザ・イヤー」に",
        "summary": "「好きすぎて滅！」が大流行した1年でした。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/701277"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "NEWSのライブ音源",
        "title": "NEWSのツアー「変身」のライブ音源、全33曲を12月11日に配信",
        "summary": "ライブの熱気を、音でもう一度楽しめます。",
        "sources": [
          {
            "name": "音楽ナタリー",
            "url": "https://natalie.mu/music/news/701297"
          }
        ]
      }
    ],
    "science": [
      {
        "region": "世界",
        "telop": "「不死身の星」",
        "title": "自分が起こした超新星爆発を生きのびた「不死身の星」を発見",
        "summary": "白色矮星という星は、となりの星からガスをうばい続けて大爆発することがあります。この星は、その爆発のあとも残っていたようです。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/213381"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "タウリンで太陽電池長持ち",
        "title": "栄養ドリンクでおなじみの「タウリン」で、次世代の太陽電池が5倍以上長持ち",
        "summary": "長持ちしにくいという、次世代の太陽電池の弱点をおぎなう方法として注目されています。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/213343"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "犬は近い方を選ぶ",
        "title": "犬は、かくしたおやつが動いた先より、自分に近い方の器を選びがち",
        "summary": "16匹の犬で調べた実験です。犬の考え方のくせがわかります。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/213649"
          }
        ]
      }
    ],
    "anatomy": [
      {
        "region": "世界",
        "telop": "頭の骨の中に免疫の拠点",
        "title": "頭蓋骨の中に、脳を守る免疫の拠点とみられる「器官」が見つかる",
        "summary": "マウスの研究で、人にも似たしくみがある手がかりがあるそうです。",
        "detail": "頭蓋骨は、20個あまりの骨がパズルのように組み合わさってでき、脳をすっぽり守っています。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/198951"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "神経細胞は「何でも屋」",
        "title": "脳の神経細胞の多くは、1つの役目だけでなく、いろいろな情報に反応していた",
        "summary": "マウスの大脳の研究です。",
        "detail": "人の大脳には、百億をこえる神経細胞があるといわれます。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/212612"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "甘いと胃の入口が開く",
        "title": "ハエは甘いものを口にすると、脳が胃の入口の筋肉をゆるめて食べ続けさせていた",
        "summary": "ショウジョウバエの研究です。",
        "detail": "人の胃の入口は「噴門」といい、食べ物が食道へ逆もどりしないように、ふだんは閉じています。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/214416"
          }
        ]
      }
    ],
    "phyto": [
      {
        "region": "日本",
        "telop": "ヤマトトウキの収穫",
        "title": "福井県高浜町で、漢方の原料「ヤマトトウキ」の収穫が始まる。出荷は去年の2倍の見込み",
        "summary": "乾かした根が、冷え性などに使う漢方薬の生薬になります。12月いっぱい収穫が続きます。",
        "world": "生薬の原料の約8割は中国産で、国内で育てる動きが各地で広がっています。",
        "sources": [
          {
            "name": "Yahoo!ニュース（FBC福井放送）",
            "url": "https://news.yahoo.co.jp/articles/12e487bed7628baf2e88efdd35b8e9e52d4e8b05"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "薬草体験ツアー",
        "title": "高浜町の薬草体験ツアーに、全国から薬剤師や医師16人",
        "summary": "海の幸を使った薬膳料理も楽しみました。今後はツアーを商品にすることもめざします。",
        "sources": [
          {
            "name": "Yahoo!ニュース（福井テレビ）",
            "url": "https://news.yahoo.co.jp/articles/e4ce11de129a5ee82c6bc01079a42dfab3510e0e"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "伝統医学を広める",
        "title": "11月は「日本の伝統医学啓発月間」。漢方の価値を伝える活動に期待",
        "summary": "薬局でつくる漢方薬の処方がふえたことも紹介されています。",
        "sources": [
          {
            "name": "薬事日報",
            "url": "https://www.yakuji.co.jp/entry142530.html"
          }
        ]
      }
    ],
    "aroma": [
      {
        "region": "日本",
        "telop": "おやすみ前のブレンド",
        "title": "植物由来100％の天然精油でつくる、夜のくつろぎ用ブレンドオイル3種",
        "summary": "冬の長い夜を、香りでゆったり過ごすためのブレンドです。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000001279.000079792.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "檜と抹茶の香り",
        "title": "檜（ひのき）と抹茶。日本の美しさを表すルームフレグランスが12月4日発売",
        "summary": "アロマ調香デザイナーが、日本らしい香りを2種つくりました。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000022.000124457.html"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "ハーブの香りが再登場",
        "title": "ハーブガーデンをイメージした香りのコレクションが、2年ぶりに12月26日から数量限定で",
        "summary": "新しい年の春を感じる香りです。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000327.000072475.html"
          }
        ]
      }
    ],
    "sinary": [
      {
        "region": "日本",
        "telop": "20周年の限定パレット",
        "title": "メイクのラブレから、20周年記念の限定アイシャドウパレット",
        "summary": "「ラブレ クルール エカラット 20th アニバーサリー シャドウ限定パレット」。税込11,220円です。",
        "detail": "話したくなる豆知識：目もとを彩るお化粧は、古代エジプトでもさかんで、強い日ざしから目を守る意味もあったといわれます。",
        "sources": [
          {
            "name": "シナリー公式サイト（限定パレット）",
            "url": "https://sinary.com/products/item.aspx?id=LE20"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "三信①",
        "title": "シナリーの基本理念「三信」①：信念",
        "summary": "三信は「信念・信義・信頼」。信念は、シナリーの約束を守り、良い品をとどけ続けるグループであることです。",
        "sources": [
          {
            "name": "シナリー公式サイト（About）",
            "url": "https://www.sinary.com/concept.aspx"
          },
          {
            "name": "シナリー販社サイト",
            "url": "https://portal.sinary.com/About"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "呼吸器のしくみ②",
        "title": "呼吸器のしくみ②：気管の「せん毛」が、ほこりを外へ運ぶ",
        "summary": "のどの奥の気管には細かい毛がびっしり生え、ねばねばの粘液でとらえたほこりを、のどの方へ送り返します。だからこそ、毎日吸う空気や香りも大切にしたいものです。",
        "detail": "話したくなる豆知識：せん毛は1秒間に十数回、波のように動いて、ベルトコンベアのようにほこりを運んでいます。",
        "sources": [
          {
            "name": "シナリー公式サイト（フレグランス）",
            "url": "https://www.sinary.com/products/GoodsList?category=FRAGRANCE"
          }
        ]
      }
    ],
    "realestate": [
      {
        "region": "日本",
        "telop": "住所変更の登記が義務に",
        "title": "不動産の持ち主の住所や名前が変わったときの登記が義務に。売却や融資への影響は",
        "summary": "個人の不動産投資家に向けた解説記事です。引っこしたら登記も忘れずに。",
        "sources": [
          {
            "name": "健美家",
            "url": "https://www.kenbiya.com/ar/ns/"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "海外不動産の管理トラブル",
        "title": "海外不動産の投資が30兆円をこえる一方、買ったあとの賃貸管理のトラブルが相次ぐ",
        "summary": "入居者トラブルの放置や、根拠のわからない修繕費の請求などが報告されています。",
        "sources": [
          {
            "name": "Yahoo!ニュース（ゴールドオンライン）",
            "url": "https://news.yahoo.co.jp/articles/db4929bfa3923cdca96c96e525ad1030a107a654"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "冬のガス代をおさえる",
        "title": "冬にふえるガスの使い方、どうおさえる？",
        "summary": "ガスの使い方をおさえるくふうが紹介されています。入居者さんへの案内にも役立ちそうです。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261204de86552"
          }
        ]
      }
    ],
    "nutrition": [
      {
        "region": "日本",
        "telop": "食塩は1日10グラム前後",
        "title": "成人の食塩の平均は、男性10.5グラム、女性8.9グラム",
        "summary": "国の目標（男性7.5グラム未満、女性6.5グラム未満）より多めです。全国の調査なので、信頼できるデータです。",
        "sources": [
          {
            "name": "Yahoo!ニュース（不破雷蔵）",
            "url": "https://news.yahoo.co.jp/expert/articles/eb90354a8dbc36ef7ebdd59978dd64898e456767"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "クレアチンと筋肉",
        "title": "運動しない45〜65歳でも、クレアチンを12週間とると筋肉の量と筋力がふえた",
        "summary": "小さな規模の試験なので、エビデンスはまだ中くらいです。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/199510"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "腸活と心",
        "title": "腸活を、ストレスや気分、睡眠のために意識する人がふえている",
        "summary": "12月4日に発表された意識調査です。研究ではなくアンケートの結果です。",
        "sources": [
          {
            "name": "PR TIMES",
            "url": "https://prtimes.jp/main/html/rd/p/000000006.000186640.html"
          }
        ]
      }
    ],
    "spiritual": [
      {
        "region": "日本",
        "telop": "今日は赤口",
        "title": "今日12月5日は六曜の「赤口」。吉日の「天恩日」でもあります",
        "summary": "赤口は、お昼の前後だけが吉とされる日です。",
        "sources": [
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/tomorrow"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "今日のボイドタイム",
        "title": "星占いでは、今日は午前7時40分から午後2時18分までが「ボイドタイム」",
        "summary": "月がどの星座にも入っていない時間で、大事な決めごとは避けるとよいとされます。",
        "sources": [
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/2026/12/horoscope"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "次の大安は9日",
        "title": "次の大安は12月9日。15日は大安と一粒万倍日が重なります",
        "summary": "大事な予定は、カレンダーを見ながら決めてみては。",
        "sources": [
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/2026/12/taian"
          }
        ]
      }
    ],
    "legend": [
      {
        "region": "世界",
        "telop": "モーツァルト毒殺説",
        "title": "今日12月5日はモーツァルトの命日。「サリエリに毒殺された」説は、確かな証拠なし",
        "summary": "うわさは、映画「アマデウス」などで広まりました。サリエリはその後も若い音楽家を育てています。",
        "sources": [
          {
            "name": "Classical Music",
            "url": "https://www.classical-music.com/features/composers/10-mozart-myths"
          },
          {
            "name": "ベストカレンダー",
            "url": "https://bestcalendar.jp/tomorrow"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "ピーナッツは遅く？",
        "title": "「赤ちゃんにピーナッツは遅く」は昔の考え。早めに食べ始める指導に変わり、アレルギーが約3割へった",
        "summary": "研究は小児科の学術誌に載りました。始めるときは、かかりつけの医師に相談しましょう。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/215190"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "暴れるトランプ氏はAI",
        "title": "「トランプ大統領がバットを振り回した」という動画は、AIで作られたもの",
        "summary": "本物らしく見える動画でも、広める前に出どころを確かめましょう。",
        "sources": [
          {
            "name": "日本ファクトチェックセンター",
            "url": "https://www.factcheckcenter.jp/fact-check/international/trump-swinging-a-baseball-bat-after-the-midterms-was-generated-by-ai/"
          }
        ]
      }
    ],
    "season": [
      {
        "region": "日本",
        "telop": "光のページェント",
        "title": "仙台の冬の風物詩「SENDAI光のページェント」が12月4日の夜から始まる",
        "summary": "定禅寺通りなどのケヤキ並木が、たくさんの光でかがやきます。",
        "sources": [
          {
            "name": "NHK",
            "url": "https://news.web.nhk/newsweb/na/nd-20261203de85994"
          }
        ]
      }
    ]
  }
};
