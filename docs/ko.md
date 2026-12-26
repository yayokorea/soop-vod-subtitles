# SOOP VOD 자막 탐색기

SOOP 다시보기의 자막을 검색하고, 재생 중인 자막을 따라가거나 TXT로 저장합니다.

## 설치와 사용

1. Tampermonkey나 Violentmonkey를 설치한 뒤 유저스크립트를 설치합니다. [유저스크립트 설치](https://raw.githubusercontent.com/yayokorea/soop-vod-subtitles/main/dist/soop-vod-subtitles.user.js)
2. SOOP VOD를 열고 플레이어 아래 CC 옆에 있는 자막 탐색기 버튼을 누릅니다.
3. 검색 결과를 클릭하면 자막 시작 2초 전으로 이동합니다. **현재 자막** 버튼으로 현재 재생 위치의 자막으로 돌아올 수 있습니다.

자막 패널의 닫기 버튼 옆 위치 아이콘을 누르면 자막을 채팅 위나 아래로 옮길 수 있습니다. 마지막 위치를 기억합니다.

스크린 모드에서도 사용할 수 있습니다. 채팅을 열어두면 오른쪽 영역을 채팅과 자막이 나눠 씁니다.

인터페이스는 브라우저 언어를 따릅니다. 자막 언어는 별도로 선택합니다. 표시되는 자막과 이용 가능한 언어는 VOD별로 SOOP이 제공하는 범위에 따릅니다.

이 유저스크립트는 `vod.sooplive.com/player/`의 숫자 ID VOD를 지원합니다. SOOP 로그인이나 시청 권한이 필요한 VOD는 기존 요건을 따릅니다.

[GitHub에 문의·버그 제보](https://github.com/yayokorea/soop-vod-subtitles/issues)
