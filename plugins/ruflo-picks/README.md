# ruflo-picks

Ruflo(ruvnet/ruflo)에서 MCP 서버 없이 혼자 돌아가는 에이전트 8개와 스킬 1개만 골라 담은 플러그인입니다. 설치 후 별도 설정 없이 바로 쓸 수 있고, 각 파일의 출처는 SOURCE.md에 적혀 있습니다.

| 종류 | 이름 | 용도 |
|---|---|---|
| 에이전트 | specification → pseudocode → architecture → refinement | SPARC 순서: 요구사항 → 의사코드 → 설계 → 다듬기 |
| 에이전트 | production-validator | 배포 전 "진짜 다 구현됐나" 검증 (목업·TODO 남았는지) |
| 에이전트 | system-architect | 시스템 구조 설계 |
| 에이전트 | cicd-engineer | GitHub Actions 파이프라인 |
| 에이전트 | api-docs | OpenAPI/Swagger 문서 |
| 스킬 | skill-builder | 새 스킬 만들기 가이드 |


## 설치
```
/plugin marketplace add dacn3411-cpu/mytools
/plugin install ruflo-picks@my-tools
```
