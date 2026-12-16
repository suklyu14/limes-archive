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
    version: "KERNEL 6.02-ARCHIVE",
    gateLine: "비인가 미러 노드로 접속됨. 모든 열람 및 복호화 이력은 감찰 서버에 기록될 수 있습니다.",
    serverPreamble: "일상 세계의 고유 물리 법칙이 찢어져 이질 법칙이 지배하는 단층 공간 「공백(Hollow)」을 봉쇄하고, 관련 개체와 인력을 통제하는 초국가적 기관 LIMES의 내부 기록 서버입니다. 대외적으로는 바이오·에너지 복합 기업으로 위장 운영됩니다.",
    ticker: [
      "LIMES INTERNAL NETWORK // UNSANCTIONED MIRROR",
      "COGNITIVE FILTER STATUS: NOMINAL",
      "FACILITY SCHEMATIC: 1F+ TO B7 INDEXED",
      "DOC-03 / DOC-02: RESTRICTED DIRECTIVES",
      "DISK REC-H014: PIN ENCRYPTED",
      "DOC-01 / DOC-00: ACCESS DENIED"
    ],
    notice: "LIMES INTERNAL TERMINAL // 본 단말의 기록은 대외 유출이 금지되어 있으며, 3등급 이상 문건에 대한 비인가 접근 시 행정 심의 대상이 됩니다."
  },

  // 2. 페이지 01: 시설 구획 (객관적 재단 시설 기능만 간결하게 서술)
  facilities: [
    {
      floor: "1F+",
      depth: "+180M",
      zone: "COVER TOWER",
      clearance: "DOC-05",
      blueprint: "tower",
      name: "지상 위장 본부 (42F 타워)",
      summary: "대외적으로 바이오·에너지 복합 기업 사옥으로 운영되는 지상 42층 규모 본부 건물.",
      details: [
        "1~5층은 대외 홍보관 및 로비, 6~42층은 일반 행정·홍보·대외 사업 부서가 상주한다.",
        "지하 직통 보안 승강기는 생체 인식 및 4등급 이상 식별 카드 소지자만 호출할 수 있으며 민간 동선과 완전 분리된다."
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
      summary: "지하 시설의 주 관문이자 공백 발생 관제 및 현장 작전 지휘 구역.",
      details: [
        "출입 인원 전원은 검문소 통과 시 파장 스캔 및 침식 부하 자동 계측을 거친다.",
        "신규 공백(LM-H) 탐지 관제, 현장 에스퍼·가이드 투입 배치 및 귀환 보고를 총괄한다."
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
      summary: "내부 감찰국 행정 구획과 현장 인원 전담 회복·검진 의무 시설.",
      details: [
        "감찰동: 등록 인원 정기 감찰, 내부 보안 규정 위반 조사 및 행정 심의 접수를 담당한다.",
        "특수 의무실: 작전 복귀 인원의 침식 부하 계측, 신경 안정 처치 및 정기 신체·정신 검진을 수행한다."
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
      summary: "공백에서 회수한 비활성 부산물과 이질 파장 데이터를 분석·보관하는 구역.",
      details: [
        "안정화 공정을 거친 일부 부산물은 지상 위장 기업의 에너지·소재 사업 라인으로 이관된다.",
        "고농도 변칙 시료는 이중 합금 차폐벽과 인지 필터 차단막이 적용된 전용 보관고에 밀봉한다."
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
      summary: "변칙 현상 차폐 설비, 인지 필터 증폭 기술 및 상위 기밀 연구를 수행하는 통제층.",
      details: [
        "4등급 이하 일반 현장 인원의 무단 출입이 엄격히 통제된다.",
        "고밀도 파장 계측 설비와 비공개 연구 구획이 배치되어 있으며, 세부 실험 로그는 별도 서버로 분리 관리된다."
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
      summary: "활성 상태의 고위험 변칙 개체를 개별 차폐 셀에 수용하고 상시 관찰하는 구역.",
      details: [
        "현장에서 포획·이송된 활성 고유체 표본(LM-B, LM-P) 및 예외적 고위험 변이 개체를 분리 수용한다.",
        "모든 격리 셀에는 강화 차폐 유리와 독립 관찰실이 병설되어 실시간 수치 계측이 이루어진다."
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
      summary: "장기 봉쇄가 필요한 비활성·휴면 대상 및 대형 차폐 설비가 배치된 보안 구역.",
      details: [
        "상시 인력 출입이 제한되며 무인 자동화 센서와 이중 비상 격벽으로 통제된다.",
        "세부 수용 목록과 설비 구조도는 현재 단말 권한으로 조회할 수 없다."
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
      summary: "접근 권한 부족으로 구역 정보를 조회할 수 없습니다.",
      details: [],
      locked: true
    }
  ],

  // 3. 페이지 02: 분류 · 규약 (시약 캡슐형 초슬림 색인 / 공명 과부하 삭제 / 객관적 서술)
  protocols: [
    {
      code: "TAX-01",
      en: "HOLLOW",
      ko: "공백",
      unit: "CLASS // H",
      color: "#09D8C7",
      summary: "고유 물리 법칙이 붕괴되어 이질 법칙이 지배하는 단층 공간.",
      body: `일상 세계의 물리 규격이 찢어져 이질 법칙이 적용되는 단층 공간.\n\n내부에서는 기존 계측 장비가 정상 작동하지 않으며, 경계 외곽으로 침식 파장과 자연적 인지 왜곡 현상이 방사된다.`
    },
    {
      code: "TAX-02",
      en: "ESPER",
      ko: "에스퍼",
      unit: "CLASS // E",
      color: "#35C2FF",
      summary: "이질 법칙에 적응해 이능을 행사하는 인간 개체.",
      body: `공백의 이질 법칙에 적응해 이능력을 다루는 인간 분류.\n\n능력 사용 시 체내에 가역적인 침식 부하가 누적되며, 표준 조율 처치를 통해 정상 수치로 회복한다.`
    },
    {
      code: "TAX-03",
      en: "GUIDE",
      ko: "가이드",
      unit: "CLASS // G",
      color: "#22E5A8",
      summary: "변칙 파장을 기준 규격으로 환원하는 조율 인자 보유자.",
      body: `뒤틀린 이질 파장과 생체 항상성을 원래 규격으로 되돌리는 조율 인자 보유자.\n\n일정 한계까지 침식을 완충하는 생체 필터 역할을 수행하나, 허용 용량을 초과해 노출될 경우 신경 과부하 및 역침식이 발생한다.`
    },
    {
      code: "TAX-04",
      en: "MUTANT",
      ko: "변이체",
      unit: "CLASS // LM-E",
      color: "#BD0927",
      summary: "침식 임계치 초과 후 코어가 비가역적으로 변질된 예외 개체.",
      body: `침식 한계에서 극소수 확률로 생존해 코어가 영구 변질된 비가역 개체.\n\n원상 회복이 불가능하므로 치료가 아닌 출력 안정화 및 격리 관리 대상으로 분류된다. 출력 행사 시 변이율이 비가역적으로 누적된다.`
    },
    {
      code: "TAX-05",
      en: "NATIVE",
      ko: "공백 고유체",
      unit: "LM-P · LM-B",
      color: "#D97736",
      summary: "공백 내부에서 자생하는 비인간 환경형·생태형 변칙체.",
      body: `공백 내부의 이질 법칙 속에서 자생한 비인간 변칙체 분류.\n\n자아 없는 공간·물리 현상(LM-P 환경형)과 공백 환경에 적응해 진화한 비생물학적 포식자(LM-B 생태형)로 세분된다.`
    },
    {
      code: "TAX-06",
      en: "SOVEREIGN",
      ko: "고위 고유체",
      unit: "CLASS // LM-S",
      color: "#8E44AD",
      summary: "표준 규격을 벗어나는 최상위 미확인 변칙 분류.",
      body: `일반 환경형·생태형 규격에 속하지 않는 최상위 변칙 지성체 분류.\n\n현재 단말 권한에서는 분류 코드 외 세부 관측 기록 및 대응 지침이 비공개 처리되어 있다.`
    },
    {
      code: "CAL-01",
      en: "STAGE 01",
      ko: "표면 조율",
      unit: "PROTOCOL // 1",
      color: "#6EE7DF",
      summary: "일상적 피부 접촉을 통한 표준 침식 부하 해소 절차.",
      body: `손이나 팔 등 가벼운 피부 접촉으로 조율 인자를 전달하는 기본 처치.\n\n일반 현장 에스퍼의 누적 침식 부하를 정상 범위로 환원하는 데 적용된다.`
    },
    {
      code: "CAL-02",
      en: "STAGE 02",
      ko: "점막 동조",
      unit: "PROTOCOL // 2",
      color: "#7F8CD4",
      summary: "밀착 접촉으로 조율 효율을 높이는 중급 제어 절차.",
      body: `점막과 체온 접촉을 통해 조율 전달 효율을 끌어올리는 중급 처치.\n\n고출력 개체의 급성 침식 부하 또는 불안정 코어를 제어할 때 의학적 판단 하에 적용된다.`
    },
    {
      code: "CAL-03",
      en: "STAGE 03",
      ko: "심층 결합",
      unit: "PROTOCOL // 3",
      color: "#E03A58",
      summary: "신경계 전면 동조를 통한 최대 효율 안정화 절차.",
      body: `신경계와 체액을 전면 동조해 완충 효율을 극대화하는 최상위 조율 절차.\n\n임계 상태에 근접한 고위험 개체의 긴급 안정화가 요구될 때 적용된다.`
    },
    {
      code: "DIR-01",
      en: "IMPRINT",
      ko: "공식 각인",
      unit: "POLICY // REG",
      color: "#B664A8",
      summary: "이능 파장이 신경에 영구 결속되는 현상 및 등록 의무 규정.",
      body: `에스퍼의 이능 파장이 가이드의 신경계에 영구 각인되는 현상으로, 일방적 성립도 가능하다.\n\n각인 개체는 타인 조율에 강한 거부 반응을 일으키므로 성립 즉시 재단 공식 등록 및 정기 감찰 대상으로 편입된다.`
    },
    {
      code: "DIR-02",
      en: "AMNESTIC",
      ko: "인지필터 · 소거",
      unit: "POLICY // SEC",
      color: "#6C899E",
      summary: "대외 은폐 및 내부 중대 보안 위반 시 집행되는 기억 통제 규정.",
      body: `공백 파장의 자연적 인지 왜곡과 기억 소거제를 병행해 민간 대외 은폐를 유지한다.\n\n내부 인원이 3등급 이상 기밀에 비인가 접근하거나 임무 부적합 판정을 받을 경우에도 행정 심의를 거쳐 집행된다.`
    }
  ],

  // 4. 페이지 03: 개체 기록 카테고리 메타
  entityCategories: [
    { id: "ALL", label: "ALL", sub: "전체" },
    { id: "LM-H", label: "LM-H", sub: "공백", emptyTitle: "NO RECORD // LM-H", emptyMsg: "열람 가능한 공백 기록이 없습니다." },
    { id: "LM-E", label: "LM-E", sub: "변이체", emptyTitle: "NO RECORD // LM-E", emptyMsg: "열람 가능한 변이체 기록이 없습니다." },
    { id: "LM-P", label: "LM-P", sub: "환경형", emptyTitle: "NO RECORD // LM-P", emptyMsg: "열람 가능한 환경형 기록이 없습니다." },
    { id: "LM-B", label: "LM-B", sub: "생태형", emptyTitle: "NO RECORD // LM-B", emptyMsg: "열람 가능한 생태형 기록이 없습니다." },
    { id: "LM-S", label: "LM-S", sub: "고위 고유체", emptyTitle: "RESTRICTED // LM-S", emptyMsg: "권한 부족으로 해당 분류의 기록을 조회할 수 없습니다." }
  ],

  // 5. 개체 기록 (검열 바 전면 삭제 / 건조하고 객관적인 재단 기록체 / LM-P-001, LM-B-001 추가)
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
      summary: "2년 전 S급 공백 붕괴 사고(LM-H-014) 당시 실종·사망 처리되었던 구 S급 에스퍼. 비가역적 코어 변이 상태로 생환해 자진 격리를 요청하였으며 현재 B5-04 셀에 수용 중이다.",
      protocols: `1. 개체는 심층 격리동 B5-04 단독 차폐 셀에 수용하며, 담당 감찰관 문현서의 실시간 모니터링 하에 운용한다.\n2. 공식 각인 개체 특성상 타인 조율에 대한 강한 거부 반응이 확인되어, 등록된 각인 파트너에 한해 2~3단계 조율 출입을 인가한다.\n3. 매 회차 코어 폭주도 및 비가역 변이율 변동 추이를 계측하며, 출력 임계치 근접 시 즉시 자동 차폐 격벽을 가동한다.`,
      description: `고농도 열역학 변칙 공백(LM-H-014) 내부에 장기간 고립된 이후, 기존 열 에너지 조작 능력이 공백의 이질 법칙과 비가역적으로 융합된 것으로 추정되는 S급 변이 개체.\n\n기본적인 인지 기능과 의사소통 능력은 정상 범위를 유지하고 있으며 격리 시설 내 물리적 협조도는 높은 편이다. 능력 개방, 급격한 감정 변동, 조율 공백이 길어질 경우 코어 폭주도가 급상승하는 양상을 보인다.`,
      addendum: `[B5 관찰실 운용 메모]\n개체와 배정된 전담 가이드는 사고 이전 공식 등록된 각인 파트너 관계임. 조율 회차 누적에 따른 사적 감정 유착 및 임무 판단 저하 징후 여부를 감찰 기록에 지속 병기할 것.`
    },
    {
      code: "LM-P-001",
      num: "001",
      category: "LM-P",
      categoryLabel: "환경형 고유체 · 열역학 변칙",
      risk: "RESTRICTED",
      clearanceLabel: "DOC-04",
      title: "잔열 역류 현상",
      alias: "Thermal Inversion Ash-Field",
      department: "파장 분석실 B3 · 고열 단층 관측",
      image: "https://i.ibb.co/JRqJP3qd/from-Pix-AI-2089738223930334986-2.png",
      imageCaption: "REC-FIELD // THERMAL INVERSION CAPTURE",
      metrics: [
        { label: "CLASS", value: "LM-P (ENV)" },
        { label: "HABITAT", value: "S-CLASS HOLLOW" },
        { label: "LAW DRIFT", value: "THERMAL / GRAV" },
        { label: "STATUS", value: "OBSERVED" }
      ],
      summary: "고열 계열 S급 공백 내부에서 관측되는 비지성 환경 변칙 현상. 화염 없이 대기 열기만 영구 유지되며, 주기적으로 재와 불티가 중력을 거슬러 수직 상승한다.",
      protocols: `1. 해당 현상이 관측된 공백 구역 진입 시 표준 내열 방호복 외 별도 열차폐 코팅 장비 착용을 의무화한다.\n2. 대기 발열 주기가 감지되는 즉시 현장 인원은 잔해 차폐 구역으로 대피하며, 장기 노출 시 즉각 철수한다.`,
      description: `고농도 열역학 단층 공간에서 자생하는 환경형 고유체(LM-P). 열 평형이 붕괴되어 공간 내부의 탄화된 잔해와 대기가 식지 않고 일정 주기로 팽창·발열을 반복한다.\n\n발열 정점 구간에서는 바닥의 잿가루와 적색 불티가 하늘의 공간 균열을 향해 거꾸로 솟구치는 중력 역전이 동반되며, 구조물 벽면에 고열 증발로 인한 영구 잔상 자국이 형성된다.`,
      addendum: `[B3 파장 분석 소견]\n실제 연소 반응 없이 열 에너지만 무한 순환하는 구조로 확인됨. 발생 원인은 기준 물리 법칙으로 해석 불가.`
    },
    {
      code: "LM-B-001",
      num: "001",
      category: "LM-B",
      categoryLabel: "생태형 고유체 · 탄화 포식자",
      risk: "CRITICAL",
      clearanceLabel: "DOC-04",
      title: "탄화 포식 개체",
      alias: "Carbonized Husk Predator",
      department: "심층 격리동 B5 · 현장 표본 색인",
      image: "https://i.ibb.co/LdX5j0Qh/from-Pix-AI-2089738567674324910.png",
      imageCaption: "FIELD-OPTICAL // SPECIMEN LM-B-001",
      metrics: [
        { label: "CLASS", value: "LM-B (BIO)" },
        { label: "SENSING", value: "PULSE / HEAT" },
        { label: "LETHALITY", value: "HIGH" },
        { label: "STATUS", value: "FIELD ACTIVE" }
      ],
      summary: "고열 계열 공백 폐허에 적응한 비생물학적 포식 개체. 휴면 시 탄화된 잔해와 구분이 불가능하나, 정상 생체 파장을 감지하면 즉시 활성화되어 추적한다.",
      protocols: `1. 고열 공백 내부 수색 시 탄화된 구조물 및 잔해 군집에 대한 사전 열화상·파장 스캔을 필수 집행한다.\n2. 개체 외피의 탄화층은 재래식 탄두에 높은 내성을 보이므로, 고출력 이능 타격으로 내부 적색 노심을 직접 파쇄한다.`,
      description: `탄화 폐허 환경에 맞춰 진화한 비생물학적 생태형 고유체(LM-B). 외형은 불에 타 굳은 숯껍질과 뒤틀린 골격이 결합된 형태이며 시각·발성 기관이 확인되지 않는다.\n\n주변에서 침식되지 않은 정상 생체 맥박이나 체온을 감지하면 외피 균열 사이로 백열·적색의 고온 내부 조직을 드러내며 기동한다. 접촉한 지면은 고열로 즉시 용융된다.`,
      addendum: `[현장 작전부 보고]\n다수 개체가 잔해 지대에 군집 위장하는 사례가 반복 보고됨. 단독 수색 금지.`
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
      summary: "2년 전 도심 외곽에서 발생해 예기치 못한 급속 붕괴를 일으킨 고열 계열 S급 공백 기록. 진압 작전 도중 외곽 봉쇄가 조기 집행되며 내부 고립 인원이 발생했다.",
      protocols: `1. 구역 외곽은 대외 위장 공사로 영구 봉쇄되었으며 인근 민간인 대상 인지 필터 증폭 및 기억 소거가 완료되었다.\n2. 사변 당시 작전 교신 원본 및 세부 지휘 로그는 별도 암호화 매체로 분리 보관한다.`,
      description: `기준 물리 법칙이 광범위하게 파손되며 형성된 고농도 S급 단층 공간.\n\n현장 진압 도중 단층 경계 장력이 급락하며 급속 붕괴가 진행되었고, 외곽 물리 격벽이 조기 폐쇄되면서 투입된 S급 에스퍼 1인이 내부에 단독 고립되었다. 고농도 침식 환경의 생존 불가 소견에 따라 당시 공식 사망·종결 처리되었다.`,
      addendum: `[아카이브 색인 메모]\n당시 최종 교신 복구 디스크(REC-H014)는 04 기밀 문서 보관고의 암호화 매체 슬롯으로 분리 이관되어 있음.`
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
      summary: "LM-E 분류 체계에 최초로 등재된 변이 개체 선례의 잔존 색인. 본문 데이터는 2등급 서버로 이관되어 식별 헤더만 조회된다.",
      protocols: `1. 본 문서의 원본 생체 기록 및 최종 처분 내역은 2등급 이상 인가 단말에서만 조회 가능하다.`,
      description: `침식 임계치를 넘긴 에스퍼가 사망하지 않고 비가역적 코어 변이를 일으킨 최초 관측 사례.\n\n현재 미러 노드에는 식별 코드와 이관 부서 외 상세 임상 기록이 남아 있지 않다.`,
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
      summary: "두 번째로 등재되었던 변이 개체 선례의 잔존 색인. 임상 본문과 처분 기록이 상위 서버로 이관되어 헤더 정보만 확인된다.",
      protocols: `1. 본 기록과 연관된 담당 인원 및 계측 데이터는 비공개 보관한다.`,
      description: `LM-E-001 이후 두 번째로 등재된 변이 개체 색인.\n\n세부 관측 일지와 최종 이관 결과는 상위 보안 서버에 분리 보관되어 현재 단말에서는 조회가 제한된다.`,
      addendum: `[색인 단편]\n> FILE_ID: LM-E-002 // STATUS: ~~ARCHIVED~~\n> NOTE: 원본 파일은 2등급 기밀 서버로 이관 완료.`
    }
  ],

  // 6. 페이지 04: 기밀 문서 (실제 내부 공문·훈령 문체 / DOC-03·02 작전 선행 권장 안내 포함)
  classifiedDocs: [
    {
      docId: "DOC-05",
      level: "LEVEL 05",
      tag: "DIRECTIVE // PUBLIC",
      sealedTitle: "[지침 제05-12호] 대외 위장 운영 및 민간 은폐 규정",
      target: "대외 행정부 · 지상 사옥 관리팀",
      access: "CLICK_OPEN",
      body: `[발신: 대외보안국 / 수신: 지상 위장 사옥 행정 라인]\n\n1. 기관의 대외 공식 명칭은 「리메스 바이오·에너지」로 일원화하며, 모든 외부 홍보물과 공시는 친환경 에너지 및 첨단 바이오 연구 법인 규격을 따른다.\n2. 도심 권역 내 공백 발생으로 인한 물리적 파손 및 교통 통제는 지반 침하, 배관 파열, 노후 설비 결함 등 표준 재해 사유로 즉시 보도 자료를 배포한다.\n3. 인지 필터 범위를 이탈한 목격자 발생 시 현장 수습반은 2시간 이내에 경량 기억 소거 처리를 완료하고 사후 보고서를 제출한다.`
    },
    {
      docId: "DOC-04",
      level: "LEVEL 04",
      tag: "SOP // STANDARD OPS",
      sealedTitle: "[교범 제04-08호] 현장 공백 봉쇄 및 표준 격리 수칙",
      target: "작전 지휘부 · 현장 에스퍼/가이드 · 감찰국",
      access: "CLICK_OPEN",
      body: `[발신: 중앙작전사령부 / 수신: B1~B5 배속 인원 전원]\n\n1. 신규 공백(LM-H) 탐지 즉시 반경 500m 외곽 통제선을 구축하고, 파장 등급에 상응하는 에스퍼·가이드 페어를 투입한다.\n2. 현장 귀환 인원은 B1 검문소에서 침식 부하를 의무 계측하며, 기준치 초과 시 B2 의무실로 즉시 이송해 단계별 조율 처치를 집행한다.\n3. 공식 각인이 성립된 페어는 24시간 내 감찰국에 등록하여야 하며, 지정된 주기에 따라 정기 감찰 및 심리 적합성 심사를 수검한다.\n4. 포획·회수된 활성 변칙 개체는 B5 제1구역에 분리 수용하며, 모든 내부 접촉 절차는 관찰실 실시간 계측 하에 진행한다.`
    },
    {
      docId: "DOC-03",
      level: "LEVEL 03",
      tag: "ENCRYPTED // DIRECTIVE",
      sealedTitle: "[ 암호화됨 — 3등급 내부 훈령 ]",
      revealedTitle: "[훈령 제03-04호] 휴면 변이 코어 회수 및 전용 지침",
      target: "특수연구동 책임자 · 심층격리총괄",
      access: "MANUAL",
      advisory: "본 문건에는 현장 작전(05 작전 로그) 진행 중 직접 마주하게 될 핵심 진실이 기록되어 있습니다. 아직 작전을 경험하지 않으셨다면, 먼저 05 작전 로그의 현장을 직접 거친 뒤 복호화하시는 것을 권장합니다.",
      warning: "보안 훈령: 3등급 문건 비인가 열람 시 행정 심의 및 기억 소거 처분 대상이 됩니다.",
      body: `[발신: 중앙이사회 / 수신: B4 고보안연구동 · B5 격리총괄]\n\n1. S급 이상 비가역 변이체(LM-E)에 대해 현장 인원에게 하달되는 「휴면 유도 후 종결」 절차의 실제 이관 목적은 변이 코어의 온전한 회수 및 적출로 규정한다.\n2. 격리동 전담 조율을 통해 개체의 코어 폭주도가 0% 휴면 상태에 도달하는 즉시, 관할권을 B5 격리동에서 B4 고보안연구동 특수공정팀으로 이관한다.\n3. 적출 완료된 변이 코어는 손실 없이 차폐 캡슐에 봉입하여, 고위 고유체(LM-S) 대응용 방어막 및 기관 최상위 초고밀도 동력원으로 전용한다.`
    },
    {
      docId: "DOC-02",
      level: "LEVEL 02",
      tag: "ENCRYPTED // EYES ONLY",
      sealedTitle: "[ 암호화됨 — 2등급 극비 의결서 ]",
      revealedTitle: "[극비 제02-01호] 고출력 변이체 확보를 위한 통제 고립 승인안",
      target: "최상위 이사회 · 특수전략라인",
      access: "MANUAL",
      advisory: "본 문건에는 작전의 근간을 뒤흔드는 최상위 기밀이 포함되어 있습니다. 05 작전 로그를 아직 플레이하지 않으셨다면, 현장에서 단서를 직접 추적한 뒤 열람하시길 권고합니다.",
      warning: "최상위 보안 경고: 강제 복호화 실행 시 감찰국 역추적 패킷이 활성화됩니다.",
      body: `[발신: 특수전략위원회 / 수신: 인가 코드 LV.02 이상]\n\n1. 자연 발생 확률이 극히 희박한 S급 변이 코어의 안정적 수급과 통제 이탈 우려가 높은 고위험 인력의 처리를 병행하기 위해, 「통제 고립 유도안」을 정식 승인한다.\n2. 대상 에스퍼의 이능 속성과 상응하는 이질 법칙을 지닌 S급 공백 발생 시, 현장 지휘 라인은 외곽 격벽 조기 폐쇄 및 통신 차단을 통해 대상의 단독 고립을 집행할 수 있다.\n3. 본 의결서에 근거해 이관된 선례 데이터(LM-E-001, LM-E-002)의 전체 임상 기록은 B4 비공개 서버에 영구 보관한다.`
    },
    {
      docId: "DOC-01",
      level: "LEVEL 01",
      tag: "LOCKED // DENIED",
      sealedTitle: "[ 열람 불가 ]",
      target: "권한 없음",
      access: "SECRET",
      errorCode: "ERR_0x01_DENIED"
    },
    {
      docId: "DOC-00",
      level: "LEVEL 00",
      tag: "LOCKED // DENIED",
      sealedTitle: "[ 열람 불가 ]",
      target: "권한 없음",
      access: "SECRET",
      errorCode: "ERR_0x00_DENIED"
    }
  ],

  // 7. 최후 교신 복구본 (3.5인치 마그네틱 디스크 UI / 작전 선행 권장 안내 포함)
  disks: [
    {
      id: "REC-H014",
      pin: "0014",
      hint: "관련 공백 사변(LM-H) 식별 번호 4자리",
      advisory: "본 디스크에는 2년 전 사변의 결정적 내막이 수록되어 있습니다. 05 작전 로그를 먼저 체험한 뒤 열람하는 것을 권장합니다.",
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

  // 8. 페이지 05: 작전 로그 (추후 봇 링크 연결)
  dispatches: [
    {
      code: "OP-003",
      tag: "SECTOR B5 // ACTIVE ASSIGNMENT",
      title: "LM-E-003 전담 조율 임무 기록",
      meta: "CELL: B5-04 // MONITORING: LIVE",
      desc: "자진 격리를 요청한 S급 변이 개체 LM-E-003의 코어 안정화 절차를 기록한 실시간 작전 채널.",
      url: "" // 나중에 봇 링크를 "" 안에 입력
    }
  ],

  // 9. [확장용] 나만의 새 메뉴 페이지 슬롯
  customPages: []
};