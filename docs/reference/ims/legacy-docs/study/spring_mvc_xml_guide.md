# Spring MVC & XML 완벽 정복 가이드

Spring Framework(레거시 Spring MVC 및 유지보수 환경)에서 핵심적인 역할을 하는 **XML의 기초 문법**부터 Spring 웹 애플리케이션의 4대 핵심 설정 파일(**`pom.xml`**, **`web.xml`**, **`root-context.xml`**, **`servlet-context.xml`**)의 구조, 역할, 실제 작성 예시 및 구동 흐름까지 한 번에 정리한 문서입니다.

---

## Part 1. XML 기본 개념 및 문법

### 1. XML이란? (정의)
- **XML (eXtensible Markup Language)**: '확장 가능한 마크업 언어'라는 뜻으로, 데이터를 저장하고 전송(전달)하기 위해 만들어진 텍스트 기반 형식입니다.
- HTML이 데이터를 "어떻게 화면에 보여줄 것인가(표현/UI)"에 집중한다면, XML은 **"데이터가 무엇을 의미하는가(구조와 의미)"**를 기술하는 데 집중합니다.
- HTML처럼 미리 정해진 태그(`<div>`, `<p>`, `<table>` 등)가 없으며, 사용자가 목적에 맞게 태그 이름(`<bean>`, `<property>`, `<dependency>` 등)을 직접 정의하여 사용합니다.

---

### 2. XML의 핵심 개념

1. **태그 기반의 트리(Tree) 계층 구조**
   - 하나의 최상위 **루트(Root) 엘리먼트** 아래에 여러 부모-자식 관계를 가진 노드들이 계층형으로 뻗어나갑니다.
2. **엄격한 문법 규칙**
   - 모든 시작 태그는 반드시 닫는 태그가 있어야 합니다 (`<name>...</name>` 또는 빈 태그 `<name/>`).
   - 대소문자를 엄격히 구분합니다 (`<Bean>`과 `<bean>`은 다름).
   - 속성 값은 반드시 따옴표(`"` 또는 `'`)로 감싸야 합니다 (`id="userService"`).
3. **네임스페이스(Namespace)와 스키마(Schema - XSD / DTD)**
   - 여러 출처의 태그 이름이 충돌하지 않도록 네임스페이스(`xmlns`)를 사용합니다.
   - Spring XML에서는 상단에 XML Schema(`xmlns:xsi`, `xsi:schemaLocation`)를 선언하여 태그의 유효성을 검증하고, IDE(IntelliJ, Eclipse)에서 자동 완성을 지원받습니다.

---

### 3. XML 기본 문법 및 사용법

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!-- 
  1. XML 프롤로그(선언부): XML 버전과 인코딩 정의 (반드시 파일 최상단 위치)
-->

<!-- 2. 루트 엘리먼트 (문서 전체에서 단 하나만 존재) -->
<company>

    <!-- 3. 자식 엘리먼트 및 속성(Attribute) -->
    <!-- 속성은 태그 안에 key="value" 형태로 작성 -->
    <employee id="emp-101" department="Backend">
        <!-- 4. 태그 내 텍스트 데이터 -->
        <name>홍길동</name>
        <position>선임 연구원</position>
        <salary currency="KRW">60000000</salary>
        
        <!-- 5. 닫는 태그 단축 문법 (Self-closing tag) -->
        <certifications verified="true"/>

        <!-- 6. CDATA 섹션: 특수문자(<, >, &, ", ')가 태그로 오인되지 않게 순수 텍스트로 보존 -->
        <query>
            <![CDATA[
                SELECT * FROM board WHERE view_count > 100 AND status = 'ACTIVE';
            ]]>
        </query>
    </employee>

</company>
```

---

## Part 2. Spring MVC 핵심 XML 설정 파일 4종 완벽 분석

스프링 프레임워크 프로젝트가 구동될 때 각 XML 설정 파일은 서로 다른 계층과 생명주기를 담당합니다.

```
[프로젝트 빌드 단계]
pom.xml (Maven 라이브러리 의존성 및 빌드 플러그인 정의)
   │
   ▼
[웹 컨테이너(Tomcat) 구동 시작]
web.xml (배포 서술자 - Deployment Descriptor)
   │
   ├─ 1) ContextLoaderListener 구동
   │     └─ root-context.xml 로딩 (Root WebApplicationContext 생성: Service, DAO, DB 풀)
   │
   └─ 2) DispatcherServlet 구동
         └─ servlet-context.xml 로딩 (Servlet WebApplicationContext 생성: Controller, ViewResolver)
```

---

### 1. `pom.xml` (Maven 프로젝트 객체 모델)

#### 역할
- 프로젝트의 라이브러리(Jar) 의존성(Dependencies), Java 컴파일러 버전, 빌드 패키징(WAR) 방식 등을 선언하는 파일입니다.
- 필요한 라이브러리를 태그로 명시하면 Maven Central Repository에서 자동으로 다운로드 및 관리해 줍니다.

#### 실제 작성 예시 (`pom.xml`)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
                             http://maven.apache.org/xsd/maven-4.0.0.xsd">
    
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.example</groupId>
    <artifactId>spring-mvc-board</artifactId>
    <version>1.0.0-BUILD-SNAPSHOT</version>
    <packaging>war</packaging>

    <!-- 버전 관리 변수 정의 -->
    <properties>
        <java-version>17</java-version>
        <org.springframework-version>5.3.30</org.springframework-version>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <!-- 1. Spring MVC 핵심 모듈 -->
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-webmvc</artifactId>
            <version>${org.springframework-version}</version>
        </dependency>

        <!-- 2. Spring JDBC & Transaction (DB 연동) -->
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-jdbc</artifactId>
            <version>${org.springframework-version}</version>
        </dependency>

        <!-- 3. HikariCP (커넥션 풀) -->
        <dependency>
            <groupId>com.zaxxer</groupId>
            <artifactId>HikariCP</artifactId>
            <version>5.1.0</version>
        </dependency>

        <!-- 4. MyBatis & Spring 연동 모듈 -->
        <dependency>
            <groupId>org.mybatis</groupId>
            <artifactId>mybatis</artifactId>
            <version>3.5.13</version>
        </dependency>
        <dependency>
            <groupId>org.mybatis</groupId>
            <artifactId>mybatis-spring</artifactId>
            <version>2.1.1</version>
        </dependency>

        <!-- 5. DB 드라이버 (예: MySQL) -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <version>8.2.0</version>
        </dependency>

        <!-- 6. JSON 직렬화/역직렬화 (Jackson) -->
        <dependency>
            <groupId>com.fasterxml.jackson.core</groupId>
            <artifactId>jackson-databind</artifactId>
            <version>2.15.2</version>
        </dependency>

        <!-- 7. 서블릿 & JSP API (런타임에는 톰캣이 제공하므로 scope=provided) -->
        <dependency>
            <groupId>javax.servlet</groupId>
            <artifactId>javax.servlet-api</artifactId>
            <version>4.0.1</version>
            <scope>provided</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <!-- 자바 컴파일러 플러그인 -->
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.11.0</version>
                <configuration>
                    <source>${java-version}</source>
                    <target>${java-version}</target>
                    <encoding>UTF-8</encoding>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

---

### 2. `web.xml` (배포 서술자 - Deployment Descriptor)

#### 역할
- 웹 컨테이너(Tomcat)가 시작될 때 가장 먼저 읽는 설정 파일로, `src/main/webapp/WEB-INF/web.xml`에 위치합니다.
- 스프링의 진입점인 `DispatcherServlet`과 공통 비즈니스 로직을 담는 `ContextLoaderListener`를 등록하고 URL 요청 매핑 및 한글 인코딩 필터를 설정합니다.

#### 실제 작성 예시 (`web.xml`)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<web-app xmlns="http://xmlns.jcp.org/xml/ns/javaee"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://xmlns.jcp.org/xml/ns/javaee 
                             http://xmlns.jcp.org/xml/ns/javaee/web-app_4_0.xsd"
         version="4.0">

    <!-- 1. 루트 컨텍스트(root-context.xml) 파일 위치 지정 -->
    <context-param>
        <param-name>contextConfigLocation</param-name>
        <param-value>/WEB-INF/spring/root-context.xml</param-value>
    </context-param>

    <!-- 2. ContextLoaderListener 등록: 톰캣 기동 시 Root WebApplicationContext(부모)를 로드 -->
    <listener>
        <listener-class>org.springframework.web.context.ContextLoaderListener</listener-class>
    </listener>

    <!-- 3. DispatcherServlet 등록: 클라이언트 요청을 받아 컨트롤러로 분기하는 핵심 서블릿 -->
    <servlet>
        <servlet-name>appServlet</servlet-name>
        <servlet-class>org.springframework.web.servlet.DispatcherServlet</servlet-class>
        <!-- 서블릿 컨텍스트(servlet-context.xml) 설정 위치 지정 -->
        <init-param>
            <param-name>contextConfigLocation</param-name>
            <param-value>/WEB-INF/spring/appServlet/servlet-context.xml</param-value>
        </init-param>
        <load-on-startup>1</load-on-startup> <!-- 서버 구동 시 즉시 인스턴스화 -->
    </servlet>

    <!-- 4. DispatcherServlet URL 매핑: '/'는 정적 리소스를 포함한 모든 요청을 수신 -->
    <servlet-mapping>
        <servlet-name>appServlet</servlet-name>
        <url-pattern>/</url-pattern>
    </servlet-mapping>

    <!-- 5. 한글 인코딩 필터 (POST 요청 한글 깨짐 방지) -->
    <filter>
        <filter-name>encodingFilter</filter-name>
        <filter-class>org.springframework.web.filter.CharacterEncodingFilter</filter-class>
        <init-param>
            <param-name>encoding</param-name>
            <param-value>UTF-8</param-value>
        </init-param>
        <init-param>
            <param-name>forceEncoding</param-name>
            <param-value>true</param-value>
        </init-param>
    </filter>
    <filter-mapping>
        <filter-name>encodingFilter</filter-name>
        <url-pattern>/*</url-pattern>
    </filter-mapping>

</web-app>
```

---

### 3. `root-context.xml` (부모 컨테이너 - Root WebApplicationContext)

#### 역할
- 웹 계층(View, Controller)과 상관없는 **전역 인프라 빈(DataSource, 트랜잭션 매니저, MyBatis SqlSessionFactory, Service, Repository)**을 등록합니다.
- 여러 서블릿이 공유할 수 있는 백엔드 비즈니스/데이터 계층의 객체들을 관리합니다.

#### 실제 작성 예시 (`root-context.xml`)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
       xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
       xmlns:context="http://www.springframework.org/schema/context"
       xmlns:tx="http://www.springframework.org/schema/tx"
       xmlns:mybatis-spring="http://mybatis.org/schema/mybatis-spring"
       xsi:schemaLocation="http://www.springframework.org/schema/beans 
                           http://www.springframework.org/schema/beans/spring-beans.xsd
                           http://www.springframework.org/schema/context 
                           http://www.springframework.org/schema/context/spring-context.xsd
                           http://www.springframework.org/schema/tx 
                           http://www.springframework.org/schema/tx/spring-tx.xsd
                           http://mybatis.org/schema/mybatis-spring 
                           http://mybatis.org/schema/mybatis-spring.xsd">

    <!-- 1. 비즈니스 계층 컴포넌트 스캔 (@Service, @Repository 빈 등록) -->
    <!-- Controller는 servlet-context에서 스캔하므로 여기서는 제외(exclude) 처리 권장 -->
    <context:component-scan base-package="com.example.board">
        <context:exclude-filter type="annotation" expression="org.springframework.stereotype.Controller"/>
        <context:exclude-filter type="annotation" expression="org.springframework.web.bind.annotation.RestController"/>
    </context:component-scan>

    <!-- 2. HikariCP 커넥션 풀 설정 (DataSource) -->
    <bean id="hikariConfig" class="com.zaxxer.hikari.HikariConfig">
        <property name="driverClassName" value="com.mysql.cj.jdbc.Driver"/>
        <property name="jdbcUrl" value="jdbc:mysql://localhost:3306/board_db?serverTimezone=UTC&amp;useUnicode=true&amp;characterEncoding=utf8"/>
        <property name="username" value="root"/>
        <property name="password" value="${DB_PASSWORD}"/>
        <property name="maximumPoolSize" value="10"/>
    </bean>

    <bean id="dataSource" class="com.zaxxer.hikari.HikariDataSource" destroy-method="close">
        <constructor-arg ref="hikariConfig"/>
    </bean>

    <!-- 3. MyBatis SqlSessionFactoryBean 설정 -->
    <bean id="sqlSessionFactory" class="org.mybatis.spring.SqlSessionFactoryBean">
        <property name="dataSource" ref="dataSource"/>
        <!-- MyBatis 매퍼 XML 파일 위치 지정 -->
        <property name="mapperLocations" value="classpath:/mappers/**/*.xml"/>
        <!-- DTO 별칭 패키지 -->
        <property name="typeAliasesPackage" value="com.example.board.dto"/>
    </bean>

    <!-- 4. MyBatis 매퍼 인터페이스 자동 스캔 (@Mapper) -->
    <mybatis-spring:scan base-package="com.example.board.mapper"/>

    <!-- 5. 트랜잭션 관리자 및 @Transactional 어노테이션 활성화 -->
    <bean id="transactionManager" class="org.springframework.jdbc.datasource.DataSourceTransactionManager">
        <property name="dataSource" ref="dataSource"/>
    </bean>
    <tx:annotation-driven transaction-manager="transactionManager"/>

</beans>
```

---

### 4. `servlet-context.xml` (자식 컨테이너 - Servlet WebApplicationContext)

#### 역할
- 웹 브라우저의 요청을 직접 처리하는 **웹 표현 계층(Controller, ViewResolver, 정적 리소스 핸들러, 인터셉터)**에 관한 빈만 등록합니다.
- 부모 컨테이너(`root-context.xml`)에 등록된 Service나 DAO 빈을 참조할 수 있지만, 반대로 `root-context.xml`은 `servlet-context.xml`의 빈을 참조할 수 없습니다.

#### 실제 작성 예시 (`servlet-context.xml`)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<beans:beans xmlns="http://www.springframework.org/schema/mvc"
             xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
             xmlns:beans="http://www.springframework.org/schema/beans"
             xmlns:context="http://www.springframework.org/schema/context"
             xsi:schemaLocation="http://www.springframework.org/schema/mvc 
                                 http://www.springframework.org/schema/mvc/spring-mvc.xsd
                                 http://www.springframework.org/schema/beans 
                                 http://www.springframework.org/schema/beans/spring-beans.xsd
                                 http://www.springframework.org/schema/context 
                                 http://www.springframework.org/schema/context/spring-context.xsd">

    <!-- 1. Spring MVC 핵심 어노테이션(@Controller, @RequestMapping, @RequestBody 등) 활성화 -->
    <annotation-driven />

    <!-- 2. 정적 리소스(CSS, JS, 이미지 등) 경로 매핑 -->
    <!-- DispatcherServlet이 '/'를 잡더라도 이 경로 아래의 정적 자원은 서블릿을 타지 않고 바로 서비스 -->
    <resources mapping="/resources/**" location="/resources/" />

    <!-- 3. ViewResolver: 컨트롤러가 반환한 문자열("board/list") 앞뒤로 접두사/접미사를 붙여 JSP 경로 완성 -->
    <!-- 예: "board/list" -> "/WEB-INF/views/board/list.jsp" -->
    <beans:bean class="org.springframework.web.servlet.view.InternalResourceViewResolver">
        <beans:property name="prefix" value="/WEB-INF/views/" />
        <beans:property name="suffix" value=".jsp" />
    </beans:bean>

    <!-- 4. 웹 계층 컴포넌트 스캔 (@Controller, @RestController만 골라서 등록) -->
    <context:component-scan base-package="com.example.board" use-default-filters="false">
        <context:include-filter type="annotation" expression="org.springframework.stereotype.Controller"/>
        <context:include-filter type="annotation" expression="org.springframework.web.bind.annotation.RestController"/>
    </context:component-scan>

    <!-- 5. 파일 업로드용 MultipartResolver (필요 시 주석 해제) -->
    <!--
    <beans:bean id="multipartResolver" class="org.springframework.web.multipart.commons.CommonsMultipartResolver">
        <beans:property name="maxUploadSize" value="10485760" /> 10MB
        <beans:property name="defaultEncoding" value="UTF-8" />
    </beans:bean>
    -->

</beans:beans>
```

---

## Part 3. 부모 컨테이너와 자식 컨테이너의 계층 관계

Spring MVC의 가장 중요한 개념 중 하나는 **컨테이너 계층 구조(Context Hierarchy)**입니다.

```
┌─────────────────────────────────────────────────────────────┐
│  Root WebApplicationContext (root-context.xml) - 부모       │
│  - @Service, @Repository, DataSource, Transaction, MyBatis │
└──────────────────────────────┬──────────────────────────────┘
                               ▲
                               │ 참조(주입) 가능 (단방향)
┌──────────────────────────────┴──────────────────────────────┐
│  Servlet WebApplicationContext (servlet-context.xml) - 자식 │
│  - @Controller, ViewResolver, RequestMappingHandlerMapping  │
└─────────────────────────────────────────────────────────────┘
```

- **부모(Root)**: 웹 기술에 종속되지 않은 비즈니스 로직과 데이터 접근 객체를 관리합니다.
- **자식(Servlet)**: 오직 웹 요청 접수 및 응답 렌더링에 필요한 객체들만 관리합니다.
- **자식 컨테이너는 부모 컨테이너의 빈을 주입받아 사용**할 수 있습니다(Controller가 Service를 주입받을 수 있는 이유).
- 반대로 부모 컨테이너는 자식 컨테이너의 빈을 볼 수 없으며, 서로 다른 서블릿 컨텍스트 간에도 빈 공유가 불가능합니다.