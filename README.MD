# DMS (Dealer Management System)

여러 정비 지점의 조직·직원·업무를 관리하는 Java 기반 ERP 웹 프로젝트.

| 구분 | 기준 |
| --- | --- |
| 현재 단계 | 테이블 정의서 작성 및 검토 |
| 구현 방향 | Spring MVC. 세부 구성은 테이블 설계 이후 확정 |
| 기본 환경 | Java 17, STS4, Oracle Database 21c XE, UTF-8 |
| 화면 | JSP / JSTL, PC Google Chrome 우선 |
| 지점 운영 | 공통 기능, 소속 지점과 권한에 따른 데이터 접근 |
| 조직 | 지점별 자유로운 상하위 조직 트리 |
| 사용자 | 시스템관리자, 지점관리자, 업무 권한을 부여받은 직원 |

현재는 설계 단계이며 Spring MVC 실행 구조와 업무 기능은 구현 전이다.

| 문서 | 용도 |
| --- | --- |
| [테이블 정의서](docs/specification/DMS_테이블정의서.xlsx) | 최신 엑셀 원본 사본 |
| [설계 인계](docs/DESIGN_HANDOFF.md) | 확정 기준, 미반영 사항, 다음 작업 |
| [통합 내역](docs/MIGRATION.md) | IMS 통합 범위와 충돌 |
| [클라우드 안내](docs/CLOUD_WORKFLOW.md) | 다른 PC에서 작업 이어가기 |
| [IMS 참고 자료](docs/reference/ims/REFERENCE.md) | 이전 문서의 활용 범위 |

기존 IMS의 Git 이력을 이어받되 현재 DMS 대화에서 확정한 기준으로 새로 설계한다.
