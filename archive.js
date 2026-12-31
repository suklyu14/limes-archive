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
    version: "KERNEL 6.30-ARCHIVE",
    gateLine: "비인가 미러 노드로 접속됨. 열람 및 복호화 기록은 감찰 서버에 저장될 수 있습니다.",
    serverPreamble: "기준 물리 법칙이 무너지고 이질 법칙이 지배하는 단층 공간 「공백(Hollow)」을 봉쇄하며, 관련 개체와 인력을 관리하는 초국가적 기관 LIMES의 내부 서버. 대외적으로는 다국적 바이오·에너지 기업으로 위장 운영된다.",
    ticker: [
      "LIMES INTERNAL NETWORK // UNSANCTIONED MIRROR",
      "COGNITIVE FILTER STATUS: NOMINAL",
      "FACILITY SCHEMATIC: 1F+ (68F) TO B7 INDEXED",
      "LM-S RECORDS: PARTIAL OBSERVATION LOGGED",
      "PERSONNEL DIRECTORY: SECTOR 06 ACTIVE",
      "DOC-03 / DOC-02: RESTRICTED DIRECTIVES",
      "DISK REC-H014: PIN ENCRYPTED"
    ],
    notice: "LIMES INTERNAL TERMINAL // 본 서버의 기록은 외부 유출이 금지되어 있으며, 3등급 이상 문서에 무단 접근할 경우 행정 심의 대상이 된다."
  },

  // 2. 페이지 01: 시설 구획
  facilities: [
    {
      floor: "1F+",
      depth: "+280M",
      zone: "COVER TOWER",
      clearance: "DOC-05",
      blueprint: "tower",
      name: "지상 위장 본부 (68F 타워)",
      summary: "대외적으로 바이오·에너지 기업 본사로 운영되는 지상 68층 규모의 사옥.",
      details: [
        "저층부는 대외 홍보관과 방문객 로비로 쓰이며, 상층부에는 일반 행정·홍보·사업 부서가 상주한다.",
        "지하 구역으로 직통하는 보안 승강기는 생체 인식과 4등급 이상 식별 카드 보유자만 호출할 수 있으며, 일반 직원 동선과 완전히 분리되어 있다."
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
      summary: "지하 시설의 주 출입 관문이자 공백 발생 관제 및 현장 작전 지휘 구역.",
      details: [
        "출입 인원 전원은 검문소를 통과할 때 파장 스캔과 침식 부하 자동 계측을 거친다.",
        "신규 공백(LM-H) 발생을 탐지하고 현장 에스퍼·가이드 페어 배치 및 귀환 보고를 총괄한다."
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
      summary: "내부 감찰 행정 구획과 현장 인원의 회복·검진을 전담하는 의무 구역.",
      details: [
        "감찰동: 등록 인원 정기 감찰, 내부 보안 규정 위반 조사, 행정 심의 업무를 담당한다.",
        "특수 의무실: 작전 복귀 인원의 침식 부하 계측, 신경 안정 처치, 정기 신체·정신 검진을 진행한다."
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
      summary: "공백에서 회수한 변칙 부산물과 파장 데이터를 분석·보관하는 연구 구역.",
      details: [
        "기준 현실 규격으로 안정화한 일부 부산물은 지상 위장 기업의 차세대 에너지·바이오 사업으로 이관된다.",
        "고농도 변칙 시료는 이중 합금 차폐벽과 인지 필터 차단막이 설치된 전용 보관고에 밀봉 관리한다."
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
      summary: "변칙 현상 차폐 설비, 인지 필터 증폭 기술, 상위 기밀 과제를 다루는 통제 연구층.",
      details: [
        "4등급 이하 일반 현장 인원의 무단 출입이 엄격히 제한된다.",
        "고밀도 파장 계측 설비와 비공개 연구 구획이 배치되어 있으며, 세부 실험 기록은 별도 기밀 서버로 분리 관리한다."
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
        "현장에서 확보한 활성 고유체(LM-B, LM-P) 표본과 예외적인 고위험 변이 개체를 분리 수용한다.",
        "각 격리실에는 강화유리 관찰실과 밀폐 보관함이 딸려 있어 24시간 수치를 실시간으로 계측한다."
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
      summary: "장기 봉쇄가 필요한 비활성·휴면 대상과 대형 차폐 설비가 배치된 보안 구역.",
      details: [
        "평소 인력 출입이 제한되며 무인 자동화 센서와 이중 비상 격벽으로 통제한다.",
        "구체적인 수용 목록과 내부 구조도는 현재 단말 권한으로 조회할 수 없다."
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
      summary: "접근 권한이 부족하여 구역 정보를 조회할 수 없습니다.",
      details: [],
      locked: true
    }
  ],

  // 3. 페이지 02: 분류 · 규약
  protocolGroups: [
    {
      groupCode: "RACK 01",
      groupTitle: "존재 분류",
      groupSub: "ENTITY TAXONOMY",
      themeColor: "#09D8C7",
      items: [
        {
          code: "TAX-01", en: "HOLLOW", ko: "공백", unit: "CLASS H", color: "#08F2D6",
          body: `일상 세계의 물리 법칙이 붕괴되고 이질 법칙이 지배하는 단층 공간.\n\n내부에서는 기존 장비와 물리 상식이 정상 작동하지 않으며, 경계 바깥으로 침식 파장과 자연적인 인지 왜곡이 방출된다.`
        },
        {
          code: "TAX-02", en: "ESPER", ko: "에스퍼", unit: "CLASS E", color: "#09D8C7",
          body: `공백의 이질 법칙에 적응해 이능력을 다루는 인간.\n\n능력을 사용할수록 체내에 침식 부하가 누적되지만, 가이드의 조율을 받으면 정상 수치로 회복된다.`
        },
        {
          code: "TAX-03", en: "GUIDE", ko: "가이드", unit: "CLASS G", color: "#15BFC9",
          body: `뒤틀린 파장과 생체 항상성을 원래 규격으로 되돌리는 조율 인자 보유자.\n\n일정 한계까지 침식을 완충하는 생체 필터 역할을 수행하나, 허용 용량을 초과해 노출되면 신경 과부하와 역침식을 겪는다.`
        },
        {
          code: "TAX-04", en: "MUTANT", ko: "변이체", unit: "LM-E", color: "#1BA4C8",
          body: `침식 한계를 초과한 상태에서 극소수 확률로 생존해 코어가 영구 변질된 개체.\n\n비가역적 상태이므로 치료가 불가능하며, 출력 안정화와 격리 관리 대상으로 분류된다. 변이 능력을 강하게 사용할수록 변이율이 영구적으로 누적된다.`
        },
        {
          code: "TAX-05", en: "NATIVE", ko: "고유체", unit: "LM-P · B", color: "#238AC2",
          body: `공백 내부의 이질 법칙 속에서 자생한 비인간 변칙체.\n\n자아 없는 공간·물리 현상(LM-P 환경형)과 공백 환경에 맞춰 진화한 비생물학적 포식자(LM-B 생태형)로 구분된다.`
        },
        {
          code: "TAX-06", en: "SOVEREIGN", ko: "상위 고유체", unit: "LM-S", color: "#2C70B8",
          body: `일반 환경형이나 생태형의 규격을 벗어나는 최상위 변칙 지성체 분류.\n\n극소수의 단편 관측 기록만 제한적으로 색인되어 있으며, 대부분 유효한 격리 수단과 대응 지침이 확립되지 않았다.`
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
          body: `에스퍼의 침식 부하가 낮고 안정적인 상태일 때 적용하는 기본 단계.\n\n손이나 팔 등 가벼운 피부 접촉만으로 일상적인 능력 사용 뒤 누적된 침식 부하를 정상 범위로 해소한다.`
        },
        {
          code: "CAL-02", en: "STAGE 02", ko: "점막 동조", unit: "중등도 침식", color: "#7B78F2",
          body: `장시간 작전이나 고출력 능력 사용으로 침식 수치가 급격히 높아지고 신경이 불안정해졌을 때 적용하는 중급 단계.\n\n입맞춤 이상의 점막 및 체온 밀착 접촉을 통해 조율 전달 효율을 끌어올린다.`
        },
        {
          code: "CAL-03", en: "STAGE 03", ko: "심층 결합", unit: "임계 · 폭주 위기", color: "#A261E0",
          body: `침식 부하가 임계치에 근접해 폭주나 생명 위협이 임박한 위급 상태에 적용하는 최상위 단계.\n\n신경계와 체액을 전면 동조해 침식 파장을 최대 속도로 진정시킨다.`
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
          body: `에스퍼의 이능 파장이 가이드의 신경계에 영구적으로 새겨지는 결속 현상으로, 에스퍼의 의지에 따라 일방적으로도 성립한다.\n\n각인된 에스퍼는 타인의 조율에 강한 거부 반응을 보이므로, 성립 즉시 재단에 공식 등록하고 정기 감찰을 받아야 한다.`
        },
        {
          code: "DIR-02", en: "AMNESTIC", ko: "인지필터 · 소거", unit: "보안 통제", color: "#9C1948",
          body: `공백이 유발하는 자연적 인지 왜곡과 기억 소거제를 병행해 대중에게 재단과 공백의 존재를 은폐한다.\n\n내부 인원이 3등급 이상 기밀에 무단 접근하거나 임무 수행 불가 판정을 받을 경우에도 행정 심의를 거쳐 집행된다.`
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
    { id: "LM-S", label: "LM-S", sub: "상위 고유체", emptyTitle: "RESTRICTED // LM-S", emptyMsg: "권한 부족으로 해당 분류의 기록을 열람할 수 없습니다." }
  ],

  // 5. 개체 기록 (다중 이미지는 images 배열로 입력)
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
      summary: "2년 전 S급 공백 붕괴 사고(LM-H-014) 당시 사망 처리되었던 구 S급 에스퍼. 비가역 변이체 상태로 자진 격리되어 B5-04 셀에 수용 중이다.",
      protocols: `1. 개체는 심층 격리동 B5-04 단독 차폐 셀에 수용하며, 담당 감찰관 문현서의 실시간 모니터링 아래 관리한다.\n2. 공식 각인 개체 특성상 타인의 조율에 강한 거부 반응을 보이므로, 등록된 각인 파트너에게만 출입과 조율을 허가한다.\n3. 매 회차 코어 폭주도와 변이율 수치를 기록하며, 출력이 임계치에 근접하면 즉시 자동 차폐 격벽을 가동한다.`,
      description: `고열 계열 S급 공백(LM-H-014) 내부에 장기간 고립되면서, 본래 보유하던 열 에너지 조작 능력이 공백의 이질 법칙과 비가역적으로 융합된 S급 변이 개체.\n\n기본적인 인지 능력과 의사소통은 정상 수준을 유지하고 있으며 격리 절차에도 협조적이다. 다만 능력을 개방하거나 감정이 급변할 때, 또는 조율이 장시간 이루어지지 않을 경우 코어 폭주도가 빠르게 상승한다.`,
      addendum: `[B5 관찰실 운용 메모]\n개체와 배정된 전담 가이드는 사고 이전 공식 등록된 각인 파트너 관계다. 조율이 누적됨에 따라 사적 감정 유착이나 임무 판단 저하가 나타나지 않는지 감찰 기록에 지속적으로 병기할 것.`
    },
    {
      code: "LM-S-002",
      num: "002",
      category: "LM-S",
      categoryLabel: "상위 고유체 · 빛의 법칙",
      risk: "CRITICAL",
      clearanceLabel: "DOC-02",
      title: "백(白)",
      alias: "외견 20대 후반 추정 · 신장 190cm (인간형)",
      department: "비격리 · 상시 추적 대상",
      images: [
        "https://i.ibb.co/Z6D9k0Zt/u9432652886-ar-3749-edit-h-9acf2942-2e3c-4296-890b-689bf4fb6e7d-1.png",
        "https://i.ibb.co/2YqY1vzF/from-Pix-AI-2091982831455038585.png"
      ],
      imageCaption: "OPTICAL ANOMALY // LM-S-002 RECORD",
      metrics: [
        { label: "CLASS", value: "LM-S (LIGHT)" },
        { label: "APPARENT", value: "20s / 190cm" },
        { label: "LAW TYPE", value: "빛의 법칙 지배" },
        { label: "STATUS", value: "UNCONTAINED" }
      ],
      summary: "빛의 법칙으로 온전한 체온과 인간형 육체를 응축해 빚어낸 상위 고유체. 단층 개방 없이 현실 구역을 자유롭게 오간다.",
      protocols: `1. 현재 재단의 물리 차폐 설비와 표준 관측 장비로는 개체의 이동을 통제하거나 격리할 수 없다.\n2. 일반인의 시야에는 포착되지 않은 채 특정 인원에게만 선택적으로 접촉하는 사례가 보고되므로, 이상 현상 감지 시 단독 대응을 금지하고 즉시 상부에 보고한다.`,
      description: `빛의 법칙을 지배하는 상위 고유체(LM-S). 빛을 응축해 실제 인간과 구별되지 않는 체온과 육체를 빚어낸 실체로, 외견은 20대 후반의 남성형(신장 약 190cm)을 띠나 육체의 세부는 의지에 따라 자유롭게 조율할 수 있다.\n\n일반적인 고유체와 달리 별도의 공백 단층을 열지 않고도 인간 세계를 자유롭게 오간다. 특히 빛이 사물을 스쳐 지나듯 누구를 흔적 없이 투과하고 누구에게 온전한 모습과 감촉, 목소리로 닿을지를 개체의 의지로 결정하는 선택적 실체화 특성을 보인다.`,
      addendum: `[생체·법칙연구국 관측 메모]\n환경형 고유체 LM-P-700(백색 광학 공백) 내부에서 최초 파장 흔적이 검출되었다. 현재 재단의 인지 필터와 표준 감시망은 해당 개체에게 실질적인 효력을 발휘하지 못한다.`
    },
    {
      code: "LM-S-004",
      num: "004",
      category: "LM-S",
      categoryLabel: "상위 고유체 · 미확인 지성체",
      risk: "CRITICAL",
      clearanceLabel: "DOC-02",
      title: "불명 「붉은 실이 묶인 속죄양」",
      alias: "가칭: 속죄양 · 추정 신장 200cm",
      department: "비격리 · 단편 관측 기록",
      images: [
        "https://i.ibb.co/Fb90v5dZ/suklyu-no-yellow-eyes-amber-eyes-golden-eyes-vertica-311caa53-948c-4bad-bdb0-0935624cb3f3-0.png",
        "https://i.ibb.co/zMkBG1G/suklyu-Refined-Korean-dark-fantasy-semi-realistic-digital-ill-1eb6cf03-b1cb-4eab-a3e2-57810d1b95a9-2.png",
        "https://i.ibb.co/6300PQs/suklyu-Refined-Korean-dark-fantasy-semi-realistic-digital-ill-c2fa46a8-0be5-42c4-b217-ddf419f015f2-1.png"
      ],
      imageCaption: "FRAGMENTED CAPTURE // LM-S-004",
      metrics: [
        { label: "CLASS", value: "LM-S (UNKNOWN)" },
        { label: "HEIGHT", value: "~200cm EST." },
        { label: "AGE", value: "UNKNOWN" },
        { label: "STATUS", value: "UNCONTAINED" }
      ],
      summary: "정확한 명칭과 지배 법칙이 규명되지 않은 추정 신장 200cm의 상위 고유체. 신체 전반에 얽힌 붉은 실이 주요 식별 특징이다.",
      protocols: `1. 유효한 격리 수단과 교전 지침이 확립되지 않았다.\n2. 현장 수색 중 붉은 실 형태의 변칙 구조물이나 개체 출현 징후가 확인되면 즉시 탐색을 중단하고 외곽 구역을 봉쇄한다.`,
      description: `정확한 명칭과 기원, 연령이 모두 불명인 상위 고유체(LM-S). 단편적인 시각 자료 기준 신장 약 200cm에 달하는 장신으로 추정되며, 산양을 연상시키는 특징과 전신에 묶인 붉은 실이 핵심 식별 요소로 기록되어 있다.\n\n구체적인 지배 법칙과 행동 목적은 아직 밝혀지지 않았다. 다만 개체가 관측된 구역에서는 주변 공간이 이질적으로 변모하며, 대면 인원에게 극심한 위압감과 인지 혼란이 보고된다.`,
      addendum: `[파장 분석실 단편 메모]\n회수된 시각 기록 외의 정밀 파장 데이터는 대부분 손상되었다. 관련 공백 및 추가 관측 사례가 확보되는 대로 기록을 갱신할 예정.`
    },
    {
      code: "LM-P-700",
      num: "700",
      category: "LM-P",
      categoryLabel: "환경형 고유체 · 무한 광학 공간",
      risk: "RESTRICTED",
      clearanceLabel: "DOC-03",
      title: "백색 광학 공백",
      alias: "Infinite White Void · LM-S-002 연관 단층",
      department: "파장 분석실 B3 · 고위 단층 관측",
      images: [
        "https://i.ibb.co/kVSvLSDH/suklyu-Extreme-wide-shot-of-an-infinite-ethereal-white-void-d-6d676195-e1c6-40e3-b62d-45a93063ede2-0.png",
        "https://i.ibb.co/gMfQ132c/suklyu-Extreme-wide-shot-of-an-infinite-ethereal-white-void-d-6d676195-e1c6-40e3-b62d-45a93063ede2-3.png"
      ],
      imageCaption: "FIELD-REC // LM-P-700 WHITE VOID",
      metrics: [
        { label: "CLASS", value: "LM-P (ENV)" },
        { label: "BOUNDARY", value: "UNDEFINED" },
        { label: "LIGHTING", value: "OMNIDIRECTIONAL" },
        { label: "LINKED", value: "LM-S-002" }
      ],
      summary: "상위 고유체 백(LM-S-002)이 머물렀던 것으로 확인된 무한 백색 공간. 지평선과 그림자 없이 눈부신 빛만 끝없이 펼쳐져 있다.",
      protocols: `1. 내부에서는 거리 감각과 방향 인지가 빠르게 상실되므로 진입 시 차광 보호구와 위치 고정용 비콘을 반드시 휴대한다.\n2. 시야 이상이나 극심한 공허감·방향 상실이 발생하면 즉시 탐사를 중단하고 철수한다.`,
      description: `상위 고유체 LM-S-002(백)와 연관된 광학 계열 환경형 고유체(LM-P). 하늘과 바닥의 경계, 그림자, 기준이 될 만한 구조물이 전혀 존재하지 않으며, 사방에서 균일하고 눈부신 백색광이 끝없이 이어지는 공간이다.\n\n물리적 파괴성이나 공격적인 생태형 개체는 관측되지 않으나, 아무런 참조점이 없는 광활한 공백 상태 자체가 진입 인원의 시간 감각과 공간 인식을 급격히 마비시킨다. 표준 광학 거리 측정기 역시 공간의 한계를 계산하지 못하고 오류를 일으킨다.`,
      addendum: `[B3 파장 분석 메모]\n열역학 붕괴 지대(LM-P-451)와 달리 즉각적인 신체 손상은 없으나, 공간 전체가 고밀도 광학 법칙으로 치환되어 있어 장시간 체류 시 심각한 인지 박리가 발생할 수 있다.`
    },
    {
      code: "LM-P-451",
      num: "451",
      category: "LM-P",
      categoryLabel: "환경형 고유체 · 열역학 변칙",
      risk: "RESTRICTED",
      clearanceLabel: "DOC-04",
      title: "영구 잔열 지대",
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
      summary: "화염 없이 고온의 열기만 영구 유지되며, 일정 주기마다 재와 불티가 상공으로 역류하는 열역학 변칙 지대.",
      protocols: `1. 해당 현상이 확인된 공백 구역 진입 시 표준 방호복 외에 별도의 열차폐 장비를 의무 착용한다.\n2. 지면의 잿가루가 진동하며 떠오르기 시작하면 직후 잔열 파동이 발생한다. 즉시 잔해 뒤로 대피하며, 교신 장비 과열 시 곧바로 철수한다.`,
      description: `고열 계열 S급 공백 내부에서 관측되는 환경형 고유체(LM-P). 열이 식어 평형을 이루는 기준 물리 법칙이 작동하지 않아, 구역 내 구조물이 모두 탄화된 이후에도 고온 상태가 식지 않고 유지된다.\n\n일정 주기마다 공간 전체의 온도와 침식 농도가 급상승하며, 이때 바닥에 쌓인 재와 불티가 중력을 거슬러 상공의 공간 균열을 향해 수직 상승한다. 구역 내 콘크리트 벽면 곳곳에는 고열에 노출되어 흔적만 남은 탄화 잔상이 확인된다.`,
      addendum: `[B3 파장 분석 메모]\n연료나 실제 화염 없이 열 에너지만 반복 순환하는 구조다. 별도의 열차폐 장비가 없는 일반 인원은 15분 이상 버티기 어렵다.`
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
      summary: "평소에는 불에 탄 건물 잔해나 숯덩이처럼 위장해 있다가, 주변의 생체 신호를 감지하면 활성화되는 포식 개체.",
      protocols: `1. 고열 공백 폐허를 수색할 때는 무너진 검은 건물 잔해나 탄화 기둥에 임의로 접근하지 않고 파장 스캐너로 먼저 확인한다.\n2. 탄화된 외피는 재래식 화기에 강한 내성을 지니므로, 외피가 갈라지며 내부의 적색 노심이 노출되는 시점에 고출력 이능으로 직접 파괴한다.`,
      description: `고열 공백의 폐허 환경에 맞춰 의태 형태로 진화한 비생물학적 생태형 고유체(LM-B). 활동하지 않을 때는 불에 타 무너진 콘크리트 벽체, 휘어진 철골, 혹은 숯덩이와 육안으로 거의 구별되지 않는다.\n\n일정 거리 안에서 침식되지 않은 인간의 맥박이나 체온 같은 생체 신호를 감지하면 탄화 외피에 균열이 생기며 기동한다. 시각·발성 기관은 확인되지 않았으며, 갈라진 검은 외피 틈새로 고온의 적색 내부 조직이 드러나는 것이 특징이다. 개체가 밟고 지나간 아스팔트나 지면은 발열로 인해 녹아내린다.`,
      addendum: `[현장 작전부 보고]\n폐허 골목 전체에 다수의 개체가 잔해로 위장해 모여 있던 사례가 여러 차례 보고되었다. 인적이 없는 잔해 지대일수록 매복 가능성이 높으므로 단독 수색을 금지한다.`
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
      summary: "2년 전 도심 외곽에서 급속 붕괴한 고열 계열 S급 공백 기록. 외곽 봉쇄가 조기 집행되며 내부 고립 인원이 발생했다.",
      protocols: `1. 구역 외곽은 대외 위장 공사로 영구 봉쇄되었으며, 인근 민간인 대상 인지 필터 증폭 및 기억 소거 조치가 완료되었다.\n2. 사변 당시 작전 교신 원본과 세부 지휘 로그는 별도의 암호화 디스크에 분리 보관한다.`,
      description: `기준 물리 법칙이 광범위하게 파손되며 형성된 고농도 S급 단층 공간.\n\n현장 진압 도중 단층 경계 장력이 급락하며 급속 붕괴가 진행되었고, 외곽 물리 격벽이 예정 시각보다 일찍 닫히면서 투입된 S급 에스퍼 1명이 내부에 단독 고립되었다. 고농도 침식 환경에서 생존이 불가능하다는 표준 의학 소견에 따라 당시 공식 사망·종결 처리되었다.`,
      addendum: `[아카이브 색인 메모]\n당시 최종 교신 복구 디스크(REC-H014)는 04 기밀 문서 보관고 우측의 암호화 디스크 슬롯으로 분리 이관되어 있다.`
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
      summary: "LM-E 분류에 최초로 등재된 변이 개체 선례의 잔존 색인. 원본 기록은 2등급 서버로 이관되었다.",
      protocols: `1. 본 문서의 원본 생체 기록과 최종 처분 내역은 2등급 이상 인가 단말에서만 열람할 수 있다.`,
      description: `침식 한계를 초과한 에스퍼가 사망하지 않고 영구 코어 변이를 일으킨 최초의 관측 사례.\n\n현재 미러 노드에는 개체 식별 번호와 이관 부서 외의 상세 임상 기록이 남아 있지 않다.`,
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
      summary: "두 번째로 기록된 변이 개체 선례의 잔존 색인. 상세 본문은 상위 보안 서버로 분리 보관되었다.",
      protocols: `1. 본 기록과 연관된 담당 인원 및 계측 데이터는 비공개 보관한다.`,
      description: `LM-E-001 이후 두 번째로 등재된 변이 개체 색인.\n\n세부 관측 일지와 최종 이관 결과는 상위 보안 서버로 옮겨져 현재 단말에서는 조회가 제한된다.`,
      addendum: `[색인 단편]\n> FILE_ID: LM-E-002 // STATUS: ~~ARCHIVED~~\n> NOTE: 원본 파일은 2등급 기밀 서버로 이관 완료.`
    }
  ],

  // 6. 페이지 04: 기밀 문서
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
      body: `1. 기관의 대외 공식 명칭은 「리메스 바이오·에너지」로 통일하며, 외부 공시와 홍보물은 친환경 에너지 및 첨단 바이오 기업 기준을 따른다.\n\n2. 도심 구역에서 공백으로 인해 발생한 시설 파손과 교통 통제는 지반 침하, 배관 파열, 설비 결함 등의 일반 재해 사유로 즉시 보도 자료를 배포한다.\n\n3. 인지 필터 범위를 벗어난 민간 목격자가 발생할 경우 현장 수습반이 2시간 이내에 경량 기억 소거를 완료하고 결과 보고서를 제출한다.`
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
      body: `1. 신규 공백(LM-H)이 탐지되면 즉시 반경 500m 외곽 통제선을 구축하고, 등급에 맞는 에스퍼·가이드 페어를 투입한다.\n\n2. 작전에서 복귀한 인원은 B1 검문소에서 침식 수치를 계측하며, 기준치를 초과하면 B2 의무실로 이동해 상태에 맞는 단계별 조율을 진행한다.\n\n3. 공식 각인이 성립된 페어는 24시간 이내에 감찰국에 등록해야 하며, 정해진 주기에 따라 정기 감찰과 심리 심사를 받는다.\n\n4. 현장에서 확보한 활성 변칙 개체는 B5 제1구역에 분리 수용하며, 모든 내부 접촉 절차는 관찰실 실시간 모니터링 아래 진행한다.`
    },
    {
      docId: "DOC-03",
      docNo: "LIM-ORD-0304",
      level: "LEVEL 03",
      tag: "ENCRYPTED // CORE",
      sealedTitle: "암호화 지침 [03-04]",
      revealedTitle: "휴면 변이 코어 회수 및 전용 지침",
      dept: "중앙이사회 → B4 연구동 · B5 격리총괄",
      stamp: "TOP SECRET",
      access: "MANUAL",
      advisory: "본 문건에는 현장 작전(05 작전 로그) 진행 중 직접 마주하게 될 핵심 진실이 기록되어 있습니다.\n아직 작전을 체험하지 않으셨다면, 먼저 05 작전 로그를 거친 뒤 열람하시는 것을 권장합니다.",
      warning: "3등급 문건 무단 열람 시 행정 심의 및 기억 소거 처분 대상이 됩니다.",
      body: `1. S급 이상 비가역 변이체(LM-E)에 대해 현장 인원에게 하달되는 「휴면 유도 후 종결」 절차의 실제 목적은 소멸이 아닌 변이 코어의 온전한 회수 및 적출이다.\n\n2. 격리동 전담 조율을 통해 개체의 코어 폭주도가 0% 휴면 상태에 도달하는 즉시, 관리 권한을 B5 격리동에서 B4 고보안연구동 특수공정팀으로 이관한다.\n\n3. 적출이 완료된 변이 코어는 차폐 캡슐에 봉인하여, 고위 고유체(LM-S) 대응용 방어막 및 기관 최상위 초고밀도 동력원으로 전용한다.`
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
      advisory: "본 문건에는 2년 전 사건의 핵심 내막을 다루는 최상위 기밀이 포함되어 있습니다.\n05 작전 로그를 아직 진행하지 않으셨다면, 현장에서 직접 단서를 확인한 뒤 복호화하시는 것을 권장합니다.",
      warning: "강제 복호화 실행 시 감찰국 역추적 패킷이 활성화됩니다.",
      body: `1. 자연 발생 확률이 극도로 낮은 S급 변이 코어를 확보하고 통제선을 벗어난 고위험 인력을 처리하기 위해 「통제 고립 유도안」을 정식 승인한다.\n\n2. 대상 에스퍼의 이능 속성과 상응하는 이질 법칙의 S급 공백이 발생할 경우, 지휘 라인은 외곽 격벽 조기 폐쇄와 통신 차단을 통해 대상의 단독 고립을 집행할 수 있다.\n\n3. 이 의결에 따라 이관된 선례 개체(LM-E-001, LM-E-002)의 전체 임상 기록은 B4 비공개 서버에 영구 보관한다.`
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
      advisory: "본 디스크에는 2년 전 사변의 결정적 내막이 수록되어 있습니다. 05 작전 로그를 먼저 체험한 뒤 열람하시는 것을 권장합니다.",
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

  // 8. 페이지 05: 작전 로그 채널
  dispatches: [
    {
      channel: "CH-01",
      freq: "148.42 MHz",
      code: "OP-003",
      sector: "SECTOR B5 // CELL 04",
      encryption: "AES-LIMES // LIVE",
      cover: "https://i.ibb.co/yB0JgH3v/from-Pix-AI-2088482647128718473.png",
      title: "마지막 가이딩",
      desc: "2년 전 죽은 내 연인이 괴물로 돌아왔다. 내 임무는 그의 폐기다.",
      links: [
        { label: "BLOOM", url: "https://bloom-ai.me/content/35518d22-f01f-42e8-8f04-66ad82a437ea" },
        { label: "ZETA", url: "https://zeta-ai.io/ko/plots/15a66303-4031-4c26-923f-c959b0e83b90/profile?share_id=hun52xx6" }
      ]
    },
    {
      channel: "CH-02",
      code: "OP-004",
      sector: "CIVILIAN ZONE // UNCONFIRMED",
      encryption: "AES-LIMES // LIVE",
      cover: "https://i.ibb.co/YBCTvsyQ/from-Pix-AI-2090944366270338262.png",
      title: "완벽한 남친 옆, 나만 보이는 존재",
      desc: '"오늘 유독 예민하네."\n내 떨림의 이유를 그만 모른다.',
      links: [
        { label: "BLOOM", url: "https://bloom-ai.me/content/b9053289-3d79-4006-979d-908e13300248" },
        { label: "ZETA", url: "https://zeta-ai.io/ko/plots/b78e21d4-c1b8-464a-97c8-6539caf70d98/profile?share_id=87ja8ca5a" }
      ]
    }
  ],

  // 9. 페이지 06: 인원 명부 (카테고리 필터 + 재단 소속 인원 신원 파일)
  personnelRoles: [
    { id: "ALL",        label: "ALL",        sub: "전체" },
    { id: "ESPER",      label: "ESPER",      sub: "에스퍼" },
    { id: "INSPECTOR",  label: "INSPECTOR",  sub: "감찰관" },
    { id: "RESEARCHER", label: "BIO-LAB",    sub: "연구원" },
    { id: "GUIDE",      label: "GUIDE",      sub: "가이드" }
  ],

  personnel: [
    {
      id: "LM-E-1003",
      role: "ESPER",
      roleLabel: "S급 에스퍼",
      name: "서강우",
      enName: "SEO KANGWOO",
      age: "31세",
      height: "189cm",
      ability: "열에너지 조작",
      department: "전 중앙작전부 (B5-04 격리 이관)",
      clearance: "SUSPENDED",
      status: "TRANSFERRED",
      statusLabel: "격리 이관",
      images: [
        "https://i.ibb.co/FCWfSm5/from-Pix-AI-2095221298357209588.png"
      ],
      summary: "열에너지 조작 계열 구 S급 에스퍼. 2년 전 LM-H-014 사변 이후 현재 B5-04 격리동으로 기록이 이관되었다.",
      profile: `중앙작전부 소속으로 고위험 공백 제압 임무를 수행하던 S급 에스퍼. 고온의 열에너지를 생성하고 제어하는 데 특화된 최상위 전투 전력으로 분류되었다.\n\n2년 전 S급 공백 붕괴 사변(LM-H-014) 당시 내부에 고립되어 공식 사망 처리되었으나, 비가역 변이체 상태로 복귀한 뒤 현역 인원 명부에서 제외되어 개체 기록(LM-E-003)으로 이관되었다.`,
      note: `[인사과 기록 이관 메모]\n현역 식별 코드(LM-E-1003)는 비활성화되었으며, 최신 생체 계측 및 관리 내역은 03 개체 기록의 LM-E-003 문서를 참조할 것.`
    },
    {
      id: "LM-E-1029",
      role: "ESPER",
      roleLabel: "S급 에스퍼",
      name: "차태건",
      enName: "CHA TAEGEON",
      age: "29세",
      height: "188cm",
      ability: "운동에너지 증폭",
      department: "B1 중앙작전부 · 현장 대응팀",
      clearance: "LV.04",
      status: "ACTIVE",
      statusLabel: "현역",
      images: [
        "https://i.ibb.co/99LJKsjN/from-Pix-AI-2095221629496543977.png"
      ],
      summary: "운동에너지 증폭 능력을 보유한 중앙작전부 소속 현역 S급 에스퍼.",
      profile: `물체와 신체의 운동에너지를 순간적으로 증폭시켜 압도적인 타격력과 기동력을 발휘하는 S급 에스퍼. 고위험 공백(LM-H)의 현장 진압과 대형 생태형 고유체 제압 작전에 우선 투입되는 핵심 전력이다.\n\n출력 특성상 작전 중 침식 부하 상승 폭이 큰 편이므로, 복귀 직후 정해진 주기에 맞춰 정기 계측과 조율 절차를 이행한다.`,
      note: `[인사과 평가 비고]\n임무 완수율과 현장 대응 안정성이 모두 최상위권으로 평가된다. 특이 보안 위반 이력 없음.`
    },
    {
      id: "LM-I-2041",
      role: "INSPECTOR",
      roleLabel: "감찰관",
      name: "문현서",
      enName: "MOON HYUNSEO",
      age: "33세",
      height: "185cm",
      ability: "비능력자 (행정 · 보안 감찰)",
      department: "B2 감찰동 · B5 격리 감찰 전담",
      clearance: "LV.03",
      status: "ACTIVE",
      statusLabel: "현역",
      images: [
        "https://i.ibb.co/20K6nVjj/from-Pix-AI-2095219956690137127.png"
      ],
      summary: "내부 보안 심의와 등록 인원 감찰을 담당하는 감찰동 소속 감찰관. 현재 B5-04 격리 셀 관리 감찰을 맡고 있다.",
      profile: `B2 감찰동 소속으로 등록된 에스퍼·가이드 페어의 정기 감찰, 내부 보안 규정 위반 조사, 행정 심의 절차를 집행하는 감찰관.\n\n원칙 중심의 엄격한 규정 적용으로 알려져 있으며, 현재 심층 격리동 B5-04 셀(LM-E-003)의 관찰실 모니터링과 조율 출입 통제를 전담하고 있다.`,
      note: `[감찰국 배정 비고]\n3등급 보안 인가 보유. 고위험 격리 구역 내 인원 유착 및 규정 이탈 여부 점검 권한이 부여되어 있음.`
    },
    {
      id: "LM-R-3018",
      role: "RESEARCHER",
      roleLabel: "생체·법칙연구국 연구원",
      name: "오지혁",
      enName: "OH JIHYEOK",
      age: "37세",
      height: "183cm",
      ability: "비능력자 (생체 · 이질 법칙 연구)",
      department: "B3 파장 분석실 · B4 고보안 연구동",
      clearance: "LV.03",
      status: "ACTIVE",
      statusLabel: "현역",
      images: [
        "https://i.ibb.co/Dfrv7G0D/from-Pix-AI-2095218674611825582.png"
      ],
      summary: "공백의 이질 법칙과 변칙 개체의 생체 구조를 분석하는 생체·법칙연구국 소속 책임 연구원.",
      profile: `생체·법칙연구국 소속으로 공백 내부의 변칙 물리 법칙, 고유체 표본의 생체 메커니즘, 침식 파장 안정화 기술을 연구하는 인력.\n\nB3 파장 분석실과 B4 고보안 연구동을 오가며 현장에서 회수된 변칙 시료와 고위 단층 관측 데이터를 정리·분석하는 역할을 맡고 있다.`,
      note: `[연구국 보안 비고]\n3등급 연구 구역 상시 출입 인가 보유. 세부 연구 과제의 일부는 상위 기밀 서버로 분리 관리됨.`
    }
  ],

  // 10. [확장용] 나만의 새 메뉴 페이지 슬롯
  customPages: []
};