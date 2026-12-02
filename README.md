# my-tools

개인 Claude Code 플러그인 마켓플레이스.

## 설치
```
/plugin marketplace add dacn3411-cpu/mytools
/plugin install ruflo-picks@my-tools
```

## 들어 있는 것 — ruflo-picks
| 종류 | 이름 | 용도 |
|---|---|---|
| 에이전트 | specification → pseudocode → architecture → refinement | SPARC 순서: 요구사항 → 의사코드 → 설계 → 다듬기 |
| 에이전트 | production-validator | 배포 전 "진짜 다 구현됐나" 검증 (목업·TODO 남았는지) |
| 에이전트 | system-architect | 시스템 구조 설계 |
| 에이전트 | cicd-engineer | GitHub Actions 파이프라인 |
| 에이전트 | api-docs | OpenAPI/Swagger 문서 |
| 스킬 | skill-builder | 새 스킬 만들기 가이드 |

## 새로 추가하는 법
1. `plugins/ruflo-picks/agents/` 또는 `skills/`에 파일 복사
2. `SOURCE.md` 표에 원본 경로 한 줄 추가
3. `plugin.json`의 version 올리기
4. `claude plugin validate .` 로 검사
