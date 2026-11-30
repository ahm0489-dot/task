# 통합 TASK — 설치형 앱(PWA)

이 폴더를 GitHub Pages에 올리면 갤럭시 Chrome에서 **앱 설치**가 됩니다.
화면은 Apps Script 허브의 최신 Dashboard.html을 매번 받아오므로, 앞으로 대시보드를 고치면 앱에도 자동 반영됩니다(다음 실행부터).

- 이 폴더에는 비밀번호(key)가 들어 있지 않습니다. key는 처음 `…/?key=비밀번호` 로 한 번 열 때 휴대폰에만 저장됩니다.
- 데이터: `https://script.google.com/macros/s/…/exec` 의 `doPost`(apiLoad/apiAction), `?format=app`(화면 HTML)
