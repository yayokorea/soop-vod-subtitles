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
// @version            1.8.2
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

(function() {
	"use strict";
	var _GM_registerMenuCommand = (() => typeof GM_registerMenuCommand != "undefined" ? GM_registerMenuCommand : void 0)();
	var _GM_xmlhttpRequest = (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
	var _unsafeWindow = (() => typeof unsafeWindow != "undefined" ? unsafeWindow : void 0)();
	var locales_default = {
		ko: {
			"label": "한국어",
			"captionCode": "ko_KR",
			"name": "SOOP VOD 자막 탐색기",
			"description": "VOD 자막을 검색하고 재생 위치로 이동하거나 TXT로 저장합니다.",
			"messages": {
				"captionTitle": "자막",
				"explorer": "자막 탐색기",
				"menu": "자막 탐색기 열기 / 닫기",
				"close": "자막 탐색기 닫기",
				"moveAboveChat": "채팅 위로 이동",
				"moveBelowChat": "채팅 아래로 이동",
				"search": "자막 또는 시간 검색",
				"captionLanguage": "자막 언어",
				"follow": "재생 따라가기",
				"current": "현재 자막",
				"retry": "다시 시도",
				"save": "TXT 저장",
				"timedCaptions": "시간별 자막",
				"invalidVod": "숫자 VOD 주소에서 사용할 수 있습니다.",
				"checking": "VOD 정보를 확인하는 중…",
				"loading": "자막 불러오는 중 · {count}줄",
				"count": "{count}줄",
				"failed": " · 실패 {failed}/{total}구간",
				"empty": "선택한 언어의 자막이 없습니다.",
				"noVodCaptions": "이 VOD는 제공되는 자막이 없습니다.",
				"noMatches": "일치하는 자막이 없습니다.",
				"loadingLines": "자막을 불러오는 중입니다…",
				"vodError": "VOD 정보를 가져올 수 없습니다. 시청 권한과 로그인 상태를 확인하세요.",
				"filesError": "영상 파일 정보를 읽지 못했습니다.",
				"jsonError": "JSON 응답을 읽지 못했습니다.",
				"network": "네트워크 연결 실패",
				"timeout": "요청 시간 초과",
				"cancelled": "요청 취소",
				"listError": "자막 목록이 없는 응답입니다.",
				"segmentError": "자막 구간 길이를 읽지 못했습니다.",
				"playFirst": "영상을 먼저 재생한 뒤 자막을 클릭해 주세요.",
				"seekUnavailable": "플레이어 시간 이동 기능을 찾지 못했습니다.",
				"pressPlay": "이동했습니다. 재생 버튼을 눌러 주세요.",
				"seekTimeout": "이동을 확인하지 못했습니다. 영상이 로딩된 뒤 다시 눌러 주세요.",
				"seekFailed": "시간 이동 실패: {error}",
				"partial": "(일부 구간만 수집됨)"
			}
		},
		en: {
			"label": "English",
			"captionCode": "en_US",
			"name": "SOOP VOD Transcript Explorer",
			"description": "Search SOOP VOD captions, jump to the matching moment, and save a TXT transcript.",
			"messages": {
				"captionTitle": "Captions",
				"explorer": "Transcript Explorer",
				"menu": "Toggle Transcript Explorer",
				"close": "Close Transcript Explorer",
				"moveAboveChat": "Move above chat",
				"moveBelowChat": "Move below chat",
				"search": "Search captions or time",
				"captionLanguage": "Caption language",
				"follow": "Follow playback",
				"current": "Current caption",
				"retry": "Retry",
				"save": "Save TXT",
				"timedCaptions": "Timed captions",
				"invalidVod": "Open a SOOP VOD with a numeric ID.",
				"checking": "Checking VOD details…",
				"loading": "Loading captions · {count} lines",
				"count": "{count} lines",
				"failed": " · {failed}/{total} segments failed",
				"empty": "No captions available in the selected language.",
				"noVodCaptions": "SOOP does not provide captions for this VOD.",
				"noMatches": "No matching captions.",
				"loadingLines": "Loading captions…",
				"vodError": "Could not load VOD details. Check playback access and sign-in.",
				"filesError": "Could not read video file details.",
				"jsonError": "Could not read the JSON response.",
				"network": "Network request failed",
				"timeout": "Request timed out",
				"cancelled": "Request cancelled",
				"listError": "The response contained no caption list.",
				"segmentError": "Could not read the caption segment length.",
				"playFirst": "Start playing the video before clicking a caption.",
				"seekUnavailable": "This player could not jump to the requested time.",
				"pressPlay": "Jumped to the caption. Press Play to continue.",
				"seekTimeout": "Could not confirm the jump. Let the video load, then try again.",
				"seekFailed": "Jump failed: {error}",
				"partial": "(Partial transcript)"
			}
		},
		ja: {
			"label": "日本語",
			"captionCode": "ja_JP",
			"name": "SOOP VOD 字幕エクスプローラー",
			"description": "SOOPのアーカイブ字幕を検索し、該当箇所に移動したりTXTで保存したりできます。",
			"messages": {
				"captionTitle": "字幕",
				"explorer": "字幕エクスプローラー",
				"menu": "字幕エクスプローラーを開く／閉じる",
				"close": "字幕エクスプローラーを閉じる",
				"moveAboveChat": "チャットの上に移動",
				"moveBelowChat": "チャットの下に移動",
				"search": "字幕や時刻を検索",
				"captionLanguage": "字幕の言語",
				"follow": "再生に追従",
				"current": "現在の字幕",
				"retry": "再試行",
				"save": "TXT保存",
				"timedCaptions": "時刻別の字幕",
				"invalidVod": "数字のIDを持つSOOP VODを開いてください。",
				"checking": "VOD情報を確認中…",
				"loading": "字幕を読み込み中 · {count}行",
				"count": "{count}行",
				"failed": " · 失敗 {failed}/{total} 区間",
				"empty": "選択した言語の字幕がありません。",
				"noVodCaptions": "このVODにはSOOPの字幕がありません。",
				"noMatches": "一致する字幕がありません。",
				"loadingLines": "字幕を読み込み中…",
				"vodError": "VOD情報を取得できません。視聴権限とログイン状態を確認してください。",
				"filesError": "動画ファイルの情報を読み取れません。",
				"jsonError": "JSON応答を読み取れません。",
				"network": "ネットワーク接続に失敗しました",
				"timeout": "リクエストがタイムアウトしました",
				"cancelled": "リクエストをキャンセルしました",
				"listError": "応答に字幕リストがありません。",
				"segmentError": "字幕区間の長さを読み取れません。",
				"playFirst": "動画を再生してから字幕をクリックしてください。",
				"seekUnavailable": "プレーヤーで指定の時刻に移動できません。",
				"pressPlay": "字幕の位置に移動しました。再生ボタンを押してください。",
				"seekTimeout": "移動を確認できません。動画の読み込み後に再度お試しください。",
				"seekFailed": "時刻の移動に失敗しました: {error}",
				"partial": "（一部の区間のみ取得）"
			}
		},
		"zh-CN": {
			"label": "简体中文",
			"captionCode": "zh_CN",
			"name": "SOOP 回放字幕浏览器",
			"description": "搜索 SOOP 回放字幕、跳转到对应时间，并保存为 TXT。",
			"messages": {
				"captionTitle": "字幕",
				"explorer": "字幕浏览器",
				"menu": "打开或关闭字幕浏览器",
				"close": "关闭字幕浏览器",
				"moveAboveChat": "移到聊天上方",
				"moveBelowChat": "移到聊天下方",
				"search": "搜索字幕或时间",
				"captionLanguage": "字幕语言",
				"follow": "跟随播放",
				"current": "当前字幕",
				"retry": "重试",
				"save": "保存 TXT",
				"timedCaptions": "带时间的字幕",
				"invalidVod": "请打开带数字 ID 的 SOOP 回放。",
				"checking": "正在检查回放信息…",
				"loading": "正在加载字幕 · {count} 行",
				"count": "{count} 行",
				"failed": " · {failed}/{total} 段加载失败",
				"empty": "没有所选语言的字幕。",
				"noVodCaptions": "SOOP 未提供此回放的字幕。",
				"noMatches": "没有匹配的字幕。",
				"loadingLines": "正在加载字幕…",
				"vodError": "无法获取回放信息。请检查观看权限和登录状态。",
				"filesError": "无法读取视频文件信息。",
				"jsonError": "无法读取 JSON 响应。",
				"network": "网络请求失败",
				"timeout": "请求超时",
				"cancelled": "请求已取消",
				"listError": "响应中没有字幕列表。",
				"segmentError": "无法读取字幕分段长度。",
				"playFirst": "请先播放视频，再点击字幕。",
				"seekUnavailable": "播放器无法跳转到指定时间。",
				"pressPlay": "已跳转到字幕位置，请点击播放。",
				"seekTimeout": "无法确认跳转。请等待视频加载后重试。",
				"seekFailed": "跳转失败：{error}",
				"partial": "（仅包含部分字幕）"
			}
		},
		"zh-TW": {
			"label": "繁體中文",
			"captionCode": "zh_TW",
			"name": "SOOP 回放字幕瀏覽器",
			"description": "搜尋 SOOP 回放字幕、跳至對應時間，並儲存為 TXT。",
			"messages": {
				"captionTitle": "字幕",
				"explorer": "字幕瀏覽器",
				"menu": "開啟或關閉字幕瀏覽器",
				"close": "關閉字幕瀏覽器",
				"moveAboveChat": "移到聊天上方",
				"moveBelowChat": "移到聊天下方",
				"search": "搜尋字幕或時間",
				"captionLanguage": "字幕語言",
				"follow": "跟隨播放",
				"current": "目前字幕",
				"retry": "重試",
				"save": "儲存 TXT",
				"timedCaptions": "附時間的字幕",
				"invalidVod": "請開啟具有數字 ID 的 SOOP 回放。",
				"checking": "正在檢查回放資訊…",
				"loading": "正在載入字幕 · {count} 行",
				"count": "{count} 行",
				"failed": " · {failed}/{total} 段載入失敗",
				"empty": "沒有選定語言的字幕。",
				"noVodCaptions": "SOOP 未提供此回放的字幕。",
				"noMatches": "找不到相符的字幕。",
				"loadingLines": "正在載入字幕…",
				"vodError": "無法取得回放資訊。請檢查觀看權限及登入狀態。",
				"filesError": "無法讀取影片檔案資訊。",
				"jsonError": "無法讀取 JSON 回應。",
				"network": "網路請求失敗",
				"timeout": "請求逾時",
				"cancelled": "請求已取消",
				"listError": "回應中沒有字幕清單。",
				"segmentError": "無法讀取字幕區段長度。",
				"playFirst": "請先播放影片，再點選字幕。",
				"seekUnavailable": "播放器無法跳至指定時間。",
				"pressPlay": "已跳至字幕位置，請按下播放。",
				"seekTimeout": "無法確認跳轉。請等影片載入後再試。",
				"seekFailed": "跳轉失敗：{error}",
				"partial": "（僅含部分字幕）"
			}
		},
		th: {
			"label": "ไทย",
			"captionCode": "th_TH",
			"name": "เครื่องมือค้นหาคำบรรยาย SOOP VOD",
			"description": "ค้นหาคำบรรยายวิดีโอย้อนหลังของ SOOP ข้ามไปยังช่วงที่พบ และบันทึกเป็น TXT",
			"messages": {
				"captionTitle": "คำบรรยาย",
				"explorer": "เครื่องมือค้นหาคำบรรยาย",
				"menu": "เปิดหรือปิดเครื่องมือคำบรรยาย",
				"close": "ปิดเครื่องมือคำบรรยาย",
				"moveAboveChat": "ย้ายไปไว้เหนือแชต",
				"moveBelowChat": "ย้ายไปไว้ใต้แชต",
				"search": "ค้นหาคำบรรยายหรือเวลา",
				"captionLanguage": "ภาษาคำบรรยาย",
				"follow": "ตามการเล่น",
				"current": "คำบรรยายปัจจุบัน",
				"retry": "ลองใหม่",
				"save": "บันทึก TXT",
				"timedCaptions": "คำบรรยายพร้อมเวลา",
				"invalidVod": "เปิด SOOP VOD ที่มีรหัสเป็นตัวเลข",
				"checking": "กำลังตรวจสอบข้อมูล VOD…",
				"loading": "กำลังโหลดคำบรรยาย · {count} บรรทัด",
				"count": "{count} บรรทัด",
				"failed": " · โหลดไม่สำเร็จ {failed}/{total} ช่วง",
				"empty": "ไม่มีคำบรรยายในภาษาที่เลือก",
				"noVodCaptions": "SOOP ไม่มีคำบรรยายสำหรับ VOD นี้",
				"noMatches": "ไม่พบคำบรรยายที่ตรงกัน",
				"loadingLines": "กำลังโหลดคำบรรยาย…",
				"vodError": "โหลดข้อมูล VOD ไม่ได้ โปรดตรวจสอบสิทธิ์รับชมและสถานะเข้าสู่ระบบ",
				"filesError": "อ่านข้อมูลไฟล์วิดีโอไม่ได้",
				"jsonError": "อ่านการตอบกลับ JSON ไม่ได้",
				"network": "การเชื่อมต่อเครือข่ายล้มเหลว",
				"timeout": "หมดเวลารอการตอบกลับ",
				"cancelled": "ยกเลิกคำขอแล้ว",
				"listError": "การตอบกลับไม่มีรายการคำบรรยาย",
				"segmentError": "อ่านความยาวช่วงคำบรรยายไม่ได้",
				"playFirst": "เริ่มเล่นวิดีโอก่อนคลิกคำบรรยาย",
				"seekUnavailable": "เครื่องเล่นข้ามไปยังเวลาที่ขอไม่ได้",
				"pressPlay": "ข้ามไปยังคำบรรยายแล้ว กดเล่นเพื่อเล่นต่อ",
				"seekTimeout": "ยืนยันการข้ามเวลาไม่ได้ รอให้วิดีโอโหลดแล้วลองอีกครั้ง",
				"seekFailed": "ข้ามเวลาไม่สำเร็จ: {error}",
				"partial": "(คำบรรยายบางส่วน)"
			}
		},
		vi: {
			"label": "Tiếng Việt",
			"captionCode": "vi_VN",
			"name": "Trình duyệt phụ đề SOOP VOD",
			"description": "Tìm phụ đề video xem lại trên SOOP, chuyển đến thời điểm tương ứng và lưu tệp TXT.",
			"messages": {
				"captionTitle": "Phụ đề",
				"explorer": "Trình duyệt phụ đề",
				"menu": "Bật hoặc tắt trình duyệt phụ đề",
				"close": "Đóng trình duyệt phụ đề",
				"moveAboveChat": "Chuyển lên trên khung trò chuyện",
				"moveBelowChat": "Chuyển xuống dưới khung trò chuyện",
				"search": "Tìm phụ đề hoặc thời gian",
				"captionLanguage": "Ngôn ngữ phụ đề",
				"follow": "Theo dõi phát lại",
				"current": "Phụ đề hiện tại",
				"retry": "Thử lại",
				"save": "Lưu TXT",
				"timedCaptions": "Phụ đề theo thời gian",
				"invalidVod": "Mở SOOP VOD có ID dạng số.",
				"checking": "Đang kiểm tra thông tin VOD…",
				"loading": "Đang tải phụ đề · {count} dòng",
				"count": "{count} dòng",
				"failed": " · Lỗi {failed}/{total} đoạn",
				"empty": "Không có phụ đề bằng ngôn ngữ đã chọn.",
				"noVodCaptions": "SOOP không cung cấp phụ đề cho VOD này.",
				"noMatches": "Không tìm thấy phụ đề phù hợp.",
				"loadingLines": "Đang tải phụ đề…",
				"vodError": "Không tải được thông tin VOD. Hãy kiểm tra quyền xem và trạng thái đăng nhập.",
				"filesError": "Không đọc được thông tin tệp video.",
				"jsonError": "Không đọc được phản hồi JSON.",
				"network": "Yêu cầu mạng thất bại",
				"timeout": "Yêu cầu hết thời gian chờ",
				"cancelled": "Đã hủy yêu cầu",
				"listError": "Phản hồi không chứa danh sách phụ đề.",
				"segmentError": "Không đọc được độ dài đoạn phụ đề.",
				"playFirst": "Hãy phát video trước khi bấm vào phụ đề.",
				"seekUnavailable": "Trình phát không thể chuyển đến thời điểm đã chọn.",
				"pressPlay": "Đã chuyển đến phụ đề. Bấm Phát để tiếp tục.",
				"seekTimeout": "Không xác nhận được vị trí phát. Hãy chờ video tải rồi thử lại.",
				"seekFailed": "Không thể chuyển thời điểm: {error}",
				"partial": "(Chỉ có phụ đề một phần)"
			}
		},
		id: {
			"label": "Bahasa Indonesia",
			"captionCode": "id_ID",
			"name": "Penjelajah Takarir SOOP VOD",
			"description": "Cari takarir VOD SOOP, lompat ke bagian yang cocok, dan simpan sebagai TXT.",
			"messages": {
				"captionTitle": "Takarir",
				"explorer": "Penjelajah Takarir",
				"menu": "Buka atau tutup penjelajah takarir",
				"close": "Tutup penjelajah takarir",
				"moveAboveChat": "Pindah ke atas obrolan",
				"moveBelowChat": "Pindah ke bawah obrolan",
				"search": "Cari takarir atau waktu",
				"captionLanguage": "Bahasa takarir",
				"follow": "Ikuti pemutaran",
				"current": "Takarir saat ini",
				"retry": "Coba lagi",
				"save": "Simpan TXT",
				"timedCaptions": "Takarir bertanda waktu",
				"invalidVod": "Buka VOD SOOP dengan ID numerik.",
				"checking": "Memeriksa informasi VOD…",
				"loading": "Memuat takarir · {count} baris",
				"count": "{count} baris",
				"failed": " · {failed}/{total} segmen gagal",
				"empty": "Takarir dalam bahasa yang dipilih tidak tersedia.",
				"noVodCaptions": "SOOP tidak menyediakan takarir untuk VOD ini.",
				"noMatches": "Tidak ada takarir yang cocok.",
				"loadingLines": "Memuat takarir…",
				"vodError": "Informasi VOD tidak dapat dimuat. Periksa akses pemutaran dan status masuk.",
				"filesError": "Informasi berkas video tidak dapat dibaca.",
				"jsonError": "Respons JSON tidak dapat dibaca.",
				"network": "Permintaan jaringan gagal",
				"timeout": "Waktu tunggu permintaan habis",
				"cancelled": "Permintaan dibatalkan",
				"listError": "Respons tidak memuat daftar takarir.",
				"segmentError": "Durasi segmen takarir tidak dapat dibaca.",
				"playFirst": "Putar video terlebih dahulu sebelum mengeklik takarir.",
				"seekUnavailable": "Pemutar tidak dapat melompat ke waktu yang diminta.",
				"pressPlay": "Sudah melompat ke takarir. Tekan Putar untuk melanjutkan.",
				"seekTimeout": "Lompatan tidak dapat dikonfirmasi. Tunggu video dimuat, lalu coba lagi.",
				"seekFailed": "Gagal melompat: {error}",
				"partial": "(Transkrip sebagian)"
			}
		}
	};
	var captionLanguages = Object.values(locales_default);
	function selectLocale(languages) {
		for (const language of languages) {
			const [base, ...subtags] = language.toLowerCase().split("-");
			if (base === "zh") return subtags.some((tag) => [
				"hant",
				"tw",
				"hk",
				"mo"
			].includes(tag)) ? "zh-TW" : "zh-CN";
			if (Object.hasOwn(locales_default, base)) return base;
		}
		return "en";
	}
	var localeCode = selectLocale([
		...navigator.languages ?? [],
		navigator.language ?? "",
		document.documentElement.lang
	]);
	var locale = locales_default[localeCode];
	function t(key, values = {}) {
		return locale.messages[key].replace(/\{(\w+)\}/g, (_, field) => String(values[field] ?? ""));
	}
	(() => {
		"use strict";
		const MENU = t("menu");
		const ID = "soop-transcript-dock";
		const TRIGGER_ID = "soop-transcript-trigger";
		const CAPTION_LANGUAGE_KEY = "soop-transcript.caption-language";
		const RAIL_ORDER_KEY = "soop-transcript.rail-order";
		const page = _unsafeWindow;
		const requests = new Set();
		const cache = new Map();
		const rowByKey = new Map();
		let host, ui, trigger, opened = false, revealOnMount = false, generation = 0, currentId = "", loading = false;
		let rows = [], files = [], title = "", failed = [], done = 0, total = 0;
		let renderTimer = null, rowsDirty = false, activeButton = null, rendered = new Map();
		let seekSequence = 0, leadHighlight = null;
		let fittedChatHeight = null;
		let captionLanguage = captionLanguages[0].captionCode;
		let railOrder = "below";
		try {
			const saved = localStorage.getItem(CAPTION_LANGUAGE_KEY);
			if (captionLanguages.some((language) => language.captionCode === saved)) captionLanguage = saved;
			if (localStorage.getItem(RAIL_ORDER_KEY) === "above") railOrder = "above";
		} catch {}
		const vodId = () => location.pathname.match(/^\/player\/(\d+)(?:\/|$)/)?.[1] || "";
		const stamp = (seconds) => {
			const n = Math.max(0, Math.floor(seconds));
			return [
				Math.floor(n / 3600),
				Math.floor(n / 60) % 60,
				n % 60
			].map((v) => String(v).padStart(2, "0")).join(":");
		};
		function request(url, data) {
			return new Promise((resolve, reject) => {
				let handle;
				const finish = (fn) => (arg) => {
					requests.delete(handle);
					fn(arg);
				};
				handle = _GM_xmlhttpRequest({
					method: data ? "POST" : "GET",
					url,
					data,
					headers: data ? { "Content-Type": "application/x-www-form-urlencoded" } : {},
					timeout: 25e3,
					onload: finish((response) => {
						if (response.status < 200 || response.status >= 300) {
							reject(new Error("HTTP " + response.status));
							return;
						}
						try {
							resolve(JSON.parse(response.responseText));
						} catch {
							reject(new Error(t("jsonError")));
						}
					}),
					onerror: finish(() => reject(new Error(t("network")))),
					ontimeout: finish(() => reject(new Error(t("timeout")))),
					onabort: finish(() => reject(new Error(t("cancelled"))))
				});
				requests.add(handle);
			});
		}
		function cancel() {
			generation++;
			leadHighlight = null;
			clearTimeout(renderTimer);
			renderTimer = null;
			for (const request of requests) request.abort();
			requests.clear();
			loading = false;
		}
		function mountStyles() {
			const active = ".screen_mode #webplayer:has(#wrapping_side > #" + ID + "[data-placement=\"screen\"]:not([hidden]))";
			const rail = active + " #webplayer_contents > #wrapping_side";
			const fitted = "#webplayer #wrapping_side:has(> #" + ID + "[data-placement=\"rail\"]";
			const chat = " > .chatting_box > #chatting_area";
			const style = document.createElement("style");
			style.textContent = `
      #player #${TRIGGER_ID}{position:relative;display:grid;place-items:center;flex:0 0 32px;
        width:32px;height:32px;margin:0;padding:0;border:0;background:transparent;color:#fffe;
        line-height:1;cursor:pointer}
      #player #${TRIGGER_ID} svg{display:block;width:22px;height:22px;pointer-events:none}
      #player #${TRIGGER_ID}:hover{color:#fff}
      #player #${TRIGGER_ID}[aria-pressed="true"]{color:var(--soop-color-blue-kr-kr_skyblue500,#00c2ff)}
      #player #${TRIGGER_ID}:focus-visible{outline:2px solid currentColor;outline-offset:-2px;border-radius:6px}
      #player #${TRIGGER_ID}:is(:hover,:focus-visible) > .tooltip{display:block!important}
      ${fitted}[data-chat-fit]:not([hidden]))${chat}{
        height:var(--transcript-chat-height)!important;min-height:0!important;max-height:none!important;
      }
      ${fitted}[data-chat-fit]:not([hidden])) > .chatting_box > .move_handle.TnB{touch-action:none}
      ${active}{
        --transcript-screen-width:min(392px,42vw);
        --transcript-screen-height:min(48dvh,550px);
        --modeChatWidth:var(--transcript-screen-width)!important;
        --chatting_W:var(--transcript-screen-width)!important;
      }
      ${active}:not(.chat_open,.list_open,.chapter_open,.store_open){--transcript-screen-height:100%}
      ${active} #webplayer_contents,${active} #player_area{min-width:0!important}
      ${rail}{display:flex!important;flex:0 0 var(--transcript-screen-width)!important;
        width:var(--transcript-screen-width)!important;height:100dvh!important;
        min-height:0;gap:0;overflow:hidden!important}
      ${rail} > section.box{flex:1 1 0!important;min-height:0;height:auto!important;overflow:hidden}
      ${rail} > section.box :is(#chatting_area,#chapter_area,#list_area){
        flex:1 1 auto;min-height:0!important;max-height:100%!important;height:100%!important
      }
      ${rail} > #${ID}{flex:0 0 var(--transcript-screen-height);min-height:0;overflow:hidden}
    `;
			document.head.append(style);
		}
		function mountTrigger() {
			const controls = document.querySelector("#player .player_ctrlBox .right_ctrl");
			if (!controls) return;
			if (!trigger) {
				trigger = document.createElement("button");
				trigger.id = TRIGGER_ID;
				trigger.type = "button";
				trigger.lang = localeCode;
				trigger.setAttribute("aria-label", t("explorer"));
				trigger.setAttribute("aria-pressed", String(opened));
				trigger.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3"/>
          <path d="M7.5 8.5h9m-9 3.5h9m-9 3.5h5.5"/>
        </svg><span class="tooltip" aria-hidden="true"><span></span></span>`;
				trigger.querySelector(".tooltip span").textContent = t("explorer");
				trigger.addEventListener("pointerdown", (event) => event.stopPropagation());
				trigger.addEventListener("keydown", (event) => {
					if (event.key === " " || event.key === "Enter") event.stopPropagation();
				});
				trigger.addEventListener("click", (event) => {
					event.stopPropagation();
					toggle();
				});
			}
			const caption = controls.querySelector(":scope > .btn_caption");
			if (caption) {
				if (caption.nextElementSibling !== trigger) caption.after(trigger);
			} else if (trigger.parentElement !== controls) {
				const next = controls.querySelector(":scope > :is(.autoplay_box,.btn_statistics,.setting_box,.btn_screen_mode)");
				controls.insertBefore(trigger, next);
			}
		}
		function mount() {
			host = document.createElement("div");
			host.id = ID;
			host.hidden = true;
			host.lang = localeCode;
			const shadow = host.attachShadow({ mode: "open" });
			shadow.innerHTML = `
      <style>
        :host{
          --surface:var(--soop-mode-background-kr-kr_bgPrimary,#fff);
          --soft:var(--soop-mode-background-kr-kr_bgSecondary,#f6f6f9);
          --ink:var(--soop-mode-label-labelPrimary,#17191c);
          --muted:var(--soop-mode-label-labelSecondary,#525661);
          --border:var(--soop-mode-stroke-strokeSecondary,#d5d7dc);
          --hover:var(--soop-mode-action-kr-kr_actHoverTertiary,rgba(117,123,138,.1));
          --selected:var(--soop-mode-action-kr-kr_actHoverPrimary_blue,#e6f3ff);
          --accent:var(--soop-color-blue-kr-kr_blue500,#0182ff);
          display:block;box-sizing:border-box;width:100%;min-width:0;max-width:100%;
          color:var(--ink);font:13px/1.45 Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo',Arial,sans-serif;
          color-scheme:light;overflow-anchor:none
        }
        :host-context(html[dark="true"]){color-scheme:dark}
        :host([hidden]){display:none!important}
        *{box-sizing:border-box}
        [hidden]{display:none!important}
        .frame{padding:8px var(--transcript-right,0px) 0 var(--transcript-left,0px)}
        .panel{max-width:600px;background:var(--surface);border:1px solid var(--border);border-radius:16px;overflow:hidden;container-type:inline-size}
        :host(:is([data-placement=rail],[data-placement=screen])) .frame{padding:0}
        :host(:is([data-placement=rail],[data-placement=screen])) .panel{max-width:none}
        :host(:is([data-placement=rail],[data-placement=screen])) input[type=search]{flex-basis:100%}
        :host(:is([data-placement=rail],[data-placement=screen])) .follow-label{margin-inline-end:auto}
        :host([data-placement=screen]) .frame{height:100%}
        :host([data-placement=screen]) .panel{display:flex;flex-direction:column;height:100%;border-width:1px 0 0;border-radius:0}
        :host([data-placement=screen][data-rail-order=above]) .panel{border-width:0 0 1px}
        :host([data-placement=screen]) .list{flex:1 1 0;min-height:0;height:auto}
        .tools,.heading{display:flex;align-items:center;gap:8px;min-width:0}
        header{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px 8px;padding:8px 12px 10px;scroll-margin-bottom:min(112px,15vh)}
        h2{font-size:15px;font-weight:600;margin:0;white-space:nowrap}
        .status{min-width:0;color:var(--muted);font-size:12px;overflow-wrap:anywhere}
        .tools{grid-area:2/1/3/-1;flex-wrap:wrap;gap:6px}
        button,input,select{font:inherit}
        button{cursor:pointer;color:inherit;background:var(--soft);border:1px solid transparent;border-radius:8px;padding:5px 9px;white-space:nowrap}
        button:hover{background:var(--hover)}
        button:disabled{opacity:.45;cursor:default}
        button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
        .header-actions{grid-area:1/2;display:flex;align-items:center;gap:2px}
        .icon-button{position:relative;display:grid;place-items:center;width:30px;height:30px;padding:0;background:transparent;color:var(--muted);line-height:1}
        .icon-button:hover{background:var(--hover);color:var(--ink)}
        .icon-button svg{display:block;width:17px;height:17px}
        .close{font-size:19px}
        :host([data-rail-order=above]) .dock-position svg{transform:rotate(180deg)}
        .dock-tip{display:none;position:absolute;inset-inline-end:0;top:calc(100% + 3px);z-index:2;padding:7px 10px;border-radius:8px;background:rgba(23,25,28,.94);color:#fff;font-size:12px;line-height:1.2;pointer-events:none}
        .dock-position:is(:hover,:focus-visible) .dock-tip{display:block}
        input[type=search]{flex:1 1 126px;min-width:0;padding:5px 9px;background:var(--soft);color:inherit;border:1px solid var(--border);border-radius:8px}
        input[type=search]::placeholder{color:var(--muted)}
        .language{max-width:100%;padding:5px 6px;color:inherit;background:var(--soft);border:1px solid var(--border);border-radius:8px}
        .follow-label{display:flex;align-items:center;gap:4px;white-space:nowrap;color:var(--muted);padding:0 3px}
        .follow{accent-color:var(--accent);margin:0}
        .seek-status{margin:0;padding:0 12px 6px;color:var(--muted);font-size:12px}
        .list{position:relative;border-top:1px solid var(--border);height:clamp(260px,46vh,490px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;overflow-anchor:none}
        :host([data-chat-fit]) .list{height:var(--transcript-list-height)}
        .row{display:flex;align-items:baseline;gap:10px;width:100%;white-space:normal;text-align:left;border:0;border-radius:0;padding:7px 12px;background:transparent}
        .row:focus-visible{outline-offset:-2px}
        .time{color:var(--muted);font-size:12px;flex-shrink:0;font-variant-numeric:tabular-nums}
        .text{white-space:pre-wrap;overflow-wrap:anywhere;min-width:0}
        .row[aria-current=true]{background:var(--selected);box-shadow:inset 3px 0 var(--accent)}
        .empty{margin:0;padding:12px;color:var(--muted)}
        @container (max-width:365px){input[type=search]{flex-basis:100%}}
      </style>
      <div class="frame"><section class="panel" aria-label="${locale.name}">
        <header>
          <div class="heading"><h2>${t("captionTitle")}</h2><div class="status" role="status"></div></div>
          <div class="header-actions">
            <button class="dock-position icon-button" type="button" hidden>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="14" height="14" rx="2"/>
                <path d="M10 13V7m-2.5 2.5L10 7l2.5 2.5"/>
              </svg>
              <span class="dock-tip" aria-hidden="true"></span>
            </button>
            <button class="close icon-button" type="button" aria-label="${t("close")}">×</button>
          </div>
          <div class="tools">
            <input class="search" type="search" placeholder="${t("search")}" aria-label="${t("search")}">
            <select class="language" aria-label="${t("captionLanguage")}"></select>
            <label class="follow-label"><input class="follow" type="checkbox" checked>${t("follow")}</label>
            <button class="current" type="button" disabled>${t("current")}</button>
            <button class="retry" type="button" hidden>${t("retry")}</button>
            <button class="save" type="button" disabled>${t("save")}</button>
          </div>
        </header>
        <p class="seek-status" role="status" hidden></p>
        <div class="list" role="region" aria-label="${t("timedCaptions")}"></div>
      </section></div>`;
			const get = (name) => shadow.querySelector("." + name);
			ui = Object.fromEntries([
				"panel",
				"status",
				"list",
				"search",
				"language",
				"follow",
				"current",
				"retry",
				"save",
				"seek-status",
				"dock-position"
			].map((name) => [name, get(name)]));
			get("close").onclick = () => toggle(false);
			ui["dock-position"].onclick = () => {
				const focused = shadow.activeElement === ui["dock-position"];
				railOrder = railOrder === "above" ? "below" : "above";
				try {
					localStorage.setItem(RAIL_ORDER_KEY, railOrder);
				} catch {}
				updateRailOrder();
				revealOnMount = true;
				placePanel();
				if (focused) ui["dock-position"].focus({ preventScroll: true });
			};
			updateRailOrder();
			for (const language of captionLanguages) ui.language.add(new Option(language.label, language.captionCode));
			ui.language.value = captionLanguage;
			ui.language.onchange = () => {
				captionLanguage = ui.language.value;
				try {
					localStorage.setItem(CAPTION_LANGUAGE_KEY, captionLanguage);
				} catch {}
				load();
			};
			ui.search.oninput = () => {
				ui.list.scrollTop = 0;
				render();
			};
			ui.follow.onchange = () => sync(ui.follow.checked);
			ui.current.onclick = () => {
				if (ui.search.value) {
					ui.search.value = "";
					render();
				}
				sync(true);
			};
			ui.retry.onclick = () => failed.length ? retryFailed() : load();
			ui.save.onclick = save;
			ui.list.onclick = (event) => {
				const button = event.target.closest("button[data-key]");
				if (button) seek(rowByKey.get(button.dataset.key));
			};
			shadow.addEventListener("keydown", (event) => {
				event.stopPropagation();
				if (event.key === "Escape") {
					event.preventDefault();
					toggle(false);
				}
			});
			shadow.addEventListener("keyup", (event) => event.stopPropagation());
		}
		function updateRailOrder() {
			host.dataset.railOrder = railOrder;
			const label = t(railOrder === "above" ? "moveBelowChat" : "moveAboveChat");
			const button = ui["dock-position"];
			button.setAttribute("aria-label", label);
			button.querySelector(".dock-tip").textContent = label;
		}
		function placePanel() {
			const rail = document.querySelector("#webplayer_contents > #wrapping_side");
			const video = document.querySelector("#player_area > .htmlplayer_wrap");
			const screenMode = Boolean(rail?.closest(".screen_mode"));
			const railBox = rail?.getBoundingClientRect();
			const videoBox = video?.getBoundingClientRect();
			const viewportWidth = document.documentElement.clientWidth;
			const canUseRail = viewportWidth > 760 && videoBox?.width > 0 && railBox?.width >= 260 && railBox.left >= videoBox.right - 1 && railBox.right <= viewportWidth + 1 && railBox.top < videoBox.bottom;
			if (screenMode || canUseRail) {
				const related = rail.querySelector(":scope > .list_box");
				const chat = rail.querySelector(screenMode ? ":scope > section.box" : ":scope > .chatting_box");
				const next = railOrder === "above" ? chat || related : screenMode ? null : related;
				if (host.parentElement !== rail || host.nextElementSibling !== next) {
					if (host.parentElement === rail && typeof rail.moveBefore === "function") rail.moveBefore(host, next);
					else rail.insertBefore(host, next);
				}
			} else {
				const anchor = document.querySelector("#player_area > .player_bottom > .broadcast_information") || video;
				if (!anchor) {
					host.remove();
					return;
				}
				if (anchor.nextElementSibling !== host) anchor.after(host);
			}
			const placement = screenMode ? "screen" : canUseRail ? "rail" : "player";
			ui["dock-position"].hidden = placement === "player";
			if (host.dataset.placement !== placement) {
				host.dataset.placement = placement;
				if (ui.follow.checked) sync(true);
			}
			fitChatAbove(rail);
			if (placement === "player") fitPanel();
			if (revealOnMount && ui.panel.getBoundingClientRect().height) {
				revealOnMount = false;
				ui.panel.querySelector("header").scrollIntoView({
					block: "nearest",
					inline: "nearest"
				});
				if (placement === "player") fitPanel();
			}
		}
		function fitChatAbove(rail) {
			if (host.dataset.placement !== "rail" || railOrder !== "above") {
				delete host.dataset.chatFit;
				fittedChatHeight = null;
				return;
			}
			const chat = rail.querySelector(":scope > .chatting_box > #chatting_area");
			if (!chat?.offsetHeight) {
				delete host.dataset.chatFit;
				return;
			}
			const handle = chat.parentElement.querySelector(":scope > .move_handle.TnB");
			const panelBox = host.getBoundingClientRect();
			const chatBox = chat.getBoundingClientRect();
			const headerSpace = panelBox.height - ui.list.getBoundingClientRect().height;
			const gap = Math.max(0, chatBox.top - panelBox.bottom);
			const handleSpace = Math.max(0, (handle?.getBoundingClientRect().bottom ?? chatBox.bottom) - chatBox.bottom);
			const height = document.documentElement.clientHeight;
			const dockTop = Math.max(0, panelBox.top + window.scrollY);
			const available = Math.floor(height - dockTop - headerSpace - gap - handleSpace - 8);
			if (available < 120) {
				delete host.dataset.chatFit;
				return;
			}
			const preferredList = Math.min(490, Math.max(260, height * .46));
			const listHeight = Math.floor(Math.min(preferredList, available * .68, available - Math.min(170, available / 2)));
			const limit = available - listHeight;
			const chatHeight = fittedChatHeight === null ? limit : Math.min(limit, Math.max(Math.min(160, limit), fittedChatHeight));
			host.style.setProperty("--transcript-list-height", listHeight + "px");
			rail.style.setProperty("--transcript-chat-height", chatHeight + "px");
			host.dataset.chatFit = fittedChatHeight === null ? "auto" : "manual";
		}
		function resizeFittedChat(event) {
			if (!opened || !host?.dataset.chatFit || event.button !== 0) return;
			const handle = event.target.closest?.("#wrapping_side > .chatting_box > .move_handle.TnB");
			if (!handle) return;
			const chatBox = handle.parentElement;
			const chat = chatBox.querySelector(":scope > #chatting_area");
			if (!chat) return;
			event.preventDefault();
			event.stopPropagation();
			const startY = event.clientY;
			const height = chat.getBoundingClientRect().height;
			const pointer = event.pointerId;
			const rail = chatBox.parentElement;
			const gesture = new AbortController();
			handle.setPointerCapture(pointer);
			handle.addEventListener("pointermove", (move) => {
				if (move.pointerId !== pointer || !opened || !host.dataset.chatFit) return;
				const delta = move.clientY - startY;
				if (!delta) return;
				fittedChatHeight = Math.round(height + delta);
				fitChatAbove(rail);
			}, { signal: gesture.signal });
			handle.addEventListener("lostpointercapture", () => gesture.abort(), { once: true });
		}
		function fitPanel() {
			const viewport = document.documentElement;
			const box = host.getBoundingClientRect();
			const left = Math.max(0, box.left);
			const right = Math.min(viewport.clientWidth, box.right);
			const top = Math.max(0, box.top);
			const bottom = Math.min(viewport.clientHeight, box.bottom);
			const rightInset = Math.max(0, box.right - right);
			const limit = Math.min(right - 170, left + 450);
			let clearLeft = left;
			if (bottom > top) {
				const y = Math.floor(Math.min(top + 26, (top + bottom) / 2));
				for (let x = Math.ceil(left + 4); x < limit; x += 32) {
					const stack = document.elementsFromPoint(x, y);
					if (stack.indexOf(host) <= 0) continue;
					for (let el = stack[0]; el && !el.contains(host); el = el.parentElement) {
						if (![
							"fixed",
							"sticky",
							"absolute"
						].includes(getComputedStyle(el).position)) continue;
						const sidebar = el.getBoundingClientRect();
						if (sidebar.left > left + 96 || sidebar.right > limit || sidebar.height < 100 || sidebar.width < 45) continue;
						clearLeft = Math.max(clearLeft, sidebar.right + 8);
						x = Math.max(x, clearLeft - 32);
						break;
					}
				}
			} else return;
			host.style.setProperty("--transcript-left", Math.ceil(clearLeft - box.left) + "px");
			host.style.setProperty("--transcript-right", Math.ceil(rightInset) + "px");
		}
		function toggle(value = !opened) {
			if (!host) mount();
			opened = value;
			host.hidden = !opened;
			trigger?.setAttribute("aria-pressed", String(opened));
			revealOnMount = opened;
			if (!opened) {
				delete host.dataset.chatFit;
				fittedChatHeight = null;
				return;
			}
			placePanel();
			if (currentId !== vodId() || !loading && !rowByKey.size && !ui.status.textContent) load();
			else if (ui.follow.checked) sync(true);
		}
		function setSeekStatus(message) {
			const status = ui["seek-status"];
			status.textContent = message;
			status.hidden = !message;
		}
		function progress() {
			const count = rowByKey.size;
			const formatted = count.toLocaleString(localeCode);
			ui.status.textContent = loading ? t("loading", { count: formatted }) : count ? t("count", { count: formatted }) : t("empty");
			if (failed.length) ui.status.textContent += t("failed", {
				failed: failed.length,
				total
			});
			ui.retry.hidden = loading || !failed.length;
			ui.save.disabled = !count;
		}
		async function load() {
			cancel();
			const token = generation;
			currentId = vodId();
			rows = [];
			files = [];
			failed = [];
			done = total = 0;
			rowsDirty = false;
			title = "";
			rowByKey.clear();
			ui.search.value = "";
			ui.list.scrollTop = 0;
			ui.save.disabled = true;
			ui.retry.hidden = true;
			setSeekStatus("");
			loading = Boolean(currentId);
			render();
			if (!currentId) {
				ui.status.textContent = t("invalidVod");
				return;
			}
			ui.status.textContent = t("checking");
			try {
				const response = await request("https://api.m.sooplive.com/station/video/a/view", new URLSearchParams({
					nTitleNo: currentId,
					nApiLevel: "11",
					nPlaylistIdx: "0"
				}).toString());
				if (token !== generation) return;
				const data = response.data;
				if (Number(response.result) !== 1 || !Array.isArray(data?.files) || !data.files.length) throw new Error(t("vodError"));
				title = String(data.title || document.title);
				if (!data.subtitle_flag || data.subtitle_flag === "0") {
					loading = false;
					ui.status.textContent = t("noVodCaptions");
					render();
					return;
				}
				let offset = 0;
				files = data.files.map((file) => {
					const duration = Number(file.duration) / 1e3;
					if (!file.file_info_key || !Number.isFinite(duration) || duration <= 0) throw new Error(t("filesError"));
					const entry = {
						key: file.file_info_key,
						duration,
						offset
					};
					offset += duration;
					return entry;
				});
				const tasks = files.map((file) => ({
					file,
					start: 0
				}));
				total = tasks.length;
				await runTasks(tasks, token);
			} catch (error) {
				if (token !== generation) return;
				loading = false;
				ui.status.textContent = error.message;
				ui.retry.hidden = false;
				render();
			}
		}
		async function getChunk(id, language, file, start) {
			const key = JSON.stringify([
				id,
				language,
				file.key,
				start
			]);
			if (cache.has(key)) return cache.get(key);
			const query = new URLSearchParams({
				lang: language,
				fileInfoKey: file.key,
				startTime: String(start)
			});
			const data = await request("https://translate-api.sooplive.com/subtitle/vod/" + id + "?" + query);
			if (!Array.isArray(data?.list)) throw new Error(t("listError"));
			if (start === 0 && (!Number.isFinite(Number(data.threshold)) || Number(data.threshold) <= 0)) throw new Error(t("segmentError"));
			if (cache.size >= 150) cache.delete(cache.keys().next().value);
			cache.set(key, data);
			return data;
		}
		function addChunk(file, data) {
			for (const item of data.list) {
				const pos = Number(item.pos);
				if (!Number.isFinite(pos) || pos < 0 || pos > file.duration || typeof item.msg !== "string") continue;
				const key = JSON.stringify([
					file.key,
					pos,
					item.msg
				]);
				if (rowByKey.has(key)) continue;
				const time = file.offset + pos;
				rowByKey.set(key, {
					key,
					time,
					fileKey: file.key,
					pos,
					text: item.msg,
					searchText: item.msg.toLocaleLowerCase(),
					stamp: stamp(time)
				});
				rowsDirty = true;
			}
		}
		async function runTasks(initialTasks, token) {
			let tasks = initialTasks;
			const id = currentId;
			const language = captionLanguage;
			progress();
			while (tasks.length && token === generation) {
				const nextTasks = [];
				let cursor = 0;
				await Promise.all(Array.from({ length: Math.min(3, tasks.length) }, async () => {
					while (cursor < tasks.length && token === generation) {
						const task = tasks[cursor++];
						try {
							const data = await getChunk(id, language, task.file, task.start);
							if (token !== generation) return;
							addChunk(task.file, data);
							done++;
							if (task.start === 0) {
								const step = Number(data.threshold);
								for (let start = step; start < task.file.duration; start += step) nextTasks.push({
									file: task.file,
									start
								});
							}
						} catch {
							if (token !== generation) return;
							failed.push(task);
						}
						progress();
						if (rowsDirty && renderTimer === null) renderTimer = setTimeout(() => {
							renderTimer = null;
							render();
						}, 180);
					}
				}));
				if (token !== generation) return;
				total += nextTasks.length;
				tasks = nextTasks;
			}
			if (token !== generation) return;
			clearTimeout(renderTimer);
			renderTimer = null;
			loading = false;
			render();
			progress();
		}
		function retryFailed() {
			if (loading) return;
			const tasks = failed;
			failed = [];
			loading = true;
			runTasks(tasks, generation);
		}
		function orderedRows() {
			if (rowsDirty) {
				rows = [...rowByKey.values()].sort((a, b) => a.time - b.time || b.pos - a.pos);
				rowsDirty = false;
			}
			return rows;
		}
		function render() {
			const query = ui.search.value.trim().toLocaleLowerCase();
			const fragment = document.createDocumentFragment();
			const nextRendered = new Map();
			const previousKey = activeButton?.dataset.key;
			const scroll = ui.list.scrollTop;
			const focusedKey = host.shadowRoot.activeElement?.dataset.key;
			const visibleAnchor = !query && scroll > 0 ? [...rendered.values()].find((button) => button.offsetTop + button.offsetHeight > scroll) : null;
			const anchorOffset = visibleAnchor ? visibleAnchor.offsetTop - scroll : 0;
			for (const row of orderedRows()) {
				if (query && !row.searchText.includes(query) && !row.stamp.includes(query)) continue;
				const button = rendered.get(row.key) || createRow(row);
				button.removeAttribute("aria-current");
				nextRendered.set(row.key, button);
				fragment.append(button);
			}
			if (!nextRendered.size) {
				const empty = document.createElement("p");
				empty.className = "empty";
				empty.textContent = query ? t("noMatches") : loading ? t("loadingLines") : t("empty");
				fragment.append(empty);
			}
			rendered = nextRendered;
			ui.list.replaceChildren(fragment);
			const nextAnchor = visibleAnchor && rendered.get(visibleAnchor.dataset.key);
			ui.list.scrollTop = nextAnchor ? nextAnchor.offsetTop - anchorOffset : scroll;
			if (focusedKey) rendered.get(focusedKey)?.focus({ preventScroll: true });
			activeButton = null;
			sync(false, previousKey);
		}
		function createRow(row) {
			const button = document.createElement("button");
			button.type = "button";
			button.className = "row";
			button.dataset.key = row.key;
			const time = document.createElement("span");
			time.className = "time";
			time.textContent = row.stamp;
			const text = document.createElement("span");
			text.className = "text";
			text.textContent = row.text;
			button.append(time, text);
			return button;
		}
		function playerPosition() {
			const video = document.querySelector("video#video");
			const controller = page.vodCore?.playerController;
			const index = Number(controller?.playIdx ?? controller?._playIdx ?? 0);
			const coreKey = page.vodCore?.fileItems?.[index]?.fileInfoKey;
			const file = coreKey ? files.find((entry) => entry.key === coreKey) : files[index];
			return {
				video,
				file,
				fileKey: coreKey || file?.key
			};
		}
		function rowAt(time) {
			let lo = 0;
			let hi = rows.length;
			while (lo < hi) {
				const mid = lo + hi >>> 1;
				if (rows[mid].time <= time) lo = mid + 1;
				else hi = mid;
			}
			return rows[lo - 1];
		}
		function sync(forceCenter = false, previousKey = activeButton?.dataset.key) {
			if (!opened) return;
			const { video, file } = playerPosition();
			let row;
			if (file && video && video.readyState >= 1 && Number.isFinite(video.currentTime)) {
				const time = file.offset + video.currentTime;
				row = rowAt(time);
				if (leadHighlight) {
					if (time >= leadHighlight.start && time < leadHighlight.end) row = rowByKey.get(leadHighlight.key) || row;
					else leadHighlight = null;
				}
			}
			ui.current.disabled = !row;
			const button = row ? rendered.get(row.key) : null;
			if (button !== activeButton) {
				activeButton?.removeAttribute("aria-current");
				button?.setAttribute("aria-current", "true");
				activeButton = button;
			}
			if (!button) return;
			if (forceCenter || ui.follow.checked && !ui.search.value.trim() && previousKey !== row.key) ui.list.scrollTop = button.offsetTop - (ui.list.clientHeight - button.offsetHeight) / 2;
		}
		async function seek(row) {
			if (!row) return;
			const core = page.vodCore;
			const initial = playerPosition();
			if (!initial.video?.currentSrc || !Number.isFinite(initial.video.duration)) {
				setSeekStatus(t("playFirst"));
				return;
			}
			const sequence = ++seekSequence;
			const token = generation;
			leadHighlight = null;
			const isCurrent = () => sequence === seekSequence && token === generation;
			setSeekStatus("");
			try {
				const coreFiles = core?.fileItems;
				const targetIndex = coreFiles?.findIndex((file) => file.fileInfoKey === row.fileKey) ?? -1;
				const timeline = targetIndex >= 0 ? coreFiles.map((file) => ({
					key: file.fileInfoKey,
					duration: Number(file.duration)
				})) : files;
				const subtitleTime = targetIndex >= 0 ? timeline.slice(0, targetIndex).reduce((sum, file) => sum + file.duration, 0) + row.pos : row.time;
				const target = Math.max(0, subtitleTime - 2);
				let targetOffset = 0;
				let expectedKey = row.fileKey;
				let expectedPos = Math.max(0, row.pos - 2);
				for (const file of timeline) {
					if (target < targetOffset + file.duration) {
						expectedKey = file.key;
						expectedPos = target - targetOffset;
						break;
					}
					targetOffset += file.duration;
				}
				if (typeof core?.seek === "function") core.seek(target);
				else if (initial.fileKey === expectedKey) initial.video.currentTime = expectedPos;
				else throw new Error(t("seekUnavailable"));
				const deadline = Date.now() + 15e3;
				while (Date.now() < deadline && isCurrent()) {
					const current = playerPosition();
					if (current.fileKey === expectedKey && current.video?.readyState >= 2 && !current.video.seeking && Math.abs(current.video.currentTime - expectedPos) < 3) {
						const time = current.file ? current.file.offset + current.video.currentTime : row.time;
						if (time < row.time) leadHighlight = {
							key: row.key,
							start: time,
							end: row.time
						};
						sync();
						try {
							await current.video.play();
							if (isCurrent()) setSeekStatus("");
						} catch {
							if (isCurrent()) setSeekStatus(t("pressPlay"));
						}
						return;
					}
					await new Promise((resolve) => setTimeout(resolve, 150));
				}
				if (isCurrent()) setSeekStatus(t("seekTimeout"));
			} catch (error) {
				if (isCurrent()) setSeekStatus(t("seekFailed", { error: error.message }));
			}
		}
		function save() {
			const partial = loading || failed.length || done < total ? t("partial") + "\n" : "";
			const lines = orderedRows().map((row) => "[" + row.stamp + "] " + row.text);
			const text = title + "\nhttps://vod.sooplive.com/player/" + currentId + "\n" + partial + "\n" + lines.join("\n");
			const url = URL.createObjectURL(new Blob(["﻿", text], { type: "text/plain;charset=utf-8" }));
			const link = document.createElement("a");
			link.href = url;
			link.download = "SOOP_" + currentId + "_" + captionLanguage + ".txt";
			link.click();
			setTimeout(() => URL.revokeObjectURL(url), 1e4);
		}
		mountStyles();
		mountTrigger();
		_GM_registerMenuCommand(MENU, () => toggle());
		document.addEventListener("pointerdown", resizeFittedChat, true);
		window.addEventListener("resize", () => {
			if (opened) placePanel();
		});
		for (const event of [
			"timeupdate",
			"seeked",
			"loadedmetadata"
		]) document.addEventListener(event, ({ target }) => {
			if (opened && target.matches?.("video#video")) sync();
		}, true);
		setInterval(() => {
			mountTrigger();
			if (!host) return;
			if (currentId !== vodId()) {
				if (opened) {
					placePanel();
					load();
				} else if (currentId) {
					cancel();
					currentId = "";
					ui.status.textContent = "";
				}
			}
			if (opened) {
				placePanel();
				sync();
			}
		}, 500);
	})();
})();
