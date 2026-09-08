# 재고관리 시스템

Spring MVC 기반으로 구현하는 재고관리 토이 프로젝트입니다.

재고의 등록, 조회, 수정 및 입출고 관리 기능을 구현하면서 전통적인 Spring MVC 웹 애플리케이션의 구조와 동작 방식을 학습하는 것을 목적으로 합니다.

> 현재 개발 중인 프로젝트입니다. 구현 진행 상황에 따라 기능과 문서가 계속 변경될 수 있습니다.

## 1. 프로젝트 개요

### 1.1 프로젝트명

- 한글명: 재고관리 시스템
- 영문명: `inventory-system`

### 1.2 개발 목적

- Spring MVC의 요청 처리 흐름 이해
- JSP, JavaScript, jQuery를 이용한 화면 구현
- AJAX를 이용한 비동기 통신 구현
- MyBatis를 이용한 데이터베이스 연동
- 회원가입과 로그인 처리 과정 이해
- 재고 및 입출고 데이터 관리 기능 구현
- Git과 GitHub를 이용한 버전 관리 및 문서화

## 2. 주요 기능

아래 기능은 프로젝트 진행에 따라 변경되거나 세분화될 수 있습니다.

### 2.1 회원 관리

- 회원가입
- 이메일 인증
- 로그인 및 로그아웃
- 회원정보 조회 및 수정

### 2.2 재고 관리

- 재고 등록
- 재고 목록 조회
- 재고 상세 조회
- 재고정보 수정
- 재고 삭제
- 재고 검색 및 필터링

### 2.3 입출고 관리

- 입고 등록 및 내역 조회
- 출고 등록 및 내역 조회
- 입출고에 따른 현재 재고 수량 반영

## 3. 개발 환경

| 구분 | 사용 기술 및 환경 |
| --- | --- |
| 운영체제 | Windows |
| IDE | Spring Tool Suite 4 (STS4) |
| Java | Java 17 |
| 빌드 도구 | Maven |
| 패키징 | WAR |
| WAS | Apache Tomcat 9.0.118 |
| 데이터베이스 | Oracle Database XE 21c (OracleXE213) |
| 버전 관리 | Git / GitHub |

## 4. 기술 스택

### 4.1 백엔드

- Spring Framework 5.3.39
- Spring MVC
- Spring JDBC
- MyBatis 3.5.15
- MyBatis-Spring 2.1.2
- Oracle JDBC Driver (`ojdbc11`)
- Apache Commons DBCP2
- Spring Security Crypto / BCrypt
- Jackson Databind
- Apache Commons FileUpload
- Apache Commons IO

### 4.2 프론트엔드

- JSP
- JSTL
- EL (Expression Language)
- HTML
- CSS
- JavaScript
- jQuery
- AJAX

### 4.3 데이터베이스

- Oracle Database XE 21c
- MyBatis Mapper XML
- SQL

## 5. 프로젝트 구성 및 개발 방식

- Spring Boot가 아닌 Spring Framework 기반의 전통적인 Spring MVC 웹 프로젝트입니다.
- Maven 기반의 WAR 파일로 패키징하여 Tomcat에 배포합니다.
- `web.xml`, `root-context.xml`, `servlet-context.xml` 등의 XML 설정 파일을 사용합니다.
- XML 기반 설정을 중심으로 하되 Spring 어노테이션 기반 설정도 함께 적용합니다.
- 데이터 접근 계층에는 JPA 대신 MyBatis를 사용합니다.
- 데이터베이스는 Oracle을 사용합니다.

## 6. 프로젝트 구조

프로젝트 진행에 따라 구조가 변경될 수 있습니다.

```text
inventory-system/
├── README.md
├── pom.xml
├── docs/
│   ├── requirements/
│   ├── specifications/
│   └── design/
└── src/
    └── main/
        ├── java/
        ├── resources/
        └── webapp/
            └── WEB-INF/
                ├── views/
                └── web.xml
```

## 7. 애플리케이션 처리 구조

기본적인 요청 처리 흐름은 다음과 같습니다.

```text
JSP 화면
  → Controller
  → Service
  → DAO 또는 Mapper
  → MyBatis
  → Oracle Database
```

처리 결과는 Controller를 통해 JSP 화면 또는 JSON 형식으로 반환합니다.

## 8. 문서 관리

프로젝트의 상세 문서는 `docs` 디렉터리에서 관리합니다.

| 디렉터리 | 내용 |
| --- | --- |
| `docs/requirements` | 요구사항 정의서 |
| `docs/specifications` | 기능 및 화면 명세서 |
| `docs/design` | 시스템 및 데이터베이스 설계서 |

문서가 추가되면 이 항목에 각 문서의 링크를 연결할 예정입니다.

## 9. 실행 방법

실행 환경과 설정이 확정되면 다음 내용을 추가할 예정입니다.

1. 프로젝트 복제 방법
2. Oracle 데이터베이스 및 사용자 설정
3. 테이블과 초기 데이터 생성
4. 데이터베이스 연결 정보 설정
5. Maven 의존성 업데이트
6. Tomcat 서버 등록 및 실행

## 10. 개발 진행 상황

- [ ] 요구사항 분석 및 정리
- [ ] 데이터베이스 설계
- [ ] 회원가입 구현
- [ ] 로그인 및 로그아웃 구현
- [ ] 재고 관리 구현
- [ ] 입출고 관리 구현
- [ ] 테스트 및 오류 처리
- [ ] 배포 및 실행 문서 작성

진행 상황은 실제 구현 상태에 맞게 체크하여 관리합니다.

## 11. 향후 보완 예정 사항

- 실제 패키지 및 디렉터리 구조 반영
- 데이터베이스 ERD와 테이블 정의서 연결
- 화면 구성 및 화면별 기능 명세 연결
- 설치 및 실행 방법 작성
- 주요 기능별 사용 화면 추가
- 예외 처리 및 유효성 검사 정책 정리

## 12. 라이선스

학습 목적으로 개발하는 개인 토이 프로젝트입니다.

별도의 라이선스를 적용할 경우 이 항목을 수정할 예정입니다.
