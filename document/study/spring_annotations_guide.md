# Spring & Spring Boot 핵심 어노테이션 총정리 및 실무 가이드

스프링 프레임워크 및 스프링 부트에서 자주 사용하는 핵심 어노테이션 요약, 계층형 아키텍처 흐름, 실무 권장 패턴 및 트러블슈팅 가이드입니다.

---

## 1. 스프링 대표 어노테이션 분류

### 1.1 컴포넌트 스캔 (Bean 자동 등록)
스프링 컨테이너가 `@ComponentScan`을 통해 클래스를 탐색하고 IoC 컨테이너에 빈(Bean)으로 자동 등록합니다.

| 어노테이션 | 설명 및 특징 |
| :--- | :--- |
| `@Component` | 가장 기본적인 빈 등록 어노테이션. 하위 스테레오타입 어노테이션의 부모 역할을 수행합니다. |
| `@Controller` | Spring MVC에서 웹 요청을 처리하고 View(HTML/JSP/Thymeleaf) 경로 또는 템플릿 이름을 반환합니다. |
| `@RestController` | `@Controller` + `@ResponseBody`의 결합형. RESTful 웹 서비스에서 JSON/XML 데이터를 직접 반환할 때 사용합니다. |
| `@Service` | 비즈니스 로직(트랜잭션 단위, 도메인 규칙 검증 등)을 수행하는 서비스 계층임을 명시합니다. |
| `@Repository` | 데이터 접근(DAO 계층) 컴포넌트. 단순 빈 등록 외에도 DB 예외(`SQLException` 등)를 스프링 표준 추상화 예외(`DataAccessException`)로 자동 변환합니다. |
| `@Mapper` | (MyBatis 전용) 매퍼 인터페이스를 등록하여 `mapper.xml`의 SQL과 메서드를 1:1로 매핑 및 프록시 객체 생성. |

> 💡 **보완 팁**: Spring Data JPA를 사용할 경우 `@Repository`를 생략해도 `JpaRepository` 상속 시 기본 구현체(`SimpleJpaRepository`)가 자동 등록됩니다.

---

### 1.2 수동 빈 등록 및 환경 설정
외부 라이브러리 객체를 빈으로 등록하거나 설정 파일 기반 초기화 시 사용합니다.

| 어노테이션 | 설명 및 특징 |
| :--- | :--- |
| `@Configuration` | 1개 이상의 `@Bean` 메서드를 포함하는 스프링 설정 클래스. CGLIB 프록시를 통해 싱글톤 스코프를 보장합니다 (`proxyBeanMethods = true`). |
| `@Bean` | 개발자가 직접 소스 코드를 수정할 수 없는 외부 라이브러리 객체(예: `ModelMapper`, `BCryptPasswordEncoder`)를 빈으로 등록할 때 메서드 레벨에 사용합니다. |

---

### 1.3 의존성 주입 (DI - Dependency Injection)

| 어노테이션 | 설명 및 실무 권장사항 |
| :--- | :--- |
| `@Autowired` | 타입(Type)을 기준으로 스프링 컨테이너에서 빈을 찾아 자동 주입합니다. (필드 주입, 수정자 주입, 생성자 주입 지원) |
| `@Qualifier("빈이름")` | 동일한 타입의 빈이 2개 이상일 때 특정 빈을 명시하여 충돌을 방지합니다. |
| `@Primary` | 동일한 타입의 빈이 경합할 때 기본 우선순위를 지정합니다. |

> ⚠️ **실무 필수 권장 사항**:
> - **필드 주입(`@Autowired private XService xService;`) 지양**: 순환 참조 감지 불가, 불변성(`final`) 보장 불가, 단위 테스트 작성 시 모킹(Mocking)의 어려움 발생.
> - **생성자 주입 권장**: 필드를 `private final`로 선언하고 생성자를 통해 주입받아야 객체의 불변성이 보장됩니다.
> - **Lombok `@RequiredArgsConstructor` 활용**: `final` 필드에 대한 생성자를 자동 생성하여 코드가 깔끔해집니다.

---

### 1.4 요청 매핑 (Routing)

| 어노테이션 | 매핑 방식 | 주 용도 |
| :--- | :--- | :--- |
| `@RequestMapping` | 공통 URI Prefix 지정 또는 HTTP 메서드 다중 지정 | 클래스 레벨 및 메서드 레벨 |
| `@GetMapping` | HTTP GET | 데이터 조회 (멱등성 보장, 캐싱 가능) |
| `@PostMapping` | HTTP POST | 리소스 생성 / 작업 요청 |
| `@PutMapping` | HTTP PUT | 리소스 전체 수정 (없으면 생성 또는 대체) |
| `@PatchMapping` | HTTP PATCH | 리소스 일부 속성 수정 |
| `@DeleteMapping` | HTTP DELETE | 리소스 삭제 |

---

### 1.5 파라미터 바인딩 및 응답 처리

| 어노테이션 | 출처 및 데이터 형태 | 특징 및 예시 |
| :--- | :--- | :--- |
| `@RequestParam` | 쿼리 스트링 (`?page=1`) 또는 `application/x-www-form-urlencoded` | 기본값(`defaultValue`), 필수 여부(`required`) 설정 가능 |
| `@PathVariable` | URI 경로 세그먼트 (`/users/{id}`) | RESTful URL 설계 시 식별자 전달에 필수적 |
| `@RequestBody` | HTTP Request Body (`application/json` 등) | `HttpMessageConverter`(주로 Jackson)를 통해 JSON을 DTO 객체로 역직렬화 |
| `@ModelAttribute` | Query Param 또는 Form Data | 요청 파라미터를 객체 프로퍼티(Setter/생성자)에 바인딩하고 `Model` 객체에 자동 등록 |
| `@RequestHeader` | HTTP 요청 헤더 (`Authorization`, `User-Agent` 등) | 인증 토큰이나 클라이언트 메타데이터 추출 |
| `@CookieValue` | HTTP 쿠키 값 | 세션 쿠키, 리프레시 토큰 등의 추출 |
| `@ResponseBody` | HTTP Response Body | 반환 객체를 JSON/XML 등으로 직렬화하여 본문에 직접 전송 |

---

### 1.6 트랜잭션 관리 및 영속성

| 어노테이션 | 설명 및 주의사항 |
| :--- | :--- |
| `@Transactional` | 메서드/클래스 단위로 DB 트랜잭션 경계를 지정. Unchecked Exception(`RuntimeException`, `Error`) 발생 시 자동 롤백.<br>- `readOnly = true`: 조회 전용 최적화 (하이버네이트 더티 체킹 생략, 복제 DB 환경에서 Read 복제본으로 라우팅).<br>- Checked Exception(`Exception`, `IOException` 등) 발생 시 기본적으로 롤백되지 않으므로 필요 시 `rollbackFor = Exception.class` 지정 권장. |

---

### 1.7 실무 추가 필수 어노테이션

#### A. 예외 처리 (Exception Handling)
- `@RestControllerAdvice` / `@ControllerAdvice`: 애플리케이션 전역에서 발생하는 예외를 한 곳에서 가로채 일관된 에러 응답(`ErrorResponse`)을 반환.
- `@ExceptionHandler(예외클래스.class)`: 특정 예외가 발생했을 때 처리할 메서드 지정.

#### B. 입력값 검증 (Bean Validation)
- `@Valid` (Jakarta Validation 표준) / `@Validated` (스프링 제공, 그룹 검증 지원): 컨트롤러의 파라미터(`@RequestBody`, `@ModelAttribute`) 검증 트리거.
- DTO 필드 검증 어노테이션: `@NotNull`, `@NotEmpty`, `@NotBlank`, `@Size`, `@Min`, `@Max`, `@Email`, `@Pattern` 등.

#### C. 코드 간소화 (Lombok)
- `@Getter`, `@Setter`: 접근자/수정자 자동 생성.
- `@NoArgsConstructor`: 기본 생성자 생성 (JPA 엔티티, Jackson 역직렬화 필수).
- `@AllArgsConstructor`: 전체 인자 생성자 생성.
- `@RequiredArgsConstructor`: `final` 필드나 `@NonNull` 필드를 인자로 받는 생성자 생성 (DI 시 주로 사용).
- `@Builder`: 빌더 패턴 구현체 생성.

---

## 2. 웹 애플리케이션 계층 구조 및 처리 흐름

```
[클라이언트 (웹 브라우저 / 모바일 앱)]
       │
       │ HTTP Request (Method, URL, Header, Body/JSON)
       ▼
1. Controller 계층 (@RestController / @Controller)
   - URI 매핑 및 HTTP 메서드 검증
   - 파라미터 바인딩 & 유효성 검증 (@Valid, @RequestBody, @RequestParam)
   - Service 계층 호출 및 응답 포맷팅 (DTO -> Response/ResponseEntity)
       │
       │ DTO 전달
       ▼
2. Service 계층 (@Service, @Transactional)
   - 비즈니스 정책 및 업무 로직 처리
   - 트랜잭션 경계 설정 (Commit / Rollback)
   - 여러 Repository / Mapper를 조합 및 조율
       │
       │ 도메인 엔티티 또는 파라미터 전달
       ▼
3. Data Access 계층 (@Repository, @Mapper)
   - 데이터베이스 영속성 작업 (CRUD)
   - ORM(JPA) 쿼리 실행 또는 SQL Mapper(MyBatis) 호출
   - DB 예외의 스프링 표준 예외 전환
       │
       │ SQL / TCP Socket
       ▼
[Database (MySQL, PostgreSQL, Oracle 등)]
```

---

## 3. 계층별 실무 구현 예시

### 3.1 DTO (Data Transfer Object)
Lombok과 Bean Validation을 적용하여 유효성 검사 규칙을 포함합니다.

```java
package com.example.board.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BoardDTO {
    private Long id;

    @NotBlank(message = "제목은 필수 입력 항목입니다.")
    @Size(max = 100, message = "제목은 100자를 초과할 수 없습니다.")
    private String title;

    @NotBlank(message = "내용은 필수 입력 항목입니다.")
    private String content;

    @NotBlank(message = "작성자는 필수 입력 항목입니다.")
    private String writer;
}
```

---

### 3.2 Controller 계층 (생성자 주입 및 ResponseEntity 적용)

```java
package com.example.board.controller;

import com.example.board.dto.BoardDTO;
import com.example.board.service.BoardService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/boards")
@RequiredArgsConstructor // final 필드 생성자 자동 생성 (DI 권장 방식)
public class BoardController {

    private final BoardService boardService;

    /**
     * 게시글 목록 조회
     * GET /api/boards?page=1&size=10
     */
    @GetMapping
    public ResponseEntity<List<BoardDTO>> getBoardList(
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size) {
        List<BoardDTO> response = boardService.getBoardList(page, size);
        return ResponseEntity.ok(response);
    }

    /**
     * 게시글 단건 조회
     * GET /api/boards/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<BoardDTO> getBoard(@PathVariable("id") Long id) {
        BoardDTO response = boardService.getBoard(id);
        return ResponseEntity.ok(response);
    }

    /**
     * 게시글 등록
     * POST /api/boards
     */
    @PostMapping
    public ResponseEntity<String> registerBoard(@Valid @RequestBody BoardDTO boardDTO) {
        boardService.registerBoard(boardDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body("게시글이 성공적으로 등록되었습니다.");
    }
}
```

---

### 3.3 Service 계층

```java
package com.example.board.service;

import com.example.board.dto.BoardDTO;
import com.example.board.mapper.BoardMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BoardServiceImpl implements BoardService {

    private final BoardMapper boardMapper;

    @Override
    @Transactional(readOnly = true)
    public List<BoardDTO> getBoardList(int page, int size) {
        int offset = Math.max(0, (page - 1) * size);
        return boardMapper.selectBoardList(offset, size);
    }

    @Override
    @Transactional(readOnly = true)
    public BoardDTO getBoard(Long id) {
        BoardDTO board = boardMapper.selectBoardById(id);
        if (board == null) {
            throw new IllegalArgumentException("존재하지 않는 게시글입니다. ID: " + id);
        }
        return board;
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public void registerBoard(BoardDTO boardDTO) {
        // 비즈니스 로직 및 부가 처리 수행 가능
        boardMapper.insertBoard(boardDTO);
    }
}
```

---

### 3.4 Data Access 계층 (MyBatis Mapper)

```java
package com.example.board.mapper;

import com.example.board.dto.BoardDTO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface BoardMapper {
    List<BoardDTO> selectBoardList(@Param("offset") int offset, @Param("size") int size);
    BoardDTO selectBoardById(@Param("id") Long id);
    void insertBoard(BoardDTO boardDTO);
}
```

---

### 3.5 전역 예외 처리기 (Global Exception Handler)

```java
package com.example.board.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // 유효성 검사 실패 (@Valid) 처리
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(error -> 
            errors.put(error.getField(), error.getDefaultMessage())
        );
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errors);
    }

    // 잘못된 인자 전달 시 처리
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<String> handleIllegalArgumentException(IllegalArgumentException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
    }

    // 서버 내부 공통 예외 처리
    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleGeneralException(Exception ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("서버 내부 오류가 발생했습니다.");
    }
}
```

---

## 4. 기존 작성 내용 대비 핵심 보완 & 수정 사항

1. **의존성 주입(DI) 방식 개선**:
   - 기존 `@Autowired private BoardService boardService;`와 같은 **필드 주입**은 순환 참조 방지, 테스트 용이성, 불변 객체 생성(`final`) 관점에서 실무에서 안티패턴으로 분류됩니다.
   - **생성자 주입**(`@RequiredArgsConstructor` + `private final ...`)으로 수정 보완하였습니다.
2. **REST API 응답 표준화 (`ResponseEntity`)**:
   - 단순히 문자열이나 DTO를 반환하는 것보다 HTTP 상태 코드(`200 OK`, `201 CREATED`, `400 BAD REQUEST` 등)와 헤더를 명시적으로 제어할 수 있는 `ResponseEntity<T>` 사용을 권장합니다.
3. **RESTful URI 네이밍 규칙 준수**:
   - `/api/board/list`, `/api/board/register`처럼 URI에 행위(동사)를 포함하기보다, 리소스는 명사 복수형(`/api/boards`)으로 두고 HTTP Method(`GET`, `POST`, `PUT`, `DELETE`)로 행위를 구분하는 것이 REST 표준에 부합합니다.
4. **유효성 검사 분리 (`@Valid`)**:
   - Service에서 `boardDTO.getTitle() == null` 등으로 수동 검증하던 코드를 Bean Validation 표준 어노테이션(`@NotBlank`)과 컨트롤러의 `@Valid`로 분리하여 웹 계층 검증과 비즈니스 로직 검증의 책임을 명확히 분리했습니다.
5. **트랜잭션 롤백 정책 (`rollbackFor = Exception.class`)**:
   - 기본 `@Transactional`은 런타임 예외(Unchecked)만 롤백합니다. 체크드 예외(Checked Exception)까지 안전하게 롤백하도록 옵션을 명시하는 실무 팁을 추가했습니다.
6. **전역 예외 처리(`@RestControllerAdvice`) 추가**:
   - 컨트롤러마다 개별 try-catch를 두지 않고, 예외 처리를 중앙 집중화하여 일관된 JSON 에러 구조를 유지하도록 가이드를 보완했습니다.