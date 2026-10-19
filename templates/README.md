<!-- 
[작성 안내]
1. 모든 안내 주석과 대괄호([ ])는 작성 시 제거하고 알맹이 내용만 입력합니다.
2. 예시: 프로젝트명: [프로젝트명 입력] -> 프로젝트명: 사내 인사관리 시스템 API
-->

# 사내 인사관리 시스템 API
<!-- 프로젝트명을 입력해 주세요 (작성 시 대괄호는 지우고 입력) -->

## 1. 프로젝트 개요
- **목적:** STS4 기반 사내 임직원 근태 관리 및 권한 인가 시스템
<!-- 시스템의 목적을 1줄로 요약 -->
- **주요 대상:** 사내 인사담당 관리자 및 전 임직원
<!-- 시스템의 주 사용자층 명시 -->

## 2. 시스템 환경 및 기술 스택

### 2.1 개발 환경 (Development)
- **OS:** Windows 10/11
<!-- 개발 PC의 운영체제 -->
- **IDE:** Eclipse 기반 STS4 (4.x)
<!-- 사용 IDE -->
- **Language / JDK:** Java 17 (또는 Java 1.8)
<!-- 자바 버전 -->
- **Framework:** Spring MVC Legacy (Spring Framework 5.3.x)
<!-- 프레임워크 종류 및 버전 (Legacy MVC 명시) -->
- **Build Tool:** Maven (pom.xml)
<!-- 빌드 도구 -->
- **Database / ORM:** Oracle 21c XE / MyBatis 3.5.x
<!-- 데이터베이스 및 매퍼 기술 -->
- **Local Server:** Apache Tomcat 9.0 (포트: 8080, Context-Path: /dms 또는 /)
<!-- 로컬 톰캣 서버 포트 및 배포 Context-Path (단일 서버는 /, 다중 프로젝트는 /프로젝트명 권장) -->
- **주요 라이브러리 (Dependencies):**
  - **View / UI:** JSTL 1.2, WebJars (jQuery 3.7.1) 또는 정적 JS 라이브러리
  - **Security / Crypto:** jBCrypt 0.4 (경량 단독 비밀번호 해시 암호화)
  - **Helper:** Lombok (사용 여부: O 또는 X)

### 2.2 운영 환경 (Production)
- **Server OS:** Rocky Linux 9.x (또는 CentOS 7)
<!-- 실제 배포 서버 OS -->
- **WAS / Web Server:** Apache Tomcat 9.0 / Nginx (리버스 프록시)
<!-- 운영 웹 및 WAS 구성 -->
- **Database:** Oracle Database 19c Enterprise Edition
<!-- 운영 DB 종류 -->
- **Java Runtime:** OpenJDK 17 (운영 서버 배포본)
<!-- 운영 서버 자바 환경 -->

### 2.3 사용 환경 (Client / Browser)
- **지원 브라우저:** Chrome, Edge 최신 버전 (크로스 브라우징)
<!-- 타겟 웹 브라우저 -->
- **화면 해상도:** 1920x1080 (FHD) PC 환경 최적화
<!-- 타겟 디바이스 및 권장 해상도 -->

## 3. 프로젝트 문서 및 산출물 관리 체계 (docs/)
<!-- 프로젝트 진행 중 생성되는 모든 설계 문서 및 산출물의 표준 관리 위치와 규칙을 정의합니다 -->

### 3.1 디렉토리별 역할 및 산출물 정의
<!-- docs/ 하위 주요 5대 디렉토리의 역할과 관리 대상을 명시합니다 -->
| 디렉토리 경로 | 구분 | 주요 역할 및 관리 산출물 |
| :--- | :--- | :--- |
| **`docs/tasks/`** | 작업 일지 | 일자별 실제 작업 내역서(`YYYYMMDD_task.md`) 및 표준 양식(`_template_task.md`) |
| **`docs/specification/`** | 명세서 | 상세 명세서 디렉토리 (`tbl_spec/`: 테이블 정의서, `req_spec/`: 요구사항 정의서, `api_spec/`: API 명세서) |
| **`docs/design/`** | 설계 다이어그램 | 데이터베이스 모델링(`ERD.erd`), 화면설계서(`.pptx`) 등 시각화 설계 산출물 |
| **`docs/sql/`** | DB 스크립트 | 테이블 생성 DDL(`schema_ddl.sql`), 초기 기초 데이터(`init_data.sql`) 등 SQL 파일 |
| **`docs/manual/`** | 가이드/매뉴얼 | 애플리케이션 배포 매뉴얼, 시스템관리자 및 운영자 가이드 문서 |

### 3.2 일자별 작업 내역서(Daily Task) 관리 규칙 (`docs/tasks/`)
<!-- 작업 일지 작성 및 AI 페어 프로그래밍 협업 시 준수해야 할 프로토콜입니다 -->
- **파일 위치 및 네이밍 규약:**
  - 일자별 작업 내역서는 `YYYYMMDD_task.md` 형식(예: `20261019_task.md`)으로 누적 관리한다.
  - 파일의 위치는 `docs/tasks/` 디렉토리에 관리하며, 서식은 `_template_task.md`의 구조(개요, 파일 변경 이력, 세부 구현, 트러블슈팅, 잔여 TODO)를 엄격히 준수한다.
- **사용자 명령어 해석 및 피드백(역질문) 프로토콜:**
  - 사용자가 작업 내역서 생성 및 정리를 요청할 때 (예: *"task.md 만들어줘"*, *"작업내역서 보여줘"*, *"오늘까지 작업한 내용 보여줘"* 등):
    1. **시간/기준 모호성 감지 시:** 정확한 기준 일자나 범위가 명시되지 않은 경우, AI가 임의로 판단하지 않고 반드시 역질문하여 범위를 먼저 확정한다.
       - *역질문 예시:* "오늘(`YYYY-MM-DD`) 작업분을 기준으로 정리할까요, 아니면 이전 작업 전체를 포함할까요?"
    2. **범위 확정 후 초안 보고:** 범위가 확인되면 당일 파일 생성, 수정, 삭제, 이동 내역을 종합 분석하여 마크다운 초안(Draft)을 채팅창에 먼저 보고한다.
    3. **사전 승인제 준수:** 사용자가 초안을 확인하고 최종 승인("반영해줘", "저장해" 등)하기 전까지는 절대로 로컬 파일에 직접 쓰지 않는다.

## 4. 프로젝트 폴더 및 아키텍처 구조
<!-- 끝에 / 가 있으면 디렉토리, 없으면 파일입니다 -->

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
│   │   ├── tbl_spec/                        # 테이블 정의서 (.xlsx)
│   │   ├── req_spec/                        # 요구사항 정의서 (.xlsx)
│   │   └── api_spec/                        # API 명세서 (.xlsx 등)
│   ├── design/                              # 설계 다이어그램 (ERD.erd, 화면설계서.pptx)
│   ├── sql/                                 # DB 초기화 스크립트 (schema_ddl.sql, init_data.sql)
│   └── manual/                              # 배포 매뉴얼 및 관리자 가이드 문서
│
└── src/main/
    ├── java/com/company/project/            # [백엔드 Java 소스 루트]
    │   ├── controller/                      # URL 매핑 및 웹 요청/응답 처리 (@Controller)
    │   ├── service/                         # 비즈니스 로직 (Service 인터페이스 및 Impl 구현체)
    │   ├── mapper/ (또는 dao/)              # MyBatis 매퍼 인터페이스 (@Mapper)
    │   ├── dto/ (또는 vo/)                  # 데이터 전송 및 Entity 객체 (UserVo, DeptDto 등)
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
