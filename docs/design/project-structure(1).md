# 프로젝트 디렉터리 구조 및 계층 설계

## 1. 문서 관리 위치

이 문서는 프로젝트의 패키지 구성, 디렉터리 구조 및 계층별 역할을 정리한 설계 문서이다.

| 구분 | 적용 내용 |
| --- | --- |
| 폴더 위치 | `docs/design` |
| 파일명 | `project-structure.md` |
| 전체 경로 | `docs/design/project-structure.md` |

## 2. 프로젝트 디렉터리 구조

다음 구조는 현재 프로젝트의 Spring MVC, JSP, MyBatis, Oracle 환경과 MyBatis Mapper 인터페이스 방식을 기준으로 한다.

```text
inventory-system/
├── README.md
├── pom.xml
├── docs/
│   ├── design/
│   │   └── project-structure.md
│   ├── specifications/
│   │   ├── login_analysis.md
│   │   ├── login_requirements_specification.md
│   │   ├── register_analysis.md
│   │   ├── requirement_analysis.md
│   │   └── 로그인_요구사항_분석서.md
│   └── study/
│       ├── spring_annotations_guide.md
│       └── spring_mvc_xml_guide.md
└── src/
    ├── main/
    │   ├── java/
    │   │   └── com/project/
    │   │       ├── controller/
    │   │       │   ├── AuthControl.java
    │   │       │   └── AuthRestControl.java
    │   │       ├── dto/
    │   │       │   └── MemberDTO.java
    │   │       ├── mapper/
    │   │       │   └── AuthDAO.java
    │   │       └── service/
    │   │           ├── MemberService.java
    │   │           └── MemberServiceImpl.java
    │   ├── resources/
    │   │   └── mapper/
    │   │       └── MemberMapper.xml
    │   └── webapp/
    │       ├── resources/
    │       │   ├── css/
    │       │   ├── img/
    │       │   └── js/
    │       ├── WEB-INF/
    │       │   ├── spring/
    │       │   │   ├── appServlet/
    │       │   │   │   └── servlet-context.xml
    │       │   │   └── root-context.xml
    │       │   ├── views/
    │       │   └── web.xml
    │       └── index.jsp
    └── test/
        ├── java/
        └── resources/
```

`target/`은 Maven 빌드 과정에서 자동으로 생성되는 디렉터리이므로 프로젝트 설계 구조에서 제외하며 Git에도 올리지 않는다.

## 3. 계층 구조 및 요청 처리 흐름

이 프로젝트에서는 **MyBatis Mapper 인터페이스 방식**을 사용한다. MyBatis가 Mapper 인터페이스의 구현 객체를 프록시로 자동 생성하므로 **Mapper 프록시 방식**이라고도 할 수 있다.

### 3.1 전체 처리 흐름

```text
JSP
  → Controller
  → Service 인터페이스
  → Service 구현 클래스
  → Mapper 인터페이스
  → Mapper XML
  → Oracle Database
```

현재 프로젝트의 실제 클래스명을 적용하면 다음과 같다.

```text
로그인 JSP
  → AuthControl 또는 AuthRestControl
  → MemberService
  → MemberServiceImpl
  → AuthDAO
  → MemberMapper.xml
  → Oracle Database
```

MyBatis가 `AuthDAO`의 구현 객체를 자동 생성하므로 `AuthDAOImpl`은 작성하지 않는다.

## 4. MyBatis Mapper 인터페이스 방식

### 4.1 `mapper` 패키지와 `AuthDAO` 이름

현재 프로젝트는 MyBatis Mapper 인터페이스를 `com.project.mapper` 패키지에 두면서 인터페이스 이름에는 `DAO` 접미사를 사용한다.

```text
com.project.mapper.AuthDAO
```

이 구성은 기술적으로 문제가 없으며, 패키지명과 클래스명이 반드시 같은 용어를 사용할 필요는 없다. 다만 일반적으로 다음 두 명명 방식 중 하나를 일관되게 사용한다.

| 방식 | 예시 | 강조하는 의미 |
| --- | --- | --- |
| DAO 방식 | `dao.MemberDAO` | 데이터 접근 계층의 역할 |
| Mapper 방식 | `mapper.MemberMapper` | MyBatis Mapper 인터페이스라는 구현 기술 |

현재는 기존 코드에 맞춰 `mapper/AuthDAO` 구조를 사용한다. 프로젝트 규모가 커진 뒤 혼동이 생긴다면 `dao/AuthDAO` 또는 `mapper/AuthMapper` 중 하나로 통일할 수 있다.

### 4.2 Mapper 인터페이스와 Mapper XML 연결

#### 4.2.1 Mapper 인터페이스

```java
@Mapper
public interface AuthDAO {

    MemberDTO selectMemberById(String userId);
}
```

#### 4.2.2 Mapper XML

```xml
<mapper namespace="com.project.mapper.AuthDAO">

    <select id="selectMemberById"
            parameterType="java.lang.String"
            resultType="com.project.dto.MemberDTO">
        SELECT USER_ID,
               USER_PW,
               USER_NAME
          FROM MEMBER
         WHERE USER_ID = #{userId}
    </select>

</mapper>
```

`parameterType="string"`도 MyBatis 기본 별칭이므로 사용할 수 있지만, 이 문서에서는 타입을 명확히 보여주기 위해 `java.lang.String`을 사용한다.

#### 4.2.3 연결 기준

| Mapper 인터페이스 | Mapper XML |
| --- | --- |
| 인터페이스 전체 경로 | `<mapper>`의 `namespace` |
| 메서드 이름 | SQL 태그의 `id` |
| 메서드 매개변수 | SQL 실행에 필요한 입력값 |
| 메서드 반환형 | `resultType` 또는 `resultMap`으로 변환할 결과 |

다음 값들이 서로 일치해야 한다.

```text
인터페이스 전체 경로: com.project.mapper.AuthDAO
Mapper XML namespace: com.project.mapper.AuthDAO

인터페이스 메서드명: selectMemberById
Mapper XML SQL id:   selectMemberById
```

메서드에 단순 타입 매개변수가 하나뿐이면 `#{userId}`처럼 이름으로 참조할 수 있다. 다만 컴파일러의 매개변수 이름 보존 설정에 의존하지 않으려면 `@Param`을 명시하는 편이 안전하다.

```java
MemberDTO selectMemberById(@Param("userId") String userId);
```

### 4.3 Mapper 인터페이스 등록 방법

Spring Boot가 아닌 Spring Framework 프로젝트이므로 Mapper 인터페이스를 검색하고 Spring Bean으로 등록하는 설정이 필요하다.

#### 4.3.1 XML 설정 방식

`root-context.xml`에 다음 설정을 등록할 수 있다.

```xml
<bean class="org.mybatis.spring.mapper.MapperScannerConfigurer">
    <property name="basePackage" value="com.project.mapper" />
</bean>
```

이 설정을 사용하면 `com.project.mapper` 패키지 아래의 Mapper 인터페이스가 Spring Bean으로 등록된다. 이 경우 각 인터페이스의 `@Mapper`는 필수가 아니다.

#### 4.3.2 어노테이션 설정 방식

Java 설정 클래스를 사용한다면 `@MapperScan`을 사용할 수 있다.

```java
@Configuration
@MapperScan("com.project.mapper")
public class MyBatisConfig {
}
```

현재 프로젝트는 XML 설정을 기본으로 하므로 실제 등록 방식은 `root-context.xml`을 기준으로 결정한다. `MapperScannerConfigurer`, `@MapperScan`, 개별 `@Mapper`를 불필요하게 중복 적용하지 않는다.

## 5. `domain` 패키지 적용 여부

`domain`은 회원, 상품, 재고처럼 업무 영역을 표현하는 객체를 모아 두는 패키지명이다. 반드시 사용해야 하는 패키지는 아니며, 현재처럼 DTO를 데이터 전달과 조회 결과 저장에 함께 사용한다면 별도로 만들지 않아도 된다.

### 5.1 현재 적용 기준

| 데이터 객체 | 권장 패키지 | 역할 |
| --- | --- | --- |
| `MemberDTO` | `dto` | 회원 데이터 전달 및 조회 결과 저장 |
| `ProductDTO` | `dto` | 상품 데이터 전달 및 조회 결과 저장 |
| `InventoryDTO` | `dto` | 재고 데이터 전달 및 조회 결과 저장 |
| `LoginDTO` | `dto` | 로그인 화면의 입력 데이터 전달 |

다음과 같은 필요가 실제로 생기면 `domain` 패키지 도입이나 DTO 세분화를 검토한다.

- DB 조회 객체와 화면 입력 객체를 분리해야 하는 경우
- 요청 DTO와 응답 DTO를 분리해야 하는 경우
- 여러 테이블의 데이터를 하나의 객체로 조합해야 하는 경우
- 객체에 업무 규칙을 포함해야 하는 경우

현재는 `dto` 패키지로 시작하고 분리 목적이 분명해졌을 때 구조를 확장한다.

## 6. Java 패키지별 역할

### 6.1 `controller`

- HTTP 요청을 받는다.
- 요청 파라미터를 확인한다.
- 필요한 Service를 호출한다.
- 일반 Controller는 JSP의 논리적 뷰 이름을 반환할 수 있다.
- `@ResponseBody` 메서드나 REST Controller는 JSON 등의 응답 데이터를 반환할 수 있다.
- 핵심 업무 로직은 Controller에 직접 작성하지 않는다.

현재 인증 기능은 화면 이동을 담당하는 `AuthControl`과 데이터 응답을 담당하는 `AuthRestControl`로 구분한다.

### 6.2 `service`

- 비즈니스 기능을 인터페이스로 정의한다.
- Service 구현 클래스에서 업무 규칙을 처리한다.
- 여러 Mapper 호출을 하나의 업무 단위로 묶는다.
- 필요한 경우 트랜잭션을 적용한다.

현재는 `MemberService`와 `MemberServiceImpl`을 같은 `service` 패키지에 둔다. 구현 클래스가 많아져 구분이 필요해지면 나중에 `service.impl` 패키지를 추가할 수 있다.

### 6.3 `mapper`

- MyBatis Mapper 인터페이스를 보관한다.
- 데이터베이스에서 수행할 기능을 메서드로 정의한다.
- MyBatis가 인터페이스의 구현 객체를 자동 생성한다.
- 실제 SQL은 `src/main/resources/mapper`의 Mapper XML에 작성한다.
- 별도의 Mapper 구현 클래스는 작성하지 않는다.

### 6.4 `dto`

- Controller, Service, Mapper 사이에서 데이터를 전달한다.
- 요청 파라미터 또는 데이터베이스 조회 결과를 저장한다.
- 초기에는 요청, 응답 및 조회 결과에 공통 DTO를 사용할 수 있다.

### 6.5 `common`

여러 기능에서 공통으로 사용하는 코드가 생겼을 때 추가한다.

| 하위 패키지 | 역할 |
| --- | --- |
| `exception` | 사용자 정의 예외와 전역 예외 처리 |
| `interceptor` | 로그인 여부와 권한 확인 등 요청 전후 처리 |
| `util` | 날짜, 문자열, 파일 등 공통 기능 |

공통 코드가 실제로 생기기 전에는 하위 패키지를 미리 모두 만들 필요가 없다.

### 6.6 `config`

- Java 기반 Spring 설정 클래스가 있을 때 사용한다.
- XML 설정만 사용하는 단계라면 만들지 않아도 된다.
- XML 설정 파일을 보관하는 `WEB-INF/spring`과는 역할이 다르다.

## 7. `resources` 디렉터리 역할

### 7.1 `mapper`

- MyBatis가 실행할 SQL을 XML로 작성한다.
- Mapper 인터페이스와 `namespace` 및 SQL `id`로 연결한다.
- 기능 또는 업무 영역 단위로 XML 파일을 분리한다.

### 7.2 `db.properties`

- Oracle JDBC 연결 정보를 관리할 때 사용할 수 있다.
- 실제 비밀번호가 포함된 파일은 공개 Git 저장소에 올리지 않는다.
- 저장소에는 예시 파일을 두고 실제 설정 파일을 `.gitignore`에 등록하는 방식을 사용할 수 있다.

### 7.3 `mybatis-config.xml`

- MyBatis 공통 설정이 필요할 때 사용한다.
- 별도 공통 설정이 없다면 반드시 만들어야 하는 파일은 아니다.

## 8. `webapp` 디렉터리 역할

### 8.1 `resources`

브라우저에서 직접 요청할 수 있는 정적 파일을 관리한다.

| 폴더 | 내용 |
| --- | --- |
| `css` | 스타일시트 |
| `js` | JavaScript, jQuery 및 AJAX 코드 |
| `img` | 이미지 파일 |

현재 폴더 유지를 위해 만든 `gitkeep.css`, `gitkeep.js`, `gitkeep.txt`는 Git에 빈 디렉터리를 포함시키기 위한 임시 파일이다. 실제 파일이 추가된 뒤에는 삭제해도 된다. 일반적으로는 확장자 없는 `.gitkeep`을 많이 사용하지만 필수 규칙은 아니다.

### 8.2 `WEB-INF`

`WEB-INF` 내부 파일은 브라우저 URL로 직접 접근할 수 없다.

| 경로 | 역할 |
| --- | --- |
| `WEB-INF/web.xml` | 웹 애플리케이션 배포 설정 |
| `WEB-INF/spring/root-context.xml` | DB 연결, MyBatis, Service 및 트랜잭션 등의 공통 설정 |
| `WEB-INF/spring/appServlet/servlet-context.xml` | Spring MVC, Controller 검색, ViewResolver 및 정적 자원 관련 설정 |
| `WEB-INF/views` | Controller를 통해 접근하는 JSP 화면 |

`servlet-context.xml`의 실제 경로는 `WEB-INF/spring/servlet-context.xml`이 아니라 `WEB-INF/spring/appServlet/servlet-context.xml`이다.

## 9. 로그인 처리 예시

```text
로그인 JSP
  → AuthControl 또는 AuthRestControl
  → MemberService
  → MemberServiceImpl
  → AuthDAO
  → MemberMapper.xml
  → Oracle Database
```

1. JSP에서 사용자 아이디와 비밀번호를 입력한다.
2. Controller가 로그인 요청을 받는다.
3. `MemberServiceImpl`이 로그인 업무 규칙을 수행한다.
4. `AuthDAO`의 회원 조회 메서드를 호출한다.
5. MyBatis가 `AuthDAO`와 연결된 `MemberMapper.xml`의 SQL을 실행한다.
6. 조회 결과를 `MemberDTO`로 변환한다.
7. `MemberServiceImpl`이 BCrypt로 입력 비밀번호와 저장된 비밀번호를 비교한다.
8. Controller가 로그인 결과에 따라 JSP 화면 또는 JSON 데이터를 응답한다.

## 10. 현재 프로젝트의 구조 결정

| 항목 | 적용 여부 | 적용 기준 |
| --- | --- | --- |
| `controller` | 사용 | HTTP 요청과 응답 처리 |
| `service` | 사용 | 비즈니스 기능의 정의와 구현 |
| `service.impl` | 현재 사용하지 않음 | 구현 클래스가 많아지면 분리 검토 |
| `mapper` | 사용 | MyBatis Mapper 인터페이스 보관 |
| Mapper 구현 클래스 | 사용하지 않음 | MyBatis가 프록시 구현 객체를 자동 생성 |
| `dto` | 사용 | 요청, 응답 및 조회 데이터 전달 |
| `resources/mapper` | 사용 | Mapper XML과 실제 SQL 저장 |
| `domain` | 현재 사용하지 않음 | DTO로 시작한 뒤 필요할 때 분리 |
| `common` | 필요할 때 사용 | 공통 기능이 생기면 추가 |
| `config` | 선택 | Java 설정 클래스를 작성할 때 추가 |

현재 구조를 한 문장으로 표현하면 다음과 같다.

> `mapper` 패키지에 MyBatis Mapper 인터페이스를 두고, `resources/mapper`의 Mapper XML과 연결하는 구조

이 구조는 **MyBatis Mapper 인터페이스 방식**이며, MyBatis가 인터페이스의 구현 객체를 자동 생성한다는 점에서는 **Mapper 프록시 방식**이라고도 한다.
