# 프로젝트 디렉터리 구조 및 계층 설계

## 1. 문서 관리 위치

이 문서는 프로젝트의 패키지 구성, 디렉터리 구조, 계층별 역할을 정리한 설계 문서이다.

| 구분 | 권장 이름 |
| --- | --- |
| 폴더 위치 | docs/design |
| 파일명 | project-structure.md |
| 전체 경로 | docs/design/project-structure.md |

## 2. 프로젝트 디렉터리 구조

다음 구조는 Spring MVC, JSP, MyBatis, Oracle 환경과 Mapper 인터페이스 방식을 기준으로 한다.

```text
inventory-system/
├── README.md
├── pom.xml
├── docs/
│   ├── requirements/
│   │   ├── login-requirements.md
│   │   └── signup-requirements.md
│   ├── specifications/
│   └── design/
│       └── project-structure.md
│
└── src/
    └── main/
        ├── java/
        │   └── com/project/inventory/
        │       ├── controller/
        │       ├── service/
        │       │   └── impl/
        │       ├── dao/
        │       ├── dto/
        │       ├── common/
        │       │   ├── exception/
        │       │   ├── interceptor/
        │       │   └── util/
        │       └── config/
        │
        ├── resources/
        │   ├── mapper/
        │   │   ├── MemberMapper.xml
        │   │   ├── ProductMapper.xml
        │   │   └── InventoryMapper.xml
        │   ├── db.properties
        │   └── mybatis-config.xml
        │
        └── webapp/
            ├── resources/
            │   ├── css/
            │   ├── js/
            │   └── images/
            │
            └── WEB-INF/
                ├── spring/
                │   ├── root-context.xml
                │   └── servlet-context.xml
                ├── views/
                │   ├── member/
                │   ├── inventory/
                │   └── common/
                └── web.xml
```

## 3. 계층 구조 및 요청 처리 흐름

이 프로젝트에서는 **MyBatis Mapper 인터페이스 방식**을 사용한다.

MyBatis가 DAO 인터페이스의 구현 객체를 자동으로 생성한다는 점에서는 **Mapper 프록시 방식**이라고도 설명할 수 있다.

### 3.1 전체 처리 흐름

```text
JSP
  → Controller
  → Service
  → ServiceImpl
  → DAO 인터페이스
  → Mapper XML
  → Oracle Database
```

이 구조에서는 DAO 구현 클래스를 직접 작성하지 않는다.

```text
MemberDAO.java       사용
MemberDAOImpl.java   사용하지 않음
MemberMapper.xml     사용
```

## 4. MyBatis Mapper 인터페이스 방식

### 4.1 dao라는 패키지명을 사용하는 이유

Mapper 인터페이스를 반드시 mapper 패키지에 넣어야 하는 것은 아니다.

이 프로젝트에서는 인터페이스가 데이터 접근 객체의 역할을 담당하므로 dao 패키지에 보관하고 DAO라는 이름을 사용한다.

```text
com.project.inventory.dao.MemberDAO
```

다음처럼 mapper라는 이름을 사용하는 프로젝트도 있다.

```text
com.project.inventory.mapper.MemberMapper
```

두 구조는 이름만 다를 뿐, MyBatis가 인터페이스의 구현 객체를 자동 생성한다는 동작 방식은 같다.

| 패키지와 인터페이스 이름 | 의미 |
| --- | --- |
| dao / MemberDAO | 데이터 접근 계층이라는 역할을 강조 |
| mapper / MemberMapper | MyBatis Mapper 인터페이스라는 구현 기술을 강조 |

현재 프로젝트에서는 기존 학습 방식에 맞춰 dao / MemberDAO 구조를 사용한다.

### 4.2 DAO 인터페이스와 Mapper XML 연결

#### 4.2.1 DAO 인터페이스

```java
@Mapper
public interface MemberDAO {

    MemberDTO selectMemberById(String userId);
}
```

MyBatis는 MemberDAO의 구현 클래스를 자동으로 생성한다. 따라서 개발자가 MemberDAOImpl을 작성하지 않아도 된다.

#### 4.2.2 Mapper XML

```xml
<mapper namespace="com.project.inventory.dao.MemberDAO">

    <select id="selectMemberById"
            parameterType="string"
            resultType="com.project.inventory.dto.MemberDTO">
        SELECT USER_ID,
               USER_PW,
               USER_NAME
          FROM MEMBER
         WHERE USER_ID = #{userId}
    </select>

</mapper>
```

#### 4.2.3 연결 기준

| DAO 인터페이스 | Mapper XML |
| --- | --- |
| 인터페이스 전체 경로 | mapper의 namespace |
| 메서드 이름 | SQL 태그의 id |
| 메서드 매개변수 | SQL 실행에 필요한 입력값 |
| 메서드 반환형 | resultType 또는 resultMap으로 변환할 결과 |

namespace와 인터페이스 전체 경로가 일치하고, SQL id와 메서드 이름이 일치해야 한다.

```text
DAO 인터페이스 전체 경로
com.project.inventory.dao.MemberDAO

Mapper XML namespace
com.project.inventory.dao.MemberDAO

DAO 메서드 이름
selectMemberById

Mapper XML SQL id
selectMemberById
```

### 4.3 Mapper 인터페이스 등록 방법

Spring Boot가 아닌 Spring Framework 프로젝트이므로 Mapper 인터페이스를 검색하고 Spring Bean으로 등록하는 설정이 필요하다.

#### 4.3.1 XML 설정 방식

root-context.xml 등에 MapperScannerConfigurer를 등록할 수 있다.

```xml
<bean class="org.mybatis.spring.mapper.MapperScannerConfigurer">
    <property name="basePackage"
              value="com.project.inventory.dao" />
</bean>
```

이 설정은 dao 패키지 아래의 Mapper 인터페이스를 검색하여 Spring Bean으로 등록한다.

#### 4.3.2 어노테이션 설정 방식

Java 설정 클래스를 사용한다면 @MapperScan을 사용할 수도 있다.

```java
@Configuration
@MapperScan("com.project.inventory.dao")
public class MyBatisConfig {
}
```

현재 프로젝트에서는 XML 기반 설정을 기본으로 학습하고 있으므로 실제 설정 방식은 root-context.xml 구성과 함께 결정한다.

## 5. domain 패키지 적용 여부

domain은 회원, 상품, 재고처럼 업무 영역을 나타내는 객체를 모아 두는 패키지명이다.

그러나 반드시 사용해야 하는 패키지는 아니다. DTO를 이미 데이터 전달 및 조회 결과 저장에 사용한다면 domain 패키지를 별도로 만들지 않아도 된다.

### 5.1 현재 적용 기준

| 데이터 객체 | 권장 패키지 | 역할 |
| --- | --- | --- |
| MemberDTO | dto | 회원 데이터 전달 및 조회 결과 저장 |
| ProductDTO | dto | 상품 데이터 전달 및 조회 결과 저장 |
| InventoryDTO | dto | 재고 데이터 전달 및 조회 결과 저장 |
| LoginDTO | dto | 로그인 화면 입력 데이터 전달 |

다음과 같은 필요가 실제로 생기면 domain 또는 더 세분화된 DTO 구조를 검토한다.

- DB 조회 객체와 화면 입력 객체를 분리해야 하는 경우
- 요청 DTO와 응답 DTO를 분리해야 하는 경우
- 여러 테이블의 데이터를 하나의 객체로 조합해야 하는 경우
- 객체 자체에 업무 규칙을 포함해야 하는 경우

현재는 dto 패키지로 시작하고, 분리 목적이 분명해졌을 때 구조를 확장한다.

## 6. Java 패키지별 역할

### 6.1 controller

- HTTP 요청을 받는다.
- 요청 파라미터를 확인한다.
- 필요한 Service를 호출한다.
- JSP의 논리적 뷰 이름 또는 JSON 데이터를 반환한다.
- 핵심 업무 로직은 Controller에 직접 작성하지 않는다.

### 6.2 service

- 비즈니스 기능을 인터페이스로 정의한다.
- Controller와 비즈니스 구현체 사이의 결합을 줄인다.

대표 인터페이스는 MemberService, InventoryService 등이다.

### 6.3 service.impl

- Service 인터페이스를 구현한다.
- 회원가입, 비밀번호 암호화, 로그인 검증, 재고 수량 계산 등의 업무 규칙을 처리한다.
- 여러 DAO 호출을 하나의 업무 단위로 묶는다.
- 필요한 경우 트랜잭션을 적용한다.

대표 클래스는 MemberServiceImpl, InventoryServiceImpl 등이다.

### 6.4 dao

- MyBatis Mapper 인터페이스를 보관한다.
- 데이터베이스에서 수행할 기능을 메서드로 정의한다.
- MyBatis가 인터페이스의 구현 객체를 자동으로 생성한다.
- 실제 SQL은 resources/mapper의 Mapper XML에 작성한다.
- 별도의 dao.impl 패키지와 DAOImpl 클래스는 사용하지 않는다.

대표 인터페이스는 MemberDAO, ProductDAO, InventoryDAO 등이다.

### 6.5 dto

- Controller, Service, DAO 사이에서 데이터를 전달한다.
- 요청 파라미터 또는 데이터베이스 조회 결과를 저장한다.
- 초기에는 DTO를 공통 데이터 객체로 사용할 수 있다.

### 6.6 common

여러 기능에서 공통으로 사용하는 코드를 관리한다.

| 하위 패키지 | 역할 |
| --- | --- |
| exception | 사용자 정의 예외와 전역 예외 처리 |
| interceptor | 로그인 여부와 권한 확인 등 요청 전후 처리 |
| util | 날짜, 문자열, 파일 등 공통 기능 |

공통 코드가 실제로 생기기 전에는 하위 패키지를 미리 모두 만들 필요는 없다.

### 6.7 config

- Java 기반 Spring 설정 클래스가 있을 때 사용한다.
- XML 설정만 사용하는 단계라면 만들지 않아도 된다.
- XML 설정 파일을 보관하는 WEB-INF/spring과는 역할이 다르다.

## 7. resources 디렉터리 역할

### 7.1 mapper

- MyBatis가 실행할 실제 SQL문을 XML로 작성한다.
- DAO 인터페이스와 namespace 및 id로 연결된다.
- 기능 또는 테이블 단위로 파일을 분리한다.

### 7.2 db.properties

- Oracle JDBC 연결 정보를 관리한다.
- 실제 비밀번호가 포함된 파일은 공개 Git 저장소에 올리지 않도록 주의한다.

### 7.3 mybatis-config.xml

- MyBatis 공통 설정이 필요할 때 사용한다.
- 별도 설정이 없다면 반드시 만들어야 하는 파일은 아니다.

## 8. webapp 디렉터리 역할

### 8.1 resources

브라우저에서 직접 요청할 수 있는 정적 파일을 관리한다.

| 폴더 | 내용 |
| --- | --- |
| css | 스타일시트 |
| js | JavaScript, jQuery, AJAX 코드 |
| images | 이미지 파일 |

### 8.2 WEB-INF

WEB-INF 내부 파일은 브라우저 URL로 직접 접근할 수 없다.

| 경로 | 역할 |
| --- | --- |
| WEB-INF/web.xml | 웹 애플리케이션 배포 설정 |
| WEB-INF/spring/root-context.xml | DB 연결, MyBatis, Service 관련 공통 설정 |
| WEB-INF/spring/servlet-context.xml | Spring MVC, ViewResolver, 정적 자원 관련 설정 |
| WEB-INF/views | Controller를 통해 반환되는 JSP 화면 |

## 9. 로그인 처리 예시

```text
login.jsp
  → LoginController
  → MemberService
  → MemberServiceImpl
  → MemberDAO
  → MemberMapper.xml
  → Oracle Database
```

1. JSP에서 사용자 아이디와 비밀번호를 입력한다.
2. Controller가 로그인 요청을 받는다.
3. ServiceImpl이 로그인 업무 규칙을 수행한다.
4. MemberDAO의 회원 조회 메서드를 호출한다.
5. MyBatis가 MemberDAO와 연결된 Mapper XML의 SQL을 실행한다.
6. 조회 결과가 MemberDTO로 변환된다.
7. ServiceImpl이 BCrypt로 입력 비밀번호와 저장된 비밀번호를 비교한다.
8. Controller가 로그인 결과에 따라 화면 또는 JSON 응답을 반환한다.

## 10. 현재 프로젝트의 구조 결정

| 항목 | 적용 여부 | 적용 기준 |
| --- | --- | --- |
| controller | 사용 | HTTP 요청 및 응답 처리 |
| service | 사용 | 비즈니스 기능 정의 |
| service.impl | 사용 | 비즈니스 기능 구현 |
| dao | 사용 | MyBatis Mapper 인터페이스 보관 |
| dao.impl | 사용하지 않음 | MyBatis가 DAO 구현 객체를 자동 생성 |
| dto | 사용 | 요청, 응답 및 조회 데이터 전달 |
| resources/mapper | 사용 | Mapper XML과 실제 SQL 저장 |
| domain | 현재 사용하지 않음 | dto로 시작한 뒤 필요할 때 분리 |
| common | 필요할 때 사용 | 공통 기능이 생기면 추가 |
| config | 선택 | Java 설정 클래스를 작성할 때 추가 |

현재 구조를 한 문장으로 표현하면 다음과 같다.

> dao 패키지에 MyBatis Mapper 인터페이스를 두고, resources/mapper의 Mapper XML과 연결하는 구조

이 구조는 **MyBatis Mapper 인터페이스 방식**이며, 구현 객체가 자동 생성된다는 점에서는 **Mapper 프록시 방식**이라고도 한다.
