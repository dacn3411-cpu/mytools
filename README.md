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

## craft-anything — 필요할 때만 켜는 플러그인
환경에 자동 설치하지 않습니다. 쓰고 싶을 때만:
```
/plugin marketplace add dacn3411-cpu/mytools
/plugin install craft-anything@my-tools
/craft-anything:craft-anything
```
스킬이 CLI 빌드와 MCP 등록을 안내합니다. 끝나면 `claude mcp remove craft-anything`.

## tide-fill — 사용량에 따라 물이 차는 바다 테마
앱 Code 탭 배경의 바다 수위가 컨텍스트·5시간·주간 한도 중 고른 기준에 따라 올라갑니다.
```
/plugin install tide-fill@my-tools
/tide week
```
자세한 내용은 `plugins/tide-fill/README.md`.

## ko-descriptions — ECC 슬래시 명령어·스킬 설명 한글화
`plugins/ko-descriptions/`는 설치되는 플러그인이 아니라 도구 폴더입니다.
ECC의 명령어 99개와 스킬 328개 설명을 한글로 바꿉니다. 새 환경에서는 ECC를 설치한 뒤 실행하세요.
```
python3 plugins/ko-descriptions/apply.py
```
ECC를 업데이트하면 영어로 돌아가므로 다시 실행하면 됩니다. 새로 생긴 항목은 `ko/*.json`에 추가하세요.
