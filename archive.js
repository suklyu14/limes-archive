/* ==========================================================================
   LIMES INTERNAL SERVER // DATABASE (archive.js)
   ========================================================================== */

window.LIMES_DATA = {
  // 1. 서버 기본 정보
  site: {
    code: "LIMES",
    fullName: "Liminal Incident Management & Entity Security",
    koreanName: "리메스",
    logoUrl: "https://i.ibb.co/Jjps5HCy/LIMES-2.png",
    nodeId: "MIRROR-KR04 // SUBNET-09",
    version: "KERNEL 6.20-ARCHIVE",
    gateLine: "비인가 미러 노드로 접속됨. 모든 열람 및 복호화 기록은 감찰 서버에 남을 수 있습니다.",
    serverPreamble: "일상의 물리 법칙이 무너지고 이질적인 규칙이 지배하는 단층 공간 「공백(Hollow)」을 봉쇄하고, 관련 개체와 인력을 통제하는 기관 LIMES의 내부 서버입니다. 대외적으로는 다국적 바이오·에너지 기업으로 위장 운영됩니다.",
    ticker: [
      "LIMES INTERNAL NETWORK // UNSANCTIONED MIRROR",
      "COGNITIVE FILTER STATUS: NOMINAL",
      "FACILITY SCHEMATIC: 1F+ (68F) TO B7 INDEXED",
      "DOC-03 / DOC-02: RESTRICTED DIRECTIVES",
      "DISK REC-H014: PIN ENCRYPTED",
      "DOC-01 / DOC-00: ACCESS DENIED"
    ],
    notice: "LIMES INTERNAL TERMINAL // 본 단말의 기록은 외부 유출이 금지되어 있으며, 3등급 이상 문건에 무단 접근할 경우 행정 심의 대상이 됩니다."
  },

  // 2. 페이지 01: 시설 구획 (지상 68층 위장 본부 ~ B7)
  facilities: [
    {
      floor: "1F+",
      depth: "+280M",
      zone: "COVER TOWER",
      clearance: "DOC-05",
      blueprint: "tower",
      name: "지상 위장 본부 (68F 타워)",
      summary: "대외적으로 다국적 바이오·에너지 기업 본사로 운영되는 지상 68층 규모의 초고층 사옥.",
      details: [
        "저층부는 대외 홍보관과 로비, 상층부는 일반 행정·홍보·사업 부서가 상주한다.",
        "지하로 직통하는 보안 승강기는 생체 인식과 4등급 이상 식별 카드가 있어야 호출할 수 있으며, 일반 직원 동선과 완전히 분리되어 있다."
      ],
      locked: false
    },
    {
      floor: "B1",
      depth: "-35M",
      zone: "OPS / GATE",
      clearance: "DOC-04",
      blueprint: "gate",
      name: "중앙 보안 검문소 · 작전 지휘부",
      summary: "지하 시설의 주 관문이자 공백 발생을 감시하고 현장 작전을 지휘하는 구역.",
      details: [
        "지하로 드나드는 모든 인원은 검문소에서 파장 스캔과 침식 수치를 확인한다.",
        "새로 열린 공백(LM-H)을 탐지해 현장 에스퍼·가이드 페어를 투입하고 귀환 보고를 받는다."
      ],
      locked: false
    },
    {
      floor: "B2",
      depth: "-70M",
      zone: "AUDIT / MED",
      clearance: "DOC-04",
      blueprint: "med",
      name: "감찰동 · 특수 의무실",
      summary: "내부 감찰 업무와 현장 인원의 회복·정기 검진을 전담하는 구역.",
      details: [
        "감찰동: 등록 인원 정기 감찰, 보안 규정 위반 조사, 행정 심의를 담당한다.",
        "특수 의무실: 작전에서 복귀한 인원의 침식 부하를 측정하고 신경 안정 처치와 정기 검진을 진행한다."
      ],
      locked: false
    },
    {
      floor: "B3",
      depth: "-115M",
      zone: "ANALYZE LAB",
      clearance: "DOC-04",
      blueprint: "analyze",
      name: "공백 파장 분석실 · 시료 보관고",
      summary: "공백에서 회수한 부산물과 이질 파장 데이터를 분석하고 보관하는 연구층.",
      details: [
        "안정화를 마친 일부 부산물은 지상 위장 기업의 차세대 에너지·바이오 사업 라인으로 넘어간다.",
        "위험도가 높은 변칙 시료는 이중 합금 차폐벽과 인지 필터 차단막이 설치된 보관고에 밀봉한다."
      ],
      locked: false
    },
    {
      floor: "B4",
      depth: "-160M",
      zone: "SPECIAL R&D",
      clearance: "DOC-03",
      blueprint: "rnd",
      name: "고보안 연구동",
      summary: "차폐 설비, 인지 필터 증폭 기술, 상위 기밀 과제를 다루는 통제 연구층.",
      details: [
        "4등급 이하 일반 현장 인원은 출입할 수 없다.",
        "고밀도 파장 계측 설비와 비공개 연구 구획이 모여 있으며, 세부 실험 기록은 별도 서버에 분리 보관한다."
      ],
      locked: false
    },
    {
      floor: "B5",
      depth: "-210M",
      zone: "DEEP CELL I",
      clearance: "DOC-04 / 03",
      blueprint: "cell1",
      name: "심층 격리동 제1구역",
      summary: "활성 상태의 고위험 변칙 개체를 개별 차폐실에 수용하고 관찰하는 구역.",
      details: [
        "현장에서 확보한 활성 고유체(LM-B, LM-P) 표본과 예외적인 고위험 변이 개체를 분리 수용한다.",
        "각 격리실마다 강화유리 관찰실과 밀폐 보관함이 딸려 있어 24시간 수치를 감시한다."
      ],
      locked: false
    },
    {
      floor: "B6",
      depth: "-255M",
      zone: "DEEP CELL II",
      clearance: "DOC-03",
      blueprint: "cell2",
      name: "심층 격리동 제2구역",
      summary: "장기 봉쇄가 필요한 비활성·휴면 대상과 대형 차폐 설비가 들어선 보안층.",
      details: [
        "평소 인력 출입이 제한되며 무인 센서와 이중 비상 격벽으로 통제한다.",
        "정확한 수용 목록과 내부 도면은 현재 권한으로 확인할 수 없다."
      ],
      locked: false
    },
    {
      floor: "B7",
      depth: "-310M",
      zone: "RESTRICTED",
      clearance: "LOCKED",
      blueprint: "locked",
      name: "[ 열람 불가 ]",
      summary: "권한이 부족해 구역 정보를 확인할 수 없습니다.",
      details: [],
      locked: true
    }
  ],

  // 3. 페이지 02: 분류 · 규약 (계열별 3줄 시약 랙 + 그라데이션 컬러 + 조율 3단계 에스퍼 상태 기준)
  protocolGroups: [
    {
      groupCode: "RACK 01",
      groupTitle: "존재 분류",
      groupSub: "ENTITY TAXONOMY",
      themeColor: "#09D8C7",
      items: [
        {
          code: "TAX-01", en: "HOLLOW", ko: "공백", unit: "CLASS H", color: "#08F2D6",
          body: `일상의 물리 법칙이 무너지고 이질적인 규칙이 지배하는 단층 공간.\n\n안쪽에서는 일반 장비와 물리 상식이 통하지 않으며, 경계 바깥으로 침식 파장과 자연적인 인지 왜곡이 퍼져 나간다.`
        },
        {
          code: "TAX-02", en: "ESPER", ko: "에스퍼", unit: "CLASS E", color: "#09D8C7",
          body: `공백의 이질 법칙에 적응해 이능력을 다루는 인간.\n\n능력을 쓸수록 몸 안에 침식 부하가 쌓이지만, 가이드의 조율을 받으면 정상 수치로 되돌아온다.`
        },
        {
          code: "TAX-03", en: "GUIDE", ko: "가이드", unit: "CLASS G", color: "#15BFC9",
          body: `뒤틀린 파장과 생체 리듬을 원래 규격으로 되돌리는 조율 인자 보유자.\n\n일정 한계까지 침식을 흡수해 완충하는 생체 필터 역할을 하지만, 감당 범위를 넘기면 신경 과부하와 역침식을 겪는다.`
        },
        {
          code: "TAX-04", en: "MUTANT", ko: "변이체", unit: "LM-E", color: "#1BA4C8",
          body: `침식 한계를 넘기고도 극소수 확률로 살아남아 코어가 영구 변질된 개체.\n\n이미 되돌릴 수 없는 상태라 치료 대신 출력 안정화와 격리 관리 대상으로 분류한다. 변이 능력을 강하게 쓸수록 변이율이 영구히 쌓인다.`
        },
        {
          code: "TAX-05", en: "NATIVE", ko: "고유체", unit: "LM-P · B", color: "#238AC2",
          body: `공백 안쪽의 뒤틀린 법칙 속에서 스스로 생겨난 비인간 변칙체.\n\n자아 없는 공간·물리 현상(LM-P 환경형)과 공백 환경에 맞춰 진화한 포식자(LM-B 생태형)로 나눈다.`
        },
        {
          code: "TAX-06", en: "SOVEREIGN", ko: "고위 고유체", unit: "LM-S", color: "#2C70B8",
          body: `일반 환경형이나 생태형의 틀을 벗어나는 최상위 변칙 지성체 분류.\n\n현재 권한에서는 분류 코드 외의 세부 관측 기록과 대응 지침이 비공개로 묶여 있다.`
        }
      ]
    },
    {
      groupCode: "RACK 02",
      groupTitle: "조율 단계",
      groupSub: "CALIBRATION STAGES",
      themeColor: "#7879F1",
      items: [
        {
          code: "CAL-01", en: "STAGE 01", ko: "표면 조율", unit: "경미한 침식", color: "#589BFF",
          body: `에스퍼의 침식 수치가 낮고 안정적일 때 적용하는 기본 단계.\n\n손이나 팔 같은 가벼운 피부 접촉만으로 일상적인 능력 사용 뒤 쌓인 침식 부하를 정상 범위로 되돌린다.`
        },
        {
          code: "CAL-02", en: "STAGE 02", ko: "점막 동조", unit: "중등도 침식", color: "#7B78F2",
          body: `장시간 작전이나 고출력 능력 사용으로 침식 수치가 크게 오르고 신경이 불안정해졌을 때 적용하는 중급 단계.\n\n입맞춤 이상의 점막 및 체온 밀착 접촉으로 조율 전달 효율을 끌어올린다.`
        },
        {
          code: "CAL-03", en: "STAGE 03", ko: "심층 결합", unit: "임계 · 폭주 위기", color: "#A261E0",
          body: `침식 부하가 임계치에 바짝 다가서 폭주나 생명 위협이 임박한 위급 상태에 적용하는 최상위 단계.\n\n신경계와 체액을 전면 동조해 침식 파장을 최대 속도로 가라앉힌다.`
        }
      ]
    },
    {
      groupCode: "RACK 03",
      groupTitle: "내부 통제 규정",
      groupSub: "INTERNAL DIRECTIVES",
      themeColor: "#BD0927",
      items: [
        {
          code: "DIR-01", en: "IMPRINT", ko: "공식 각인", unit: "등록 · 감찰", color: "#D92344",
          body: `에스퍼의 이능 파장이 가이드의 신경에 영구적으로 새겨지는 결속 현상으로, 에스퍼의 의지에 따라 일방적으로도 성립한다.\n\n각인된 에스퍼는 다른 사람의 조율을 강하게 거부하므로, 성립 즉시 재단에 공식 등록하고 정기 감찰을 받아야 한다.`
        },
        {
          code: "DIR-02", en: "AMNESTIC", ko: "인지필터 · 소거", unit: "보안 통제", color: "#9C1948",
          body: `공백이 만드는 자연적인 인지 왜곡과 기억 소거제를 함께 써서 대중에게 재단과 공백의 존재를 숨긴다.\n\n내부 요원이 3등급 이상 기밀에 무단 접근하거나 임무 수행이 불가능하다고 판정될 때도 행정 심의를 거쳐 집행한다.`
        }
      ]
    }
  ],

  // 4. 페이지 03: 개체 기록 카테고리 메타
  entityCategories: [
    { id: "ALL", label: "ALL", sub: "전체" },
    { id: "LM-H", label: "LM-H", sub: "공백", emptyTitle: "NO RECORD // LM-H", emptyMsg: "열람 가능한 공백 기록이 없습니다." },
    { id: "LM-E", label: "LM-E", sub: "변이체", emptyTitle: "NO RECORD // LM-E", emptyMsg: "열람 가능한 변이체 기록이 없습니다." },
    { id: "LM-P", label: "LM-P", sub: "환경형", emptyTitle: "NO RECORD // LM-P", emptyMsg: "열람 가능한 환경형 기록이 없습니다." },
    { id: "LM-B", label: "LM-B", sub: "생태형", emptyTitle: "NO RECORD // LM-B", emptyMsg: "열람 가능한 생태형 기록이 없습니다." },
    { id: "LM-S", label: "LM-S", sub: "고위 고유체", emptyTitle: "RESTRICTED // LM-S", emptyMsg: "권한 부족으로 해당 분류의 기록을 열람할 수 없습니다." }
  ],

  // 5. 개체 기록 (LM-P-451, LM-B-209 반영 / 간결한 목록 카드 + 몰입감 높은 상세 보고서)
  entities: [
    {
      code: "LM-E-003",
      num: "003",
      category: "LM-E",
      categoryLabel: "S급 변이체 · 자진 격리",
      risk: "CRITICAL",
      clearanceLabel: "DOC-04",
      liveTelemetry: true,
      title: "서강우",
      alias: "구 S급 에스퍼 · 열 에너지 조작 계열",
      department: "심층 격리동 B5-04",
      image: "https://i.ibb.co/3yxw1J7Q/IMG-1978-pixel-signal.png",
      imageCaption: "CAM-B5-04 // OPTICAL SIGNAL FEED",
      metrics: [
        { label: "CONTAINMENT", value: "B5-04 CELL" },
        { label: "CORE STATUS", value: "UNSTABLE" },
        { label: "CALIBRATION", value: "STAGE 2–3" },
        { label: "OVERSEER", value: "감찰관 문현서" }
      ],
      summary: "2년 전 사망 처리된 구 S급 에스퍼. 변이체 상태로 자진 격리되어 B5-04 셀에 수용 중.",
      protocols: `1. 개체는 B5-04 단독 차폐 셀에 수용하며, 담당 감찰관 문현서의 실시간 감시 아래 관리한다.\n2. 공식 각인 특성상 타인의 조율을 강하게 거부하므로, 등록된 각인 파트너에게만 조율 출입을 허가한다.\n3. 회차마다 코어 폭주도와 변이율 변화를 기록하고, 출력이 위험선에 닿으면 즉시 자동 차폐 격벽을 닫는다.`,
      description: `고열 계열 S급 공백(LM-H-014) 안에 오랜 시간 고립되면서, 본래 지니고 있던 열 에너지 조작 능력이 공백의 법칙과 영구히 뒤섞여 버린 S급 변이 개체.\n\n기본적인 사고와 대화는 정상이며 격리 수칙에도 순순히 따르는 편이다. 다만 능력을 열거나 감정이 크게 흔들릴 때, 혹은 조율이 끊길 때마다 코어 폭주도가 가파르게 치솟는다.`,
      addendum: `[B5 관찰실 운용 메모]\n개체와 배정된 전담 가이드는 사고 전 공식 등록된 각인 파트너 관계임. 조율 과정에서 감정 유착이나 판단력 저하가 나타나지 않는지 감찰 기록에 빠짐없이 남길 것.`
    },
    {
      code: "LM-P-451",
      num: "451",
      category: "LM-P",
      categoryLabel: "환경형 고유체 · 열역학 붕괴",
      risk: "RESTRICTED",
      clearanceLabel: "DOC-04",
      title: "꺼지지 않는 잔열 지대",
      alias: "Thermal Inversion Ash-Field",
      department: "파장 분석실 B3 · 고열 단층 관측",
      image: "https://i.ibb.co/JRqJP3qd/from-Pix-AI-2089738223930334986-2.png",
      imageCaption: "FIELD-REC // LM-P-451 THERMAL INVERSION",
      metrics: [
        { label: "CLASS", value: "LM-P (ENV)" },
        { label: "TEMP DRIFT", value: "PERPETUAL" },
        { label: "ANOMALY", value: "INVERSE ASH" },
        { label: "STATUS", value: "OBSERVED" }
      ],
      summary: "불꽃 없이 대기 자체가 살아 있는 것을 익혀 버리며, 잿가루가 하늘로 거꾸로 솟는 열역학 변칙 지대.",
      protocols: `1. 이 현상이 확인된 공백에 들어갈 때는 일반 방호복 위에 열차폐 코팅 장비를 반드시 덧입는다.\n2. 발밑의 잿가루가 미세하게 떨리며 떠오르기 시작하면 10초 안에 잔열 파동이 덮친다. 즉시 두꺼운 잔해 뒤로 몸을 숨기고, 교신 장비가 과열되면 곧바로 철수한다.`,
      description: `고열 계열 S급 공백 안에서 확인된 환경형 고유체(LM-P). 열이 식어야 한다는 기본 법칙이 고장 나, 이미 모든 건물이 숯처럼 까맣게 타 버린 뒤에도 그 열기만 영원히 식지 않고 공간 전체를 맴돈다.\n\n몇 분 간격으로 공간이 거대한 폐처럼 숨을 들이마시듯 붉게 달아오르는데, 이때 바닥에 깔린 시뻘건 불티와 회색 재가 중력을 거슬러 찢어진 하늘로 수직으로 쏟아져 올라간다. 그을린 콘크리트 벽면 곳곳에는 오래전 열기에 통째로 증발해 버린 무언가의 시커먼 그림자 자국이 선명하게 찍혀 있다.`,
      addendum: `[B3 파장 분석 메모]\n타오르는 연료도, 불꽃도 없는데 열기만 무한히 되돌아오는 소각로 구조다. 별도 열 차단 없이 맨몸으로 버틸 수 있는 시간은 15분을 넘지 못한다.`
    },
    {
      code: "LM-B-209",
      num: "209",
      category: "LM-B",
      categoryLabel: "생태형 고유체 · 탄화 의태 포식자",
      risk: "CRITICAL",
      clearanceLabel: "DOC-04",
      title: "탄화 의태 포식자",
      alias: "Carbonized Rubble Mimic",
      department: "심층 격리동 B5 · 현장 표본 색인",
      image: "https://i.ibb.co/LdX5j0Qh/from-Pix-AI-2089738567674324910.png",
      imageCaption: "FIELD-OPTICAL // SPECIMEN LM-B-209",
      metrics: [
        { label: "CLASS", value: "LM-B (BIO)" },
        { label: "MIMICRY", value: "CHARRED RUBBLE" },
        { label: "TRIGGER", value: "PULSE / HEAT" },
        { label: "LETHALITY", value: "EXTREME" }
      ],
      summary: "평소엔 불에 탄 건물 잔해나 숯덩이처럼 굳어 있다가, 살아 있는 심장 소리가 들리면 껍질을 찢고 일어나는 포식자.",
      protocols: `1. 고열 공백 폐허를 수색할 때는 눈에 보이는 검은 건물 잔해나 탄화 기둥을 함부로 지나치지 말고, 반드시 파장 스캐너로 먼저 훑는다.\n2. 새까만 숯껍질 외피는 일반 총탄을 튕겨 낼 만큼 단단하다. 껍질이 갈라지며 안쪽의 붉은 노심이 드러나는 순간을 노려 고출력 이능으로 직접 부순다.`,
      description: `고열 공백의 폐허 환경에 맞춰 완벽하게 위장 진화한 비생물학적 포식자(LM-B). 움직이지 않을 때는 불에 타 무너진 콘크리트 벽체, 녹아내린 철골 기둥, 혹은 새까맣게 탄 숯덩이와 눈으로 전혀 구별되지 않는다.\n\n하지만 사정거리 안에 아직 타지 않은 인간의 맥박과 체온이 포착되는 순간, 마른 숯이 쩍 갈라지는 소리를 내며 기괴하게 꺾인 팔다리를 일으킨다. 눈도 입도 없는 새까만 껍질 틈새로 용광로처럼 시뻘건 속살이 펄떡이며 빛나고, 발이 닿는 아스팔트마다 열기에 녹아 붉은 균열을 남긴다.`,
      addendum: `[현장 작전부 경고]\n폐허 골목 전체가 이 개체들의 군집 위장 구역이었던 사례가 세 차례 보고되었다. '조용한 잔해 지대'일수록 가장 위험하므로 단독 수색을 엄격히 금지한다.`
    },
    {
      code: "LM-H-014",
      num: "014",
      category: "LM-H",
      categoryLabel: "S급 공백 붕괴 사변",
      risk: "RESTRICTED",
      clearanceLabel: "DOC-04",
      title: "S급 단층 급붕괴 구역",
      alias: "대외 발표명: 도심 외곽 대형 지반 침하",
      department: "작전 지휘부 · 봉쇄 종결 구역",
      metrics: [
        { label: "OCCURRED", value: "-2 YEARS" },
        { label: "GRADE", value: "S-CLASS" },
        { label: "LAW TYPE", value: "THERMAL" },
        { label: "STATUS", value: "SEALED" }
      ],
      summary: "2년 전 도심 외곽에서 급속 붕괴한 고열 계열 S급 공백. 외곽 봉쇄가 조기 집행되며 고립 인원이 발생했다.",
      protocols: `1. 구역 외곽은 대외 위장 공사로 영구 봉쇄했고, 인근 민간인 대상 인지 필터 증폭과 기억 소거를 마쳤다.\n2. 당시 작전 교신 원본과 세부 지휘 로그는 별도 암호화 디스크로 분리 보관한다.`,
      description: `기준 물리 법칙이 광범위하게 무너지며 형성된 고농도 S급 단층 공간.\n\n현장 진압 도중 단층 경계 장력이 급락하며 빠른 붕괴가 시작되었고, 외곽 물리 격벽이 예정보다 일찍 닫히면서 투입된 S급 에스퍼 1명이 안쪽에 홀로 고립되었다. 생존이 불가능하다는 표준 의학 소견에 따라 당시 공식 사망·종결 처리되었다.`,
      addendum: `[아카이브 색인 메모]\n당시 최종 교신 복구 디스크(REC-H014)는 04 기밀 문서 보관고 우측의 암호화 디스크 슬롯으로 분리 이관되어 있음.`
    },
    {
      code: "LM-E-001",
      num: "001",
      category: "LM-E",
      categoryLabel: "변이체 선례 · 손상 색인",
      risk: "ARCHIVED",
      clearanceLabel: "DOC-02",
      title: "1차 변이 개체 기록 [이관됨]",
      alias: "신원 말소 // ARCHIVE MIGRATED",
      department: "고보안 연구동 B4 (이관)",
      metrics: [
        { label: "PRECEDENT", value: "SEQ #01" },
        { label: "STATUS", value: "MIGRATED" },
        { label: "INTEGRITY", value: "26.4%" },
        { label: "CLEARANCE", value: "DOC-02" }
      ],
      summary: "LM-E 분류에 처음으로 올라온 변이 개체 선례의 잔존 색인. 원본은 2등급 서버로 이관되었다.",
      protocols: `1. 본 문서의 원본 생체 기록과 최종 처분 내역은 2등급 이상 인가 단말에서만 열람할 수 있다.`,
      description: `침식 한계를 넘긴 에스퍼가 죽지 않고 영구 코어 변이를 일으킨 최초의 기록.\n\n현재 미러 노드에는 개체 번호와 이관 부서 외에 상세 관찰 기록이 남아 있지 않다.`,
      addendum: `[색인 단편]\n> FILE_ID: LM-E-001 // STATUS: ~~CLOSED~~\n> NOTE: 원본 파일은 2등급 기밀 서버로 이관 완료.`
    },
    {
      code: "LM-E-002",
      num: "002",
      category: "LM-E",
      categoryLabel: "변이체 선례 · 손상 색인",
      risk: "ARCHIVED",
      clearanceLabel: "DOC-02",
      title: "2차 변이 개체 기록 [이관됨]",
      alias: "신원 말소 // ARCHIVE MIGRATED",
      department: "고보안 연구동 B4 (이관)",
      metrics: [
        { label: "PRECEDENT", value: "SEQ #02" },
        { label: "STATUS", value: "MIGRATED" },
        { label: "INTEGRITY", value: "38.1%" },
        { label: "CLEARANCE", value: "DOC-02" }
      ],
      summary: "두 번째로 기록된 변이 개체 선례의 잔존 색인. 상세 본문은 상위 서버로 분리 보관되었다.",
      protocols: `1. 본 기록과 연관된 담당 인원과 계측 데이터는 비공개 보관한다.`,
      description: `LM-E-001 이후 두 번째로 등재된 변이 개체 색인.\n\n세부 관측 일지와 최종 이관 결과는 상위 보안 서버로 옮겨져 현재 단말에서는 확인할 수 없다.`,
      addendum: `[색인 단편]\n> FILE_ID: LM-E-002 // STATUS: ~~ARCHIVED~~\n> NOTE: 원본 파일은 2등급 기밀 서버로 이관 완료.`
    }
  ],

  // 6. 페이지 04: 기밀 문서 (진짜 내부 서류 어투 + 3·2등급 복호화 전 최종 경고 팝업)
  classifiedDocs: [
    {
      docId: "DOC-05",
      docNo: "LIM-DIR-0512",
      level: "LEVEL 05",
      tag: "PUBLIC COVER",
      sealedTitle: "대외 위장 운영 및 민간 은폐 지침",
      dept: "대외보안국 → 지상 사옥 관리팀",
      stamp: "INTERNAL",
      access: "CLICK_OPEN",
      body: `1. 기관의 대외 명칭은 「리메스 바이오·에너지」로 통일하며, 외부 공시와 홍보물은 친환경 에너지·첨단 바이오 기업 규격을 따른다.\n\n2. 도심에서 공백 때문에 생긴 시설 파손과 교통 통제는 지반 침하, 배관 파열, 설비 결함 같은 일반 재해로 즉시 보도 자료를 낸다.\n\n3. 인지 필터 범위를 벗어난 목격자가 나오면 현장 수습반이 2시간 안에 경량 기억 소거를 마치고 결과 보고서를 올린다.`
    },
    {
      docId: "DOC-04",
      docNo: "LIM-SOP-0408",
      level: "LEVEL 04",
      tag: "STANDARD OPS",
      sealedTitle: "현장 공백 봉쇄 및 표준 격리 수칙",
      dept: "중앙작전사령부 → B1~B5 배속 인원",
      stamp: "RESTRICTED",
      access: "CLICK_OPEN",
      body: `1. 새 공백(LM-H)이 탐지되면 즉시 반경 500m 외곽을 통제하고, 등급에 맞는 에스퍼·가이드 페어를 투입한다.\n\n2. 작전에서 돌아온 인원은 B1 검문소에서 침식 수치를 측정하며, 기준치를 넘기면 B2 의무실로 옮겨 상태에 맞는 단계별 조율을 진행한다.\n\n3. 공식 각인이 생긴 페어는 24시간 안에 감찰국에 등록해야 하며, 정해진 주기에 따라 정기 감찰과 심리 심사를 받는다.\n\n4. 현장에서 확보한 활성 변칙 개체는 B5 제1구역에 분리 수용하며, 모든 내부 접촉은 관찰실 실시간 감시 아래 진행한다.`
    },
    {
      docId: "DOC-03",
      docNo: "LIM-ORD-0304",
      level: "LEVEL 03",
      tag: "ENCRYPTED // CORE",
      sealedTitle: "암호화 훈령 [03-04]",
      revealedTitle: "휴면 변이 코어 회수 및 전용 훈령",
      dept: "중앙이사회 → B4 연구동 · B5 격리총괄",
      stamp: "TOP SECRET",
      access: "MANUAL",
      advisory: "이 문건에는 현장 작전(05 작전 로그)을 진행하며 직접 마주하게 될 핵심 진실이 담겨 있습니다.\n아직 작전을 겪지 않으셨다면, 먼저 05 작전 로그의 현장을 경험한 뒤 열어 보시길 권고합니다.",
      warning: "3등급 문건 무단 열람 시 행정 심의 및 기억 소거 처분 대상이 됩니다.",
      body: `1. S급 이상 비가역 변이체(LM-E)에 대해 현장 인원에게 전달하는 「휴면 유도 후 종결」 절차의 실제 목적은 소멸이 아닌 변이 코어의 온전한 적출과 회수다.\n\n2. 격리동 전담 조율을 통해 개체의 코어 폭주도가 0% 휴면 상태에 도달하는 즉시, 관리 권한을 B5 격리동에서 B4 고보안연구동 특수공정팀으로 넘긴다.\n\n3. 적출을 마친 변이 코어는 손실 없이 차폐 캡슐에 봉인해, 고위 고유체(LM-S)에 맞서는 최상위 방어막과 초고밀도 동력원으로 전용한다.`
    },
    {
      docId: "DOC-02",
      docNo: "LIM-EYE-0201",
      level: "LEVEL 02",
      tag: "EYES ONLY",
      sealedTitle: "극비 의결서 [02-01]",
      revealedTitle: "고출력 변이체 확보를 위한 통제 고립 승인안",
      dept: "특수전략위원회 → LV.02 인가자 전용",
      stamp: "EYES ONLY",
      access: "MANUAL",
      advisory: "이 문건에는 2년 전 사건의 근간을 뒤흔드는 최상위 극비가 기록되어 있습니다.\n05 작전 로그를 아직 플레이하지 않으셨다면, 현장에서 직접 단서를 쫓은 뒤 복호화하시길 강하게 권고합니다.",
      warning: "강제 복호화 실행 시 감찰국 역추적 패킷이 활성화됩니다.",
      body: `1. 자연 발생 확률이 극히 낮은 S급 변이 코어를 확보하고 통제선을 벗어난 고위험 인력을 처리하기 위해, 「통제 고립 유도안」을 정식 승인한다.\n\n2. 대상 에스퍼의 능력 속성과 맞아떨어지는 이질 법칙의 S급 공백이 열리면, 지휘 라인은 외곽 격벽 조기 폐쇄와 통신 차단을 통해 대상의 단독 고립을 집행할 수 있다.\n\n3. 이 의결에 따라 이관된 선례(LM-E-001, LM-E-002)의 전체 임상 기록은 B4 비공개 서버에 영구 보관한다.`
    },
    {
      docId: "DOC-01",
      docNo: "LIM-01-XXXX",
      level: "LEVEL 01",
      tag: "DENIED",
      sealedTitle: "[ 열람 불가 ]",
      dept: "권한 없음",
      stamp: "LOCKED",
      access: "SECRET",
      errorCode: "ERR_0x01_DENIED"
    },
    {
      docId: "DOC-00",
      docNo: "LIM-00-XXXX",
      level: "LEVEL 00",
      tag: "DENIED",
      sealedTitle: "[ 열람 불가 ]",
      dept: "권한 없음",
      stamp: "LOCKED",
      access: "SECRET",
      errorCode: "ERR_0x00_DENIED"
    }
  ],

  // 7. 최후 교신 복구본 (3.5인치 마그네틱 디스크)
  disks: [
    {
      id: "REC-H014",
      pin: "0014",
      hint: "관련 공백 사변(LM-H) 식별 번호 4자리",
      advisory: "본 디스크에는 2년 전 사변의 결정적인 내막이 담겨 있습니다. 05 작전 로그를 먼저 체험한 뒤 열람하시길 권고합니다.",
      title: "LM-H-014 최후 교신 복구본",
      meta: "3.5 INCH MAGNETIC DISK // 1.44 MB // AUDIO CORRUPTED",
      duration: 35.0,
      lines: [
        { time: 0.2,  tc: "00:00.2", speaker: "SYSTEM",  role: "sys",  cue: "static",   text: "DISK REC-H014 // 오디오 트랙 손상 — 신호 파형 및 텍스트 로그 복구 시작." },
        { time: 2.6,  tc: "00:02.6", speaker: "UNIT-S1", role: "unit", cue: "roger",    text: "본부, 응답하라. 단층 경계 장력이 급락했다. 예정 봉쇄 시각보다 빠르다." },
        { time: 6.4,  tc: "00:06.4", speaker: "HQ-OPS",  role: "hq",   cue: "static",   text: "[수신 감도 불량 — 응답 지연 04.2초]" },
        { time: 9.8,  tc: "00:09.8", speaker: "SYSTEM",  role: "sys",  cue: "alarm",    text: "경고. 구역 외곽 물리 격벽 강제 폐쇄 15초 전." },
        { time: 13.2, tc: "00:13.2", speaker: "UNIT-S1", role: "unit", cue: "roger",    text: "탈출구가 닫히고 있다. 본부, 수동 개방 코드 내려." },
        { time: 17.0, tc: "00:17.0", speaker: "HQ-OPS",  role: "hq",   cue: "roger",    text: "현재 구역 내 침식 농도 임계치 초과. 상부 지침에 따라 외곽 봉쇄를 유지한다." },
        { time: 21.2, tc: "00:21.2", speaker: "UNIT-S1", role: "unit", cue: "static",   text: "……파트너는 방금 경계선 밖으로 넘겼다. 문 열어." },
        { time: 25.0, tc: "00:25.0", speaker: "HQ-OPS",  role: "hq",   cue: "cutoff",   text: "[송신 채널 차단됨 — NO CARRIER]" },
        { time: 28.4, tc: "00:28.4", speaker: "SYSTEM",  role: "sys",  cue: "alarm",    text: "격벽 폐쇄 완료. 잔류 인원 01. 침식 부하 98.4% — 임계 한계 초과." },
        { time: 31.8, tc: "00:31.8", speaker: "UNIT-S1", role: "unit", cue: "static",   text: "……본부?" },
        { time: 34.2, tc: "00:34.2", speaker: "SYSTEM",  role: "sys",  cue: "flatline", text: "[SIGNAL LOST // 기록 종료 — 상위 서버 자동 이관]" }
      ]
    }
  ],

  // 8. 페이지 05: 작전 로그 채널 (주파수·통신 채널 데크 UI용 메타 추가)
  dispatches: [
    {
      channel: "CH-01",
      freq: "148.42 MHz",
      code: "OP-003",
      sector: "SECTOR B5 // CELL 04",
      encryption: "AES-LIMES // LIVE",
      title: "LM-E-003 전담 조율 임무 채널",
      desc: "자진 격리를 요청한 S급 변이 개체 LM-E-003의 코어 안정화 과정을 기록하는 실시간 작전 채널.",
      url: "" // 나중에 봇 링크를 "" 안에 입력
    }
  ],

  // 9. [확장용] 나만의 새 메뉴 페이지 슬롯
  customPages: []
};