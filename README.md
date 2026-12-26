# SOOP VOD 자막 탐색기

SOOP 다시보기에서 자막을 검색하고 해당 구간으로 이동할 수 있는 유저스크립트입니다. 재생 위치에 맞춰 자막을 강조하고, 자막을 TXT 파일로 저장할 수 있습니다.

[한국어](docs/ko.md) · [English](docs/en.md) · [日本語](docs/ja.md) · [简体中文](docs/zh-CN.md) · [繁體中文](docs/zh-TW.md) · [ไทย](docs/th.md) · [Tiếng Việt](docs/vi.md) · [Bahasa Indonesia](docs/id.md)

## 설치와 사용

1. 브라우저에 Tampermonkey 또는 Violentmonkey를 설치합니다.
2. [Greasy Fork](https://greasyfork.org/scripts/613133) 또는 [GitHub](https://raw.githubusercontent.com/yayokorea/soop-vod-subtitles/main/dist/soop-vod-subtitles.user.js)에서 유저스크립트를 설치합니다.
3. SOOP VOD를 열고 플레이어 하단의 CC 옆에 있는 자막 탐색기 버튼을 누릅니다.

채팅이 있는 화면에서는 오른쪽 영역에 자막을 표시합니다. 닫기 버튼 옆 위치 아이콘으로 자막을 채팅 위나 아래로 옮길 수 있으며, 마지막 위치가 저장됩니다. 스크린 모드에서도 위치를 바꿀 수 있습니다. 검색 결과를 누르면 자막 시작 2초 전으로 이동합니다. **현재 자막** 버튼으로 재생 위치의 자막으로 돌아올 수 있습니다.

일반 모드에서 자막을 채팅 위에 두면 채팅 높이가 남은 화면에 맞춰집니다. 채팅 아래의 조절 바를 드래그해 그 범위 안에서 높이를 바꿀 수 있습니다.

인터페이스 언어는 브라우저 설정을 따릅니다. 자막 언어는 패널에서 별도로 선택하며, 해당 VOD에 SOOP이 제공하는 자막을 불러옵니다. `vod.sooplive.com/player/`의 숫자 ID VOD를 지원하며 시청 권한은 SOOP의 기존 설정을 따릅니다.

## 개발과 배포

Node.js 22.12 이상에서 실행합니다.

```sh
npm ci
npm run dev
npm run build
```

`src/`에서 코드를 관리하고, `package.json`에서 버전을 올린 뒤 빌드합니다. `dist/soop-vod-subtitles.user.js`와 업데이트 확인용 `.meta.js`를 함께 커밋합니다. Greasy Fork 동기화에는 `main`의 배포 파일을 사용합니다.

[문의 및 버그 제보](https://github.com/yayokorea/soop-vod-subtitles/issues) · [MIT 라이선스](LICENSE)
