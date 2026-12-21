// 47都道府県の紹介データ
// 画像は public フォルダ内の header / LocalFood / TouristSpots を参照します。

export type PrefectureDetail = {
    code: number;
    name: string;
    capital: string;
    description: string;
    header: { name: string; image: string; alt: string };
    gourmet: { name: string; image: string; alt: string };
    spots: { name: string; image: string; alt: string };
};

export const PREFECTURE_DETAILS: Record<number, PrefectureDetail> = {
    "1": {
        "code": 1,
        "name": "北海道",
        "capital": "札幌市",
        "description": "国土の約22％を占める日本最大の道で、開拓の歴史とアイヌ文化が重なる土地。冷涼な気候のもと酪農や畑作が広がり、食の豊かさでも知られる。都市と大自然の距離が近く、梅雨のない夏や一面の雪景色など、季節ごとに表情が大きく変わるのが魅力だ。",
        "header": {
            "name": "札幌大通公園とさっぽろテレビ塔",
            "image": "/header/01_hokkaido_odori.webp",
            "alt": "北海道 札幌大通公園とさっぽろテレビ塔"
        },
        "gourmet": {
            "name": "ジンギスカン",
            "image": "/LocalFood/01_hokkaido_jingisukan.webp",
            "alt": "北海道 ジンギスカン"
        },
        "spots": {
            "name": "小樽運河",
            "image": "/TouristSpots/01_hokkaido_otaru-canal.webp",
            "alt": "北海道 小樽運河"
        }
    },
    "2": {
        "code": 2,
        "name": "青森県",
        "capital": "青森市",
        "description": "三方を海に囲まれ、津軽と南部で言葉や気質の違いが残る県。りんご収穫量は全国の約6割で日本一を誇り、ねぶた祭に代表される祭り文化も力強い。雪深い冬を越える粘り強さと、短い夏に弾ける明るさが同居し、訪れる人を温かく迎えてくれる。",
        "header": {
            "name": "弘前城と桜",
            "image": "/header/02_aomori_hirosaki.webp",
            "alt": "青森県 弘前城と桜"
        },
        "gourmet": {
            "name": "せんべい汁",
            "image": "/LocalFood/02_aomori_senbei-jiru.webp",
            "alt": "青森県 せんべい汁"
        },
        "spots": {
            "name": "奥入瀬渓流",
            "image": "/TouristSpots/02_aomori_oirase-gorge.webp",
            "alt": "青森県 奥入瀬渓流"
        }
    },
    "3": {
        "code": 3,
        "name": "岩手県",
        "capital": "盛岡市",
        "description": "北海道に次ぐ全国2位の広さを持ち、山と海に囲まれた土地。宮沢賢治や石川啄木を生んだ文学の土壌があり、南部鉄器などの手仕事も受け継がれる。沿岸の漁業と内陸の農業に支えられ、郷土を大切にする穏やかで粘り強い気質が根付いている。",
        "header": {
            "name": "浄土ヶ浜",
            "image": "/header/03_iwate_jodogahama.webp",
            "alt": "岩手県 浄土ヶ浜"
        },
        "gourmet": {
            "name": "わんこそば",
            "image": "/LocalFood/03_iwate_wanko-soba.webp",
            "alt": "岩手県 わんこそば"
        },
        "spots": {
            "name": "中尊寺金色堂",
            "image": "/TouristSpots/03_iwate_chusonji-konjikido.webp",
            "alt": "岩手県 中尊寺金色堂"
        }
    },
    "4": {
        "code": 4,
        "name": "宮城県",
        "capital": "仙台市",
        "description": "伊達政宗が築いた仙台を中心に、東北の政治・経済の要として発展してきた。仙台市は東北唯一の政令指定都市で、都市機能と「杜の都」と呼ばれる緑の多さが同居する。七夕まつりなど城下町の行事も受け継がれ、太平洋の恵みに支えられた食文化も多彩だ。",
        "header": {
            "name": "仙台七夕まつりの吹き流し",
            "image": "/header/04_miyagi_tanabata.webp",
            "alt": "宮城県 仙台七夕まつりの吹き流し"
        },
        "gourmet": {
            "name": "牛タン焼き",
            "image": "/LocalFood/04_miyagi_gyutan.webp",
            "alt": "宮城県 牛タン焼き"
        },
        "spots": {
            "name": "松島・五大堂",
            "image": "/TouristSpots/04_miyagi_matsushima-godaido.webp",
            "alt": "宮城県 松島・五大堂"
        }
    },
    "5": {
        "code": 5,
        "name": "秋田県",
        "capital": "秋田市",
        "description": "日本海に面し、雪深い冬と豊かな水に育まれた米と酒の県。田沢湖は水深423.4メートルで日本一深く、自然のスケールも大きい。なまはげなど民俗行事が息づく一方、竿燈まつりの熱気もあり、素朴で温かな人柄と郷土への誇りが伝わる。",
        "header": {
            "name": "角館の桜並木と武家屋敷通り",
            "image": "/header/05_akita_kakunodate.webp",
            "alt": "秋田県 角館の桜並木と武家屋敷通り"
        },
        "gourmet": {
            "name": "きりたんぽ鍋",
            "image": "/LocalFood/05_akita_kiritanpo-nabe.webp",
            "alt": "秋田県 きりたんぽ鍋"
        },
        "spots": {
            "name": "田沢湖とたつこ像",
            "image": "/TouristSpots/05_akita_lake-tazawa-tatsuko.webp",
            "alt": "秋田県 田沢湖とたつこ像"
        }
    },
    "6": {
        "code": 6,
        "name": "山形県",
        "capital": "山形市",
        "description": "四方を山に囲まれた盆地の県で、昼夜の寒暖差が果物づくりに生きる。さくらんぼ収穫量は全国の7割超で日本一、米や酒の評価も高い。山岳信仰や温泉文化が暮らしに根付き、花笠まつりのにぎわいと、雪国らしい落ち着いた気質が同居する。",
        "header": {
            "name": "銀山温泉の雪景色と夜の灯り",
            "image": "/header/06_yamagata_ginzan.webp",
            "alt": "山形県 銀山温泉の雪景色と夜の灯り"
        },
        "gourmet": {
            "name": "芋煮",
            "image": "/LocalFood/06_yamagata_imoni.webp",
            "alt": "山形県 芋煮"
        },
        "spots": {
            "name": "山寺・立石寺",
            "image": "/TouristSpots/06_yamagata_yamadera-risshakuji.webp",
            "alt": "山形県 山寺・立石寺"
        }
    },
    "7": {
        "code": 7,
        "name": "福島県",
        "capital": "福島市",
        "description": "面積は全国3位で、会津・中通り・浜通りの三地域ごとに気候も文化も異なる。桃や米、日本酒など農産物の評価が高く、温泉地も多い。四季の移ろいがはっきりした土地で、困難を乗り越えてきた助け合いの心と、地域への愛着が強く残っている。",
        "header": {
            "name": "大内宿の茅葺き集落",
            "image": "/header/07_fukushima_ouchi.webp",
            "alt": "福島県 大内宿の茅葺き集落"
        },
        "gourmet": {
            "name": "喜多方ラーメン",
            "image": "/LocalFood/07_fukushima_kitakata-ramen.webp",
            "alt": "福島県 喜多方ラーメン"
        },
        "spots": {
            "name": "鶴ヶ城",
            "image": "/TouristSpots/07_fukushima_tsurugajo.webp",
            "alt": "福島県 鶴ヶ城"
        }
    },
    "8": {
        "code": 8,
        "name": "茨城県",
        "capital": "水戸市",
        "description": "首都圏に近く平野が広がる農業県で、くりの収穫量は日本一を誇る。水戸藩の学問の伝統や、つくばの研究機関など知の拠点も多い。全国2番目に大きな湖・霞ヶ浦を抱え、海と畑に囲まれた日常の食の豊かさが際立つ、のんびり暮らしやすい県だ。",
        "header": {
            "name": "国営ひたち海浜公園のネモフィラ",
            "image": "/header/08_ibaraki_nemophila.webp",
            "alt": "茨城県 国営ひたち海浜公園のネモフィラ"
        },
        "gourmet": {
            "name": "あんこう鍋",
            "image": "/LocalFood/08_ibaraki_ankou-nabe.webp",
            "alt": "茨城県 あんこう鍋"
        },
        "spots": {
            "name": "大洗磯前神社・神磯の鳥居",
            "image": "/TouristSpots/08_ibaraki_kamiiso-torii.webp",
            "alt": "茨城県 大洗磯前神社・神磯の鳥居"
        }
    },
    "9": {
        "code": 9,
        "name": "栃木県",
        "capital": "宇都宮市",
        "description": "日光の社寺や那須の高原など、歴史と自然が身近にある関東北部の内陸県。いちごの収穫量は半世紀以上日本一を続け、農業も工業もバランスよく根づいている。穏やかな県民性と聞くが、秋祭りや餃子の街のにぎわいには意外な熱さも感じられる県だ。",
        "header": {
            "name": "日光東照宮・陽明門",
            "image": "/header/09_tochigi_nikko.webp",
            "alt": "栃木県 日光東照宮・陽明門"
        },
        "gourmet": {
            "name": "宇都宮餃子",
            "image": "/LocalFood/09_tochigi_utsunomiya-gyoza.webp",
            "alt": "栃木県 宇都宮餃子"
        },
        "spots": {
            "name": "華厳の滝",
            "image": "/TouristSpots/09_tochigi_kegon-falls.webp",
            "alt": "栃木県 華厳の滝"
        }
    },
    "10": {
        "code": 10,
        "name": "群馬県",
        "capital": "前橋市",
        "description": "上毛三山に囲まれ、冬のからっ風と数多くの温泉で知られる山の県。こんにゃくいもの収穫量は全国の9割以上を占め、キャベツや下仁田ねぎなど高原野菜も豊富だ。働き者で面倒見がよい気質が、絹産業以来のものづくりの伝統を今も支えている。",
        "header": {
            "name": "草津温泉・湯畑",
            "image": "/header/10_gunma_kusatsu.webp",
            "alt": "群馬県 草津温泉・湯畑"
        },
        "gourmet": {
            "name": "焼きまんじゅう",
            "image": "/LocalFood/10_gunma_yaki-manju.webp",
            "alt": "群馬県 焼きまんじゅう"
        },
        "spots": {
            "name": "伊香保温泉・石段街",
            "image": "/TouristSpots/10_gunma_ikaho-onsen.webp",
            "alt": "群馬県 伊香保温泉・石段街"
        }
    },
    "11": {
        "code": 11,
        "name": "埼玉県",
        "capital": "さいたま市",
        "description": "東京に隣り合いながら、秩父の山並みや荒川の流れなど豊かな自然も残る県。ねぎとさといもの産出額は日本一で、首都圏の食卓を支える農業の力も大きい。派手さより暮らしやすさを重んじる、堅実で親しみやすい空気が県内各地に広がっている。",
        "header": {
            "name": "川越・蔵造りの町並みと時の鐘",
            "image": "/header/11_saitama_kawagoe.webp",
            "alt": "埼玉県 川越・蔵造りの町並みと時の鐘"
        },
        "gourmet": {
            "name": "わらじカツ丼",
            "image": "/LocalFood/11_saitama_waraji-katsudon.webp",
            "alt": "埼玉県 わらじカツ丼"
        },
        "spots": {
            "name": "長瀞・岩畳",
            "image": "/TouristSpots/11_saitama_nagatoro-iwadatami.webp",
            "alt": "埼玉県 長瀞・岩畳"
        }
    },
    "12": {
        "code": 12,
        "name": "千葉県",
        "capital": "千葉市",
        "description": "三方を海に囲まれ、房総の温暖な気候と長い海岸線が人々の暮らしを形づくる。落花生の収穫量は全国の8割超で日本一、成田の空の玄関口も抱える国際色豊かな県だ。おおらかで開放的な気質の中に、漁師町や農村の素朴さが今も息づいている。",
        "header": {
            "name": "犬吠埼灯台と海",
            "image": "/header/12_chiba_inubosaki.webp",
            "alt": "千葉県 犬吠埼灯台と海"
        },
        "gourmet": {
            "name": "勝浦タンタンメン",
            "image": "/LocalFood/12_chiba_katsuura-tantanmen.webp",
            "alt": "千葉県 勝浦タンタンメン"
        },
        "spots": {
            "name": "東京ディズニーランドのシンデレラ城",
            "image": "/TouristSpots/12_chiba_cinderella-castle.webp",
            "alt": "千葉県 東京ディズニーランドのシンデレラ城"
        }
    },
    "13": {
        "code": 13,
        "name": "東京都",
        "capital": "新宿区",
        "description": "日本の首都として政治・経済・文化の中心であり、人口は全国最多の約1420万人を数える。江戸以来の下町情緒と最先端の流行が同じ街に同居するのが東京らしいところだ。全国から人が集まる分、誰にでも居場所がある懐の深さがこの街の魅力である。",
        "header": {
            "name": "浅草・雷門と仲見世通り",
            "image": "/header/13_tokyo_asakusa.webp",
            "alt": "東京都 浅草・雷門と仲見世通り"
        },
        "gourmet": {
            "name": "もんじゃ焼き",
            "image": "/LocalFood/13_tokyo_monjayaki.webp",
            "alt": "東京都 もんじゃ焼き"
        },
        "spots": {
            "name": "東京スカイツリー",
            "image": "/TouristSpots/13_tokyo_tokyo-skytree.webp",
            "alt": "東京都 東京スカイツリー"
        }
    },
    "14": {
        "code": 14,
        "name": "神奈川県",
        "capital": "横浜市",
        "description": "開港の歴史を持つ横浜を擁し、海と山と都市が近距離で楽しめる県。政令指定都市を3つ抱えるのは全国で唯一で、鎌倉の古都の趣や湘南の海辺文化も多彩だ。進取の気性と自由な空気が、暮らしぶりにも街並みにも自然とにじみ出ている県である。",
        "header": {
            "name": "横浜みなとみらいと赤レンガ倉庫",
            "image": "/header/14_kanagawa_minatomirai.webp",
            "alt": "神奈川県 横浜みなとみらいと赤レンガ倉庫"
        },
        "gourmet": {
            "name": "横浜家系ラーメン",
            "image": "/LocalFood/14_kanagawa_iekei-ramen.webp",
            "alt": "神奈川県 横浜家系ラーメン"
        },
        "spots": {
            "name": "鎌倉大仏",
            "image": "/TouristSpots/14_kanagawa_kamakura-daibutsu.webp",
            "alt": "神奈川県 鎌倉大仏"
        }
    },
    "15": {
        "code": 15,
        "name": "新潟県",
        "capital": "新潟市",
        "description": "日本海に長く面し、豪雪と信濃川の恵みが人々の暮らしを育んできた。米の収穫量と酒蔵数は日本一で、雪国ならではの忍耐と助け合いの心が深く根づく。佐渡島や越後平野など地域ごとに表情が違い、訪れるほど静かな奥行きを感じる県である。",
        "header": {
            "name": "萬代橋と信濃川",
            "image": "/header/15_niigata_bandaibashi.webp",
            "alt": "新潟県 萬代橋と信濃川"
        },
        "gourmet": {
            "name": "へぎそば",
            "image": "/LocalFood/15_niigata_hegi-soba.webp",
            "alt": "新潟県 へぎそば"
        },
        "spots": {
            "name": "清津峡渓谷トンネル",
            "image": "/TouristSpots/15_niigata_kiyotsukyo-tunnel.webp",
            "alt": "新潟県 清津峡渓谷トンネル"
        }
    },
    "16": {
        "code": 16,
        "name": "富山県",
        "capital": "富山市",
        "description": "立山連峰と富山湾に挟まれ、高低差4000メートル級のダイナミックな地形が誇り。ホタルイカ群遊海面は国の特別天然記念物で、富山湾は世界で最も美しい湾クラブにも加盟する。薬売りの伝統に象徴される、勤勉で信用を重んじる気質が息づく。",
        "header": {
            "name": "雨晴海岸と立山連峰",
            "image": "/header/16_toyama_amaharashi.webp",
            "alt": "富山県 雨晴海岸と立山連峰"
        },
        "gourmet": {
            "name": "ます寿司",
            "image": "/LocalFood/16_toyama_masu-sushi.webp",
            "alt": "富山県 ます寿司"
        },
        "spots": {
            "name": "黒部ダム",
            "image": "/TouristSpots/16_toyama_kurobe-dam.webp",
            "alt": "富山県 黒部ダム"
        }
    },
    "17": {
        "code": 17,
        "name": "石川県",
        "capital": "金沢市",
        "description": "加賀百万石の城下町・金沢を中心に、武家文化と工芸が今も息づく北陸の県。国内の金箔の99％以上を生産し、加賀友禅や九谷焼など職人の技が日常に溶け込んでいる。能登半島の里山里海と日本海の幸に恵まれ、静かで上品な気風が漂う土地だ。",
        "header": {
            "name": "金沢・兼六園のことじ灯籠",
            "image": "/header/17_ishikawa_kenrokuen.webp",
            "alt": "石川県 金沢・兼六園のことじ灯籠"
        },
        "gourmet": {
            "name": "金沢カレー",
            "image": "/LocalFood/17_ishikawa_kanazawa-curry.webp",
            "alt": "石川県 金沢カレー"
        },
        "spots": {
            "name": "ひがし茶屋街",
            "image": "/TouristSpots/17_ishikawa_higashi-chaya.webp",
            "alt": "石川県 ひがし茶屋街"
        }
    },
    "18": {
        "code": 18,
        "name": "福井県",
        "capital": "福井市",
        "description": "日本海と若狭湾に面し、禅の永平寺や一乗谷の歴史が今も残る落ち着いた北陸の県。国内で見つかった恐竜化石の約8割が産出し、国産眼鏡フレームも約95％を占めるものづくりの地。地味に見えて実力派、という控えめな誇りが感じられる。",
        "header": {
            "name": "東尋坊の断崖と夕日",
            "image": "/header/18_fukui_tojinbo.webp",
            "alt": "福井県 東尋坊の断崖と夕日"
        },
        "gourmet": {
            "name": "ソースカツ丼",
            "image": "/LocalFood/18_fukui_sauce-katsudon.webp",
            "alt": "福井県 ソースカツ丼"
        },
        "spots": {
            "name": "永平寺",
            "image": "/TouristSpots/18_fukui_eiheiji.webp",
            "alt": "福井県 永平寺"
        }
    },
    "19": {
        "code": 19,
        "name": "山梨県",
        "capital": "甲府市",
        "description": "四方を山に囲まれた甲府盆地に、武田信玄ゆかりの歴史が刻まれる内陸県。ぶどう・もも・すももの生産量がそろって日本一で、日本ワイン発祥の地としても知られる。日照に恵まれた果樹園の風景と富士の眺めが、県民の明るい気質を育んできた。",
        "header": {
            "name": "新倉山浅間公園から見る富士山と五重塔",
            "image": "/header/19_yamanashi_arakurayama.webp",
            "alt": "山梨県 新倉山浅間公園から見る富士山と五重塔"
        },
        "gourmet": {
            "name": "ほうとう",
            "image": "/LocalFood/19_yamanashi_hoto.webp",
            "alt": "山梨県 ほうとう"
        },
        "spots": {
            "name": "忍野八海",
            "image": "/TouristSpots/19_yamanashi_oshino-hakkai.webp",
            "alt": "山梨県 忍野八海"
        }
    },
    "20": {
        "code": 20,
        "name": "長野県",
        "capital": "長野市",
        "description": "日本の屋根と呼ばれるアルプスに抱かれ、面積は全国4位の広さを誇る山岳県。レタスの収穫量は全国1位で、りんごやそばなど高原の恵みも豊富だ。南北に長く地域ごとに方言も風土も大きく違い、探究心旺盛で教育熱心な県民性で知られる。",
        "header": {
            "name": "上高地・河童橋と穂高連峰",
            "image": "/header/20_nagano_kamikochi.webp",
            "alt": "長野県 上高地・河童橋と穂高連峰"
        },
        "gourmet": {
            "name": "信州そば",
            "image": "/LocalFood/20_nagano_shinshu-soba.webp",
            "alt": "長野県 信州そば"
        },
        "spots": {
            "name": "松本城",
            "image": "/TouristSpots/20_nagano_matsumoto-castle.webp",
            "alt": "長野県 松本城"
        }
    },
    "21": {
        "code": 21,
        "name": "岐阜県",
        "capital": "岐阜市",
        "description": "飛騨と美濃という二つの顔を持ち、清流長良川が暮らしを潤す日本の真ん中の内陸県。白川郷の合掌造り集落は世界文化遺産で、関の刃物の生産額は日本一を誇る。山あいの素朴さと、天下分け目の舞台となった歴史の重みが今も同居している。",
        "header": {
            "name": "白川郷の合掌造り集落",
            "image": "/header/21_gifu_shirakawago.webp",
            "alt": "岐阜県 白川郷の合掌造り集落"
        },
        "gourmet": {
            "name": "飛騨牛にぎり寿司",
            "image": "/LocalFood/21_gifu_hida-beef-nigiri.webp",
            "alt": "岐阜県 飛騨牛にぎり寿司"
        },
        "spots": {
            "name": "飛騨高山・古い町並み",
            "image": "/TouristSpots/21_gifu_hida-takayama-old-town.webp",
            "alt": "岐阜県 飛騨高山・古い町並み"
        }
    },
    "22": {
        "code": 22,
        "name": "静岡県",
        "capital": "静岡市",
        "description": "富士山の世界文化遺産を擁し、駿河湾から南アルプス、伊豆半島まで変化に富む県。荒茶の生産量は全国1位で、みかんや海の幸にも恵まれた温暖な土地柄だ。東西に長く地域色も多彩で、のんびりと穏やかな気風がまさによく似合う土地柄である。",
        "header": {
            "name": "三保松原と富士山",
            "image": "/header/22_shizuoka_miho.webp",
            "alt": "静岡県 三保松原と富士山"
        },
        "gourmet": {
            "name": "浜松餃子",
            "image": "/LocalFood/22_shizuoka_hamamatsu-gyoza.webp",
            "alt": "静岡県 浜松餃子"
        },
        "spots": {
            "name": "大井川鐵道のSL",
            "image": "/TouristSpots/22_shizuoka_oigawa-railway-sl.webp",
            "alt": "静岡県 大井川鐵道のSL"
        }
    },
    "23": {
        "code": 23,
        "name": "愛知県",
        "capital": "名古屋市",
        "description": "尾張と三河の歴史を持ち、名古屋を核に日本の真ん中を担う産業県。製造品出荷額は47年連続で全国1位と、自動車を中心としたものづくりが圧倒的だ。独自の食文化や祭りも色濃く残り、堅実で粘り強い県民性が暮らしの中に根付いている。",
        "header": {
            "name": "名古屋城と桜",
            "image": "/header/23_aichi_nagoyajo.webp",
            "alt": "愛知県 名古屋城と桜"
        },
        "gourmet": {
            "name": "ひつまぶし",
            "image": "/LocalFood/23_aichi_hitsumabushi.webp",
            "alt": "愛知県 ひつまぶし"
        },
        "spots": {
            "name": "犬山城",
            "image": "/TouristSpots/23_aichi_inuyama-castle.webp",
            "alt": "愛知県 犬山城"
        }
    },
    "24": {
        "code": 24,
        "name": "三重県",
        "capital": "津市",
        "description": "伊勢神宮を擁し、古くから全国の人々がお伊勢参りに訪れた信仰の県。鳥羽生まれの御木本幸吉が世界で初めて真珠の養殖に成功した地でもある。伊勢志摩の穏やかな海と熊野の山々、忍者の里の歴史が、静かで温かな人柄を育んできた土地だ。",
        "header": {
            "name": "二見浦・夫婦岩と朝日",
            "image": "/header/24_mie_meotoiwa.webp",
            "alt": "三重県 二見浦・夫婦岩と朝日"
        },
        "gourmet": {
            "name": "伊勢うどん",
            "image": "/LocalFood/24_mie_ise-udon.webp",
            "alt": "三重県 伊勢うどん"
        },
        "spots": {
            "name": "伊勢神宮・宇治橋",
            "image": "/TouristSpots/24_mie_ise-jingu-ujibashi.webp",
            "alt": "三重県 伊勢神宮・宇治橋"
        }
    },
    "25": {
        "code": 25,
        "name": "滋賀県",
        "capital": "大津市",
        "description": "県の約6分の1を占める琵琶湖は日本最大で最古の湖で、水辺の暮らしと景色が県の個性を形づくってきた。古くから東西を結ぶ交通の要衝で、近江商人の進取の気風や城下町の歴史も色濃く残る。京都・大阪に近いながら、湖を囲む山々と田園が穏やかな時間を保っている。",
        "header": {
            "name": "白鬚神社の湖中大鳥居と琵琶湖",
            "image": "/header/25_shiga_shirahige.webp",
            "alt": "滋賀県 白鬚神社の湖中大鳥居と琵琶湖"
        },
        "gourmet": {
            "name": "近江牛のすき焼き",
            "image": "/LocalFood/25_shiga_omi-beef-sukiyaki.webp",
            "alt": "滋賀県 近江牛のすき焼き"
        },
        "spots": {
            "name": "彦根城",
            "image": "/TouristSpots/25_shiga_hikone-castle.webp",
            "alt": "滋賀県 彦根城"
        }
    },
    "26": {
        "code": 26,
        "name": "京都府",
        "capital": "京都市",
        "description": "794年の平安京遷都から千年以上にわたり都として栄え、日本文化の中心であり続けてきた。世界遺産「古都京都の文化財」は17の寺社・城からなり、季節の行事や伝統工芸が日常に根付く。南部の古都の風情と、丹後の海や山里の素朴さが同居する府でもある。",
        "header": {
            "name": "伏見稲荷大社の千本鳥居",
            "image": "/header/26_kyoto_fushimi.webp",
            "alt": "京都府 伏見稲荷大社の千本鳥居"
        },
        "gourmet": {
            "name": "湯豆腐",
            "image": "/LocalFood/26_kyoto_yudofu.webp",
            "alt": "京都府 湯豆腐"
        },
        "spots": {
            "name": "清水寺",
            "image": "/TouristSpots/26_kyoto_kiyomizu-dera.webp",
            "alt": "京都府 清水寺"
        }
    },
    "27": {
        "code": 27,
        "name": "大阪府",
        "capital": "大阪市",
        "description": "関西の中心として古くから商いの街として栄え、天下の台所と呼ばれてきた。笑いと食の文化が日常に根付き、人との距離が近くてにぎやかな空気が魅力。面積は全国で2番目に小さいが、都市の便利さの中に下町の温かさが残り、歩くほどに新しい発見がある。",
        "header": {
            "name": "道頓堀の看板とグリコサイン",
            "image": "/header/27_osaka_dotonbori.webp",
            "alt": "大阪府 道頓堀の看板とグリコサイン"
        },
        "gourmet": {
            "name": "たこ焼き",
            "image": "/LocalFood/27_osaka_takoyaki.webp",
            "alt": "大阪府 たこ焼き"
        },
        "spots": {
            "name": "ユニバーサル・スタジオ・ジャパン",
            "image": "/TouristSpots/27_osaka_usj.webp",
            "alt": "大阪府 ユニバーサル・スタジオ・ジャパン"
        }
    },
    "28": {
        "code": 28,
        "name": "兵庫県",
        "capital": "神戸市",
        "description": "北は日本海、南は瀬戸内海に面し、本州の両端の県を除けば南北が海に面する唯一の県で、『日本の縮図』とも呼ばれる。港町・神戸の異国情緒から但馬の雪国、淡路島まで表情がまるで違う。日本酒の生産量は全国一で、灘五郷の酒蔵がその中心を担う。",
        "header": {
            "name": "神戸メリケンパークとポートタワー",
            "image": "/header/28_hyogo_kobe.webp",
            "alt": "兵庫県 神戸メリケンパークとポートタワー"
        },
        "gourmet": {
            "name": "明石焼き",
            "image": "/LocalFood/28_hyogo_akashiyaki.webp",
            "alt": "兵庫県 明石焼き"
        },
        "spots": {
            "name": "姫路城",
            "image": "/TouristSpots/28_hyogo_himeji-castle.webp",
            "alt": "兵庫県 姫路城"
        }
    },
    "29": {
        "code": 29,
        "name": "奈良県",
        "capital": "奈良市",
        "description": "古代の都が次々と置かれた地で、飛鳥・藤原京から平城京へと国の礎が築かれた。世界遺産は県内に3件あり、国宝の建造物と彫刻の件数はともに全国一を誇る。古寺や山里に古代の面影が色濃く残り、ゆっくり歩くほどに時間の深さを感じられる。",
        "header": {
            "name": "東大寺大仏殿と奈良公園の鹿",
            "image": "/header/29_nara_todaiji.webp",
            "alt": "奈良県 東大寺大仏殿と奈良公園の鹿"
        },
        "gourmet": {
            "name": "柿の葉寿司",
            "image": "/LocalFood/29_nara_kakinoha-sushi.webp",
            "alt": "奈良県 柿の葉寿司"
        },
        "spots": {
            "name": "春日大社",
            "image": "/TouristSpots/29_nara_kasuga-taisha.webp",
            "alt": "奈良県 春日大社"
        }
    },
    "30": {
        "code": 30,
        "name": "和歌山県",
        "capital": "和歌山市",
        "description": "紀伊半島の南西部を占め、深い山々と黒潮の海に囲まれた土地で、熊野信仰の霊場が古くから人々を集めてきた。みかん・梅・柿の収穫量はいずれも全国一を誇る果樹王国でもある。温暖な気候と山海の恵みが、のびやかで人情味のある空気を育んでいる。",
        "header": {
            "name": "那智の滝と三重塔",
            "image": "/header/30_wakayama_nachi.webp",
            "alt": "和歌山県 那智の滝と三重塔"
        },
        "gourmet": {
            "name": "和歌山ラーメン",
            "image": "/LocalFood/30_wakayama_wakayama-ramen.webp",
            "alt": "和歌山県 和歌山ラーメン"
        },
        "spots": {
            "name": "高野山・壇上伽藍",
            "image": "/TouristSpots/30_wakayama_koyasan-danjo-garan.webp",
            "alt": "和歌山県 高野山・壇上伽藍"
        }
    },
    "31": {
        "code": 31,
        "name": "鳥取県",
        "capital": "鳥取市",
        "description": "47都道府県で最も人口が少ない県だが、鳥取砂丘や中国地方最高峰の大山など、自然のスケールは大きい。日本海の幸や二十世紀梨に恵まれ、温泉地も各地に点在する。東西に細長い県土に、因幡と伯耆という旧国の異なる風土が今も息づいている。",
        "header": {
            "name": "鳥取砂丘と日本海",
            "image": "/header/31_tottori_sakyu.webp",
            "alt": "鳥取県 鳥取砂丘と日本海"
        },
        "gourmet": {
            "name": "松葉ガニ",
            "image": "/LocalFood/31_tottori_matsuba-gani.webp",
            "alt": "鳥取県 松葉ガニ"
        },
        "spots": {
            "name": "大山",
            "image": "/TouristSpots/31_tottori_daisen.webp",
            "alt": "鳥取県 大山"
        }
    },
    "32": {
        "code": 32,
        "name": "島根県",
        "capital": "松江市",
        "description": "出雲神話の舞台として知られ、旧暦10月は全国の神々が集まるという伝承から出雲地方では『神在月』と呼ばれる。東部の出雲、西部の石見、離島の隠岐と、地域ごとに歴史も風景も異なる。神社や古い町並みに、静かで神秘的な空気が今も漂っている。",
        "header": {
            "name": "出雲大社の大しめ縄",
            "image": "/header/32_shimane_izumo.webp",
            "alt": "島根県 出雲大社の大しめ縄"
        },
        "gourmet": {
            "name": "出雲そば",
            "image": "/LocalFood/32_shimane_izumo-soba.webp",
            "alt": "島根県 出雲そば"
        },
        "spots": {
            "name": "松江城",
            "image": "/TouristSpots/32_shimane_matsue-castle.webp",
            "alt": "島根県 松江城"
        }
    },
    "33": {
        "code": 33,
        "name": "岡山県",
        "capital": "岡山市",
        "description": "晴れの日が多く『晴れの国』と呼ばれる温暖な気候のもと、桃やぶどうなど果物づくりが盛んで、瀬戸内の海の幸にも恵まれている。桃太郎伝説の舞台とされる吉備の歴史も深く、倉敷・児島は国産ジーンズ発祥の地として知られる。穏やかで堅実な人柄が、ものづくりにも表れている。",
        "header": {
            "name": "倉敷美観地区の白壁と柳並木",
            "image": "/header/33_okayama_kurashiki.webp",
            "alt": "岡山県 倉敷美観地区の白壁と柳並木"
        },
        "gourmet": {
            "name": "えびめし",
            "image": "/LocalFood/33_okayama_ebimeshi.webp",
            "alt": "岡山県 えびめし"
        },
        "spots": {
            "name": "岡山後楽園",
            "image": "/TouristSpots/33_okayama_okayama-korakuen.webp",
            "alt": "岡山県 岡山後楽園"
        }
    },
    "34": {
        "code": 34,
        "name": "広島県",
        "capital": "広島市",
        "description": "瀬戸内の島々と中国山地に挟まれ、海と山の恵みをどちらも受けてきた。牡蠣とレモンは生産量日本一を誇り、造船などものづくりも盛んで、港町らしい開放的な気風が漂う。平和を願う心と、熱く応援するスポーツ愛が同居する、情の深い土地柄だ。",
        "header": {
            "name": "厳島神社の大鳥居",
            "image": "/header/34_hiroshima_itsukushima.webp",
            "alt": "広島県 厳島神社の大鳥居"
        },
        "gourmet": {
            "name": "広島風お好み焼き",
            "image": "/LocalFood/34_hiroshima_okonomiyaki.webp",
            "alt": "広島県 広島風お好み焼き"
        },
        "spots": {
            "name": "原爆ドーム",
            "image": "/TouristSpots/34_hiroshima_atomic-bomb-dome.webp",
            "alt": "広島県 原爆ドーム"
        }
    },
    "35": {
        "code": 35,
        "name": "山口県",
        "capital": "山口市",
        "description": "本州の最西端に位置し、三方を海に囲まれた地形が、古くから大陸や九州との交流を生んできた。幕末には長州藩から多くの志士を輩出し、日本の近代化を大きく動かした歴史を持つ。穏やかな瀬戸内と荒々しい日本海、城下町の面影など多彩な表情を見せる。",
        "header": {
            "name": "元乃隅神社の鳥居と日本海",
            "image": "/header/35_yamaguchi_motonosumi.webp",
            "alt": "山口県 元乃隅神社の鳥居と日本海"
        },
        "gourmet": {
            "name": "瓦そば",
            "image": "/LocalFood/35_yamaguchi_kawara-soba.webp",
            "alt": "山口県 瓦そば"
        },
        "spots": {
            "name": "角島大橋",
            "image": "/TouristSpots/35_yamaguchi_tsunoshima-bridge.webp",
            "alt": "山口県 角島大橋"
        }
    },
    "36": {
        "code": 36,
        "name": "徳島県",
        "capital": "徳島市",
        "description": "阿波おどりの熱気で知られるが、日常は吉野川の恵みとともに穏やかに流れる。すだちの出荷量は全国の98％を占め、藍染めなど伝統の技も大切に受け継がれてきた。山深い祖谷のような秘境から鳴門の海まで、自然の振れ幅が大きいのが魅力の県だ。",
        "header": {
            "name": "鳴門海峡の大鳴門橋とうず潮",
            "image": "/header/36_tokushima_naruto.webp",
            "alt": "徳島県 鳴門海峡の大鳴門橋とうず潮"
        },
        "gourmet": {
            "name": "徳島ラーメン",
            "image": "/LocalFood/36_tokushima_tokushima-ramen.webp",
            "alt": "徳島県 徳島ラーメン"
        },
        "spots": {
            "name": "祖谷のかずら橋",
            "image": "/TouristSpots/36_tokushima_iya-kazurabashi.webp",
            "alt": "徳島県 祖谷のかずら橋"
        }
    },
    "37": {
        "code": 37,
        "name": "香川県",
        "capital": "高松市",
        "description": "全国で最も面積が小さい県ながら、讃岐うどんへの情熱は並外れて大きい。雨が少なくため池が多い土地で、水を大切に使う工夫を重ね、オリーブ栽培など新しい挑戦も続く。瀬戸内の島々では現代アートが息づき、小さな県に多彩な顔が詰まっている。",
        "header": {
            "name": "父母ヶ浜の夕日と水鏡",
            "image": "/header/37_kagawa_chichibugahama.webp",
            "alt": "香川県 父母ヶ浜の夕日と水鏡"
        },
        "gourmet": {
            "name": "讃岐うどん",
            "image": "/LocalFood/37_kagawa_sanuki-udon.webp",
            "alt": "香川県 讃岐うどん"
        },
        "spots": {
            "name": "栗林公園",
            "image": "/TouristSpots/37_kagawa_ritsurin-garden.webp",
            "alt": "香川県 栗林公園"
        }
    },
    "38": {
        "code": 38,
        "name": "愛媛県",
        "capital": "松山市",
        "description": "柑橘王国と呼ばれるほどみかん類が豊富で、伊予柑の生産量は日本一を誇る。道後温泉や四国遍路の札所が点在し、今治タオルに代表されるものづくりも盛んだ。瀬戸内の穏やかな海と山々に囲まれ、ゆったりと旅人を温かく迎える空気が今も流れている。",
        "header": {
            "name": "道後温泉本館",
            "image": "/header/38_ehime_dogo.webp",
            "alt": "愛媛県 道後温泉本館"
        },
        "gourmet": {
            "name": "鯛めし",
            "image": "/LocalFood/38_ehime_tai-meshi.webp",
            "alt": "愛媛県 鯛めし"
        },
        "spots": {
            "name": "松山城",
            "image": "/TouristSpots/38_ehime_matsuyama-castle.webp",
            "alt": "愛媛県 松山城"
        }
    },
    "39": {
        "code": 39,
        "name": "高知県",
        "capital": "高知市",
        "description": "県土の84％が森林で占められ、その割合は日本一だ。四万十川や仁淀川など清流が多く、太平洋の黒潮が豊かな漁場をもたらし、食文化も豪快に育まれた。坂本龍馬を生んだ土佐の気質は自由で大らかで、よさこい祭りの熱気と陽気さが今も息づいている。",
        "header": {
            "name": "四万十川の沈下橋",
            "image": "/header/39_kochi_shimanto.webp",
            "alt": "高知県 四万十川の沈下橋"
        },
        "gourmet": {
            "name": "かつおのたたき",
            "image": "/LocalFood/39_kochi_katsuo-no-tataki.webp",
            "alt": "高知県 かつおのたたき"
        },
        "spots": {
            "name": "桂浜と坂本龍馬像",
            "image": "/TouristSpots/39_kochi_katsurahama-ryoma.webp",
            "alt": "高知県 桂浜と坂本龍馬像"
        }
    },
    "40": {
        "code": 40,
        "name": "福岡県",
        "capital": "福岡市",
        "description": "九州の玄関口として古くから大陸との交流が盛んで、博多は商いの街として栄えてきた。福岡市と北九州市、二つの政令指定都市を擁する県は九州で唯一で、都市ごとに異なる個性を持つ。屋台文化や山笠の熱気など、人情味あふれるにぎわいが魅力だ。",
        "header": {
            "name": "太宰府天満宮の楼門（太鼓橋は同一画角の実在写真が得られず楼門中心）",
            "image": "/header/40_fukuoka_dazaifu.webp",
            "alt": "福岡県 太宰府天満宮の楼門（太鼓橋は同一画角の実在写真が得られず楼門中心）"
        },
        "gourmet": {
            "name": "博多とんこつラーメン",
            "image": "/LocalFood/40_fukuoka_hakata-tonkotsu-ramen.webp",
            "alt": "福岡県 博多とんこつラーメン"
        },
        "spots": {
            "name": "糸島・桜井二見ヶ浦",
            "image": "/TouristSpots/40_fukuoka_sakurai-futamigaura.webp",
            "alt": "福岡県 糸島・桜井二見ヶ浦"
        }
    },
    "41": {
        "code": 41,
        "name": "佐賀県",
        "capital": "佐賀市",
        "description": "玄界灘と有明海という性質の異なる二つの海に挟まれ、広い平野と山あいに暮らしが広がる。有田は日本磁器発祥の地とされ、唐津焼や伊万里焼など焼き物の文化が今も息づく。派手さより実直さを好む気質で、米や酒、海苔など食の恵みも豊かだ。",
        "header": {
            "name": "バルーンフェスタ・嘉瀬川河川敷",
            "image": "/header/41_saga_balloon.webp",
            "alt": "佐賀県 バルーンフェスタ・嘉瀬川河川敷"
        },
        "gourmet": {
            "name": "シシリアンライス",
            "image": "/LocalFood/41_saga_sicilian-rice.webp",
            "alt": "佐賀県 シシリアンライス"
        },
        "spots": {
            "name": "唐津城",
            "image": "/TouristSpots/41_saga_karatsu-castle.webp",
            "alt": "佐賀県 唐津城"
        }
    },
    "42": {
        "code": 42,
        "name": "長崎県",
        "capital": "長崎市",
        "description": "鎖国の時代に海外へ開かれた窓口として、西洋と中国の文化が港町に幾重にも重なってきた。島の数は1,479で日本一とされ、教会や洋館、祭りにも異国情緒が色濃く残る。坂の多い街並みと海の近さが、穏やかで開放的な人柄を育んできた。",
        "header": {
            "name": "眼鏡橋と中島川の紫陽花",
            "image": "/header/42_nagasaki_meganebashi.webp",
            "alt": "長崎県 眼鏡橋と中島川の紫陽花"
        },
        "gourmet": {
            "name": "長崎ちゃんぽん",
            "image": "/LocalFood/42_nagasaki_champon.webp",
            "alt": "長崎県 長崎ちゃんぽん"
        },
        "spots": {
            "name": "ハウステンボス",
            "image": "/TouristSpots/42_nagasaki_huis-ten-bosch.webp",
            "alt": "長崎県 ハウステンボス"
        }
    },
    "43": {
        "code": 43,
        "name": "熊本県",
        "capital": "熊本市",
        "description": "九州のほぼ中央にあり、世界最大級のカルデラを持つ阿蘇と、島々が連なる天草を抱える。城下町として栄えた歴史に、清らかな地下水と肥沃な大地が重なり、スイカの収穫量は日本一を誇る。豪快さと素朴さが同居する県民性も大きな魅力だ。",
        "header": {
            "name": "熊本城と桜",
            "image": "/header/43_kumamoto_kumamotojo.webp",
            "alt": "熊本県 熊本城と桜"
        },
        "gourmet": {
            "name": "馬刺し",
            "image": "/LocalFood/43_kumamoto_basashi.webp",
            "alt": "熊本県 馬刺し"
        },
        "spots": {
            "name": "阿蘇・草千里ヶ浜",
            "image": "/TouristSpots/43_kumamoto_aso-kusasenri.webp",
            "alt": "熊本県 阿蘇・草千里ヶ浜"
        }
    },
    "44": {
        "code": 44,
        "name": "大分県",
        "capital": "大分市",
        "description": "源泉数と湧出量がともに日本一とされる温泉県で、湯の恵みが暮らしや食、ものづくりにまで広がっている。豊後水道と山々に囲まれ、かぼすや乾しいたけなど山海の幸も実に豊富。のんびりと湯に浸かるように、穏やかな時間が流れる土地だ。",
        "header": {
            "name": "別府・海地獄のコバルトブルーの池",
            "image": "/header/44_oita_umijigoku.webp",
            "alt": "大分県 別府・海地獄のコバルトブルーの池"
        },
        "gourmet": {
            "name": "とり天",
            "image": "/LocalFood/44_oita_toriten.webp",
            "alt": "大分県 とり天"
        },
        "spots": {
            "name": "由布院・金鱗湖",
            "image": "/TouristSpots/44_oita_yufuin-kinrin-lake.webp",
            "alt": "大分県 由布院・金鱗湖"
        }
    },
    "45": {
        "code": 45,
        "name": "宮崎県",
        "capital": "宮崎市",
        "description": "「日本のひなた」と呼ばれるほど日差しに恵まれ、太平洋に面した温暖な気候が農業を育ててきた。古事記や日本書紀に記された日向神話の舞台が各地に残り、神楽の伝統も受け継がれる。きゅうりの生産量は全国有数で、明るくおおらかな気質が魅力。",
        "header": {
            "name": "高千穂峡・真名井の滝",
            "image": "/header/45_miyazaki_takachiho.webp",
            "alt": "宮崎県 高千穂峡・真名井の滝"
        },
        "gourmet": {
            "name": "チキン南蛮",
            "image": "/LocalFood/45_miyazaki_chicken-nanban.webp",
            "alt": "宮崎県 チキン南蛮"
        },
        "spots": {
            "name": "青島神社",
            "image": "/TouristSpots/45_miyazaki_aoshima.webp",
            "alt": "宮崎県 青島神社"
        }
    },
    "46": {
        "code": 46,
        "name": "鹿児島県",
        "capital": "鹿児島市",
        "description": "九州の南端から南北約600kmにわたり、桜島や霧島、屋久島や奄美の島々まで多彩な自然が続く。薩摩藩の歴史と進取の気性が残り、さつまいもの収穫量は日本一とされる。黒豚や焼酎など食文化も力強く、豪快で情に厚い人が多い土地だ。",
        "header": {
            "name": "錦江湾越しの桜島",
            "image": "/header/46_kagoshima_sakurajima.webp",
            "alt": "鹿児島県 錦江湾越しの桜島"
        },
        "gourmet": {
            "name": "黒豚とんかつ",
            "image": "/LocalFood/46_kagoshima_kurobuta-tonkatsu.webp",
            "alt": "鹿児島県 黒豚とんかつ"
        },
        "spots": {
            "name": "屋久島・白谷雲水峡",
            "image": "/TouristSpots/46_kagoshima_shiratani-unsuikyo.webp",
            "alt": "鹿児島県 屋久島・白谷雲水峡"
        }
    },
    "47": {
        "code": 47,
        "name": "沖縄県",
        "capital": "那覇市",
        "description": "日本の最西南端に位置し、亜熱帯の海に大小さまざまな島々が連なる。かつて琉球王国として栄え、グスクの遺跡や独自の言語、音楽、食文化が今も息づく。パイナップルの収穫量は日本一とされ、ゆったりとした時間と助け合いの心が根付く。",
        "header": {
            "name": "古宇利大橋",
            "image": "/header/47_okinawa_kouri.webp",
            "alt": "沖縄県 古宇利大橋"
        },
        "gourmet": {
            "name": "沖縄そば",
            "image": "/LocalFood/47_okinawa_okinawa-soba.webp",
            "alt": "沖縄県 沖縄そば"
        },
        "spots": {
            "name": "沖縄美ら海水族館",
            "image": "/TouristSpots/47_okinawa_churaumi.webp",
            "alt": "沖縄県 沖縄美ら海水族館"
        }
    }
};
