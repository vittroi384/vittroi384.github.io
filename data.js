window.PORTFOLIO = {
 "kinds": [
  {
   "id": "company",
   "name": "회사 업무",
   "org": "㈜아코스쿨"
  },
  {
   "id": "personal",
   "name": "개인 프로젝트",
   "org": ""
  },
  {
   "id": "past",
   "name": "이전 경력",
   "org": "㈜아이티아이즈"
  },
  {
   "id": "edu",
   "name": "교육",
   "org": "코멘토 부트캠프"
  }
 ],
 "projects": [
  {
   "slug": "tutorpay",
   "id": "3cfb103be8eb81ed9e9afc0f109d65a9",
   "flagship": true,
   "name": "TutorPay 강사 급여정산 시스템",
   "one": "현업 담당자들이 매일 쓰는 사내 정산 시스템, 강의 1,142건 운영 중(2026.12 기준)",
   "problem": "단가표가 바뀌면 이미 지급한 과거 정산까지 다시 계산됨",
   "solution": "단가표 버전제 + 저장 시점 금액 스냅샷으로 지난 정산 고정",
   "facts": [
    "기존 시트 558건을 재계산 값과 대조해 불일치 0건 확인 후 이전",
    "현업 요청 22건을 v0.1~v0.12로 반영",
    "테이블 15개, 마이그레이션 18개, 통합 테스트 단언 102"
   ],
   "kind": "company",
   "title": "TutorPay — 강사 배정·급여정산 관리 시스템",
   "summary": "담당자 3명이 매일 쓰는 사내 정산 시스템(강의 1,142건, 2026.12 기준). 출강 수업의 강사 배정 → 단가 자동 계산 → 월별 정산·명세서 → 통합보고서를 한 곳에서 처리하고, 전환 뒤 현업 요청 22건을 버전별로 반영 (Next.js 15 + Drizzle + PostgreSQL, Docker 배포).",
   "role": "도메인 모델링(단가표·세금구분·정산 잠금) → DB 스키마(테이블 15개)·마이그레이션 18개 → 서버 액션 기반 CRUD·변경 이력 → 시트→DB 이전 파이프라인 → AWS 배포 구성(EC2·S3·IAM)·백업·서버 이전 절차.",
   "people": "",
   "status": "사내 실무 사용 중(담당자 3명, 누적 강의 1,142건·교육 인원 11,334명, 2026.12 기준). 2026.08~10 현업 요청 22건 v0.1~v0.12로 반영. 2026.09 AWS 이전 (EC2 + Docker Compose + Caddy, PostgreSQL 16, S3 백업)",
   "stack": [
    "TypeScript",
    "Next.js",
    "React",
    "PostgreSQL",
    "Docker",
    "Linux"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutor-pay/main/assets/dashboard.png",
     "cap": "대시보드, 가상 샘플 데이터"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutor-pay/main/assets/lectures.png",
     "cap": "강의배정"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutor-pay/main/assets/settlement.png",
     "cap": "정산"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutor-pay/main/assets/reports.png",
     "cap": "통합보고서"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutor-pay/main/assets/architecture.png?v=4",
     "cap": "TutorPay 시스템 아키텍처"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutor-pay/main/assets/erd.png",
     "cap": "ERD, 테이블 15개"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutor-pay/main/assets/flow-payroll.png",
     "cap": "급여 데이터 흐름"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutor-pay/main/assets/flow-equipment.png",
     "cap": "교구 데이터 흐름"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "강사 배정·단가·정산을 구글 시트 여러 장으로 관리하다 보니 단가 개편마다 과거 정산이 뒤바뀌었고, 강사 지급 명세서는 따로 없었다. 급여 규칙을 코드와 마이그레이션으로 관리하고, 금액은 저장 시점에 스냅샷으로 고정 하는 것이 설계의 중심. 원칙은 \"시스템이 원본, 시트·엑셀은 사본\". 공개 저장소에는 가상 샘플 데이터만 들어 있고, 가상 데이터로 다시 적재한 사본이라 커밋 이력이 압축되어 있다."
      },
      {
       "t": "h",
       "text": "문제"
      },
      {
       "t": "list",
       "items": [
        "강사 112명·강의 558건(이전 당시)을 시트 7장으로 관리 — 단가표가 바뀌면 수식이 과거 행까지 다시 계산되어 이미 지급한 금액과 어긋남",
        "세금구분(사업소득 3.3% / 기타소득 8.8% / 비과세)·지역 특례·차시 구간 차등 같은 규칙이 사람 머릿속에만 있음",
        "결측 칸이 0원으로 계산되고, 같은 콘텐츠가 표기마다 따로 집계됨",
        "매달 시트를 옮겨 가며 관리해 데이터 유실 걱정이 있었고, 강사에게 주는 지급 명세서가 없었음"
       ]
      }
     ]
    },
    {
     "h": "주요 기능",
     "blocks": [
      {
       "t": "list",
       "items": [
        "강의배정: 일자별 등록·복제, 강사·기관·콘텐츠 연결, 강사 미배정 등록, 완료/지급 체크, 캘린더 뷰",
        "단가 자동 계산: 등급 × 지급유형 × 역할 × 지역 그룹 단가표 + effective_from 버전 관리 → 저장 시점의 단가·세전·세후·세금 구분을 강의 행에 스냅샷 (이후 개편이 과거를 바꾸지 않음)",
        "급여 규칙 = 마이그레이션: 차시 구간 차등·지역 특례·요율 개편이 각각 SQL 마이그레이션 파일로 남아 \"언제 무엇이 바뀌었는가\" 가 기록됨",
        "정산·명세서: 강사별 월 정산, 명세서 인쇄, 엑셀 내보내기(exceljs), 월 정산 확정 잠금(확정 후 일반 계정의 강의 등록·수정·삭제·지급 변경 차단, 최종 관리자만 변경 가능)",
        "변경 이력·복원: 강의·정산·마스터 변경을 before / after jsonb 로 기록, 삭제한 행은 이력에서 복원(단가표 버전 제외)",
        "권한 3단계: 관리자 / 실무자 / 조회 전용 — Google OAuth(next-auth v5) + 이메일 화이트리스트",
        "마스터: 강사(등급·지역·서류 파일), 기관·콘텐츠(표준명 + 별칭), 교구 재고·대여(강의와 연동)",
        "시트 → DB 이전 도구: Python(openpyxl) 로 xlsx → JSON 추출 후 재계산 대조 → 불일치는 보고만 하고 공란은 임의로 보정하지 않음",
        "통합보고서·대시보드: Recharts 차트"
       ]
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "아키텍처"
      },
      {
       "t": "list",
       "items": [
        "사용 기술 (코드 기준): TypeScript 5.9, Next.js 15.5 (App Router, Server Actions), React 19, Drizzle ORM + drizzle-kit, PostgreSQL 16, next-auth 5(Google), Tailwind CSS 4, Recharts, exceljs, Docker Compose, Caddy 2, AWS(EC2 · S3 · Route 53 · IAM, RDS 전환 옵션), Python 3 + openpyxl(이전 스크립트)"
       ]
      },
      {
       "t": "h",
       "text": "데이터 모델"
      },
      {
       "t": "list",
       "items": [
        "단가 기준: grades · pay_types · rate_tables(버전, effective_from) · rate_items(칸). 차시 구간 단가는 amount / amount_after / tier_limit 세 컬럼으로 표현",
        "강의(핵심): lectures — 강사 1명 = 1행. unit_price · gross_amount · net_amount · tax_type 이 저장 시점 스냅샷. instructor_id NULL = 미배정",
        "사람·기관: instructors · instructor_files · institutions · contents · content_aliases(입력 시 표준명으로 치환, 처음 보는 표기는 needs_review)",
        "교구: equipment · equipment_rentals — 가용 재고는 컬럼이 아니라 계산값(총보유 − 대여중 − 수리 − 폐기), lecture_id 로 강의와 연동",
        "운영: users(role) · audit_logs(before/after jsonb) · settlement_locks(year + month 복합키)",
        "참조 무결성: 강의가 연결된 강사·기관은 FK restrict 로 삭제 거부. 단가 항목·별칭·첨부는 부모에 cascade. lectures.pay_type · content 는 FK 가 아니라 값으로 보관 — 마스터를 나중에 고쳐도 과거 강의 행이 바뀌지 않게 하기 위한 선택"
       ]
      },
      {
       "t": "h",
       "text": "데이터 흐름"
      },
      {
       "t": "list",
       "items": [
        "입력 정리: 콘텐츠 별칭 → 표준명, 차시 공란·단가 누락·미배정·등급 미등록은 경고로 노출",
        "단가 결정: 적용 시작일 ≤ 강의일 중 최신 버전 선택 → 등급 × 지급유형 × 역할 칸(강사 지역 그룹 칸 우선) → 경계 차시까지 기본 단가, 이후 구간 단가(0.5차시 비례)",
        "세후: 세금 구분별 원 단위 절사, 교통비는 실비지급(비과세, 전액)과 정액지급(3.3% 원천징수)으로 나눠 세후에 합산. 규칙 도입 전(2026.10 이전) 강의는 기존대로 전액",
        "스냅샷 저장: 계산은 서버에서만 다시 수행(화면에서 넘어온 금액은 신뢰하지 않음), 조회 시 재계산하지 않음",
        "정산: 월 합계 → 일괄 지급 → 월 확정 잠금. 잠긴 달은 트랜잭션 안에서 assertMonthUnlocked 가 일반 계정의 등록·수정·삭제·지급 변경을 거부하고, 최종 관리자만 변경 가능"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "계산",
         "title": "스냅샷 원칙 — 저장 시 금액 확정, 이후 소급 없음",
         "why": "정산은 \"그때 그 규칙으로 계산한 값\" 이어야 한다"
        },
        {
         "area": "계산",
         "title": "단가표 버전제 — 개편은 새 버전 추가로만",
         "why": "과거 버전을 덮어쓰지 않아 어느 날짜든 같은 결과를 재현"
        },
        {
         "area": "검증",
         "title": "이전 완료 조건 = 558건 재계산 대조 불일치 0건",
         "why": "전환 신뢰 확보, 요율 개편 뒤에도 같은 대조를 재실행"
        },
        {
         "area": "무결성",
         "title": "강사·기관 삭제는 강의 연결 시 DB 제약으로 거부",
         "why": "급여 기록 보호를 애플리케이션이 아니라 FK 로 보장"
        },
        {
         "area": "배포",
         "title": "마이그레이션은 컨테이너 시작 시 자동 적용 + 배포 전 3중 검증 — 빈 DB 생성·재실행 멱등은 CI 가 매 푸시마다, 운영 DB 사본 적용은 수동",
         "why": "급여 규칙이 마이그레이션이므로 실패가 곧 서비스 중단"
        },
        {
         "area": "인프라",
         "title": "앱은 접속 문자열 외 인프라 의존 없음 — 같은 compose 가 EC2 단독과 RDS 분리 구성 모두에서 동작",
         "why": "서버를 옮겨도 코드 변경 없이 .env 와 DNS 만 바꾸면 되도록"
        },
        {
         "area": "구조",
         "title": "구글 시트 7장을 DB 로 완전 이전, 시스템 = 원본",
         "why": "시트 수식의 소급 재계산·중복·결측 0원 처리 문제 제거"
        },
        {
         "area": "계산",
         "title": "금액은 서버에서만 계산, 클라이언트 값은 표시용",
         "why": "화면에서 넘어온 금액은 신뢰하지 않는다"
        },
        {
         "area": "데이터",
         "title": "시트 결측은 임의 보정 없이 경고로 노출",
         "why": "추정값이 급여에 섞이는 것보다 사람이 검수하는 편이 안전"
        },
        {
         "area": "세금",
         "title": "세금 구분을 강의 행마다 저장(3.3 / 8.8 / 0%)",
         "why": "같은 강사도 건별로 소득 구분이 달라지고, 이것도 스냅샷 대상"
        },
        {
         "area": "이력",
         "title": "강의·정산·마스터 변경을 audit_logs 에 before / after 로 기록, 삭제는 복원 가능",
         "why": "급여 데이터는 \"누가 언제 무엇을 바꿨는지\" 를 항상 확인할 수 있어야 한다"
        },
        {
         "area": "보안",
         "title": "IAM 은 MFA 필수 · 액세스 키 미발급, S3 업로드는 EC2 인스턴스 역할, 청구 알림 설정",
         "why": "서버에 장기 자격 증명을 두지 않는다"
        },
        {
         "area": "네트워크",
         "title": "Caddy 는 443 만 사용, TLS-ALPN 챌린지로 인증서 발급",
         "why": "80 포트를 쓸 수 없는 서버 조건에서도 자동 TLS 유지"
        }
       ]
      },
      {
       "t": "list",
       "items": [
        "서버 액션 기반 CRUD: REST 라우트 대신 서버 액션으로 폼 → 검증 → DB 를 한 파일에서 — 페이지 13개 규모에서는 API 계층을 따로 두는 비용이 더 컸다",
        "설계 결정 전체 18건과 상세는 저장소 docs/DESIGN.md 에 정리했다"
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "Phase 1: 도메인 모델링 · 시트 → DB 이전",
         "problem": "기존 시트를 그대로 믿을 수 없음(결측·오타·표기 변형)",
         "solution": "공란은 채우지 않고 경고로 남기고, 차이가 나는 행만 보고서로 추려 사람이 판단. 558건 불일치 0건을 완료 조건으로 설정"
        },
        {
         "tag": "Phase 1: 도메인 모델링 · 시트 → DB 이전",
         "problem": "같은 콘텐츠가 표기마다 따로 집계됨",
         "solution": "표준명 + 별칭 테이블, 처음 보는 표기는 검수 필요로 자동 등록"
        },
        {
         "tag": "Phase 2: 운영 기능 — 권한 · 이력 · 정산 잠금",
         "problem": "강사를 정하기 전에 강의부터 잡아야 하는 실무 흐름",
         "solution": "instructor_id NULL 허용(미배정), 단가 0 으로 저장했다가 강사 지정 시 재계산"
        },
        {
         "tag": "Phase 2: 운영 기능 — 권한 · 이력 · 정산 잠금",
         "problem": "교구 대여 용도가 자유 입력이라 표기 변형이 계속 생김",
         "solution": "고정 5종으로 제한하고, 기존 값은 마이그레이션 2개로 정리"
        },
        {
         "tag": "Phase 3: 요율 개편 · 세금 구분",
         "problem": "마이그레이션 하나가 실패해 앱 컨테이너가 재시작을 반복, 프록시가 502 를 반환",
         "solution": "배포 전 3중 검증을 절차로 고정: 기존 DB 적용 · 재실행 무해(멱등) · 빈 DB 에서 처음부터 전체 생성. 세 경우 모두 완료 로그를 확인한 뒤에만 배포"
        },
        {
         "tag": "Phase 3: 요율 개편 · 세금 구분",
         "problem": "빈 DB 검증에서 새 설치 시 개편 단가표가 비는 잠복 버그 발견",
         "solution": "시드가 개편 버전까지 보장하도록 수정(서버 이전 시 그대로 재현 가능)"
        },
        {
         "tag": "Phase 4: AWS 이전 (2026.09)",
         "problem": "사용자에게 주소 변경을 알리지 않고 서버를 바꿔야 함",
         "solution": "서버 이전보다 도메인 전환을 먼저 끝내 두고 HSTS 적용, 이후 이전은 DNS 레코드 한 줄 교체로 끝나게 함"
        },
        {
         "tag": "Phase 4: AWS 이전 (2026.09)",
         "problem": "새 서버에서 마이그레이션 상태가 어긋날 위험",
         "solution": "3중 검증의 \"빈 DB 에서 처음부터 전체 생성\" 을 통과한 구성만 배포하므로, 덤프 복원·신규 설치 어느 쪽이든 같은 스키마에 도달"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "소스 약 20,000줄 (.tsx 12,400 · .ts 7,200 · SQL 310 · Python 460), 페이지 13개, 테이블 15개, 마이그레이션 18개",
        "단위 테스트 43건(calc.ts 순수 함수 — 버전 선택·지역 칸·차시 구간·세금 절사·경고 규칙, node:test) + 시드를 적재한 DB 대상 통합 테스트 약 1,300줄 (node:assert 단언 102)",
        "GitHub Actions CI(2026.10): 타입 검사 · 단위 테스트 → Postgres 서비스 컨테이너에서 빈 DB 전체 생성 · 재실행 멱등 · 가상 시드 적재 · 통합 테스트",
        "이전 검증: 기존 시트 558건 재계산 대조 불일치 0건 → 이후 강의 1,142건 운영 중(2026.12 기준)",
        "사내 실무 사용 중(담당자 3명, 누적 강의 1,142건·교육 인원 11,334명, 2026.12 기준)",
        "2026.08~10 현업 요청 22건 v0.1~v0.12로 반영",
        "강사 112명·강의 558건(이전 당시)을 시트 7장으로 관리",
        "설계 결정 전체 18건과 상세는 저장소 docs/DESIGN.md 에 정리했다"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "h",
       "text": "Phase 1: 도메인 모델링 · 시트 → DB 이전"
      },
      {
       "t": "list",
       "items": [
        "시트에 섞여 있던 \"등급 / 지급유형 / 역할 / 세금구분\" 을 테이블로 분리하고, 단가표에 적용 시작일을 넣어 개편을 버전으로 관리",
        "Python 추출 스크립트로 xlsx → 정규화 JSON → 시드 적재. 시트의 캐시값과 새 규칙으로 재계산한 값을 행 단위로 대조"
       ]
      },
      {
       "t": "h",
       "text": "Phase 2: 운영 기능 — 권한 · 이력 · 정산 잠금"
      },
      {
       "t": "list",
       "items": [
        "권한 3단계(관리자 / 실무자 / 조회 전용), 초기 관리자는 화면에서 끌 수 없게 해 전원 잠금 사고 방지",
        "서버 액션이 변경 전후를 audit_logs 에 기록(강의·정산은 같은 트랜잭션, 단건 CRUD 는 직후 별도 기록), 삭제 행은 이력에서 복원",
        "월 정산 확정 잠금 — 잠긴 달은 트랜잭션 안에서 일반 계정의 쓰기 거부, 최종 관리자만 변경 가능",
        "교구 재고·대여를 강의와 연동(강의 저장 시 대여 자동 생성, 강의 삭제 시 함께 정리)"
       ]
      },
      {
       "t": "h",
       "text": "Phase 3: 요율 개편 · 세금 구분"
      },
      {
       "t": "list",
       "items": [
        "차시 구간 차등(경계 차시 이후 다른 단가)·지역 그룹 일괄 단가·신규 지급유형을 마이그레이션으로 반영, 적용일 이전 강의는 스냅샷 덕에 영향 없음",
        "세금 구분을 강의 행마다 저장(사업소득 3.3% 기본 / 기타소득 8.8% / 비과세), 명세서에 구분 표기",
        "다음 개편은 관리자가 단가표 화면에서 새 버전을 직접 추가하도록 폼 확장"
       ]
      },
      {
       "t": "h",
       "text": "Phase 4: AWS 이전 (2026.09)"
      },
      {
       "t": "list",
       "items": [
        "9월 초 기존 서버에서 AWS 로 이전. EC2 + Docker Compose 한 벌로 앱·DB·리버스 프록시를 기동하고, DB 는 DATABASE_URL 만 바꾸면 RDS 로 분리되도록 구성",
        "백업은 cron pg_dump | gzip → S3. 인증은 EC2 인스턴스 역할로 해서 서버에 액세스 키를 두지 않음",
        "IAM: MFA 필수, 액세스 키 미발급, 청구 알림. 계정을 회사 총괄 계정 아래에 두어 개인 계정 의존 제거",
        "이전 절차: 도메인을 먼저 DNS 레코드로 고정 → 새 서버에 .env · 덤프 복원 → 화면 확인 → A 레코드만 교체. 코드 변경 없이 전환했고, 되돌리기 경로는 A 레코드 원복으로 두었다"
       ]
      },
      {
       "t": "h",
       "text": "Phase 5: 공개판 정리 (2026.09)"
      },
      {
       "t": "list",
       "items": [
        "실데이터 시드를 가상 데이터로 교체, 스크린샷 전부 가상 데이터로 촬영",
        "ERD · 데이터 흐름도 · 설계 결정 기록을 저장소 문서로 정리"
       ]
      },
      {
       "t": "h",
       "text": "Phase 6: 실무 운영"
      },
      {
       "t": "list",
       "items": [
        "이전 당시 558건에서 강의 1,142건(2026.12 기준)까지 운영",
        "웹 전환으로 매달 시트를 옮기며 생기던 데이터 유실 걱정이 사라졌고, 원래 없던 지급 명세서를 새로 만들어 강사가 서명할 수 있게 됨",
        "실무에서 들어온 단가 수정 요청은 단가표에 새 버전을 추가해 처리 → 이미 확정된 지난 정산 금액은 스냅샷으로 그대로 유지. 처음 설계한 단가표 버전제·금액 스냅샷이 실제 운영에서 그대로 쓰였다",
        "현업 담당자들의 요청 22건을 요청 대장으로 접수 → 우선순위 지정 → 버전(v0.1 → v0.12)으로 배포하며 전부 반영 (2026.08~10)",
        "강의 배정(5): 강사 미배정 등록, 강의 삭제 시 교구 대여 기록 함께 정리, 오름차순·내림차순 정렬, 24시간제 시간 입력, 일별 강의 완료 체크",
        "교구(6): 용도별 대여 기록 보기, 대여·반납을 담당자가 직접 처리(2건), 용도 항목 조정(강사연구용·타기관 대여용 추가, 특정 사업용 항목 삭제, 2건), 교구 검색",
        "강사(2): 프로필(사진·특기 교구·이력), 파일 업로드",
        "문서·편의(3): 명세서 강사 서명란, 강의 배정 기록 시트 연동, 입력란 한글 기본"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "실무 데이터를 이전해 실제로 쓰이는 시스템 으로 만들었다. 이전 스크립트가 시트의 결측·표기 변형을 경고로 여러 건 잡아냈다(금액 대조 불일치는 0건)",
        "\"과거 정산이 바뀌지 않는다\" 라는 요구를 스냅샷 + 단가표 버전 + 확정 잠금 세 가지로 구조에 반영했다. 마감한 달은 최종 관리자만 변경할 수 있다",
        "급여 금액에 닿는 경로는 DB 제약과 트랜잭션에서 지켰다 — 삭제 거부는 FK, 잠금은 트랜잭션 안 검사, 금액은 서버 재계산",
        "장애 경험을 절차(3중 검증)로 정리했고, 그 절차 중 둘을 CI 로 옮겼다 — 수동 절차로 잠복 버그를 잡아낸 뒤 자동화했다"
       ]
      },
      {
       "t": "h",
       "text": "트레이드오프"
      },
      {
       "t": "list",
       "items": [
        "pay_type · content 를 값으로 보관해 과거 행을 보호한 대신, 마스터와의 정합성은 입력 단계(별칭 치환·검수 필요)에서 맞춘다",
        "서버 액션 중심이라 외부 연동용 API 는 내보내기 한 곳뿐이다 — 연동 요구가 생기면 읽기 API 를 분리할 계획"
       ]
      },
      {
       "t": "h",
       "text": "다음 단계"
      },
      {
       "t": "list",
       "items": [
        "교구 개체 단위(바코드) 추적 — 설계 완료",
        "외부 접수 폼 → 접수함 → 관리자 확정 흐름"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/tutor-pay"
    }
   ]
  },
  {
   "slug": "bid",
   "id": "361b103be8eb80ceac7dc65e689b2fcb",
   "flagship": true,
   "name": "입찰공고 자동화·영업관리",
   "one": "12곳의 입찰·지원사업 공고를 모아 회사 관련만 추천하고 영업 진행까지 관리하는 사내 시스템, v4.0 Spring Boot",
   "problem": "실제 1주 수집이 공고 약 1만 3천 건이라 목록에서 회사 공고를 찾기 어려움",
   "solution": "실제 데이터로 키워드를 보강하고 관련 공고 정의를 한 곳에 둬 1,685건만 기본 표시",
   "facts": [
    "Apps Script(v2.0) → GCP(v3.0) → AWS 통합(v3.x) → Spring Boot(v4.0)",
    "공고 검색 하루 30분~1시간 → 한 달 약 1시간(사업팀장 확인)",
    "자동 테스트 312개(Testcontainers)"
   ],
   "kind": "company",
   "title": "입찰공고 자동화·영업관리 (사내 영업관리 시스템, v4.0)",
   "summary": "공공 API·기관 게시판 12곳의 입찰·지원사업 공고를 수집·정제·분류하고 영업 진행(관심 → 검토 → 제출 → 수주)까지 관리하는 사내 영업관리 시스템. Apps Script(v2.0) → GCP(v3.0) → AWS 통합(v3.x)을 거쳐 v4.0에서 Spring Boot로 재구축.",
   "role": "요구사항 정의 → 출처·API 조사 → 데이터 모델·수집 설계 → 백엔드·화면 구현 → 실제 데이터 검증 → 배포·운영.",
   "people": "",
   "status": "2026.05 ~ 현재 사내 영업팀 실사용 · 2026.12 v4.0 배포 (AWS EC2)",
   "stack": [
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "Flyway",
    "JavaScript",
    "three.js",
    "Docker",
    "AWS EC2",
    "Grafana",
    "Google Apps Script",
    "Looker Studio"
   ],
   "images": [
    {
     "src": "assets/bid-v4-notices.png",
     "cap": "공고 목록, 회사 관련만 기본·강원제한·소액수의·강원교육 표시"
    },
    {
     "src": "assets/bid-v4-detail.png",
     "cap": "공고 상세, 마감·첨부·같은 공고 다른 출처와 영업 진행(영업 기록은 예시 데이터)"
    },
    {
     "src": "assets/bid-v4-board.png",
     "cap": "파이프라인, 관심 → 검토중 → 제출 → 수주(예시 데이터)"
    },
    {
     "src": "assets/bid-v4-calendar.png",
     "cap": "일정, 마감 달력"
    },
    {
     "src": "assets/bid-v4-collect.png",
     "cap": "수집 현황, 출처별 상태·건수"
    },
    {
     "src": "assets/bid-v4-mobile.png",
     "cap": "모바일 공고 목록"
    },
    {
     "src": "assets/bid-v4-login.gif",
     "cap": "로그인, three.js 3D 장면"
    },
    {
     "src": "assets/bid-v4-architecture.png",
     "cap": "시스템 아키텍처"
    },
    {
     "src": "assets/bid-v4-erd.png",
     "cap": "데이터 모델(ERD)"
    },
    {
     "src": "assets/bid-v4-flow.png",
     "cap": "수집 데이터 흐름"
    },
    {
     "src": "assets/bid-1.png",
     "cap": "v2.0 Looker Studio 대시보드"
    },
    {
     "src": "assets/bid-2.png",
     "cap": "v2.0 ETL 구조"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "영업팀이 매일 정부 부처/기관 사이트를 수동 검색하던 작업을 6개 공공 API + Google Apps Script로 자동화한 ETL 파이프라인(v1.0 → v2.0)에서 시작해, GCP(v3.0) → AWS 통합(v3.x)을 거쳐 v4.0에서 Spring Boot 기반 사내 영업관리 시스템으로 재구축."
      },
      {
       "t": "p",
       "text": "리뉴얼 전(v1.0 ~ v3.x): Apps Script + 시트 + Looker Studio로 6개 출처를 6시간마다 수집 → v3.0에서 수집은 Cloud Run, 적재는 BigQuery로 옮겨 6분 실행 제한·시트 병목 해소 → 2026.09~10 비용·관리 부담을 줄이려 강사관리 시스템(TutorPay)이 있는 AWS EC2로 통합."
      },
      {
       "t": "p",
       "text": "남은 한계: 수집·적재만 하는 파이프라인이라 영업팀이 공고를 고르고 진행을 관리하는 화면이 없고, 같은 공고 묶기·마감일 보완이 불가 → v4.0에서 수집 12곳, 회사 관련 공고 추천, 영업 파이프라인까지 한 시스템으로."
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "수집 (출처 12곳)"
      },
      {
       "t": "list",
       "items": [
        "공공데이터포털 API: 나라장터 입찰·사전규격·낙찰, 기업마당, 보조금24, 국고보조 공모, K-Startup, 과기정통부",
        "KOCCA API(별도 키)",
        "게시판·RSS(robots 확인, 사이트당 1초 간격): 강원도청, 강원테크노파크, 강원 교육지원청",
        "출처마다 따로 실행·기록, 실패한 출처는 다음 실행에서 그 구간만 다시 받음"
       ]
      },
      {
       "t": "h",
       "text": "정제"
      },
      {
       "t": "list",
       "items": [
        "출처마다 다른 필드·날짜 형식을 한 형식으로 정규화",
        "제외 키워드·분야 키워드로 분류, 강원 지역제한·소액수의·강원 교육기관 표시",
        "상세 페이지·한글(hwpx)·PDF 첨부에서 접수 마감 추출, 그림뿐인 공고는 OCR 후 \"마감 확인 필요\" 표시",
        "나라장터 차수 통합(정정·취소 표시), 사전규격 ↔ 본공고 연결, 출처가 다른 같은 공고 묶기",
        "나라장터 면허 제한·참가 지역을 회사 정보와 맞춰 참가 자격 판정(자격 맞음·없음·면허 확인 필요), 추천 점수에 반영"
       ]
      },
      {
       "t": "h",
       "text": "저장"
      },
      {
       "t": "list",
       "items": [
        "PostgreSQL 17 + Flyway 마이그레이션, (출처, 공고키) 유일 키로 upsert → 다시 받아도 한 건"
       ]
      },
      {
       "t": "h",
       "text": "화면 · 영업"
      },
      {
       "t": "list",
       "items": [
        "Spring MVC API + 직접 만든 HTML/JS 화면(세션 로그인·CSRF·기기 로그인 유지): 공고 목록·상세, 파이프라인, 일정, 통계, 기관, 키워드, 수집 현황, 활동 기록",
        "관심 → 검토중 → 제출 → 수주/탈락/포기, 담당자·메모·이력·수주율, 저장 검색, 엑셀, 마감 달력(.ics)",
        "써 낼 금액 참고(기초 금액 × 낙찰하한율, 기관 평균 낙찰률), 제출 서류 체크리스트, 일일·월간 보고(메일 발송 선택)",
        "키워드는 화면에서 추가·삭제하면 바로 다시 분류, 적는 동안 최근 90일 공고로 미리 보기, 공고 한 건 \"관련 없음\" 숨기기",
        "three.js 3D 장면(공용 렌더러 하나, 화면 밖이면 멈춤), PC·모바일 대응"
       ]
      },
      {
       "t": "h",
       "text": "운영"
      },
      {
       "t": "list",
       "items": [
        "Prometheus 지표 → VictoriaMetrics → Grafana, 수집 실패 알림 띠, 활동 기록, 화면 자바스크립트 오류 기록",
        "AWS EC2 한 대 · Docker Compose(앱 + PostgreSQL + Caddy) · 백업 S3"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "수집 단위",
         "title": "출처마다 트랜잭션·실행 기록을 따로 둠",
         "why": "한 곳 장애가 다른 곳을 막지 않고, 실패한 출처는 다음 실행에서 그 구간을 다시 받음(겹침 60분)"
        },
        {
         "area": "키 인코딩",
         "title": "공공데이터포털 키의 특수문자(+ / =)를 값으로 인코딩",
         "why": "그대로 보내면 \"등록되지 않은 키\" 오류"
        },
        {
         "area": "조회 구간",
         "title": "나라장터는 6일씩 나눠 조회",
         "why": "명세는 7일 이내지만 정확히 7일도 거부되는 것을 실측"
        },
        {
         "area": "관련 공고",
         "title": "정의를 한 곳(Relevance)에 두고 목록·통계·엑셀·저장 검색·달력이 같이 씀",
         "why": "화면마다 숫자가 달라지지 않게"
        },
        {
         "area": "중복 묶기",
         "title": "제목 유사도 0.8 + 기관 겹침 + 마감 36시간 이내",
         "why": "잘못 묶어 숨기는 것보다 두 번 보이는 쪽을 택함"
        },
        {
         "area": "수집 예절",
         "title": "robots.txt 확인, 사이트당 1초 이상 간격",
         "why": "자동 수집이 막힌 학교장터는 수집하지 않고 바로 가기만 둠"
        },
        {
         "area": "개인정보",
         "title": "낙찰 응답의 대표자·전화·주소는 저장 전에 제거",
         "why": "영업에 필요 없는 개인정보를 두지 않음"
        },
        {
         "area": "v2.0",
         "title": "API Key를 스크립트 속성으로, appendRow → setValues 일괄 쓰기, 트랙별 try-catch·재시도 3회·LockService",
         "why": "자격증명 노출 방지, 실행 시간 단축, 한 API 장애 격리"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "v1.0",
         "problem": "매일 여러 공공기관 사이트를 일일이 확인",
         "solution": "조달청·기업마당 API 연동 수집 스크립트"
        },
        {
         "tag": "v1.5 → v2.0",
         "problem": "중복·불필요한 공고가 섞이고, API 5xx·시트 누적으로 속도 저하",
         "solution": "제외 키워드·분야 태깅, 재시도·Lock, 일괄 쓰기, 90일 정리"
        },
        {
         "tag": "v3.0",
         "problem": "Apps Script 6분 실행 제한, 시트 I/O 병목",
         "solution": "수집 Cloud Run, 적재 BigQuery"
        },
        {
         "tag": "v3.x",
         "problem": "GCP와 AWS로 나뉜 클라우드의 비용·관리 부담",
         "solution": "강사관리 시스템이 있는 AWS EC2로 통합"
        },
        {
         "tag": "v4.0",
         "problem": "공고를 본 뒤의 영업 진행이 시스템 밖, 같은 공고 중복·마감일 누락",
         "solution": "Spring Boot 재구축: 영업 파이프라인, 중복 정리, 상세·첨부·OCR 마감 추출"
        },
        {
         "tag": "v4.0",
         "problem": "실제 1주 수집이 1만 3천 건 → 목록이 너무 많음",
         "solution": "실제 데이터로 키워드 보강(분야 30개·제외 29개), 회사 관련 공고만 기본 표시 → 1,685건"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "공고 검색 시간: 하루 30분~1시간 → 한 달 약 1시간(사업팀장 확인)",
        "v4.0 출처 6곳 → 12곳",
        "실제 수집 1주 기준 공고 약 1만 3천 건·낙찰 5천 건 → 회사 관련 1,685건만 기본 표시",
        "오늘·내일 마감 표시 754건 → 318건(관련 공고 기준 적용 후)",
        "자동 테스트 312개(Testcontainers)"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "h",
       "text": "v1.0 ~ v2.0 (2026.05~)"
      },
      {
       "t": "list",
       "items": [
        "Apps Script로 조달청·기업마당부터 6개 출처 수집, 제외 키워드·분야 태깅, Looker Studio 대시보드",
        "자격증명 분리, 일괄 쓰기, 재시도·Lock, 90일 정리"
       ]
      },
      {
       "t": "h",
       "text": "v3.0 GCP → v3.x AWS 통합 (2026.09~10)"
      },
      {
       "t": "list",
       "items": [
        "수집 Cloud Run, 적재 BigQuery",
        "강사관리 시스템과 같은 AWS EC2로 통합"
       ]
      },
      {
       "t": "h",
       "text": "v4.0 Spring Boot (2026.12)"
      },
      {
       "t": "list",
       "items": [
        "출처 API를 실제로 호출해 응답부터 확인 → 명세와 다른 점 정리(값마다 CDATA, 제목 잘림, 7일 구간 거부)",
        "수집·저장 뼈대와 테스트 → 실제 키로 수집 → 결과 표를 보고 양식 수정(차수 통합, 복지 공고·행정 글 제외)",
        "영업 화면·파이프라인·로그인 → 낙찰·사전규격 연결·중복 묶기·첨부·달력·저장 검색·엑셀·기관 페이지·운영 지표",
        "마감일 추출(상세·hwpx·PDF·OCR), 강원 교육지원청 게시판, 학교장터 조사(공식 수집 경로 없음 → 바로 가기)",
        "실제 데이터로 관련 공고 기준·키워드 보강, 화면 전체 점검(1440·1024·768·375)",
        "고도화: 참가 자격 판정·써 낼 금액 참고·제출 체크리스트·보고·키워드 미리 보기·공고 숨기기·화면 오류 기록·기기 로그인 유지, 열린 공고 4,526건 분석으로 제외 키워드 보강, 두 글자 키워드 오탐(\"강진 로컬\" → 진로) 규칙 수정"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "명세보다 실제 응답을 먼저 보고 맞춤 → 명세와 다른 동작을 개발 초기에 발견",
        "실제 데이터 표를 보고 양식·키워드를 고치는 순서가 효과적 → 1주 수집 약 1만 3천 건 중 회사 관련 1,685건으로 정리됨",
        "v1.0 → v4.0 점진적 개선으로 같은 문제를 다른 구조로 풀어 본 경험"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점"
      },
      {
       "t": "list",
       "items": [
        "이미지 본문은 robots.txt로 막힌 곳이 많아 OCR 효과가 작음(강원TP 16건 중 3건)",
        "학교장터 견적 공고는 공식 수집 경로가 없어 자동 수집 불가",
        "수주율 변화 등 비즈니스 효과는 아직 측정 전"
       ]
      },
      {
       "t": "h",
       "text": "다음 단계"
      },
      {
       "t": "list",
       "items": [
        "영업팀 사용 데이터로 같은 공고 묶기 기준·추천 순서 재점검",
        "모바일 앱(TWA) 배포"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/bid-collector-public"
    }
   ]
  },
  {
   "slug": "stamp",
   "id": "3dcb103be8eb81948048c6532d7f78fd",
   "flagship": true,
   "name": "부스 QR 스탬프 랠리",
   "one": "부스 95개 행사용 방문객 앱 + 운영 대시보드, 행사 당일 도장 6,250건",
   "problem": "같은 사람의 동시 요청이 도장 간격 검사를 우회",
   "solution": "방문객 행 잠금(select … for update) + 중복 도장 무시로 차단",
   "facts": [
    "등록 계정 1,357개, 완주 408, 운영 만족도 96%",
    "지속 테스트 35,314 요청 에러 0, p95 73ms",
    "행사 전 점검 43건 중 42건 수정"
   ],
   "kind": "company",
   "title": "부스 QR 스탬프 랠리 — 행사 방문객 앱 + 운영 대시보드",
   "summary": "부스 95개 행사용 웹앱. 방문객이 부스 QR을 찍어 도장을 모으면 앱 안에서 설문 → 교환권 → 선물로 이어지고, 운영본부는 15초 갱신 대시보드로 현장을 본다. 단일 HTML + Supabase RPC/RLS + Vercel, 운영비 0원. 행사 당일 도장 6,250건·참여 약 6,100~8,100명 추정, 지속 테스트 35,314 요청 에러 0.",
   "role": "주최측 요구사항 정리(완주 개수·설문·교환권), 단일 HTML 앱(방문객·관리자), Supabase 스키마·RPC·RLS 설계(치팅 방지·개인정보 격리·동시성), 운영 대시보드, Playwright e2e·부하 테스트, Vercel 배포와 운영 문서.",
   "people": "",
   "status": "2026.09.15 Vercel 배포 후 운영 기능 2회 추가. 10.07~08 행사 전 점검 42건 수정. 10.10 행사 운영 — 등록 계정 1,357개·도장 6,250건·완주 408·설문 365, 보호자 폰 공유와 스티커 도장판 참여를 감안한 실제 참여 약 6,100~8,100명 추정. 소규모 부스용 파생 버전은 별도 서버로 10.08 배포. 이후 여러 행사를 한 앱에서 운영하는 구조로 확장, 행사 3개를 합쳐 방문객 약 1만 명",
   "stack": [
    "JavaScript",
    "html",
    "css",
    "Supabase",
    "PostgreSQL",
    "REST API"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/dashboard.png",
     "cap": "운영 대시보드, 더미 데이터"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/dashboard-table.png",
     "cap": "대시보드, 부스 전체 표"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/map-pc.png",
     "cap": "지도(PC), 부스 95개, 확대하면 이름표"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/admin-survey.png",
     "cap": "관리자, 설문 문항 편집 + 결과 집계"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/admin-gift.png",
     "cap": "관리자, 선물 수령·방문객 찾기·수동 도장"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/admin-booths.png",
     "cap": "관리자, 부스 카드 목록(시간·대상·운영 상태)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/admin-map.png",
     "cap": "관리자, 지도 시설 배치"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/admin-status.png",
     "cap": "관리자, 운영 상태 일괄 전환"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/survey.png",
     "cap": "방문객, 앱 내 설문"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/booth-variant.png",
     "cap": "전환 후 방문객 부스 소개, 같은 QR·같은 자리, 번호·이름이 바뀜 (더미 데이터)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/admin-time-sheet.png",
     "cap": "시간 시트, 오전 운영본부 자리를 12:00 부터 체험 부스로 (더미 데이터)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/booth-lite/tablet-search.png",
     "cap": "부스 태블릿, 방금 다른 부스에서 도장 찍은 아이들 · 부스별 도장 칸 (더미 데이터)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/booth-lite/tablet-pick.png",
     "cap": "부스 고르기, 태블릿을 부스에 고정"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/booth-lite/tablet-same.png",
     "cap": "같은 이름 확인, 이중 등록 방지"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/architecture.png?v=4",
     "cap": "스탬프 랠리 시스템 아키텍처"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/soak-by-minute.png",
     "cap": "분 단위 실측, 초당 요청 수와 쓰기/읽기 p95"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/wonju-stamp-rally/main/assets/soak-test.png",
     "cap": "지속 테스트 vs 폭주 테스트"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "교육청 주최 수학·과학 축전(부스 95개, 주최측 예상 하루 최대 5만 명)용 웹앱. 부스 인력 없이 고정 QR + 서버 검증(토큰·시간 간격) 으로 도장을 찍고, 완주하면 앱 안에서 설문 → 교환권 → 운영본부 수령까지 이어진다. 단일 HTML + Supabase RPC/RLS + Vercel, 운영비 0원. 2026-09-15 배포, 10-10 행사 운영 — 등록 계정 1,357개 · 도장 6,250건, 보호자 폰 공유와 스티커 도장판 참여를 감안한 실제 참여 약 6,100~8,100명 추정. 지속 테스트 35,314 요청 에러 0, p95 73ms. 공개 저장소는 키·부스·기관·학교명을 더미로 교체(행사명·장소는 공개 정보라 그대로)."
      },
      {
       "t": "p",
       "text": "방문객이 부스 QR 을 찍으면 도장이 쌓이고, 정해진 개수(행사 설정값, 이번 행사는 10개)를 모으면 설문 후 교환권을 받아 운영본부에서 선물을 받는다. 운영본부는 어디가 붐비는지, 어느 QR 이 안 찍히는지를 실시간으로 확인한다."
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "list",
       "items": [
        "CONFIG → UTIL → STORAGE → DATA LAYER → 상태 → 지도 기하 → 라우터 → 화면 → 스캐너 → 관리자 → BOOT.",
        "LocalDB / SupabaseDB 가 같은 인터페이스를 구현하므로 화면 코드는 `DB.*` 만 호출. `CONFIG.supabaseUrl` 을 비우면 브라우저 저장소만으로 동작 — 목업·데모·로컬 테스트는 전부 이 모드.",
        "테이블 8개(booths · booth_tokens · visitors · stamps · survey_answers · settings(jsonb 1행) · admin_secret · admin_login_fail). 개인정보가 든 테이블은 RLS 를 켠 채 정책을 하나도 두지 않아 REST 로는 읽기·쓰기 모두 불가하고 `security definer` RPC 로만 접근한다. ERD·접근 등급 표는 docs/DESIGN.md.",
        "도장 경합: `add_stamp` 가 방문객 행을 `select … for update` 로 잠그고 마지막 도장 시각을 다시 읽어 90초 간격을 검사한다. 잠금 전엔 같은 사람의 동시 요청 7개가 각자 \"마지막 도장 없음\"을 읽어 간격을 우회했다(재현 테스트 `test_stamp_race` 로 확인 후 수정). 같은 부스 중복은 `unique(visitor_id, booth_id)` + `on conflict do nothing` 으로 무시하고 dup 을 돌려줘 오프라인 큐가 재전송해도 두 번 찍히지 않는다",
        "교환권 수령: `admin_set_gift` 가 미수령일 때만 처리하고 결과를 돌려줘 관리자 여러 명이 동시에 처리해도 한 번만 지급된다",
        "제약 조건 (설계의 출발점) — 앱 설치 불가, 방문객 수천 명: QR → 브라우저에서 바로 실행. 파일은 HTML 하나 + JS 둘",
        "제약 조건 (설계의 출발점) — 예산 없음, 담당자는 비개발자: Supabase 무료 플랜 + Vercel 정적 호스팅. 행사 설정·부스·설문 문항은 관리자 화면에서 변경",
        "제약 조건 (설계의 출발점) — 부스에 인력 없음: 부스에는 고정 QR 만. 검증은 서버가 담당 — QR 마다 비밀 토큰, 같은 사람의 도장 간격 90초",
        "제약 조건 (설계의 출발점) — 미성년자 개인정보: 이름·학교·학년·성별만 수집. 익명 키로는 명단을 읽을 수 없고 RPC 로만 접근, 행사 후 파기",
        "제약 조건 (설계의 출발점) — 운동장 통신 불안정: 전송 실패·8초 초과 시 폰에 저장했다가 자동 재전송"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "",
         "title": "Auth 없이 anon 키 하나 + RPC",
         "why": "방문객은 \"uuid 를 아는 폰 = 본인\" 원칙으로 자기 데이터만 접근. 관리자는 모든 RPC 첫 인자로 비밀번호를 보내고 서버의 `admin_ok()` 가 pgcrypto 해시로 비교(틀린 비밀번호 10회 시 1분 잠금 — 잠금은 틀린 비밀번호에만 걸리고 맞는 비밀번호는 통과). 개인정보 테이블은 RLS 를 켠 채 정책을 하나도 두지 않아 API 로는 읽기·쓰기 모두 불가"
        },
        {
         "area": "",
         "title": "치팅 방지는 서버에서",
         "why": "QR 주소에 부스별 서버 토큰(`booth_tokens`, anon 읽기 불가)을 포함 → 주소창에 번호만 입력해서는 도장이 찍히지 않음. 같은 사람의 도장 간격 90초를 `add_stamp` 가 검사 → 링크를 공유받아도 10개에 13분 이상 소요. 토큰은 한 번 발급되면 고정이라 인쇄한 QR 유지"
        },
        {
         "area": "",
         "title": "서버 거절과 통신 실패를 구분",
         "why": "BAD_TOKEN · TOO_FAST · NOT_DONE 은 안내 화면으로. 통신 실패·타임아웃만 오프라인 큐에 넣고 온라인 복귀·30초 주기·부팅 시 재전송. 재전송 결과가 dup 이면 \"타임아웃은 났지만 서버에는 저장된\" 경우 → 서버 목록으로 동기화"
        },
        {
         "area": "",
         "title": "설정은 서버에",
         "why": "행사명·완주 개수·설문 문항·공지·일정을 settings 한 행(jsonb)에 저장, 2분 폴링. 저장은 서버에서 키 단위로 병합해 관리자 둘이 다른 항목을 저장해도 서로 지우지 않음. \"우천으로 개막식 변경\" 같은 공지를 관리자 화면에서 입력하면 열려 있는 폰 전체에 반영"
        },
        {
         "area": "",
         "title": "대시보드는 요청 하나",
         "why": "`admin_dashboard` RPC 가 부스별·10분 단위·학년·학교·깔때기·최근 도장·설문 평균을 jsonb 하나로 반환. 15초 갱신에 요청 1개, 개인정보 미포함. RPC 가 없으면 기존 뷰로 기본 모드 동작"
        },
        {
         "area": "",
         "title": "지도는 이미지가 아니라 코드",
         "why": "운동장 스타디움(직선 + 반원) 기하를 계산해 SVG 로 렌더링. 부스 번호·구역만 바꾸면 위치가 따라오고, 대시보드 히트맵도 같은 좌표 재사용"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "배포 전 점검(09-14)에서 anon 키로 visitors 를 읽을 수 있는 정책 발견",
         "solution": "정책 전부 제거, 뷰는 `revoke`, 읽기도 RPC 로 전환. `visitors?select=*` → `[]`, `visitor_stats` → 401 확인"
        },
        {
         "tag": "",
         "problem": "주소창에 부스 번호만 입력해도 도장이 찍히는 문제",
         "solution": "토큰 + 90초 간격 도입"
        },
        {
         "tag": "",
         "problem": "관리자 잠금이 전역이라 외부인이 관리자 주소에서 틀린 비밀번호를 반복하면 선물 수령·대시보드까지 1분씩 멈출 수 있는 구조",
         "solution": "해시 비교를 먼저 하고 잠금은 틀린 비밀번호에만 적용. 실서버에서 잠금 중 맞는 비밀번호 통과 확인"
        },
        {
         "tag": "",
         "problem": "설정 저장이 통째 교체라 관리자 둘(또는 탭 둘)이 다른 항목을 저장하면 먼저 저장한 변경이 사라짐",
         "solution": "서버 `admin_save_settings` 를 키 병합으로, 앱도 저장 직전 서버값을 읽어 병합"
        },
        {
         "tag": "",
         "problem": "교환권을 관리자 여러 명이 동시에 처리하면 중복 수령",
         "solution": "`admin_set_gift` 가 미수령일 때만 처리하고 결과를 반환, 앱은 처리 직전 재조회"
        },
        {
         "tag": "",
         "problem": "QR 을 먼저 찍은 미등록 방문객이 등록 후 도장 화면으로 돌아오지 못함 — 라우터가 해시 전체를 디코딩해 복귀 주소(`/register/%2Fstamp%2F7`)가 쪼개짐",
         "solution": "조각별 디코딩으로 수정, 이 흐름을 회귀 테스트로 고정"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "등록 계정 1,357개 (폰 1대 = 계정 1개)",
        "참여 인원(추정) 약 6,100~8,100명 (보호자 폰 공유·스티커 도장판 참여 포함)",
        "도장 6,250건 (부스 QR 스캔 기준)",
        "완주(도장 10개 이상) 408개 (완주 시 설문 → 교환권)",
        "설문 응답 365건 (완주 계정의 89%)",
        "선물 수령 684건 (교환권 수령 + 스티커 도장판 등 현장 수기 증정 기록 포함)",
        "운영 만족도 96% (설문 '매우만족·만족' 348 / 유효 응답 362)",
        "최대 부하 시간당 1,626건 · 분당 49건 (11시대, 11:42)",
        "부하: 분당 최대 49건(초당 1건 미만)으로 지속 테스트 2차(전체 요청 초당 64건까지 지연 평탄)의 2% 미만. 무료 플랜으로 충분하다는 사전 판단과 일치했다.",
        "앱 HTML 약 2,700줄, 대시보드 660줄, SQL 600줄(17절)",
        "부스 95개, 관리자 탭 8개, SQL 함수 39개, Playwright 테스트 스크립트 12벌",
        "폭주 테스트 800명 동시 에러 0 · 지속 테스트 1차 2,344명 / 11,558 요청, 2차 5,242명 / 35,314 요청 모두 에러 0",
        "무료 플랜 기준 800명 동시까지 에러 0 · p95 1초 이내. 1200명은 에러 0 이지만 p95 15초, 2000명은 66% 타임아웃.",
        "지속 테스트 — 실제 RPC 흐름(토큰·90초 간격·앱 재진입 15%)으로 초당 4명 × 10분. 방문객 2,344명 · 요청 11,558건 · 에러 0 · p50 53ms · p95 64ms. 첫 분과 마지막 분의 지연 동일(드리프트 없음). 동시 진행한 대시보드 15초 폴링은 p50 101ms.",
        "지속 테스트 2차 — 초당 6명 × 15분, 서로 다른 uuid + 유효 토큰, 대시보드 2대 폴링. 방문객 5,242명 · 요청 35,314건 · 에러 0 · p95 73ms. 전체 요청 초당 64건까지는 지연이 평평했고, 65건에서 쓰기 p95 가 3~4초로 늘었다(에러 없음). 무료 컴퓨트의 한계를 초당 약 60건 요청(쓰기만 세면 약 50건)으로 확인했다.",
        "등록 `visitor_register` 5,242건 에러 0 p50 54ms 분 단위 p95 최댓값 3.8s",
        "도장 `add_stamp` 22,330건 에러 0 p50 54ms 분 단위 p95 최댓값 4.2s",
        "재진입(내 정보·내 도장 조회) 6,712건 에러 0 p50 52ms 분 단위 p95 최댓값 249ms",
        "설문 제출 1,030건 에러 0 p50 54ms 분 단위 p95 최댓값 3.1s",
        "전체 p99 는 2.3s — 마지막 1분(초당 65건)의 대기열이 만든 값이다",
        "43건을 찾아 42건 수정 — 치명 4(설정 동시 저장·교환권 동시 수령·잠금 범위·미저장 부스 자동 저장), 중 11, 경 27(표시·편의).",
        "검증: 로컬 Playwright 46 체크 + 기존 6벌 통과, 실서버 잠금 테스트 12 체크 통과, 콘솔 에러 0.",
        "booth-lite 검증: 로컬 Playwright 32 + 18 체크, 실서버 e2e 16 체크(등록·도장·간격 거절·태블릿 고정·최근 목록·부스 칸·대시보드) 통과, 콘솔 에러 0.",
        "booth-lite 행사 운영 결과 (2026.10.10, 아이키움 페스티벌 로봇·VR·드론 체험 부스 7개): 등록 365명 (어린이(12세 이하) 89%)",
        "booth-lite: 참여 인원(추정) 약 1,100명 (함께 온 보호자 포함)",
        "booth-lite: 도장 1,206건 (부스별 137~211건으로 고르게 분산)",
        "booth-lite: 완주(7개 부스 전부) 100명",
        "booth-lite: 선물 수령 96명",
        "booth-lite: 설문 응답 58건 (부스 체험 만족(매우만족·만족) 98%)",
        "booth-lite: 최대 부하 시간당 273건 (14시대)",
        "실측 첫 방문 = Vercel 1건 + Supabase 1건"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "Phase 1: 목업 → 주최측 피드백 반영",
        "Phase 2: Supabase 연결 · 보안",
        "Phase 3: 부하 검증",
        "Phase 4: 앱 내 설문 · 운영 대시보드 · 배포",
        "Phase 5: 무료 한도 최적화 · 현장 운영 기능",
        "Phase 6: 파생 버전 — 소규모 부스용 booth-lite (2026.10.07~08)",
        "Phase 7: 행사 전 점검 · 운영 기능 보강 (2026.10.07~08)",
        "행사 당일 운영 결과 (2026.10.10) — 10:00~16:00 운영. 수치는 행사 후 관리자 화면에서 내보낸 xlsx(방문객 명단·스탬프 기록·부스별 집계·설문 응답) 기준."
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "list",
       "items": [
        "좋았던 점 — \"부스에 인력이 없다\"는 제약을 서버 검증(토큰·간격)으로 해결 — 장비·인력 없이 치팅 이득을 줄임",
        "좋았던 점 — Auth 없이도 개인정보를 RPC 뒤로 격리 — anon 키가 공개돼도 명단 노출 없음, 담당자는 비밀번호 하나만 관리",
        "좋았던 점 — 목업 → 피드백 → 실서버 → 부하 → 실기기, 매 단계를 실제로 검증 — 지도 경계, 탭 경합, 테스트의 서버 전체 초기화 의존 모두 이 과정에서 발견",
        "좋았던 점 — LocalDB / SupabaseDB 인터페이스 통일 덕에 로컬 모드만으로 e2e·스크린샷·데모 가능",
        "트레이드오프와 한계 — 인쇄된 고정 QR 이라 링크 공유 자체는 막지 못함 — 시간 간격으로 이득을 줄였을 뿐. 부스에 회전 코드 화면을 두면 해결되지만 인력·장비 조건과 충돌",
        "트레이드오프와 한계 — 단일 HTML 약 2,700줄 — 담당자 편의를 위한 선택이지만 화면이 늘수록 라우터·상태가 한 파일에 집중. 규모가 커지면 빌드 도입 필요",
        "트레이드오프와 한계 — 폭주 2000명 구간 타임아웃 — 개막 직후 실제로 몰리면 pending 큐가 버티지만 확인 화면은 느려짐",
        "다음 단계 — 행사 당일 실측 데이터로 히트맵·무도장 경고 임계값(30분) 보정",
        "다음 단계 — 부스 QR 회전 코드 옵션 (부스 측 태블릿이 있는 경우)",
        "다음 단계 — 설문 결과 자동 보고서(학년군별 교차표) PDF"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/wonju-stamp-rally"
    }
   ]
  },
  {
   "slug": "rag",
   "id": "3cfb103be8eb8143838ff71c9fefd421",
   "name": "사내 문서 RAG 챗봇",
   "one": "사내 문서를 근거로만 답하도록 한 챗봇, 회사 GCP에서 운영 중",
   "problem": "생성 프롬프트만으로는 문서 밖 답변을 막을 수 없음",
   "solution": "답변을 다시 판정하는 근거 검증 단계 추가",
   "facts": [
    "응답 1건에 LLM 호출 최대 3회(re-rank, 생성, 검증)",
    "Cloud Run + IAP + Secret Manager",
    "설계 결정 ADR 12편"
   ],
   "kind": "company",
   "title": "사내 문서 RAG 챗봇",
   "summary": "사내 GCS 문서를 검색해(Drive 파일명 검색은 로컬 한정), 문서 근거 안에서만 답하도록 한 RAG 챗봇. 검색 → 재정렬 → 생성 → 검증 4단계 파이프라인 (FastAPI + Gemini + Vertex AI Search + Firestore).",
   "role": "RAG 파이프라인 설계(검색 백엔드 추상화·re-rank·근거 검증) → FastAPI 백엔드 → OAuth/IAP 인증(JWT 검증) → Firestore → Docker·Cloud Run·Secret Manager 배포 → ADR 12편 → 골든셋 20문항·지표 정의(측정 예정).",
   "people": "",
   "status": "개인 GCP에서 가상 샘플 문서로 검증 후 회사 GCP의 Cloud Run(IAP · Secret Manager)으로 이전, 운영 중",
   "stack": [
    "Python",
    "FastAPI",
    "GCP",
    "Gemini",
    "Firestore",
    "REST API",
    "JavaScript"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/drive-chatbot/main/assets/ui-chat.png",
     "cap": "챗 화면, 가상 샘플 문서"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/drive-chatbot/main/assets/ui-home.png",
     "cap": "홈"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/drive-chatbot/main/assets/architecture.png?v=4",
     "cap": "RAG 챗봇 시스템 아키텍처"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "사내 규정·FAQ·회의록을 매번 드라이브에서 찾는 대신, 문서 근거가 있는 것만 답하고 출처를 밝히는 챗봇. LLM 이 지어낸 답을 가려내기 위해 생성 다음에 근거 검증 단계를 별도로 두고 결과를 기록함(차단은 아님) — 응답 1건에 LLM 호출 최대 3회(re-rank · 생성 · 검증)."
      },
      {
       "t": "p",
       "text": "목적: 사내 문서에 대한 질문에 문서 근거로 답하고, 답변이 문서에 근거한 것인지(grounded) 를 기록해 품질을 측정할 수 있게"
      },
      {
       "t": "p",
       "text": "목적: 회사 = GCP 프로젝트 1:1 전용 배포형으로 설계 (멀티테넌트 아님, ADR 0001)"
      }
     ]
    },
    {
     "h": "주요 기능",
     "blocks": [
      {
       "t": "list",
       "items": [
        "4단계 RAG: 검색(후보 20건, hybrid 는 백엔드당 10건) → Gemini re-rank(top-5) → 답변 생성 → 근거 포함 여부를 grounded 플래그로 기록(차단 아님, 환각률 측정용). 단계별 소요시간·토큰 합산 기록",
        "하이브리드 검색 백엔드: 추상 인터페이스 하나에 Vertex AI Search(공용 GCS 문서) / OAuth Drive(개인 드라이브 파일명 검색, drive.readonly, OAuth 세션이 있는 로컬 한정) / Hybrid 3개 구현 — 환경변수로 전환. 운영(IAP)은 Vertex 단독",
        "인증: Google OAuth 2.0(authlib) + IAP 헤더 우선 처리, 인증 미들웨어",
        "대화방·피드백: Firestore 에 대화방/메시지/👍👎 저장, grounded 플래그 기록, 히스토리는 최근 5문답만 전달(ADR 0008)",
        "운영 보호: 사용자별 분당 5회 rate limit(slowapi, ADR 0009)",
        "화이트라벨: 앱 이름·회사명·시스템 프롬프트·모델이 전부 환경변수 (pydantic-settings)",
        "ADR 12편: 배포 형태, 검색 백엔드, 청킹·임베딩(provisional), 히스토리 절단, rate limit, Docker·Cloud Run·Secret Manager 등 결정의 이유를 문서로"
       ]
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "아키텍처"
      },
      {
       "t": "list",
       "items": [
        "사용 기술 (코드 기준): Python 3.11, FastAPI + Uvicorn, Jinja2, google-genai(Gemini 2.5 Flash), google-cloud-discoveryengine(Vertex AI Search), google-cloud-firestore, google-api-python-client(Drive), authlib, slowapi, pydantic 2 / pydantic-settings, pytest + pytest-asyncio, ruff/black/mypy, Vanilla JS",
        "검증 단계를 별도로 둔 이유: 생성 프롬프트만으로는 문서 밖 답변을 막을 수 없어, 답변을 다시 모델에 넘겨 \"근거 있는가\" 를 판정하고 결과를 저장 — 비용(호출 3회)을 더 들여 답변의 근거 여부를 확인하는 선택",
        "백엔드 추상화: 테스트는 FakeBackend 로 GCP 없이 실행, 검색 엔진 교체도 구현체 하나 추가로"
       ]
      },
      {
       "t": "h",
       "text": "4단계 RAG (주요 기능에서)"
      },
      {
       "t": "list",
       "items": [
        "검색(후보 20건, hybrid 는 백엔드당 10건) → Gemini re-rank(top-5) → 답변 생성 → 근거 포함 여부를 grounded 플래그로 기록(차단 아님, 환각률 측정용). 단계별 소요시간·토큰 합산 기록"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "",
         "title": "검증 단계를 별도로 둔 이유",
         "why": "생성 프롬프트만으로는 문서 밖 답변을 막을 수 없어, 답변을 다시 모델에 넘겨 \"근거 있는가\" 를 판정하고 결과를 저장 — 비용(호출 3회)을 더 들여 답변의 근거 여부를 확인하는 선택"
        },
        {
         "area": "",
         "title": "백엔드 추상화",
         "why": "테스트는 FakeBackend 로 GCP 없이 실행, 검색 엔진 교체도 구현체 하나 추가로"
        },
        {
         "area": "",
         "title": "하이브리드 검색 백엔드",
         "why": "추상 인터페이스 하나에 Vertex AI Search(공용 GCS 문서) / OAuth Drive(개인 드라이브 파일명 검색, drive.readonly, OAuth 세션이 있는 로컬 한정) / Hybrid 3개 구현 — 환경변수로 전환. 운영(IAP)은 Vertex 단독"
        },
        {
         "area": "",
         "title": "회사 = GCP 프로젝트 1:1 전용 배포형으로 설계 (멀티테넌트 아님, ADR 0001)",
         "why": ""
        },
        {
         "area": "",
         "title": "대화방·피드백",
         "why": "Firestore 에 대화방/메시지/👍👎 저장, grounded 플래그 기록, 히스토리는 최근 5문답만 전달(ADR 0008)"
        },
        {
         "area": "",
         "title": "grounded 검증은 플래그 기록일 뿐 답변을 막지 않고, 검증 호출 실패 시 통과시킨다 — 거짓 양성 비율을 재기 전에는 차단하지 않기로 한 선택",
         "why": ""
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "신규 프로젝트에서 Gemini 1.5/2.0 사용 불가, 3-flash 는 Vertex 에서 404",
         "solution": "2.5-flash 채택"
        },
        {
         "tag": "",
         "problem": "Vertex AI Search 는 data store 직접 경로가 404 여서",
         "solution": "engine 경로로 질의 (코드 주석에 기록)"
        },
        {
         "tag": "",
         "problem": "운영 경로에서 IAP 가 붙인 이메일 헤더를 서명 검증 없이 신뢰하던 것을 이전 리뷰에서 지적받아",
         "solution": "JWT assertion 검증으로 교체"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "응답 1건에 LLM 호출 최대 3회(re-rank · 생성 · 검증)",
        "Python 약 2,400줄 + Vanilla JS/CSS 약 700줄, 엔드포인트 11개, pytest(검색 백엔드 계약 3건 + IAP 검증 2건), ruff + black + mypy",
        "가상 샘플 문서 10개(txt/md/pdf/docx) 로 검증",
        "검색(후보 20건, hybrid 는 백엔드당 10건) → Gemini re-rank(top-5)",
        "히스토리는 최근 5문답만 전달(ADR 0008)",
        "사용자별 분당 5회 rate limit(slowapi, ADR 0009)",
        "ADR 12편",
        "가상 샘플 문서 10개 기준 골든셋 20문항 초안 작성(문서당 1~3문항, easy 9, 표·목록 해석 medium 8, 교차·추론 hard 3, hard 가운데 근거가 없어 \"모른다\"고 답해야 하는 negative 2)",
        "지표는 Recall@5 · 답변 정확도(사람 채점) · grounded 일치율 · negative 거부율 4가지로 정의. 측정 스크립트와 수치는 아직 없음",
        "RAG 품질 수치가 없다 — 골든셋 20문항과 지표 4가지는 정의했지만(저장소 docs/eval) 측정 스크립트는 미작성."
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "1–12단계 (개인 GCP): 가상 샘플 문서만으로 파이프라인 전체를 만들고 검증 — 실문서를 개인 프로젝트에 넣지 않기 위해",
        "모델 선택 시행착오: 신규 프로젝트에서 Gemini 1.5/2.0 사용 불가, 3-flash 는 Vertex 에서 404 → 2.5-flash 채택. Vertex AI Search 는 data store 직접 경로가 404 여서 engine 경로로 질의 (코드 주석에 기록)",
        "13–15단계 (회사 GCP 이전): 운영 데이터 0 시점에 이전해 실문서 인덱싱 — 완료, 회사 GCP Cloud Run 에서 운영 중",
        "공개판 정리(2026.09): 회사 식별자 제거, 히스토리 단일 커밋으로 재게시",
        "IAP 헤더 검증 (2026.10): 운영 경로에서 IAP 가 붙인 이메일 헤더를 서명 검증 없이 신뢰하던 것을 이전 리뷰에서 지적받아 JWT assertion 검증으로 교체",
        "품질 평가 준비 (2026.10): 가상 샘플 문서 10개 기준 골든셋 20문항 초안 작성(문서당 1~3문항, easy 9, 표·목록 해석 medium 8, 교차·추론 hard 3, hard 가운데 근거가 없어 \"모른다\"고 답해야 하는 negative 2). 지표는 Recall@5 · 답변 정확도(사람 채점) · grounded 일치율 · negative 거부율 4가지로 정의. 측정 스크립트와 수치는 아직 없음"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "\"그럴싸하게 답하는 챗봇\" 이 아니라 근거 여부를 측정할 수 있는 챗봇 을 목표로 검증 단계와 grounded 기록을 설계에 넣은 것",
        "ADR 로 결정의 이유를 남긴 것 — 모델·검색 경로처럼 자주 바뀌는 외부 요인을 그때의 상황과 함께 기록"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점 / 미완"
      },
      {
       "t": "list",
       "items": [
        "IaC(Terraform)가 없다 — Dockerfile·Cloud Run·Secret Manager 구성은 ADR 0011~0013 으로 공개(프로젝트 ID 등은 자리표시자), Terraform 모듈화는 로드맵",
        "RAG 품질 수치가 없다 — 골든셋 20문항과 지표 4가지는 정의했지만(저장소 docs/eval) 측정 스크립트는 미작성. 지금은 👍👎 피드백과 grounded 플래그만. 운영 코퍼스용 골든셋은 실문서 질문이라 공개하지 않고 사내에 따로 둔다",
        "청킹·임베딩 전략 ADR 이 provisional 상태 — Vertex AI Search 에 위임하고 있어 직접 튜닝한 것이 없다",
        "분석(BigQuery)·사용량 미터링은 계획 단계. 현재는 토큰·소요시간을 로그로만 남김",
        "자동 테스트는 검색 백엔드와 IAP 검증만 다룬다 — re-rank/검증 단계는 모델 스텁으로 테스트 가능한데 미뤄두었다",
        "grounded 검증은 플래그 기록일 뿐 답변을 막지 않고, 검증 호출 실패 시 통과시킨다 — 거짓 양성 비율을 재기 전에는 차단하지 않기로 한 선택"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/drive-chatbot"
    }
   ]
  },
  {
   "slug": "nest",
   "id": "3f3b103be8eb81b0a6a1d07eebb1fa2c",
   "name": "tutorpay-api-nest 정산 REST API",
   "one": "TutorPay 정산 핵심을 NestJS REST API로 다시 구현한 포트폴리오용 프로젝트",
   "problem": "월 정산 잠금과 강의 쓰기가 동시에 들어오면 잠긴 달에 쓰기가 섞일 수 있음",
   "solution": "advisory lock으로 직렬화, 동시 PATCH 24건 e2e로 검증",
   "facts": [
    "단위 테스트 32 + e2e 13(실제 PostgreSQL)",
    "설계 결정 ADR 3편, GitHub Actions CI"
   ],
   "kind": "personal",
   "title": "tutorpay-api-nest — 급여 정산 REST API (NestJS 재구현)",
   "summary": "TutorPay의 급여 정산 핵심(강사·단가표 버전·강의 스냅샷·월 잠금)을 NestJS + TypeORM + PostgreSQL REST API로 다시 구현. DTO 검증·오류 봉투·OpenAPI, advisory lock으로 잠금과 쓰기 직렬화, 단위 32 + e2e 13(동시성 포함), CI.",
   "role": "원본 Server Actions 구조의 한계(계약 미노출·입력 구조 검증 없음·잠금 경합) 정리 → REST 리소스·상태 코드·오류 봉투 설계 → 계산 서비스(단위 32) → 엔티티·마이그레이션 → advisory lock 기반 월 잠금(ADR 0003) → e2e 13(스냅샷 불변·잠금 409·동시 PATCH 24 + lock) → Docker Compose·GitHub Actions → ADR 3편.",
   "people": "",
   "status": "2026.10.08 공개. 포트폴리오용 재구현(운영 서비스 아님). 로컬 Docker Compose로 db + api 기동, CI 통과",
   "stack": [
    "TypeScript",
    "PostgreSQL",
    "Docker",
    "GitHub Actions",
    "REST API"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/tutorpay-api-nest/main/assets/architecture.png?v=1",
     "cap": "tutorpay-api-nest 시스템 아키텍처"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "TutorPay는 Next.js Server Actions로 쓰기를 처리해 요청·응답 계약이 코드 밖에 드러나지 않고 입력 구조 검증이 없었다. 급여 정산의 핵심만 떼어 REST API로 다시 짜서 계약을 명시하고, 원본의 알려진 한계였던 잠금·쓰기 경합을 해결하는 것이 목적. 모든 데이터는 가상."
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "범위"
      },
      {
       "t": "list",
       "items": [
        "포함: 강사, 단가표 버전(effective_from UNIQUE), 강의(금액 스냅샷), 월 정산 합계·잠금, 감사 로그",
        "제외: 기관·콘텐츠 마스터, 교구, 명세서·엑셀, 인증·권한, 지역 특례 단가"
       ]
      },
      {
       "t": "h",
       "text": "엔드포인트 (/api/v1)"
      },
      {
       "t": "list",
       "items": [
        "POST /instructors, GET /instructors/:id",
        "POST /rate-tables, GET /rate-tables?date= — 날짜에 적용되는 버전",
        "POST /lectures(서버 계산·스냅샷), GET /lectures/:id, PATCH /lectures/:id(재계산, 잠긴 달 409), DELETE /lectures/:id",
        "GET /settlements/:year/:month, POST .../lock, DELETE .../lock",
        "GET /health, OpenAPI /docs"
       ]
      },
      {
       "t": "h",
       "text": "오류 봉투"
      },
      {
       "t": "list",
       "items": [
        "모든 예외를 { code, message, details? } 하나로. 검증 실패는 VALIDATION_ERROR + 메시지 배열. DTO에 없는 필드(클라이언트가 보낸 금액)는 거부."
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "계약",
         "title": "Server Actions 대신 REST — 리소스 URL·상태 코드·DTO 화이트리스트·OpenAPI",
         "why": "호출자가 바뀌어도 유지되는 계약. 원본은 자체 화면 하나라 Server Actions가 맞았고, 여기서는 계약 자체가 목적"
        },
        {
         "area": "계산",
         "title": "금액은 서버에서만 계산해 단가표·칸 ID와 함께 스냅샷. 단가표는 새 버전 추가로만",
         "why": "정산은 그때 그 규칙의 값. 버전 없으면 422로 명시 거부(원본은 가장 오래된 버전으로 대체)"
        },
        {
         "area": "동시성",
         "title": "강의 쓰기와 월 잠금이 같은 달의 advisory lock(pg_advisory_xact_lock)을 잡은 뒤 잠금 여부 검사",
         "why": "아직 잠기지 않은 달은 행이 없어 FOR UPDATE로 잡을 대상이 없다. 잠금 획득 직후의 clock_timestamp를 갱신 시각·잠금 시각·감사 시각으로 기록해 \"성공한 쓰기는 모두 잠금 이전\"을 검증할 수 있게 함"
        },
        {
         "area": "이력",
         "title": "감사 로그를 본 데이터 변경과 같은 트랜잭션에",
         "why": "함께 커밋되거나 함께 롤백"
        },
        {
         "area": "스키마",
         "title": "synchronize 대신 TypeORM 마이그레이션",
         "why": "migration:generate가 변경 없음을 보고하는 것으로 엔티티·스키마 일치 확인"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "단위 테스트 32건: 버전 선택, 구간 단가(0.5차시 비례), 세금 구분별 절사, 칸 없음, 미배정",
        "e2e 13건(supertest + 실제 PostgreSQL): 검증 오류 봉투, 스냅샷 불변(새 버전 추가 후 기존 행 그대로), 잠금 409(PATCH·DELETE·POST·달 이동), 동시 PATCH 24건 + lock 1건 → 성공 건은 모두 locked_at 이전, 거부 건은 데이터 무변경, 잠금 이후 감사 로그 0건",
        "GitHub Actions: lint → typecheck → 단위 → e2e(Postgres 서비스) → Docker 빌드",
        "시드: 단가표 2개 버전(7월 개편 +5,000원)으로 같은 조건의 5월·7월 정산 합계가 달라지는 것을 확인"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "2026.10.08 공개. 포트폴리오용 재구현(운영 서비스 아님). 로컬 Docker Compose로 db + api 기동, CI 통과"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "같은 도메인을 Server Actions와 REST로 두 번 구현해 \"어느 쪽이 언제 맞는가\"를 비교할 수 있게 됐다",
        "원본에 문서로만 남아 있던 잠금 경합을 재현 테스트와 함께 해결했다"
       ]
      },
      {
       "t": "h",
       "text": "한계"
      },
      {
       "t": "list",
       "items": [
        "인증·권한 없음(actor는 X-Actor 헤더 신뢰), 강의 목록·페이지네이션 없음, 낙관적 잠금 없음(같은 달 쓰기는 직렬화되고 나중 쓰기가 이김), 지역 특례 단가 미구현",
        "운영 서비스가 아니라 사용자 수·트래픽 수치는 없다"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/tutorpay-api-nest"
    }
   ]
  },
  {
   "slug": "getqr",
   "id": "3edb103be8eb8130a291c860df89ba5f",
   "name": "GetQRMaker",
   "one": "URL·Wi-Fi·연락처 등 17종을 QR로 만드는 10개 언어 공개 서비스",
   "problem": "저장 요청이 키 제한 없이 요청당 16KB까지 그대로 저장되어 IP 하나로 하루 약 0.7GB씩 디스크를 채울 수 있음",
   "solution": "종류별 필드 화이트리스트 + 길이 상한",
   "facts": [
    "단위 테스트 194 + E2E 44, CI 통과",
    "랜딩 260페이지, 방문 유입 대부분 ChatGPT 추천"
   ],
   "kind": "personal",
   "title": "GetQRMaker — 무엇이든 QR 코드로 바꾸는 무료 생성기 (10개 언어 서비스)",
   "summary": "URL·Wi-Fi·연락처·결제 등 17종을 만료 없는 정적 QR로 만드는 공개 웹서비스. 영어 기본 + 9개 언어, 랜딩 260페이지, 관리자 3중 잠금. Next.js 16 + PostgreSQL + Docker/Caddy, Oracle Cloud 무료 티어로 getqrmaker.com 운영.",
   "role": "정적 QR 원칙·BM 결정(ADR 9편) → 인코더 17종·입력 검증 → i18n 10개 언어·랜딩 260페이지 → 관리자 3중 잠금(비밀 입구·TOTP·IP) → PostgreSQL + Drizzle → 통계·퍼널·Umami → 단위 194 + E2E 44 + CI → Docker/Caddy + Cloudflare로 공개 → 공개 후 보안 점검 → 유입·AI 크롤러 집계·관리자 개편·번들 최적화.",
   "people": "",
   "status": "2026.10.04 getqrmaker.com 공개(Oracle Cloud Docker Compose + Cloudflare 프록시). 10.05 Search Console·Bing 등록, 10.06 공개 후 보안 점검 6항목 반영, 중국어 추가로 10개 언어. 10.22 AdSense 미승인 → 광고 없이 무료 운영, 가이드 8편·AI 유입 집계 추가(유입 대부분 ChatGPT 추천). 11.04 관리자 개편, 공개 페이지 첫 로드 JS 305→231KB. 단위 194 + E2E 44 CI 통과",
   "stack": [
    "TypeScript",
    "Next.js",
    "React",
    "PostgreSQL",
    "Docker",
    "OCI",
    "GitHub Actions",
    "Linux"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/qr-web/main/assets/main.png?v=2",
     "cap": "메인, 17종 타입, 실시간 미리보기"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/qr-web/main/assets/landing.png?v=2",
     "cap": "타입별 랜딩, Wi-Fi"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/qr-web/main/assets/batch.png?v=2",
     "cap": "일괄 생성, 표 편집기 + ZIP"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/qr-web/main/assets/mobile.png?v=2",
     "cap": "모바일(한국어)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/qr-web/main/assets/architecture.png?v=4",
     "cap": "GetQRMaker 시스템 아키텍처"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "라이브: getqrmaker.com — 2026.10.04 공개 (10개 언어, 브라우저 언어에 맞는 판으로 자동 안내)"
      },
      {
       "t": "p",
       "text": "시중 QR 생성기는 대부분 \"동적 QR\"(서비스 서버를 경유하는 리다이렉트)을 기본으로 두고, 인쇄한 QR을 계속 쓰려면 구독하도록 유도한다. 이 서비스는 QR에 사용자의 내용만 담는 정적 QR을 원칙으로 삼아 \"never expires, no sign-up\"을 차별점으로 두고, 유입은 검색(타입별 랜딩·가이드)으로 가져가고 광고 자리를 둔 구조를 선택했다(AdSense 미승인으로 현재는 광고 없이 운영). 개인 서버(Oracle Cloud 무료 티어)에서 서버 비용 0원(도메인만 연 1만 원대)."
      },
      {
       "t": "p",
       "text": "문제 — 해외 QR 생성기 대부분이 가입·만료·구독을 전제로 함 — 카페 Wi-Fi 안내판 하나 만들려는 사람에게 과한 구조"
      },
      {
       "t": "p",
       "text": "문제 — 운영자 입장에서는 \"누가 어떤 QR을 만들었는지\"는 알고 싶지만, Wi-Fi 비밀번호 같은 민감값이 서버에 남아서는 안 됨"
      },
      {
       "t": "p",
       "text": "문제 — 관리자 화면이 공개 사이트에 노출되면 무차별 대입의 상시 표적이 됨"
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "list",
       "items": [
        "사용 기술 (코드 기준): TypeScript, Next.js 16(App Router, Server Actions, Proxy), React 19, Tailwind CSS 4, `qrcode`, Drizzle ORM + drizzle-kit, PostgreSQL 16, jose(JWT), Docker Compose, Caddy 2, Oracle Cloud Ampere A1, GitHub Actions(lint·tsc·test·build·Docker)",
        "데이터 모델 — `qr_logs` — 저장 1건 = QR 1개. `qr_type` · `event`(download_png/svg/copy/print/batch) · `payload_json`(jsonb, 마스킹 후) · `encoded_preview`(200자) · `ip` · `user_agent` · `created_at timestamptz`",
        "데이터 모델 — `settings` — key/value. 사이트명·URL·AdSense ID·슬롯 ID·기록 on/off·보관 일수. 30초 메모리 캐시",
        "데이터 모델 — `admin_audit` — 로그인/실패/설정 변경(before·after)/삭제/CSV 내보내기. 365일 보관",
        "요청 흐름 — 저장 1회가 기록 1건 — 1. 브라우저가 입력을 즉시 QR로 렌더(서버 무관). 입력 중에는 아무것도 전송하지 않음",
        "요청 흐름 — 저장 1회가 기록 1건 — 2. PNG/SVG/복사/인쇄/ZIP 클릭 → 클라이언트가 Wi-Fi 비밀번호를 `****`로 치환해 `POST /api/log`",
        "요청 흐름 — 저장 1회가 기록 1건 — 3. 서버: 기록 on/off → 같은 출처(Origin = Host)·JSON 검사 → IP 토큰버킷(30/분) → Content-Length·바이트 수 선검사(16KB) → 타입·이벤트 검증 → 종류별 필드 화이트리스트(행당 3,000자) → 저장 직전 마스킹(`hardenSecretsForStorage`: Wi-Fi 비밀번호 고정, 결제 식별자·전화·이메일 앞뒤만, 좌표 2자리, 자유 텍스트는 전체 저장) → 사이트 전체 300/분 상한 → insert",
        "요청 흐름 — 저장 1회가 기록 1건 — 4. 관리자는 비밀 입구 URL → 게이트 쿠키 → 비밀번호 + OTP → 세션(`__Host-`, Strict, User-Agent 바인딩, 24h · 기기 기억 시 30일)으로만 조회"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "제품",
         "title": "정적 QR만 — 리다이렉트·추적·단축 URL 없음",
         "why": "사용자의 인쇄물이 이 서버 가동에 종속되지 않게. 피싱 중계 위험·운영 책임이 따르는 기능은 넣지 않음"
        },
        {
         "area": "기록",
         "title": "입력 중 전송 폐기, 저장 행동 시점에만 1건",
         "why": "타이핑마다 저장되는 불쾌감 제거, 기록 1건 = 실제 QR 1개"
        },
        {
         "area": "보안",
         "title": "관리자는 404로 숨김 · 비밀 입구 + TOTP + IP 허용목록",
         "why": "로그인 폼 자체를 노출하지 않아 무차별 대입 표면 제거"
        },
        {
         "area": "보안",
         "title": "민감값은 클라이언트·서버 양쪽에서 마스킹, 설정으로 끌 수 없음",
         "why": "리뷰에서 \"설정으로 꺼지는 마스킹\"과 길이 기반 마스킹(비밀번호 길이 노출)이 지적되어 둘 다 폐기 → 끄는 설정 없이 고정 4자 마스킹"
        },
        {
         "area": "i18n",
         "title": "경로 기반, 영어 기본 `/`, 나머지 9개 언어 `/<코드>`. 언어 목록은 `locales.ts` 한 곳",
         "why": "검색엔진이 언어별로 색인·랭킹. `.com`은 국가 중립이라 hreflang으로 언어별 노출. 영어 롱테일이 주 유입, 스페인·포르투갈·힌디·인도네시아는 경쟁 낮은 롱테일"
        },
        {
         "area": "DB",
         "title": "SQLite → PostgreSQL + Drizzle 전환, 빌드는 DB 없이 성공",
         "why": "마이그레이션 이력·pg_dump·관리형 DB 이전 경로. 다른 프로젝트와 스택 통일"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "1차 리뷰(AI 도구 리뷰)에서 보안 지적 12건 — CSV 수식 주입, X-Forwarded-For 위조, 429에 Retry-After 없음, 본문 크기 검사 순서, 시간대 불일치, 로그아웃 감사로그 오염 등",
         "solution": "`'` 접두 + 따옴표 처리, X-Real-IP 우선·XFF 마지막 홉, Content-Length 선검사, KST 경계 계산, Origin·세션 검사. 3차 리뷰 통과"
        },
        {
         "tag": "",
         "problem": "리뷰: HTTPS에서 로그아웃 쿠키가 안 지워짐(`__Host-`는 Secure 필요), 로그인 API가 게이트 서명을 검증하지 않음, CSV 내보내기에 IP/게이트 검사 누락",
         "solution": "삭제 쿠키 속성 일치, 공용 `gateSatisfied()`로 통일, 관리자 404를 일반 404 페이지로 rewrite해 존재 노출 제거. 5차 리뷰 통과"
        },
        {
         "tag": "",
         "problem": "리뷰: Umami 대시보드를 서브도메인으로 공개하면 기본 계정(admin/umami) 상태에서 CT 로그 스캐너가 먼저 찾아 탈취 가능",
         "solution": "대시보드는 외부 미노출(127.0.0.1:3001, SSH 터널), Caddy는 `/umami/script.js`·`/umami/api/send`만 프록시. 별도 DNS·인증서도 불필요"
        },
        {
         "tag": "",
         "problem": "운영에서 언어 메뉴의 English를 눌러도 `/ko`로 되돌아감 — \"사이트 내 링크\" 판정이 `req.nextUrl.host`(컨테이너 내부 주소 `app:3000`)와 Referer를 비교해 공개 도메인에서는 항상 불일치. 로컬 E2E에서는 두 값이 같아 드러나지 않던 유형",
         "solution": "방문자가 쓴 Host(X-Forwarded-Host) 헤더 기준 `isFromThisSite`로 교체, 배포 후 운영에 Referer를 붙인 GET으로 200·쿠키 변경 확인. 배포 체크리스트에 \"프록시 뒤 동작은 운영에서 직접 확인\" 추가"
        },
        {
         "tag": "",
         "problem": "디스크 고갈 경로: 요청당 16KB·임의 키가 그대로 저장되어 IP 하나로 하루 약 0.7GB, IPv6 /64 순환 시 수십 배",
         "solution": "종류별 필드 화이트리스트 + 3,000자 + 전체 상한으로 차단"
        },
        {
         "tag": "",
         "problem": "퍼널의 미리보기→저장 비율이 100%를 넘음 — 미리보기는 세션×종류당 1회, 저장은 매번 세는 단위 불일치",
         "solution": "생성기의 첫 저장만 퍼널에 반영, 미리보기 단계가 없는 일괄 생성은 퍼널에서 제외"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "타입 17종 · 프레임 13종 · 사용 사례 9종 · 10개 언어 · 랜딩 260페이지(sitemap 311 URL) · 영어 가이드 8편 · 사전 10개(`Dict` 타입으로 누락 검출) · ADR 9편",
        "단위 테스트 194건(인코더·Pix/UPI/EPC 규격 벡터·프레임 레이아웃·입력 검증·마스킹·같은 출처 검사·로그인 잠금·TOTP RFC 벡터·요약·분석) + Playwright E2E 44건(언어별 lang/hreflang·통계 탭·언어 자동 감지·퍼널 집계·단계 안내·공개 API 가드 403/415·보안 헤더·관리자 폰 화면 넘침 포함), GitHub Actions CI(lint·타입·테스트·DB 없는 빌드·E2E·Docker)",
        "QR 17종: URL · SNS/앱 링크(31개 플랫폼 프리셋)",
        "출력: PNG 256~2048px(모듈 단위 정수 스케일 보정으로 픽셀 정확) · SVG · 클립보드 · 인쇄용 A4 안내판",
        "일괄 생성: 표 편집기 + 엑셀 2열 붙여 넣기 → 최대 200개 PNG ZIP + `index.csv`",
        "hreflang 10 + x-default, sitemap 311 URL, 랜딩 26종 × 10개 언어 = 260페이지(언어별로 새로 쓴 본문 400~600단어)",
        "페이지는 자기 언어 사전 청크만 받음(첫 로드 JS gzip 305→231KB)",
        "IP당 분당 30회 제한, 90일 자동 정리",
        "서버 비용 0원(도메인만 연 1만 원대)",
        "첫 로드 JS(gzip) `/` 305→231KB, `/about` 268→182KB, 화면 픽셀 동일",
        "20만 행 기준 대시보드 247→178ms, 통계 142→126ms(인덱스는 효과 5~20%·크기 3배라 보류)",
        "접근성 100 달성: 액센트 색을 AA 대비(5.9:1)로 조정, 접근성 이름 보정",
        "단위 102·E2E 24 통과 (Phase 7)",
        "단위 156 · E2E 34 (Phase 8)",
        "단위 166 · E2E 38 (Phase 9)",
        "단위 175 · E2E 40 (Phase 9 저녁)",
        "단위 194 · E2E 44 (Phase 10)",
        "외부 지적 6항목(SVG 로고·일괄 ZIP·입력값 저장·대량 요청·CSP/XSS·보안 헤더)을 코드·운영 응답 기준으로 점검",
        "사이트 전체 분당 상한(기록 300·퍼널 600, 본문 검증 뒤 차감)"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "Phase 1: 생성기 + 기록 + 관리자 (초기 구현)",
        "Phase 2: 영어 우선 · 타입 확장 · 일괄/인쇄",
        "Phase 3: 관리자 3중 잠금",
        "Phase 4: SEO 랜딩 · PostgreSQL · 배포 준비 (2026.10)",
        "Phase 5: 다국어 7개 추가 → 9개 언어 (2026.10)",
        "Phase 6: 분석 · 관리자 UX (2026.10)",
        "Phase 7: 출시 전 최종 점검과 수정 (2026.10.03)",
        "Phase 8: 공개 운영 시작 · 사용자 피드백 반영 (2026.10.04 ~ 05)",
        "Phase 9: 공개 후 보안 점검 · 언어 전환 버그 · 중국어 (2026.10.06)",
        "Phase 10: 광고 미승인 이후 · 유입 분석 · 관리자 개편 (2026.10.21 ~ 11.04)"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "list",
       "items": [
        "좋았던 점 — \"무엇을 하지 않을지\"를 먼저 정했다 — 동적 QR·구독·리더 기능을 ADR로 배제해 범위가 끝까지 흔들리지 않았다",
        "좋았던 점 — 구현과 별도로 리뷰(AI 도구 리뷰·지인 리뷰)를 두고 지적 → 수정 → 통과를 반복한 것이 보안 품질을 끌어올렸다(CSV 주입, 쿠키 속성, 게이트 서명, 일괄 생성 경로의 비밀번호 누락 등)",
        "좋았던 점 — 민감값 처리를 \"화면에서 가림\"이 아니라 \"저장 전 양쪽 마스킹\"으로 구조화했다",
        "트레이드오프 — 정적 QR이라 스캔 통계·수정 기능을 제공하지 못한다 — 이 수요는 의도적으로 포기",
        "트레이드오프 — 관리자 입구 URL을 운영자가 북마크해 두고, 게이트 쿠키(30일)가 만료되면 입구 URL부터 다시 열어야 한다",
        "트레이드오프 — 랜딩 260페이지의 사실 관계는 사람이 다시 확인해야 한다(iOS `geo:` 처리 등 일부는 \"확인 필요\"로 표기). 본문은 AI 도구로 초안을 만들고 사실 관계만 검토했으며, 비영어 9개 언어는 원어민 검수 전 — 사전 키 누락은 타입 검사로 잡히지만 어색한 표현은 못 잡는다",
        "트레이드오프 — 엣지→원본 구간이 평문이다(Cloudflare Flexible). 기존 서비스가 80/443 을 써서 8080 + 프록시로 시작한 과도기 구성이며, Origin CA 인증서로 Full(strict) 전환 예정",
        "트레이드오프 — 세션은 서버 저장 없는 JWT 라 개별 폐기 수단이 없다(전체 폐기는 SESSION_SECRET 교체). 로그인 잠금·OTP 재사용 차단·레이트리밋은 프로세스 메모리라 단일 인스턴스 전제",
        "다음 단계 — 도메인 연결 완료(getqrmaker.com, Cloudflare 프록시), Search Console·Bing 등록 완료(2026.10.05), 색인 확인(10.27). AdSense는 미승인 → 가이드·이용약관·연락처를 보강했고 유입·색인이 쌓이면 재신청. 언어별·출처별 유입 지표로 랜딩 페이지 개선. CSP는 Report-Only로 위반 보고를 모은 뒤 확정",
        "다음 단계 — 배포 후 운영 수치(Search Console 노출·클릭, AdSense 승인, 업타임)를 README에 반영",
        "다음 단계 — 로드맵 1~3번(프레임, 지역 결제 QR, 랜딩 확장)은 배포 전에 반영. 다음은 기능 로드맵의 로컬 저장 → 모듈 모양 순서로, 배포 2주 뒤 통계 탭의 언어별 저장 수·퍼널로 결제 QR 효과를 확인한 뒤 결정"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "서비스 열기",
     "url": "https://getqrmaker.com"
    },
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/qr-web"
    }
   ]
  },
  {
   "slug": "localconvert",
   "id": "40fb103be8eb819da6e0d6feb8951c09",
   "name": "LocalConvert",
   "one": "파일을 서버로 보내지 않고 브라우저 안에서 변환하는 10개 언어 공개 서비스",
   "problem": "5000만 화소 사진 압축에 57.9초·3.8GB",
   "solution": "워커 풀 메모리 예산, 디코딩하면서 줄이기로 12.7초·2.3GB",
   "facts": [
    "단위 테스트 243 + 브라우저 E2E 250(4엔진)",
    "VictoriaMetrics, Alertmanager, Grafana 운영 모니터링"
   ],
   "kind": "personal",
   "title": "LocalConvert — 파일을 서버로 보내지 않는 브라우저 변환기 (10개 언어 서비스)",
   "summary": "사진·PDF·엑셀·영상을 브라우저 탭 안(Web Worker + WebAssembly)에서 변환하는 공개 웹서비스. 업로드 0바이트, SSIM 기반 스마트 압축, 10개 언어 SSG 280페이지 + 스트리밍 SSR, VictoriaMetrics·Alertmanager 운영 모니터링. Oracle Cloud에서 Docker Compose로 운영.",
   "role": "변환 엔진(워커 풀·WASM 코덱·플러그인 계약) → SSIM 직접 구현·스마트 압축 탐색 알고리즘(v1→v6) → 큰 파일 메모리 예산·PDF 병렬 압축 → 10개 언어 SSG + 스트리밍 SSR + nginx 캐시 → 익명 통계·VictoriaMetrics·Alertmanager 알림·SLO → 보안·접근성 점검 → Docker Compose로 OCI 배포.",
   "people": "",
   "status": "2026.11 convert.getqrmaker.com 공개(Oracle Cloud VM, Docker Compose, HTTPS는 Cloudflare). 단위 243 + 브라우저 E2E 250(4개 환경) + 운영 경로 31항목, CI 통과",
   "stack": [
    "TypeScript",
    "React",
    "Docker",
    "OCI",
    "GitHub Actions",
    "Linux"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/assets/main.png?v=20261113b",
     "cap": "메인, 파일 놓기, 원본/변환 비교 슬라이더"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/assets/smart-compress.png?v=20261113b",
     "cap": "스마트 압축, 목표 SSIM을 넘는 가장 작은 파일 탐색"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/assets/privacy.png?v=20261113b",
     "cap": "파일은 어디로 가나, 서버로 가는 바이트 0"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/assets/meta.png?v=20261113b",
     "cap": "숨은 정보 지우기, 위치·기종·촬영 시각은 변환 때 빠지고 색 프로필만 남음"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/assets/admin.png?v=20261113b",
     "cap": "관리자 화면, 변환·유입·성능·서버·오류 로그·알림(테스트용 가상 자료)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/assets/grafana.png?v=20261113b",
     "cap": "Grafana, 대시보드 5개를 코드로 관리(테스트용 가상 자료)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/assets/mobile.png?v=20261113b",
     "cap": "모바일(어두운 화면)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/docs/diagrams/01-system.png?v=20261113b",
     "cap": "LocalConvert 시스템 구성도"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/docs/diagrams/03-convert-flow.png",
     "cap": "변환 흐름"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-converter/main/docs/diagrams/07-smart-compress.png",
     "cap": "스마트 압축 탐색"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "라이브: convert.getqrmaker.com — 2026.11 공개 (10개 언어, 브라우저 언어에 맞는 판으로 자동 안내)"
      },
      {
       "t": "p",
       "text": "온라인 변환기는 대부분 파일을 서버로 올려 변환한 뒤 돌려준다. 사진의 위치 정보·사내 문서가 남의 서버를 거치는 구조다. 이 서비스는 변환을 전부 브라우저 탭 안(Web Worker + WebAssembly)에서 처리하고, 서버는 페이지를 내주고 익명 숫자(형식·크기·처리 시간)만 받는다. CSP `connect-src 'self'`로 파일 바이트가 다른 서버로 나갈 경로 자체를 막았다. 광고·회원가입 없음."
      },
      {
       "t": "p",
       "text": "문제 — 온라인 변환기는 파일을 서버로 올리는 구조가 기본 — 사진의 GPS, 사내 문서가 제3자 서버를 거침"
      },
      {
       "t": "p",
       "text": "문제 — 브라우저에서 변환하면 서버 문제는 사라지지만, 5000만 화소 사진·369MB PDF 같은 큰 파일에서 탭 메모리 한도를 넘고, 사파리·파이어폭스마다 API가 다름"
      },
      {
       "t": "p",
       "text": "문제 — 운영자는 파일 내용 없이도 \"어떤 변환이 실패하고 느린지\"를 알아야 함"
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "list",
       "items": [
        "사용 기술 (코드 기준): TypeScript, React 19(`prerenderToNodeStream`·`renderToPipeableStream`), Vite 8, Web Worker + WebAssembly(jSquash·libheif·resvg·pdf.js), WebCodecs, Fastify(Node 24), nginx, VictoriaMetrics·VictoriaLogs·vmalert·Alertmanager, Grafana(대시보드 코드 관리), Docker Compose, Oracle Cloud VM, Vitest·Playwright, GitHub Actions",
        "렌더링 방식 — 하이브리드 렌더링(SSG + 스트리밍 SSR) — SSG(Static Site Generation, 정적 사이트 생성): 빌드할 때 페이지를 완성된 HTML로 만들어 두고 요청이 오면 그대로 내준다. 요청마다 서버가 그릴 필요가 없어 빠르고, 검색엔진·AI 크롤러가 자바스크립트를 실행하지 않아도 본문을 읽는다",
        "렌더링 방식 — 스트리밍 SSR(Server-Side Rendering): 미리 만들어 두지 않은 주소는 요청이 올 때 서버가 그리고, 완성된 부분부터 흘려보낸다. 결과는 nginx가 캐시해 다음 요청부터는 SSG처럼 바로 나간다",
        "렌더링 방식 — 하이드레이션(Hydration): 받은 HTML 위에 같은 React 컴포넌트를 붙여 파일 놓기·버튼 같은 동작을 살린다",
        "렌더링 방식 — 섞은 이유: 변환 조합 × 10개 언어는 형식을 더할 때마다 곱으로 늘어(현재 SSR 몫 19가지 × 10개 언어 = 190주소) 전부 SSG면 빌드가 느려지고, 전부 SSR이면 서버 부하와 첫 응답 시간이 늘어난다 → 자주 찾는 280페이지만 SSG, 나머지는 SSR + 캐시. SSR 서버가 죽어도 캐시·정적 404로 사이트는 계속 동작",
        "데이터 모델 — 관계형 DB 없이 \"무엇이 무엇으로 바뀌어 어디에 남는가\"로 설계했다.",
        "데이터 모델 — 브라우저 → 서버: `TelemetryBatch { v: 1, events[1~50] }`. 이벤트 4종(`conv`·`vital`·`err`·`pv`), 값은 전부 허용 목록(enum) 또는 범위 있는 숫자. 파일 이름·내용은 스키마에 자리가 없음. 오류 메시지는 경로·이름·메일·URL을 지운 300자",
        "데이터 모델 — 서버: 이벤트 → Prometheus 지표(VictoriaMetrics, 90일), 브라우저 오류 → VictoriaLogs(30일), 관리자 알림 설정 → `alert-settings.json` → `fc.rules.yml`·`alertmanager.yml` 생성",
        "데이터 모델 — 라벨 폭증 방지: 경로 원문 대신 종류(`page`·`landing`…), User-Agent 원문 대신 브라우저 6종·기기 2종·봇 16종",
        "변환 흐름 — 1. 파일 머리(256KB)만 읽어 가로·세로 파악(JPG SOF·PNG IHDR·WebP·HEIC/AVIF ispe) → 플러그인 `validate()`·`cost()`로 예상 메모리 계산",
        "변환 흐름 — 2. 기기 메모리 예산 안에서만 워커 풀 입장(혼자 예산을 넘는 작업은 혼자 실행), 작업 하나가 기기 한도(예산의 3배)를 넘으면 시작 전 '약 X 필요, 한도 Y' 안내",
        "변환 흐름 — 3. 워커가 필요한 WASM만 불러 변환 → 결과는 탭 안 Blob, 위치 정보(GPS)·카메라 정보 제거",
        "변환 흐름 — 4. 통계는 숫자만 20개 또는 5초 묶음으로 전송, 닫을 때 `sendBeacon`. 재시도 없음(일부 빠져도 되는 자료)"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "제품",
         "title": "업로드 없음 — 변환은 전부 브라우저, CSP `connect-src 'self'`",
         "why": "개인정보를 약속이 아니라 구조로 보장. 서버 비용이 사용량과 무관"
        },
        {
         "area": "구조",
         "title": "변환기 플러그인 계약(`inputs`·`outputs`·`validate`·`cost`·`load`)",
         "why": "작업 추가 = 명세 하나. 지연 로딩으로 첫 화면 JS 예산 안에서 기능을 계속 늘림"
        },
        {
         "area": "품질",
         "title": "스마트 압축은 SSIM 목표를 넘는 가장 작은 파일을 탐색",
         "why": "'품질 80' 같은 고정값은 사진마다 결과 화질이 다름. 목표 화질을 기준으로 삼음"
        },
        {
         "area": "안정성",
         "title": "워커 풀에 메모리 예산 입장 제어 · 격벽",
         "why": "아이폰 사파리 탭 한도(대략 1.5GB 안팎으로 가정, 실기기 미확인)를 넘으면 탭이 통째로 꺼짐. 한 작업이 죽어도 그 워커만 교체"
        },
        {
         "area": "렌더링",
         "title": "하이브리드 SSG + 스트리밍 SSR · nginx 캐시(200 하루, 404 10분, stale 일주일)",
         "why": "주요 280페이지는 빌드 시점 정적 생성(SSG)으로 크롤러가 JS 없이 본문을 읽게 하고, 조합이 많아 전부 만들어 둘 수 없는 롱테일은 요청 시 렌더. SSR이 죽어도 캐시·정적 404로 동작"
        },
        {
         "area": "운영",
         "title": "SLO 오류 예산 소진 속도 알림(1시간·5분 14.4배, 6시간·30분 6배)",
         "why": "단순 임계값 알림의 오탐·늦은 감지를 줄임. 테스트에서 목표를 기본 99%에서 99.5%로 올려 실제로 울리는지 확인"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "SSIM이 흐림 이미지에서만 0.0032 차이 → 가설: 계산식이 아니라 테두리 처리 차이",
         "solution": "테두리 제외로 바꾸자 7종 전부 차이 ≤ 0.000002, 허용치를 0.00001로 조임"
        },
        {
         "tag": "",
         "problem": "100장 일괄이 오히려 느려짐",
         "solution": "가설 1 \"워커 재활용 기준\"은 일부 맞음(25.2 → 21~22초), 가설 2 \"메모리 예산이 동시 실행을 줄임\"은 측정으로 기각"
        },
        {
         "tag": "",
         "problem": "색 판정 v1이 기준을 정한 그림에선 26/27인데 처음 보는 그림에선 17/36 — 기준을 정한 데이터에만 맞춰져 있었음",
         "solution": "사진 데이터로만 기준을 정하고 검증 데이터는 확인에만 쓰는 방식으로 v3"
        },
        {
         "tag": "",
         "problem": "보안 점검: `TRUST_PROXY=true`가 X-Forwarded-For 맨 왼쪽을 믿어 헤더만 바꾸면 로그인 5회/분 제한이 풀림",
         "solution": "홉 수만큼 오른쪽에서만 신뢰"
        },
        {
         "tag": "",
         "problem": "SSR 캐시 오염: 캐시 키가 디코드된 `$uri`라 `/es/avif%2Dto-png`의 404가 정상 주소 자리에 캐시",
         "solution": "키를 원문 주소로"
        },
        {
         "tag": "",
         "problem": "장면을 지나치면 세는 숫자(12/12)가 0으로 돌아감, 빌드본에서만 재현 → CSS 압축기가 이름 없는 `animation` 줄임꼴을 `none`으로 줄여 끝값 유지 설정이 사라짐",
         "solution": "풀어 쓴 속성으로 교체"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "형식 조합 33가지(이미지·PDF·엑셀/CSV/JSON, 첫 화면 형식 지도 기준)와 영상·음성 변환 · 10개 언어 · SSG 280페이지 + 목록에 없는 조합은 스트리밍 SSR(하이브리드 렌더링) · 사이트맵 470주소",
        "단위 테스트 243건(웹 174·API 58·공용 11) + Playwright 브라우저 E2E 250건(Edge·WebKit·Firefox·아이폰 화면 4개 환경, 접근성 axe·시각 회귀 포함) + 운영 경로 검사 31항목(`e2e/stack.mjs`), GitHub Actions CI",
        "번들 예산을 CI에서 강제: 첫 화면 JS 84.0KB/90KB(gzip), 무거운 WASM(AVIF 3.5MB·HEIC 2MB·pdf.js 1.3MB)은 해당 기능을 쓸 때만 받음",
        "SSIM 직접 구현 → scikit-image 값과 대조, 4000×3000 기준 1397ms·620MB → 512ms·약 1MB(가로 블러를 11줄 고리 버퍼에만 보관)",
        "품질 탐색: Kodak 22장 × JPG/WebP/AVIF × 품질 1~100을 전부 인코딩한 정답표(6,600회)로 버전별 비교, 예측 전략은 leave-one-out으로만 평가해 과적합 방지. 평균 인코딩 횟수 7.7회(이분 탐색) → 2.4~4.2회(v5), 최적 대비 손해 0%",
        "허용 오차를 넓혀 인코딩 횟수를 줄이는 안 → 손해 평균 최대 9.4%·최악 21.8%로 기각",
        "첫 화면 JS gzip 106KB → 81KB",
        "5000만 화소 스마트 압축 57.9초·3.8GB → 12.7초·2.3GB, 369MB PDF 용량 줄이기 139.7초 → 39~40초",
        "최고 메모리 4.1 → 3.8GB",
        "Kodak 사진 181조합 중 오판 0, 검증 두 묶음 각 36개 중 29개 판별",
        "PDF 같은 사진 합치기(사전 + 내용 SHA-256): 12쪽 3.76MB → 170KB",
        "1쪽 사진 + 2쪽 화면 캡처 PDF 982KB → 305KB(캡처는 그대로)",
        "스마트 압축 병렬 후보(v6): 파일 하나 압축 시 품질 후보 2개를 동시에 측정 → 브라우저 실측 300만 화소 5.5초 → 3.5초(−37%), 결과 바이트 동일",
        "Flate 사진 판별이 처음 보는 사진에서 15/36(42%)만 판별",
        "vmalert 규칙 11개 + Watchdog",
        "화면 크기 전수 점검: 화면 13종(320×568 ~ 2560×1440) × 10개 언어 × 장면별로 잘림·가로 넘침·말줄임·빈 여백을 재는 스크립트 → 288건(9종류) 중 실제 문제를 수정",
        "Grafana 대시보드 5개(패널 54개)",
        "현재 SSR 몫 19가지 × 10개 언어 = 190주소",
        "시각 회귀 기준 20장 중 8장이 CSS 없이 찍혀 있었음"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "Phase 1: 변환 엔진 · SSIM · 스마트 압축 알고리즘",
        "Phase 2: 첫 화면 번들 · 큰 파일 메모리",
        "Phase 3: 플러그인 계약 · 다국어 SSG + SSR · 관리자",
        "Phase 4: 화질 판정 고도화 · PDF · 영상",
        "Phase 5: 운영 · 보안 · 접근성 · 배포 준비 (2026.11)",
        "Phase 6: 화면 리뉴얼 · 화면 크기 점검 · 첫 배포 (2026.11)",
        "실제 공개는 Phase 6(2026.11.13)"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "list",
       "items": [
        "좋았던 점 — 성능 개선을 감이 아니라 기준선 실측 → 가설 → 재측정으로 진행했고, 틀린 가설(동시 실행 제한, 병렬 탐색 무효)도 측정으로 걸러 기록했다",
        "좋았던 점 — 판정 기준(색 번짐, 사진 판별)을 정할 때 기준 데이터와 검증 데이터를 분리해, 정한 데이터에만 맞는 기준을 두 번 발견했다",
        "좋았던 점 — \"업로드하지 않는다\"를 문구가 아니라 CSP·통계 스키마·E2E(통계에 파일 이름이 섞이면 실패)로 강제했다",
        "트레이드오프 — 변환 속도가 사용자 기기 성능에 좌우된다 — 저사양 폰에서 큰 파일은 시작 전 안내로 막는다",
        "트레이드오프 — 오피스·한글 문서 → PDF는 브라우저 안에서 정확히 만들 수 없어 지원하지 않는다(업로드하지 않는다는 원칙 유지)",
        "트레이드오프 — 사진 판별은 평평한 영역이 많은 사진을 놓친다(처음 보는 데이터에서 판별률 42%). 놓친 쪽은 덜 줄어들 뿐 화질 손해는 없게 설계",
        "트레이드오프 — 서버 한 대 구성이라 VM 장애 시 사이트가 멈춘다(변환 자체는 이미 받은 페이지로 계속). 관리형 서비스로의 확장·AWS 이전 구성은 설계 문서로만 준비",
        "다음 단계 — 실기기(아이폰 사파리) 큰 파일 한도 확인, 브로틀리 압축 적용",
        "다음 단계 — 운영 지표(변환 성공률·p95 처리 시간·LCP)로 알림 기준값 조정",
        "다음 단계 — 확장 설계(OCI Object Storage 백업·Vault·OCIR·CI 배포) 단계 적용"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "서비스 열기",
     "url": "https://convert.getqrmaker.com"
    },
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/file-converter"
    }
   ]
  },
  {
   "slug": "groomer",
   "id": "422b103be8eb8152b0a8ca80b8201e10",
   "name": "Groomer Desk",
   "one": "1인 애견 미용 가게의 예약·고객·매출을 폰 하나로 관리하는 웹앱, 2026.11 시험 운영(현재는 운영 종료)",
   "problem": "저장 직후 화면을 옮기면 방금 넣은 자료가 사라짐",
   "solution": "저장마다 여닫던 연결을 열어 둔 채 즉시 확정, 20회 반복으로 확인",
   "facts": [
    "단위 테스트 81 + 브라우저 흐름 198"
   ],
   "kind": "personal",
   "title": "Groomer Desk — 1인 애견 미용·호텔 가게를 위한 예약·고객·매출 관리",
   "summary": "혼자 가게를 보는 애견 미용사가 폰 하나로 예약·고객·호텔·매출을 관리하는 웹앱(PWA). 장부는 기기 안 IndexedDB에 저장하고, 서버 연결을 위한 변경 기록 방식 동기화 계층과 결제·문자·로그인 업체를 끼우는 자리까지 구현. 손님 예약 페이지와 판매자용 통합 관리자(요금제·구독·문자 건수) 포함. Oracle Cloud에서 Docker Compose로 시험 운영(2026.11, 현재는 운영 종료).",
   "role": "가게 화면(예약·고객·호텔·매출·보고서) → 손님 예약 페이지(가게 주소·로고·색·빈 시간 고르기) → 기기 저장 계층(IndexedDB 한 트랜잭션 저장·사진 분리) → 변경 기록 방식 동기화 계층 → 결제·문자·로그인 업체를 끼우는 자리와 흐름 → 통합 관리자(요금제·구독 결제·문자 건수) → 화면 나눠 싣기·PWA 오프라인 → 화면 폭 5종 점검 → Docker Compose로 OCI 배포.",
   "people": "",
   "status": "2026.11 Oracle Cloud VM(Docker Compose + Caddy)에서 시험 운영(현재는 운영 종료), 도메인·HTTPS 연결 전. 단위 81 + 브라우저 흐름 198 + 배포판(빌드 결과를 로컬에서 띄운 것) 오프라인 7항목 통과",
   "stack": [
    "TypeScript",
    "React",
    "Docker",
    "OCI",
    "Linux"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/groomer-desk/main/assets/main.png?v=20261124b",
     "cap": "홈, 다음 차례, 이번 달 매출, 호텔 현황, 못 받은 돈, 오늘 일정"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/groomer-desk/main/assets/calendar.png?v=20261124b",
     "cap": "일정, 일·주·월, 길게 눌러 끌어 옮기기, 호텔은 위쪽 띠"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/groomer-desk/main/assets/pets.png?v=20261124b",
     "cap": "고객, 사진 카드, 주의 표시, 못 받은 돈·백신 임박 걸러 보기"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/groomer-desk/main/assets/sales.png?v=20261124b",
     "cap": "매출·결제, 하루 마감, 못 받은 돈 받기, 횟수권·회원권"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/groomer-desk/main/assets/admin.png?v=20261124b",
     "cap": "통합 관리자, 월 반복 매출, 전환·해지율, 요금제별 가게 수(시연용 가상 자료)"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/groomer-desk/main/assets/mobile-book.png?v=20261124b",
     "cap": "손님 예약 페이지(390px), 2주 날짜 줄, 빈 시간만 펼쳐서 고르기"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/groomer-desk/main/docs/diagrams/01-system.png?v=20261124b",
     "cap": "Groomer Desk 시스템 구성도"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "배포: Oracle Cloud VM에서 시험 운영(2026.11, 현재는 운영 종료) — 도메인·HTTPS 연결 전"
      },
      {
       "t": "p",
       "text": "혼자 가게를 보는 애견 미용사는 예약을 메신저로 받고, 고객 정보와 주의점을 수첩이나 메모 앱에 적고, 매출을 따로 계산한다. 이 서비스는 반려동물 한 마리에 가족 연락처 여러 개를 묶고 예약·미용 사진·주의점·결제를 한곳에 둔다. 지금은 서버 없이 기기 안(IndexedDB)에만 저장하고, 서버가 있어야 하는 기능(로그인·문자 발송·카드 결제)은 흉내 내지 않고 \"준비 중\"으로 표시한다."
      },
      {
       "t": "p",
       "text": "문제 — 1인 미용 가게는 예약(메신저) · 고객 메모(수첩) · 매출(계산기)이 흩어져 있고, 한 반려동물을 가족 여러 명이 맡기고 데려감"
      },
      {
       "t": "p",
       "text": "문제 — 기존 예약 서비스의 예약 페이지는 가게보다 서비스 이름이 먼저 보임"
      },
      {
       "t": "p",
       "text": "문제 — 가게마다 문자 사용량 차이가 커서 한 가지 요금으로 묶기 어려움"
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "list",
       "items": [
        "사용 기술 (코드 기준): TypeScript, React 19, React Router 7, Vite 8, IndexedDB, Service Worker(PWA), Contact Picker API, qrcode, lucide-react, Vitest·Playwright, Caddy, Docker Compose, Oracle Cloud VM",
        "데이터 모델 — 서버 DB 없이 \"기기 안에서 무엇이 어디에 남는가\"로 설계했다.",
        "데이터 모델 — IndexedDB `groomer-desk/kv` 한 곳: `db`(가벼운 장부) · `photo:<id>`(사진 한 장씩) · `platform`(통합 관리자) · `outbox`·`syncCursor`(동기화)",
        "데이터 모델 — 장부: 가족 → 연락처 여러 개 → 반려동물 → 방문(미용·호텔) → 결제. 설정에 가게 주소·로고·대표 색·예약 페이지 옵션",
        "데이터 모델 — 변경 기록: `Change { col, id, doc, at }` — 문서 하나가 바뀔 때마다 한 줄, 지움은 `doc: null`",
        "데이터 모델 — 요금제: 고객 수 한도 · 기능 목록 · 기본 문자 건수 · 예약 페이지 표시 숨기기 허용",
        "저장 흐름 — 1. 화면이 `put`·`remove`·`mutate`를 부름 → 메모리의 장부를 새 것으로 교체, 화면 갱신",
        "저장 흐름 — 2. 사진을 장부에서 떼어 이름으로 바꿈(`packPhotos`) → 새 사진과 가벼운 장부를 한 트랜잭션으로 기록, 연결은 열어 둔 채 바로 확정",
        "저장 흐름 — 3. 이전·이후 장부를 비교해 바뀐 문서만 변경 기록으로 만듦(`diffDb`) → `outbox`에 쌓음",
        "저장 흐름 — 4. 서버가 붙으면 `push`로 보내고 `pull(cursor)`로 받아 합침(`applyChanges`, 나중에 온 것이 이김)",
        "바깥 서비스를 끼우는 자리 — 결제·문자 업체는 나라마다 달라서, 화면이 특정 업체를 모르도록 자리만 정의했다(`src/services`).",
        "바깥 서비스를 끼우는 자리 — 자리 5개: `cardPay`(손님에게 받는 카드 결제) · `billing`(구독료·문자 충전) · `messenger`(문자·알림톡·왓츠앱·이메일) · `auth`(로그인) · `backend`(장부 서버)",
        "바깥 서비스를 끼우는 자리 — `setup.ts` 한 곳에서 끼우면 화면의 \"준비 중\"이 실제 동작으로 바뀜 → 화면 코드는 그대로. 끼우지 않으면 손으로 적는 방식으로 동작",
        "바깥 서비스를 끼우는 자리 — 결제: 우리 쪽 기록 id를 주문 번호로 넘겨 중복 결제 방지 → 업체·거래 번호를 기록에 남김 → 환불은 기록을 지우지 않고 환불 줄을 추가",
        "바깥 서비스를 끼우는 자리 — 메시지: 남은 건수 확인 → 발송 → 건수 차감(기본 건수 먼저, 넘는 만큼 충전분). 전화번호는 가게 나라 기준 국제 표기(E.164)로 변환, 이메일은 건수 차감 없음",
        "바깥 서비스를 끼우는 자리 — 실패는 예외가 아니라 결과(`status`)로 돌려줌 → 화면이 이유를 표시"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "제품",
         "title": "서버를 나중으로 — 기기 저장으로 시작, 서버 기능은 \"준비 중\" 표시",
         "why": "첫 사용자가 실제로 쓰는지부터 확인. 동작하지 않는 기능을 있는 것처럼 보이지 않게 함"
        },
        {
         "area": "구조",
         "title": "저장 계층이 바뀐 문서만 알려 주는 변경 기록 방식",
         "why": "동기화가 화면 코드와 섞이지 않음. 서버는 `push`·`pull` 두 함수만 맞추면 연결"
        },
        {
         "area": "성능",
         "title": "사진을 장부에서 분리해 한 장씩 저장",
         "why": "장부 안에 두면 무엇을 바꾸든 전체(사진 1000장 ≈ 70MB)를 다시 씀. 분리 뒤 저장 2~4ms, 서버 파일 저장소로 옮기기도 쉬움"
        },
        {
         "area": "안정성",
         "title": "저장은 한 트랜잭션 + 즉시 확정",
         "why": "저장 직후 화면을 옮기면 자료가 빠지던 문제. 연결을 매번 여닫지 않고 열어 둠"
        },
        {
         "area": "과금",
         "title": "문자는 요금제 기본 건수 + 묶음 충전",
         "why": "월정액만 두면 적게 쓰는 가게가 손해, 건당만 두면 매달 값이 흔들림"
        },
        {
         "area": "확장",
         "title": "결제·문자·로그인은 업체를 정하지 않고 끼우는 자리만 정의",
         "why": "한국과 해외의 결제·문자 업체가 다름. 업체가 바뀌어도 화면과 흐름은 그대로, 가짜 업체로 흐름을 단위 테스트"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "저장 직후 화면을 옮기면 방금 넣은 자료가 사라짐(브라우저 검사에서 간헐적으로 실패)",
         "solution": "저장마다 연결을 여닫던 것을 열어 둔 채 즉시 확정으로 변경, 20회 반복으로 확인"
        },
        {
         "tag": "",
         "problem": "예약 페이지가 서비스 홍보가 되는 구조",
         "solution": "가게 정보를 앞에 두고 서비스 이름은 맨 아래 한 줄, 숨기기는 상위 요금제에 묶음"
        },
        {
         "tag": "",
         "problem": "나눠 실은 화면이 오프라인에서 안 열릴 수 있음",
         "solution": "첫 화면 뒤 전부 미리 받아 서비스 워커가 캐시, 인터넷을 끊고 여는 검사 추가"
        },
        {
         "tag": "",
         "problem": "수치 검사(가로 넘침 0)는 통과했는데 날짜 줄이 카드 끝에서 잘리고 PC에서는 넘길 방법이 없음",
         "solution": "넓은 화면은 두 줄로 전부 표시, 화면 그대로 찍어 확인하는 절차 추가"
        },
        {
         "tag": "",
         "problem": "배포 뒤 빈 화면: `crypto.randomUUID`는 HTTPS에서만 제공됨",
         "solution": "`getRandomValues`로 같은 모양의 값을 만드는 대체 경로, 복사 기능도 대체 경로 추가"
        },
        {
         "tag": "",
         "problem": "실제 결제한 기록을 지우면 돈은 그대로인데 장부만 맞지 않게 됨",
         "solution": "거래 번호가 있는 기록은 지우기 대신 환불, 환불 줄을 따로 남겨 하루 마감·보고서 계산은 그대로 사용"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "가게 화면 20여 개(홈·일정·고객·호텔·메시지·예약 요청·매출·보고서·재방문·서비스·상품·직원·동의서·설정) + 손님 예약 페이지 + 통합 관리자 9개 화면",
        "단위 테스트 81건(가짜 업체로 돌리는 결제·환불·메시지 발송·문자 충전 흐름 포함) + Playwright 브라우저 흐름 198건(고객 등록 → 예약 → 결제 → 영수증, 손님 요청 → 수락, 호텔, 되돌리기, 한국어·영어·어두운 화면) + 배포판(빌드 결과를 로컬에서 띄운 것) 오프라인 7항목",
        "전 화면을 폭 360·390·768·1024·1440에서 열어 화면 밖으로 나간 것·잘린 글자·꺾인 금액 검사",
        "처음 받는 스크립트 581kB → 약 394kB(화면 단위 코드 분할), 사진 1000장에서 저장 한 번 약 49ms → 2~4ms",
        "사진 용량 실측: 한 장 55~130KB(긴 변 1000px), 1000장이면 장부 약 70MB",
        "가게 79곳·결제 90건·기록 120건을 넣어 폭 1440·390에서 줄 수·줄 높이·넘침을 검사",
        "20회 반복으로 확인"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "Phase 1: 가게 화면 · 입력 흐름",
        "Phase 2: 손님 예약 페이지 · 통합 관리자",
        "Phase 3: 저장 구조 · 동기화 계층 · 속도",
        "Phase 4: 화면 점검 · 배포 (2026.11)",
        "Phase 5: 확장 자리 · 통합 관리자 정리 (2026.11)"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "list",
       "items": [
        "좋았던 점 — 서버가 필요한 기능을 흉내 내지 않고 \"준비 중\"으로 두면서, 서버를 붙일 자리(변경 기록·사진 분리)는 먼저 만들어 두었다",
        "좋았던 점 — 사진 저장 문제를 감이 아니라 실측(70MB·49ms) → 분리 → 재측정(2~4ms)으로 확인했다",
        "좋았던 점 — 브라우저 흐름 검사가 간헐적으로 실패하던 것을 검사 탓으로 넘기지 않고 따라가 실제 자료 유실 버그를 찾았다",
        "트레이드오프 — 자료가 기기마다 따로다 — 폰을 바꾸면 내보내기·불러오기로 옮겨야 하고, 예약 링크도 서버가 붙기 전에는 같은 기기에서만 요청이 보인다",
        "트레이드오프 — 동기화 계층의 주고받는 부분은 실제 서버로 확인하지 못했다(변경 기록 만들기·합치기는 단위 테스트로 확인)",
        "트레이드오프 — 수치 검사만으로는 화면 깨짐을 놓친다 — 화면 그대로 찍어 보는 절차를 따로 둠",
        "다음 단계 — 도메인·HTTPS 연결 → 실제 폰에서 설치·오프라인·연락처 가져오기 확인",
        "다음 단계 — 로그인과 장부 서버 저장(동기화 계층 연결), 사진 파일 저장소",
        "다음 단계 — 문자 발송·결제 업체 구현을 자리에 끼우기, 문자 건수 월 초기화"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/groomer-desk"
    }
   ]
  },
  {
   "slug": "meal",
   "id": "3cfb103be8eb816baff1e42a26f3cb75",
   "name": "급식 알레르기 판별",
   "one": "학생 알레르기와 급식 식단을 매일 대조하는 웹앱, 초등학교 1개교 사용 중",
   "problem": "담당자가 매일 식단표와 학생 명단을 눈으로 대조",
   "solution": "NEIS 식단 자동 대조, 담당자·학부모에게 알림",
   "facts": [
    "단위 테스트 78건(node:test)"
   ],
   "kind": "company",
   "title": "급식 알레르기 판별 시스템",
   "summary": "학생 알레르기 정보와 NEIS 급식 식단을 매일 자동 대조해 \"오늘 급식을 못 먹는 학생\"을 보여주고 담당자·학부모에게 알리는 서버리스 웹앱. Google Apps Script + Sheets 만으로 운영비 0원.",
   "role": "요구사항 정의(SPEC) → 순수 로직 + 단위 테스트 → Apps Script 백엔드(시트/인증/동기화/알림) → 웹앱 SPA → 배포 스크립트 → 운영·이관 가이드 및 아키텍처 문서.",
   "people": "",
   "status": "2026.09.01 웹앱 배포, 운영 중 (재배포해도 주소가 바뀌지 않는 방식). 2026.09.21 학생별 월간 현황·통신문 인쇄·동기화 달별 건수 반영. 2026.10.08 서버 함수 노출 차단·NEIS 빈 응답 시 삭제 방지 수정",
   "stack": [
    "Google Apps Script",
    "JavaScript",
    "Google Sheets",
    "html",
    "css",
    "REST API"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/meal-allergen-checker/main/assets/dashboard.png",
     "cap": "대시보드, 가상 데이터"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/meal-allergen-checker/main/assets/board.png",
     "cap": "전광판, 급식실 모니터용"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/meal-allergen-checker/main/assets/student-editor.png",
     "cap": "학생 수정, 19종 체크 + 기타 키워드"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/meal-allergen-checker/main/assets/print.png",
     "cap": "인쇄, A4 미리보기"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/meal-allergen-checker/main/assets/architecture.png?v=4",
     "cap": "급식 알레르기 판별 시스템 아키텍처"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "학교 담당자가 매일 식단표와 학생 알레르기 명단을 눈으로 대조하던 일을, NEIS 공공 API + Google Apps Script 로 자동화한 웹앱. 서버·설치·유료 인프라 없이 구글 계정 하나로 돌아가며, 담당자에게는 매일 아침 요약 메일, 학부모에게는 전날 저녁 개별 알림을 보낸다. GitHub 공개 저장소 · 단위 테스트 78건 · 비개발자용 설치/이관 가이드 포함."
      },
      {
       "t": "p",
       "text": "목적: 학생별 알레르기(표준 19종 + 기타 키워드)와 NEIS 급식 식단을 매일 자동으로 대조해서 \"오늘/이번 주/이번 달 급식을 못 먹는 학생\"을 화면·인쇄물·알림으로 바로 전달한다."
      },
      {
       "t": "h",
       "text": "제약"
      },
      {
       "t": "list",
       "items": [
        "비용 0원: 학교 현장에서 서버 비용·구독을 결재받기 어렵다 → Google Sheets + Apps Script 만 사용",
        "설치 없음: 담당자는 웹앱 링크 하나만 연다. 스마트폰 브라우저에서도 동작",
        "개인정보는 전용 구글 계정 안에: 학생 명단은 구글 계정 밖에 저장되지 않는다(알림은 선택한 채널 서버를 경유). 비밀값은 Script Properties 에만 저장",
        "담당자 교체 대응: 다른 구글 계정으로 15분 안에 이관할 수 있어야 한다"
       ]
      }
     ]
    },
    {
     "h": "주요 기능",
     "blocks": [
      {
       "t": "list",
       "items": [
        "대시보드: 오늘 해당 학생(담임 포함), 이번 주 요약, 확인 필요 메뉴, 최근 알림 실패",
        "전광판: 급식실 모니터용 — 반별 큰 글씨, 화면 크기에 맞춘 자동 배율, 자동 페이지 전환",
        "달력 / 날짜 상세: 날짜별 해당 인원, 메뉴 수정 시 해당 학생 즉시 재계산, 수동 수정 보호",
        "학생 관리: 검색·추가·수정, xlsx 일괄 업로드(미리보기 → 추가/수정/오류/경고 분류 후 반영), 알레르기별 인원 칩(다중 선택 필터)",
        "학생별 월간 현황 / 통신문: 학생 한 명의 한 달 해당 급식을 한 화면에 표시, 학부모 배부용 통신문 인쇄(인사말·맺음말 편집)",
        "급식 관리: NEIS 동기화(결과를 달별 건수로 표시, 식단이 아직 없는 달 구분), \"확인 필요\" 메뉴 일괄 검토, 월 단위 xlsx 내보내기/가져오기",
        "알림: 담당자 일일/주간 요약(이메일·텔레그램), 학부모 전날 알림(이메일·문자), 중복 발송 방지",
        "인쇄: A4 미리보기 = 인쇄 결과, 전체 연속(영양사용) / 반별 분리(담임 배부용) 모드",
        "접속 잠금 3모드: 사용 안 함 / 설정 탭만 잠금 / 전체 잠금 — 시트 메뉴에서만 변경"
       ]
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "3층 분리 — 이 프로젝트의 유일한 아키텍처 규칙"
      },
      {
       "t": "list",
       "items": [
        "core/ — 순수 로직. Apps Script 전역 객체 사용 금지. 판별·파싱·업로드 검증·동기화 계획·알림 문구가 전부 여기 있고, Node 에서 그대로 테스트된다",
        "gas/ — Apps Script 의존 코드. \"시트 읽기 → core 호출 → 시트 쓰기\" 패턴만. 얇게 유지해 테스트 불가 영역을 최소화",
        "ui/ — HtmlService SPA. 프레임워크 없이 해시 라우팅 + 문자열 템플릿. 화면 전환 시 서버 호출 0회를 목표"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "",
         "title": "Apps Script 에는 테스트 러너도 번들러도 없다",
         "why": "모든 .js 가 하나의 전역 스코프에 로드되는 특성을 Node 에서 재현하는 로더(loadCore.js)를 만들어, core 를 require 없이 그대로 테스트"
        },
        {
         "area": "",
         "title": "읽기 캐시 = CacheService 10분 + 데이터 버전 접두어",
         "why": "시트 전체 읽기가 요청당 0.5~2초. 시트 쓰기·직접 편집(onEdit)에서 버전만 올리면 옛 키는 자연히 미스 — \"무엇을 지울지\" 추적 불필요"
        },
        {
         "area": "",
         "title": "초기 로드는 왕복 1회",
         "why": "google.script.run 왕복이 1~3초라 부트스트랩·대시보드·이번 달 데이터를 apiInit 하나로 묶음 + 클라이언트 메모리 캐시 + 스켈레톤"
        },
        {
         "area": "",
         "title": "동기화는 계획(core) → 실행(gas) 2단계",
         "why": "계획이 순수 함수라 테스트 가능하고, xlsx 가져오기 미리보기와 실제 반영이 같은 계산을 공유"
        },
        {
         "area": "",
         "title": "중복 발송 방지 = 알림로그 자체를 원장으로",
         "why": "별도 저장소 없이 종류|대상일|수신자|학생키 중복키 열"
        },
        {
         "area": "",
         "title": "세션 = CacheService 토큰 + 세대 번호",
         "why": "비밀번호 재설정 시 세대만 올려 모든 세션 일괄 무효화(토큰 열거 불가 환경)"
        },
        {
         "area": "",
         "title": "수동 수정 보호는 끼니 단위",
         "why": "행 단위 보호는 NEIS 변경과 사람 수정이 반쯤 섞인 상태를 만든다"
        },
        {
         "area": "",
         "title": "배포 ID 고정",
         "why": "clasp deploy 기본은 새 URL → 같은 배포 ID 로 재배포하는 스크립트를 두어 재배포해도 담당자에게 준 주소가 바뀌지 않게(계정 이관 때는 새 주소)"
        },
        {
         "area": "",
         "title": "비밀값은 Script Properties 만",
         "why": "시트·로그·이관 JSON 에는 \"설정됨/미설정\" 만 기록"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "HtmlService 는 2겹 iframe 안에서 실행 → <base target=\"_top\"> 이 탭 이동마다 최상위 창을 바꿔 버림",
         "solution": "해시 라우팅 + iframe 내부 처리로 전환"
        },
        {
         "tag": "",
         "problem": "탭마다 1~3초 대기",
         "solution": "서버 캐시 + 클라이언트 캐시 + 스켈레톤으로 탭 전환 시 서버 호출 0회"
        },
        {
         "tag": "",
         "problem": "이벤트 리스너 누적으로 모달이 중복 생성",
         "solution": "컨테이너 이벤트는 교체 방식(App.on) 만, 모달은 한 번에 하나 규칙"
        },
        {
         "tag": "",
         "problem": "만든 사람 브라우저에서만 정상, 다른 브라우저는 메뉴바만 보임",
         "solution": "렌더 가드가 토큰 없으면 조용히 return 하던 것. 잠금 '사용 안 함' 모드에서는 토큰이 없는 게 정상 → canRender() 로 교체. \"조용히 return 하는 가드는 의심하라\""
        },
        {
         "tag": "",
         "problem": "Workspace 계정의 getUrl() 이 조직 전용 주소(/a/macros/도메인/)를 돌려줘 외부에서 안 열림",
         "solution": "저장·표시·메일 링크 모두 표준 주소로 정규화"
        },
        {
         "tag": "",
         "problem": "다음 달 동기화 결과가 0건이면 실패인지 미입력인지 구분 불가",
         "solution": "달별 건수(byMonth)를 돌려주고, 식단이 없는 달을 별도 문구로 안내"
        },
        {
         "tag": "",
         "problem": "clasp create 가 매니페스트(appsscript.json)를 기본값으로 덮어써 시간대·권한이 사라짐",
         "solution": "git 에서 복원, README 에 경고 추가"
        },
        {
         "tag": "",
         "problem": "시트 메뉴의 \"웹앱 열기\" 가 HEAD 배포(옛 화면)를 가리킴",
         "solution": "실제 요청(doGet)에서 확인한 배포 ID 로만 URL 조립"
        },
        {
         "tag": "",
         "problem": "\"사용 중만 보기\" 체크·사용/중지 토글이 화면에 있어 학생이 목록에서 사라진 것처럼 보임",
         "solution": "화면에서는 제거하고 전체 학생 표시, 중지 학생은 흐리게 + 배지. 사용 여부는 연 1회 일괄 업로드·시트에서만 관리"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "소스 약 7,500줄 (core 10 · gas 20 · ui 15 파일), 화면 12개",
        "단위 테스트 78건 (node:test, 런타임 npm 의존성 0)",
        "자동 실행 트리거 5개, 시트 5장, 알림 채널 3종",
        "Google Apps Script + Sheets 만으로 운영비 0원.",
        "학생별 알레르기(표준 19종 + 기타 키워드)",
        "담당자 교체 대응: 다른 구글 계정으로 15분 안에 이관할 수 있어야 한다",
        "읽기 캐시 = CacheService 10분 + 데이터 버전 접두어: 시트 전체 읽기가 요청당 0.5~2초.",
        "초기 로드는 왕복 1회: google.script.run 왕복이 1~3초",
        "탭마다 1~3초 대기 → 서버 캐시 + 클라이언트 캐시 + 스켈레톤으로 탭 전환 시 서버 호출 0회",
        "비밀번호 SHA-256 + salt, 상수 시간 비교, 실패 10회/15분 잠금",
        "30명 이상 케이스는 헤드리스 브라우저 + 가상 이름으로 검증(운영 시트에 가짜 데이터 넣지 않음)",
        "이관 절차: 설정 내보내기(비밀값 제외, 재입력 체크리스트만 포함) → 사본 → 초기 설정 → 가져오기 → 새 배포. 목표 15분",
        "GitHub (공개, 스크린샷 10장·설치/운영/이관 가이드 포함)"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "h",
       "text": "Phase 1: 스펙 → 순수 로직 → 백엔드"
      },
      {
       "t": "list",
       "items": [
        "Action: 요구사항을 SPEC.md 한 파일에 고정(단일 출처), 사소한 결정은 11절 표에 누적",
        "Action: NEIS 응답 샘플을 픽스처로 두고 파서·판별·검증 로직을 테스트 먼저 작성",
        "Action: 시트 5장 자동 생성·서식·유효성·트리거 등록을 멱등한 setup() 하나로 — 여러 번 실행해도 안전, 열 구조 변경 시 자동 마이그레이션",
        "Issue: clasp create 가 매니페스트(appsscript.json)를 기본값으로 덮어써 시간대·권한이 사라짐 → git 에서 복원, README 에 경고 추가"
       ]
      },
      {
       "t": "h",
       "text": "Phase 2: 웹앱 SPA + API 계층"
      },
      {
       "t": "list",
       "items": [
        "Action: 모든 서버 함수는 api* 접두어 + 첫 인자 세션 토큰 + 첫 줄 requireSession_() 규칙으로 통일",
        "Action: xlsx 는 클라이언트 라이브러리 없이 서버에서 Drive 변환(업로드: 시트로 변환 후 읽기, 다운로드: export), 임시 파일은 finally 에서 삭제",
        "Issue → 해결: HtmlService 는 2겹 iframe 안에서 실행 → <base target=\"_top\"> 이 탭 이동마다 최상위 창을 바꿔 버림 → 해시 라우팅 + iframe 내부 처리로 전환",
        "Issue → 해결: 탭마다 1~3초 대기 → 서버 캐시 + 클라이언트 캐시 + 스켈레톤으로 탭 전환 시 서버 호출 0회",
        "Issue → 해결: 이벤트 리스너 누적으로 모달이 중복 생성 → 컨테이너 이벤트는 교체 방식(App.on) 만, 모달은 한 번에 하나 규칙"
       ]
      },
      {
       "t": "h",
       "text": "Phase 3: 운영 안정화"
      },
      {
       "t": "list",
       "items": [
        "접근 제어: 접속 잠금 3모드(off / 설정 탭만 / 전체). 웹 화면에서 바꾸면 스스로 잠기는 사고가 나므로 시트 메뉴(=소유자)에서만 변경",
        "접근 제어: 비밀번호 SHA-256 + salt, 상수 시간 비교, 실패 10회/15분 잠금",
        "배포 후 발견한 버그: 만든 사람 브라우저에서만 정상, 다른 브라우저는 메뉴바만 보임 → 렌더 가드가 토큰 없으면 조용히 return 하던 것. 잠금 '사용 안 함' 모드에서는 토큰이 없는 게 정상 → canRender() 로 교체. \"조용히 return 하는 가드는 의심하라\"",
        "배포 후 발견한 버그: Workspace 계정의 getUrl() 이 조직 전용 주소(/a/macros/도메인/)를 돌려줘 외부에서 안 열림 → 저장·표시·메일 링크 모두 표준 주소로 정규화",
        "배포 후 발견한 버그: 시트 메뉴의 \"웹앱 열기\" 가 HEAD 배포(옛 화면)를 가리킴 → 실제 요청(doGet)에서 확인한 배포 ID 로만 URL 조립",
        "전광판·인쇄 — 실측 기반 UI: 전광판: 학생 수·반 수가 학교마다 달라 고정 레이아웃 불가 → 배율 × 단 수를 실제 렌더로 측정해 한 화면에 채우고, 넘치면 반 단위로 페이지 전환. 30명 이상 케이스는 헤드리스 브라우저 + 가상 이름으로 검증(운영 시트에 가짜 데이터 넣지 않음)",
        "전광판·인쇄 — 실측 기반 UI: 인쇄: 화면과 인쇄 결과가 달라 A4 미리보기를 인쇄 결과와 동일하게 설계, 실제 PDF 로 페이지 분할·표 선 검증",
        "유지보수성: 기타 알레르기 동의어(키위=골드키위,그린키위; 망고)를 설정 한 줄로 → 코드 수정 없이 운영자가 추가",
        "유지보수성: \"확인 필요\" 메뉴(NEIS 에 알레르기 번호가 없는 김치·과일 등) 일괄 검토 모달, 확인 시각 기록"
       ]
      },
      {
       "t": "h",
       "text": "Phase 4: 문서화·이관"
      },
      {
       "t": "list",
       "items": [
        "비개발자용 설치·운영 가이드(README), 개발자용 코드 투어와 오류 사례집(비공개 문서)",
        "이관 절차: 설정 내보내기(비밀값 제외, 재입력 체크리스트만 포함) → 사본 → 초기 설정 → 가져오기 → 새 배포. 목표 15분",
        "전 소스 한국어 주석 보강, 스크린샷은 전부 가상 데이터로 갱신"
       ]
      },
      {
       "t": "h",
       "text": "Phase 5: 운영 피드백 반영 (2026.09)"
      },
      {
       "t": "list",
       "items": [
        "Action: 학생별 월간 현황 화면 추가 — 학생 한 명 기준으로 그 달의 해당 급식을 모아 표시",
        "Action: 학생 관리에 알레르기별 인원 칩 추가. 칩은 다중 선택(합집합)이고, 칩 집계는 칩 필터를 적용하기 전 목록 기준으로 계산해 선택해도 숫자가 흔들리지 않음",
        "Action: 학생별 통신문 인쇄 — 인사말·맺음말은 브라우저에 저장해 다음 인쇄에 재사용",
        "Action: 동기화 결과를 달별 건수로 표시 — NEIS 에 식단이 아직 입력되지 않은 달은 \"아직 식단 없음\" 으로 구분",
        "Issue → 해결: 다음 달 동기화 결과가 0건이면 실패인지 미입력인지 구분 불가 → 달별 건수(byMonth)를 돌려주고, 식단이 없는 달을 별도 문구로 안내",
        "Issue → 해결: \"사용 중만 보기\" 체크·사용/중지 토글이 화면에 있어 학생이 목록에서 사라진 것처럼 보임 → 화면에서는 제거하고 전체 학생 표시, 중지 학생은 흐리게 + 배지. 사용 여부는 연 1회 일괄 업로드·시트에서만 관리"
       ]
      },
      {
       "t": "h",
       "text": "운영 (속성)"
      },
      {
       "t": "list",
       "items": [
        "2026.09.01 웹앱 배포, 운영 중 (재배포해도 주소가 바뀌지 않는 방식).",
        "2026.09.21 학생별 월간 현황·통신문 인쇄·동기화 달별 건수 반영.",
        "2026.10.08 서버 함수 노출 차단·NEIS 빈 응답 시 삭제 방지 수정"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "제약(비용 0·설치 0·개인정보 보호)을 먼저 정하고 그 안에서 설계 — 기술 선택의 이유를 전부 설명할 수 있다",
        "core / gas / ui 경계를 끝까지 지켜 테스트 러너가 없는 플랫폼에서 78건의 테스트를 확보",
        "배포 후 실제 브라우저·PDF·헤드리스로 검증하는 습관 — 빈 화면 버그, URL 문제, 인쇄 선 누락 모두 여기서 잡았다",
        "운영자(비개발자) 관점의 문서와 이관 절차까지 완결"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점"
      },
      {
       "t": "list",
       "items": [
        "gas/ 와 ui/ 는 자동 테스트가 없다 — 문법 검사만. 발견한 버그 대부분이 이 영역에서 났다. 헤드리스 스모크 테스트 스크립트화가 다음 과제",
        "키워드 부분 문자열 매칭의 오탐 — 한 글자 키워드(게, 잣)는 휴게소감자 까지 잡는다. 최소 길이 검증이 없다",
        "서버 함수 노출 — Apps Script 는 이름이 _ 로 끝나는 함수만 외부 호출을 막는데 내부 헬퍼에 _ 접두어 규칙을 써서 비밀값 조회·설정 변경 함수가 브라우저에서 호출 가능했다. 이전 리뷰 지적 → 접미어 전환·메뉴·트리거 가드로 수정(2026.10 반영)",
        "월말 저녁 학부모 알림에 다음 달 1일분이 없다 — 일간 동기화는 이번 달만 받고 다음 달은 매월 1일 04:00 에 들어온다. 월말에 시트 메뉴에서 두 달치 동기화를 1회 실행해 보완"
       ]
      },
      {
       "t": "h",
       "text": "다음 단계"
      },
      {
       "t": "list",
       "items": [
        "행 UUID 도입 + 쓰기 API 락·재검증 → 동시 편집 안전성",
        "헤드리스 브라우저 스모크 테스트를 npm test 에 편입",
        "스테이징 시트/스크립트 분리, .clasp.json 스위치",
        "공휴일 캘린더 연동으로 \"급식 없음\" 과 \"동기화 실패\" 구분"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/meal-allergen-checker"
    }
   ]
  },
  {
   "slug": "filesort",
   "id": "3cfb103be8eb8174b3f6ee8d6fa8f766",
   "name": "파일 자동 정리",
   "one": "한 폴더에 쌓이는 기관별 파일을 자동 분류하는 Windows 유틸리티, 실사용자 PC에서 사용 중",
   "problem": "파일 이동이 잘못되면 복구가 어려움",
   "solution": "첫 실행 연습 모드, 최근 100건 되돌리기",
   "facts": [],
   "kind": "personal",
   "title": "파일 자동 정리 (Windows 트레이 유틸리티)",
   "summary": "폴더에 떨어지는 파일을 이름 규칙으로 하위 폴더에 자동 분류하는 Windows 백그라운드 유틸리티. 컴퓨터에 익숙하지 않은 실사용자의 요청으로 만들어 사용 중.",
   "role": "사용자 요구 청취 → 감시/분류 로직 → 안전장치(연습모드·되돌리기·시스템 폴더 보호) → 트레이 UI → PyInstaller 배포·사용 안내문.",
   "people": "",
   "status": "2026.07 이후 실사용자 PC 에서 사용 중 (exe 배포)",
   "stack": [
    "Python",
    "tkinter"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-auto-sort/master/assets/settings.png",
     "cap": "설정 화면, 가상 명칭"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/file-auto-sort/master/assets/architecture.png?v=3",
     "cap": "파일 자동 정리 동작 구조"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "여러 학교·기관에서 오는 파일이 한 폴더에 쌓여 매번 손으로 분류하던 사용자의 요청에서 시작. 컴퓨터에 익숙하지 않은 사람이 설치해서 바로 쓸 수 있고, 실수해도 되돌릴 수 있어야 한다 는 것이 설계의 전부."
      },
      {
       "t": "p",
       "text": "문제: 기관별로 온 공문·자료가 다운로드 폴더에 섞이고, 파일명에 기관명이 들어 있음에도 사람이 매번 옮김"
      },
      {
       "t": "p",
       "text": "문제: 사용자는 컴퓨터에 익숙하지 않아 설치·설정이 복잡하면 쓰지 않게 된다"
      }
     ]
    },
    {
     "h": "주요 기능",
     "blocks": [
      {
       "t": "list",
       "items": [
        "실시간 감시 → 자동 분류: watchdog 으로 폴더를 감시하고, 파일명 단어/확장자로 하위 폴더를 만들어 이동. 우선순위는 사용자 규칙(rules.txt) → 확장자 → 이름 자동분류",
        "안전장치: 첫 실행은 연습 모드(실제 이동 없이 결과만 보여줌), 최근 100건 되돌리기, 정리 결과 검토창(유지/되돌리기), C: 루트·Windows·Program Files 같은 시스템 폴더 감시 금지, 동일 파일명은 이름 (1) 로 덮어쓰기 방지",
        "트레이 상주: 우클릭 메뉴로 일시정지·연습모드·Windows 자동시작(레지스트리 Run 키)·콘솔 표시·되돌리기. 새 폴더가 생기면 확인창, 끝나면 Windows 토스트 알림",
        "예외 상황 처리: 다운로드 중인 임시파일(.crdownload .tmp ~$) 무시, 파일 크기가 안정될 때까지 대기, OneDrive 가 옮긴 한글 \"문서\"/\"바탕 화면\" 폴더 인식",
        "선택 의존성 없어도 동작: 트레이·토스트 라이브러리가 없으면 해당 기능만 꺼지고(트레이가 없으면 콘솔 모드로 실행) 분류는 그대로",
        "비개발자 배포: 실행하기.bat(라이브러리 자동 설치), 빌드하기.bat(PyInstaller 단일 exe), 받는분_읽어주세요.txt 사용 안내"
       ]
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "동작 방식"
      },
      {
       "t": "list",
       "items": [
        "사용 기술: Python 3, watchdog(폴더 감시), tkinter(설정·확인 창), pystray + Pillow(트레이), winotify(토스트), 표준 라이브러리 winreg/winsound/ctypes/threading/queue, PyInstaller",
        "설정을 DB 나 JSON 이 아닌 메모장으로 열 수 있는 txt 로 둠 — 사용자가 직접 규칙을 고칠 수 있고 저장 즉시 반영"
       ]
      },
      {
       "t": "h",
       "text": "실시간 감시 → 자동 분류 (주요 기능에서)"
      },
      {
       "t": "list",
       "items": [
        "watchdog 으로 폴더를 감시하고, 파일명 단어/확장자로 하위 폴더를 만들어 이동. 우선순위는 사용자 규칙(rules.txt) → 확장자 → 이름 자동분류"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "",
         "title": "컴퓨터에 익숙하지 않은 사람이 설치해서 바로 쓸 수 있고, 실수해도 되돌릴 수 있어야 한다 는 것이 설계의 전부.",
         "why": ""
        },
        {
         "area": "",
         "title": "설정을 DB 나 JSON 이 아닌 메모장으로 열 수 있는 txt 로 둠 — 사용자가 직접 규칙을 고칠 수 있고 저장 즉시 반영",
         "why": ""
        },
        {
         "area": "",
         "title": "파일 이동은 잘못되면 복구가 어렵다는 점을 전제로, 기능보다 안전장치를 먼저 넣었다",
         "why": ""
        },
        {
         "area": "",
         "title": "선택 의존성 없어도 동작",
         "why": "트레이·토스트 라이브러리가 없으면 해당 기능만 꺼지고(트레이가 없으면 콘솔 모드로 실행) 분류는 그대로"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "\"어디로 갔는지 모르겠다\" 라는 피드백",
         "solution": "검토창·연습 모드는 \"어디로 갔는지 모르겠다\" 라는 피드백에서 나온 것"
        },
        {
         "tag": "",
         "problem": "이름 기반 분류라 파일명이 불규칙하면 폴더가 잘게 나뉜다",
         "solution": "규칙 파일로 예외를 지정하는 것이 현재의 해답"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "auto_sort.py 단일 파일 약 1,460줄, 설정은 텍스트 파일 4종 (규칙·폴더목록·보낼곳목록·앱설정)",
        "최근 100건 되돌리기",
        "2026.07 이후 실사용자 PC 에서 사용 중 (exe 배포)",
        "단일 파일 약 1,460줄은 이제 분리할 시점 (감시/분류/UI/설정)"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "실사용자 한 명을 대상으로 요구 청취 → 배포 → 피드백 → 수정 을 직접 돌린 경험. 검토창·연습 모드는 \"어디로 갔는지 모르겠다\" 라는 피드백에서 나온 것",
        "파일 이동은 잘못되면 복구가 어렵다는 점을 전제로, 기능보다 안전장치를 먼저 넣었다"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점"
      },
      {
       "t": "list",
       "items": [
        "Windows 전용 — 트레이·토스트·레지스트리가 Windows API 기반",
        "단위 테스트 없음 — match_folder() 처럼 순수 함수부터 테스트를 붙이는 것이 다음 과제",
        "이름 기반 분류라 파일명이 불규칙하면 폴더가 잘게 나뉜다 — 규칙 파일로 예외를 지정하는 것이 현재의 해답",
        "단일 파일 약 1,460줄은 이제 분리할 시점 (감시/분류/UI/설정)"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/file-auto-sort"
    }
   ]
  },
  {
   "slug": "petshorts",
   "id": "432b103be8eb81b8b69fda93535afb3b",
   "name": "Mango & Koda AI 쇼츠 자동 제작",
   "one": "대본부터 그림·목소리·영상·검사·예약 업로드까지 이어지는 쇼츠 제작 파이프라인, 영상 품질 검증 단계",
   "problem": "생성형 AI 영상은 매번 다르게 실패해 사람이 붙어 있어야 했음",
   "solution": "그림과 컷을 비전 모델로 자동 검사하고 떨어진 것만 다시 만들어 무인 실행",
   "facts": [
    "손대지 않고 끝까지 만든 편 4편 중 4편, 한 편 58~77분",
    "승인 허브 테스트 99개, 설계 결정 ADR 16편"
   ],
   "kind": "personal",
   "title": "Mango & Koda — AI 반려동물 쇼츠 자동 제작·승인·업로드 파이프라인",
   "summary": "대본(LLM 구조화 출력 + 규칙 검사) → 장면 그림 → 대사 음성 → 영상 → 비전 검사 → 합치기 → 승인 허브(FastAPI·SQLite)의 예약 업로드까지 이어지는 쇼츠 제작 파이프라인. 생성은 로컬 GPU(8GB), 승인·업로드·분석은 서버.",
   "role": "파이프라인 설계(PC 생성 / 서버 승인 분리) → 생성 단계 자동화와 안전장치 → 자동 검사·부분 재생성 → 승인 허브(웹·워커·업로더·재고 줄) → PC 연결 프로그램 → 테스트·결정 기록",
   "people": "",
   "status": "영상 품질 검증 단계(업로드 전). 무인 실행으로 한 편 약 60~80분",
   "stack": [
    "Python",
    "FastAPI",
    "SQLite",
    "ffmpeg"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/images/episode_frames.jpg",
     "cap": "12-11 자동 실행으로 만든 편 \"The Squeak\"의 컷 14장"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/images/hub_produce_wide.jpg",
     "cap": "승인 허브 홈(PC): 검수 대기·제작·다음 공개"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/images/hub_stock.jpg",
     "cap": "재고 줄(폰): 채널 간격대로 자동 예약"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/images/hub_item_bar.jpg",
     "cap": "승인 화면(폰): 영상을 보고 올리기·거절"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/diagrams/01-system.png?v=20261211",
     "cap": "Mango & Koda 시스템 구성도, 승인 허브와 PC 가 파일만 주고받는 구조"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/diagrams/02-erd.png?v=20261211",
     "cap": "승인 허브 데이터 모델(ERD), 표 13개"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/diagrams/03-pipeline.png?v=20261211",
     "cap": "제작 흐름, 한 편이 만들어지는 단계와 검사·다시 하기"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/diagrams/04-screen-flow.png?v=20261211",
     "cap": "승인 허브 화면 흐름도"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/mango-koda-shorts/main/docs/diagrams/05-states.png?v=20261211",
     "cap": "편 상태 전이, 검수부터 업로드까지"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "생성형 AI 영상은 매번 다르게 실패한다(캐릭터가 바뀌고 물건이 늘어난다). 실패를 막는 대신 검사 → 떨어진 것만 다시 → 끊기면 이어 하기로 흡수해, 사람은 완성본을 승인만 하도록 만든 구조. 생성은 그래픽카드가 있는 PC, 승인·예약 업로드·분석은 서버의 승인 허브가 맡는다."
      }
     ]
    },
    {
     "h": "주요 기능",
     "blocks": [
      {
       "t": "list",
       "items": [
        "대본 자동 작성: 캐릭터·세계관·지난 편 기록을 넣고 JSON 스키마로 형식 강제, 규칙 검사에 떨어지면 사유를 붙여 다시 쓰기",
        "자동 검사와 부분 재생성: 장면 그림과 컷 영상 프레임을 비전 모델로 판정, 떨어진 것만 지시문과 시드를 바꿔 다시",
        "대사에 맞춘 입 모양: 대사 음성을 먼저 만들고 말하는 컷은 그 소리를 영상 모델에 넣어 뽑음. 대사를 컷 길이에 맞춰 줄이지 않고 컷을 늘림",
        "맞대결 평가: 두 판을 나란히 놓고 평가자 넷이 항목별로 나은 쪽을 고름. 좌우를 바꿔 두 번 물어 두 번 다 같은 답일 때만 승",
        "승인 허브: 폰에서 확인·수정·수락, 재고 줄, 예약 업로드, 자막·댓글, 조회수 수집, 알림(재고 부족·PC 꺼짐·주간 성과)",
        "수익화 규정 대응: AI 합성 표시, 아동용 아님 표시, 유료 광고 표시, 지난 편과의 겹침 검사"
       ]
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "흐름"
      },
      {
       "t": "list",
       "items": [
        "PC: 유행 수집 → 대본·콘티 → 장면 그림 → 그림 검사 → 대사 음성 → 컷 영상 → 컷 검사 → 합치기 → 평가",
        "승인 허브(FastAPI + SQLite, 워커 분리): 대기 목록 → 승인 → 재고 줄 → 예약 업로드 → 자막·댓글 → 조회수 수집 → 다음 대본에 되먹임"
       ]
      },
      {
       "t": "h",
       "text": "운영 방식"
      },
      {
       "t": "list",
       "items": [
        "무인 실행 우선: 단계마다 시간 한도와 다시 시도, 그림 서버가 답이 없으면 프로세스 재시작, 단계마다 상태를 파일에 남겨 끊긴 곳에서 이어 감",
        "8GB 에서 대형 영상 모델: 양자화 모델을 쓰고 글 인코딩과 영상 생성을 나눠 램에 모델이 하나만 올라가게 함",
        "PC↔서버 분리: 요청 파일을 PC 가 주기적으로 읽고, 완성본은 업로드 전용 SSH 키로 받는 폴더에만 씀(.part 로 보내고 이름 바꾸기)",
        "예약은 서버 안에서: 재고 줄 영상은 허브에 두고 공개 3시간 전에 업로드 → 간격을 바꿔도 API 호출 없이 시각만 다시 매김"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "배치",
         "title": "생성은 PC, 서버는 승인·업로드만",
         "why": "영상 모델은 그래픽카드가 필요하고 서버는 무료 등급"
        },
        {
         "area": "실행",
         "title": "실패하지 않는 것이 품질보다 먼저",
         "why": "출근할 때 돌려 두는 무인 실행이라 한 번 멈추면 하루치가 사라짐"
        },
        {
         "area": "실험",
         "title": "한 번에 하나만 바꿔 같은 컷·같은 시드로 비교",
         "why": "여러 개를 같이 바꾸면 무엇이 효과였는지 알 수 없음"
        },
        {
         "area": "영상 모델",
         "title": "Wan 2.2 에서 LTX 2.5 방식으로(시험 채택)",
         "why": "컷당 약 8분에서 3~4분으로, 대사 음성을 넣어 입 모양까지"
        },
        {
         "area": "평가",
         "title": "점수 대신 맞대결",
         "why": "채점 기준을 고치면 앞 판 점수와 비교할 수 없었음"
        },
        {
         "area": "비용",
         "title": "검사 호출의 기본 문맥 제거",
         "why": "호출마다 약 9만 토큰이 붙던 것을 약 1,700 토큰으로 줄임"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "검사",
         "problem": "검사 호출이 한도·시간 초과로 실패하면 결과가 비어 통과로 넘어감",
         "solution": "실패를 따로 구분해 다시 묻고, 세 번 연속이면 멈추게 함"
        },
        {
         "tag": "이어 하기",
         "problem": "합치는 도중 꺼지면 반쪽 완성본을 끝난 것으로 봐 이어 돌리기가 죽음",
         "solution": "임시 이름으로 만들고 끝에 이름을 바꾸며, 상태 파일도 같은 방식으로 저장"
        },
        {
         "tag": "목소리",
         "problem": "대사를 컷 길이에 맞추는 단계가 문장 안의 쉼을 자르고 속도를 올려 10줄 중 5줄이 달라짐",
         "solution": "대사는 그대로 두고 컷 길이를 대사에 맞춤"
        },
        {
         "tag": "규칙",
         "problem": "규칙을 여러 개 더 넣은 판이 낫지 않음(맞대결 판정 12개 중 앞 판 8, 뒤 판 3)",
         "solution": "규칙은 하나씩만 바꿔 비교하기로 함"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "손대지 않고 끝까지 만든 편 4편 중 4편, 한 편 58~77분(컷 영상 47~57분)",
        "컷당 영상 생성 3~4분(이전 방식 약 8분)",
        "승인 허브 테스트 99개",
        "설계 결정 ADR 16편"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "2026.11.26~27: 전투 시뮬 쇼츠로 시작했다가 동물 코미디로 전환, YouTube API 데이터로 형식과 캐릭터 결정",
        "11.30: 화질 설정 비교, 무인 실행 안전장치, 자동 검사, 승인 허브 설계·구현",
        "12.01: 3D 그림체 전환, 대사 편·다국어·자막, 재고 줄·제작 페이지·PC 연결 프로그램",
        "12.07~09: 비상업 라이선스 모델 정리, 영상 모델 비교, 컷 구성 규칙을 넣은 40초 시험 편",
        "12.10~11: 자동 스크립트로 4편 무인 완주, 맞대결 평가, 목소리 모델 교체 시험, 코드 검토와 버그 수정, 결정 기록 16편"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "생성 모델의 실패를 막는 대신 검사하고 그 부분만 다시 만드는 흐름으로 설계해 무인 실행이 가능해졌다",
        "자동 점수는 눈금이 바뀌면 쓸 수 없었다. 나란히 놓고 고르게 하는 쪽이 판단에 더 쓸모 있었다"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점"
      },
      {
       "t": "list",
       "items": [
        "아직 채널에 올리지 않아 실제 조회수로 검증하지 못했다. 허브는 가짜 업로더로 테스트했고 서버 배포 전이다",
        "그림 단계에서 캐릭터 크기 비율이 컷마다 흔들리는 문제가 남아 있다"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/mango-koda-shorts"
    }
   ]
  },
  {
   "slug": "kosha",
   "id": "361b103be8eb80999efbc1e7d873fd97",
   "name": "KOSHA 작업환경 종합관리 플랫폼 (공공 SI)",
   "one": "아이티아이즈 일·학습 병행 사원으로 7개월 참여, 4개 모듈 담당",
   "problem": "HTML 에디터의 저장 방식이 공식 문서에 없음",
   "solution": "에디터 내부 값을 디버깅해 HTML 문자열 저장 방식 확인, 서식 유지한 채 저장·조회",
   "facts": [],
   "kind": "past",
   "title": "작업환경 종합관리 플랫폼 구축 사업 (KOSHA 공공 SI)",
   "summary": "한국산업안전보건공단(KOSHA) 발주 공공 SI 사업. IoT 기반 화학물질 노출 및 공기질 실시간 모니터링 플랫폼 구축 — 7개월 참여, 4개 모듈 담당",
   "role": "(주)아이티아이즈 일·학습 병행 사원(2023.08~2024.02)으로 참여. 4개 모듈(공지사항·자료실·팝업관리·환기수준 모니터링) 화면~DB 풀 사이클 구현 담당.",
   "people": "약 20명",
   "status": "",
   "stack": [
    "Java",
    "Spring",
    "MyBatis",
    "PostgreSQL",
    "전자정부 프레임워크",
    "Xframe",
    "SVN"
   ],
   "images": [],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "한국산업안전보건공단(KOSHA) 발주 공공 SI 사업. (주)아이티아이즈가 수행한 사업에 참여. 산업재해 예방을 위한 IoT 기반 화학물질 노출·공기질 실시간 모니터링 플랫폼."
      },
      {
       "t": "p",
       "text": "운영 사이트: https://chemsol.kosha.or.kr/ (현재까지 운영 중)"
      },
      {
       "t": "p",
       "text": "사업 추진 배경: 전자부품 제조 사업장의 화학물질 취급에 따른 직업병 문제가 지속 발생함에 따라(예: 인천 전자부품 도장 공장 화학물질 사망 사고, 한겨레 2022.03.23 보도), 산업재해 예방을 위한 IoT 기반 화학물질 노출 모니터링 플랫폼 구축 필요성이 대두되어 발주된 사업."
      }
     ]
    },
    {
     "h": "맡은 일",
     "blocks": [
      {
       "t": "h",
       "text": "요약"
      },
      {
       "t": "list",
       "items": [
        "전체 시스템 중 4개 모듈 담당:"
       ]
      },
      {
       "t": "h",
       "text": "담당 모듈"
      },
      {
       "t": "list",
       "items": [
        {
         "text": "공지사항",
         "sub": [
          "구현 내용: 게시판 CRUD + 검색 + 페이지네이션 + 첨부파일"
         ]
        },
        {
         "text": "자료실",
         "sub": [
          "구현 내용: 첨부파일 다운로드 게시판"
         ]
        },
        {
         "text": "팝업 관리",
         "sub": [
          "구현 내용: 관리자용 공지 팝업 CRUD"
         ]
        },
        {
         "text": "환기수준 모니터링",
         "sub": [
          "구현 내용: 사업장별 IoT 센서 데이터 조회 화면"
         ]
        }
       ]
      },
      {
       "t": "h",
       "text": "작업 범위"
      },
      {
       "t": "list",
       "items": [
        "백엔드 (Java + Spring): Controller, Service, VO, DTO 작성",
        "프론트엔드 (Xframe5 + JavaScript): 화면 구현, 이벤트 처리, 데이터 바인딩",
        "DB 연동 (MyBatis + PostgreSQL): 쿼리 작성/수정, DB 스키마 변경 요청",
        "반응형 변환: 기존 PC 전용 화면을 모바일 대응으로 변환"
       ]
      },
      {
       "t": "h",
       "text": "팀 구성"
      },
      {
       "t": "list",
       "items": [
        "시니어 1명이 기본 가이드·구조를 잡고, 4명이 모듈 분담",
        "외부 출장 인력 다수 포함해 사업 전체 약 20명 규모"
       ]
      },
      {
       "t": "h",
       "text": "참고"
      },
      {
       "t": "list",
       "items": [
        "시스템 아키텍처, DB 설계, IoT 통신 프로토콜, 클라우드 인프라 등 핵심 영역은 시니어 개발자 담당. 본인은 시니어가 설계한 구조 위에서 CRUD 풀스택 구현에 집중."
       ]
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "사업 개요"
      },
      {
       "t": "list",
       "items": [
        {
         "text": "공식 사업명",
         "sub": [
          "내용: 작업환경 종합관리 플랫폼 구축 (화학물질 노출 및 실내 공기질 수준 관리 플랫폼)"
         ]
        },
        {
         "text": "발주처",
         "sub": [
          "내용: 한국산업안전보건공단 (KOSHA)"
         ]
        },
        {
         "text": "주관부서",
         "sub": [
          "내용: 스마트안전보건기술원 전자산업보건센터"
         ]
        },
        {
         "text": "사업 기간",
         "sub": [
          "내용: 참여 기간 2023.08 ~ 2024.02 (7개월)"
         ]
        },
        {
         "text": "참여 인원",
         "sub": [
          "내용: 약 20명 규모 (사업 전체)"
         ]
        },
        {
         "text": "본인 소속",
         "sub": [
          "내용: (주)아이티아이즈 — 일·학습 병행 사원(2023.08~2024.02)"
         ]
        },
        {
         "text": "본인 포지션",
         "sub": [
          "내용: 풀스택 개발 (Java + Spring + Xframe5)"
         ]
        }
       ]
      },
      {
       "t": "h",
       "text": "사업 핵심 내용"
      },
      {
       "t": "list",
       "items": [
        "IoT 플랫폼: 화학물질 원격 감지기, 실내 공기질 측정기 등 IoT 기기 데이터 기반 상시 작업환경 모니터링",
        "위험성평가: 산업보건 위험성평가 도구(OHRA) 도입",
        "공공클라우드 인프라: 정부 보안인증 공공클라우드 활용",
        "Mobius IoT 플랫폼: 한국전자부품연구원(KETI) 개발 IoT 표준 플랫폼 활용"
       ]
      },
      {
       "t": "h",
       "text": "기술 스택"
      },
      {
       "t": "list",
       "items": [
        "Java",
        "JavaScript",
        "Spring",
        "PostgreSQL",
        "Xframe5",
        "전자정부 표준 프레임워크",
        "MyBatis",
        "SVN",
        "DBeaver"
       ]
      },
      {
       "t": "h",
       "text": "주요 구현 내용"
      },
      {
       "t": "list",
       "items": [
        {
         "text": "1. 공지사항 / 자료실 게시판",
         "sub": [
          {
           "text": "백엔드 (Java + Spring + MyBatis)",
           "sub": [
            "Controller에서 요청 처리, Service에서 비즈니스 로직 분리",
            "VO/DTO 정의로 계층 간 데이터 전달 구조화",
            "MyBatis XML에 페이지네이션 / 검색 쿼리 작성"
           ]
          },
          {
           "text": "프론트엔드 (Xframe5 + JavaScript)",
           "sub": [
            "그리드 컴포넌트로 목록 조회 화면 구현",
            "검색 폼 (제목/내용/작성자 통합 검색)",
            "첨부파일 업로드/다운로드 인터페이스"
           ]
          },
          {
           "text": "첨부파일 처리",
           "sub": [
            "파일 자체는 서버 파일 시스템에 저장, DB에는 메타정보(경로/원본명 등)만 저장",
            "다운로드 시 별도 컨트롤러 경유"
           ]
          }
         ]
        },
        {
         "text": "2. 환기수준 모니터링 화면",
         "sub": [
          "사업장별 IoT 센서 수집 데이터(화학물질 농도, 환기 수준) 조회",
          "시니어가 설계한 데이터 구조 기반으로 그리드 UI 구현",
          "일정 주기 새로고침 방식으로 데이터 갱신 (실시간 푸시는 별도 모듈 담당)"
         ]
        },
        {
         "text": "3. 팝업 관리",
         "sub": [
          "관리자용 공지 팝업 CRUD",
          "노출 기간 설정, 노출 대상 관리"
         ]
        },
        {
         "text": "4. 반응형 변환 작업",
         "sub": [
          "기존 PC 전용 화면을 모바일 대응으로 변환",
          "Xframe5 자체 레이아웃 기능 + CSS 활용"
         ]
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "페이지 단위 4~5개 구현",
        "VO/DTO 등 관련 Java 파일 20~30개 작성",
        "전체 시스템 중 4개 모듈 담당",
        "시니어 1명이 기본 가이드·구조를 잡고, 4명이 모듈 분담",
        "외부 출장 인력 다수 포함해 사업 전체 약 20명 규모",
        "참여 기간 2023.08 ~ 2024.02 (7개월)"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "참여 기간 2023.08 ~ 2024.02 (7개월)"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "공공 SI 사업 실배포 경험 (KOSHA 운영 시스템에 실제 코드 배포, 현재까지 운영 중)",
        "산업재해 예방이라는 사회적 가치 있는 사업 참여",
        "Java/Spring + Xframe5 화면~DB 풀 사이클 구현 경험",
        "전자정부 표준 프레임워크 + MyBatis 등 한국 공공 SI 표준 스택 경험"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점"
      },
      {
       "t": "list",
       "items": [
        "모듈 CRUD 구현 위주 작업으로 시스템 설계/아키텍처 깊이 부족",
        "단위 테스트가 별도 분리되어 TDD 등 모던 테스트 문화 경험 부족"
       ]
      },
      {
       "t": "h",
       "text": "다시 한다면"
      },
      {
       "t": "list",
       "items": [
        "시니어 코드를 참고해 수정하기 전에, 왜 그렇게 설계했는지 먼저 이해하려 했을 것",
        "IoT/Mobius 플랫폼 영역에도 관심을 두고 시니어에게 적극 질문했을 것"
       ]
      }
     ]
    },
    {
     "h": "그 밖에",
     "blocks": [
      {
       "t": "h",
       "text": "협업 환경"
      },
      {
       "t": "list",
       "items": [
        "버전 관리: SVN (고객사 보안 정책에 따른 폐쇄망 환경)",
        "본인 작업 방식: 기존 모듈 구조 분석 → 패턴 파악 → 신규 모듈에 적용하면서 모듈별 요구사항(첨부파일/팝업 노출 기간 등)에 맞춰 변형 구현 → 시니어 리뷰"
       ]
      },
      {
       "t": "h",
       "text": "검증 가능한 링크"
      },
      {
       "t": "list",
       "items": [
        "운영 사이트: https://chemsol.kosha.or.kr/",
        "본인이 구현한 화면: 소통마당 → 공지사항/자료실, 환기수준 모니터링, 팝업관리 등"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "서비스 열기",
     "url": "https://chemsol.kosha.or.kr/"
    }
   ]
  },
  {
   "slug": "aws",
   "id": "64c2a0849e964ec9a16bafe4e2993cc1",
   "name": "코멘토 부트캠프 AWS 3-Tier 구축",
   "one": "VPC·ALB·Auto Scaling·RDS Multi-AZ·EKS 구축 실습, 6주",
   "problem": "ALB 헬스체크가 계속 unhealthy",
   "solution": "원인은 헬스체크 301 응답, 보안 그룹은 ALB SG 참조로 함께 수정",
   "facts": [],
   "kind": "edu",
   "title": "코멘토 부트캠프 — 클라우드 AWS 구축부터 운영까지 실무 AtoZ",
   "summary": "[부트캠프 코멘토] AWS Well-Architected 기준 3-Tier 웹 아키텍처(VPC·ALB·EC2 Auto Scaling·RDS Multi-AZ·IAM·CloudWatch·EKS) 구축 실습, 6주.",
   "role": "수강생 개인 실습. 네트워크 설계 → 컴퓨팅/로드밸런싱 → DB → 보안/IAM → 모니터링·비용 → EKS·IaC 순으로 개인 AWS 계정에 구축, 주간 과제로 구성도·비용 정리 제출.",
   "people": "",
   "status": "2025.09 ~ 2025.10 (6주 수강)",
   "stack": [
    "AWS",
    "Linux",
    "Kubernetes(EKS)"
   ],
   "images": [
    {
     "src": "assets/aws-1.png",
     "cap": "클라우드 AWS 구축부터 운영까지 실무 AtoZ (코멘토 실무 부트캠프)"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "6주 과정으로 AWS Well-Architected Framework 기준의 3-Tier 웹 아키텍처를 직접 구축해 본 실습형 부트캠프(실제 트래픽 운영은 아님). VPC 네트워크 설계 → 컴퓨팅/로드밸런싱 → 데이터베이스 → 보안/IAM → 모니터링/비용 → 컨테이너(EKS) 순서로, 매주 콘솔 실습 과제를 제출하고 현직자 피드백을 받는 방식으로 진행."
      },
      {
       "t": "p",
       "text": "목적: 학교와 일·학습 병행 경험이 온프레미스/단일 서버 중심이었던 것을 보완해, 클라우드 인프라를 설계 원칙에 따라 구축하는 감각을 익히기 위해 수강"
      },
      {
       "t": "p",
       "text": "목적: 이후 서버 배포 구성에 같은 계층 분리 원칙을 적용하는 것이 목표"
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "실습 아키텍처 (위 구성도)"
      },
      {
       "t": "list",
       "items": [
        {
         "text": "네트워크",
         "sub": [
          "구성: VPC(10.0.0.0/16), 2개 AZ, 퍼블릭/프라이빗(App)/프라이빗(DB) 서브넷 6개, IGW, AZ 별 NAT Gateway",
          "적용한 원칙: 퍼블릭에는 ALB·NAT 만, 애플리케이션·DB 는 인터넷 직접 노출 금지"
         ]
        },
        {
         "text": "엣지",
         "sub": [
          "구성: Route 53 → CloudFront → WAF → ALB, 정적 자산은 S3 오리진",
          "적용한 원칙: TLS 종단·캐시·OWASP 규칙을 엣지에서 처리"
         ]
        },
        {
         "text": "컴퓨팅",
         "sub": [
          "구성: EC2 Auto Scaling Group(최소 2 / 최대 6, CPU 60% 목표 추적), Launch Template + user-data 부트스트랩",
          "적용한 원칙: AZ 장애 시에도 서비스 유지, 수동 서버 접속 대신 SSM Session Manager"
         ]
        },
        {
         "text": "데이터",
         "sub": [
          "구성: RDS MySQL Multi-AZ, 자동 백업, KMS 암호화, Secrets Manager 자격증명",
          "적용한 원칙: DB 보안 그룹은 App 보안 그룹의 3306 만 허용"
         ]
        },
        {
         "text": "보안",
         "sub": [
          "구성: IAM 최소 권한 정책, EC2 Instance Role, MFA, ACM 인증서",
          "적용한 원칙: 액세스 키를 인스턴스에 두지 않기"
         ]
        },
        {
         "text": "운영",
         "sub": [
          "구성: CloudWatch 지표·로그·알람(SNS), CloudTrail 감사, Budgets 예산 알람",
          "적용한 원칙: 알람이 ASG 스케일링과 담당자 알림을 동시에 트리거"
         ]
        },
        {
         "text": "컨테이너",
         "sub": [
          "구성: EKS 클러스터에 Deployment/Service 배포, ALB Ingress Controller",
          "적용한 원칙: 동일 VPC 안에서 EC2 워크로드와 EKS 워크로드 비교"
         ]
        },
        {
         "text": "IaC",
         "sub": [
          "구성: CloudFormation 템플릿으로 VPC·서브넷·SG 재현",
          "적용한 원칙: 콘솔로 만든 것을 코드로 다시 만들어 차이 확인"
         ]
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "프라이빗 서브넷 EC2 가 패키지 설치 실패",
         "solution": "라우팅 테이블에 NAT Gateway 경로가 없었던 것. 서브넷별 라우팅 테이블 연결을 구성도에 명시하는 습관이 생김"
        },
        {
         "tag": "",
         "problem": "ALB 헬스체크 계속 unhealthy",
         "solution": "헬스체크 경로가 200 이 아닌 301 을 반환한 것이 원인. 함께 고친 것: 인스턴스 보안 그룹 인바운드를 0.0.0.0/0 에서 ALB SG 참조로 변경"
        },
        {
         "tag": "",
         "problem": "실습 비용 초과 경고",
         "solution": "NAT Gateway 와 Multi-AZ RDS 가 시간당 과금의 대부분. Budgets 알람을 걸어 둔 뒤 실습 종료 시 스택 삭제로 정리"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "6주 과정",
        "2025.09.06 ~ 2025.10.18 (6주, 주 1회 라이브 세션 + 주간 실습 과제)",
        "VPC(10.0.0.0/16), 2개 AZ, 퍼블릭/프라이빗(App)/프라이빗(DB) 서브넷 6개",
        "EC2 Auto Scaling Group(최소 2 / 최대 6, CPU 60% 목표 추적)",
        "DB 보안 그룹은 App 보안 그룹의 3306 만 허용"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "기간 · 형식: 2025.09.06 ~ 2025.10.18 (6주, 주 1회 라이브 세션 + 주간 실습 과제)",
        "기간 · 형식: 개인 AWS 계정에서 실습, 과제마다 구성도·스크린샷·비용 정리 제출",
        "1. 네트워크 기초 — VPC/서브넷/라우팅 테이블/IGW/NAT 설계, 보안 그룹 vs NACL 차이 실습",
        "2. 컴퓨팅 — EC2 + Amazon Linux, Nginx 설정, AMI 생성, ALB 타깃 그룹·헬스체크, Auto Scaling 정책",
        "3. 데이터베이스 · 스토리지 — RDS Multi-AZ 생성과 페일오버 테스트, S3 버저닝·수명주기·정적 호스팅",
        "4. 보안 · IAM — 사용자/그룹/역할 분리, 최소 권한 정책 작성, Instance Role 로 액세스 키 제거, ACM·WAF",
        "5. 운영 · 비용 — CloudWatch 대시보드·알람, CloudTrail, Cost Explorer 태그 분석, 실습 후 리소스 정리 자동화",
        "6. 컨테이너 · IaC — EKS 클러스터 구성, kubectl 로 배포, CloudFormation 으로 네트워크 계층 재현, 최종 구성도 발표"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "서비스 하나하나보다 \"왜 이 계층에 두는가\" 를 기준으로 설계하는 습관 — 퍼블릭/프라이빗 분리, SG 참조, 역할 기반 권한",
        "장애(AZ, DB 페일오버)를 직접 일으켜 보며 고가용성 구성의 의미를 체감",
        "비용을 설계 요소로 다루게 됨 (NAT·Multi-AZ 의 비용 vs 가용성 트레이드오프)"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점"
      },
      {
       "t": "list",
       "items": [
        "콘솔 실습 비중이 높아 IaC(Terraform 등)로 전체를 코드화하는 경험은 부족",
        "실습 규모가 작아 실제 트래픽 기반의 스케일링·튜닝은 경험하지 못함"
       ]
      },
      {
       "t": "h",
       "text": "이후 연결"
      },
      {
       "t": "list",
       "items": [
        "사내 시스템 TutorPay 의 AWS 운영 구성(EC2 위 Docker Compose: 리버스 프록시 Caddy → 앱 컨테이너 → PostgreSQL, S3 정기 백업)에 같은 계층 분리·백업 원칙을 적용. 실습에서 익힌 Instance Role 로 액세스 키 제거도 그대로 적용"
       ]
      }
     ]
    }
   ],
   "links": []
  },
  {
   "slug": "fine",
   "id": "3cfb103be8eb8144b63dd3a4be3531af",
   "name": "FINE 벌금형 습관 챌린지 앱 (MVP)",
   "one": "소그룹이 벌금을 걸고 습관을 사진으로 인증하는 앱",
   "problem": "하루 1회 인증·정산을 앱에서 처리하면 우회 가능",
   "solution": "SQL 함수·RLS로 DB에서 강제",
   "facts": [],
   "kind": "personal",
   "title": "FINE — 벌금형 소셜 습관 챌린지 앱 (MVP)",
   "summary": "친한 소그룹(3~8명)이 벌금을 걸고 습관을 사진으로 인증하는 앱. 앱은 돈을 만지지 않고 규칙·인증 검증·주간 벌금 장부만 제공 (Expo React Native + Supabase RLS·Edge Functions·pg_cron).",
   "role": "TECH-SPEC(1,380줄) 작성 → DB 스키마·RLS 24건·SQL 함수 → Edge Functions 4개 + pg_cron 자동 정산 → Expo 화면 10개 → SQL/RLS 자동 검증 스크립트.",
   "people": "",
   "status": "안드로이드 실기기(Expo Go) 테스트(2026-08-04, 푸시 수신 등 4항목 미확인), 로컬 Supabase → 클라우드 이전·베타 준비 중",
   "stack": [
    "TypeScript",
    "React Native",
    "Expo",
    "Supabase",
    "PostgreSQL"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/fine/main/assets-readme/home.png",
     "cap": "홈 화면"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/fine/main/assets-readme/login.png",
     "cap": "로그인"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/fine/main/assets-readme/create-group.png",
     "cap": "그룹 만들기"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/fine/main/assets-readme/architecture.png?v=4",
     "cap": "FINE 아키텍처"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "\"습관 앱은 혼자 하니까 그만둔다\" — 친한 사람들과 벌금을 걸고 사진으로 인증하게 하는 앱. 앱은 돈을 만지지 않고 장부만 관리한다(장부 모델) 는 제한을 먼저 정해 금융·법적 문제를 피하고, 그 대신 인증 검증과 자동 정산의 공정성에 집중했다."
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "아키텍처"
      },
      {
       "t": "list",
       "items": [
        "사용 기술 (코드 기준): TypeScript(strict), React Native 0.81 / React 19, Expo SDK 54 + expo-router 6, @tanstack/react-query 5, zustand, Supabase(Postgres 17, Auth, Storage, Realtime, Edge Functions), pg_cron/pg_net, PostHog, Sentry, ESLint/Prettier",
        "서버 로직은 DB 에: 하루 1회 제한·정산·투표 판정을 SQL 함수/RLS 로 구현 — 클라이언트를 신뢰하지 않게",
        "사용자 노출 문자열은 ko.ts 하나로 일원화"
       ]
      },
      {
       "t": "h",
       "text": "주요 기능"
      },
      {
       "t": "list",
       "items": [
        "인증/그룹: 이메일 OTP + Apple 로그인(구현, iOS 빌드 미검증), 그룹 생성 위저드, 초대 딥링크",
        "시즌(4주) 규칙: 벌금·패스 횟수 설정, 시작 조건 검증",
        "사진 인증: 카메라 → 리사이즈 업로드 → 실시간 피드. 하루 1회는 서버(DB)에서 강제 — 클라이언트 우회 불가",
        "주간 자동 정산: pg_cron → Edge Function settle-week 이 주 마감 후 벌금 장부 생성, 송금 체크",
        "이의제기: 제기 → 그룹 투표 → 자동 판정 → 정산 재계산 (resolve-disputes)",
        "패스·스트릭, 정산표 공유 카드 (view-shot + 공유)",
        "계측: PostHog + 자체 이벤트 테이블 이중 기록, DB 안 KPI 마트(analytics.daily_kpis), 데이터 품질 테스트 결과 테이블",
        "결제(RevenueCat)는 DB·웹훅·paywall 골격만 — 실연동 미완"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "",
         "title": "장부 모델",
         "why": "앱은 돈을 만지지 않고 장부만 관리한다(장부 모델) 는 제한을 먼저 정해 금융·법적 문제를 피하고, 그 대신 인증 검증과 자동 정산의 공정성에 집중했다."
        },
        {
         "area": "",
         "title": "서버 로직은 DB 에",
         "why": "하루 1회 제한·정산·투표 판정을 SQL 함수/RLS 로 구현 — 클라이언트를 신뢰하지 않게"
        },
        {
         "area": "",
         "title": "스펙 먼저",
         "why": "TECH-SPEC v1.2 를 쓰고 T0–T13 작업 단계로 나눠 구현. 수용 기준(AC)을 SQL 테스트와 RLS 검증 스크립트로 자동 확인"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "실기기 테스트(2026-08-04): 안드로이드 Expo Go 테스트에서 찾은 버그 4건 수정",
         "problem": "기기의 Expo Go 지원 범위 때문에",
         "solution": "SDK 54 로 고정"
        },
        {
         "tag": "실기기 테스트(2026-08-04): 안드로이드 Expo Go 테스트에서 찾은 버그 4건 수정",
         "problem": "crypto.randomUUID 미지원",
         "solution": "자체 구현"
        },
        {
         "tag": "실기기 테스트(2026-08-04): 안드로이드 Expo Go 테스트에서 찾은 버그 4건 수정",
         "problem": "OTP 메일 링크",
         "solution": "코드 템플릿"
        },
        {
         "tag": "실기기 테스트(2026-08-04): 안드로이드 Expo Go 테스트에서 찾은 버그 4건 수정",
         "problem": "장부 탭 라우팅 파라미터",
         "solution": ""
        },
        {
         "tag": "스펙과 달라진 점",
         "problem": "최신 Supabase 가 API 롤에 DML 권한을 자동 부여하지 않아",
         "solution": "grants 마이그레이션 추가(이때 함수 EXECUTE 까지 anon 에 일괄 부여된 것을 이전 리뷰에서 지적받아 0007 에서 회수)"
        },
        {
         "tag": "스펙과 달라진 점",
         "problem": "슬라이더",
         "solution": "프리셋 칩"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "소스 약 5,700줄 (TS/TSX 약 4,800 · SQL 925), 화면 10개, 테이블 11 + analytics 3, RLS 정책 24건(RLS 활성 테이블 11), SQL 함수 22개, Edge Functions 4개",
        "기술 스펙 문서 1,380줄을 먼저 쓰고 T0–T13 단계로 구현(T12 결제 실연동·T13 실기기 QA 일부 남음), 수용 기준은 SQL 테스트·RLS 스크립트로 자동 검증(실기기 확인 항목 4건 제외)",
        "친한 소그룹(3~8명)",
        "시즌(4주) 규칙",
        "안드로이드 Expo Go 테스트에서 찾은 버그 4건 수정",
        "비용 0원 으로 진행 (로컬 Supabase, Expo Go)"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "스펙 먼저: TECH-SPEC v1.2 를 쓰고 T0–T13 작업 단계로 나눠 구현. 수용 기준(AC)을 SQL 테스트와 RLS 검증 스크립트로 자동 확인",
        "실기기 테스트(2026-08-04): 안드로이드 Expo Go 테스트에서 찾은 버그 4건 수정 — 기기의 Expo Go 지원 범위 때문에 SDK 54 로 고정, crypto.randomUUID 미지원 → 자체 구현, OTP 메일 링크 → 코드 템플릿, 장부 탭 라우팅 파라미터",
        "스펙과 달라진 점: 최신 Supabase 가 API 롤에 DML 권한을 자동 부여하지 않아 grants 마이그레이션 추가(이때 함수 EXECUTE 까지 anon 에 일괄 부여된 것을 이전 리뷰에서 지적받아 0007 에서 회수), 슬라이더 → 프리셋 칩",
        "비용 0원 으로 진행 (로컬 Supabase, Expo Go)"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "\"돈을 만지지 않는다\" 라는 제한을 먼저 정해 범위가 불어나지 않게 유지된 것",
        "정산·제한 같은 공정성 로직을 DB 층에 두고 SQL 테스트로 검증한 것 — 클라이언트 버그가 돈 문제로 이어지지 않게"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점 / 미완"
      },
      {
       "t": "list",
       "items": [
        "JS 단위 테스트 프레임워크 없음 — 화면/훅 레벨 테스트 부재",
        "결제 실연동, 카카오 로그인(dev build 필요), 푸시 실수신, 딥링크 콜드스타트는 미검증",
        "알려진 한계(수정 전): profiles 가 push_token 까지 노출, 인증 사진 경로(photo_path) 미검증, 이의제기 진행 중 정산 시 재계산 없음, Storage delete 정책이 없어 업로드 롤백이 동작하지 않음 — 목록과 다음 조치는 저장소 README",
        "히스토리가 커밋 몇 개로 짧아 개발 과정이 기록으로 남지 않았다 (PROGRESS.md 가 대신함)"
       ]
      },
      {
       "t": "h",
       "text": "다음 단계"
      },
      {
       "t": "list",
       "items": [
        "Supabase 클라우드 이전 → APK 빌드 → 카카오·푸시 → 클로즈드 베타"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/fine"
    }
   ]
  },
  {
   "slug": "upbit",
   "id": "3cfb103be8eb81e29c72d637581c6792",
   "name": "업비트 시세 파이프라인 + 매매 봇",
   "one": "시세 수집·품질검사 파이프라인과 모의매매 봇, 학습·실험용",
   "problem": "수집 장애가 매매까지 막음",
   "solution": "파이프라인 / 봇 / 대시보드를 서비스 3개로 분리",
   "facts": [],
   "kind": "personal",
   "title": "업비트 시세 데이터 파이프라인 + 자동매매 봇",
   "summary": "업비트 캔들을 수집→적재→지표 계산→품질검사하는 데이터 파이프라인과, 거래소 시세로 규칙 매매하며 텔레그램·웹 대시보드로 보고하는 봇. Python + SQLite 단일 노드 (학습·실험용, DRY_RUN 모의매매).",
   "role": "파이프라인 설계(수집·변환·품질검사) → SQLite 스키마 → 매매 엔진 → 텔레그램 봇·Flask 대시보드 → systemd 운영 구성.",
   "people": "",
   "status": "개인 서버(systemd 서비스 3개)에서 DRY_RUN 모의매매로 실험",
   "stack": [
    "Python",
    "SQLite",
    "Flask",
    "ETL",
    "Telegram Bot API",
    "GitHub Actions",
    "Linux"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/btc-trading-bot/main/assets/dashboard.png",
     "cap": "대시보드, 가짜 시세 데이터"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/btc-trading-bot/main/assets/architecture.png?v=4",
     "cap": "데이터 파이프라인 + 자동매매 봇 아키텍처"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "핵심은 매매 수익이 아니라 시세 데이터를 수집·정제·검증·운영하는 파이프라인을 작게 끝까지 만들어 본 것. 외부 인프라 없이 Python + SQLite 만으로 수집 → 지표 → 품질검사 → 소비(리포트·대시보드) 순환이 돌아가고, 각 단계는 실무 도구(Airflow, dbt, Great Expectations, Grafana)의 역할에 대응된다."
      },
      {
       "t": "p",
       "text": "목적: 데이터 파이프라인의 전 구간(수집·적재·변환·품질·소비)을 직접 설계하고 운영해 보기 — 시세 데이터는 무료·실시간·결손이 있어 연습 재료로 적합"
      },
      {
       "t": "p",
       "text": "목적: 수집한 데이터를 실제로 소비하는 쪽(리포트·알림·시각화)을 붙여 데이터 품질이 결과에 어떻게 이어지는지 확인"
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "아키텍처"
      },
      {
       "t": "list",
       "items": [
        "실무 도구 대응: 순환 실행 ≈ 오케스트레이터(Airflow), 지표 테이블 ≈ dbt 모델, dq_checks ≈ Great Expectations, 대시보드 ≈ Grafana — 도구를 배우기 전에 그 도구가 해결하는 문제를 직접 구현하며 겪어 보는 것이 목표. Airflow 대비 없는 것: 재시도·의존성·백필·락·실행 이력 UI",
        "봇은 거래소 직결: 매매 판단은 거래소 API 를 직접 조회한 최신 봉으로 하고 창고(SQLite)에는 trades 만 쓴다. 창고 데이터의 소비자는 리포트·대시보드이고, 지표 계산 함수는 두 경로가 공유",
        "재시작 안전: 캔들 UPSERT + 거래 상태 파일 + WAL 모드로, 서비스가 재시작돼도 이어서 실행",
        "관심사 분리: 수집·매매·화면이 각각 다른 systemd 서비스 — 하나가 죽어도 나머지는 살아 있고, 로그도 따로 본다"
       ]
      },
      {
       "t": "h",
       "text": "주요 기능"
      },
      {
       "t": "list",
       "items": [
        "수집(Extract/Load): 업비트 캔들을 (market, timeframe, candle_time) 키로 UPSERT — 몇 번 돌려도 중복 없는 멱등 적재",
        "변환(Transform): 이동평균·RSI·볼린저·일목균형표 지표를 pandas 로 계산해 별도 테이블에 저장",
        "품질검사(Data Quality): 누락 캔들 · NULL · 신선도(freshness) 3종 검사, 실패 시 텔레그램 알림, 검사 결과도 테이블에 누적",
        "자동매매: 지표 기반 매수/매도 규칙, 추세 필터, 트레일링 스탑, 손절/익절, 백테스트, DRY_RUN 모의매매",
        "보고/제어: 텔레그램 봇 커맨드(/status /stats /report /pause /resume), matplotlib 차트 PNG, Flask 웹 대시보드(관리자/읽기전용 Basic Auth 분리, 장세 프리셋은 UI 만 있고 전략에 미연결)",
        "운영: systemd 서비스 3개(pipeline / bot / dashboard)로 분리, state.json + SQLite(WAL) 로 재시작 시 상태 복구, GitHub Actions 컴파일·import 스모크 CI"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "",
         "title": "실무 도구 대응",
         "why": "순환 실행 ≈ 오케스트레이터(Airflow), 지표 테이블 ≈ dbt 모델, dq_checks ≈ Great Expectations, 대시보드 ≈ Grafana — 도구를 배우기 전에 그 도구가 해결하는 문제를 직접 구현하며 겪어 보는 것이 목표. Airflow 대비 없는 것: 재시도·의존성·백필·락·실행 이력 UI"
        },
        {
         "area": "",
         "title": "봇은 거래소 직결",
         "why": "매매 판단은 거래소 API 를 직접 조회한 최신 봉으로 하고 창고(SQLite)에는 trades 만 쓴다. 창고 데이터의 소비자는 리포트·대시보드이고, 지표 계산 함수는 두 경로가 공유"
        },
        {
         "area": "",
         "title": "재시작 안전",
         "why": "캔들 UPSERT + 거래 상태 파일 + WAL 모드로, 서비스가 재시작돼도 이어서 실행"
        },
        {
         "area": "",
         "title": "관심사 분리",
         "why": "수집·매매·화면이 각각 다른 systemd 서비스 — 하나가 죽어도 나머지는 살아 있고, 로그도 따로 본다"
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "1주차(2026.06 초)",
         "problem": "처음에는 봇 하나에 다 넣었다가, 수집 장애가 매매까지 막는 것을 보고",
         "solution": "파이프라인/봇/대시보드로 분리"
        },
        {
         "tag": "품질검사 추가",
         "problem": "거래소 API 가 가끔 캔들을 빠뜨리거나 늦게 주는 것을 발견",
         "solution": "누락/신선도 검사를 넣고 실패 시 알림을 보내도록(매매 차단은 미연결)"
        },
        {
         "tag": "대시보드",
         "problem": "텔레그램으로만 보다가 설정 변경·DB 조회가 필요해",
         "solution": "Flask 대시보드 추가. 읽기전용 계정을 분리해 공유 가능하게"
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "Python 13 파일 약 2,700줄 (대시보드 768 · 트레이더 319 · 리포트 296 · 봇 269 · DB 246)",
        "SQLite 테이블 4개: raw_candles / indicators / trades / dq_checks",
        "누락 캔들 · NULL · 신선도(freshness) 3종 검사",
        "systemd 서비스 3개(pipeline / bot / dashboard)로 분리"
       ]
      }
     ]
    },
    {
     "h": "진행 과정",
     "blocks": [
      {
       "t": "list",
       "items": [
        "1주차(2026.06 초): 수집→지표→매매 순서로 작성. 처음에는 봇 하나에 다 넣었다가, 수집 장애가 매매까지 막는 것을 보고 파이프라인/봇/대시보드로 분리",
        "품질검사 추가: 거래소 API 가 가끔 캔들을 빠뜨리거나 늦게 주는 것을 발견 → 누락/신선도 검사를 넣고 실패 시 알림을 보내도록(매매 차단은 미연결)",
        "대시보드: 텔레그램으로만 보다가 설정 변경·DB 조회가 필요해 Flask 대시보드 추가. 읽기전용 계정을 분리해 공유 가능하게",
        "2026.09: 공개용 README 정비, 가짜 시세로 띄운 화면 캡처(실계정 데이터 미노출)"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "수집에서 소비까지 한 바퀴로 운영해 봐서 \"품질검사가 왜 별도 단계인지\", \"왜 멱등이 중요한지\" 를 문제로 배움",
        "외부 인프라 없이도 관심사 분리·상태 복구·알림 같은 운영 요소를 갖출 수 있었다"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점"
      },
      {
       "t": "list",
       "items": [
        "단위 테스트 없음 — CI 는 컴파일·import 확인만. 지표 계산·품질검사는 순수 함수라 테스트하기 쉬운데 미뤄두었다",
        "순환 실행은 진짜 DAG 가 아니다 — 단순 while 루프라 단계 간 재시도·의존성 표현이 없다. 다음은 Airflow 나 Prefect 로 옮기는 것",
        "SQLite 단일 파일은 다중 프로세스 쓰기에 한계 — 수집 주기가 짧아지거나 종목이 늘면 TimescaleDB/PostgreSQL 로 교체 필요",
        "투자 자문 아님. 학습·실험 목적이라 DRY_RUN 을 기본으로 두고, 거래소 키는 서버에서만 읽는다",
        "봇이 품질검사 결과를 읽지 않는다 — dq_checks 가 FAIL 이어도 매매는 계속된다. 다음은 봇이 최신 결과를 읽어 FAIL 이면 보류",
        "신선도 검사가 서버 TZ=KST 전제 — 거래소가 주는 KST naive 시각과 서버 로컬 시각을 비교해 UTC 서버에서는 경고가 뜨지 않는다",
        "수익률은 기재하지 않았다 — 진행 중 봉으로 신호를 판단하고 손익은 추정치라 백테스트와 조건이 다르다"
       ]
      }
     ]
    },
    {
     "h": "그 밖에",
     "blocks": [
      {
       "t": "h",
       "text": "코드 / 자료"
      },
      {
       "t": "list",
       "items": [
        "스크린샷은 가짜(랜덤 생성) 시세로 로컬에서 띄운 화면"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/btc-trading-bot"
    }
   ]
  },
  {
   "slug": "tts",
   "id": "3cfb103be8eb81c481c1cc2c0be390e8",
   "name": "대본 TTS 변환 도구",
   "one": "대본의 각 줄을 mp3로 만드는 데스크톱 도구",
   "problem": "중단 후 다시 돌리면 유료 API 비용이 중복 발생",
   "solution": "이미 만든 파일은 건너뛰는 이어하기",
   "facts": [],
   "kind": "personal",
   "title": "대본 TTS 변환 도구 (script-to-speech)",
   "summary": "대본 txt 의 각 줄을 순서대로 mp3 로 만들어 주는 데스크톱 TTS 도구. 무료판(edge-tts) / 유료판(ElevenLabs REST) 두 버전, 결과물은 날짜·제목 폴더로 자동 정리.",
   "role": "tkinter GUI → 워커 스레드 구조 → TTS 연동(edge-tts / ElevenLabs REST) → 이어하기·재시도 → PyInstaller 배포.",
   "people": "",
   "status": "",
   "stack": [
    "Python",
    "tkinter"
   ],
   "images": [
    {
     "src": "https://raw.githubusercontent.com/vittroi384/script-to-speech/master/assets/gui-free.png",
     "cap": "무료판 GUI"
    },
    {
     "src": "https://raw.githubusercontent.com/vittroi384/script-to-speech/master/assets/architecture.png?v=3",
     "cap": "대본 TTS 변환 도구 동작 구조"
    }
   ],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "영상·교육 자료용 대본을 한 줄씩 음성 파일로 만들어야 하는 반복 작업을 데스크톱 도구로 대체. 같은 구조의 프로그램을 무료 엔진(edge-tts) 과 유료 엔진(ElevenLabs) 두 버전으로 만들어, 품질이 필요한 곳에만 비용을 쓰게 함."
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "구조"
      },
      {
       "t": "list",
       "items": [
        "사용 기술: Python 3, tkinter/ttk, edge-tts, requests(ElevenLabs REST 직접 호출 — 공식 SDK 미사용), asyncio, threading, PyInstaller",
        "두 버전이 같은 App 클래스 구조를 가지므로 엔진마다 make_one() 만 다르다"
       ]
      },
      {
       "t": "h",
       "text": "주요 기능"
      },
      {
       "t": "list",
       "items": [
        "txt 의 한 줄 → 001.mp3, 002.mp3 … 순번 생성, [연-월]/[날짜_제목] 폴더로 자동 정리, 파일명↔문장 매핑을 _목록.txt 에 기록",
        "이어하기: 이미 만들어진 파일은 건너뛰어 중단 후 재실행해도 이어서 진행 (멱등)",
        "진행률 바·정지 버튼, 합성 실패 시 최대 3회 시도, 폴더명 금지문자 정리",
        "무료판: 한국어 목소리 2종 + 목소리별 폴더로 나눠 저장, 속도 3단",
        "유료판: API 키·voice_id 를 GUI 에서 입력해 설정.json 에 저장, HTTP 429/401 구분 안내, exe 로 패키징되어도 설정을 exe 옆에 저장",
        "합성은 별도 스레드, UI 갱신은 tkinter 이벤트 루프로만 — 변환 중에도 창이 멈추지 않음"
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "Python 2 파일 약 590줄, 서드파티 의존성은 버전당 1개 (edge-tts / requests)",
        "합성 실패 시 최대 3회 시도",
        "한국어 목소리 2종 + 목소리별 폴더로 나눠 저장, 속도 3단"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "h",
       "text": "좋았던 점"
      },
      {
       "t": "list",
       "items": [
        "의존성을 엔진 라이브러리 하나로 제한해 설치 문제를 줄인 것",
        "재실행해도 같은 결과(건너뛰기)가 나오도록 해 유료 API 비용을 낭비하지 않게 한 것"
       ]
      },
      {
       "t": "h",
       "text": "아쉬운 점"
      },
      {
       "t": "list",
       "items": [
        "실행 스크립트는 Windows .bat 만 있다 — macOS 실행 스크립트는 미작성",
        "두 버전이 코드를 복사해 분기한 구조 — 엔진을 인터페이스로 뽑아 한 프로그램에서 선택하게 하는 것이 맞다",
        "자동 테스트 없음"
       ]
      }
     ]
    },
    {
     "h": "그 밖에",
     "blocks": [
      {
       "t": "h",
       "text": "layout"
      },
      {
       "t": "list",
       "items": [
        "\"화면\"(이미지)과 \"규모\"는 2단 컬럼(40:60)으로 나란히 배치되어 있음"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/script-to-speech"
    }
   ]
  },
  {
   "slug": "oci",
   "id": "3cfb103be8eb81a0aaedd342437d222d",
   "name": "OCI 무료 인스턴스 자동 재시도",
   "one": "Oracle Cloud 무료 ARM 인스턴스 생성을 대신 재시도하는 GitHub Actions 워크플로",
   "problem": "수일간 'Out of capacity'만 반환",
   "solution": "워크플로가 자기 자신을 다시 트리거하며 재시도, 성공 시 텔레그램 알림",
   "facts": [],
   "kind": "personal",
   "title": "OCI 무료 ARM 인스턴스 자동 재시도 워크플로 (oci-arm-grab)",
   "summary": "Oracle Cloud Always Free ARM 인스턴스가 'Out of capacity'(용량 부족)로 생성되지 않을 때, 성공할 때까지 GitHub Actions 가 대신 재시도하고, 성공하면 텔레그램으로 알려주는 워크플로. 서버·크론 없이 워크플로가 자기 자신을 다시 트리거.",
   "role": "OCI Resource Manager 스택 + OCI CLI + GitHub Actions 자기 재귀 트리거 설계, 처음부터 따라하기 가이드·문제해결 표 작성.",
   "people": "",
   "status": "",
   "stack": [
    "GitHub Actions",
    "OCI",
    "Linux",
    "Telegram Bot API"
   ],
   "images": [],
   "sections": [
    {
     "h": "개요",
     "blocks": [
      {
       "t": "p",
       "text": "개인 서버용으로 Oracle Cloud 의 무료 ARM(Ampere A1) 인스턴스를 만들려는데 수일간 \"Out of capacity\" 만 뜨는 문제. 사람이 반복 클릭하는 대신 GitHub Actions 워크플로가 자기 자신을 다시 트리거하며 재시도 하게 만든 60줄짜리 YAML. 서버도 크론도 없다."
      }
     ]
    },
    {
     "h": "구조",
     "blocks": [
      {
       "t": "h",
       "text": "실행 순서"
      },
      {
       "t": "list",
       "items": [
        "workflow_dispatch (1회 실행)\n  → pip install oci-cli\n  → Resource Manager 스택에 create-apply-job (AUTO_APPROVED)\n  → 15초 간격 × 최대 40회 상태 폴링 (≈10분)\n       ├─ SUCCEEDED → 텔레그램 소리 알림, 종료\n       └─ FAILED    → 무음 로그(KST) → 120초 대기 → gh workflow run 으로 자기 재트리거"
       ]
      },
      {
       "t": "h",
       "text": "동작 방식"
      },
      {
       "t": "list",
       "items": [
        "인스턴스 스펙(shape, 이미지, SSH 키)은 OCI 콘솔의 Resource Manager 스택에 위임 — 저장소는 재시도 루프만 담당",
        "자격증명 8종(OCI CLI 키 5종, 스택 ID, 텔레그램 토큰·chat id)은 전부 GitHub Secrets — 코드에 값 없음",
        "실패 알림은 disable_notification 로 무음 처리해, 수백 번 실패해도 알림이 시끄럽지 않고 성공 한 번만 소리가 난다",
        "사용 기술: GitHub Actions(YAML + bash), OCI CLI, Resource Manager(Terraform 스택), Telegram Bot API(curl), gh CLI"
       ]
      },
      {
       "t": "h",
       "text": "문서화"
      },
      {
       "t": "list",
       "items": [
        "README 에 처음부터 따라하기(OCI API 키 발급 → 스택 저장 → BotFather → Actions 권한) 와 문제 해결 표 7항목 — 401 NotAuthenticated, NotAuthorizedOrNotFound, Apply 스텝 실패 시 알림 없이 정지, apply 즉시 FAILED, Out of capacity 반복(정상), 1회만 돌고 멈춤(Workflow permissions), 텔레그램 미수신",
        "사용 시 주의: 성공 후 루프를 꺼야 하고, 공개 저장소 Actions 사용량 정책과 OCI 약관 범위 안에서 쓸 것"
       ]
      }
     ]
    },
    {
     "h": "설계 결정",
     "blocks": [
      {
       "t": "dec",
       "items": [
        {
         "area": "",
         "title": "인스턴스 스펙(shape, 이미지, SSH 키)은 OCI 콘솔의 Resource Manager 스택에 위임 — 저장소는 재시도 루프만 담당",
         "why": ""
        },
        {
         "area": "",
         "title": "자격증명 8종(OCI CLI 키 5종, 스택 ID, 텔레그램 토큰·chat id)은 전부 GitHub Secrets — 코드에 값 없음",
         "why": ""
        },
        {
         "area": "",
         "title": "실패 알림은 disable_notification 로 무음 처리해, 수백 번 실패해도 알림이 시끄럽지 않고 성공 한 번만 소리가 난다",
         "why": ""
        }
       ]
      }
     ]
    },
    {
     "h": "문제와 해결",
     "blocks": [
      {
       "t": "pairs",
       "items": [
        {
         "tag": "",
         "problem": "개인 서버용으로 Oracle Cloud 의 무료 ARM(Ampere A1) 인스턴스를 만들려는데 수일간 \"Out of capacity\" 만 뜨는 문제.",
         "solution": "사람이 반복 클릭하는 대신 GitHub Actions 워크플로가 자기 자신을 다시 트리거하며 재시도 하게 만든 60줄짜리 YAML. 서버도 크론도 없다."
        }
       ]
      }
     ]
    },
    {
     "h": "숫자",
     "blocks": [
      {
       "t": "list",
       "items": [
        "60줄짜리 YAML",
        "15초 간격 × 최대 40회 상태 폴링 (≈10분)",
        "120초 대기",
        "자격증명 8종(OCI CLI 키 5종, 스택 ID, 텔레그램 토큰·chat id)",
        "문제 해결 표 7항목"
       ]
      }
     ]
    },
    {
     "h": "회고",
     "blocks": [
      {
       "t": "list",
       "items": [
        "가장 작은 저장소지만, \"실패를 전제로 한 자동화\" 와 무음/유음 알림 분기, 시크릿을 코드 밖으로 뽑는 습관을 연습한 곳",
        "이렇게 얻은 서버가 이후 업비트 파이프라인 봇의 실행 환경(systemd)이 되었다",
        "아쉬운 점: 폴링 횟수·대기 시간이 하드코딩되어 있고, 이 방식은 Actions 실행 시간(분)을 많이 쓴다"
       ]
      }
     ]
    }
   ],
   "links": [
    {
     "label": "GitHub 저장소",
     "url": "https://github.com/vittroi384/oci-arm-grab"
    }
   ]
  }
 ]
};
