/* GHOST OSAKA — interface strings. Wording taken from the current site in each language. */
window.GHOST_I18N = {
  ja: {
    langName: '日本語', short: 'JA', htmlLang: 'ja', locale: 'ja-JP', font: 'Noto+Sans+JP',
    intro: { skip: 'イントロをスキップ', tap: 'タップして入場', enter: '入場' },
    hero: {
      kicker: 'GHOST OSAKA — 2014年創業', sub: '大阪のナイトクラブ',
      desc: '迫力のサウンドと深夜の熱気、街のエネルギーが渦巻く空間。',
      more: '詳しく見る', place: '心斎橋 / 大阪', sessions: '週末のパーティー + ゲストDJ', scroll: 'スクロール'
    },
    marquee: ['GHOST OSAKA — 心斎橋 — 2014年創業', '心斎橋 — ストリートとラグジュアリーの融合 — HIP HOP — R&B — REGGAE — EDM —'],
    about: {
      label: 'ABOUT', kicker: 'GHOST NEVER STANDS STILL / SINCE 2014', title: ['THE NIGHT IS', 'YOURS'],
      body: '2014年、伝説的なナイトクラブ「Club AZURE」の跡地にGHOSTが誕生。HIP HOPを中心としたオープンフォーマットスタイルを軸に、国内外のトップDJ・アーティストを迎えながら、時代とともに進化を続けてきた。2026年、大規模リニューアルを実施。音響、照明、VIPエリアを一新し、さらなる進化を遂げた。',
      tag: 'GHOST NEVER STANDS STILL.', chapter: 'THE NEXT CHAPTER / OSAKA'
    },
    lounge: { cta: 'VIP席を予約', tables: 'テーブル 01–08 · 大阪' },
    reels: { label: 'REELS', follow: '@ghostosaka をフォロー' },
    gallery: { archive: 'Gallery Archive', title: ['NIGHT', 'FRAMES'], desc: 'A glimpse into unforgettable nights.', viewAll: 'すべての写真を見る', more: 'もっと見る' },
    vip: {
      title: ['VIP席', '予約'], hint: 'フロア図から席を選ぶと、ボトル注文額・人数などのご利用条件が開きます。',
      concierge: 'ご希望の席をクリックしてください', card: 'ご予約にはカード登録が必要です（お支払いは当日店舗にて）',
      yeView: '年末のVIP料金を見る', yeTitle: '年末（12/29〜12/31）のVIP料金について',
      yeBody: '12月29日・30日、12月31日（NYE）は特別料金です。12/31はALL NIGHT・前半・後半の3プランからお選びいただけます。',
      yeEarly: 'ALL NIGHT早割は12月25日（金）23:59までのご予約が対象です。',
      map: 'GRAND LOUNGE VIPフロアマップ', table: 'テーブル {n}', bottleOrder: 'ボトル注文額',
      reserve: 'この席を予約する', pick: '席を選択してください', bottle: 'ボトルメニュー', bottleView: 'ボトルメニューを見る',
      dj: 'DJ BOOTH', floor: 'DANCE FLOOR', entrance: 'ENTRANCE', bar: 'BAR'
    },
    tickets: {
      hours: '22:00 — 翌 05:00', choose: '来場日を選択', onSale: '販売中', pick: 'チケットを選択', tax: '税込・購入手数料なし',
      qty: '券種ごとの購入枚数', max: '1注文につき20枚まで購入できます。', total: '合計', unit: n => n + '枚',
      id: 'ご入場の際に20歳以上であることを確認できる顔写真付き身分証明書が必要です。',
      checkout: '購入に進む', stripe: 'Stripeによる安全な決済',
      group: '複数枚をご購入の場合は、全員同時入場が必須です。購入者と同行者全員がそろってから、購入者のスマートフォンでチケットをご提示ください。分かれての入場はできません。',
      refund: 'お客様都合は原則返金不可。主催中止・開催日変更は未使用券を全額返金します。',
      guide: '購入・入場のご案内', cond: '購入・入場条件', special: 'SPECIAL NIGHT', featured: 'FEATURED FLYERS',
      types: [
        { name: '1:00 AMまでの入場チケット', tag: '（1日限定30枚）', price: 500, desc: ['1:00 AMまでにキャッシャーへお越しの方限定の入場チケットです（ドリンクチケットなし）。', '1:00 AMを過ぎた場合は、当日の通常入場料金との差額を現地でお支払いいただきます。待機列に並び始めた時間は対象となりません。'] },
        { name: '一般入場 メンズ', tag: '（1 DRINK付き）', price: 3000, desc: ['通常入場・1ドリンク付き。IDチェックが必要です。'] },
        { name: '一般入場 レディース', tag: '（1 DRINK付き）', price: 2000, desc: ['通常入場・1ドリンク付き。IDチェックが必要です。'] },
        { name: '優先入場 + 飲み放題 男性', tag: 'FAST ENTRY', price: 10000, desc: ['通常の入場待機列に並ばず、優先的にご入場いただけます。', '飲み放題付き（ショット・プレミアムドリンク・ボトルなど、一部対象外）。入場時、IDチェックが必要です。'] },
        { name: '優先入場 + 飲み放題 女性', tag: 'FAST ENTRY', price: 10000, desc: ['通常の入場待機列に並ばず、優先的にご入場いただけます。', '飲み放題付き（ショット・プレミアムドリンク・ボトルなど、一部対象外）。入場時、IDチェックが必要です。'] }
      ]
    },
    faq: {
      title: ['入場前に、', '知っておきたいこと。'],
      desc: 'ドレスコード、年齢確認、料金、VIP予約、店内設備。GHOST OSAKAでの一夜を安心して楽しむためのご案内です。',
      badges: ['20歳以上・顔写真付きID必須', 'ドレス・安全基準をエントランスで確認'],
      stats: [['年齢・身分証', '20歳以上・写真付きID'], ['営業時間', '22:00 - 5:00'], ['再入場', '500円'], ['クローク', 'お一人様 300円〜']],
      index: '質問一覧', all: 'すべて', cats: ['入場・ドレス', '予約・お問い合わせ', '料金・設備', '店内・営業'], count: n => n + '件',
      no: ['入場不可', 'ビーチサンダル・クロックス／男性のタンクトップ'], shop: ['店頭販売', '靴 1,500円／シャツ 1,500円']
    },
    access: {
      label: 'ACCESS', desc: 'Descend beneath the streets of Amemura, where music, energy, and unforgettable nights come together',
      rows: [['住所', '〒542-0086 大阪市中央区西心斎橋2-17-3\n心斎橋アルティ・イン B1F'], ['営業時間', '水〜日 22:00〜05:00\n月・火は祝前日のみ営業'], ['電話', '06-6214-0545'], ['ドレスコード', 'スマートカジュアル（サンダル・クロックス不可）']],
      maps: 'Googleマップで開く →', book: 'VIP席を予約'
    },
    contact: {
      title: ['お問い合わせ・', '採用'], sub: 'スタッフ · ボトルガール',
      waDesc: 'スマートフォンのカメラでQRコードを読み取るか、ボタンからWhatsAppを開いてください。', waOpen: 'WhatsAppを開く',
      tabs: ['お問い合わせ', '採用応募'], intro: '必要事項をご入力ください。担当者が内容を確認いたします。',
      name: 'お名前', email: 'メールアドレス', phone: '電話番号', message: 'メッセージ', required: '必須',
      position: '希望職種', positions: ['スタッフ', 'ボトルガール'],
      reply: 'ご入力のメールアドレスへご連絡します。', send: 'お問い合わせを送信', byEmail: 'メールで問い合わせる',
      sent: 'メールアプリが開きます。内容を確認して送信してください。'
    },
    footer: { operator: '運営：株式会社AZURE', privacy: 'プライバシーポリシー', close: '閉じる' }
  },

  en: {
    langName: 'English', short: 'EN', htmlLang: 'en', locale: 'en-US', font: null,
    intro: { skip: 'SKIP INTRO', tap: 'Tap to enter', enter: 'ENTER' },
    hero: {
      kicker: 'GHOST OSAKA — EST. 2014', sub: 'Osaka Warehouse Club',
      desc: 'A dark room for high-impact sound, late-night heat, and raw city energy.',
      more: 'Learn More', place: 'Shinsaibashi / Osaka', sessions: 'Weekend Sessions + Guest DJs', scroll: 'Scroll'
    },
    marquee: ['GHOST OSAKA — SHINSAIBASHI — EST. 2014', 'SHINSAIBASHI — WHERE STREET MEETS LUXURY — HIP HOP — R&B — REGGAE — EDM —'],
    about: {
      label: 'ABOUT', kicker: 'GHOST NEVER STANDS STILL / SINCE 2014', title: ['THE NIGHT IS', 'YOURS'],
      body: 'Founded in 2014 on the legendary grounds of Club AZURE, GHOST was born to carry the next era of Osaka nightlife. Built around an open-format style centered on Hip Hop, GHOST has continued to evolve while welcoming top DJs and artists from Japan and around the world. In 2026, GHOST underwent a major renovation, redefining its sound, lighting, and VIP experience to enter its next chapter.',
      tag: 'GHOST NEVER STANDS STILL.', chapter: 'THE NEXT CHAPTER / OSAKA'
    },
    lounge: { cta: 'Book a VIP Table', tables: 'Tables 01-08 · Osaka' },
    reels: { label: 'REELS', follow: 'Follow @ghostosaka' },
    gallery: { archive: 'Gallery Archive', title: ['NIGHT', 'FRAMES'], desc: 'A glimpse into unforgettable nights.', viewAll: 'View All Photos', more: 'Load More Moments' },
    vip: {
      title: ['VIP', 'Reservation'], hint: 'Choose a seat on the floor plan to see its bottle order, guest limit and other terms.',
      concierge: 'MAP-FIRST CONCIERGE INTERFACE', card: 'A card is required to secure your reservation (payment is made at the venue on the day of your visit).',
      yeView: 'View year-end VIP rates', yeTitle: 'Year-end VIP rates (Dec. 29–31)',
      yeBody: 'Special rates apply on December 29 and 30 and on December 31 (NYE). On December 31, choose ALL NIGHT, FIRST HALF or SECOND HALF.',
      yeEarly: 'The ALL NIGHT Early Bird applies to bookings made by December 25, 2026, at 11:59 PM (JST).',
      map: 'GRAND LOUNGE VIP MAP', table: 'Table {n}', bottleOrder: 'Bottle order',
      reserve: 'Reserve this table', pick: 'Choose a table', bottle: 'Bottle menu', bottleView: 'View the bottle menu',
      dj: 'DJ BOOTH', floor: 'DANCE FLOOR', entrance: 'ENTRANCE', bar: 'BAR'
    },
    tickets: {
      hours: '10PM — 5AM', choose: 'Choose a date', onSale: 'On sale', pick: 'Choose tickets', tax: 'Tax included · No booking fee',
      qty: 'Quantity by ticket type', max: 'Up to 20 tickets per order.', total: 'Total', unit: n => n + (n === 1 ? ' ticket' : ' tickets'),
      id: 'A photo ID showing that you are 20 or older is required for entry.',
      checkout: 'Continue to checkout', stripe: 'Powered by Stripe',
      group: 'All guests in the same order must enter together. The purchaser and all accompanying guests must arrive together and present the tickets on the purchaser’s smartphone. Separate entry is not available.',
      refund: 'No customer-convenience refunds. Unused tickets refunded in full if we cancel or change the date.',
      guide: 'Purchase & entry', cond: 'Purchase & entry conditions', special: 'SPECIAL NIGHT', featured: 'FEATURED FLYERS',
      types: [
        { name: 'ENTRY BY 1:00 AM', tag: '(LIMITED TO 30/NIGHT)', price: 500, desc: ['Valid only for guests who arrive at the cashier by 1:00 AM (no drink ticket included).', 'After 1:00 AM, the difference between the ticket price and the regular admission fee for that night must be paid at the door. Joining the queue before 1:00 AM does not qualify.'] },
        { name: 'General Admission Men', tag: '(1 DRINK INCLUDED)', price: 3000, desc: ['Standard entry with 1 drink. Valid ID required.'] },
        { name: 'General Admission Women', tag: '(1 DRINK INCLUDED)', price: 2000, desc: ['Standard entry with 1 drink. Valid ID required.'] },
        { name: 'Fast Entry + Unlimited Drink · Men', tag: 'FAST ENTRY', price: 10000, desc: ['Priority entry at any time. All-you-can-drink included. Some drinks, including shots, premium drinks, and bottles, are excluded.', 'ID verification is required upon entry.'] },
        { name: 'Fast Entry + Unlimited Drink · Women', tag: 'FAST ENTRY', price: 10000, desc: ['Priority entry at any time. All-you-can-drink included. Some drinks, including shots, premium drinks, and bottles, are excluded.', 'ID verification is required upon entry.'] }
      ]
    },
    faq: {
      title: ['Before you', 'step inside.'],
      desc: 'Dress code, ID checks, pricing, VIP reservations and what is inside. Everything you need for a smooth night at GHOST OSAKA.',
      badges: ['20 and over · photo ID required', 'Dress and safety policy checked at the entrance'],
      stats: [['Age & ID', '20+ · photo ID'], ['Opening Hours', '22:00 - 5:00'], ['Re-entry', 'JPY 500'], ['Cloak', 'From JPY 300 per person']],
      index: 'FAQ Index', all: 'All', cats: ['Entry & Dress', 'Booking & Contact', 'Rates & Amenities', 'Inside GHOST'], count: n => n + ' Questions',
      no: ['Not permitted', 'Flip-flops and Crocs / tank tops for men'], shop: ['Available on site', 'Shoes JPY 1,500 / shirt JPY 1,500']
    },
    access: {
      label: 'ACCESS', desc: 'Descend beneath the streets of Amemura, where music, energy, and unforgettable nights come together',
      rows: [['Address', 'B1F, 2-17-3 Nishi-Shinsaibashi,\nChuo-ku, Osaka 542-0086'], ['Hours', 'Wed - Sun: 22:00 - 05:00\nMon & Tue: Open before public holidays'], ['Phone', '+81-6-6214-0545'], ['Dress Code', 'Smart Casual (No sandals / Crocs)']],
      maps: 'Open in Google Maps →', book: 'Book a VIP Table'
    },
    contact: {
      title: ['Contact', '& Recruit'], sub: 'STAFF · BOTTLE GIRL',
      waDesc: 'Scan the QR code with your phone\'s camera, or tap the button to open WhatsApp.', waOpen: 'Open WhatsApp',
      tabs: ['Inquiry', 'Job application'], intro: 'Complete the required fields. Our team will review your message.',
      name: 'Name', email: 'Email address', phone: 'Phone number', message: 'Message', required: 'Required',
      position: 'Position', positions: ['Staff', 'Bottle girl'],
      reply: 'We will reply to the email address you provide.', send: 'SEND INQUIRY', byEmail: 'Contact us by email',
      sent: 'Your email app will open with your message ready to send.'
    },
    footer: { operator: 'Licensed and Operated by AZURE Inc', privacy: 'Privacy policy', close: 'Close' }
  },

  ko: {
    langName: '한국어', short: 'KO', htmlLang: 'ko', locale: 'ko-KR', font: 'Noto+Sans+KR',
    intro: { skip: '인트로 건너뛰기', tap: '탭하여 입장', enter: '입장' },
    hero: {
      kicker: 'GHOST OSAKA — 2014년 설립', sub: '오사카 나이트클럽',
      desc: '강렬한 사운드와 늦은 밤의 열기, 도시의 에너지가 가득한 공간.',
      more: '자세히 보기', place: '신사이바시 / 오사카', sessions: '주말 세션 + 게스트 DJ', scroll: '스크롤'
    },
    marquee: ['GHOST OSAKA — 신사이바시 — 2014년 설립', '신사이바시 — 스트리트와 럭셔리의 만남 — HIP HOP — R&B — REGGAE — EDM —'],
    about: {
      label: '소개', kicker: '멈추지 않는 GHOST / 2014년부터', title: ['이 밤은', '당신의 것'],
      body: '2014년 전설적인 나이트클럽 \'Club AZURE\'가 있던 자리에 GHOST가 탄생했습니다. 힙합을 중심으로 한 오픈 포맷 스타일을 바탕으로 국내외 정상급 DJ와 아티스트를 맞이하며 시대와 함께 진화해 왔습니다. 2026년에는 대규모 리뉴얼로 음향, 조명, VIP 공간을 새롭게 단장하고 새로운 장을 열었습니다.',
      tag: '멈추지 않는 GHOST.', chapter: '다음 챕터 / 오사카'
    },
    lounge: { cta: 'VIP 좌석 예약', tables: '테이블 01-08 · 오사카' },
    reels: { label: '릴스', follow: '@ghostosaka 팔로우' },
    gallery: { archive: '갤러리 아카이브', title: ['밤의', '장면'], desc: '잊지 못할 밤의 순간들.', viewAll: '모든 사진 보기', more: '더 많은 순간 보기' },
    vip: {
      title: ['VIP', '예약'], hint: '플로어 맵에서 좌석을 선택하면 보틀 주문 금액, 인원 등 이용 조건이 표시됩니다.',
      concierge: '지도에서 고르는 VIP 예약', card: '예약하려면 카드 등록이 필요합니다(결제는 방문 당일 매장에서 진행합니다).',
      yeView: '연말 VIP 요금 보기', yeTitle: '연말(12/29~12/31) VIP 요금 안내',
      yeBody: '12월 29일·30일과 12월 31일(NYE)은 특별 요금입니다. 12/31은 ALL NIGHT·전반·후반 3가지 플랜 중에서 선택하실 수 있습니다.',
      yeEarly: 'ALL NIGHT 얼리버드는 12월 25일(금) 23:59까지 예약하신 분께 적용됩니다.',
      map: 'GRAND LOUNGE VIP 플로어 맵', table: '테이블 {n}', bottleOrder: '보틀 주문 금액',
      reserve: '이 좌석 예약하기', pick: '좌석을 선택하세요', bottle: '보틀 메뉴', bottleView: '보틀 메뉴 보기',
      dj: 'DJ BOOTH', floor: 'DANCE FLOOR', entrance: 'ENTRANCE', bar: 'BAR'
    },
    tickets: {
      hours: '10PM — 5AM', choose: '방문일 선택', onSale: '판매 중', pick: '티켓 선택', tax: '세금 포함 · 구매 수수료 없음',
      qty: '권종별 구매 수량', max: '주문당 최대 20장까지 구매할 수 있습니다.', total: '합계', unit: n => n + '장',
      id: '입장 시 만 20세 이상임을 확인할 수 있는 사진이 있는 신분증이 필요합니다.',
      checkout: '구매 진행', stripe: 'Stripe 보안 결제',
      group: '같은 주문의 일행은 모두 동시에 입장해야 합니다. 구매자와 모든 동행인이 모인 후 구매자의 스마트폰으로 티켓을 제시해 주세요. 개별 입장은 불가합니다.',
      refund: '고객 사정으로 인한 환불은 원칙적으로 불가합니다. 주최 측의 취소 또는 개최일 변경 시 미사용 티켓은 전액 환불됩니다.',
      guide: '구매 및 입장 안내', cond: '구매 및 입장 조건', special: 'SPECIAL NIGHT', featured: 'FEATURED FLYERS',
      types: [
        { name: '1:00 AM까지 입장 가능한 티켓', tag: '(1일 한정 30매)', price: 500, desc: ['1:00 AM까지 캐셔에 오신 분만 이용할 수 있는 입장 티켓입니다 (드링크 티켓 미포함).', '1:00 AM이 지나면 당일 일반 입장료와의 차액을 현장에서 지불하셔야 합니다. 대기줄에 서기 시작한 시간은 기준이 되지 않습니다.'] },
        { name: '일반 입장 · 남성', tag: '(1 DRINK 포함)', price: 3000, desc: ['일반 입장 및 음료 1잔 포함. 신분증 확인이 필요합니다.'] },
        { name: '일반 입장 · 여성', tag: '(1 DRINK 포함)', price: 2000, desc: ['일반 입장 및 음료 1잔 포함. 신분증 확인이 필요합니다.'] },
        { name: '우선 입장 + 무제한 음료 · 남성', tag: 'FAST ENTRY', price: 10000, desc: ['일반 입장 대기줄에 서지 않고 우선 입장하실 수 있습니다.', '무제한 음료 포함 (샷, 프리미엄 음료, 보틀 등 일부 제외). 입장 시 신분증 확인이 필요합니다.'] },
        { name: '우선 입장 + 무제한 음료 · 여성', tag: 'FAST ENTRY', price: 10000, desc: ['일반 입장 대기줄에 서지 않고 우선 입장하실 수 있습니다.', '무제한 음료 포함 (샷, 프리미엄 음료, 보틀 등 일부 제외). 입장 시 신분증 확인이 필요합니다.'] }
      ]
    },
    faq: {
      title: ['입장 전에', '알아두실 점.'],
      desc: '드레스 코드, 연령 확인, 요금, VIP 예약, 매장 시설까지. GHOST OSAKA에서의 하룻밤을 편안하게 즐기기 위한 안내입니다.',
      badges: ['만 20세 이상 · 사진이 있는 신분증 필수', '드레스 코드와 안전 기준은 입구에서 확인합니다'],
      stats: [['나이·신분증', '만 20세 이상 · 사진 신분증'], ['영업시간', '22:00 - 5:00'], ['재입장', '500엔'], ['물품 보관', '1인 300엔부터']],
      index: '질문 목록', all: '전체', cats: ['입장 · 드레스', '예약 · 문의', '요금 · 시설', '매장 · 영업'], count: n => '질문 ' + n + '개',
      no: ['입장 불가', '비치 샌들 · 크록스 / 남성 민소매'], shop: ['매장 판매', '신발 1,500엔 / 셔츠 1,500엔']
    },
    access: {
      label: '오시는 길', desc: '아메무라 거리 아래로. 음악과 열기, 잊지 못할 밤이 함께하는 곳.',
      rows: [['주소', '〒542-0086 오사카시 주오구 니시신사이바시 2-17-3\n신사이바시 알티 인 B1F'], ['영업시간', '수~일 22:00~05:00\n월·화는 공휴일 전날에만 영업'], ['전화', '+81-6-6214-0545'], ['드레스 코드', '스마트 캐주얼 (샌들·크록스 불가)']],
      maps: 'Google 지도에서 열기 →', book: '테이블 예약'
    },
    contact: {
      title: ['문의', '및 채용'], sub: '스태프 · 보틀 걸',
      waDesc: '휴대폰 카메라로 QR 코드를 스캔하거나 버튼을 눌러 WhatsApp을 열어 주세요.', waOpen: 'WhatsApp 열기',
      tabs: ['문의', '채용 지원'], intro: '필수 항목을 입력해 주세요. 담당자가 내용을 확인합니다.',
      name: '이름', email: '이메일 주소', phone: '전화번호', message: '메시지', required: '필수',
      position: '희망 직무', positions: ['스태프', '보틀 걸'],
      reply: '입력하신 이메일 주소로 연락드립니다.', send: '문의 보내기', byEmail: '이메일로 문의하기',
      sent: '이메일 앱이 열립니다. 내용을 확인한 후 보내 주세요.'
    },
    footer: { operator: '운영: 주식회사 AZURE', privacy: '개인정보 처리방침', close: '닫기' }
  },

  pt: {
    langName: 'Português', short: 'PT', htmlLang: 'pt', locale: 'pt-BR', font: null,
    intro: { skip: 'PULAR INTRODUÇÃO', tap: 'Toque para entrar', enter: 'ENTRAR' },
    hero: {
      kicker: 'GHOST OSAKA — desde 2014', sub: 'Clube noturno em Osaka',
      desc: 'Um ambiente escuro com som de alto impacto, calor da madrugada e a energia crua da cidade.',
      more: 'Saiba mais', place: 'Shinsaibashi / Osaka', sessions: 'Festas de fim de semana + DJs convidados', scroll: 'Role'
    },
    marquee: ['GHOST OSAKA — SHINSAIBASHI — DESDE 2014', 'SHINSAIBASHI — ONDE A RUA ENCONTRA O LUXO — HIP HOP — R&B — REGGAE — EDM —'],
    about: {
      label: 'SOBRE', kicker: 'O GHOST NUNCA PARA / DESDE 2014', title: ['A NOITE É', 'SUA'],
      body: 'Fundado em 2014 no lendário espaço do Club AZURE, o GHOST nasceu para conduzir a nova era da noite de Osaka. Com um estilo de formato aberto centrado no hip-hop, o GHOST continuou evoluindo enquanto recebia os principais DJs e artistas do Japão e do mundo. Em 2026, passou por uma grande renovação, redefinindo o som, a iluminação e a experiência VIP para iniciar um novo capítulo.',
      tag: 'O GHOST NUNCA PARA.', chapter: 'O PRÓXIMO CAPÍTULO / OSAKA'
    },
    lounge: { cta: 'Reservar mesa VIP', tables: 'Mesas 01-08 · Osaka' },
    reels: { label: 'REELS', follow: 'Siga @ghostosaka' },
    gallery: { archive: 'Arquivo da galeria', title: ['MOMENTOS', 'DA NOITE'], desc: 'Um vislumbre de noites inesquecíveis.', viewAll: 'Ver todas as fotos', more: 'Ver mais momentos' },
    vip: {
      title: ['Reserva', 'VIP'], hint: 'Escolha um lugar na planta para ver o pedido de garrafas, o limite de pessoas e as condições.',
      concierge: 'RESERVA VIP PELO MAPA', card: 'É necessário registrar um cartão para garantir a reserva (o pagamento é feito no local, no dia da visita).',
      yeView: 'Ver tarifas VIP de fim de ano', yeTitle: 'Tarifas VIP de fim de ano (29 a 31 de dez.)',
      yeBody: 'Tarifas especiais em 29 e 30 de dezembro e em 31 de dezembro (NYE). Em 31 de dezembro, escolha ALL NIGHT, FIRST HALF ou SECOND HALF.',
      yeEarly: 'O Early Bird do ALL NIGHT vale para reservas feitas até 25 de dezembro de 2026, às 23h59 (JST).',
      map: 'Mapa VIP do GRAND LOUNGE', table: 'Mesa {n}', bottleOrder: 'Pedido de garrafas',
      reserve: 'Reservar esta mesa', pick: 'Escolha uma mesa', bottle: 'Cardápio de garrafas', bottleView: 'Ver o cardápio de garrafas',
      dj: 'DJ BOOTH', floor: 'DANCE FLOOR', entrance: 'ENTRADA', bar: 'BAR'
    },
    tickets: {
      hours: '10PM — 5AM', choose: 'Escolha a data', onSale: 'À venda', pick: 'Escolha os ingressos', tax: 'Impostos incluídos · Sem taxa de compra',
      qty: 'Quantidade por tipo de ingresso', max: 'Até 20 ingressos por pedido.', total: 'Total', unit: n => n + (n === 1 ? ' ingresso' : ' ingressos'),
      id: 'Para entrar, é necessário um documento de identificação com foto que comprove que você tem 20 anos ou mais.',
      checkout: 'Continuar para o pagamento', stripe: 'Pagamento seguro com Stripe',
      group: 'Todos os convidados do mesmo pedido devem entrar juntos. O comprador e todos os acompanhantes devem chegar juntos e apresentar os ingressos no smartphone do comprador. Não é permitida a entrada separada.',
      refund: 'Em regra, não há reembolso por motivos pessoais. Ingressos não utilizados serão reembolsados integralmente se cancelarmos o evento ou alterarmos a data.',
      guide: 'Compra e entrada', cond: 'Condições de compra e entrada', special: 'NOITE ESPECIAL', featured: 'FLYERS EM DESTAQUE',
      types: [
        { name: 'Entrada até 1:00 AM', tag: '(LIMITADO A 30/NOITE)', price: 500, desc: ['Válido somente para quem chegar ao caixa até 1:00 AM (sem ticket de bebida).', 'Após 1:00 AM, a diferença entre o preço deste ingresso e a entrada normal da noite deverá ser paga no local. O horário em que você entrou na fila não é considerado.'] },
        { name: 'Entrada geral · Homens', tag: '(1 DRINK INCLUÍDO)', price: 3000, desc: ['Entrada padrão com 1 bebida. É obrigatório apresentar documento de identificação.'] },
        { name: 'Entrada geral · Mulheres', tag: '(1 DRINK INCLUÍDO)', price: 2000, desc: ['Entrada padrão com 1 bebida. É obrigatório apresentar documento de identificação.'] },
        { name: 'Entrada prioritária + Bebidas ilimitadas · Homens', tag: 'FAST ENTRY', price: 10000, desc: ['Evite a fila de entrada comum e tenha entrada prioritária.', 'Bebidas ilimitadas incluídas (algumas bebidas, como shots, drinks premium e garrafas, não estão incluídas). É obrigatória a verificação de documento de identificação na entrada.'] },
        { name: 'Entrada prioritária + Bebidas ilimitadas · Mulheres', tag: 'FAST ENTRY', price: 10000, desc: ['Evite a fila de entrada comum e tenha entrada prioritária.', 'Bebidas ilimitadas incluídas (algumas bebidas, como shots, drinks premium e garrafas, não estão incluídas). É obrigatória a verificação de documento de identificação na entrada.'] }
      ]
    },
    faq: {
      title: ['Antes de', 'entrar.'],
      desc: 'Dress code, verificação de idade, preços, reservas VIP e estrutura da casa. Tudo o que você precisa para aproveitar a noite no GHOST OSAKA.',
      badges: ['Maiores de 20 anos · documento com foto obrigatório', 'Dress code e regras de segurança conferidos na entrada'],
      stats: [['Idade e documento', '20+ · documento com foto'], ['Horário', '22:00 - 5:00'], ['Reentrada', 'JPY 500'], ['Chapelaria', 'A partir de JPY 300 por pessoa']],
      index: 'Índice de perguntas', all: 'Todas', cats: ['Entrada e Dress Code', 'Reservas e Contato', 'Preços e Estrutura', 'Dentro do GHOST'], count: n => n + ' perguntas',
      no: ['Não permitido', 'Chinelos e Crocs / regata masculina'], shop: ['À venda na casa', 'Sapato JPY 1.500 / camisa JPY 1.500']
    },
    access: {
      label: 'COMO CHEGAR', desc: 'Desça sob as ruas de Amemura, onde a música, a energia e noites inesquecíveis se encontram.',
      rows: [['Endereço', 'B1F, 2-17-3 Nishi-Shinsaibashi,\nChuo-ku, Osaka 542-0086'], ['Horário', 'Qua a dom: 22:00 - 05:00\nSeg e ter: abre apenas em vésperas de feriado'], ['Telefone', '+81-6-6214-0545'], ['Código de vestimenta', 'Esporte fino (proibido sandálias / Crocs)']],
      maps: 'Abrir no Google Maps →', book: 'Reservar mesa'
    },
    contact: {
      title: ['Contato', 'e vagas'], sub: 'EQUIPE · BOTTLE GIRL',
      waDesc: 'Escaneie o QR code com a câmera do celular ou toque no botão para abrir o WhatsApp.', waOpen: 'Abrir o WhatsApp',
      tabs: ['Contato', 'Candidatura'], intro: 'Preencha os campos obrigatórios. Nossa equipe analisará sua mensagem.',
      name: 'Nome', email: 'E-mail', phone: 'Telefone', message: 'Mensagem', required: 'Obrigatório',
      position: 'Vaga', positions: ['Equipe', 'Bottle girl'],
      reply: 'Responderemos ao e-mail informado.', send: 'ENVIAR MENSAGEM', byEmail: 'Entrar em contato por e-mail',
      sent: 'Seu app de e-mail será aberto com a mensagem pronta para enviar.'
    },
    footer: { operator: 'Licenciado e operado pela AZURE Inc.', privacy: 'Política de privacidade', close: 'Fechar' }
  },

  'zh-hans': {
    langName: '简体中文', short: '简', htmlLang: 'zh-Hans', locale: 'zh-CN', font: 'Noto+Sans+SC',
    intro: { skip: '跳过开场', tap: '轻触进入', enter: '入场' },
    hero: {
      kicker: 'GHOST OSAKA — 创立于2014年', sub: '大阪夜店',
      desc: '震撼音浪、深夜热度与城市能量，在此交汇翻涌。',
      more: '了解更多', place: '心斋桥 / 大阪', sessions: '周末派对 + 客座DJ', scroll: '滚动'
    },
    marquee: ['GHOST OSAKA — 心斋桥 — 创立于2014年', '心斋桥 — 街头与奢华的交融 — HIP HOP — R&B — REGGAE — EDM —'],
    about: {
      label: '关于我们', kicker: '永不止步的GHOST / 始于2014', title: ['今夜，', '属于你'],
      body: '2014年，GHOST诞生于传奇夜店“Club AZURE”的旧址。以HIP HOP为核心、兼容多元曲风的开放式风格为基调，GHOST邀请日本及海外顶尖DJ与艺人登台，与时代一同不断进化。2026年，GHOST完成大规模翻新，音响、灯光与VIP区域焕然一新，实现新的飞跃。',
      tag: '永不止步的GHOST。', chapter: '下一篇章 / 大阪'
    },
    lounge: { cta: '预订VIP卡座', tables: '卡座 01–08 · 大阪' },
    reels: { label: '精选短片', follow: '关注@ghostosaka' },
    gallery: { archive: '影像典藏', title: ['夜色', '定格'], desc: '难忘之夜的惊鸿一瞥。', viewAll: '查看全部照片', more: '查看更多' },
    vip: {
      title: ['VIP卡座', '预订'], hint: '在场内平面图上选择卡座，即可查看整瓶酒消费金额、人数等使用条件。',
      concierge: '点击选择您心仪的卡座', card: '预订需绑定信用卡（当天于店内付款）',
      yeView: '查看年末VIP价格', yeTitle: '年末（12/29〜12/31）VIP价格说明',
      yeBody: '12月29日、30日及12月31日（NYE）适用特别价格。12/31可从ALL NIGHT、前半场、后半场三种方案中选择。',
      yeEarly: 'ALL NIGHT早鸟优惠适用于12月25日（周五）23:59前完成的预订。',
      map: 'GRAND LOUNGE VIP场内平面图', table: '{n}号卡座', bottleOrder: '整瓶酒消费金额',
      reserve: '预订此卡座', pick: '请选择卡座', bottle: '酒水单', bottleView: '查看酒水单',
      dj: 'DJ BOOTH', floor: 'DANCE FLOOR', entrance: 'ENTRANCE', bar: 'BAR'
    },
    tickets: {
      hours: '22:00 — 次日 05:00', choose: '选择到场日期', onSale: '售票中', pick: '选择门票', tax: '含税 · 无购票手续费',
      qty: '各票种购买数量', max: '每笔订单最多可购买20张。', total: '合计', unit: n => n + '张',
      id: '入场时须出示可证明您已年满20岁的带照片身份证件。',
      checkout: '前往付款', stripe: '由Stripe提供安全支付',
      group: '购买多张门票时，全员须同时入场。请待购票人与所有同行者到齐后，以购票人的手机出示门票。不可分开入场。',
      refund: '因个人原因原则上不予退款。如主办方取消活动或变更日期，未使用的门票将全额退款。',
      guide: '购票与入场指南', cond: '购票与入场条件', special: '特别之夜', featured: '精选海报',
      types: [
        { name: '1:00 AM前入场门票', tag: '（每晚限量30张）', price: 500, desc: ['仅限1:00 AM前抵达收银台的顾客使用的入场门票（不含饮品券）。', '超过1:00 AM抵达时，需在现场补付与当晚普通入场费的差额。开始排队的时间不作为判断依据。'] },
        { name: '普通入场 · 男士', tag: '（含1 DRINK）', price: 3000, desc: ['普通入场，含1杯饮品。需查验身份证件。'] },
        { name: '普通入场 · 女士', tag: '（含1 DRINK）', price: 2000, desc: ['普通入场，含1杯饮品。需查验身份证件。'] },
        { name: '优先入场 + 畅饮 · 男士', tag: 'FAST ENTRY', price: 10000, desc: ['无需在普通入场队列中等候，即可优先入场。', '含畅饮（Shot、高级饮品、整瓶酒等部分酒水除外）。入场时需查验身份证件。'] },
        { name: '优先入场 + 畅饮 · 女士', tag: 'FAST ENTRY', price: 10000, desc: ['无需在普通入场队列中等候，即可优先入场。', '含畅饮（Shot、高级饮品、整瓶酒等部分酒水除外）。入场时需查验身份证件。'] }
      ]
    },
    faq: {
      title: ['入场之前，', '先了解这些。'],
      desc: '着装要求、年龄确认、费用、VIP卡座预订、店内设施。助您在GHOST OSAKA安心尽享美好一夜。',
      badges: ['年满20岁 · 须持带照片的身份证件', '着装与安全标准将于入口处确认'],
      stats: [['年龄与证件', '20岁以上 · 带照片证件'], ['营业时间', '22:00 - 5:00'], ['再次入场', '500日元'], ['衣帽寄存', '每位300日元起']],
      index: '问题一览', all: '全部', cats: ['入场与着装', '预订与联系', '费用与设施', '店内与营业'], count: n => n + '个问题',
      no: ['不可入场', '人字拖、洞洞鞋／男士背心'], shop: ['现场有售', '鞋子1,500日元／衬衫1,500日元']
    },
    access: {
      label: '交通指南', desc: '沿美国村的街道拾级而下，音乐、能量与难忘的夜晚在此交汇。',
      rows: [['地址', '日本大阪府大阪市中央区西心斋桥2-17-3 B1F\n邮编542-0086'], ['营业时间', '周三至周日 22:00–05:00\n周一、周二仅在法定节假日前一天营业'], ['电话', '+81-6-6214-0545'], ['着装要求', '精致休闲（谢绝凉鞋及洞洞鞋）']],
      maps: '在Google地图中打开 →', book: '预订VIP卡座'
    },
    contact: {
      title: ['联系我们', '与招聘'], sub: '工作人员 · 酒水服务员',
      waDesc: '请用手机相机扫描二维码，或点按按钮打开WhatsApp。', waOpen: '打开WhatsApp',
      tabs: ['咨询', '应聘'], intro: '请填写必填项，工作人员将确认您的留言内容。',
      name: '姓名', email: '电子邮箱', phone: '电话号码', message: '留言', required: '必填',
      position: '应聘职位', positions: ['工作人员', '酒水服务员'],
      reply: '我们将通过您填写的电子邮箱与您联系。', send: '提交咨询', byEmail: '通过电子邮件咨询',
      sent: '将打开您的邮件应用，确认内容后即可发送。'
    },
    footer: { operator: '运营：AZURE Inc.', privacy: '隐私政策', close: '关闭' }
  },

  'zh-hant': {
    langName: '繁體中文', short: '繁', htmlLang: 'zh-Hant', locale: 'zh-TW', font: 'Noto+Sans+TC',
    intro: { skip: '略過開場', tap: '輕觸進入', enter: '入場' },
    hero: {
      kicker: 'GHOST OSAKA — 創立於2014年', sub: '大阪夜店',
      desc: '震撼音浪、深夜熱度與城市能量，在此交匯翻湧。',
      more: '了解更多', place: '心齋橋 / 大阪', sessions: '週末派對 + 客座DJ', scroll: '捲動'
    },
    marquee: ['GHOST OSAKA — 心齋橋 — 創立於2014年', '心齋橋 — 街頭與奢華的交融 — HIP HOP — R&B — REGGAE — EDM —'],
    about: {
      label: '關於我們', kicker: '永不止步的GHOST / 始於2014', title: ['今夜，', '屬於你'],
      body: '2014年，GHOST誕生於傳奇夜店「Club AZURE」的舊址。以HIP HOP為核心、兼容多元曲風的開放式風格為基調，GHOST邀請日本及海外頂尖DJ與藝人登台，與時代一同不斷進化。2026年，GHOST完成大規模翻新，音響、燈光與VIP區域煥然一新，實現新的飛躍。',
      tag: '永不止步的GHOST。', chapter: '下一篇章 / 大阪'
    },
    lounge: { cta: '預訂VIP卡座', tables: '卡座 01–08 · 大阪' },
    reels: { label: '精選短片', follow: '追蹤@ghostosaka' },
    gallery: { archive: '影像典藏', title: ['夜色', '定格'], desc: '難忘之夜的驚鴻一瞥。', viewAll: '查看所有照片', more: '查看更多' },
    vip: {
      title: ['VIP卡座', '預訂'], hint: '在場內平面圖上選擇卡座，即可查看整瓶酒消費金額、人數等使用條件。',
      concierge: '點選您心儀的卡座', card: '預訂需綁定信用卡（當天於店內付款）',
      yeView: '查看年末VIP價格', yeTitle: '年末（12/29〜12/31）VIP價格說明',
      yeBody: '12月29日、30日及12月31日（NYE）適用特別價格。12/31可從ALL NIGHT、前半場、後半場三種方案中選擇。',
      yeEarly: 'ALL NIGHT早鳥優惠適用於12月25日（週五）23:59前完成的預訂。',
      map: 'GRAND LOUNGE VIP場內平面圖', table: '{n}號卡座', bottleOrder: '整瓶酒消費金額',
      reserve: '預訂此卡座', pick: '請選擇卡座', bottle: '酒單', bottleView: '查看酒單',
      dj: 'DJ BOOTH', floor: 'DANCE FLOOR', entrance: 'ENTRANCE', bar: 'BAR'
    },
    tickets: {
      hours: '22:00 — 次日 05:00', choose: '選擇到場日期', onSale: '售票中', pick: '選擇門票', tax: '含稅 · 無購票手續費',
      qty: '各票種購買數量', max: '每筆訂單最多可購買20張。', total: '合計', unit: n => n + '張',
      id: '入場時須出示可證明您已年滿20歲的附照片身分證件。',
      checkout: '前往結帳', stripe: '由Stripe提供安全付款',
      group: '購買多張門票時，全員須同時入場。請待購票人與所有同行者到齊後，以購票人的手機出示門票。不可分開入場。',
      refund: '因個人因素原則上不予退款。如主辦方取消活動或變更日期，未使用的門票將全額退款。',
      guide: '購票與入場指南', cond: '購票與入場條件', special: '特別之夜', featured: '精選海報',
      types: [
        { name: '1:00 AM前入場門票', tag: '（每晚限量30張）', price: 500, desc: ['僅限1:00 AM前抵達收銀台的顧客使用的入場門票（不含飲品券）。', '超過1:00 AM抵達時，需於現場補付與當晚一般入場費的差額。開始排隊的時間不列入判斷依據。'] },
        { name: '一般入場 · 男士', tag: '（含1 DRINK）', price: 3000, desc: ['一般入場，含1杯飲品。需查驗身分證件。'] },
        { name: '一般入場 · 女士', tag: '（含1 DRINK）', price: 2000, desc: ['一般入場，含1杯飲品。需查驗身分證件。'] },
        { name: '優先入場 + 暢飲 · 男士', tag: 'FAST ENTRY', price: 10000, desc: ['無需在一般入場隊伍中等候，即可優先入場。', '含暢飲（Shot、高級飲品、整瓶酒等部分酒水除外）。入場時需查驗身分證件。'] },
        { name: '優先入場 + 暢飲 · 女士', tag: 'FAST ENTRY', price: 10000, desc: ['無需在一般入場隊伍中等候，即可優先入場。', '含暢飲（Shot、高級飲品、整瓶酒等部分酒水除外）。入場時需查驗身分證件。'] }
      ]
    },
    faq: {
      title: ['入場之前，', '先了解這些。'],
      desc: '服裝規定、年齡確認、費用、VIP卡座預訂、店內設施。助您在GHOST OSAKA安心盡享美好一夜。',
      badges: ['年滿20歲 · 須持附照片的身分證件', '服裝與安全標準將於入口處確認'],
      stats: [['年齡與證件', '20歲以上 · 附照片證件'], ['營業時間', '22:00 - 5:00'], ['再次入場', '500日圓'], ['衣物寄放', '每位300日圓起']],
      index: '問題一覽', all: '全部', cats: ['入場與服裝', '預訂與聯絡', '費用與設施', '店內與營業'], count: n => n + '個問題',
      no: ['不可入場', '夾腳拖、布希鞋／男士背心'], shop: ['現場販售', '鞋子1,500日圓／襯衫1,500日圓']
    },
    access: {
      label: '交通資訊', desc: '沿美國村的街道拾級而下，音樂、能量與難忘的夜晚在此交匯。',
      rows: [['地址', '日本大阪府大阪市中央區西心齋橋2-17-3 B1F\n郵遞區號542-0086'], ['營業時間', '週三至週日 22:00–05:00\n週一、週二僅於國定假日前一天營業'], ['電話', '+81-6-6214-0545'], ['服裝規定', '時尚休閒（謝絕涼鞋及布希鞋）']],
      maps: '在Google地圖中開啟 →', book: '預訂VIP卡座'
    },
    contact: {
      title: ['聯絡我們', '與徵才'], sub: '工作人員 · 酒水服務員',
      waDesc: '請用手機相機掃描QR碼，或點按按鈕開啟WhatsApp。', waOpen: '開啟WhatsApp',
      tabs: ['洽詢', '應徵'], intro: '請填寫必填欄位，專人將確認您的留言內容。',
      name: '姓名', email: '電子郵件', phone: '電話號碼', message: '留言', required: '必填',
      position: '應徵職位', positions: ['工作人員', '酒水服務員'],
      reply: '我們將透過您填寫的電子郵件地址與您聯絡。', send: '送出洽詢', byEmail: '透過電子郵件洽詢',
      sent: '將開啟您的郵件應用程式，確認內容後即可送出。'
    },
    footer: { operator: '營運：AZURE Inc.', privacy: '隱私權政策', close: '關閉' }
  }
};
