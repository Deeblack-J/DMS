# DMS (Dealer Management System)

## 1. 프로젝트 개요
- **목적:** 여러 정비 지점의 조직·직원·정비 업무 및 권한을 관리하는 Java 기반 정비 ERP 웹 시스템
- **주요 대상:** 시스템관리자, 지점관리자 및 정비/행정 임직원

## 2. 시스템 환경 및 기술 스택

### 2.1 개발 환경 (Development)
- **OS:** Windows 10/11
- **IDE:** Eclipse 기반 STS4 (4.x)
- **Language / JDK:** Java 17
- **Framework:** Spring MVC Legacy (Spring Framework 5.3.x)
- **Build Tool:** Maven (pom.xml)
- **Database / ORM:** Oracle 21c XE / MyBatis 3.5.x
- **Local Server:** Apache Tomcat 9.0 (포트: 8080, Context-Path: /dms)
- **주요 라이브러리 (Dependencies):**
  - **View / UI:** JSP, JSTL 1.2, WebJars (jQuery 3.7.1)
  - **Security / Crypto:** jBCrypt 0.4 (경량 단독 비밀번호 해시 암호화)
  - **Helper:** Lombok (사용 여부: X)

### 2.2 운영 환경 (Production)
- **Server OS:** Linux (Rocky Linux 9.x)
- **WAS / Web Server:** Apache Tomcat 9.0 / Nginx (리버스 프록시)
- **Database:** Oracle Database 19c Enterprise Edition
- **Java Runtime:** OpenJDK 17 (운영 서버 배포본)

### 2.3 사용 환경 (Client / Browser)
- **지원 브라우저:** Chrome, Edge 최신 버전 (크로스 브라우징)
- **화면 해상도:** 1920x1080 (FHD) PC 환경 최적화

## 3. 프로젝트 문서 및 산출물 관리 체계 (docs/)

### 3.1 디렉토리별 역할 및 산출물 정의
| 디렉토리 경로 | 구분 | 주요 역할 및 관리 산출물 |
| :--- | :--- | :--- |
| **`docs/tasks/`** | 작업 일지 | 일자별 실제 작업 내역서(`YYYYMMDD_task.md`) 및 표준 양식(`_template_task.md`) |
| **`docs/specification/`** | 명세서 | 기능별 명세서 디렉토리 (`core/`: 공통 기반, `hr/`: 인사관리). 각 기능에 테이블·업무정책·트랜잭션·초기데이터 정의서 관리 |
| **`docs/specification/api_spec/`** | API 명세서 | API 명세 별도 관리. 작성 시 내부를 기능별로 분류하고 관련 정책·트랜잭션 참조 |
| **`docs/design/`** | 설계 다이어그램 | ERD 원본(`DMS_ERD.mmd`)·확대용 SVG·확인용 PNG, 화면설계서(`.pptx`) 등 시각화 설계 산출물 |
| **`docs/sql/`** | DB 스크립트 | 테이블 생성 DDL(`schema_ddl.sql`), 초기 기초 데이터(`init_data.sql`) 등 SQL 파일 |
| **`docs/manual/`** | 가이드/매뉴얼 | 애플리케이션 배포 매뉴얼, 시스템관리자 및 운영자 가이드 문서 |

### 3.2 일자별 작업 내역서(Daily Task) 관리 규칙 (`docs/tasks/`)
- **파일 위치 및 네이밍 규약:**
  - 일자별 작업 내역서는 `YYYYMMDD_task.md` 형식(예: `20261019_task.md`)으로 누적 관리한다.
  - 파일의 위치는 `docs/tasks/` 디렉토리에 관리하며, 서식은 `_template_task.md`의 구조(개요, 파일 변경 이력, 세부 구현, 트러블슈팅, 잔여 TODO)를 엄격히 준수한다.
- **사용자 명령어 해석 및 피드백(역질문) 프로토콜:**
  - 사용자가 작업 내역서 생성 및 정리를 요청할 때 (예: *"task.md 만들어줘"*, *"작업내역서 보여줘"*, *"오늘까지 작업한 내용 보여줘"* 등):
    1. **시간/기준 모호성 감지 시:** 정확한 기준 일자나 범위가 명시되지 않은 경우, AI가 임의로 판단하지 않고 반드시 역질문하여 범위를 먼저 확정한다.
       - *역질문 예시:* "오늘(`YYYY-MM-DD`) 작업분을 기준으로 정리할까요, 아니면 이전 작업 전체를 포함할까요?"
    2. **범위 확정 후 초안 보고:** 범위가 확인되면 당일 파일 생성, 수정, 삭제, 이동 내역을 종합 분석하여 마크다운 초안(Draft)을 채팅창에 먼저 보고한다.
    3. **사전 승인제 준수:** 사용자가 초안을 확인하고 최종 승인("반영해줘", "저장해" 등)하기 전까지는 절대로 로컬 파일에 직접 쓰지 않는다.

### 3.3 기능별 명세서 관리 기준
- 최신 설계 기준은 `docs/specification/core/`와 `docs/specification/hr/`의 분리본이다.
- `core`는 지점·가입·이메일 인증·시스템 권한·공통 코드·공통 잠금·최초 시스템 설정을 관리한다.
- `hr`는 조직·직원·직책·직무·재직 관리를 담당한다. core는 hr의 직원 정의를 참조하며 별도로 복사하지 않는다.
- 기능별 폴더에 테이블정의서·업무정책서·트랜잭션정의서·초기데이터정의서를 함께 둔다. 향후 요구사항 정의서도 해당 기능 폴더에서 관리한다.
- 테이블명과 정책·트랜잭션·초기 데이터 정의번호는 분리 전 값을 유지하며, 기능별로 번호를 다시 시작하지 않는다. 목록의 No.만 파일 안에서 순서대로 매긴다.
- 다른 기능의 정의는 `CORE / P-SIGNUP-008`, `HR / D_STAFF`처럼 기능과 식별자를 함께 표시한다. 이 표시는 문서 탐색용이며 실제 DB 테이블명·컬럼명·정의번호를 바꾸지 않는다.
- 여러 기능의 데이터를 함께 변경하는 트랜잭션도 대표 업무의 기능에 한 번만 정의한다. 예: 가입 승인은 core, 직원 퇴사는 hr에 두고 전체 처리 범위를 유지한다.
- 목록·작성 기준·빈 미정 사항 양식은 각 문서에 유지한다. 정의 본문은 소유 기능 한 곳에서만 관리하며, 공통 작성 기준 변경 시 동일 문서 유형의 양쪽 파일에 함께 반영한다.
- 문서 편집·렌더링·검증용 스크립트, 임시 수정본, 미리보기와 작업용 백업은 프로젝트 밖의 운영체제 임시 폴더에서 처리한다. 프로젝트에는 검증이 끝난 최종 산출물과 필요한 템플릿만 저장한다.
- 향후 매출·매입·재고 기능도 `sales/`, `purchase/`, `inventory/`처럼 같은 방식으로 추가한다.
- API 명세는 `docs/specification/api_spec/`에서 별도로 관리하며, 실제 작성 시 그 안을 `core/`, `hr/`, `sales/`, `purchase/`, `inventory/` 등 기능별로 나눈다. 하위 폴더는 해당 API 명세를 작성할 때 생성한다.
- API 명세에는 URL·HTTP 메서드·요청값·응답값·오류를 정의하고 관련 정책번호·트랜잭션번호를 참조한다. 업무 규칙과 DB 처리 범위는 기존 정의서에 유지하여 중복 작성하지 않는다.

| 기능 | 테이블 | 업무정책 | 트랜잭션 | 초기 데이터 |
| :--- | ---: | ---: | ---: | ---: |
| CORE | 8 | 15 | 10 | 6 |
| HR | 4 | 4 | 10 | 3 |
| 합계 | 12 | 19 | 20 | 9 |

| 문서 종류 | CORE | HR |
| :--- | :--- | :--- |
| 테이블정의서 | [공통 기반](docs/specification/core/DMS_CORE_테이블정의서.xlsx) | [인사관리](docs/specification/hr/DMS_HR_테이블정의서.xlsx) |
| 업무정책서 | [공통 기반](docs/specification/core/DMS_CORE_업무정책서.xlsx) | [인사관리](docs/specification/hr/DMS_HR_업무정책서.xlsx) |
| 트랜잭션정의서 | [공통 기반](docs/specification/core/DMS_CORE_트랜잭션정의서.xlsx) | [인사관리](docs/specification/hr/DMS_HR_트랜잭션정의서.xlsx) |
| 초기데이터정의서 | [공통 기반](docs/specification/core/DMS_CORE_초기데이터정의서.xlsx) | [인사관리](docs/specification/hr/DMS_HR_초기데이터정의서.xlsx) |

### 3.4 ERD 관리 기준
- 수정 가능한 원본: [DMS_ERD.mmd](docs/design/DMS_ERD.mmd)
- 확대용 벡터 이미지: [DMS_ERD.svg](docs/design/DMS_ERD.svg)
- 확인용 이미지: [DMS_ERD.png](docs/design/DMS_ERD.png)
- 현재 범위는 CORE·HR의 12개 테이블과 17개 FK 관계이다. PK·FK 중심 요약이며 일반 정보 컬럼은 생략한다. 전체 컬럼과 제약은 각 기능의 테이블정의서를 기준으로 확인한다.
- 필수는 참조 대상 1개, 선택은 0개 또는 1개를 의미한다. 부모 행이 자식 행을 반드시 가져야 한다는 뜻은 아니다.
- 실선은 FK가 자식 PK에 포함되는 관계, 점선은 그 외 관계를 표시한다. 직원 소속과 반려 처리자 등 상태별 필수 조건은 업무정책서도 함께 확인한다.
- 조직 상위 관계는 같은 지점을 보장하는 복합 FK이며, 지점ID의 국가·지역 구성에는 직접 FK가 없다. D_LOCK은 FK 없는 독립 테이블이다.
- Mermaid 지원 편집기에서 원본을 수정하고 관계 변경 시 SVG·PNG도 함께 갱신한다. 렌더러에 따라 배치는 달라질 수 있다.

## 4. 프로젝트 폴더 및 아키텍처 구조

```text
[프로젝트 루트]/
├── pom.xml                                  # Maven 라이브러리 의존성 및 빌드 설정 파일
├── .gitignore                               # Git 제외 파일 목록 (Eclipse 메타데이터, target/ 등)
├── .editorconfig                            # 에디터 공통 서식 설정 파일 (탭 너비 4, CRLF 등)
├── README.md                                # 프로젝트 고정 기술 스펙 및 구조 안내서
├── AGENTS.md                                # AI 페어 프로그래밍 협업 규칙
│
├── docs/                                    # [문서 보관 디렉토리]
│   ├── tasks/                               # 일자별 작업 내역서 및 양식
│   │   ├── _template_task.md                # 작업 일지 기본 양식 템플릿
│   │   └── YYYYMMDD_task.md                 # 일자별 실제 작업 내역서 (예: 20261019_task.md)
│   ├── specification/                       # 기능 및 데이터 명세서 디렉토리
│   │   ├── core/                            # 공통 기반 명세서 4종
│   │   ├── hr/                              # 인사관리 명세서 4종
│   │   └── api_spec/                        # API 명세 별도 관리 (작성 시 내부를 기능별 분류)
│   ├── design/                              # 설계 다이어그램
│   │   ├── DMS_ERD.mmd                     # 수정 가능한 Mermaid ERD 원본
│   │   ├── DMS_ERD.svg                     # 확대용 벡터 이미지
│   │   └── DMS_ERD.png                     # 확인용 이미지
│   ├── sql/                                 # DB 초기화 스크립트 (schema_ddl.sql, init_data.sql)
│   └── manual/                              # 배포 매뉴얼 및 관리자 가이드 문서
│
└── src/main/
    ├── java/com/dms/                        # [백엔드 Java 소스 루트]
    │   ├── controller/                      # URL 매핑 및 웹 요청/응답 처리 (@Controller)
    │   ├── service/                         # 비즈니스 로직 (Service 인터페이스 및 Impl 구현체)
    │   ├── mapper/ (또는 dao/)              # MyBatis 매퍼 인터페이스 (@Mapper)
    │   ├── dto/ (또는 vo/)                  # 데이터 전송 및 Entity 객체 (StaffDto, BranchVo 등)
    │   └── common/ (또는 util/)             # 공통 유틸리티 (페이징 계산, 날짜 포맷팅 등)
    │
    ├── resources/                           # [설정 및 SQL 쿼리]
    │   ├── mapper/                          # MyBatis SQL XML 쿼리 파일 (*Mapper.xml)
    │   ├── db.properties                    # Oracle DB 접속 계정(URL, ID, PW) 설정 파일
    │   └── log4j2.xml (또는 logback.xml)    # [선택] MyBatis SQL 및 애플리케이션 로깅 설정
    │
    └── webapp/                              # [웹 루트 - 화면 및 배포 설정]
        ├── WEB-INF/                         # 보안 영역 (브라우저 직접 접근 불가)
        │   ├── web.xml                      # 웹 어플리케이션 배포 기술자 (서블릿 매핑, 필터)
        │   │
        │   ├── spring/                      # [스프링 컨테이너 설정 XML]
        │   │   ├── root-context.xml         # DB DataSource, MyBatis SqlSessionFactory, Service 빈 등록
        │   │   └── appServlet/
        │   │       └── servlet-context.xml  # Controller 빈 등록, ViewResolver(JSP 매핑), 정적 리소스 설정
        │   │
        │   └── views/                       # 화면 JSP 파일 (.jsp) (JSTL 태그 적용)
        │
        └── resources/                       # [브라우저 직접 접근 정적 자원]
            ├── css/                         # 스타일시트 (.css)
            ├── js/                          # 프론트엔드 자바스크립트 (.js) (jQuery 기반)
            └── img/                         # 이미지 자원 (.png, .jpg 등)
```
