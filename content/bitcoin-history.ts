type TimelineEvent = {
  title: string
  description: string
  dateLabel?: string
  monthDay?: `${number}-${number}`
  includeInCalendar?: boolean
  // 年表と記念日カレンダーには、その出来事を主題とする公開記事のslugだけを指定します。
  relatedPostSlug?: string
}

export const timelineData: { year: string; events: TimelineEvent[] }[] = [
  {
    year: '2008',
    events: [
      {
        // 出典: https://www.metzdowd.com/pipermail/cryptography/2008-October/014810.html
        monthDay: '10-31',
        includeInCalendar: true,
        title: 'Satoshi Nakamotoが論文を発表',
        description:
          'ビットコインの基本的な仕組みを記述した論文「Bitcoin: A Peer-to-Peer Electronic Cash System」（通称、ビットコインホワイトペーパー）が公開される。',
      },
    ],
  },
  {
    year: '2009',
    events: [
      {
        // 出典: https://mempool.space/block/000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f
        monthDay: '01-03',
        includeInCalendar: true,
        title: 'ジェネシスブロックが生成される',
        description:
          'ビットコインの最初のブロック（ブロック高0）が生成される。この日がビットコインの誕生日として親しまれている。',
      },
      {
        // 出典: https://www.metzdowd.com/pipermail/cryptography/2009-January/014994.html
        monthDay: '01-08',
        includeInCalendar: true,
        title: 'ビットコインの最初のソフトウェアを公開',
        description:
          'Satoshi Nakamotoが暗号技術のメーリングリストでBitcoin v0.1の公開を告知。ソースコードも配布された。',
      },
      {
        // 出典: https://bitcointalk.org/index.php?topic=155054.0
        // 出典: https://mempool.space/block/170
        monthDay: '01-12',
        includeInCalendar: true,
        title: 'ビットコインの最初の送金',
        description:
          'Satoshi Nakamotoが、初期の開発協力者ハル・フィニーにテストとして10 BTCを送金。ブロック高170に記録された。',
      },
    ],
  },
  {
    year: '2010',
    events: [
      {
        // 出典: https://bitcointalk.org/index.php?topic=137.msg1195#msg1195
        monthDay: '05-22',
        includeInCalendar: true,
        title: 'ビットコイン・ピザデー',
        description:
          'プログラマーのラズロ・ハニエツが、1万BTCでピザ2枚を購入。ビットコインで商品を買った初期の例として知られる。',
      },
    ],
  },
  {
    year: '2011',
    events: [
      {
        title: '1ドル到達',
        description:
          'ビットコイン価格が初めて1BTC＝1USDに到達。国際的に取引所が増加し、知名度が高まった年。',
      },
      {
        title: 'シルクロードがサービスを開始',
        description:
          'オンライン闇市場シルクロードが立ち上がり、2年間の運営を開始。2013年に連邦当局によって閉鎖されるまで、ビットコインを交換媒体として実世界で応用した最初の事例の1つとして、ビットコインコミュニティにとって重要な存在となる。',
      },
      {
        // 出典: https://x.com/wikileaks/status/80774521350668288
        // 出典: https://www.buildingbitcoin.org/bitcoin-dev/log-2011-06-14.html
        monthDay: '06-14',
        title: 'WikiLeaksがビットコインでの寄付受付を開始',
        description: '内部告発サイトWikiLeaksが、ビットコインでの寄付を受け付けると発表した。',
      },
    ],
  },
  {
    year: '2012',
    events: [
      {
        // 出典: https://mempool.space/block/210000
        monthDay: '11-28',
        title: '初の半減期',
        description:
          'ブロック高210,000で、1ブロックあたりの新規発行枚数が50 BTCから25 BTCに減った。',
      },
    ],
  },
  {
    year: '2013',
    events: [
      {
        title: '価格が1,000ドルを突破',
        description:
          'キプロス危機などを背景にビットコインへの注目が高まり、価格が初めて1,000ドルを突破する。',
      },
      {
        title: '世界初のビットコインATM',
        description:
          'カナダのバンクーバーに世界初のビットコインATMが設置される。2013年10月のこの出来事以来、ビットコインATMはより一般的になり、世界中に何千もの機械が設置されている。',
      },
      {
        // 出典: https://bitcointalk.org/index.php?topic=375643.0
        monthDay: '12-18',
        includeInCalendar: true,
        title: 'HODLデー',
        relatedPostSlug: 'hodl-day',
        description:
          'BitcoinTalkに「I AM HODLING」という投稿が掲載される。「HOLDING」の打ち間違いをきっかけに、ビットコインを持ち続けることを指す「HODL」が広まった。',
      },
    ],
  },
  {
    year: '2014',
    events: [
      {
        // 出典: https://www.mtgox.com/img/pdf/20140416_001_press_release.pdf
        monthDay: '02-28',
        title: 'マウントゴックスが民事再生を申請',
        description:
          '大量のビットコインなどが消失し、当時世界最大級だった取引所マウントゴックスが東京地裁に民事再生手続きの開始を申し立てた。',
      },
    ],
  },
  {
    year: '2015',
    events: [
      {
        title: 'ライトニングネットワーク論文が発表される',
        description:
          'Joseph PoonとThaddeus Dryjaがライトニングネットワークの仕組みを記述した論文を発表し、ビットコインブロックチェーン上でオフチェーントランザクションを高速かつスケーラブルに実行するためのプロトコルを提示しました。',
      },
    ],
  },
  {
    year: '2016',
    events: [
      {
        // 出典: https://mempool.space/block/420000
        monthDay: '07-09',
        title: '2度目の半減期',
        description:
          'ブロック高420,000で、1ブロックあたりの新規発行枚数が25 BTCから12.5 BTCに減った。',
      },
    ],
  },
  {
    year: '2017',
    events: [
      {
        // 出典: https://bips.dev/148/
        // 出典: https://www.sec.gov/Archives/edgar/data/1588489/000095012319002461/filename8.htm
        monthDay: '08-01',
        includeInCalendar: true,
        title: 'ビットコイン独立記念日',
        description:
          'ブロックサイズをめぐる議論のさなか、一部のユーザーがSegWitへの対応を求めるルール（BIP148）を適用。同日、ビットコインキャッシュが分岐した。',
      },
      {
        // 出典: https://bips.dev/141/
        // 出典: https://mempool.space/block/481824
        monthDay: '08-24',
        includeInCalendar: true,
        title: 'SegWitが有効化',
        description:
          'ブロック高481,824でSegWitが有効化。取引の署名データの扱いが変わり、ブロック容量を効率的に使えるようになった。',
      },
      {
        title: '価格が2万ドルに迫る',
        description:
          '暗号資産市場全体が盛り上がりを見せ、ビットコイン価格は年末に2万ドルに迫る勢いで高騰する。',
      },
    ],
  },
  {
    year: '2018',
    events: [
      {
        // 出典: https://bitcoin-institute.pages.dev/entries/emails/lightning-dev/2018-02-25-laszlo-hanyecz-pizza-for-lightning-bitcoins/
        monthDay: '02-25',
        includeInCalendar: true,
        title: 'ライトニング・ピザデー',
        description:
          '2010年にビットコインでピザを買ったラズロ・ハニエツが、ライトニングネットワークでピザ2枚を買ったと報告した。',
      },
      {
        // 出典: https://lightning.engineering/posts/2018-03-15-lnd-beta/
        monthDay: '03-15',
        title: 'ライトニングネットワークのメインネット向けベータ版を公開',
        description:
          'Lightning Labsがlndのベータ版を公開。ビットコインのメインネット上でライトニング決済を試せるようになった。',
      },
      {
        title: 'Liquid Network始動',
        description:
          'Blockstream社が23の大手仮想通貨取引所と参画して、ビットコインでは初となるサイドチェーンプロジェクトLiquid Networkの実運用を開始した。',
      },
    ],
  },
  {
    year: '2019',
    events: [
      {
        title: 'ビットコイン先物市場拡大',
        description: 'Bakktがビットコイン先物取引を開始し、機関投資家の参入が進む。',
      },
    ],
  },
  {
    year: '2020',
    events: [
      {
        // 出典: https://mempool.space/block/630000
        monthDay: '05-11',
        title: '3度目の半減期',
        description:
          'ブロック高630,000で、1ブロックあたりの新規発行枚数が12.5 BTCから6.25 BTCに減った。',
      },
      {
        title: 'コロナショックと金融緩和',
        description:
          '新型コロナウイルスのパンデミックによる経済の不確実性と、各国の中央銀行による大規模な金融緩和を背景に、価値の保存手段としてビットコインが注目される。',
      },
    ],
  },
  {
    year: '2021',
    events: [
      {
        title: '価格が史上最高値を更新',
        description:
          '機関投資家の参入などが進み、4月には価格が64,000ドルを超え、史上最高値を更新する。',
      },
      {
        // 出典: https://cdn.inclusionfinanciera.gob.sv/wp-content/uploads/2021/06/Ley-Bitcoin.pdf
        monthDay: '09-07',
        title: 'エルサルバドルでビットコイン法が施行',
        description: 'エルサルバドルが、世界で初めてビットコインを法定通貨として採用した。',
      },
      {
        // 出典: https://bips.dev/341/
        // 出典: https://mempool.space/block/709632
        monthDay: '11-14',
        includeInCalendar: true,
        title: 'Taprootが有効化',
        description:
          'ブロック高709,632でTaprootが有効化。取引の署名方式にSchnorr署名が加わり、複雑な支払い条件を効率よく扱えるようになった。',
      },
    ],
  },
  {
    year: '2022',
    events: [
      {
        title: 'Taroプロトコル発表',
        description:
          'ライトニングネットワーク上でトークンや資産を発行・送受信できるTaroプロトコルが発表され、ビットコインのインフラ拡張の可能性が広がった。',
      },
    ],
  },
  {
    year: '2023',
    events: [
      {
        title: 'ライトニングネットワーク容量過去最高更新',
        description:
          'ライトニングネットワークのグローバルチャネル容量が5,000BTCを突破し、ビットコインの高速送金インフラが過去最大規模に拡大。',
      },
      {
        title: 'エルサルバドル、ビットコイン債券法案可決',
        description:
          'エルサルバドル議会が、ビットコインを裏付けとした「ボルケーノ債券」発行法案を可決。国家としてのビットコイン戦略が一歩前進。',
      },
    ],
  },
  {
    year: '2024',
    events: [
      {
        // 出典: https://www.sec.gov/newsroom/speeches-statements/gensler-statement-spot-bitcoin-011023
        monthDay: '01-10',
        title: '米国でビットコイン現物ETFが承認される',
        description:
          '米国証券取引委員会（SEC）が、ビットコイン現物に連動する複数の上場取引型商品（ETP）の上場と取引を承認した。',
      },
      {
        title: '価格が73,000ドルを突破',
        description:
          '現物ETFへの資金流入などを背景に、3月には価格が73,000ドルを超え、史上最高値を更新する。',
      },
      {
        // 出典: https://mempool.space/block/840000
        monthDay: '04-20',
        title: '4度目の半減期',
        description:
          'ブロック高840,000で、1ブロックあたりの新規発行枚数が6.25 BTCから3.125 BTCに減った。',
      },
      {
        // 出典: https://www.coinbase.com/en-gb/institutional/research-insights/research/weekly-market-commentary/weekly-2024-12-06
        monthDay: '12-05',
        title: 'ビットコイン、史上初の10万ドル突破',
        description:
          'ビットコイン価格が初めて1BTC＝10万米ドルを突破。米国時間12月4日夜、日本時間では12月5日に、初めて6桁のドル価格に到達した。',
      },
    ],
  },
  {
    year: '2025',
    events: [
      {
        // 出典: https://www.whitehouse.gov/presidential-actions/2025/03/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile/
        monthDay: '03-06',
        title: '米国が戦略的ビットコイン準備金の設立を指示',
        description:
          '大統領令が、政府が没収などで保有するビットコインを原資とした準備金の設立を指示。組み入れたBTCは原則として売却せず、準備資産として保有する方針を示した。',
      },
      {
        // 出典: https://gc.nh.gov/bill_status/billinfo.aspx?id=707
        // 出典: https://gc.nh.gov/bill_status/legacy/bs2016/billText.aspx?id=707&sy=2025&v=SP
        dateLabel: '5月6日',
        title: 'ニューハンプシャー州、州資金のビットコイン投資を可能に',
        description:
          '州資金の投資対象にビットコインを含められるHB302が、知事の署名で成立。投資額の上限や保管方法を定め、州によるビットコイン保有の法的な枠組みを設けた。',
      },
      {
        // 出典: https://comptroller.texas.gov/transparency/reports/comprehensive-annual-financial/2025/intro.pdf
        dateLabel: '2025年後半',
        title: 'テキサス州がビットコイン準備金に資金を投入',
        description:
          '州議会が準備金に1,000万ドルを配分。州会計監査官の年次報告によると、2025年後半に500万ドル規模のビットコイン投資を実施し、州予算を使った運用へ進んだ。',
      },
    ],
  },
  {
    year: '2026',
    events: [
      {
        // 出典: https://mempool.space/block/000000000000000000002afe1e2f7e176047529419532b2a6773c45623a02c12
        monthDay: '03-09',
        title: 'ビットコインの発行枚数が約2,000万BTCに到達',
        description:
          'ブロック高940,000に到達し、発行スケジュール上の累計が約2,000万BTCに。上限2,100万BTCまで残る約100万BTCは、今後の半減期を経ながら発行される。',
      },
    ],
  },
]
