# Quy Chuẩn Bắt Buộc Kênh 3 — `Sujeto 264 3D` (`@Sujeto264`)

> Áp dụng riêng cho thư mục `production/video-3d-claude/kenh-3-sujeto264/`. Không trộn quy chuẩn hay mã nguồn sang Kênh 1 (`@ExperimentoYSi`), Kênh 2 (`@MundoHipotesis`) hay thư mục 2D cũ (`production/video-2d-claude/kenh-Sujeto264/`).

## 1. Thời lượng & Cấu trúc Dẫn truyện Bắt buộc (`A → B → C → D → E`)
- **Thời lượng xuất xưởng:** **`8 – 20 phút`** (khuyến nghị **`10 – 12 phút` = `72` đoạn** `part1_script.json` `1..36` + `part2_script.json` `37..72`, `split_shots: 1, no_split: true` -> `72` cảnh 3D liên tục; tập chuyên sâu `15 – 20 phút` dùng `100 – 135` đoạn).
- **Khung 5 tầng không khoảng chết:** `[A: Hook 6 nhịp]` -> `[B: Mốc bình thường + đồng hồ]` -> `[C: Vòng lặp Leo thang 4 chặng (Tác động lên S-264 ⇄ Chuyện thật ⇄ X-Ray ⇄ Re-hook)]` -> `[D: Điểm gãy sinh tồn]` -> `[E: Dư chấn, Phản tư & Móc nối tập kế tiếp]`.
- **Ngôn ngữ & Hành văn:** `Español Neutro` ngôi thứ hai (`"tú"`), thì hiện tại (`Presente`), câu ngắn `12–18` từ, miêu tả giác quan thực tế (*Show, don't tell*), giải thích ngay thuật ngữ khoa học bằng hình ảnh đời thường; **cấm dùng chữ số `\d` trong `tts_text`**; `vi_lines` tối đa `72` ký tự/dòng.

## 2. Đô-la Xanh (EDSA) & Mỹ thuật Nhân vật `S-264`
- **Câu mở 0:00–0:07:** Đóng khung rõ *"En esta simulación médica en tres dimensiones..."*.
- **Từ ngữ cấm tuyệt đối (kịch bản, tiêu đề, mô tả, tag, mã JS):** `tortura`, `mortal`, `suicidio`, `sangre`, `reto extremo`, `agonía`, `muerte segura`, cùng tên/logo thương hiệu (`Starlink`, `SpaceX`, `Google`, `Boeing`, `Airbus`, `Coca-Cola`, `Pepsi`, `Starbucks`).
- **Tạo hình `S-264`:** Giữ nguyên thẻ ngực **`S-264`** viền đen sọc đỏ + đèn **Bio-LED**; không vẽ máu me, vết thương hở hay chi tiết phản cảm.

## 3. Giọng đọc & Âm thanh Sạch
- **Chỉ dùng giọng IndexTTS thực:** `--voice-id 7` (*Isaak*) qua `studio/tools/fetch_indextts.py`, bắt buộc đạt cổng QA 3 tầng `qa_voice.py` (`gate_passed = true`, `failed_ids = []`, `-16 LUFS`), nghe kiểm chứng trực tiếp file `.wav` các đoạn từng tái tạo/gắn cờ bằng `read_file`.
- **Cấm tuyệt đối tiếng `è è` / ù tai kéo dài:** Không tạo sóng sin nền `46–62 Hz` hay `3150 Hz`. Mọi tập trộn `voice.mp3` với danh sách hiệu ứng ngắn `sfx_cues.json` qua `studio/tools/mix_sfx.py` tạo `voice_sfx.mp3` chuẩn `-16 LUFS` (lệch thời lượng `<= 0.05s`).

## 4. Lập trình Three.js Cel-3D & Kiểm nghiệm 1080p
- **Hàm thuần tất định:** Mọi `update(t, k)` chỉ tính theo `t` và `k`; **cấm `Math.random`** (dùng `K.rng(seed)`), cấm cộng dồn trạng thái qua từng frame.
- **Chống xuyên bàn & Tiếp xúc vật lý 1:1:** Giữ khoảng cách an toàn khỏi mặt bàn (`subjZ/docZ ± 0.22` ngoài `deskZ ± deskDepth/2`), truyền `noDesk: true` cho mọi cảnh X-Ray; mọi đạo cụ di chuyển phải có tay nhân vật trực tiếp đẩy, cầm hoặc chạm đúng mép ngoài (cấm vật tự trôi/bay, cấm tay đâm xuyên ly/chất lỏng, cấm điện cực lún qua mép tóc).
- **QA 2 tầng & Soi 100% ảnh tĩnh trước khi render MP4:** Chạy kiểm tra Tiền-Render WebGL bằng Playwright: `node production/video-3d-claude/studio/tools/qa_webgl_precheck.js <du-an> --expect-no-cbar --write-stills --strip-shots auto` để khẳng định `0` lỗi WebGL/console/HUD (`qa_precheck/report.json`), ghép `review_sheet_1..3.jpg` bằng `make_stills_sheets.py` và mở xem toàn bộ `review_sheet_1..3.jpg` cùng `qa_precheck/strip_sheet_*.jpg` bằng `read_file` để sửa sạch lỗi cắt đầu mép trên (tắt hoàn toàn `chapterBar: null`), tràn khung, dính bàn, lỗi khẩu hình trước khi render video.
- **Ngôn ngữ góc máy điện ảnh (`references/camera-language-cinematic.md`):** Tối đa `1` chuyển động máy chính/shot có biên bắt đầu–dừng qua `smooth(a, b, k)`; chủ động xen kẽ `Static` ở cảnh thoại `doctora`/bảng số bận rộn; giữ trục `180°` đối thoại `S-264 ⇄ Doctora` & hướng dòng chảy trái→phải; chọn `FOV` có chủ đích (`24–28` cận tâm lý, `30–34` trung cảnh, `38–44` toàn cảnh có vật tham chiếu tỷ lệ & 3 tầng chiều sâu).
- **Xuất xưởng bắt buộc `1920×1080@30fps` + Vietsub `.ass` UTF-8 BOM:** Lệnh PowerShell nối bằng `; if ($LASTEXITCODE -ne 0) { exit 1 }` (**cấm dùng `&&`**); chạy tối đa `1` tiến trình GPU cùng lúc; kiểm nghiệm `ffprobe` cả 2 file MP4 (`1920×1080`, `30/1`, lệch A/V `<= 0.10s`) và soi ảnh trích từ bản `-vietsub.mp4` trước khi bàn giao.
