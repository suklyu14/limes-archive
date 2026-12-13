/* ==========================================================================
   LIMES INTERNAL SERVER // DATABASE (archive.js)
   --------------------------------------------------------------------------
   [본문 서식 문법]
   - [[가릴 글씨]]   → 검정 검열 바 (클릭 시 해제 + 역추적 수치 상승)
   - **강조 글씨**   → 민트 강조
   - ~~취소 글씨~~   → 말소 취소선
   - 엔터 두 번      → 문단 나누기
   ========================================================================== */

window.LIMES_DATA = {
  // 1. 서버 기본 정보
  site: {
    code: "LIMES",
    fullName: "Liminal Incident Management & Entity Security",
    koreanName: "리메스",
    logoUrl: "https://i.ibb.co/Jjps5HCy/LIMES-2.png",
    nodeId: "MIRROR-KR04 // SUBNET-09",
    version: "KERNEL 5.18-BREACH",
    gateLine: "비인가 미러 노드로 접속됨. 모든 열람 및 복호화 이력은 감찰 서버에 기록될 수 있습니다.",
    serverPreamble: "일상 세계의 고유 물리 법칙이 찢어져 이질 법칙이 지배하는 단층 공간 「공백(Hollow)」을 봉쇄하고, 관련 개체와 인력을 통제하는 초국가적 기관 LIMES의 내부 기록 서버입니다. 대외적으로는 바이오·에너지 복합 기업으로 위장 운영됩니다.",
    ticker: [
      "LIMES INTERNAL NETWORK // UNSANCTIONED MIRROR",
      "COGNITIVE FILTER STATUS: NOMINAL",
      "FILE ACCESS LOGGING: ENABLED",
      "DOC-03 / DOC-02: MANUAL DECRYPTION REQUIRED",
      "BLACKBOX REC-H014: PIN ENCRYPTED",
      "DOC-01 / DOC-00: ACCESS RESTRICTED",
      "AMNESTIC REVIEW PROTOCOL: STANDBY"
    ],
    notice: "LIMES INTERNAL TERMINAL // 본 단말의 기록은 대외 유출이 금지되어 있으며, 3등급 이상 기밀에 대한 비인가 접근 시 행정 심의 대상이 됩니다."
  },

  // 2. 페이지 01: 시설 구획 (지상~B7 인터랙티브 단면)
  facilities: [
    {
      floor: "1F+",
      depth: "+00M",
      zone: "COVER CORP",
      clearance: "DOC-05",
      name: "지상 위장 본부 (리메스 바이오·에너지)",
      summary: "대외적으로 공개된 다국적 바이오·에너지 기업 사옥. 일반 사무직 및 대외 행정·홍보 부서가 상주한다.",
      details: [
        "지하 직통 보안 승강기는 생체 인식 및 4등급 이상 식별 카드 보유자만 호출할 수 있다.",
        "민간인 방문객 및 일반 직원은 지하 구역의 존재를 인지하지 못하도록 출입 동선이 완전 분리되어 있다."
      ],
      locked: false
    },
    {
      floor: "B1",
      depth: "-35M",
      zone: "OPS / GATE",
      clearance: "DOC-04",
      name: "중앙 보안 검문소 · 작전 지휘부",
      summary: "지하 시설 주 관문. 공백 발생 관제실과 현장 작전 지휘·브리핑 구역이 위치한다.",
      details: [
        "출입 인원 전원은 검문소 통과 시 파장 스캔 및 침식 부하 자동 계측을 거친다.",
        "신규 공백(LM-H) 봉쇄 지휘, 현장 에스퍼·가이드 페어 배치 및 작전 귀환 보고를 총괄한다."
      ],
      locked: false
    },
    {
      floor: "B2",
      depth: "-70M",
      zone: "AUDIT / MED",
      clearance: "DOC-04",
      name: "감찰동 · 특수 의무실 · 정화 치료동",
      summary: "내부 감찰 본부, 공식 각인 파트너 정기 감찰 구역 및 가이드 역침식 전담 의무 시설.",
      details: [
        "감찰동: 공식 각인 파트너의 정기 감찰, 심층 격리동 실시간 모니터링 및 행정 심의 접수를 담당한다.",
        "특수 의무실: 조율 가이딩 중 발생한 **역침식 낙인**의 확산을 멈추는 정화 치료 및 신경 안정 처치를 집행한다.",
        "정화 치료 후에도 옅은 흔적은 영구 잔류하며, 누적 면적이 신경 중추에 근접한 가이드는 즉시 현장 투입이 보류된다."
      ],
      locked: false
    },
    {
      floor: "B3",
      depth: "-115M",
      zone: "ANALYZE",
      clearance: "DOC-04",
      name: "공백 파장 분석실 · 변칙 시료 보관고",
      summary: "공백 구역에서 회수한 변칙 부산물과 이질 파장 데이터를 분석·보관하는 연구 구역.",
      details: [
        "기준 현실 규격으로 안정화된 일부 부산물은 지상 위장 기업의 차세대 에너지·바이오 라인으로 이관된다.",
        "고농도 시료 보관고는 납·합금 이중 차폐벽과 인지 필터 차단막으로 밀봉 관리된다."
      ],
      locked: false
    },
    {
      floor: "B4",
      depth: "-160M",
      zone: "BIO-LAB",
      clearance: "DOC-03",
      name: "생체·조율 연구동",
      summary: "에스퍼 코어, 가이드 조율 인자, 변이 개체 생체 반응을 정밀 연구하는 고보안 연구층.",
      details: [
        "4등급 이하 일반 현장 인원의 무단 출입이 엄격히 통제된다.",
        "고밀도 코어 계측 설비와 비공개 연구 구획이 배치되어 있으며, 세부 실험 기록은 별도 기밀 서버로 분리 관리된다."
      ],
      locked: false
    },
    {
      floor: "B5",
      depth: "-210M",
      zone: "DEEP CELL I",
      clearance: "DOC-04 / 03",
      name: "심층 격리동 제1구역 (활성 개체 수용)",
      summary: "고위험 변칙 개체 및 S급 변이체를 개별 차폐 셀에 수용하고 실시간 관찰·조율하는 구역.",
      details: [
        "강화 차폐 유리 너머 관찰실에서 감찰관이 모든 조율 가이딩 절차와 코어 수치를 실시간 모니터링한다.",
        "개체의 코어 폭주도 안정화 및 휴면 유도(안전 폐기 사전 절차)가 본 구역 내부 격리실에서 집행된다."
      ],
      locked: false
    },
    {
      floor: "B6",
      depth: "-255M",
      zone: "DEEP CELL II",
      clearance: "DOC-03",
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
      zone: "RESTRICTED",
      clearance: "LOCKED",
      name: "[ 열람 불가 ]",
      summary: "접근 권한이 부족하여 구역 정보를 조회할 수 없습니다.",
      details: [],
      locked: true
    }
  ],

  // 3. 페이지 02: 분류 · 규약 (목록 클릭 시 상세 문서창 열림)
  protocols: [
    {
      groupCode: "DIR-A",
      groupTitle: "존재 분류 색인",
      groupSub: "ENTITY & SUBJECT TAXONOMY",
      items: [
        {
          code: "TAX-01",
          name: "공백 (Hollow)",
          tag: "단층 공간",
          sub: "기준 물리 법칙 파손 구역",
          body: `일상 세계의 고유 물리 법칙이 찢어져 이질 법칙이 지배하는 실제 단층 공간.\n\n내부에서는 재래식 장비와 물리 상식이 정상 작동하지 않으며, 외부로 침식 파장과 자연적 **인지 필터**를 방출한다.`
        },
        {
          code: "TAX-02",
          name: "에스퍼 (Esper)",
          tag: "인간 · 가역적",
          sub: "이질 법칙 적응 개체",
          body: `공백의 이질 법칙에 적응해 이능력을 다루는 인간.\n\n능력 사용 시 체내에 일시적인 **침식 부하**가 누적되며, 가이드의 조율 가이딩을 받으면 정상 수치로 회복된다.`
        },
        {
          code: "TAX-03",
          name: "변이체 (Mutant · LM-E)",
          tag: "비가역적 변질",
          sub: "영구 코어 변이 생존자",
          body: `침식 한계에서 극소수 확률로 생존해 코어가 영구 변질된 개체. 비가역적 상태이므로 가이딩은 치료가 아닌 **코어 폭주도** 하강과 **변이율** 상승 지연(안정화) 작용만 일으킨다.\n\n• **코어 폭주도:** 능력 개방, 감정 급변, 가이딩 부재 시 상승하며 **0%에서 휴면 상태**에 도달한다.\n• **변이율:** 코어 출력이 높게 유지되거나 변이 능력을 강하게 쓸 때마다 비가역적으로 누적된다.`
        },
        {
          code: "TAX-04",
          name: "가이드 (Guide)",
          tag: "조율 인자 보유",
          sub: "생체 필터 · 규격 조율자",
          body: `뒤틀린 이질 파장과 생체 항상성을 원래 규격으로 되돌리는 **조율 인자** 보유자.\n\n고농도 침식을 일정 한계까지 완충하는 생체 필터 역할을 수행하며, 허용 용량을 넘어 공백에 오래 노출되거나 과도한 가이딩을 지속하면 **신경 과부하와 역침식**을 겪는다.`
        },
        {
          code: "TAX-05",
          name: "환경형 · 생태형 고유체",
          tag: "LM-P · LM-B",
          sub: "공백 내부 자생 변칙체",
          body: `공백 내부의 이질 법칙 속에서 자생한 비인간 변칙체.\n\n자아 없는 공간·규칙 현상(**LM-P 환경형**)과 공백 환경에 맞춰 진화한 비생물학적 포식자(**LM-B 생태형**)로 세분된다.`
        },
        {
          code: "TAX-06",
          name: "고위 고유체 (LM-S)",
          tag: "최상위 분류",
          sub: "세부 생태 비공개",
          body: `일반 환경형·생태형 규격을 벗어나는 최상위 변칙 지성체 분류.\n\n현재 단말 권한에서는 분류 코드 외 세부 관찰 기록 및 대응 수칙이 비공개 처리되어 있다.`
        }
      ]
    },
    {
      groupCode: "DIR-B",
      groupTitle: "조율 가이딩 규약",
      groupSub: "CALIBRATION GUIDING PROTOCOL",
      items: [
        {
          code: "CAL-01",
          name: "1단계 · 표면 조율",
          tag: "가벼운 접촉",
          sub: "일반 에스퍼 침식 부하 해소",
          body: `손이나 팔 등 가벼운 피부 접촉을 통해 조율 인자를 전달하는 기본 단계.\n\n일반 에스퍼의 일상적인 침식 부하를 정상 범위로 회복시키는 표준 절차다.`
        },
        {
          code: "CAL-02",
          name: "2단계 · 점막 동조",
          tag: "입맞춤 이상",
          sub: "고출력 개체 · S급 변이체 최소 기준",
          body: `입맞춤 이상의 점막 및 체온 밀착 접촉을 통해 조율 효율을 끌어올리는 중급 단계.\n\n불안정한 S급 변이체의 코어 출력을 제어하기 위해 의학적으로 요구되는 최소 기준이다.`
        },
        {
          code: "CAL-03",
          name: "3단계 · 심층 결합",
          tag: "성적 결합",
          sub: "최대 완충 · 임계 코어 진정",
          body: `신경계와 체액을 전면 동조하는 최고 효율 조율 단계.\n\n임계 상태에 근접한 S급 변이체의 **코어 폭주도**를 휴면 상태(0%)로 안정화하기 위해 의학적으로 적용된다.`
        }
      ]
    },
    {
      groupCode: "DIR-C",
      groupTitle: "특이 현상 및 행정 지침",
      groupSub: "PHENOMENA & INTERNAL DIRECTIVES",
      items: [
        {
          code: "PHN-01",
          name: "각인 (영구 결속)",
          tag: "공식 등록 대상",
          sub: "일방 성립 가능 · 정기 감찰",
          body: `에스퍼가 자신의 이능 파장을 가이드의 신경에 직접 새기는 영구 결속으로, 에스퍼의 의지에 따라 **일방적 각인**도 성립한다.\n\n각인된 에스퍼는 타인의 가이딩에 강한 거부 반응을 일으키며, 리메스는 각인 파트너를 **공식 등록·정기 감찰 대상**으로 지정해 관리한다.`
        },
        {
          code: "PHN-02",
          name: "공명 과부하",
          tag: "감각 · 맥박 전이",
          sub: "심층 조율 중 발생",
          body: `2~3단계 심층 조율 중 두 사람의 신경 파장이 강하게 겹치며 **감각과 맥박이 서로에게 실시간으로 전해지는 생리 현상**.`
        },
        {
          code: "PHN-03",
          name: "역침식 낙인",
          tag: "필터 한계 초과",
          sub: "정화 치료 필수 · 영구 잔류",
          body: `가이드의 생체 필터 한계를 넘기면 피부에 검붉은 **역침식 낙인**이 번진다.\n\n가이딩 중단 및 B2 의무실 정화 치료 시 확산은 멈추나 **옅은 흔적이 영구 잔류**하며, 누적 면적이 신경 중추에 닿으면 **비가역적 침식**으로 전환된다.`
        },
        {
          code: "ADM-01",
          name: "인지 필터 및 기억 소거 처분",
          tag: "보안 행정 지침",
          sub: "대외 은폐 및 내부 심의 규정",
          body: `공백 파장의 자연적 **인지 필터**와 재단의 **기억 소거제**를 병행해 대외 은폐를 유지한다.\n\n기억 소거 처분은 민간인 은폐 외에, 내부 요원이 **3등급 이상 핵심 기밀에 비인가 접근**하거나 **감정 유착으로 임무 불능 판정**을 받을 때 행정 심의를 거쳐 집행되는 최후 수단이다.`
        }
      ]
    }
  ],

  // 4. 페이지 03: 개체 기록 카테고리 메타
  entityCategories: [
    { id: "ALL", label: "ALL", sub: "전체" },
    { id: "LM-H", label: "LM-H", sub: "공백", emptyTitle: "NO RECORD // LM-H", emptyMsg: "열람 가능한 공백 기록이 없습니다." },
    { id: "LM-E", label: "LM-E", sub: "변이체", emptyTitle: "NO RECORD // LM-E", emptyMsg: "열람 가능한 변이체 기록이 없습니다." },
    { id: "LM-P", label: "LM-P", sub: "환경형", emptyTitle: "SEALED // LM-P", emptyMsg: "현재 단말 권한으로 열람 가능한 환경형 개체 기록이 없습니다." },
    { id: "LM-B", label: "LM-B", sub: "생태형", emptyTitle: "PENDING // LM-B", emptyMsg: "이관 완료된 생태형 표본 기록이 아직 조회되지 않습니다." },
    { id: "LM-S", label: "LM-S", sub: "고위 고유체", emptyTitle: "RESTRICTED // LM-S", emptyMsg: "권한 부족으로 해당 분류의 기록을 조회할 수 없습니다." }
  ],

  // 5. 개체 기록 (서강우 서술은 오직 LM-E-003에만 존재)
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
      description: `2년 전 S급 공백 붕괴 사고(LM-H-014) 당시 파트너를 탈출구 밖으로 대피시키고 홀로 잔류해 실종·사망 처리되었던 S급 에스퍼 서강우의 변이 개체.\n\n코어가 영구 변질된 비가역적 상태이나 기본적인 인지와 의사소통 능력을 유지한 채 자발적으로 리메스에 출두해 격리를 요청했다. 능력 개방·감정 급변·가이딩 부재 시 **코어 폭주도**가 급상승하며, 변이 출력을 강하게 행사할수록 **변이율**이 비가역적으로 누적된다.\n\n물리적 격리 협조도는 높으나, [[코어 안정화 이후 예정된 최종 처분 일정 및 상부 이관 내역은 일반 열람 범위에서 제외]]되어 있다.`,
      addendum: `[B5 관찰실 운용 메모]\n개체와 전담 가이드는 과거 공식 등록된 각인 파트너이자 연인 관계였으므로, 조율 과정에서 사적 감정 유착 징후가 발생할 가능성이 높다. 담당 감찰관은 실시간 모니터링 중 임무 불능 징후를 면밀히 기록할 것.`
    },
    {
      code: "LM-H-014",
      num: "014",
      category: "LM-H",
      categoryLabel: "S급 공백 붕괴 사변",
      risk: "RESTRICTED",
      clearanceLabel: "DOC-04",
      title: "S급 단층 급붕괴 구역",
      alias: "대외 발표명: 대형 지반 침하 사고",
      department: "작전 지휘부 · 봉쇄 종결 구역",
      metrics: [
        { label: "OCCURRED", value: "-2 YEARS" },
        { label: "GRADE", value: "S-CLASS" },
        { label: "CASE STATUS", value: "CLOSED" },
        { label: "CONTAINMENT", value: "SEALED" }
      ],
      summary: "2년 전 도심 외곽에서 발생해 예기치 못한 급속 붕괴를 일으킨 고농도 S급 공백 기록. 작전 도중 탈출구가 조기 폐쇄되며 내부 고립 인원이 발생했다.",
      protocols: `1. 구역 외곽은 대외 위장 공사로 봉쇄되었으며, 인근 민간인 대상 인지 필터 증폭 및 기억 소거 조치가 완료되었다.\n2. 사변 당시 작전 교신 원본 및 세부 지휘 로그는 별도 암호화 보관되어 일반 접근이 제한된다.`,
      description: `일상 세계의 물리 법칙이 광범위하게 붕괴하며 형성된 고위험 S급 단층 공간.\n\n진압 작전 도중 예기치 못한 급속 붕괴로 탈출구가 조기 폐쇄되면서 현장 투입 인원 중 S급 에스퍼 1인이 내부에 단독 고립되었다. 고농도 침식 환경에서 생존이 불가능하다는 표준 의학 소견에 따라 공식 사망·종결 처리되었다.`,
      addendum: `[아카이브 색인 메모]\n당시 최종 교신 블랙박스 파일(**REC-H014**)은 오디오 트랙이 손상된 채 **04 기밀 문서 보관고** 하단의 암호화 복구 단말로 분리 이관되어 있습니다.`
    },
    {
      code: "LM-E-001",
      num: "001",
      category: "LM-E",
      categoryLabel: "변이체 선례 · 손상 기록",
      risk: "ARCHIVED",
      clearanceLabel: "DOC-02",
      title: "1차 변이 개체 기록 [손상]",
      alias: "신원 말소 // [DATA CORRUPTED]",
      department: "생체·조율 연구동 B4 (이관)",
      metrics: [
        { label: "PRECEDENT", value: "SEQ #01" },
        { label: "STATUS", value: "ARCHIVED" },
        { label: "INTEGRITY", value: "26.4%" },
        { label: "CLEARANCE", value: "DOC-02" }
      ],
      summary: "LM-E 분류 체계에서 최초로 등재된 변이 개체 선례의 잔존 색인. 본문 대부분이 상위 기밀로 덮어쓰기 처리되어 단편 헤더만 조회된다.",
      protocols: `1. 본 문서의 원본 생체 기록과 최종 처분 내역은 2등급 이상 인가 단말에서만 조회 가능하다.`,
      description: `침식 한계를 넘긴 에스퍼가 사망하지 않고 비가역적 코어 변이를 일으킨 최초의 기록.\n\n현재 미러 노드에서는 개체 식별 번호와 이관 부서 외 모든 신원·관찰 일지가 [[데이터 말소 처리되어 확인 불가]] 상태다.`,
      addendum: `[복구된 색인 단편]\n> FILE_ID: LM-E-001 // STATUS: ~~CLOSED~~\n> NOTE: 원본 파일은 2등급 기밀 서버로 이관됨.`
    },
    {
      code: "LM-E-002",
      num: "002",
      category: "LM-E",
      categoryLabel: "변이체 선례 · 손상 기록",
      risk: "ARCHIVED",
      clearanceLabel: "DOC-02",
      title: "2차 변이 개체 기록 [손상]",
      alias: "신원 말소 // [DATA CORRUPTED]",
      department: "생체·조율 연구동 B4 (이관)",
      metrics: [
        { label: "PRECEDENT", value: "SEQ #02" },
        { label: "STATUS", value: "ARCHIVED" },
        { label: "INTEGRITY", value: "38.1%" },
        { label: "CLEARANCE", value: "DOC-02" }
      ],
      summary: "두 번째로 등재되었던 변이 개체 선례의 잔존 기록. 임상 본문과 최종 처분 내역이 봉인되어 있으며 색인 흔적만 남아 있다.",
      protocols: `1. 본 문서와 연관된 과거 담당 인원 및 조율 수치는 비공개 보관한다.`,
      description: `LM-E-001 이후 두 번째로 기록된 변이 개체 아카이브.\n\n임상 관측 본문과 최종 처분 결과는 [[상위 보안 프로토콜에 의해 은폐]]되어 있으며, 생체·조율 연구동으로 이관된 기록 코드만 잔존한다.`,
      addendum: `[복구된 색인 단편]\n> FILE_ID: LM-E-002 // STATUS: ~~ARCHIVED~~\n> NOTE: 원본 파일은 2등급 기밀 서버로 이관됨.`
    }
  ],

  // 6. 페이지 04: 기밀 문서 (05~00 전부 기본 닫힘)
  classifiedDocs: [
    {
      docId: "DOC-05",
      level: "LEVEL 05",
      tag: "PUBLIC // COVER",
      sealedTitle: "대외 위장 홍보 및 민간 은폐 지침서",
      target: "민간 · 지상 사옥 인원",
      access: "CLICK_OPEN",
      body: `대외적으로 공개되는 최하위 정보 층위.\n\n리메스(LIMES)는 친환경 에너지·첨단 바이오 분야를 선도하는 초거대 다국적 기업으로 공지된다. 도심에서 간헐적으로 발생하는 공백 관련 이상 사고는 지반 침하·가스 누출·노후 설비 결함 등 일반 재해로 처리하며, 인지 필터와 경량 기억 소거제를 병행해 대중의 인지를 통제한다.`
    },
    {
      docId: "DOC-04",
      level: "LEVEL 04",
      tag: "FIELD // STANDARD",
      sealedTitle: "현장 작전 및 표준 격리 운용 교범",
      target: "일반 에스퍼 · 가이드 · 현장/감찰/의무 요원",
      access: "CLICK_OPEN",
      body: `현장 작전과 일상 격리 업무 수행에 필요한 표준 기밀 문서.\n\n공백의 실체, 에스퍼·변이체·가이드의 존재 분류, 1~3단계 조율 가이딩 프로토콜, 공식 각인 등록 및 정기 감찰 규정, 역침식 낙인의 정화 치료 지침, B1~B5 기본 시설 구조와 표준 **「안전 폐기」** 절차를 포함한다.`
    },
    {
      docId: "DOC-03",
      level: "LEVEL 03",
      tag: "ENCRYPTED // CORE",
      sealedTitle: "[ 암호화됨 — 3등급 기밀 문서 ]",
      revealedTitle: "상부 운영 지시서 : 변이 코어 적출 및 전용 계획",
      target: "핵심 부서장 · 생체연구동 책임 라인",
      access: "MANUAL",
      warning: "경고: 3등급 기밀의 비인가 열람은 행정 심의 및 기억 소거 처분 사유입니다.",
      body: `현장 요원에게 공지되는 변이체 **「안전 폐기」** 절차의 실체는 안락사나 소멸이 아닌 **변이 코어 적출**이다.\n\n전담 가이드의 조율 가이딩으로 변이체의 코어를 **폭주도 0% 휴면 상태**까지 완전히 잠재운 뒤 온전히 적출하여, [[공백과 고위 고유체에 맞설 리메스 재단의 최상위 방어막이자 초고밀도 동력원으로 전용]]한다.`
    },
    {
      docId: "DOC-02",
      level: "LEVEL 02",
      tag: "ENCRYPTED // GENESIS",
      sealedTitle: "[ 암호화됨 — 2등급 기밀 문서 ]",
      revealedTitle: "전략 통제 문건 : 의도적 변이 유도 및 선례 이관 기록",
      target: "최상위 보안 인가자 전용",
      access: "MANUAL",
      warning: "최상위 보안 경고 — 강제 복호화 시 감찰 서버로 역추적 패킷이 전송됩니다.",
      body: `자연 발생 확률이 극도로 낮은 S급 변이 코어를 확보하고 통제 불가능한 고위험 인력을 처리하기 위해, 상부는 재단 통제선을 넘어서거나 조직 이탈 징후를 보이는 S급 에스퍼를 대상으로 **고농도 공백 고립을 통한 의도적 변이 유도**를 집행할 수 있다.\n\n본 등급 서버에는 관련 선례 개체인 **LM-E-001** 및 **LM-E-002**의 원본 이관 기록과 설계 지침이 보관되어 있다.`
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

  // 7. 암호화 블랙박스 교신 복구 파일 (PIN 입력 후 무전 플레이어 실행)
  // cue 종류: "roger" (무전 비프) | "static" (치지직 노이즈) | "alarm" (격벽 경보) | "cutoff" (채널 차단음) | "flatline" (신호 소멸)
  blackboxes: [
    {
      id: "REC-H014",
      pin: "0014",
      hint: "관련 공백 사변(LM-H) 식별 번호 4자리",
      title: "LM-H-014 최후 교신 블랙박스 복구본",
      meta: "CHANNEL 04 // DURATION 00:35.0 // AUDIO TRACK CORRUPTED",
      duration: 35.0,
      lines: [
        { time: 0.2,  tc: "00:00.2", speaker: "SYSTEM",  role: "sys",  cue: "static",   text: "BLACKBOX REC-H014 // 오디오 트랙 손상 — 신호 파형 및 텍스트 로그 복구 시작." },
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

  // 8. 페이지 05: 작전 로그 (추후 봇 링크 연결 공간)
  dispatches: [
    {
      code: "OP-003",
      tag: "SECTOR B5 // ACTIVE ASSIGNMENT",
      title: "LM-E-003 전담 조율 임무 기록",
      meta: "ASSIGNED CELL: B5-04 // MONITORING: LIVE",
      desc: "자진 격리를 요청한 S급 변이체 LM-E-003의 코어 안정화 및 안전 폐기 사전 절차를 기록한 실시간 작전 채널.",
      url: "" // 나중에 봇 링크를 "" 안에 넣으세요.
    }
  ],

  // 9. [확장용] 나만의 새 메뉴 페이지 추가 슬롯
  customPages: [
    /*
    {
      id: "extra-01",
      navNum: "06",
      navLabel: "추가 기록",
      eyebrow: "SERVER EXTENSION // EXTRA LOGS",
      title: "추가 문서 보관함",
      lead: "상단 안내 문구",
      blocks: [
        {
          code: "EXT-01",
          name: "항목 제목",
          tag: "분류 태그",
          sub: "부제목",
          body: "클릭 시 열람되는 상세 내용. [[검열 바]] 사용 가능."
        }
      ]
    }
    */
  ]
};