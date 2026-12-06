// ==========================================
// 2026 北海道 9 天 8 夜「鐵路＋自駕」
// 改行程只要改這個檔案，trip.html 不用動。
//
// 欄位說明
//   days[].place / leg   ：當天所在地（路線圖站名）／交通型態 rail 鐵路 | drive 自駕 | city 市區
//   days[].sun           ：當天日出／日落（畫日照時間軸用），選填
//   days[].weather       ：當天各地預報 [{ place, sky 天氣, hi/lo 高低溫, pop 降水機率 %, conf 信賴度 選填（氣象廳 A–C、tenki.jp A–E） }]，選填
//   days[].img           ：當天封面圖片網址，選填
//   days[].items[].kind：move 移動 | see 景點 | eat 吃 | lit 點燈 | stay 住宿 | warn 提醒
//   days[].items[].url ：選填，會顯示成「地圖」小連結
//   移動（kind: move）可以寫成「乘車券」：有 from/to 就會畫成卡片，欄位都選填
//     from / to   ：起點 → 終點            via   ：搭什麼（班次、車名）
//     arr / dur   ：到達時間／所需時間     mode  ：fly 飛機 | rail 鐵路 | drive 自駕 | taxi | bus | walk（只影響圖示）
//     board       ：在哪裡上車（幾樓、幾番線、怎麼走到月台），會加粗
//     boardUrl    ：上車處的地圖連結，只在上車處和上一項地點不同時才填
//     url         ：移動項目一律連「目的地」（開車＝導航目標，搭車＝下車站）；其他項目連該地點
//     alight      ：下車後怎麼走           fare  ：票價
//     ticket      ：怎麼買票／訂車、何時開賣（有填且未 booked 會顯示「待訂」）
//     note        ：備案、注意事項         booked：true 顯示「已劃位」
//   stays[].price      ：TWD，1 房 2 大人
//   todos[].done       ：true 會打勾並劃掉
//   順序就是陣列順序，想調整直接搬行。
// ==========================================
window.TRIP = {
  id: "hokkaido-2026",
  title: "北海道 9 天 8 夜",
  range: "2026/11/30（一）– 12/08（二）",
  mode: "Day 1 鐵路直達函館 → Day 3–6 自駕縱走 → Day 6–9 札幌定點鐵路遊",
  travelers: 2,
  updated: "2026-12-06（第二十九次修訂：Day 9 機場巴士班次改成官方時刻表的 07:48 班）",
  start: "2026-11-30", end: "2026-12-08",   // 倒數、標示「今天」用（ISO 日期）
  weatherAsOf: "氣象廳預報（12/4 17:00 發布）＋Open-Meteo 模式（山區與逐時），12/4 晚間抓取",   // 顯示在每天天氣標籤後面；更新預報時一起改
  rate: { JPY: 0.21 },                      // 1 日圓換多少台幣，費用表換算用；出發前改成當時匯率

  days: [
    {
      n: 1, date: "11/30", weekday: "一", place: "函館", leg: "rail", sun: { rise: "06:40", set: "16:05" }, weather: [{ place: "千歲", sky: "陰", hi: 7, lo: -2, pop: 40 }, { place: "函館", sky: "陰後雨", hi: 12, lo: 4, pop: 90 }],
      title: "抵達 → 特急北斗直達函館，大門橫丁晚餐",
      transport: "機場搭快速 Airport 一站到南千歲，換特急北斗 18 號直達函館。全程只換一次車",
      items: [
        { time: "09:30", kind: "move", mode: "fly", from: "桃園 TPE", to: "新千歲 CTS", via: "長榮 BR116", arr: "14:05", dur: "3 小時 35 分", booked: true,
          alight: "降落在國際線航廈。出關、領行李抓 1～1.5 小時，目標 15:35 前走到 JR 月台",
          url: "https://maps.google.com/?cid=1925957880204657142" },
        { time: "15:45", kind: "move", mode: "rail", from: "新千歲機場", to: "南千歲", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=42.7876478,141.6811348&destination=%E5%8D%97%E5%8D%83%E6%AD%B3%E9%A7%85&travelmode=transit", via: "JR 快速 Airport", arr: "15:48", dur: "3 分，一站就下",
          board: "國際線出關後上 2 樓，走航廈間連絡通道到國內線航廈（約 10 分；3 樓的連絡通道施工封閉到 2027 年 6 月，走 2 樓），再搭手扶梯下到 B1，就是 JR 新千歲機場站。只有一座月台，1、2 番線的車全部都會停南千歲，看發車看板哪班先開就上哪班，白天約 10 分一班",
          alight: "南千歲是下一站，上車就站門邊。到站通常停 3 番線（偶爾 2 番線）",
          fare: "含在下面那張「新千歲機場→函館」乘車券裡，不用另外買票、不要刷 IC 卡進站",
          ticket: "在這裡買到函館的票。下到 B1 先不要進剪票口，在剪票口外的大廳找綠色招牌「みどりの窓口」（綠色窗口，06:30–22:00），旁邊的「指定席券売機」就是要用的機器；另一種「話せる券売機」可以視訊請真人協助（06:00–23:00）。優先用機器，窗口常排滿換 JR Pass 的旅客。在機器上選：新千歲機場→函館、特急北斗 18 號（南千歲 16:17 發）、指定席 2 位，乘車券和特急券一起買，¥8,910／人、兩人 ¥17,820。備好日圓現金，海外信用卡偶爾刷不過。拿到紙票後投進剪票口進站，記得從另一頭取回，到函館出站還要用",
          note: "15:45 是目標班次，最晚 16:00 前上車都趕得上北斗（到南千歲約 16:03，換月台要上下樓梯，留 10 分）", url: "https://maps.google.com/?cid=13509866385236618813", boardUrl: "https://maps.google.com/?cid=18327298513405534209" },
        { time: "16:17", kind: "move", mode: "rail", from: "南千歲", to: "函館", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=%E5%8D%97%E5%8D%83%E6%AD%B3%E9%A7%85&destination=41.7732691,140.7276996&travelmode=transit", via: "JR 特急北斗 18 號", arr: "19:29", dur: "3 小時 12 分，全車指定席 5 節",
          board: "南千歲 1 番線。從 3 番線下車後，走樓梯或電梯上到剪票層，再下到對面的 1・2 番月台，在 1 番線候車。月台地上有車廂號碼，站在自己那節的位置",
          alight: "函館站是頭端式月台（通常 7 或 8 番線），下車往前走到底就是剪票口，同一層沒有樓梯",
          fare: "乘車券 ¥5,960 ＋ 指定席 ¥2,950 ＝ ¥8,910／人（從新千歲機場起算）",
          ticket: "到新千歲機場站 B1 現場買，買法寫在上一段「新千歲機場→南千歲」。11/29 先上えきねっと看 18 號空位，所剩不多就當下線上訂（買「新千歲機場→函館」、可變更票種），付款後一樣在機場站的指定席券売機取紙票才能進站",
          note: "沒劃到位不能上車。趕不上這班：下一班北斗 20 號南千歲 17:26 發、函館 20:39 到；末班 22 號南千歲 19:18 發、函館 22:31 到（2026 年 10 月時刻表）",
          url: "https://maps.google.com/?cid=5781354019882520584" },
        { time: "19:29", kind: "stay", text: "出剪票口，JR Inn Hakodate 就在站旁，步行 1 分。先放行李再出門", url: "https://maps.google.com/?cid=7462042706568881454" },
        { time: "19:45", kind: "eat",  text: "大門橫丁（函館ひかりの屋台）：站前步行 3 分的屋台村，26 家小店，坐吧台當晚餐兼宵夜。想吃拉麵有龍鳳（味噌、鹽味都有），不想吃麵就烤雞串、海鮮、關東煮配一杯。開到深夜，不趕", url: "https://maps.google.com/?cid=8516890645787163984" },
        { time: "21:30", kind: "stay", text: "回 JR Inn 泡頂樓大眾湯，早點睡。Day 2 從 08:00 排到 22:00" },
        { time: "",      kind: "warn", text: "金森倉庫今晚不去：海上大聖誕樹 12/1 才點燈，Day 2 下函館山後會去看，不重複" },
      ]
    },
    {
      n: 2, date: "12/01", weekday: "二", place: "函館", leg: "city", sun: { rise: "06:40", set: "16:05" }, weather: [{ place: "函館", sky: "雨後陰，午後局部雪・西風強", hi: 10, lo: 5, pop: 50 }],
      title: "函館一日：朝市、元町、五稜星の夢、大黑屋、百萬夜景",
      transport: "市電＋自駕。上午市電遊元町、灣區，13:30 ORIX 函館駅前店取車、隔壁 MaxValu 採買，下午開熱帶植物園（猴子泡溫泉）、五稜郭，晚餐後停回 JR Inn 再搭市電上函館山",
      items: [
        { time: "08:00", kind: "eat",  text: "函館朝市海鮮丼（飯店樓下步行 1 分）。冬季常無活烏賊，別抱太大期待", url: "https://maps.google.com/?cid=17926985682041659219" },
        { time: "09:30", kind: "move", mode: "rail", from: "函館駅前", to: "十字街", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.7723471,140.7278306&destination=41.7643973,140.7194843&travelmode=transit", via: "函館市電 ② 或 ⑤", dur: "5 分",
          board: "飯店門口站前廣場就是「函館駅前」電停。往「谷地頭」② 或「函館どつく前」⑤ 都會到，看哪台先來。中門上車抽整理券，或直接刷 IC（Suica／Kitaca 可用）",
          alight: "十字街下車，前門付費。往八幡坂、元町教會群步行上坡 10 分；想省腳力就多坐一站到「末広町」（只有 ⑤ 會到）",
          fare: "單程 ¥250 起（2025 年調漲後）。今天只搭 3 趟共 ¥750，比 1 日券 ¥800 便宜，直接刷 Suica 就好",
          note: "市電 1 日券、市電・巴士共通 1 日券都不用買", url: "https://maps.google.com/?cid=15083036617362647245", boardUrl: "https://maps.google.com/?cid=6191852876028320157" },
        { time: "10:00", kind: "see",  text: "八幡坂、元町教會群、舊函館區公會堂", url: "https://maps.google.com/?cid=10346180920601162641" },
        { time: "11:30", kind: "eat",  text: "Angelique Voyage 外帶可麗餅、生巧克力（弥生町，元町往西下坡步行約 10 分，大町電停旁）。只能外帶、賣完就關，10:00 開門，越早越好。買完走 15 分到灣區吃午餐", url: "https://maps.google.com/?cid=10953249993129205766" },
        { time: "",      kind: "warn", text: "Angelique Voyage 公休各家資料不一（不定休／週一／週一二），12/1 是週二，出發前到官網或打 0138-76-7150 確認；沒開就直接去灣區" },
        { time: "12:00", kind: "eat",  text: "走到灣區吃小丑漢堡（金森倉庫附近有分店）。份量吃少一點，留胃給晚上的羊肉。12:40 吃完走 3 分到「十字街」電停", url: "https://maps.google.com/?cid=17703340670082740283" },
        { time: "12:45", kind: "move", mode: "rail", from: "十字街", to: "函館駅前", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.7643973,140.7194843&destination=41.7723471,140.7278306&travelmode=transit", via: "函館市電 ② 或 ⑤", arr: "12:50", dur: "5 分",
          board: "十字街電停往「函館駅前・湯の川」方向那側月台，② 或 ⑤ 都到",
          alight: "函館駅前下車，站前廣場左手邊就是若松町，走 2 分到 ORIX 函館駅前店",
          fare: "¥250，刷 Suica", url: "https://maps.google.com/?cid=445570023415382660", boardUrl: "https://maps.google.com/?cid=15083036617362647245" },
        { time: "13:00", kind: "move", mode: "walk", from: "函館駅前電停", to: "ORIX 租車 函館駅前店", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.7723471,140.7278306&destination=41.7743147,140.7291618&travelmode=walking", via: "步行 2 分", dur: "13:30 取車，手續約 30 分",
          board: "若松町 23-6，JR 函館站正面口出來左轉步行 2 分。冬季 09:00 才開門，所以才排下午取車",
          alight: "報 Tabirai 預約號碼 101865169，刷信用卡付 ¥75,993（RAP、ETC 卡已含在內，不用再加）。櫃台只要辦 HEP 5 日版 ¥9,600（12/1–12/5）。核對雪胎、4WD、還車據點「札幌駅前店 12/5 16:30」。拍一圈車身照片，三個箱子直接放後車廂",
          ticket: "已訂（Tabirai 預約號碼 101865169，2026/10/28）。ORIX CX-5 同等級（RD）禁菸、4WD、雪胎，12/1 13:30 函館駅前店取 → 12/5 16:30 札幌駅前店還，共 99 小時（超時每小時 ¥1,320）。車資 ¥50,143＋異地還車 ¥22,000＋RAP 安心方案 ¥3,300＋ETC 卡 ¥550＝¥75,993，含免責補償與導航，現場刷卡", booked: true,
          url: "https://maps.google.com/?cid=445570023415382660" },
        { time: "13:35", kind: "eat",  text: "取車後開 1 分鐘到隔壁 MaxValu 若松店（若松町 25-1，09:00–22:00），停店家停車場。買今晚宵夜、飲料，和明天自駕的零食和水，13:55 離開。東西放車上（冬天車裡像冰箱），晚上停回 JR Inn 再把宵夜拿進房間", url: "https://maps.google.com/?cid=1624260194306080795" },
        { time: "13:55", kind: "move", mode: "drive", from: "MaxValu 若松店", to: "函館市熱帶植物園", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.7741723,140.7304716&destination=%E5%87%BD%E9%A4%A8%E5%B8%82%E7%86%B1%E5%B8%AF%E6%A4%8D%E7%89%A9%E5%9C%92&travelmode=driving", via: "國道 278 → 湯川（漁火通沿海）", arr: "14:15", dur: "約 7 公里、20 分",
          board: "導航設「函館市熱帯植物園」（湯川町 3-1-15）。第一次上路，取車後先開到隔壁超市停車場熟悉一下車，站前慢慢開，出市區路就寬了",
          alight: "植物園有免費停車場（124 格），停好就是入口",
          note: "函館初雪平年 11/1，12 月初市區幾乎沒積雪，多是濕路面或薄冰，是最輕鬆的練車日。先在站前慢慢開，感受一下煞車距離", url: "https://www.google.com/maps/search/?api=1&query=%E5%87%BD%E9%A4%A8%E5%B8%82%E7%86%B1%E5%B8%AF%E6%A4%8D%E7%89%A9%E5%9C%92" },
        { time: "14:15", kind: "see",  text: "函館市熱帶植物園：溫室熱帶植物，加上戶外猴山的「泡溫泉的日本獼猴」（往年 12/1 開始泡，剛好是今天）。冬季 09:30–16:30，門票 ¥300／人，約 40 分就夠，14:55 離開", url: "https://www.google.com/maps/search/?api=1&query=%E5%87%BD%E9%A4%A8%E5%B8%82%E7%86%B1%E5%B8%AF%E6%A4%8D%E7%89%A9%E5%9C%92" },
        { time: "14:55", kind: "move", mode: "drive", from: "熱帶植物園", to: "五稜郭（Times 五稜郭町第 2 停車場）", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=%E5%87%BD%E9%A4%A8%E5%B8%82%E7%86%B1%E5%B8%AF%E6%A4%8D%E7%89%A9%E5%9C%92&destination=41.792433,140.7525145&travelmode=driving", via: "湯川 → 產業道路 → 行啓通", arr: "15:15", dur: "約 6 公里、20 分",
          board: "導航設「タイムズ五稜郭町第2」（五稜郭町 33，32 格）。24 小時上限 ¥700，一路停到晚餐後不用移車",
          alight: "停好走 5 分到五稜郭塔。客滿就改五稜郭觀光停車場（五稜郭町 27-7，97 格，1 小時 ¥200、之後每 30 分 ¥100）",
          fare: "停車 ¥700", url: "https://maps.google.com/?cid=16465083688299179515" },
        { time: "15:30", kind: "lit",  text: "先在地面繞護城河一圈（1.8 公里）。16:05 日落，走到一半就能看它點燈成星形", url: "https://maps.google.com/?cid=7784164465363393765" },
        { time: "16:30", kind: "lit",  text: "五稜郭塔看「五稜星の夢」點燈首日，從 90 公尺高俯瞰點燈的星形護城河。塔營業至 18:00（售票 17:50），看完走去大黑屋剛好", url: "https://maps.google.com/?cid=8499972688741247134" },
        { time: "18:00", kind: "eat",  text: "大黑屋 函館五稜郭店 成吉思汗烤羊肉。✅ 已透過 Tabelog 訂位 12/1（二）18:00、2 位（僅訂座位），18:00–19:15 離席。店沒有自己的停車場，但有附近停車場補助折扣（一組一台），結帳時出示 Times 停車券問一下", url: "https://maps.google.com/?cid=5630239066948035185" },
        { time: "",      kind: "warn", text: "大黑屋：餐費現場付，訂位用的信用卡不一定能在店內刷，備好現金。12/1 05:59（JST）前免費取消；當天取消或未到店 ¥3,000／人；系統手續費 ¥880 已扣、不退" },
        { time: "19:15", kind: "move", mode: "drive", from: "大黑屋（走 5 分回 Times 停車場）", to: "JR Inn 函館 停車場", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.792433,140.7525145&destination=41.7737848,140.7256675&travelmode=driving", via: "行啓通 → 國道 5 號", arr: "19:35", dur: "約 3 公里、10 分",
          board: "市區平路有路燈。飯店停車場 60 格露天、先到先停、¥600／晚、14:00 到隔天 12:00 可自由進出，入口位置 Day 1 入住時先問好",
          alight: "停好直接走到站前廣場的「函館駅前」電停",
          fare: "停車 ¥600",
          note: "夜間市區路口和橋面可能有黑冰，提早放油門，不要急煞", url: "https://maps.google.com/?cid=7462042706568881454" },
        { time: "19:40", kind: "move", mode: "rail", from: "函館駅前", to: "十字街", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.7723471,140.7278306&destination=41.7643973,140.7194843&travelmode=transit", via: "函館市電 ② 或 ⑤", arr: "19:45", dur: "5 分，再上坡步行 10 分",
          board: "站前廣場「函館駅前」電停，往「谷地頭」② 或「函館どつく前」⑤ 都會到",
          alight: "十字街下車，沿南部坂上坡步行 10 分到函館山纜車山麓站。雪天穿防滑鞋",
          fare: "¥250，刷 Suica",
          note: "⚠️ 19:45 還沒停好車就別搭市電，從飯店直接叫計程車到「函館山ロープウェイ山麓駅」，約 10 分、¥1,200 上下", url: "https://maps.google.com/?cid=15083036617362647245", boardUrl: "https://maps.google.com/?cid=6191852876028320157" },
        { time: "20:15", kind: "lit",  text: "函館山纜車上山看百萬夜景，20:15–21:00。往復 ¥1,800／人，IC 卡可付。冬季（10/1–4/19）末班上行 20:30、末班下行 21:00（官網），約 20:00 到山麓站，只有 30 分緩衝，20:30 前一定要搭上；山頂約 40 分只看景拍照，20:00 後人潮已散比較好拍", url: "https://maps.google.com/?cid=16087826284728213081" },
        { time: "",      kind: "warn", text: "強風備案：11/30 預報 12/1 西風強（渡島西部非常に強く），纜車遇強風會停駛或提早收班。19:15 離開大黑屋前先看官網首頁「運行状況」（334.co.jp）或打 0138-23-3105。停駛就不上山、也不再爬八幡坂（早上去過，晚上風大坡滑）：停好車後搭市電到十字街，走平路 5 分到金森倉庫，提早看海上聖誕樹（點燈到 22:00），看完沿海岸走回 JR Inn 早點休息，Day 3 08:00 要出發。就算有開，山頂風大體感很冷，帽子手套要帶", url: "https://334.co.jp/" },
        { time: "21:05", kind: "move", mode: "walk", from: "函館山纜車 山麓站", to: "金森紅磚倉庫前", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.7609019,140.7142673&destination=41.7664927,140.7163777&travelmode=walking", via: "下坡走十字街到灣區", arr: "21:15", dur: "約 10 分" },
        { time: "21:15", kind: "lit",  text: "はこだてクリスマスファンタジー：赤レンガ倉庫前海上的大聖誕樹，點燈到 22:00（12/1 是開幕首日）。看到 21:45 就走", url: "https://maps.google.com/?cid=1042983134241268216" },
        { time: "21:45", kind: "move", mode: "walk", from: "金森紅磚倉庫", to: "JR Inn 函館", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.7664927,140.7163777&destination=41.7737848,140.7256675&travelmode=walking", via: "沿海岸步行，或十字街搭市電到函館駅前", arr: "22:00", dur: "約 15 分" },
        { time: "22:00", kind: "stay", text: "回 JR Inn 泡頂樓大眾湯" },
        { time: "",      kind: "warn", text: "冬季函館山登山車道封閉、登山巴士停駛，只能搭纜車。十字街站步行 10 分上坡，雪天穿防滑鞋" }
      ]
    },
    {
      n: 3, date: "12/02", weekday: "三", place: "洞爺湖", leg: "drive", sun: { rise: "06:40", set: "16:00" }, weather: [{ place: "函館", sky: "晴", hi: 6, lo: 4, pop: 0 }, { place: "真狩", sky: "陰轉多雲時晴", hi: 2, lo: -1, pop: 10 }, { place: "洞爺湖", sky: "晴・風稍強", hi: 3, lo: 1, pop: 0 }],
      title: "函館出發 → 大沼 → 真狩羊蹄山大道 → 洞爺湖溫泉",
      transport: "自駕。09:00–09:30 從 JR Inn 停車場出發（最晚 09:30），大沼看一眼駒岳、買糰子，11:00 上道央道，126 公里高速到洞爺湖，午餐筒倉展望台，下午繞去真狩拍羊蹄山，日落前回湖之栖",
      items: [
        { time: "09:30", kind: "move", mode: "drive", from: "JR Inn 函館 停車場", to: "大沼公園", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.7737848,140.7256675&destination=41.9810315,140.6697454&travelmode=driving", via: "函館新道（國道 5 號）", arr: "10:15", dur: "約 30 公里、40 分",
          board: "退房前先把行李搬上車，昨天停的位置開出來就是國道 5 號。導航設「大沼公園駅」，上函館新道往北是免費快速路，出市區後就是直路",
          alight: "大沼公園駅前有停車場（冬季多免費），停好步行遊湖，不要開進湖畔小路",
          note: "大沼在內陸比函館多雪，函館新道出市區後若變壓雪路就維持 60 以下", url: "https://maps.google.com/?cid=4875462133006477463" },
        { time: "10:15", kind: "see",  text: "大沼公園：太冷就不走步道，停車後到湖畔廣場看駒岳、拍照 15–20 分就好。09:00 出發的話可以多走一座橋；11:00 一定要開走", url: "https://maps.google.com/?cid=8656010056954195789" },
        { time: "10:40", kind: "eat",  text: "沼之家大沼糰子，買了回車上吃", url: "https://maps.google.com/?cid=16289505425784233282" },
        { time: "11:00", kind: "move", mode: "drive", from: "大沼公園", to: "筒倉展望台（サイロ展望台）", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=41.9810315,140.6697454&destination=%E3%82%B5%E3%82%A4%E3%83%AD%E5%B1%95%E6%9C%9B%E5%8F%B0&travelmode=driving", via: "大沼公園 IC → 道央道 → 虻田洞爺湖 IC → 國道 230", arr: "13:00", dur: "約 131 公里、1 小時 40 分（IC 到 IC 126 公里），冬季抓 2 小時",
          board: "大沼公園駅開 10 分到大沼公園 IC。上道央道後一路往札幌方向，不用換線",
          alight: "虻田洞爺湖 IC 下，不進溫泉街，接國道 230 往留壽都方向約 15 公里、15 分，展望台在湖西北側高台，有大停車場",
          fare: "ETC ¥3,390；有辦 HEP 就不另收",
          note: "途中只有八雲 PA、有珠山 SA 能休息上廁所。長萬部一帶冬天常有地吹雪，看到前車煞車燈就減速、開霧燈。洞爺湖在太平洋側雪少，12 月初常只有薄雪", url: "https://maps.google.com/?cid=17990906157517653143" },
        { time: "13:00", kind: "eat",  text: "筒倉展望台 2 樓展望餐廳午餐，邊吃邊鳥瞰洞爺湖、中島、有珠山。冬季 08:30–17:00。13:45 出發往真狩", url: "https://maps.google.com/?cid=17990906157517653143" },
        { time: "13:45", kind: "move", mode: "drive", from: "筒倉展望台", to: "真狩村 佐々木商店前（羊蹄山大道）", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=%E3%82%B5%E3%82%A4%E3%83%AD%E5%B1%95%E6%9C%9B%E5%8F%B0&destination=42.7630201,140.8021441&travelmode=driving", via: "國道 230 → 道道 97", arr: "14:30", dur: "約 26 公里、冬季抓 40 分",
          board: "導航設「佐々木商店 真狩」（真狩村 117-87，米店）。國道 230 往留壽都方向，再接道道 97 進真狩市街",
          alight: "佐々木商店前那條街正對羊蹄山，就是拍照點。米店只是地標，不要停店家停車場；車停到附近道の駅 真狩フラワーセンター（真狩村光 8-3，免費、有廁所）再走過去",
          note: "拍照站人行道或路邊，不要站到車道中間，市街仍有車輛往來。路肩被雪堆佔掉就別路邊停", url: "https://maps.google.com/?cid=18230454263254153994" },
        { time: "14:30", kind: "see",  text: "羊蹄山大道：佐々木商店前的直線街道盡頭就是羊蹄山。下午陽光從西南斜照山的南面，15:00 前光線最好。12/2 預報晴時多雲，是整趟最有機會看清楚羊蹄山的一天。下車拍 10–15 分就夠，最晚 15:00 離開", url: "https://maps.google.com/?cid=18230454263254153994" },
        { time: "15:00", kind: "move", mode: "drive", from: "真狩村", to: "The Lake Suite 湖之栖", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=42.7630201,140.8021441&destination=42.565524,140.8331724&travelmode=driving", via: "道道 97 → 國道 230 → 洞爺湖溫泉 → 沿湖東岸到壯瞥", arr: "15:50", dur: "約 38 公里、冬季抓 50 分",
          board: "原路回國道 230 下到洞爺湖溫泉，再沿湖往東約 2 公里到湖之栖",
          note: "16:00 日落，15:00 晚出發的話最後一段會天黑。湖邊路面背陽處易結冰，提早減速", url: "https://maps.google.com/?cid=8979470085385224527" },
        { time: "15:50", kind: "stay", text: "入住 The Lake Suite 湖之栖，先泡一輪客室露天風呂", url: "https://maps.google.com/?cid=8979470085385224527" },
        { time: "16:45", kind: "lit",  text: "開車 5 分鐘回溫泉街，看 17:00 點亮的燈飾隧道（にぎわい広場，免費）與手湯足湯。戶外 20–30 分就夠，冷了就回旅館泡湯", url: "https://maps.google.com/?cid=9444538823237424256" },
        { time: "18:30", kind: "eat",  text: "回旅館一泊二食會席晚餐", url: "https://maps.google.com/?cid=8979470085385224527" },
        { time: "",      kind: "warn", text: "湖之栖在壯瞥町、離溫泉街約 2 公里，雪地走不到要開車。點燈排在晚餐前，天黑前回旅館就不用再夜間開車" }
      ]
    },
    {
      n: 4, date: "12/03", weekday: "四", place: "富良野", leg: "drive", sun: { rise: "06:35", set: "15:55" }, weather: [{ place: "洞爺湖", sky: "雨（清晨 0°C）", hi: 4, lo: 0, pop: 80 }, { place: "占冠", sky: "雪（中午前後最大，約 10–15 cm）", hi: 0, lo: -4, pop: 80 }, { place: "富良野", sky: "雨夾雪到晚上", hi: 2, lo: -1, pop: 70 }],
      title: "洞爺湖 → 富良野",
      transport: "自駕。道央道 → 道東道 → 占冠 IC → 國道 237，約 250 公里、冬季 3.5～4 小時",
      items: [
        { time: "09:00", kind: "move", mode: "drive", from: "湖之栖（壯瞥）", to: "富良野 Nozo Hotel", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=42.565524,140.8331724&destination=43.3427835,142.3618269&waypoints=42.466480%2C140.909550%7C%E9%81%93%E3%81%AE%E9%A7%85%20%E8%87%AA%E7%84%B6%E4%BD%93%E6%84%9F%E3%81%97%E3%82%80%E3%81%8B%E3%81%A3%E3%81%B7&travelmode=driving", via: "道央道 → 千歲惠庭 JCT → 道東道 → 占冠 IC → 國道 237", arr: "13:30", dur: "約 250 公里、冬季 3.5～4 小時（含兩次休息）",
          board: "照「路線」連結導航：已設兩個中途點（有珠山 SA 下り、道の駅 自然体感しむかっぷ），把路線固定在道央道 → 道東道，全程 250 公里。不設中途點時導航可能改帶國道 453 經支笏湖的山路，下雪天不要走。出發前加滿油：飯店往西 2 公里（洞爺湖温泉）和往東 2.5 公里（壮瞥温泉）各有一間 ENEOS，營業時間沒查到；沒開就上高速後在有珠山 SA 加（伊達 IC 過後 2.4 公里，08:00–20:00）。上道央道往札幌方向，到千歲惠庭 JCT 靠左切道東道往帯広方向",
          alight: "占冠 IC 下，接國道 237 北上經幾寅、山部到富良野約 1 小時 10 分。Nozo Hotel 在市街，有免費停車場",
          fare: "ETC 約 ¥5,000（虻田洞爺湖→占冠）；有辦 HEP 就不另收",
          note: "⚠️ 全程最有雪的一天。占冠、トマム一帶是道內最冷區，道東道隧道出口常是壓雪路，國道 237 進富良野也是壓雪，時速 70 以下、時間多抓三成。休息點：有珠山 SA（上高速後第一個，有 ENEOS 加油站 08:00–20:00，在這裡加滿）、樽前 SA、由仁 PA、占冠 PA。道東道這段沒把握有加油站，PA 多半只有廁所和販賣機，不要等到後面才加。前一晚看 tenki.jp 和ドラとら，若道東道因暴雪封閉，改道央道北上到滝川 IC 轉國道 38 往富良野，多繞約 50 公里、多 1 小時", url: "https://maps.google.com/?cid=7805860625234729899" },
        { time: "",      kind: "warn", text: "12/2 晚預報：整路都有降水。洞爺出發時 0～1°C 毛毛雨，剛上路可能結冰；伊達一帶是雨；苫小牧、千歲轉雪；道東道夕張到占冠 0°C 上下持續下雪，能見度約 1–2 公里；最難的是占冠 IC 到富良野的國道 237，中午前後雪最大（每小時 1–2 公分），陣風 11–14 m/s 會有地吹雪。最晚 09:30 出發，車程抓 4.5–5 小時，日落 15:55 前要到。出門前看ドラとら（道東道有沒有限速或封閉）和北の道ナビ。下占冠 IC 後可在道の駅「自然体感しむかっぷ」休息、看路況再上國道 237" },
        { time: "13:30", kind: "eat",  text: "抵富良野，午餐在地咖哩歐姆蛋包飯", url: "https://www.google.com/maps/search/?api=1&query=%E5%AF%8C%E8%89%AF%E9%87%8E%20%E3%82%AA%E3%83%A0%E3%82%AB%E3%83%AC%E3%83%BC" },
        { time: "14:30", kind: "see",  text: "富良野市街散策（果醬園、起司工房可視時間安排）", url: "https://maps.google.com/?cid=15060094826285895377" },
        { time: "15:30", kind: "stay", text: "入住 Nozo Hotel", url: "https://maps.google.com/?cid=7805860625234729899" },
        { time: "16:00", kind: "lit",  text: "散步到森林精靈露台看雪景點燈（富良野日落約 15:55）。木屋小店可以進去逛著取暖，戶外合計 30–40 分就夠；冷了進新富良野王子飯店館內，不用撐到 19:00", url: "https://maps.google.com/?cid=12084578554544908332" },
        { time: "19:00", kind: "see",  text: "回飯店大眾湯與三溫暖", url: "https://maps.google.com/?cid=7805860625234729899" }
      ]
    },
    {
      n: 5, date: "12/04", weekday: "五", place: "美瑛", leg: "drive", sun: { rise: "06:35", set: "15:55" }, weather: [{ place: "美瑛", sky: "陰，朝晚小雪", hi: -2, lo: -6, pop: 40 }, { place: "白金青池", sky: "陰，零星飄雪・傍晚風弱", hi: -5, lo: -8, pop: 50 }],
      title: "美瑛白天雪原，入夜連拍兩處點燈",
      transport: "自駕。富良野 → 美瑛市街 35 公里，美瑛 → 白金（青池）20 公里，看完點燈 17:20 上車、天黑後開 45 公里回富良野（全程唯一夜駕，風險在道道 966 前 20 公里）",
      items: [
        { time: "08:30", kind: "move", mode: "drive", from: "Nozo Hotel 富良野", to: "美瑛（Ken & Mary 之樹停車場）", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.3427835,142.3618269&destination=43.608189,142.4637136&travelmode=driving", via: "國道 237 北上", note: "富良野、美瑛 12 月初積雪 20–30 公分是常態，全程壓雪路面。早上黑冰最多，橋面和路口先放慢", arr: "09:15", dur: "約 36 公里、45 分",
          board: "出發前把 Ken & Mary 之樹、七星之樹、四季彩之丘、白鬚瀑布、青池都加進導航。國道 237 筆直好開",
          alight: "美瑛的樹木景點都在田間道路，冬季路肩窄又滑，只停指定停車場，千萬別停路邊下車拍照", url: "https://maps.google.com/?cid=9424186105606656036" },
        { time: "09:15", kind: "see",  text: "美瑛冬日巡禮：Ken & Mary 之樹、七星之樹。每個點下車 5–10 分拍照，其餘在車上看；10:45 收工開去じゅんぺい，趕 11:00 開門；提早結束就先進美瑛市區的道の駅びえい「丘のくら」取暖", url: "https://maps.google.com/?cid=10297171432533081817" },
        { time: "11:00", kind: "eat",  text: "洋食とCafe じゅんぺい午餐（美瑛町本町 4-4-10，美瑛站走路 5–10 分，停車場 18 台）：招牌是炸蝦丼（えび丼）。11:00–15:00、週一公休（12/4 週五有開），賣完會提早關。不能訂位、只收現金。11:00 開門就到最不用排。吃完約 12:00，這時決定下午走白天版還是夜間版", url: "https://www.google.com/maps/search/?api=1&query=%E6%B4%8B%E9%A3%9F%E3%81%A8cafe%E3%81%98%E3%82%85%E3%82%93%E3%81%BA%E3%81%84%20%E7%BE%8E%E7%91%9B%E7%94%BA%E6%9C%AC%E7%94%BA4-4-10" },
        { time: "",      kind: "warn", text: "じゅんぺい：人多時要排隊，電話 0166-92-1028。現金要帶夠，兩人抓 ¥4,000–5,000" },
        { time: "13:30", kind: "see",  text: "四季彩之丘廣袤雪原（冬季有雪上摩托車等活動）。戶外 30 分左右就夠，有室內賣店可以取暖", url: "https://maps.google.com/?cid=12176949506243369022" },
        { time: "14:45", kind: "see",  text: "聖誕樹之木（クリスマスツリーの木）：美馬牛雪原上孤獨一棵雲杉，離四季彩之丘 5 分鐘車程，下午側光最好拍。沒有正式停車場，只停路邊指定空地、不下田", url: "https://maps.google.com/?cid=17040651620997830711" },
        { time: "15:45", kind: "move", mode: "drive", from: "美瑛市街", to: "白金 白鬚瀑布", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.5911116,142.4617047&destination=43.4736302,142.6380165&travelmode=driving", via: "道道 966 往白金溫泉", note: "道道 966 是觀光路線有定期除雪，但彎多、壓雪，不超車、天黑前到", arr: "16:15", dur: "約 20 公里、30 分",
          board: "15:55 日落，要在天黑前開到。沿途是上坡山路，有結冰就慢",
          alight: "停白金觀光中心停車場（免費），步行 2 分到藍河橋看瀑布。之後再開 3 分到青池停車場（冬季免費）", url: "https://maps.google.com/?cid=6488785120386582171" },
        { time: "16:30", kind: "lit",  text: "白鬚瀑布點燈（藍水與冰柱）", url: "https://maps.google.com/?cid=362140915972662822" },
        { time: "16:50", kind: "lit",  text: "車程 3 分鐘轉青池看夜間點燈（12 月點燈 16:30–21:00）。拍到 17:15 就收，17:20 上車，不要待到路上沒車", url: "https://maps.google.com/?cid=345959270472972190" },
        { time: "17:20", kind: "move", mode: "drive", from: "青池", to: "Nozo Hotel 富良野", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.4934738,142.6142144&destination=43.3427835,142.3618269&travelmode=driving", via: "道道 966 → 國道 237 南下", arr: "18:20", dur: "約 36 公里、45 分，雪夜抓 1 小時",
          board: "青池停車場出發，先下山回美瑛市街再接國道 237。17:00–18:00 是當地人下班時段，國道 237 上有車流可以跟，比晚一點路上空蕩蕩安全",
          note: "道道 966 白金→美瑛這 20 公里兩側是開闊農田，地吹雪會突然白茫茫，看不清就減速開雙黃燈，不要急。夜間鹿會衝出來。回程順路可在美瑛或上富良野吃晚餐", url: "https://maps.google.com/?cid=7805860625234729899" },
        { time: "18:20", kind: "stay", text: "返回 Nozo Hotel 連住第二晚", url: "https://maps.google.com/?cid=7805860625234729899" },
        { time: "18:30", kind: "eat",  text: "炭火Dining TSUNAGI つなぎ晚餐（北の峰町 22-29，離 Nozo Hotel 約 250 公尺、走路 3–4 分，車停飯店走過去）：炭火燒烤居酒屋，Google 評分 4.9。17:00–23:00、週一公休（另有不定休）。很多人沒訂位被拒，先訂位：0167-23-1880（忙時可能沒人接，可以直接走過去訂）。走白天版的話 17:00 開門就能去", url: "https://www.google.com/maps/search/?api=1&query=%E7%82%AD%E7%81%ABDining%20TSUNAGI%20%E3%81%A4%E3%81%AA%E3%81%8E%20%E5%AF%8C%E8%89%AF%E9%87%8E%E5%B8%82%E5%8C%97%E3%81%AE%E5%B3%B0%E7%94%BA22-29" },
        { time: "",      kind: "warn", text: "夜駕判斷分兩關，任一關不過就走白天版。① 早上試路：08:30 開往美瑛的國道 237 就是試路，在後方沒車的直線上輕踩一下煞車，看 ABS 會不會作動；會滑、或心裡不踏實，當場定案今天不夜駕。② 中午看預報：tenki.jp 美瑛傍晚有降雪或強風就放棄點燈。白天版＝14:30 去白鬚瀑布、青池看白天雪景（結冰覆雪、沒有藍色但仍漂亮），16:00 前回到富良野，整天不夜駕" },
        { time: "",      kind: "warn", text: "黑冰（ブラックアイスバーン）：路面看起來只是濕濕黑黑的，其實是一層薄冰。11/30 預報 12/3 雨或雪（美瑛、白金山區可能積雪 10 公分以上）、12/4 全天 −2～−8°C，前一天的水會結冰，這天最容易遇到。好發處：橋面、隧道出入口、背陽的彎道、路口停止線前，清晨和日落後最多。徵兆：氣溫零下而路面發亮反光、胎噪突然變安靜、方向盤變輕。遇到時不踩煞車、不打方向盤，鬆油門讓車直直滑過去。四驅只幫起步、不幫煞車：車距拉到平常兩倍以上，進彎和路口前就把速度減完" },
        { time: "",      kind: "warn", text: "12 月初青池已結冰覆雪，白天看不到藍色。點燈版才是冬季唯一正確的打開方式" }
      ]
    },
    {
      n: 6, date: "12/05", weekday: "六", place: "TOMAMU→札幌", leg: "drive", sun: { rise: "06:45", set: "16:00" }, weather: [{ place: "占冠", sky: "陰，上午零星雪・有霧", hi: -1, lo: -10, pop: 30 }, { place: "支笏湖", sky: "陰，無降水", hi: 1, lo: -2, pop: 10 }, { place: "札幌", sky: "陰，傍晚零星雪", hi: 1, lo: -3, pop: 10 }],
      title: "霧冰露台 → 支笏湖 → 札幌還車",
      transport: "自駕南線約 250 公里：富良野 → 星野 TOMAMU 霧冰露台 → 道東道 → 千歲 → 支笏湖 → 札幌，15:25 由緣門口卸行李、15:40 ORIX 札幌駅前店還車。全程白天",
      items: [
        { time: "08:00", kind: "move", mode: "drive", from: "Nozo Hotel 富良野", to: "星野 TOMAMU 雲海ゴンドラ乘車處", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.3427835,142.3618269&destination=43.0648699,142.6232696&travelmode=driving", via: "國道 237 南下 → 占冠 → 道道 136", arr: "09:30", dur: "約 70 公里、1 小時 15 分（雪路抓 1 小時 30 分）",
          board: "退房後導航設「雲海ゴンドラのりば」（星野リゾート トマム），日歸停車場免費。這段是 12/3 走過的國道 237 反向",
          alight: "纜車站買往返票 ¥2,500／人。霧冰在氣溫 −2～−10°C 時出現，早上最漂亮，中午後會掉",
          note: "占冠一帶是山區，早上黑冰多。出發前看ドラとら與北の道ナビ", url: "https://maps.google.com/?cid=7909495405133931958" },
        { time: "09:30", kind: "see",  text: "霧氷テラス：纜車上 1,088 公尺，露台和雲 Cafe 坐著看結滿霧冰的雪林，不用走。待到 11:00 下山", url: "https://maps.google.com/?cid=14105067874371385855" },
        { time: "",      kind: "warn", text: "霧冰是看天的：整季出現機率約 55%。12/5 是週六，纜車跟滑雪客共用，但 12 月初是雪季最空的週末。排隊超過 30 分或當天沒霧冰就放棄，直接上道東道，後面行程不受影響。冰之村 12/20 才開，別期待" },
        { time: "11:00", kind: "move", mode: "drive", from: "トマム 雲海ゴンドラ乘車處", to: "道の駅サーモンパーク千歳", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0648699,142.6232696&destination=42.8341405,141.6589183&travelmode=driving", via: "道道 136 → 占冠 IC → 道東道 → 千歲東 IC → 國道 337", arr: "12:30", dur: "約 104 公里、1 小時 30 分",
          board: "占冠 IC 上道東道往千歲方向，12/3 走過的反向。導航設「道の駅サーモンパーク千歳」（千歲市花園 2 丁目），大停車場免費，就在千歲川邊",
          fare: "ETC 約 ¥3,500；有辦 HEP 5 日版就不另收",
          note: "道東道占冠段封路就改國道 237 → 滝川 IC → 道央道北線進札幌（多 1 小時，支笏湖就跳過）", url: "https://maps.google.com/?cid=6735700404038831600" },
        { time: "12:30", kind: "eat",  text: "道の駅サーモンパーク千歳午餐 30 分（美食區與餐廳，千歲水族館就在旁邊）。支笏湖畔冬季開的店少，別賭", url: "https://maps.google.com/?cid=6735700404038831600" },
        { time: "13:00", kind: "move", mode: "drive", from: "道の駅サーモンパーク千歳", to: "支笏湖溫泉 停車場", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=42.8341405,141.6589183&destination=42.774199,141.4045978&travelmode=driving", via: "道道 16 支笏湖公園線", arr: "13:35", dur: "約 26 公里、35 分",
          board: "導航設「支笏湖有料駐車場」（湖畔商店街旁，冬季免費）",
          note: "山路壓雪、彎多，慢慢開", url: "https://maps.google.com/?cid=1533767980073685287" },
        { time: "13:35", kind: "see",  text: "支笏湖：日本最北的不凍湖，12 月湖面不結冰、對面是惠庭岳雪山，紅色的山線鐵橋必拍。湖邊看景 20–30 分就夠，冷了進停車場旁的支笏湖遊客中心（室內、免費）；冰濤祭是 1～2 月，現在只是安靜的湖", url: "https://maps.google.com/?cid=1990935147056414294" },
        { time: "14:15", kind: "move", mode: "drive", from: "支笏湖", to: "由緣札幌（北 1 條西 7）門口", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=42.774199,141.4045978&destination=43.0622098,141.3456683&travelmode=driving", via: "國道 453 → 真駒內 → 石山通（國道 230）→ 北 1 條", arr: "15:25", dur: "約 49 公里、1 小時 10 分",
          board: "時間夠的話真駒內前可順路停羊ヶ丘展望台 15 分（雪原＋札幌市景），不夠就直接進城。還車前在真駒內加滿油、留收據",
          alight: "導航設「ONSEN RYOKAN 由縁 札幌」，門口停車卸三個行李箱和一個人，先辦入住。另一人開車去還",
          note: "全程一般道路，16:00 天黑前到", url: "https://maps.google.com/?cid=8083143377834193961" },
        { time: "15:30", kind: "move", mode: "drive", from: "由緣札幌", to: "ORIX 租車 札幌駅前店（北口）", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0622098,141.3456683&destination=43.0722936,141.3504587&travelmode=driving", via: "西 5 丁目・樽川通北上 → 北 9 條", arr: "15:40", dur: "約 1.7 公里、7 分",
          board: "導航設「オリックスレンタカー 札幌駅前店」（北 9 條西 3-10-1 小田ビル 1F，08:00–19:00，011-726-0543），在札幌站北口東側",
          alight: "從 12/1 13:30 起算超過 4 天約 2 小時 10 分，按 3 小時計約 ¥3,960。拍油表、里程、車身照片，ETC 卡交回結清過路費。回由緣走室內：北口 5 分進站 → 穿過車站到南口 → 大丸 B1 或アピア逛一下 → チカホ地下步道到北 1 條出口 → 地面往西走 5 分，約 20 分、只有頭尾 10 分在室外",
          fare: "異地還車費（函館→札幌）訂車畫面確認；超時約 ¥3,960", url: "https://maps.google.com/?cid=13322226434343789164" },
        { time: "16:00", kind: "stay", text: "入住由緣札幌，泡湯休息到 17:15", url: "https://maps.google.com/?cid=8083143377834193961" },
        { time: "17:20", kind: "move", mode: "taxi", from: "由緣札幌", to: "回転寿しトリトン 北8条光星店", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0622098,141.3456683&destination=43.0727363,141.3614178&travelmode=driving", via: "計程車", arr: "17:30", dur: "約 2.5 公里、10 分、¥1,300 上下",
          board: "由緣門口請櫃台叫車，或到北 1 條通上攔車", alight: "店在北 8 條東 5 丁目 19-1", url: "https://maps.google.com/?cid=1403429751979837764", boardUrl: "https://maps.google.com/?cid=8083143377834193961" },
        { time: "17:30", kind: "eat",  text: "回転寿しトリトン 北8条光星店晚餐（11:00–22:00、每天營業，不能訂位）。到了先抽號碼牌，可以用手機看叫號進度。17:30 到是為了趕在晚餐尖峰前，吃到 19:00", url: "https://maps.google.com/?cid=1403429751979837764" },
        { time: "",      kind: "warn", text: "12/5 是週六，トリトン晚餐尖峰常排 1 小時以上。抽完號碼牌可以用手機看叫號，不用一直站在店裡等；後面的狸小路沒有時間限制，晚一點去也沒關係" },
        { time: "19:00", kind: "move", mode: "taxi", from: "回転寿しトリトン 北8条光星店", to: "狸小路商店街", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0727363,141.3614178&destination=43.0574,141.3534&travelmode=driving", via: "計程車", arr: "19:15", dur: "約 2.5 公里、12 分、¥1,300 上下", url: "https://maps.google.com/?cid=4470248669125351329" },
        { time: "19:15", kind: "see",  text: "狸小路商店街採買藥妝，逛完步行 15 分回由緣", url: "https://maps.google.com/?cid=4470248669125351329" },
        { time: "",      kind: "warn", text: "天氣差備案：下大雪就跳過支笏湖，改道の駅旁邊的「サケのふるさと千歲水族館」（室內，約 1 小時），再直接上道央道進札幌", url: "https://maps.google.com/?cid=9560396299812966005" },
        { time: "",      kind: "warn", text: "旭山動物園已拿掉：企鵝散步 12/18 才開始、動物狀態評價不佳。改走南線反而全程白天、少繞旭川" },
      ]
    },
    {
      n: 7, date: "12/06", weekday: "日", place: "小樽", leg: "rail", sun: { rise: "06:45", set: "16:02" }, weather: [{ place: "小樽", sky: "陰時晴", hi: 4, lo: -2, pop: 20 }],
      title: "小樽一日：三角市場、cafe BAAL、堺町通、運河瓦斯燈 → 大丸肌膚之鑰、寶可夢中心 → 聖誕市集晚餐",
      transport: "JR 快速 Airport 小樽行約 35 分、¥800，只有標示「小樽」的班次才會到。小樽市內全程步行",
      items: [
        { time: "09:30", kind: "move", mode: "rail", from: "札幌", to: "小樽", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0686606,141.3507553&destination=43.1976982,140.9936905&travelmode=transit", via: "JR 快速 Airport（小樽行）", arr: "10:05", dur: "約 35 分，每 30 分一班",
          board: "由緣走到 JR 札幌站約 13 分（950 公尺）。往小樽方向在 2～4 番線，看發車看板找寫著「小樽」的エアポート；標示「札幌」止的班次不會到",
          alight: "小樽站出站，沿中央通直走下坡 10 分就是小樽運河",
          fare: "¥800／人，IC 卡直接刷進站", url: "https://maps.google.com/?cid=5016398990709404523", boardUrl: "https://maps.google.com/?cid=11953311579560888229" },
        { time: "10:10", kind: "eat",  text: "三角市場海鮮丼當早餐：出站 1 分，滝波食堂、武田鮮魚店那幾家，早上最熱鬧。量點少一點（小碗或兩人分一碗），11:30 要吃 cafe BAAL", url: "https://maps.google.com/?cid=18281937072950691954" },
        { time: "10:50", kind: "see",  text: "小樽運河白天散步：淺草橋、中央橋拍雪景運河，傍晚還會回來看點燈。11:15 往回走到 cafe BAAL，約 10 分", url: "https://maps.google.com/?cid=355229862189438753" },
        { time: "11:25", kind: "eat",  text: "cafe BAAL 午餐（小樽站東北方 200 公尺，稲穂 3-8-10）：招牌牛排飯約 ¥1,400，番茄義大利麵也有人推。店內只有 12 個座位，11:30 開門前就到門口排。吃到 12:20", url: "https://maps.google.com/?cid=5936688750252927636" },
        { time: "",      kind: "warn", text: "cafe BAAL：午餐 11:30–14:30、晚餐 17:30–19:30，週一公休（12/6 週日有開）。座位少、一開門就可能坐滿，這餐是一定要吃的，所以排在開門時間；出發前打 0134-22-2282 確認當天有營業。牛排預設約三分熟，想熟一點可以跟老闆說" },
        { time: "12:30", kind: "see",  text: "堺町通商店街：北一硝子、六花亭、北菓楼（從 BAAL 走到堺町通入口約 15 分）", url: "https://maps.google.com/?cid=3550931885028568253" },
        { time: "13:45", kind: "eat",  text: "LeTAO 本店二樓咖啡廳吃雙層起司蛋糕當飯後甜點，上鐘樓看街景", url: "https://maps.google.com/?cid=8259555981103032062" },
        { time: "14:30", kind: "see",  text: "小樽音樂盒堂、蒸氣時鐘，堺町通走到底；15:00 往運河走，約 15 分", url: "https://maps.google.com/?cid=13013518922636518855" },
        { time: "15:15", kind: "lit",  text: "回小樽運河：15:30–16:30 藍調時刻看瓦斯燈點亮（日落 16:02），這是今天的主菜。不用整段站在外面：先在堺町通店裡或運河邊咖啡店待著，16:00 前後出來看 20–30 分就夠", url: "https://maps.google.com/?cid=355229862189438753" },
        { time: "16:45", kind: "move", mode: "rail", from: "小樽", to: "札幌", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.1976982,140.9936905&destination=43.0686606,141.3507553&travelmode=transit", via: "JR 快速 Airport 或普通車", arr: "17:20", dur: "快速 35 分、普通車約 50 分",
          board: "16:30 從運河沿中央通上坡走 10 分回小樽站。往札幌方向以 4 番線為主，看看板。快速每 30 分一班，等不到就搭普通車，只慢 15 分",
          alight: "札幌站南口出站，大丸、APIA 地下街就在站內，Stellar Place 在站東側",
          fare: "¥800／人，IC 卡", url: "https://maps.google.com/?cid=11953311579560888229", boardUrl: "https://maps.google.com/?cid=5016398990709404523" },
        { time: "17:30", kind: "see",  text: "札幌車站商圈先買伴手禮：大丸 20:00 打烊，先逛大丸。一進去先到 1F 化粧品區肌膚之鑰（クレ・ド・ポー ボーテ）專櫃買妝前乳（跟櫃姐說「化粧下地」），買完順便辦退稅，18:00 上 8 樓", url: "https://maps.google.com/?cid=957704132955663800" },
        { time: "18:00", kind: "see",  text: "寶可夢中心札幌（ポケモンセンターサッポロ）：同一棟大丸 8 樓，搭電梯或手扶梯上去。札幌限定商品先看，逛到 18:40。週日傍晚結帳可能要排隊，想買的先拿。其他伴手禮、Stellar Place 有空再逛，沒空留到 Day 8 下午", url: "https://www.google.com/maps/search/?api=1&query=%E3%83%9D%E3%82%B1%E3%83%A2%E3%83%B3%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E3%82%B5%E3%83%83%E3%83%9D%E3%83%AD" },
        { time: "18:45", kind: "see",  text: "APIA 地下街 B1 的 3COINS 札幌アピア店買東西（JR 札幌站南側地下，營業到 21:00，所以排在大丸之後）。19:15 收手往大通走，今天沒買完的 Day 8 再補" },
        { time: "",      kind: "warn", text: "大丸札幌 10:00–20:00，8 樓寶可夢中心跟著大丸 20:00 打烊；肌膚之鑰專櫃電話 011-222-0199，想先確認妝前乳有沒有現貨可以打去問；同一天大丸買滿 ¥5,000（未稅）可退稅，帶護照。3COINS アピア店 10:00–21:00（011-209-1209）。Stellar Place 營業時間沒查到（印象中約到 21:00），出發前到官網確認週日營業時間" },
        { time: "",      kind: "warn", text: "車站沒買齊的備案：19:15 往大通走チカホ地下步道時，可以到大通地下街的 3COINS OOOPS! 札幌オーロラタウン店補（大通站 23 號出口旁，約到 20:00，011-272-8688），19:30 前到比較保險；肌膚之鑰也可以到大通站旁的札幌三越本館 1F（約到 19:30）" },
        { time: "19:15", kind: "move", mode: "walk", from: "JR 札幌站 南口", to: "大通公園 慕尼黑聖誕市集", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0679978,141.3511417&destination=43.0603472,141.3537229&travelmode=walking", via: "沿駅前通往南，或走チカホ地下步道到大通", arr: "19:25", dur: "約 800 公尺、10 分；提著伴手禮可以先放由緣（大通旁）再過去", url: "https://maps.google.com/?cid=1039401562992074910", boardUrl: "https://maps.google.com/?cid=2961052109947934940" },
        { time: "19:25", kind: "eat",  text: "慕尼黑聖誕市集當晚餐（大通公園西 1、2 丁目，11:00–21:00）：德國香腸、燉菜、椒鹽捲餅配熱紅酒，邊吃邊逛攤位、看燈樹節。攤位約 20:45 停止供餐，想吃的先買。戶外吃 45 分–1 小時就夠，冷了下大通地下街（オーロラタウン）或直接回由緣", url: "https://maps.google.com/?cid=1039401562992074910" },
        { time: "",      kind: "warn", text: "市集是戶外攤位、座位不多，晚上氣溫常在零下，穿暖、戴手套。熱紅酒杯通常要押金，還杯退錢或留著當紀念" },
        { time: "21:00", kind: "see",  text: "市集收攤後繼續看大通燈樹節（亮到 22:00），由緣就在大通旁，走 3 分回去。還有體力再去狸小路、薄野晃", url: "https://maps.google.com/?cid=1039401562992074910" },
        { time: "22:00", kind: "stay", text: "回由緣泡湯" }
      ]
    },
    {
      n: 8, date: "12/07", weekday: "一", place: "札幌", leg: "city", sun: { rise: "06:45", set: "16:02" }, weather: [{ place: "札幌", sky: "陰", hi: 2, lo: -2, pop: 30, conf: "A" }],
      title: "D WORKS 早餐 → 北海道神宮買梅酒 → 白色戀人 → 奧芝湯咖哩 → むらかみ海膽丼 → 白色燈樹節",
      transport: "早上走路到薄野吃早餐，之後地下鐵東西線一條線：円山公園 → 宮の沢，回程轉南北線到さっぽろ站，全程 IC 卡刷",
      items: [
        { time: "07:40", kind: "move", mode: "walk", from: "由緣札幌", to: "ESPRESSO D WORKS ココノススキノ店", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0622098,141.3456683&destination=43.0553947,141.3529296&travelmode=walking", via: "沿西 7 丁目往南，再往東到南 4 西 4", arr: "08:00", dur: "約 1.3 公里、18 分；不想走就大通搭南北線一站到すすきの", url: "https://maps.google.com/?cid=11879296226467339699" },
        { time: "08:00", kind: "eat",  text: "ESPRESSO D WORKS 早餐（COCONO SUSUKINO 1F，8:00 開）：網友推布丁，早上還有麵包、法式火腿起司三明治。吃到 08:50", url: "https://maps.google.com/?cid=11879296226467339699" },
        { time: "08:55", kind: "move", mode: "rail", from: "すすきの", to: "円山公園", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0553947,141.3529296&destination=43.0555951,141.3182692&travelmode=transit", via: "南北線到大通，轉東西線（宮の沢行）", arr: "09:10", dur: "約 15 分",
          board: "COCONO SUSUKINO 地下直通南北線すすきの站，往「麻生」方向一站到大通，順指標轉東西線往「宮の沢」方向",
          alight: "円山公園站 3 號出口，穿過円山公園步行 15 分到北海道神宮。雪地上坡，慢慢走",
          fare: "¥250／人", url: "https://maps.google.com/?cid=6413484559170490087" },
        { time: "09:25", kind: "see",  text: "參拜雪中的北海道神宮（本宮）：在授与所買神宮梅酒。北海道總鎮守、円山原始林裡的大鳥居和雪參道，旁邊六花亭神宮茶屋有免費判官さま。買完梅酒、參拜完 30–40 分就夠，最晚 10:30 往回走", url: "https://maps.google.com/?cid=17045528883461805832" },
        { time: "",      kind: "warn", text: "授与所冬季約 9:00 開，出發前到神宮官網確認時間；梅酒常賣完，到了先去問" },
        { time: "10:45", kind: "move", mode: "rail", from: "円山公園", to: "宮の沢", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0555951,141.3182692&destination=43.0904666,141.2763755&travelmode=transit", via: "地下鐵東西線（宮の沢行）", arr: "10:55", dur: "約 10 分，終點站",
          board: "從神宮走回円山公園站約 15 分。東西線月台往「宮の沢」方向，坐到底",
          alight: "宮の沢站 5 號出口，地面步行 7 分到白色戀人公園",
          fare: "¥250／人。Suica／Kitaca 可用；札幌自己的 SAPICA 卡只在市內通，不用特別買", url: "https://maps.google.com/?cid=9848026070988714795", boardUrl: "https://maps.google.com/?cid=6413484559170490087" },
        { time: "11:05", kind: "see",  text: "白色戀人公園：工廠見學、甜點、冬季中庭點燈，待到 12:50。甜點別吃太多，等一下要吃湯咖哩", url: "https://maps.google.com/?cid=13987684257188413841" },
        { time: "12:50", kind: "move", mode: "rail", from: "宮の沢", to: "さっぽろ", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0904666,141.2763755&destination=43.0679978,141.3511417&travelmode=transit", via: "東西線到大通，轉南北線一站", arr: "13:15", dur: "約 25 分",
          board: "宮の沢站上車，往「新さっぽろ」方向，大通站下車，順指標轉南北線往「麻生」方向一站",
          alight: "さっぽろ站往東側出口，走到北 4 條西 1 丁目ホクレンビル B1F「パールタウン」約 5 分",
          fare: "¥290／人", url: "https://maps.google.com/?cid=2961052109947934940", boardUrl: "https://maps.google.com/?cid=9848026070988714795" },
        { time: "13:20", kind: "eat",  text: "奧芝商店 駅前創成寺湯咖哩午餐（北 4 條西 1 丁目ホクレンビル B1F パールタウン，現場排隊、不能訂位）。用餐時段常排 1 小時以上，到了先看隊伍", url: "https://maps.google.com/?cid=15253944211594759480" },
        { time: "",      kind: "warn", text: "奧芝營業時間資料不一（有的寫只開 11:00–15:00，有的寫午晚分段），出發前打 011-207-0266 確認最後點餐時間。13:20 到如果預估排不到最後點餐、或要等超過 1 小時，就換備案 RAMAI" },
        { time: "",      kind: "warn", text: "備案 RAMAI 札幌中央店（南 4 條西 10 丁目 1005-4 コンフォモール札幌 1F，不能訂位）：さっぽろ站搭南北線到大通，轉東西線到西 11 丁目，步行約 5 分，單程約 20 分。人潮通常比奧芝少。中央店營業時間沒查到（本店是 11:30–21:30、週四休），先打 011-211-0697 確認。吃完搭東西線回大通，轉南北線到さっぽろ站", url: "https://maps.google.com/?cid=18194825813941315729" },
        { time: "15:00", kind: "see",  text: "札幌車站商圈補買：Day 7 晚上沒買完的今天補齊，Day 9 機場只補貨。17:30 往南走去大通，約 10 分", url: "https://maps.google.com/?cid=957704132955663800" },
        { time: "17:40", kind: "lit",  text: "大通公園白色燈樹節＋慕尼黑聖誕市集（大通會場 11/20–12/25，市集 11:00–21:00；駅前通、南一条通會場亮到 3/14）。晚餐前先逛市集、看燈，18:45 往回走到むらかみ，約 10 分。別在市集吃太多。怕冷就在札幌站逛到 18:10 再過來，戶外 30 分就夠", url: "https://maps.google.com/?cid=1039401562992074910" },
        { time: "19:00", kind: "eat",  text: "函館うに むらかみ 日本生命札幌ビル店（北 3 條西 4-1-1 日本生命札幌ビル B1F，札幌站南口沿地下道往大通方向步行約 5 分，地下道旁有麥當勞）海膽丼晚餐。✅ 已透過 Tabelog 訂位 12/7（一）19:00、2 位（僅訂座位）。海膽加工公司直營，海膽不加明礬。招牌是生海膽丼（可加點鮭魚卵），另外推海膽焗烤、海膽茶泡飯、木箱生海膽、天婦羅。Google 4.2、食べログ 3.59。吃到 20:15", url: "https://maps.google.com/?cid=18038270948187099917" },
        { time: "",      kind: "warn", text: "むらかみ：遲到超過 15 分鐘會被取消訂位，會晚到先打 011-290-1000。餐費現場付，可刷卡、Suica、PayPay；點酒另收小菜費 ¥495" },
        { time: "20:15", kind: "lit",  text: "吃完看體力：沿大通公園再看一次燈樹節（亮到 22:00），慢慢走回由緣，約 15 分", url: "https://maps.google.com/?cid=1039401562992074910" },
        { time: "21:00", kind: "stay", text: "回房整理行李", url: "https://maps.google.com/?cid=8083143377834193961" }
      ]
    },
    {
      n: 9, date: "12/08", weekday: "二", place: "返家", leg: "rail", sun: { rise: "06:45", set: "16:02" }, weather: [{ place: "札幌", sky: "陰一時雪", hi: 0, lo: -3, pop: 60, conf: "B" }, { place: "千歲", sky: "陰一時雪", hi: -2, lo: -6, pop: 60 }],
      title: "平安返家",
      transport: "機場巴士直達（新千歳空港連絡バス，中央巴士・北都交通）：札幌グランドホテル站上車，07:48 發車、09:02 到機場（表定 74 分），行李放車底行李艙，¥1,500／人。三個大行李箱不用搬上下月台",
      items: [
        { time: "06:30", kind: "eat",  text: "由緣札幌早餐 6:30 開始，來得及吃完再走", url: "https://maps.google.com/?cid=8083143377834193961" },
        { time: "07:35", kind: "move", mode: "taxi", from: "由緣札幌", to: "機場巴士「札幌グランドホテル」站", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0622098,141.3456683&destination=43.0633,141.3502&travelmode=driving", via: "計程車（或走路）", arr: "07:40", dur: "約 450 公尺、3 分、起跳價 ¥700 上下；走路 7–10 分",
          board: "退房時請櫃台叫車，跟司機說「札幌グランドホテルの空港バス乗り場まで」。雪不大、路面好走的話，沿北 1 條通往東直走三個街口也可以",
          alight: "站牌在札幌グランドホテル（北 1 條西 4 丁目）旁，找「新千歳空港連絡バス」的牌子，確認是「空港行き」那一側", url: "https://www.google.com/maps/search/?api=1&query=%E6%9C%AD%E5%B9%8C%E3%82%B0%E3%83%A9%E3%83%B3%E3%83%89%E3%83%9B%E3%83%86%E3%83%AB" },
        { time: "07:48", kind: "move", mode: "bus", from: "札幌グランドホテル", to: "新千歲機場（國內線下車處）", routeUrl: "https://www.google.com/maps/dir/?api=1&origin=43.0633,141.3502&destination=42.7876478,141.6811348&travelmode=driving", via: "新千歳空港連絡バス（中央巴士・北都交通共同運行）", arr: "09:02", dur: "表定 74 分；早上尖峰加雪天可能晚 20–30 分",
          board: "不用訂位，來了就上。上車前把三個行李箱交給司機放車底行李艙。搭 07:48 這班；前後的班次是 07:38、07:53、08:03、08:08，錯過就搭下一班",
          alight: "終點是「新千歳空港（降車レーン）」，在國內線航廈，時刻表上沒有國際線這一站。下車後進國內線航廈，走航廈連絡通道到國際線 3 樓長榮櫃台，約 10 分",
          fare: "¥1,500／人，下車時付現金（官網另有 Visa 感應支付的標示，IC 卡能不能用沒查到，備好現金）",
          ticket: "不用預約。時間取自中央巴士官網「札幌都心 → 新千歳空港」時刻表（2026/4/1 夏季版，用到 12/10）",
          note: "最晚搭 08:23 那班（表定 09:37 到；長榮櫃台 11:10 截止）。12/11 起這條線會改路線，12/8 還是現在的時刻表", url: "https://maps.google.com/?cid=18327298513405534209", boardUrl: "https://www.google.com/maps/search/?api=1&query=%E6%9C%AD%E5%B9%8C%E3%82%B0%E3%83%A9%E3%83%B3%E3%83%89%E3%83%9B%E3%83%86%E3%83%AB" },
        { time: "",      kind: "warn", text: "巴士走高速公路，12/8 預報陰一時雪。早上先看道央道有沒有封路或大塞車：封路的話巴士會改走一般道路、慢很多，這時改備案：計程車到札幌站南口（5 分、¥700 上下），搭 JR 快速 Airport（5・6 番線，37 分、¥1,230／人，每 12 分一班）" },
        { time: "09:15", kind: "move", text: "走到國際線航廈掛行李。長榮櫃檯 11:10 截止", url: "https://maps.google.com/?cid=18327298513405534209" },
        { time: "09:40", kind: "eat",  text: "機場限定伴手禮（網友推）：札幌農學校起司蛋糕、美瑛選果玉米麵包。玉米麵包數量有限常早早賣完，掛完行李先衝這兩樣再逛其他", url: "https://maps.google.com/?cid=13381761629834959010" },
        { time: "12:10", kind: "move", mode: "fly", from: "新千歲 CTS", to: "桃園 TPE", via: "長榮 BR165", arr: "16:05", dur: "3 小時 55 分", booked: true,
          board: "國際線航廈 3 樓出發。掛完行李先去機場限定伴手禮再過安檢，安檢抓 10:40 前", url: "https://maps.google.com/?cid=8933989931952817041" }
      ]
    }
  ],

  // 費用（兩人合計）：只記「已經付掉」的，旅途中的花費用頁面上的「旅途記帳」記
  //   cat 類別、item 項目、amount 金額、cur TWD | JPY、paid true 已付、date 哪天、note 備註；住宿從 stays 自動帶入（stays[].paid 可填）
  costs: [
    { cat: "機票", item: "長榮 BR116／BR165 桃園↔新千歲 2 人", amount: null, cur: "TWD", paid: true, date: "11/30", note: "已訂，金額待填" }
  ],
  // 旅途記帳同步到 GitHub 的位置：repo 與分支，會寫到 trips/<id>.spend.json
  repo: "HSIN-PAI/triplog", branch: "main",

  stays: [
    { name: "JR Inn Hakodate", checkin: "11/30", checkout: "12/02", nights: 2, price: 4263,
      area: "函館站本體連通，下樓即達朝市", note: "", url: "https://maps.google.com/?cid=7462042706568881454" },
    { name: "The Lake Suite 湖之栖", checkin: "12/02", checkout: "12/03", nights: 1, price: 12844,
      area: "壯瞥町湖東南岸，全室客室露天風呂",
      note: "不在溫泉街主街，離にぎわい広場約 2 公里要開車；餐食方案待確認" },
    { name: "Nozo Hotel", checkin: "12/03", checkout: "12/05", nights: 2, price: 8160,
      area: "富良野精品飯店，附大眾湯與三溫暖", note: "", url: "https://maps.google.com/?cid=7805860625234729899" },
    { name: "ONSEN RYOKAN Yuen Sapporo", checkin: "12/05", checkout: "12/08", nights: 3, price: 20381,
      area: "大通公園旁，登別直送溫泉", note: "", url: "https://maps.google.com/?cid=8083143377834193961" }
  ],

  todos: [
    { cat: "證件與租車", text: "Hanna 先到監理站申請補發駕照（台灣駕照遺失）。要先有駕照正本才能辦日文譯本，這項排在最前面", done: true },
    { cat: "證件與租車", text: "台灣駕照日文譯本（監理站 NT$100，國際駕照在日本無效）", done: true },
    { cat: "證件與租車", text: "RAP 安心方案 ¥3,300（免 NOC、爆胎免費換）已含在 Tabirai 預約裡，取車不用再加", done: true },
    { cat: "證件與租車", text: "已訂 ORIX：Tabirai 預約號碼 101865169，CX-5 同等級（RD）4WD 禁菸，12/1 13:30 函館駅前店取 → 12/5 16:30 札幌駅前店還，¥75,993 現場刷卡（含免責、RAP、ETC 卡、異地還車 ¥22,000）。10/28 比價：同價 VEZEL、Yaris Cross ¥67,000、Rocky ¥58,107；NIPPON ¥75,790；Toyota 官網估 ¥84,000 且 4WD 另計；Times 函館無站前店", done: true },
    { cat: "證件與租車", text: "ETC 卡已在預約裡。取車時櫃台辦 HEP 5 日版 ¥9,600（12/1–12/5）vs Day 3、4、6 過路費合計約 ¥12,000，划算", done: false },
    { cat: "交通票券",   text: "辦好えきねっと帳號（紙本折扣票已全廢）", done: false },
    { cat: "交通票券",   text: "Day 1 北斗 18 號指定席：11/30 到新千歲機場站 B1 用指定席券売機現場買（¥8,910／人）。11/29 先上えきねっと看空位，所剩不多就先線上訂可變更票種", done: false },
    { cat: "交通票券",   text: "Day 2 函館市電只搭 3 趟 ¥750，1 日券 ¥800 不用買，刷 Suica", done: false },
    { cat: "住宿",       text: "確認湖之栖是否含一泊二食", done: false },
    { cat: "住宿",       text: "備現金付宿泊税與入湯税（兩人八晚約 ¥4,000）", done: false },
    { cat: "住宿",       text: "住宿八晚全部訂妥，合計 TWD 45,648", done: true },
    { cat: "住宿",       text: "原 SAPPORO STREAM HOTEL 11/30 已取消", done: true },
    { cat: "餐廳訂位",   text: "大黑屋 函館五稜郭店：Tabelog 12/1（二）18:00、2 位。12/1 05:59 JST 前免費取消，當天 ¥3,000／人；餐費現場付備現金", done: true },
    { cat: "餐廳訂位",   text: "函館うに むらかみ 日本生命札幌ビル店：Tabelog 12/7（一）19:00、2 位（僅訂座位）。遲到 15 分鐘取消；餐費現場付", done: true },
    { cat: "出發前再確認", text: "五稜星の夢 2026-27 點燈期間與五稜郭塔營業時間", done: false },
    { cat: "出發前再確認", text: "青池・白鬚瀑布點燈時間（往年 12 月 16:30–21:00）", done: false },
    { cat: "出發前再確認", text: "洞爺湖溫泉燈飾隧道期間（往年 11/1–2/28、17:00–22:00）", done: false },
    { cat: "出發前再確認", text: "札幌白色燈樹節大通會場 2026/11/20–12/25，12/7 在檔期內", done: true },
    { cat: "出發前再確認", text: "旭山動物園冬季開園時間（往年 10:30–15:30）", done: false },
    { cat: "出發前再確認", text: "TOMAMU 霧氷テラス 12/1 起營業：到官網確認纜車冬季每日時間，往返 ¥2,500／人", done: false },
    { cat: "出發前再確認", text: "出發前一週看 tenki.jp 10 日預報，重點 12/3 道東道占冠段、12/5 道東道占冠～千歲段（封路就改國道 237 → 滝川 → 道央道北線，跳過 TOMAMU 與支笏湖）。每天開車前看ドラとら（通行止め）與北の道ナビ（路面攝影機）", done: false },
    { cat: "出發前再確認", text: "回程班機 BR165 12:10 起飛已確認", done: true }
  ],

  notes: [
    { by: "Claude", at: "2026/10/27",
      text: "Day 6 改南線：旭山動物園拿掉（企鵝散步 12/18 才開始、動物狀態評價不佳），改富良野 → TOMAMU 霧冰露台（12/1 起營業，機率約 55%）→ 道東道 → 千歲午餐 → 支笏湖 → 札幌，15:30 還車時間不變。原本想吃的旭川拉麵一起消失；すみれ味噌拉麵排不進 Day 6，札幌三天自己找時間。" },
    { by: "Claude", at: "2026/10/27",
      text: "租車已訂 ORIX CX-5 同等級 4WD（Tabirai 101865169，¥75,993）：Day 2 13:30 函館駅前店取車（冬季 09:00 才開門，所以改下午）、Day 6 中午從旭川白天開回札幌，先到由緣門口卸三個大行李箱再開 1.7 公里到 ORIX 札幌駅前店還車（超時約 3 小時 ¥3,960；南 6 條店一樣遠，但駅前店還完能走車站地下街回由緣，雪天好走）。好處：省修道院兩趟計程車 ¥5,500、Day 3 可 08:00 從飯店出發、三個箱子不用拖上特急。原本的旭川還車搭特急版本留作暴風雪備案。Day 7–9 小樽與札幌維持 JR 與地下鐵。" },
    { by: "Claude", at: "2026/10/26",
      text: "✅ 已解決：旅伴在第四次修訂把 Day 2 改成由西往東（朝市→元町→灣區午餐→修道院→五稜郭塔→大黑屋→函館山），不再走回頭路，並訂了大黑屋 18:00 的位子。原本提的動線問題就此結案。" },
    { by: "Claude", at: "2026/10/26",
      text: "✅ 已排進 Day 2 21:15（下函館山後）：はこだてクリスマスファンタジー（金森倉庫前的海上聖誕樹）往年 12/1 開幕，剛好是 Day 2 那晚，開幕日通常有煙火。要排的話建議放在函館山下山之後。" }
  ]
};
