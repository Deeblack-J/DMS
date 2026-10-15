# IMS → DMS 통합

2026-10-16. 기존 inventory-system 저장소를 DMS로 변경하고 Git 이력을 이어받는다.
현재 DMS 대화의 설계를 기준으로 테이블 정의서부터 진행한다.

| 충돌 | 처리 |
| --- | --- |
| 순수 Servlet / Dynamic Web Project 지침 | Spring MVC 방향으로 교체. 구 설정은 로컬 백업 |
| IMS 코드와 요구사항 | 기존 이력 및 참고 자료로 보존. 활성 업무 코드로 승계하지 않음 |
| 고정 부서·파트·팀 구조 | 자유로운 D_ORG 트리 |
| 최종관리자 명칭 | 시스템관리자로 통일 |
| 이력 처리자 STAFF_ID 참조 | STAFF_NO 참조로 전환 |
| 엑셀과 최근 합의 차이 | DESIGN_HANDOFF.md에 기록, 임의 설계 확정 금지 |
| Tomcat 9와 Spring 버전 | 구현 전에 호환 구성 확정 |
| IMS Maven/MyBatis와 기존 JDBC/수동 JAR | 미정으로 구분, 중복 적용 금지 |

IMS DB 설정에서 평문 접속정보가 확인되어 새 DMS 파일로 복사하지 않는다. 기존 Git 이력 재작성은 수행하지 않는다. 실제 사용하는 비밀번호라면 별도 변경이 필요하다.

Spring 5.3은 javax 계열이나 OSS 지원이 종료되었다. Spring 6 이상은 Jakarta 기반 서버·라이브러리 구성을 함께 검토한다.
참고: https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-Versions

이번 통합은 설계 기준 정리 작업이다. 엑셀 내용 수정·Spring 실행 골격 작성·서버 실행은 수행하지 않는다. 기존 Eclipse 설정과 수동 JAR은 로컬 outputs/dms-integration-20261016/legacy-dms 아래에 보존한다.
통합 전 IMS 보존 브랜치: archive/ims-before-dms-20261016.

로컬 기준 폴더는 C:/JAVAFS/workspace/DMS다. 기존 inventory-system 폴더는 변경 사항이 없는 것을 확인한 후 DMS/outputs/dms-integration-20261016/legacy-ims로 이동해 보존했다. IDE나 Codex에 등록된 이전 IMS 경로는 더 이상 활성 프로젝트 경로가 아니다. 이후 DMS 폴더를 사용한다.
