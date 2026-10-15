# IMS UI 스타일 가이드

## 1. 디자인 방향

재고관리시스템의 전체 UI는 스칸디나비아 스타일을 기본으로 한다.

- 단정하고 차분한 화면
- 충분한 여백과 명확한 정보 구조
- 오프화이트 배경과 따뜻한 우드 컬러 포인트
- 세이지그린 계열의 주요 버튼과 강조 요소
- 짙은 네이비 계열의 본문 텍스트
- 절제된 그림자와 짧고 자연스러운 전환 효과

지나치게 화려한 색상, 강한 그라데이션, 과도한 그림자와 불필요한 애니메이션은 사용하지 않는다.

## 2. CSS 파일 구성

```text
src/main/webapp/resources/css/
├── common/
│   ├── variables.css
│   ├── reset.css
│   └── common.css
└── pages/
    └── login.css
```

| 파일 | 역할 |
| --- | --- |
| `variables.css` | 색상, 간격, 모서리, 그림자 등 공통 디자인 값 |
| `reset.css` | 브라우저 기본 스타일 차이 정리 |
| `common.css` | 여러 화면에서 재사용하는 입력창, 버튼, 링크, 카드 스타일 |
| `pages/login.css` | 로그인 화면에만 사용하는 배치와 세부 스타일 |

## 3. JSP 연결 순서

공통 CSS를 먼저 연결하고 화면별 CSS를 마지막에 연결한다.

```jsp
<link rel="stylesheet"
      href="${pageContext.request.contextPath}/resources/css/common/variables.css">
<link rel="stylesheet"
      href="${pageContext.request.contextPath}/resources/css/common/reset.css">
<link rel="stylesheet"
      href="${pageContext.request.contextPath}/resources/css/common/common.css">
<link rel="stylesheet"
      href="${pageContext.request.contextPath}/resources/css/pages/login.css">
```

나중에 회원가입 화면을 만들면 마지막 파일만 다음과 같이 변경한다.

```jsp
<link rel="stylesheet"
      href="${pageContext.request.contextPath}/resources/css/pages/signup.css">
```

## 4. 플로팅 라벨 규칙

`input` 바로 다음에 `label`이 위치해야 한다.

```jsp
<div class="input-item">
    <input type="text"
           id="memberId"
           name="memberId"
           placeholder=" "
           autocomplete="username">
    <label for="memberId">아이디를 입력하세요</label>
    <div class="idMsg" id="idMsg"></div>
</div>
```

`placeholder=" "`에는 공백 한 칸이 들어간다. 실제 안내 문구는 `label`에 작성한다.

## 5. 공통 스타일 사용 원칙

1. 새로운 색상을 바로 작성하지 않고 `variables.css`의 변수를 먼저 사용한다.
2. 공통으로 재사용되는 스타일은 `common.css`에 작성한다.
3. 특정 화면에서만 사용하는 배치와 스타일은 `pages` 폴더에 작성한다.
4. 기존 공통 클래스가 있다면 같은 기능의 클래스를 중복해서 만들지 않는다.
5. 공통 스타일을 변경할 때는 다른 화면에 미치는 영향도 함께 확인한다.
6. 데스크톱과 모바일 화면을 모두 고려한다.

## 6. 프로젝트 지침에 추가할 내용

```text
UI/CSS 디자인 기준

* 재고관리시스템의 전체 UI는 스칸디나비아 스타일을 기본으로 한다.
* 오프화이트 배경, 따뜻한 우드 컬러 포인트, 세이지그린 강조색, 짙은 네이비 텍스트를 사용한다.
* 디자인 값은 variables.css에 정의된 CSS 변수를 우선 사용한다.
* 공통 컴포넌트는 common.css를 우선 재사용한다.
* 화면별 CSS는 pages 폴더에 분리한다.
* 지나치게 화려한 색상, 강한 그라데이션, 과도한 그림자와 애니메이션은 사용하지 않는다.
* 입력 화면에서는 플로팅 라벨 방식을 기본으로 사용한다.
* 특별한 요청이 없다면 기존 디자인과 다른 스타일을 임의로 추가하지 않는다.
* 데스크톱과 모바일을 고려한 반응형 스타일을 적용한다.
```
