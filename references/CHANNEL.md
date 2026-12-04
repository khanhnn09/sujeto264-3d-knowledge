# Kênh 3 — `Sujeto 264 3D` (`@Sujeto264`) (`kenh-3-sujeto264/`)

> Bộ quy chuẩn nhận diện riêng cho **Kênh 3 (`@Sujeto264` phiên bản Cel-3D)** — chuyển toàn bộ nội dung giải phẫu – sinh học cực hạn sang phong cách **Cel-3D Three.js** (`K.sujetoChar`), bỏ hoàn toàn 2D, giữ nguyên tuyến giọng đọc đa vai `IndexTTS` từ kênh 2D cũ và bổ sung kỷ luật **nhép miệng 1:1 theo sóng âm thực (`lip_visemes`)** + **tương tác đối thoại 3D trực tiếp giữa các nhân vật**. Dùng chung engine tại [`studio/`](../studio/) và kho giọng tại [`voices/`](../voices/).
>
> **Quy trình dẫn truyện & sản xuất chuẩn (v4 — `A → B → C → D → E` & EDSA Đô-la Xanh):** Xem đầy đủ tại [`QUY-TRINH-SAN-XUAT.md`](./QUY-TRINH-SAN-XUAT.md).

## 1. Định vị nội dung & khán giả
- **Tên kênh & Handle:** `Sujeto 264` (`@Sujeto264`).
- **Ngách chủ lực:** Giải phẫu – Y sinh học cực hạn & Phép thử sinh lý cơ thể con người (*Biología Humana Extrema / "¿Qué pasa si tu cuerpo...?"*).
- **Ngôn ngữ kịch bản:** `Español Neutro` phổ thông dễ hiểu (Luật #10 — câu ngắn gọn, giải thích mọi khái niệm sinh học ngay bằng hình ảnh đời thường gần gũi, tránh từ vùng miền, tuyệt đối không dùng chữ số trong `tts_text`).
- **Tính kế thừa & cách ly:** Tuyệt đối không sửa thư mục 2D cũ (`production/video-2d-claude/kenh-Sujeto264/`) hay các kênh 3D khác (`kenh-1-experimento-y-si/`, `kenh-2-mundo-hipotesis/`).

## 2. Hệ thống Nhân vật Cel-3D & Tuyến Giọng 2D Cũ (`K.sujetoChar`)

| Vai diễn (`speaker`) | Tên nhân vật | Tạo hình Cel-3D (`studio/kit.js` → `K.sujetoChar`) | Mã giọng `IndexTTS` (Kế thừa 2D) | Quy tắc diễn xuất & nhép miệng 1:1 |
| :--- | :--- | :--- | :---: | :--- |
| `narrador` | **El Narrador** | Hoodie Cel-3D **Xanh Ngọc (`0x16a88c`)** có mũ trùm 3D + dây rút trắng, viền đế cyan, mắt trái mang **tia sáng 4 cánh cyan (`#22d3ee`)**. | **`7`** *(Isaak - Cuốn Hút)* | Giữ vai trò dẫn dắt thí nghiệm; chỉ nhép miệng (`lipAt`) ở shot `speaker === 'narrador'`. |
| `sujeto` | **Sujeto S-264** | Bộ đồ thí nghiệm **Cam Hổ Phách (`0xe8642c`)**, thẻ ngực **`S-264`** + đèn LED sinh học, tóc xù 3D góc cạnh, đai điện não đồ **EEG 3 điện cực phát sáng** (`setBioAlert`), quầng thâm mắt tăng dần theo giờ mất ngủ (`fatigue`). | **`9`** *(voice-01 Nam ấm áp tự nhiên)* | Vật chủ thí nghiệm tự thuật triệu chứng ngôi thứ nhất; khi không nói phải ngậm miệng (`talk = 0`) và quay đầu phản ứng nhìn người đang nói. |
| `doctora` | **La Doctora** | Áo blouse trắng y khoa (`0xf1f5f9`) khoác ngoài áo scrub xanh cổ vịt, thẻ tên, ống nghe 3D vòng cổ, tóc búi sau gáy, kính cận gọng đen 3D. | **`10`** *(María chuyên nghiệp)* | Bác sĩ giám sát lâm sàng đối thoại cảnh báo trực tiếp với `Sujeto S-264` và `El Narrador`. |

### Kỷ luật Nhép Miệng 1:1 (`K.lipAt` + `K.talkAct`)
1. Mỗi đoạn âm thanh sạch sau cổng `qa_voice.py` được trích xuất thành chuỗi `lip_visemes` 15Hz gồm 5 mức (`0`: ngậm miệng, `1`: hé nhẹ, `2`: mở vừa kèm răng, `3`: mở rộng chữ A + lưỡi, `4`: tròn môi O/U) lưu trong `timeline.json`.
2. Tại mọi khung hình trong `shots.js`, **CHỈ DUY NHẤT** nhân vật có `speaker === shot.speaker` được gọi `K.lipAt(shot.lip_visemes, t, 15)`.
3. Tất cả nhân vật đang nghe bắt buộc khóa `talk: 0, viseme: 0` (miệng đóng kín hoàn toàn), quay đầu nhìn người đang nói bằng `.lookAtTarget(...)` và giữ cử chỉ lắng nghe nhẹ qua `K.talkAct(..., t, 0)`.

## 3. Hệ thống Khung Hình & HUD Chuẩn Kênh 3
- **Khung hình & Tông bối cảnh:** Toàn màn hình `16:9` (`letterbox: false`, tắt tối viền góc `vignette: false`), ưu tiên **bối cảnh phòng thí nghiệm tông sáng chủ đạo** (tường/sàn sáng sạch, chuyển tông kem ấm ở mốc cảnh báo và hồng phấn sáng ở mốc báo động) cùng góc cận–trung cảnh để tách nổi khối nhân vật Cel-3D và thấy rõ khẩu hình nhép miệng.
- **Thanh tiến độ:** `chapterBar: null` (đã tắt hoàn toàn thanh tiến độ trên mép trên video từ chuẩn v6).
- **Thẻ thông số (`hudStyle: 'dossier'`):** Thẻ hồ sơ sáng kem `#faf7f0` viền đen góc trên-trái (`SUJETO S-264 · EXP. 01`) + thẻ đồng hồ đếm mốc giờ sinh học ở góc trên-phải (`00:00 H → 24:00 H → 48:00 H`).
- **Bong bóng thoại & Blueprint:** `K.speechBubble(..., { style: 'comic' | 'tech' })` khi nhấn dữ liệu y sinh; `K.blueprintScene({ palette: 'editorialSand' })` kết hợp nền xanh-trắng y khoa (`0xf1f6fc`) với `K.orthoCamera()` cho cảnh giải phẫu tế bào/não bộ.
- **Chuẩn xuất video & Vietsub Full HD `1920×1080@30fps`:** Bắt buộc `1920×1080@30fps`; file `.ass` dùng `UTF-8 BOM`, `PlayResX: 1920`, `PlayResY: 1080`, `Segoe UI`, `Fontsize = 35`, `BorderStyle = 3`, `Outline = 9`, `MarginL/R = 54`, `MarginV = 15` (vùng an toàn đáy `0..72 px`).
- **Chuẩn trộn âm thanh SFX 3D:** Kho SFX chuẩn đặt tại `studio/audio/sfx/` (`17` file `.wav`), khai báo mốc theo shot trong `<dự-án>/sfx_cues.json` và trộn bằng `python studio/tools/mix_sfx.py --project <dự-án>` để xuất `voice_sfx.mp3` chuẩn `-16 LUFS` khớp nguyên vẹn độ dài `voice.mp3`.

## 4. Lịch sử tập đã hoàn thiện

| Tập | Thư mục & Slug | Thời lượng & Số shot | Tuyến giọng & SFX | Xuất xưởng 1080p |
| :---: | :--- | :---: | :--- | :--- |
| **Demo** | `00-demo-tap01-11-dias-sin-dormir/` (`demo-tap01-sujeto264-3d`) | `00:58` (`57.97s`, `8` shot) | `narrador=7`, `sujeto=9`, `doctora=10` · `24` SFX (`-16.09 LUFS`) | `1920×1080@30fps` + Vietsub `.ass` |
| **Tập 01** | `01-11-dias-sin-dormir/` (`tap-01-11-dias-sin-dormir`) | `11:10` (`669.70s`, `144` shot / `72` đoạn) | `narrador=7`, `sujeto=9`, `doctora=10` · `117` SFX (`-16.05 LUFS`) | `out/tap-01-11-dias-sin-dormir.mp4` (`330.03 MB`) & `-vietsub.mp4` (`465.78 MB`) |
| **Tập 01 v4 (Voice thật + `A→E` + EDSA)** | `01-11-dias-sin-dormir/` (`tap-01-11-dias-sin-dormir`) | `05:11` (`310.63s`, `38` shot liên tục) | `narrador=7` (IndexTTS 3-tier QA PASS) · `37` SFX sạch (`voice_sfx.mp3`, `-16 LUFS`, 0 tiếng è nền) | `out/tap-01-11-dias-sin-dormir.mp4` (`121.68 MB`) & `-vietsub.mp4` (`168.06 MB`) |
| **Tập 01 v5 (Chuẩn `8–20 phút` + `A→E` + 1:1 Prop)** | `01-11-dias-sin-dormir/` (`tap-01-11-dias-sin-dormir`) | `10:45` (`645.33s`, `72` đoạn = `72` shot liên tục) | `narrador=7` (IndexTTS 3-tier QA PASS, `645.33s`) · `74` SFX sạch (`voice_sfx.mp3`, `-16 LUFS`, 0 tiếng è nền) | `out/tap-01-11-dias-sin-dormir.mp4` (`241.29 MB`) & `-vietsub.mp4` (`336.71 MB`) |
| **Tập 01 v6 (11 Ngày Không Ngủ · 3 Giọng · Nhép Miệng 1:1 · 11 Mood · 0 Thanh Trên Đầu)** | `01-11-dias-sin-dormir/` (`tap-01-11-dias-sin-dormir`) | `09:50` (`589.97s`, `72` đoạn = `72` shot liên tục) | `narrador=7` (42) · `sujeto=9` (17) · `doctora=10` (13), IndexTTS QA PASS `589.98s` · `74` SFX sạch (`voice_sfx.mp3`, `0.0000s` delta) | `out/tap-01-11-dias-sin-dormir.mp4` (`195.47 MB`) + `-vi.srt` (`16.63 KB`) · Video Code `#165` |
| **Tập 02 v6 (30 Ngày Không Ăn Đường · 3 Giọng · Nhép Miệng 1:1 · 11 Mood · 0 Thanh Trên Đầu)** | `02-30-dias-sin-azucar/` (`tap-02-30-dias-sin-azucar`) | `09:35` (`574.57s`, `72` đoạn = `72` shot liên tục) | `narrador=7` (40) · `sujeto=9` (18) · `doctora=10` (14), IndexTTS QA PASS `574.56s` · `74` SFX sạch (`voice_sfx.mp3`, `0.0000s` delta) | `out/tap-02-30-dias-sin-azucar.mp4` (`128.47 MB`) + `-vi.srt` (`17.26 KB`) · Video Code `#166` |
| **Tập 03 v6 (Cơ Thể Ở -50°C · 3 Giọng · Nhép Miệng 1:1 · 0 Nhấp Nháy Sàn · 0 Thanh Trên Đầu)** | `03-cuerpo-a-menos-50-grados/` (`tap-03-cuerpo-a-menos-50-grados`) | `09:51` (`590.60s`, `72` đoạn = `72` shot liên tục) | `narrador=7` (41) · `sujeto=9` (17) · `doctora=10` (14), IndexTTS QA PASS `590.60s` · `73` SFX sạch (`voice_sfx.mp3`, `0.0000s` delta) | `out/tap-03-cuerpo-a-menos-50-grados.mp4` (`256.30 MB`) + `-vi.srt` (`17.37 KB`) · Video Code `#167` |
| **Tập 04 v6 (7 Ngày Nhịn Ăn & Tự Thực Bào · 3 Giọng · Nhép Miệng 1:1 · 0 Thanh Trên Đầu)** | `04-7-dias-sin-comer-autofagia/` (`tap-04-7-dias-sin-comer-autofagia`) | `10:10` (`610.20s`, `72` đoạn = `72` shot liên tục) | `narrador=7` (42) · `sujeto=9` (17) · `doctora=10` (13), IndexTTS QA PASS `610.19s` · `73` SFX sạch (`voice_sfx.mp3`, `0.0000s` delta) | `out/tap-04-7-dias-sin-comer-autofagia.mp4` (`293.99 MB`) + `-vi.srt` (`18.05 KB`) · Video Code `#168` |
| **Tập 05 v6 (Nín Thở 24 Phút & Phản Xạ Lặn · 3 Giọng · Nhép Miệng 1:1 · 0 Chồng Chéo · Hook `-20 dB`)** | `05-aguantar-respiracion-24-minutos/` (`tap-05-aguantar-respiracion-24-minutos`) | `09:45` (`584.80s`, `72` đoạn = `72` shot liên tục) | `narrador=7` (42) · `sujeto=9` (17) · `doctora=10` (13), IndexTTS QA PASS `584.80s` · `73` SFX sạch (`voice_sfx.mp3`, `0.0000s` delta) | `out/tap-05-aguantar-respiracion-24-minutos.mp4` (`190.27 MB`) + `-vi.srt` (`18.18 KB`) · Video Code `#169` |
| **Tập 06 v6 (Phòng Cách Âm Tuyệt Đối -20 dB · 3 Giọng · Nhép Miệng 1:1 · Hook `100h Không Nước`)** | `06-camara-anecoica-silencio-absoluto/` (`tap-06-camara-anecoica-silencio-absoluto`) | `10:19` (`619.30s`, `72` đoạn = `72` shot liên tục) | `narrador=7` (41) · `sujeto=9` (17) · `doctora=10` (14), IndexTTS QA PASS `619.31s` · `72` SFX sạch (`voice_sfx.mp3`, `0.0000s` delta) | `out/tap-06-camara-anecoica-silencio-absoluto.mp4` (`200.96 MB`) + `-vi.srt` (`18.23 KB`) · Video Code `#170` (`channel_id=3`) |
