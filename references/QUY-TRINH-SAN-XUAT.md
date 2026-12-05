# Quy Trình Sản Xuất & Phong Cách Dẫn Truyện Chuẩn Kênh 3 (`@Sujeto264`)

> Bộ quy chuẩn cố định áp dụng cho toàn bộ các tập video 3D của kênh **`@Sujeto264`** (`production/video-3d-claude/kenh-3-sujeto264/`). Kết hợp tinh hoa giữ chân từ nhóm kênh bùng nổ (`HUMANO 2.0`, `Giro Imposible`, `Qué pasaría si`, `Kurzgesagt ES`, `CasiCreativo`), chuẩn **Đô-la Xanh (EDSA)** của YouTube và hệ thống dựng cảnh **Cel-3D Three.js**.

---

## Phần 1: Công thức Dẫn truyện 5 Tầng (`A → B → C → D → E`)

Mọi tập video đều vận hành theo khung **"Chuỗi nhân quả không khoảng chết + Vòng lặp mở (Open Loops)"**:

```text
[A: Cú sốc mở đầu (0:00 – 0:30)]
       │  • 0:00–0:07: Đóng khung "mô phỏng y khoa 3D" (sạch, 0 máu me -> né cờ vàng)
       │  • 0:07–0:25: Cắt nhanh 3.5–5s/cảnh qua 4 khoảnh khắc căng nhất
       │  • 0:25–0:30: Mở vòng lặp tò mò (Open Loop) + tua ngược về mốc 0
       ▼
[B: Lộ trình đếm ngược & Mốc bình thường (0:30 – 1:15)]
       │  • Thiết lập mốc "Trước khi biến cố xảy ra" (ánh sáng sạch, cơ thể bình thường)
       │  • Bấm đồng hồ / đặt thang đo rõ ràng (Giờ / Ngày / Độ sâu / Nhiệt độ)
       ▼
[C: Vòng lặp Leo thang (1:15 – 75% video)] ◄──────────────┐
       │  Mỗi chặng nhỏ (lặp 3–4 chặng) xoay đủ 4 nhịp:   │
       │  1. Tác động thực tế lên nhân vật (bài test, POV)│
       │  2. Chuyện thật / Ca lịch sử có thật (tăng tin)  │
       │  3. X-Ray cơ chế bên trong cơ thể (hình ảnh gần) │
       │  4. Re-hook chuyển chặng ("Chờ tới ngày thứ X…")─┘
       ▼
[D: Điểm gãy sinh tồn — Climax (75% – 90% video)]
       │  • Ánh sáng gắt đỉnh đầu + rung máy + âm thanh dồn dập
       │  • Cú X-Ray lớn nhất giải mã vì sao cơ thể chạm ngưỡng giới hạn
       ▼
[E: Dư chấn, Phản tư & Móc nối tập sau (90% – 100% video)]
       │  • Hạ nhịp đột ngột (ánh sáng ấm, nhạc lắng)
       │  • Giải đáp cú chốt: cơ thể có hồi phục không?
       │  • 1 câu phản tư chạm thẳng thói quen hằng ngày của người xem ("bạn")
       │  • 5 giây cuối: móc nối tự nhiên sang chủ đề tập kế tiếp (kéo End Screen)
```

### Bảng phân bổ nhịp cắt cảnh & Định mức thời lượng (`8 – 20 phút`)

> **Chuẩn thời lượng bắt buộc:** Mọi tập chính thức trên kênh `@Sujeto264` phải đạt **`8 – 20 phút`** (đủ điều kiện mở quảng cáo giữa video YouTube và tối đa hóa thời gian xem).
> - **Định mức chuẩn khuyến nghị (`10 – 12 phút`):** **`72` đoạn kịch bản** (`part1_script.json` `1..36` + `part2_script.json` `37..72`, tổng `~1.550 – 1.900` từ tiếng Tây Ban Nha, `split_shots: 1, no_split: true` -> `72` cảnh 3D liên tục).
> - **Định mức tập chuyên sâu (`15 – 20 phút`):** `100 – 135` đoạn (`~2.400 – 3.200` từ).

| Tầng | Phân bổ chuẩn (`72` đoạn) | Nhịp / Độ dài đoạn | Mục tiêu giữ chân cốt lõi |
| :--- | :---: | :---: | :--- |
| **A. Hook 6 nhịp** | `6` đoạn (`0:00 – 0:35`) | `14–18 từ` / đoạn (`~5–6s`) | Chặn lướt trong 5s đầu, chứng minh biến cố đáng xem, tua ngược về mốc 0 |
| **B. Mốc bình thường** | `4` đoạn (`0:35 – 1:10`) | `22–26 từ` / đoạn (`~8–9s`) | Tạo tương phản "Trước vs Sau", bấm đồng hồ và thiết lập thang đo |
| **C. Vòng lặp Leo thang (4 Chặng)** | `48` đoạn (`1:10 – ~8:00`) | `23–28 từ` / đoạn (`~8.5–10s`) | Lặp 4 chặng nhỏ, mỗi chặng xoay đủ **Tác động lên S-264 ⇄ Chuyện thật ⇄ X-Ray cơ chế + Re-hook** |
| **D. Điểm gãy (Climax)** | `8` đoạn (`~8:00 – 9:30`) | `23–28 từ` / đoạn (`~8.5–10s`) | Đẩy áp lực hình ảnh & âm thanh lên cực đại rồi giải mã bằng cú X-Ray chốt |
| **E. Dư chấn & Phản tư** | `6` đoạn (`~9:30 – 10:30+`) | `23–28 từ` / đoạn (`~8.5–10s`) | Hạ nhịp hồi phục, phản tư thói quen người xem và dẫn sang tập tiếp theo |

---

## Phần 2: Cách Hành Văn Dẫn Truyện (6 Quy tắc)

1. **Kể bằng ngôi thứ 2 nhập vai (`"bạn"` / `"tú"`):** Đặt người xem ngồi thẳng vào ghế thí nghiệm (`S-264`), không đứng ngoài kể kiểu người thứ ba.
2. **Dùng thì hiện tại đang diễn ra (`Presente`):** Viết như mọi chuyện đang xảy ra ngay trước mắt (*"Đồng hồ điểm..."*, *"Quả bóng bay thẳng tới..."*), tạo cảm giác xem phim trực tiếp.
3. **1 câu = 1 hành động / 1 góc máy 3D (`12–18 từ`/câu):** Không viết câu ghép lê thê làm màn hình đứng im chờ lời; mỗi vế câu phải kích hoạt đúng 1 chuyển động hoặc đổi góc máy mới.
4. **Tả bằng giác quan & vật lý — Cấm đọc bảng số liệu (*Show, don't tell*):** Không nói *"mệt mỏi 80%"* hay *"trí nhớ giảm 60%"*. Thay bằng hành động thật: mí mắt nặng trịch, tay run làm gợn sóng cốc nước, ngón tay chạm mặt bàn thấy thớ gỗ sắc như gai, hàm cứng không bật ra tiếng.
5. **Dịch thuật ngữ khoa học sang hình ảnh đời thường ngay trong câu (Luật #10):** Cứ nhắc tới khái niệm y sinh (`adenosina`, `microsueño`, `sueño unihemisférico`) là giải thích ngay bằng hình ảnh gần gũi (*bụi tuyết xám bám kín công tắc*, *não tự sập cầu dao 3 giây*, *nửa não ngủ như thành phố tắt đèn*).
6. **Chốt chặng bằng câu mở vòng (*Open Loop*) + Tiếng Tây Ban Nha trung tính (`Español Neutro`):** Tuyệt đối tránh từ lóng vùng miền (`vos`, `wey`, `tío`, `chido`), **không dùng chữ số trong `tts_text`** (viết bằng chữ hoàn toàn), và mỗi dòng `vi_lines` giữ **`<= 70` ký tự**.

---

## Phần 3: Phong Cách Nói & Thiết Kế Âm Thanh

- **Hình mẫu giọng chuẩn:** Điềm tĩnh, sắc gọn, hơi kịch tính như người kể chuyện phim tài liệu hiện đại (kết hợp độ cuốn nhập vai của `HUMANO 2.0` và độ tin cậy của `Qué pasaría si` / `Kurzgesagt ES`). Tránh gào thét chọc cười lố và tránh đọc đều đều vô cảm.
- **Luật cứng chống tiếng `è è` / ù tai kéo dài:** **Cấm tuyệt đối** tạo sóng sin tần số thấp (`46–62 Hz` tiếng rè) hoặc tiếng ù tai (`3150 Hz`) chạy liên tục trên track nền. Mọi video xuất xưởng bắt buộc dùng **giọng đọc IndexTTS thực (`voice.mp3`, chuẩn `-16 LUFS` qua cổng `qa_voice.py`)** kết hợp **hiệu ứng SFX ngắn đúng điểm nhấn (`sfx_cues.json` trộn qua `studio/tools/mix_sfx.py` → `voice_sfx.mp3`)**.
- **Thang tốc độ, năng lượng & khoảng lặng theo 5 tầng:**

| Tầng | Tốc độ & Năng lượng | Kỹ thuật nhấn & Thiết kế Âm thanh (`voice_sfx.mp3`) |
| :--- | :---: | :--- |
| **A (`0:00–0:30`)** | Nhanh, dứt khoát (`~1.05x`) | Nhịp tim lâm sàng ngắn + hiệu ứng bật công tắc, tua ngược; cắt gọn không kéo dài câu |
| **B (`0:30–1:15`)** | Thoáng, sáng sạch (`~1.00x`) | Click đồng hồ bấm giờ sắc gọn ở mốc `00:00`, lời dẫn thoáng sáng |
| **C (Vòng lặp)** | Linh hoạt theo từng mảnh | Chỉ đánh SFX ngắn `0.5–1.5s` đúng nhịp chuyển cảnh (lật khối gỗ, bật đèn, X-Ray); không tạo tiếng ù nền |
| **D (Climax)** | Trầm, sát tai (`~0.95x`) | Ngắt nhịp đúng lúc sập nguồn `3s`, kết hợp nhịp tim điểm nhấn & tia điện não EEG ngắn ở Climax |
| **E (Dư chấn)** | Chậm ấm (`~0.92x`) | Âm `ding_soft` dịu nhẹ hồi phục rồi khép cửa nhẹ (`pop_low`) ở 5 giây cuối |

---

## Phần 4: Quy Tắc Đô-la Xanh (EDSA) & Mỹ Thuật Cel-3D An Toàn

### 1. Bộ lọc Đô-la Xanh (YouTube Green Icon)
- **7–15 giây đầu tiên bắt buộc sạch tuyệt đối:** Đóng khung rõ ngay câu mở là **"mô phỏng y khoa / khoa học 3D"** (*"En esta simulación médica en 3D..."*).
- **Từ ngữ cấm dùng trong kịch bản, tiêu đề, mô tả & tag:** `tortura`, `mortal`, `suicidio`, `sangre`, `reto extremo`, `agonía`, `muerte segura` (tiếng Việt: *cực hình, chết người, tự sát, máu me, thử thách sinh tử*).
- **Thay thế bằng từ ngữ y khoa trung tính:** *mô phỏng y khoa, quan sát lâm sàng, phản ứng sinh lý, giới hạn thức tỉnh, giấc ngủ phục hồi*.

### 2. Mỹ thuật nhân vật & Cú máy Cel-3D
- **Nhân vật `S-264` (`mkDecaySubject`):** Giữ bảng tên ngực **`S-264`** viền đen sọc đỏ chuẩn nét cũ, đèn **Bio-LED** đổi màu theo mức độ mệt mỏi, vết thấm mồ hôi ở cổ/ngực áo và biến đổi cơ mặt theo ngày. **Nghiêm cấm vẽ máu me, lở loét, tia máu đỏ rực gây ghê rợn** (chỉ dùng nét cách điệu hồng xám dịu mắt và quầng mắt tối dần).
- **Quy tắc chống dính bàn (`setupDecayRoom`):**
  - Nhân vật ngồi phía `-Z` quay mặt `+Z` bắt buộc đứng/ngồi tách khỏi mép bàn sau (`subjZ + 0.22 < deskZ - deskDepth / 2`).
  - Nhân vật đứng/ngồi phía `+Z` quay mặt `-Z` tách khỏi mép bàn trước (`subjZ - 0.22 > deskZ + deskDepth / 2`); tương tự với bác sĩ ở phía `-Z` (`docZ + 0.22 < deskZ - deskDepth / 2`).
  - Mọi cảnh **X-Ray lao xuyên hộp sọ / lồng ngực** bắt buộc truyền `noDesk: true` để mặt bàn không cắt ngang khung hình.
- **Kỷ luật tiếp xúc vật lý 1:1 (cấm đạo cụ tự trượt/bay):** Mọi vật thể di chuyển (bác sĩ đẩy sách trượt trên bàn, gõ bút, cầm/ném bóng bàn, chạm cốc nước, gắn điện cực EEG, đắp chăn) bắt buộc có cánh tay và bàn tay nhân vật trực tiếp đẩy, cầm hoặc chạm khớp vị trí theo đúng diễn biến hành động.
- **3 thủ pháp chuyển cảnh chủ đạo:**
  1. **Match-Cut vật thể:** Ánh sáng tròn đèn pin khám mắt → mặt đồng hồ 24H → kim đồng hồ đo huyết áp.
  2. **Cú máy X-Ray liền mạch (`Seamless Macro Zoom`):** Không cắt sang mô hình tách nền trắng; giữ nguyên phòng khám và lao thẳng vào sọ / lồng ngực rồi rút mượt ra ngoài.
  3. **Ánh sáng kể chuyện (`Lighting Decay`):** Ngày 1–2 ánh sáng đều, bóng mềm; càng về cuối tăng tương phản và kéo đèn dội thẳng đỉnh đầu (`topDown: true`) + rung máy nhẹ + hạt phim.

---

## Phần 5: Quy Trình Sản Xuất 7 Bước & Checklist Nghiệm Thu

1. **Lên kịch bản & SEO chuẩn `A → E`:** Soạn `part1_script.json` (0 chữ số trong `tts_text`, mọi `vi_lines <= 70` ký tự) và `seo-youtube.json` (đã rà sạch bộ lọc EDSA).
2. **Dựng timeline & Âm thanh nền / Voice:** Chạy `python <du-an>/build_cine_audio.py` tạo `timeline.json` (30fps tròn) và `ambient_sfx.mp3` chuẩn `-16 LUFS` (hoặc chạy quy trình `IndexTTS` + `qa_voice.py` khi chốt lồng tiếng).
3. **Lập trình cảnh 3D (`src_helpers.js`, `src_hook.js`, `src_act1.js`, `src_act2.js`):** Mọi `update(t, k)` phải thuần túy theo `t` và `k`, **cấm `Math.random`** (bắt buộc dùng `K.rng(seed)`), **cấm cộng dồn biến trạng thái qua frame**.
4. **Biên dịch & Kiểm tra Node VM (`build_shots.py`):** Chạy `python <du-an>/build_shots.py` đảm bảo đủ số shot, `EP01V2_VM_PASS=True`, 0 lỗi NaN, 0 thương hiệu cấm (`Starlink`, `SpaceX`, `Google`, `Boeing`, `Airbus`).
5. **QA Tầng 1 Tiền-Render Playwright & Soát 100% ảnh tĩnh 1080p trước khi render video:**
   - Chạy kiểm tra WebGL/DOM đa mốc thời gian + xuất ảnh giữa shot: `node production/video-3d-claude/studio/tools/qa_webgl_precheck.js <du-an> --expect-no-cbar --write-stills --strip-shots auto`
   - Ghép contact sheet: `python .agents/plugins/youtube-3d-studio/skills/youtube-3d-production-pipeline/scripts/make_stills_sheets.py --project <du-an> --expected-shots <N> --prefix review`
   - Kiểm tra `qa_precheck/report.json` (`passed: true`, 0 lỗi WebGL/console/HUD), mở toàn bộ `review_sheet_*.jpg` và `qa_precheck/strip_sheet_*.jpg` bằng `read_file` kiểm tra lỗi cắt đầu, dính bàn, che bảng tên `S-264`, tràn chữ, nhép miệng.
6. **Render Full HD `1920×1080@30fps` (tuần tự 1 tiến trình GPU):**
   - Lệnh PowerShell nối bằng `; if ($LASTEXITCODE -ne 0) { exit 1 }` (**cấm dùng `&&`**).
   - Truyền tên file trần cho `--out` (ví dụ `--out tap-01-11-dias-sin-dormir.mp4`).
7. **Ép cứng Vietsub & Nghiệm thu đầu ra:**
   - Chạy `build_vietsub_template.py --project <du-an> --channel 2 --slug <slug>` (file `.ass` UTF-8 BOM `1920×1080`).
   - Kiểm tra `ffprobe` cả 2 file MP4 đạt `1920×1080`, `30/1`, lệch thời lượng `<= 0.10s`.
   - Trích các khung hình `.png` tiêu biểu từ file `-vietsub.mp4` bằng `ffmpeg`, soi bằng mắt qua `read_file`, xóa file `.png` tạm và cập nhật bảng lịch sử trong [CHANNEL.md](./CHANNEL.md).
