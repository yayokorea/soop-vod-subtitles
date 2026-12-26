// ==UserScript==
// @name               SOOP VOD 자막 탐색기
// @name:ko            SOOP VOD 자막 탐색기
// @name:en            SOOP VOD Transcript Explorer
// @name:ja            SOOP VOD 字幕エクスプローラー
// @name:zh-CN         SOOP 回放字幕浏览器
// @name:zh-TW         SOOP 回放字幕瀏覽器
// @name:th            เครื่องมือค้นหาคำบรรยาย SOOP VOD
// @name:vi            Trình duyệt phụ đề SOOP VOD
// @name:id            Penjelajah Takarir SOOP VOD
// @namespace          local.soop.vod.subtitles
// @version            1.7.0
// @author             Yayo
// @description        VOD 자막을 검색하고 재생 위치로 이동하거나 TXT로 저장합니다.
// @description:ko     VOD 자막을 검색하고 재생 위치로 이동하거나 TXT로 저장합니다.
// @description:en     Search SOOP VOD captions, jump to the matching moment, and save a TXT transcript.
// @description:ja     SOOPのアーカイブ字幕を検索し、該当箇所に移動したりTXTで保存したりできます。
// @description:zh-CN  搜索 SOOP 回放字幕、跳转到对应时间，并保存为 TXT。
// @description:zh-TW  搜尋 SOOP 回放字幕、跳至對應時間，並儲存為 TXT。
// @description:th     ค้นหาคำบรรยายวิดีโอย้อนหลังของ SOOP ข้ามไปยังช่วงที่พบ และบันทึกเป็น TXT
// @description:vi     Tìm phụ đề video xem lại trên SOOP, chuyển đến thời điểm tương ứng và lưu tệp TXT.
// @description:id     Cari takarir VOD SOOP, lompat ke bagian yang cocok, dan simpan sebagai TXT.
// @license            MIT
// @icon               https://res.sooplive.com/afreeca.ico
// @homepage           https://github.com/yayokorea/soop-vod-subtitles#readme
// @homepageURL        https://github.com/yayokorea/soop-vod-subtitles
// @source             https://github.com/yayokorea/soop-vod-subtitles.git
// @supportURL         https://github.com/yayokorea/soop-vod-subtitles/issues
// @downloadURL        https://raw.githubusercontent.com/yayokorea/soop-vod-subtitles/main/dist/soop-vod-subtitles.user.js
// @updateURL          https://raw.githubusercontent.com/yayokorea/soop-vod-subtitles/main/dist/soop-vod-subtitles.meta.js
// @match              https://vod.sooplive.com/player/*
// @connect            api.m.sooplive.com
// @connect            translate-api.sooplive.com
// @grant              GM_registerMenuCommand
// @grant              GM_xmlhttpRequest
// @grant              unsafeWindow
// @run-at             document-idle
// @noframes
// ==/UserScript==