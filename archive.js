/* ==========================================================================
   LIMES FOUNDATION // ARCHIVE DATABASE (archive.js)
   --------------------------------------------------------------------------
   [텍스트 작성 문법]
   - [[가릴 글씨]]   → 검은색 검열 바 (클릭하면 내용이 드러남)
   - **강조 글씨**   → 민트 컬러 굵은 강조
   - ~~취소 글씨~~   → 취소선 (말소 처리)
   - 엔터 두 번      → 문단 나누기
   ========================================================================== */

window.LIMES_DATA = {
  // 1. 기본 정보 & 로고
  site: {
    code: "LIMES",
    fullName: "LIMINAL INCIDENT MANAGEMENT & ENTITY SECURITY",
    koreanName: "비밀 재단 리메스",
    logoUrl: "https://i.ibb.co/Jjps5HCy/LIMES-2.png",
    terminalId: "NODE-KR04 // ARCHIVE GATEWAY",
    version: "SYS.4.2-RESTRICTED",
    gateLine: "인지 필터 우회 접속 감지. 본 단말은 리메스 내부 아카이브 미러 노드입니다.",
    motto: "기준 현실의 유지와 변칙 통제는 모든 개별적 가치에 우선한다.",
    ticker: [
      "LIMES INTERNAL ARCHIVE // MIRROR NODE",
      "COGNITIVE FILTER: OPERATIONAL",
      "B5 CONTAINMENT SECTOR: MONITORING LIVE",
      "CLEARANCE 03-02: MANUAL DECRYPTION REQUIRED",
      "CLEARANCE 01-00: HARDLOCKED",
      "UNAUTHORIZED ACCESS LOGGED"
    ],
    notice: "본 아카이브의 모든 기록은 대외 비공개입니다. 3등급 이상 기밀에 비인가 접근하거나 감정 유착으로 임무 불능 판정을 받을 경우, 행정 심의를 거쳐 기억 소거 처분이 집행될 수 있습니다."
  },

  // 2. 페이지 01: 개요 · 세계관 기본 정보
  overview: {
    lead: `일상 세계의 고유 물리 법칙이 찢어져 이질 법칙이 지배하는 실제 단층 공간 **「공백(Hollow)」**이 발생하는 현대.\n\n국가 위에 군림하는 초국가적 비밀 재단 **LIMES**는 대외적으로 첨단 바이오·에너지 다국적 기업으로 위장한 채 공백을 봉쇄하고, 그로 인해 파생된 변칙 개체와 능력자를 격리·관리한다.`,
    pillars: [
      {
        code: "SYS-01",
        title: "대외 은폐 체계",
        desc: "공백 파장이 일반인의 인지와 촬영 매체를 자연스럽게 흐리는 **인지 필터**와 재단의 **기억 소거제**를 병행해 대외 은폐를 유지한다. 도심 공백 사고는 지반 침하·설비 결함 등으로 공식 처리된다."
      },
      {
        code: "SYS-02",
        title: "기억 소거 행정 심의",
        desc: "기억 소거 처분은 민간인 은폐 외에도 내부 요원이 **3등급 이상 핵심 기밀에 비인가 접근**하거나, **감정 유착으로 임무 불능 판정**을 받을 때 행정 심의를 거쳐 집행되는 최후 수단이다."
      },
      {
        code: "SYS-03",
        title: "공식 각인 관리 규정",
        desc: "에스퍼가 가이드의 신경에 이능 파장을 새기는 각인은 타인 가이딩 거부 반응을 유발하므로, 리메스는 모든 각인 파트너를 **공식 등록·정기 감찰 대상**으로 지정해 관리한다."
      }
    ]
  },

  // 3. 페이지 01 하단: 인터랙티브 시설 단면 구조 (클릭해 층별 상세 확인)
  facilities: [
    {
      floor: "1F+",
      depth: "+00M",
      zone: "COVER HQ",
      clearance: "LEVEL 05 // PUBLIC",
      name: "지상 위장 본부 (리메스 바이오·에너지)",
      summary: "대외적으로 공개된 초거대 다국적 기업 사옥. 일반 사무직 및 대외 홍보·행정 부서가 상주한다.",
      details: [
        "지하 시설로 내려가는 보안 엘리베이터는 생체 인식 및 4등급 이상 식별 카드 소지자만 호출 가능.",
        "민간인 방문객 및 일반 직원은 지하층의 존재 자체를 인지하지 못하도록 동선이 완전 분리되어 있다."
      ],
      locked: false
    },
    {
      floor: "B1",
      depth: "-35M",
      zone: "OPS / GATE",
      clearance: "LEVEL 04 // FIELD",
      name: "중앙 보안 검문소 · 작전 지휘부",
      summary: "지하 복합 시설의 첫 관문. 공백 발생 감지 관제실과 현장 요원 출동 브리핑 구역이 위치한다.",
      details: [
        "전 인원 출입 시 파장 스캔 및 침식 수치 자동 계측 통과 필수.",
        "신규 공백(LM-H) 봉쇄 지휘, 현장 에스퍼·가이드 페어 배치 및 귀환 보고를 총괄한다."
      ],
      locked: false
    },
    {
      floor: "B2",
      depth: "-70M",
      zone: "AUDIT / MED",
      clearance: "LEVEL 04 // FIELD",
      name: "감찰동 · 특수 의무실 · 정화 치료동",
      summary: "내부 감찰국, 각인 파트너 정기 심사 구역, 그리고 가이드의 역침식을 치료하는 특수 의무 시설.",
      details: [
        "감찰관 본부: 각인 파트너의 정기 감찰, 심층 격리동 실시간 모니터링 및 행정 심의 접수.",
        "특수 의무실: 조율 가이딩 중 발생한 **역침식 낙인**의 확산을 멈추는 정화 치료 및 신경 안정 처치를 수행한다.",
        "정화 치료 후에도 옅은 흔적은 영구 잔류하며, 누적 면적이 신경 중추에 근접한 가이드는 즉시 현장 투입이 보류된다."
      ],
      locked: false
    },
    {
      floor: "B3",
      depth: "-115M",
      zone: "ANALYZE",
      clearance: "LEVEL 04 // LAB",
      name: "공백 파장 분석실 · 변칙 시료 보관고",
      summary: "공백 내부에서 회수한 변칙 부산물과 파장 데이터를 분석·저장하는 기초 연구 구역.",
      details: [
        "기준 현실에 맞게 안정화된 일부 부산물은 지상 위장 기업의 차세대 에너지·제약 라인으로 이관된다.",
        "고농도 시료 구역은 납·합금 이중 차폐벽과 인지 필터 차단막으로 밀봉되어 있다."
      ],
      locked: false
    },
    {
      floor: "B4",
      depth: "-160M",
      zone: "BIO-LAB",
      clearance: "LEVEL 03 // RESTRICTED",
      name: "생체·조율 연구동",
      summary: "에스퍼 코어, 가이드 조율 인자, 변이체 생체 반응을 정밀 연구하는 고보안 연구층.",
      details: [
        "일반 현장 요원 및 4등급 이하 인원의 무단 출입이 엄격히 통제된다.",
        "특수 코어 측정 설비와 비공개 연구 구획이 배치되어 있으며, 세부 실험 로그는 [[3등급 이상 기밀 서버로 분리 보관]]된다."
      ],
      locked: false
    },
    {
      floor: "B5",
      depth: "-210M",
      zone: "DEEP CELL I",
      clearance: "LEVEL 04 / 03",
      name: "심층 격리동 제1구역 (활성 개체 수용)",
      summary: "S급 변이체 및 고위험 변칙 개체를 개별 차폐 셀에 수용하고 실시간 관찰하는 구역.",
      details: [
        "강화 차폐 유리 너머 관찰실에서 감찰관이 모든 조율 가이딩 절차와 생체 수치를 실시간 모니터링한다.",
        "현재 제1구역 핵심 격리실에 **S급 변이체 LM-E-003**이 수용되어 전담 가이드의 안정화 조율을 받고 있다."
      ],
      locked: false
    },
    {
      floor: "B6",
      depth: "-255M",
      zone: "DEEP CELL II",
      clearance: "LEVEL 03 // SEALED",
      name: "심층 격리동 제2구역 (장기 차폐 · 휴면층)",
      summary: "고밀도 차폐가 필요한 비활성·장기 격리 대상 및 특수 설비가 배치된 보안 구역.",
      details: [
        "상시 인력 출입이 제한되며, 자동화 센서와 비상 봉쇄 격벽으로 이중 통제된다.",
        "세부 수용 목록 및 설비 도면은 현재 단말 권한으로 열람할 수 없다."
      ],
      locked: false
    },
    {
      floor: "B7",
      depth: "-310M",
      zone: "ABYSSAL",
      clearance: "LEVEL 01+ // LOCKED",
      name: "최심부 구역 [데이터 말소]",
      summary: "접근 권한 부족으로 도면 및 용도 기록이 완전히 차단된 최하층 구역.",
      details: [],
      locked: true
    }
  ],

  // 4. 페이지 02: 존재 분류 & 조율 프로토콜 (객관적 세계관 도감)
  taxonomy: {
    entities: [
      {
        code: "CLASS // H",
        tag: "단층 공간",
        name: "공백 (Hollow)",
        sub: "물리 법칙 파손 구역",
        desc: "일상 세계의 고유 물리 법칙이 찢어져 이질 법칙이 지배하는 실제 단층 공간. 내부에서는 재래식 장비와 상식이 통하지 않으며, 외부로 침식 파장과 인지 필터를 방출한다."
      },
      {
        code: "CLASS // E",
        tag: "인간 · 가역적",
        name: "에스퍼 (Esper)",
        sub: "이질 법칙 적응자",
        desc: "공백의 이질 법칙에 적응해 이능력을 다루는 인간. 능력 사용 시 일시적인 **침식 부하**가 쌓이며, 가이드의 조율 가이딩을 받으면 정상 수치로 회복된다."
      },
      {
        code: "CLASS // LM-E",
        tag: "돌연변이 · 비가역적",
        name: "변이체 (Mutant)",
        sub: "영구 코어 변질 개체",
        desc: "침식 한계에서 극소수 확률로 생존해 코어가 영구 변질된 개체. 비가역적 상태이므로 가이딩은 치료가 아닌 **코어 폭주도** 하강 및 **변이율** 상승 지연(안정화) 작용만 일으킨다.\n\n• **코어 폭주도:** 능력 개방·감정 급변·가이딩 부재 시 상승하며 0%에서 휴면 도달.\n• **변이율:** 높은 코어 출력 유지 또는 변이 능력 강행 시 비가역적으로 누적."
      },
      {
        code: "CLASS // G",
        tag: "인간 · 생체 필터",
        name: "가이드 (Guide)",
        sub: "조율 인자 보유자",
        desc: "뒤틀린 이질 파장과 생체 항상성을 원래 규격으로 되돌리는 **조율 인자** 보유자. 고농도 침식을 일정 한계까지 완충하는 생체 필터 역할을 수행하나, 허용 용량을 넘어 공백에 오래 노출되거나 과도한 가이딩을 지속하면 **신경 과부하와 역침식**을 겪는다."
      },
      {
        code: "CLASS // LM-P · B",
        tag: "공백 고유체 · 제1~2군",
        name: "환경형 · 생태형 고유체",
        sub: "비인간 변칙 현상 및 포식자",
        desc: "공백 내부의 이질 법칙 속에서 자생한 비인간 변칙체. 자아 없는 공간·규칙 현상(**LM-P 환경형**)과 공백 환경에 맞춰 진화한 비생물학적 포식자(**LM-B 생태형**)로 세분된다."
      },
      {
        code: "CLASS // LM-S",
        tag: "공백 고유체 · 최상위",
        name: "고위 고유체 (Sovereign)",
        sub: "미속박 지성 개체 · 기밀 분류",
        desc: "인간 이상의 지성과 고유한 법칙 체계를 지닌 순수 인외 개체로 추정되는 최상위 분류. 일반 요원 단말에서는 분류 코드 외 세부 생태 기록이 전면 비공개 처리되어 있다."
      }
    ],
    guidingStages: [
      {
        stage: "STAGE 01",
        name: "표면 조율",
        method: "가벼운 피부 접촉",
        target: "일반 에스퍼 일상 부하 해소",
        desc: "손이나 팔 등 일상적 접촉으로 조율 인자를 전달하는 기본 절차. 일반 에스퍼의 누적 침식 부하를 안정권으로 되돌린다."
      },
      {
        stage: "STAGE 02",
        name: "점막 동조",
        method: "입맞춤 이상 밀착 접촉",
        target: "고출력 에스퍼 · S급 변이체 제어",
        desc: "점막과 체온을 직접 맞대어 조율 효율을 끌어올리는 중급 절차. S급 변이체의 불안정한 코어를 진정시키기 위한 최소 의학적 단계다."
      },
      {
        stage: "STAGE 03",
        name: "심층 결합",
        method: "성적 결합 · 최대 완충",
        target: "임계 상태 · S급 변이체 휴면 유도",
        desc: "신경계와 체액을 전면 동조하는 최고 효율 절차. 고위험 변이체의 코어 폭주도를 안전하게 낮추기 위해 의학적으로 요구된다."
      }
    ],
    phenomena: [
      {
        code: "IMPRINT",
        name: "각인 (영구 신경 결속)",
        desc: "에스퍼가 자신의 이능 파장을 가이드의 신경에 직접 새기는 영구 결속. 에스퍼의 의지에 따라 일방적 각인도 성립한다. 각인된 에스퍼는 타인의 가이딩에 강한 거부 반응을 일으키며, 리메스는 각인 파트너를 공식 등록·정기 감찰 대상으로 관리한다."
      },
      {
        code: "FEEDBACK",
        name: "공명 과부하",
        desc: "심층 조율 중 두 사람의 신경 파장이 강하게 겹치며 **감각과 맥박이 서로에게 실시간으로 전이**되는 생리 현상."
      },
      {
        code: "BACK-EROSION",
        name: "역침식 낙인",
        desc: "가이드의 생체 필터 한계를 넘기면 피부에 검붉은 문양이 번진다. 가이딩 중단 및 B2 의무실 정화 치료 시 확산이 멈추나 **옅은 흔적이 영구 잔류**하며, 누적 면적이 신경 중추에 닿으면 **비가역적 침식**으로 전환된다."
      }
    ]
  },

  // 5. 페이지 03: 개체 아카이브 카테고리 메타 (비어있는 메뉴도 호기심 자극 연출)
  entityCategories: [
    { id: "ALL", label: "ALL", sub: "전체" },
    { id: "LM-H", label: "LM-H", sub: "공백 구역", emptyTitle: "기록 없음", emptyMsg: "열람 가능한 공백 기록이 없습니다." },
    { id: "LM-E", label: "LM-E", sub: "변이체", emptyTitle: "기록 없음", emptyMsg: "열람 가능한 변이체 기록이 없습니다." },
    { id: "LM-P", label: "LM-P", sub: "환경형", emptyTitle: "ARCHIVE SEALED // LM-P", emptyMsg: "현재 단말 권한으로 복호화된 환경형(제1군) 개체 문서가 없습니다. 추가 동기화 대기 중입니다." },
    { id: "LM-B", label: "LM-B", sub: "생태형", emptyTitle: "FIELD DATA PENDING // LM-B", emptyMsg: "현장회수국에서 이관된 생태형(제2군) 표본 기록이 아직 공개 아카이브에 등재되지 않았습니다." },
    { id: "LM-S", label: "LM-S", sub: "고위 고유체", emptyTitle: "ACCESS RESTRICTED // LM-S", emptyMsg: "최상위 고유체 분류는 상위 인가 없이 목록 및 존재 여부를 조회할 수 없습니다." }
  ],

  // 6. 개체 아카이브 문서 (객관적 기록 위주 · 스포일러 배제)
  entities: [
    {
      code: "LM-E-003",
      num: "003",
      category: "LM-E",
      categoryLabel: "S급 변이체 · 자진 격리",
      risk: "CRITICAL",
      clearanceLabel: "LEVEL 04",
      title: "서강우",
      alias: "구 S급 에스퍼 · 공식 각인 파트너 지정",
      department: "심층 격리동 B5 제1구역",
      image: "https://i.ibb.co/3yxw1J7Q/IMG-1978-pixel-signal.png",
      imageCaption: "CAM-B5-04 // OPTICAL SIGNAL FEED",
      metrics: [
        { label: "CONTAINMENT", value: "B5-CELL" },
        { label: "CORE STATUS", value: "UNSTABLE" },
        { label: "GUIDING REQ", value: "STAGE 2–3" },
        { label: "MONITORING", value: "감찰관 문현서" }
      ],
      summary: "2년 전 S급 공백 붕괴 사변 당시 사망 처리되었던 구 S급 에스퍼. 비가역적 변이체 상태로 생환해 스스로 리메스에 격리를 요청했으며, 공식 각인 파트너를 전담 가이드로 지정하는 조건을 내걸었다.",
      protocols: `1. 개체는 지하 B5 심층 격리실에 단독 수용하며, 감찰관 **문현서**의 실시간 모니터링 하에 지정된 전담 가이드의 접촉 조율을 허가한다.\n2. 공식 각인 개체 특성상 타인의 가이딩에 강한 거부 반응을 보이므로, 전담 가이드가 2~3단계 조율 가이딩을 집행해 **코어 폭주도를 0% 휴면 상태**까지 안정화한다.\n3. 공식 임무 목표는 코어 폭주도 0% 휴면 도달 시 **안전 폐기 절차**를 집행하는 것이다.\n4. 전담 가이드에게 역침식 낙인이 포착될 시 즉시 조율을 중단하고 B2 의무실 정화 치료를 병행한다.`,
      description: `2년 전 S급 공백 붕괴 사고(LM-H-014) 당시 파트너를 탈출구 밖으로 대피시키고 홀로 잔류해 실종·사망 처리되었던 S급 에스퍼 서강우의 변이 개체.\n\n코어가 영구 변질된 비가역적 상태이나 기본적인 인지와 의사소통 능력을 유지한 채 자발적으로 리메스에 출두해 격리를 요청했다. 능력 개방·감정 급변·가이딩 부재 시 **코어 폭주도**가 급상승하며, 변이 출력을 강하게 행사할수록 **변이율**이 비가역적으로 누적된다.\n\n물리적 격리 협조도는 높으나, [[코어 안정화 이후 예정된 안전 폐기 일정 및 상부 이관 내역은 일반 열람 범위에서 제외]]되어 있다.`,
      addendum: `[B5 관찰실 운용 메모]\n개체와 전담 가이드는 과거 공식 등록된 각인 파트너이자 연인 관계였으므로, 조율 과정에서 사적 감정 유착 징후가 발생할 가능성이 높다. 담당 감찰관은 실시간 모니터링 중 임무 불능 징후를 면밀히 기록할 것.`
    },
    {
      code: "LM-H-014",
      num: "014",
      category: "LM-H",
      categoryLabel: "S급 공백 붕괴 사변",
      risk: "RESTRICTED",
      clearanceLabel: "LEVEL 04",
      title: "2년 전 S급 공백 붕괴 구역",
      alias: "대외 발표명: 대형 지반 침하 사고",
      department: "작전 지휘부 · 봉쇄 종결 구역",
      metrics: [
        { label: "OCCURRED", value: "-2 YEARS" },
        { label: "GRADE", value: "S-CLASS" },
        { label: "CASE STATUS", value: "CLOSED" },
        { label: "CASUALTY", value: "서강우 (생환)" }
      ],
      summary: "2년 전 급격한 붕괴를 일으킨 고농도 S급 공백 사변 기록. 당시 투입되었던 S급 에스퍼 서강우가 파트너를 탈출시키고 홀로 고립되어 공식 사망 처리되었던 현장이다.",
      protocols: `1. 구역 외곽은 대외 위장 공사로 봉쇄되었으며, 인근 민간인 대상 인지 필터 증폭 및 기억 소거 조치가 완료되었다.\n2. 사변 당시 작전 교신 원본 및 세부 지휘 로그는 상위 기밀 서버로 이관되어 일반 접근이 제한된다.`,
      description: `도심 외곽에서 발생한 고위험 S급 단층 공간. 작전 도중 예기치 못한 급속 붕괴로 탈출구가 조기 폐쇄되었으며, 현장 에스퍼 서강우가 각인 파트너를 외부로 밀어낸 뒤 내부에 고립되었다.\n\n고농도 침식 환경에서 생존이 불가능하다는 기존 의학 소견에 따라 공식 사망 처리로 종결되었으나, 2년 뒤 해당 인물이 변이체 **LM-E-003**으로 생환함에 따라 구역 내 침식 잔류 데이터에 대한 재검토 요청이 계류 중이다.`,
      addendum: `[아카이브 시스템 주석]\n본 사변의 상세 통신 로그 일부가 [[상위 기밀 등급(LEVEL 02) 항목과 교차 참조]]되도록 설정되어 있습니다.`
    },
    {
      code: "LM-E-001",
      num: "001",
      category: "LM-E",
      categoryLabel: "변이체 선례 · 말소 기록",
      risk: "ARCHIVED",
      clearanceLabel: "LEVEL 02",
      title: "1차 변이 개체 기록 [손상]",
      alias: "신원 말소 // [DATA CORRUPTED]",
      department: "생체·조율 연구동 B4 (이관)",
      metrics: [
        { label: "PRECEDENT", value: "SEQ #01" },
        { label: "STATUS", value: "ARCHIVED" },
        { label: "INTEGRITY", value: "26.4%" },
        { label: "CLEARANCE", value: "LEVEL 02" }
      ],
      summary: "LM-E-003 이전에 존재했던 최초 변이 개체 선례의 잔존 색인. 본문 대부분이 상위 기밀로 덮어쓰기 처리되어 단편 헤더만 조회된다.",
      protocols: `1. 본 문서의 원본 생체 기록과 최종 처분 내역은 2등급 이상 인가 단말에서만 조회 가능하다.`,
      description: `LM-E 분류 체계가 신설되는 계기가 된 최초의 비가역적 변이 개체 기록.\n\n현재 공개 미러 노드에서는 개체 식별 번호와 이관 부서 외 모든 신원·관찰 일지가 [[데이터 말소 처리되어 확인 불가]] 상태다.`,
      addendum: `[복구된 색인 단편]\n> FILE_ID: LM-E-001 // STATUS: ~~CLOSED~~\n> NOTE: 세부 경위는 2등급 기밀 문서 참조.`
    },
    {
      code: "LM-E-002",
      num: "002",
      category: "LM-E",
      categoryLabel: "변이체 선례 · 말소 기록",
      risk: "ARCHIVED",
      clearanceLabel: "LEVEL 02",
      title: "2차 변이 개체 기록 [손상]",
      alias: "신원 말소 // [DATA CORRUPTED]",
      department: "생체·조율 연구동 B4 (이관)",
      metrics: [
        { label: "PRECEDENT", value: "SEQ #02" },
        { label: "STATUS", value: "ARCHIVED" },
        { label: "INTEGRITY", value: "38.1%" },
        { label: "CLEARANCE", value: "LEVEL 02" }
      ],
      summary: "LM-E-003 직전에 등재되었던 두 번째 변이 개체 선례 기록. 관련 기록 대다수가 봉인되어 있으며 색인 흔적만 남아 있다.",
      protocols: `1. 본 문서와 연관된 과거 담당 인원 및 조율 수치는 비공개 보관한다.`,
      description: `LM-E-001 이후 두 번째로 기록된 변이 개체 아카이브.\n\n임상 관측 본문과 처분 결과는 [[상위 보안 프로토콜에 의해 은폐]]되어 있으며, 후속 분류 번호로 **LM-E-003**이 이어진다는 연결 기록만 확인된다.`,
      addendum: `[복구된 색인 단편]\n> FILE_ID: LM-E-002 // NEXT_SEQ: LM-E-003\n> NOTE: 원본 로그는 2등급 기밀 서버로 이관됨.`
    }
  ],

  // 7. 페이지 04: 기밀 등급 체계
  // access: "OPEN" (공개) | "MANUAL" (수동 복호화 필요·비밀설정) | "SECRET" (완전 열람 불가)
  clearances: [
    {
      level: "LEVEL 05",
      code: "PUBLIC // COVER",
      title: "대외 위장 층위",
      target: "민간인 · 지상 위장 사옥 직원",
      access: "OPEN",
      summary: "리메스(LIMES)는 친환경 에너지·첨단 바이오 분야를 선도하는 다국적 기업이다. 도심에서 간헐적으로 발생하는 이상 사고는 지반 침하·가스 누출 등 일반 재해로 공식 발표된다."
    },
    {
      level: "LEVEL 04",
      code: "FIELD // STANDARD",
      title: "현장 작전 · 표준 격리 층위",
      target: "일반 에스퍼 · 가이드 · 현장/감찰 요원",
      access: "OPEN",
      summary: "공백의 실체, 에스퍼·변이체·가이드의 존재 분류, 조율 가이딩 3단계, 공식 각인 등록 및 정기 감찰 규정, 역침식 낙인 정화 치료, B1~B5 기본 시설 구조를 열람할 수 있다.\n\n표준 지침상 B5 격리실의 LM-E-003은 코어 폭주도 0% 도달 시 **안전 폐기**가 예정된 개체로 안내된다."
    },
    {
      level: "LEVEL 03",
      code: "RESTRICTED // CORE",
      title: "[봉인됨 — 3등급 핵심 기밀]",
      revealedTitle: "안전 폐기의 실체 · 변이 코어 적출 계획",
      target: "상부 추진 라인 · 핵심 연구 책임자",
      access: "MANUAL",
      warning: "주의: 3등급 기밀의 비인가 열람은 행정 심의 및 기억 소거 처분 사유입니다.",
      summary: "오지혁과 상부가 추진하는 **「안전 폐기」**의 실체는 안락사가 아닌 **변이 코어 적출**이다.\n\n전담 가이드의 조율 가이딩으로 변이체의 코어를 폭주도 0% 휴면 상태까지 완전히 잠재운 뒤 꺼내어, [[공백과 고위 고유체에 맞설 재단의 최상위 방어막이자 초고밀도 동력원으로 전용]]한다."
    },
    {
      level: "LEVEL 02",
      code: "RESTRICTED // GENESIS",
      title: "[봉인됨 — 2등급 핵심 기밀]",
      revealedTitle: "의도된 변이 유도 및 선례 LM-E-001 · 002",
      target: "최상위 보안 인가자 전용",
      access: "MANUAL",
      warning: "경고: 스포일러 및 핵심 내부 기밀이 포함되어 있습니다. 복호화 이력이 기록됩니다.",
      summary: "2년 전 발생한 **서강우(LM-E-003)의 공백 고립은 상부의 의도된 변이 유도**였다.\n\n재단 통제선을 넘은 S급 위력에 더해, 각인 이후 조직보다 연인을 우선하며 은퇴를 타진한 그를 잠재적 위협이자 희귀 코어 추출 대상으로 지목해 고립을 설계했다.\n\n본 등급 서버에는 서강우 이전의 선례인 **LM-E-001**과 **LM-E-002**의 잔존 기록이 함께 보관되어 있다."
    },
    {
      level: "LEVEL 01",
      code: "SEALED // EYES ONLY",
      title: "[데이터 말소 — 열람 불가]",
      target: "접근 권한 없음",
      access: "SECRET",
      secretCode: "ERR_0x01_HARDLOCK",
      secretHint: "물리 보안 키 미인식. 현재 아카이브 노드에서는 존재 내용 조회가 영구 차단되어 있습니다."
    },
    {
      level: "LEVEL 00",
      code: "SEALED // ZERO",
      title: "[데이터 말소 — 존재 확인 불가]",
      target: "인가 불가",
      access: "SECRET",
      secretCode: "ERR_0x00_NULL",
      secretHint: "최심부 암호화 계층. 비인가 접근 시도 시 단말 세션이 강제 거부됩니다."
    }
  ],

  // 8. 페이지 05: 연동 시나리오 (링크만 넣으면 즉시 활성화)
  scenarios: [
    {
      code: "CASE 01",
      tag: "B5 심층 격리동 // 전담 조율 임무",
      title: "돌아온 변이체와 B5의 조율",
      cast: "서강우 (LM-E-003) · 문현서 · 오지혁",
      desc: "2년 전 S급 공백 붕괴 현장에서 나를 밀어내고 사망 처리되었던 연인이, S급 변이체가 되어 스스로 리메스에 격리를 요청했다. 실시간 모니터링 아래, 그를 안전 폐기하기 위해 매일 B5 격리실로 들어가 조율해야 하는 임무가 시작된다.",
      url: "" // 나중에 봇 주소를 "" 사이에 넣으세요. 예: "https://..."
    }
  ],

  // 9. [확장용] 나만의 새 페이지 추가 슬롯 (아래 주석을 풀고 복사하면 좌측 메뉴에 페이지가 자동 생성됩니다)
  customPages: [
    /*
    {
      id: "extra-01",
      navNum: "06",
      navLabel: "외전 기록",
      eyebrow: "SUPPLEMENT // EXTRA LOGS",
      title: "비공식 외전 기록",
      lead: "여기에 새 페이지 상단 소개글을 작성합니다. [[검열 바]]도 그대로 작동합니다.",
      blocks: [
        {
          code: "LOG-01",
          title: "블록 제목 예시",
          sub: "부제목 / 날짜",
          body: "여기에 본문을 작성합니다.\n\n엔터를 두 번 치면 문단이 나뉩니다."
        }
      ]
    }
    */
  ]
};