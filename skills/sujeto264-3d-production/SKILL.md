---
name: sujeto264-3d-production
description: Quy trình sản xuất chuẩn Kênh 3 @Sujeto264 Cel-3D (8–20 phút / 72 cảnh A->B->C->D->E, EDSA Đô-la Xanh, IndexTTS giọng 7 + SFX sạch 0 tiếng è, tiếp xúc tay-đạo cụ 1:1, xuất 1080p + Vietsub) kèm lộ trình 15 tập, bộ mẫu Tập 01 v5 và công cụ đồng bộ 1 lệnh sync_knowledge.py qua GitHub sang máy chủ. Dùng khi sản xuất tập mới cho @Sujeto264 hoặc đồng bộ kiến thức giữa máy làm việc và máy chủ.
---

# Quy Trình Sản Xuất Kênh 3 (`@Sujeto264`) & Đồng Bộ Kiến Thức

> Mọi tài liệu chi tiết, lịch sử tập đã làm, lộ trình 15 tập và bộ mã mẫu Tập 01 v5 đều nằm gọn trong plugin này và được đồng bộ trực tiếp qua GitHub sang máy chủ bằng 1 lệnh.

## 1. Tài liệu & Bộ mẫu đi kèm trong Plugin

- **Quy trình chuẩn đầy đủ (`A → B → C → D → E`, hành văn, SFX, EDSA, 7 bước):** [`../../references/QUY-TRINH-SAN-XUAT.md`](../../references/QUY-TRINH-SAN-XUAT.md)
- **Định danh kênh & Lịch sử các tập đã xuất bản:** [`../../references/CHANNEL.md`](../../references/CHANNEL.md)
- **Lộ trình 15 tập & phân tích đối thủ / từ khóa / bình luận:** [`../../references/roadmap-15-episodes.md`](../../references/roadmap-15-episodes.md)
- **Ngôn ngữ góc máy & Đạo diễn khung hình 3D (từ `AustinZ21/cinematic-skills`):** [`../../references/camera-language-cinematic.md`](../../references/camera-language-cinematic.md)
- **Bộ mẫu chạy thực tế mới nhất (`Tập 01 v5 — 72 cảnh, 10:45`):** [`../../templates/ep01-v5-reference/`](../../templates/ep01-v5-reference/) (`build_shots.py`, `part1/2_script.json`, `seo-youtube.json`, `sfx_cues.json`, `src_helpers.js`, `src_hook.js`, `src_act1/2/3.js`).

## 2. Quy trình 7 bước làm tập tiếp theo (`8–20 phút`, chuẩn `72` cảnh)

1. **Chọn tập & Soạn kịch bản (`part1_script.json` `1..36`, `part2_script.json` `37..72`, `seo-youtube.json`, `sfx_cues.json`):**
   - Áp dụng cấu trúc 5 tầng `A (6) -> B (4) -> C 4 chặng (48) -> D (8) -> E (6)` với `split_shots: 1, no_split: true`.
   - `seo-youtube.json` bắt buộc có đủ: `title`, `title_ab`, `tags`, `chapters`, `description`, `thumbnail_prompt` (prompt tạo thumbnail 16:9 chuẩn Cel-3D `@Sujeto264`, 0 máu me/thương hiệu) và `comments` (3 bình luận tiếng Tây Ban Nha ghim/tương tác).
   - Rà soát tự động bằng Python: `72` ID liên tục, `0` chữ số `\d` trong `tts_text`, `0` từ khóa cấm EDSA/thương hiệu, mọi dòng `vi_lines <= 72` ký tự.
2. **Tạo voice IndexTTS đa vai (`--roles "narrador=7,sujeto=9,doctora=10"`) & Kiểm nghiệm 3 tầng:**
   ```powershell
   $ep = 'production/video-3d-claude/kenh-3-sujeto264/<slug-tap>'
   python production/video-3d-claude/studio/tools/fetch_indextts.py --project $ep --voice-id 7 --roles "narrador=7,sujeto=9,doctora=10" --project-name kenh3-<slug>-72; if ($LASTEXITCODE -ne 0) { exit 1 }
   ```
   - Hỗ trợ phân vai rõ ràng: `narrador=7` (dẫn chuyện chính), `sujeto=9` (cảm nhận ngôi thứ nhất của `S-264`), `doctora=10` (thoại bác sĩ lâm sàng).
   - Xác nhận `gate_passed = True`, `failed = []`, tổng thời lượng nằm trong **`480s..1200s` (`8–20 phút`)**; mở nghe trực tiếp bằng `read_file` các file `.wav` từng được `qa_voice.py` xử lý/cảnh báo.
3. **Trộn SFX sạch & Đồng bộ 7 chương SEO:**
   ```powershell
   python production/video-3d-claude/studio/tools/mix_sfx.py --project $ep; if ($LASTEXITCODE -ne 0) { exit 1 }
   ```
   - Cập nhật 7 mốc `timestamp` trong `seo-youtube.json` theo `timeline.json`. Cấm mọi sóng sin rè `46–62 Hz` / `3150 Hz`.
4. **Lập trình Cel-3D, Nhép Miệng 1:1 & Biểu Cảm (`build_shots.py`):**
   - Tái sử dụng mẫu `src_helpers.js`, `src_hook.js`, `src_act1/2/3.js` trong [`../../templates/ep01-v5-reference/`](../../templates/ep01-v5-reference/); bảo đảm hàm thuần `update(t, k)`, `K.rng(seed)`, tắt hoàn toàn thanh tiến độ đầu khung (`chapterBar: null`), không xuyên bàn, tay chạm đúng mép ngoài đạo cụ.
   - **Chống nhấp nháy sàn & lát cắt X-Ray `y=0`:** Truyền `grass: floorHex` trong `labOutdoor`, bỏ khối sàn `y = -0.12` đồng phẳng, và bật `pitchBlack: true` cho cảnh không gian tối / X-Ray để ẩn mặt phẳng `400×400`.
   - **Nhép miệng 1:1 & Biểu cảm 11 mood:** Xuất `speaker`, `emotion`, `lip` (`lip_visemes` `15fps`) trong `META72` -> `subj.drawFace({ meta, ... })` (11 sắc thái + 4 khẩu hình) và `V.syncDoc(doc, meta, t)` cho mọi cảnh thoại `doctora` (đặt góc máy 3/4 thấy rõ mặt bác sĩ).
   - **Góc máy điện ảnh (`camera-language-cinematic.md`):** Tối đa `1` chuyển động máy chính/shot có điểm đầu–dừng qua `smooth(a, b, k)`; xen kẽ cảnh `Static` khi thoại bận rộn; giữ trục `180°` đối thoại & thiết lập cảnh rộng có vật tham chiếu tỷ lệ trước khi cắt cận.
5. **QA Tầng 1 Tiền-Render Playwright & Soi 72 ảnh tĩnh 1080p trước render:**
   ```powershell
   python "$ep/build_shots.py"; if ($LASTEXITCODE -ne 0) { exit 1 }
   node production/video-3d-claude/studio/tools/qa_webgl_precheck.js $ep --expect-no-cbar --write-stills --strip-shots auto; if ($LASTEXITCODE -ne 0) { exit 1 }
   python .agents/plugins/youtube-3d-studio/skills/youtube-3d-production-pipeline/scripts/make_stills_sheets.py --project $ep --expected-shots 72 --prefix review; if ($LASTEXITCODE -ne 0) { exit 1 }
   ```
   - Kiểm tra `$ep/qa_precheck/report.json` (`passed: true`, `0` lỗi console/WebGL/HUD), rồi mở tất cả `review_sheet_1..3.jpg` lẫn `qa_precheck/strip_sheet_*.jpg` bằng `read_file`, sửa sạch mọi lỗi trước khi chạy GPU render.
6. **Render Full HD `1920×1080@30fps` (tuần tự 1 GPU) & Xuất `-vi.srt` (Video Code):**
   ```powershell
   node production/video-3d-claude/studio/render.js $ep --audio "$ep/voice_sfx.mp3" --out <slug>.mp4; if ($LASTEXITCODE -ne 0) { exit 1 }
   python .agents/plugins/youtube-3d-studio/skills/youtube-3d-production-pipeline/scripts/build_vietsub_template.py --project $ep --channel 2 --slug <slug> --srt-only; if ($LASTEXITCODE -ne 0) { exit 1 }
   ```
   - Dùng `--srt-only` khi đẩy hệ thống Video Code API (không cần render bản đốt cứng `-vietsub.mp4`); bỏ `--srt-only` nếu cần xuất file `-vietsub.mp4` độc lập.
7. **Kiểm nghiệm đầu ra, đẩy Video Code API & Cập nhật lịch sử kênh:**
   - Kiểm tra `ffprobe` (`1920×1080`, `30/1`, lệch A/V `<= 0.10s`), soi ảnh trích từ video xuất xưởng qua `read_file`, xóa PNG tạm, đẩy MP4 sạch + `-vi.srt` + SEO (`thumbnail_prompt` & `comments`) bằng `production/video-3d-claude/kenh-3-sujeto264/tools/upload_video_code.py` (hỗ trợ `--push-only` khi chỉ cập nhật metadata), cập nhật `production/video-3d-claude/kenh-3-sujeto264/CHANNEL.md`, rồi đồng bộ ngay lên GitHub.

## 3. Đồng bộ kiến thức sang máy chủ (1 lệnh)

- **Bên máy chính (mỗi khi có chỉnh sửa quy trình, lịch sử tập mới hoặc mẫu code):**
  ```powershell
  python .agents/plugins/sujeto264-3d-knowledge/scripts/sync_knowledge.py push -m "update: mo ta thay doi"; if ($LASTEXITCODE -ne 0) { exit 1 }
  ```
- **Trên máy chủ (kéo bản mới nhất & đồng bộ file quy chuẩn sang workspace mà không chạm file video/tập đang render):**
  ```powershell
  python .agents/plugins/sujeto264-3d-knowledge/scripts/sync_knowledge.py pull --apply-workspace; if ($LASTEXITCODE -ne 0) { exit 1 }
  ```
- **Kiểm tra lệch giữa workspace hiện tại và bản đã đóng gói:**
  ```powershell
  python .agents/plugins/sujeto264-3d-knowledge/scripts/sync_knowledge.py status
  ```
