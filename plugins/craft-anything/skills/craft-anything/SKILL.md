---
name: craft-anything
description: "필요할 때만 Craft Anything(공식 저장소 storytold/craft-anything) CLI를 빌드하고 이 세션에 MCP 서버로 연결합니다. 사용자가 /craft-anything 을 부르거나 Craft Anything 사용을 요청할 때 씁니다."
---

# Craft Anything 켜기 (필요할 때만)

환경 전체에 깔지 않고, 쓰고 싶을 때 이 스킬로 설치·연결한다.

## 절차

1. 이미 있는지 확인: `command -v craft-anything-cli`. 있으면 3번으로.
2. 없으면 Rust(cargo)가 있는지 확인하고, 사용자에게 "첫 빌드는 오래 걸릴 수 있다"고 알린 뒤 백그라운드로 설치한다.
   `nohup cargo install --locked --git https://github.com/storytold/craft-anything craft-anything-cli > ~/craft-anything-build.log 2>&1 &`
   끝났는지는 로그 끝에 `Installed`가 있는지로 확인한다.
3. 설치되면 MCP로 등록한다: `claude mcp add --scope user craft-anything -- craft-anything-cli mcp`
   (등록 후에는 새 세션이나 /mcp 재연결에서 도구가 보인다.)
4. 끄고 싶으면: `claude mcp remove craft-anything`

## 주의

- 데스크톱 앱은 화면이 필요해서 클라우드에서는 못 쓴다. CLI와 MCP만 쓴다.
- 도구가 300개 넘게 붙으므로 쓸 때만 등록하고 끝나면 제거하는 편이 좋다.
- 본인이 소유하거나 살펴볼 권한이 있는 사이트·앱에만 쓴다.
- 클라우드 컨테이너는 세션이 끝나면 초기화되므로, 새 세션에서는 1번부터 다시 한다.
