# 📦 재고관리 시스템 (Inventory Management System)

Spring Framework(Legacy 5.3)와 MyBatis, Oracle DB 기반의 재고관리 및 권한별 승인 웹 애플리케이션입니다.

---

## 📁 디렉터리 및 아키텍처 가이드

### 1. Java 소스 코드 (`src/main/java`)
* **`com.project.inventory`**
  * 루트 패키지.
* **`com.project.inventory.common`**
  * 공통 모듈 계층.
  * 로그인/인가 체크 인터셉터(`Interceptor`), 전역 예외 처리(`@ControllerAdvice`), 공통 유틸리티 등.
* **`com.project.inventory.controller`**
  * 웹 요청 접수 계층 (`@Controller`).
  * 사용자의 HTTP 요청(URL)을 받아 유효성을 확인하고 적절한 서비스 호출 후 JSP 화면이나 데이터(JSON)를 반환.
* **`com.project.inventory.service`**
  * 핵심 비즈니스 로직 계층 (`@Service`).
  * 회원가입 승인 처리, 비밀번호 암호화, 재고 입출고 계산 등 실제 업무 규칙 수행 및 트랜잭션(`@Transactional`) 관리.
* **`com.project.inventory.mapper`**
  * 데이터베이스 접근 계층 (`@Mapper` 인터페이스).
  * MyBatis와 연동되어 실제 SQL XML 매퍼 파일의 쿼리를 호출하는 DAO 인터페이스 모음.
* **`com.project.inventory.domain`**
  * 데이터 모델 계층 (VO / DTO).
  * **VO (Value Object)**: DB 테이블(스키마)과 1:1로 매핑되어 쿼리 결과를 담는 불변(Read-Only) 성격의 데이터 객체.
  * **DTO (Data Transfer Object)**: 화면(JSP/AJAX)과 컨트롤러 간에 필요한 데이터(예: 비밀번호 확인, 약관 동의 등)만 주고받기 위한 통신 전송용 객체.
  * *프로젝트 적용 기준*: 초기 생산성을 위해 테이블 구조와 화면 데이터가 거의 동일한 기본 기능은 `VO`를 우선 공용 바구니로 활용하되, 보안상 민감 정보 제외가 필요하거나 화면 전용 입력값이 추가되는 기능은 `DTO`를 별도로 분리하여 데이터 무결성을 유지함.
---

### 2. 정적 설정 및 SQL 파일 (`src/main/resources`)
* **`config/`**
  * 외부 환경설정 파일 모음 (`db.properties`, `mybatis-config.xml` 등).
* **`mapper/`**
  * 실제 SQL 쿼리가 작성되는 MyBatis XML 파일 모음 (`*Mapper.xml`).

---

### 3. 웹 리소스 및 프론트엔드 (`src/main/webapp`)
* **`resources/` (정적 자원 - 외부 직접 접근 가능)**
  * `css/`: 화면 레이아웃 및 디자인 스타일시트.
  * `js/`: 프론트엔드 비동기 AJAX 통신, 폼 유효성 검사 스크립트.
  * `img/`: 파비콘, 로고 및 UI 아이콘 이미지.
* **`WEB-INF/` (보안 영역 - 브라우저 URL 직접 접근 절대 차단)**
  * `web.xml`: 톰캣이 웹 애플리케이션을 구동할 때 가장 먼저 읽는 배포 서술자 (인코딩 필터, DispatcherServlet 등록).
  * `spring/`: 스프링 프레임워크 설정 파일 저장소.
    * `root-context.xml`: DB 연결 풀(HikariCP), MyBatis, BCrypt 암호화 빈 설정.
    * `servlet-context.xml`: JSP 경로를 완성하는 ViewResolver, 정적 리소스 매핑 설정.
  * `views/`: 컨트롤러를 거쳐야만 노출되는 실제 화면 JSP 파일 모음.