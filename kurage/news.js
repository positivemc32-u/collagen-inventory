// =============================================================
// 今日のニュース（この日付の時点で調べた内容）。毎朝の自動更新で入れ替わります。
// 各項目3記事。いま話題になっている新しい情報を選んでいます。
// 記事ごとに：region（日本 か 世界）/ telop / title / summary / detail（スポーツなどの短い説明）/
//   world（日本発信のものだけ：世界からどう見られているか・世界の似たもの）/ sources
// 「今日の天気」と「占い」はアプリが自動で作るので、ここには入れません。
// 「四季と暦」は、節気と旬をアプリが自動で足すので、ここには季節のニュースを1件だけ入れます。
// =============================================================
window.KURAGE_NEWS = {
  "date": "2027-01-01",
  "sections": {
    "today": [
      {
        "region": "日本",
        "telop": "天皇陛下の新年の感想",
        "title": "天皇陛下が新年の感想、「希望を持って歩める年に」",
        "summary": "昨年の災害や物価の上昇にふれ、防災への意識を高める大切さや、対話による平和の大切さを述べられました。",
        "sources": [
          {
            "name": "テレビ朝日系（ANN）（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/4b16568932429ad5d94728b5367e418c88c2c793"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "首相の年頭所感",
        "title": "高市首相が年頭所感、ことしを「責任ある積極財政元年」に",
        "summary": "食料品の消費税の減税などを実施すると、改めて表明しました。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261231de99731"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "FRBの議事録",
        "title": "アメリカのFRBが12月の会合の議事録を公表、ほぼ全員が追加の利上げが必要と認識",
        "summary": "世界の金利や為替の動きに影響する、アメリカの中央銀行の話題です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261231de99594"
          }
        ]
      }
    ],
    "ishikawa": [
      {
        "region": "日本",
        "telop": "能登半島地震から3年",
        "title": "能登半島地震から3年、仮設住宅での生活はなお1万2000人",
        "summary": "輪島市では午後に追悼式が開かれます。",
        "sources": [
          {
            "name": "北國新聞",
            "url": "https://www.hokkoku.co.jp/articles/-/2337588"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "元日から雪の予想",
        "title": "石川県内は1日から雪の予想、平地で24時間に10センチ、強風も",
        "summary": "お出かけの前に、最新の天気や交通の情報を確かめましょう。",
        "sources": [
          {
            "name": "北國新聞",
            "url": "https://www.hokkoku.co.jp/articles/-/2337225"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "輪島の海水浴場が消滅へ",
        "title": "輪島市の海水浴場が消滅へ、地震による隆起で安全を確保できず",
        "summary": "全国の百選に選ばれた袖ケ浜や、「鳴き砂」の琴ケ浜も廃止される方針です。",
        "sources": [
          {
            "name": "北國新聞",
            "url": "https://www.hokkoku.co.jp/articles/-/2337007"
          }
        ]
      }
    ],
    "kosodate": [
      {
        "region": "日本",
        "telop": "お年玉の上手な管理",
        "title": "小学生のお年玉、親が預かる？子どもが持つ？",
        "summary": "「ためる」「つかう」「保留」の3つに分ける方法が、子育て中の教師から紹介されています。",
        "sources": [
          {
            "name": "Yahoo!ニュース エキスパート",
            "url": "https://news.yahoo.co.jp/expert/articles/534ef5b4e8bfd97c3ad9e377d8fee96f95e62c69"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "幼児のお年玉は平均",
        "title": "幼稚園児・保育園児のお年玉、平均は1万5451円",
        "summary": "調査をもとにした分析です。",
        "sources": [
          {
            "name": "Yahoo!ニュース エキスパート",
            "url": "https://news.yahoo.co.jp/expert/articles/de542868b941b2b9bd1dabde5ea83280559e27f9"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "年末年始の家庭保育",
        "title": "育休中は、年末年始の「家庭保育のお願い」に応じなきゃダメ？",
        "summary": "園の事情によるお願いで、育休中でも必ず休ませなければいけないわけではない、と解説しています。",
        "sources": [
          {
            "name": "Yahoo!ニュース エキスパート",
            "url": "https://news.yahoo.co.jp/expert/articles/cb66393aca8de61bff83095780fa8cf7c0899e7d"
          }
        ]
      }
    ],
    "kids": [
      {
        "region": "日本",
        "telop": "お年玉をもらわない？",
        "title": "お年玉をもらわない小学生が増えているかも",
        "summary": "おこづかいを毎月決まった額でもらう家が減り、必要なときにもらう形がふえていることが背景とされています。",
        "sources": [
          {
            "name": "Yahoo!ニュース",
            "url": "https://news.yahoo.co.jp/pickup/6608338"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "昼につく除夜の鐘",
        "title": "和歌山県紀の川市のお寺で、夜ではなく昼間につく「除昼の鐘」",
        "summary": "お年寄りや子ども連れの家族も来やすいように、昼間に鐘をつきました。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261231de99785"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "男鹿のナマハゲ",
        "title": "大みそかに、無病息災を願う「男鹿のナマハゲ」、秋田",
        "summary": "ナマハゲが家々をまわる、大みそかの伝統行事です。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261231de99768"
          }
        ]
      }
    ],
    "sports": [
      {
        "region": "日本",
        "telop": "吉良大弥が2階級制覇",
        "title": "ボクシング、吉良大弥選手がプロ6戦目で世界2階級制覇",
        "summary": "WBA世界フライ級の王座決定戦で勝ちました。",
        "detail": "ボクシングは体重で階級が分かれていて、別の階級でもチャンピオンになると「2階級制覇」といいます。",
        "sources": [
          {
            "name": "Yahoo!ニュース",
            "url": "https://news.yahoo.co.jp/pickup/6608342"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "青柳優馬が三冠奪還",
        "title": "全日本プロレスの大みそか大会、青柳優馬選手が三冠王座を奪還",
        "summary": "30分をこえる激闘で、宮原健斗選手の新記録となる防衛を阻止しました。",
        "detail": "三冠王座は、3本のチャンピオンベルトをひとつにまとめた、全日本プロレスの最高峰のタイトルです。",
        "sources": [
          {
            "name": "スポーツ報知（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/9cb50760ee48fb96e1aedc6e46c7bffee777e91b"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "女子ボート頂上決戦",
        "title": "ボートレースの女子の頂上決戦、高田ひかる選手が逃げ切って優勝",
        "summary": "大みそかの住之江で、久しぶりの優勝を果たしました。",
        "detail": "ボートレースは6艇でコースを3周します。内側のコースから先にターンして、そのまま先頭を守る勝ち方を「逃げ」といいます。",
        "sources": [
          {
            "name": "スポニチアネックス（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/d5b8f7e85bf092c05723240460c7c41aed602a06"
          }
        ]
      }
    ],
    "music": [
      {
        "region": "日本",
        "telop": "紅白は白組が優勝",
        "title": "第77回紅白歌合戦、白組が3年連続の優勝",
        "summary": "審査員、会場、視聴者の投票のすべてで白組が上回ったと報じられています。",
        "sources": [
          {
            "name": "ENCOUNT（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/2220c944c59d288831c50d90eb456c367f5c99f3"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "大トリはミセス",
        "title": "紅白の大トリはMrs. GREEN APPLE、大森元貴さん「超楽しかった」",
        "summary": "世代をこえた名曲が、年の瀬をいろどりました。",
        "sources": [
          {
            "name": "オリコン（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/08787c77225459ac08a822a202aa69e3169105da"
          },
          {
            "name": "共同通信（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/2c18ad3ef5ce349adc4f6fae7c5e0c57efd18144"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "中島みゆきさんも",
        "title": "中島みゆきさんが「やすらぎの郷」を再現、紅白歌合戦",
        "summary": "大トリのミセスは、屋外でレコード大賞の受賞曲を歌いました。",
        "sources": [
          {
            "name": "産経新聞（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/bd32bac2878694b55848d1051c7daff443131e83"
          }
        ]
      }
    ],
    "science": [
      {
        "region": "世界",
        "telop": "鉤爪つきの新種恐竜",
        "title": "「昨日死んだよう」な保存状態の新種恐竜を、鋭い鉤爪ごと発見",
        "summary": "モンゴルで見つかり、長く石こうの塊のまま保管されていた骨格が、新種の小型の肉食恐竜と分かりました。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/222130"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "最古のイリエワニ？",
        "title": "「世界最古のイリエワニ」とみられる化石を、ワニのいない台湾で発見",
        "summary": "イリエワニは、いまいる爬虫類の中でも最大級のワニです。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/218286"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "幻のサメを動画で",
        "title": "死体しか知られていなかった「幻のサメ」の生きた姿を、YouTubeの動画で発見",
        "summary": "インターネットの動画が、生き物の研究に役立った例です。",
        "sources": [
          {
            "name": "ナゾロジー",
            "url": "https://nazology.kusuguru.co.jp/archives/218381"
          }
        ]
      }
    ],
    "anatomy": [
      {
        "region": "日本",
        "telop": "お酒と肝臓",
        "title": "飲酒の機会がふえる年末年始、お酒と肝臓の関係を専門医が解説",
        "summary": "1日の適度な量は、男性で缶ビール500ミリリットル1本分ほどとされています。",
        "detail": "肝臓はおなかの右上にある大きな臓器。お酒は肝臓で、まず有害なアセトアルデヒドに、次に酢酸に分解されます。",
        "sources": [
          {
            "name": "福井テレビ（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/e5810119086d485b186139d55ca7bdfcb22da0d8"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "顔が赤くなる体質",
        "title": "お酒で顔が赤くなる人は日本人の約4割、医師が注意点を解説",
        "summary": "アセトアルデヒドを分解する力が弱い体質だといわれます。",
        "detail": "この分解の力は生まれつきの体質で決まり、鍛えても強くなりにくいとされています。",
        "sources": [
          {
            "name": "オトナンサー（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/6b861a25194b28d5ab6f0c5900ab8a53ea88561e"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "お酒が抜けるまで",
        "title": "アルコールが抜けるまで何時間？医師が目安を解説",
        "summary": "生ビール1杯でも、男性で3時間以上、女性で4時間以上かかるとされています。翌朝の車の運転にも注意が必要です。",
        "detail": "お酒の分解の速さの目安は、1時間に男性で8から10グラム、女性で6から8グラムほどといわれます。",
        "sources": [
          {
            "name": "RSK山陽放送（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/a954ea4e4fe51ddfcf43432a3bace0b569504597"
          }
        ]
      }
    ],
    "phyto": [
      {
        "region": "日本",
        "telop": "お屠蘇は薬草のお酒",
        "title": "お正月の「お屠蘇」は、ふつうの日本酒やお神酒とどうちがう？",
        "summary": "お屠蘇は、生薬を合わせた屠蘇散をお酒やみりんにひたしたもので、由来やいただき方が紹介されています。",
        "sources": [
          {
            "name": "レタスクラブ（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/7d822ef7a06e2b091efcff211a43cde2f0226bee"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "屠蘇散の生薬",
        "title": "屠蘇散の作り方と、胃腸を整えるといわれる生薬",
        "summary": "山椒や桂皮、桔梗などの生薬が使われることが紹介されています。",
        "sources": [
          {
            "name": "Yahoo!ニュース エキスパート",
            "url": "https://news.yahoo.co.jp/expert/articles/d6f65b299e71e7b3f41d516153a29159ea2082db"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "ヤマトタチバナの屠蘇散",
        "title": "ヤマトタチバナなどを使った「屠蘇散」、三重・鳥羽の女将たちが袋詰め",
        "summary": "地元の植物を生かしたお正月の取り組みです。",
        "sources": [
          {
            "name": "伊勢新聞（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/978924cdf70fdd2335a83452c887b50713a1e589"
          }
        ]
      }
    ],
    "aroma": [
      {
        "region": "日本",
        "telop": "首里城のヒノキ香り袋",
        "title": "首里城正殿に使ったヒノキを香り袋に、正月に作る体験",
        "summary": "高校生が加工した端材のチップを使います。",
        "sources": [
          {
            "name": "沖縄タイムス（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/d460a3c1aef749609253b5fc83fc98832ae24faa"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "四季の香りのブランド",
        "title": "日本の四季と自然のめぐみから生まれた香りの新ブランド",
        "summary": "空間に香りを届けるブランドが紹介されています。",
        "sources": [
          {
            "name": "クロワッサンオンライン（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/959c7fe98f80898ad0c945dc8b6ac1ed8871a922"
          }
        ]
      },
      {
        "region": "世界",
        "telop": "170周年の香水",
        "title": "「バーバリー ビューティ」が創立170周年を記念した香水8種を発売",
        "summary": "1月27日から取り扱われる予定です。",
        "sources": [
          {
            "name": "FASHIONSNAP（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/05ede32d7c3732dcf3ed339e3143eb0e28c2d441"
          }
        ]
      }
    ],
    "sinary": [
      {
        "region": "日本",
        "telop": "三信②",
        "title": "シナリーの「三信」②：信義",
        "summary": "公式サイトでは、三信の2つめ「信義」を、楽しく協力し合えるグループづくりとしています。",
        "detail": "話したくなる豆知識：新しい年のはじめは、身近な人とのつながりを大切にしたいですね。",
        "sources": [
          {
            "name": "シナリー公式（About）",
            "url": "https://www.sinary.com/concept.aspx"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "ルージュとヤシのロウ",
        "title": "ラブレ クルールのルージュには、植物のロウ「カルナウバロウ」",
        "summary": "公式サイトの成分表では、カルナウバロウやシア脂油、ヒマシ油など、植物由来の成分が並んでいます。",
        "detail": "話したくなる豆知識：カルナウバロウは、ブラジルのヤシの葉からとれるロウで、かたくてツヤが出るといわれます。",
        "sources": [
          {
            "name": "シナリー公式（ラブレ クルール）",
            "url": "https://www.sinary.com/products/item.aspx?group=L-RS"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "100％脱石油で探す",
        "title": "公式サイトでは「100％脱石油」で製品を探せます",
        "summary": "製品一覧に「100％脱石油」のタグがあり、新しい年のお気に入り探しにも便利です。",
        "detail": "話したくなる豆知識：シナリーは「環境革命」をテーマに、石油に頼らないものづくりを続けています。",
        "sources": [
          {
            "name": "シナリー公式（製品一覧）",
            "url": "https://www.sinary.com/products/GoodsList?tag=100%25%E8%84%B1%E7%9F%B3%E6%B2%B9"
          }
        ]
      }
    ],
    "realestate": [
      {
        "region": "日本",
        "telop": "住宅ローン 固定下げ",
        "title": "住宅ローンの固定型、3つの銀行が1月に金利を引き下げ、りそなは変動を引き上げ",
        "summary": "大手5行が30日に、1月に適用する金利を発表しました。",
        "sources": [
          {
            "name": "共同通信（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/8048b8205cc6701a3fb2e945df1a5f675856ac93"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "フラット35の予想",
        "title": "2027年1月の住宅ローン、フラット35は0.3％引き下げ予想",
        "summary": "変動金利や10年固定金利の見通しも紹介されています。",
        "sources": [
          {
            "name": "ダイヤモンド不動産研究所（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/0f5dc8e5d6015abef1cc2362a0abc50d0b4ec922"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "固定型に注目",
        "title": "住宅ローン、固定型に注目が集まる、変動型には警戒感",
        "summary": "利上げが続くなかでの、借りる人の動きです。",
        "sources": [
          {
            "name": "時事通信（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/f402e288d625b85bb3c2fda192989953b56c1f05"
          }
        ]
      }
    ],
    "nutrition": [
      {
        "region": "日本",
        "telop": "おせちの栄養",
        "title": "「おせち料理」は実は栄養豊富って本当？太りにくい食べ方",
        "summary": "管理栄養士に、おせちの栄養と食べ方を聞いています。【根拠の強さ：専門家の解説】",
        "sources": [
          {
            "name": "オトナンサー（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/377f10c0522f0415e4d0eccfcf8fc516228b4e95"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "黒豆と小豆の栄養",
        "title": "小豆と黒豆、栄養価が高いのはどっち？",
        "summary": "ビタミンEや葉酸に差があると、栄養士が食品の成分をもとに解説しています。【根拠の強さ：食品成分のデータ】",
        "sources": [
          {
            "name": "Yahoo!ニュース エキスパート",
            "url": "https://news.yahoo.co.jp/expert/articles/0417850439c2029555c63d184e7e0fdee47a6a33"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "数の子とDHA",
        "title": "おせちの数の子を食べる意味と、体によい理由",
        "summary": "数の子には、DHAやEPAがふくまれます。塩分が多いので食べすぎには注意です。【根拠の強さ：食品成分のデータと解説】",
        "sources": [
          {
            "name": "Yahoo!ニュース エキスパート",
            "url": "https://news.yahoo.co.jp/expert/articles/4d123ef2e4aff50008a2e09eb306f7c2cde4e286"
          }
        ]
      }
    ],
    "spiritual": [
      {
        "region": "日本",
        "telop": "元日は仏滅",
        "title": "2027年の元日は仏滅、吉日の天恩日とする暦も",
        "summary": "六曜は暦の言い伝えのひとつです。新しい年のはじまりを、気持ちよく迎えましょう。",
        "sources": [
          {
            "name": "ベストカレンダー（2027年1月）",
            "url": "https://bestcalendar.jp/2027/1"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "初詣はいつまで？",
        "title": "初詣はいつまで？三が日と松の内",
        "summary": "三が日や松の内の考え方と、縁起のよい日が紹介されています。",
        "sources": [
          {
            "name": "ベストカレンダー（初詣）",
            "url": "https://bestcalendar.jp/guides/saiji/hatsumode"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "大祓でけがれを落とす",
        "title": "1年のけがれを落とす「大祓」、徳島・鳴門",
        "summary": "大みそかに、神社で大祓の儀式が行われました。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261231de99725"
          }
        ]
      }
    ],
    "legend": [
      {
        "region": "日本",
        "telop": "一富士二鷹三茄子",
        "title": "初夢の「一富士二鷹三茄子」、なぜ茄子が3番目？",
        "summary": "判定：由来は諸説あり。徳川家康が好んだものを並べたという説などが紹介されていますが、はっきりとはわかっていません。",
        "sources": [
          {
            "name": "bizSPA！フレッシュ（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/45add5bd1b9f1bbcc8e764ce7b6afa420593b41f"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "初夢には続きがある？",
        "title": "「一富士二鷹三茄子」には続きがある？",
        "summary": "判定：続きを伝える資料がある。「四扇、五煙草、六座頭」と続くとする説が紹介されています。",
        "sources": [
          {
            "name": "ハルメクWEB（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/04be8ec86229a492c47ec5073e925bd12b4a111e"
          }
        ]
      },
      {
        "region": "日本",
        "telop": "初夢は願えば見られる？",
        "title": "縁起のよい初夢は、願えば見られる？",
        "summary": "判定：確実ではない。睡眠専門医が、眠る前の過ごし方と夢の関係について解説しています。",
        "sources": [
          {
            "name": "ラジオ関西トピックス（Yahoo!ニュース）",
            "url": "https://news.yahoo.co.jp/articles/c864e3358e352d0fd940ca9ae025c953870efc5b"
          }
        ]
      }
    ],
    "season": [
      {
        "region": "日本",
        "telop": "大みそかのそば店",
        "title": "大みそか、松江の出雲そばの店がにぎわう",
        "summary": "年越しそばを食べようと、多くの人が訪れました。",
        "sources": [
          {
            "name": "NHKニュース",
            "url": "https://news.web.nhk/newsweb/na/nd-20261231de99707"
          }
        ]
      }
    ]
  }
};
