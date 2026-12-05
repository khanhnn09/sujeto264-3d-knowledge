# Ngôn Ngữ Góc Máy & Đạo Diễn Khung Hình 3D (`AustinZ21/cinematic-skills` cho Cel-3D)

> Chắt lọc tinh hoa từ [AustinZ21/cinematic-skills](https://github.com/AustinZ21/cinematic-skills) (*MIT License — `skills/shot-director`*), chuyển hóa trực tiếp sang tham số `Three.js Cel-3D` (`K.camera(fov)`, `camera.position`, `camera.lookAt`, `update(t, k)` và `smooth(a, b, k)`) của hệ sinh thái `@Sujeto264`, `@ExperimentoYSi` và `@MundoHipotesis`.

---

## 1. Nguyên tắc gốc: Không viết tính từ — Hãy viết vị trí đứng của người xem

Trước khi đặt `camera.position` cho bất kỳ shot nào, bắt buộc trả lời **3 câu hỏi**:
1. **Khán giả đang nhìn cái gì?** Chủ thể là ai, hành động gì, thông tin/con số nào cần đập vào mắt đầu tiên?
2. **Khán giả đang đứng ở đâu?** Cỡ cảnh to hay nhỏ (`Wide / Medium / Close-Up / ECU`), máy ngang tầm mắt hay góc thấp/cao?
3. **Chúng ta tiếp cận thế nào?** Đứng yên quan sát (`Static`), tiến lại gần (`Push-in`), lùi ra (`Pull-out`), hay liếc chuyển thông tin (`Pan / Truck / Tilt`)?

> Luôn kiểm tra trước: *"Cảnh này đứng yên (`Static`) có tốt hơn không?"* — Nếu hành động của nhân vật, đồ họa 3D hoặc lời thoại đã bận rộn, giữ máy tĩnh để biểu cảm & nhép miệng tỏa sáng thay vì cho camera trôi đều đều mọi cảnh.

---

## 2. Sáu Tầng Thiết Kế Một Cú Máy 3D (`6 Layers`)

| Tầng | Ý nghĩa | Quy đổi trong `Three.js Cel-3D` |
| :--- | :--- | :--- |
| **1. Chủ thể & Dàn cảnh (`Blocking`)** | Ai đứng ở đâu, quay về hướng nào, khi nào cử động | `subj.group.position`, `doc.position`, giữ khoảng cách bàn/tường, tránh chủ thể & camera lao vào nhau làm vỡ cự ly |
| **2. Cỡ cảnh (`Shot Size`)** | Tỷ lệ nhân vật/đạo cụ trong khung `16:9` | `Wide` (`z = 3.4..4.2`), `Medium` (`z = 2.4..3.1`), `Close-Up` (`z = 1.6..2.2`), `ECU` (`z = 1.1..1.5`, chừa mép trên đầu) |
| **3. Góc & Độ cao (`Angle & Height`)** | Vị trí nhìn ngang, ngước lên, cúi xuống hay từ trên | **Ngang mắt (`Eye-level`)**: `cam.y ≈ 1.44..1.52` ngang đầu nhân vật đứng. **Góc thấp (`Low`)**: nhấn mạnh uy lực/nguy cơ. **Trên cao (`Overhead`)**: cho thấy bản đồ không gian/cô lập |
| **4. Tiêu cự & Chiều sâu (`FOV & Focus`)** | Cảm giác nén hậu cảnh hay mở rộng căn phòng | `K.camera(24–28)` nén không gian cho cận cảnh tâm lý/bác sĩ 3/4; `K.camera(30–34)` chuẩn trung cảnh & đối thoại; `K.camera(38–44)` mở rộng toàn cảnh phòng |
| **5. Chuyển động máy (`Camera Move`)** | Tối đa **1 chuyển động chính** mỗi shot | Chọn từ bảng Mục 3 bên dưới; cấm dồn *Push + Orbit + Tilt* trong cùng một đoạn `6–9s` |
| **6. Nhịp & Điểm dừng (`Pace & Hold`)** | Bắt đầu ở khung nào, dừng giữ ở khung nào | Bắt buộc dùng `smooth(a, b, k)` có **khoảng đệm đứng đầu hoặc dừng cuối** (ví dụ `smooth(0.15, 0.80, k)` để `0.80..1.0` giữ tĩnh cho cảm xúc lắng xuống) |

---

## 3. Bảng Chọn Chuyển Động Máy Theo Tâm Trạng & Chức Năng Cảnh

| Cảm xúc / Ý đồ cảnh | Lựa chọn ưu tiên | Cấu trúc `update(t, k)` gợi ý | Cảnh báo cần tránh |
| :--- | :--- | :--- | :--- |
| **Khám nền / Thoại `Doctora` / Đọc thông số bận rộn** | **`Static` (khóa máy)** hoặc micro-push `<= 0.10m` | Khóa `camera.position` hoặc đẩy siêu nhẹ để tôn trọng nhép miệng `1:1` & bảng số | Tránh rung/trôi quá nhiều làm rối mắt khi đọc số liệu |
| **Tự thuật ngôi 1 (`S-264` chia sẻ cảm giác bên trong)** | **`Slow Push-in`** | Tiến `z` vào gương mặt `0.25–0.45m` bằng `smooth(0.08, 0.78, k)`, dừng giữ `0.22` cuối trên đỉnh biểu cảm | Không cắt đỉnh râu tóc `S-264` ở điểm dừng gần |
| **Căng thẳng / Báo động / Nguy cơ leo thang** | **`Slow Push` / `Orbit hẹp` / `Dutch angle` cố định** | Chọn **DUY NHẤT 1**: xoay nhẹ `rz = 0.04..0.08` giữ nguyên, hoặc orbit cung nhỏ `±0.25` | Không cộng dồn vừa quay đầu vừa orbit vừa tilt |
| **Cô lập / Kiệt sức / Dư chấn & Thoát hiểm** | **`Slow Pull-out`** | Lùi `z` ra xa + mở `lookAt` thấy toàn căn phòng trống bao quanh `S-264` | Phải có nền không gian rộng để thấy nhân vật nhỏ lại |
| **Hé lộ bảng số / So sánh 2 trạng thái đối lập** | **`Pan` / `Truck` / `Pedestal`** | Khởi đầu nhìn vật A (`0..0.15`), trượt sang dừng hẳn ở bảng B hoặc từ thấp lên cao vượt vật cản | Luôn chỉ rõ **điểm xuất phát → điểm dừng**, không trượt vô định hết clip |
| **Đi cùng bước chân / Hành trình** | **`Tracking` giữ cự ly** | Dịch `camera.x` bám đúng tốc độ `subj.x` để giữ nguyên kích thước nhân vật | Tránh lệch tốc độ khiến nhân vật trôi khỏi khung |

---

## 4. Năm Quy Tắc Đạo Diễn Không Gian & Thời Gian (Cảm hứng Christopher Nolan)

1. **Thiết lập địa lý trước khi cắt cận (`Establish Geography`):** Đầu mỗi chặng mới, dùng **1 cảnh rộng/trung** cho thấy rõ `S-264` đứng đâu, `Doctora` đứng đâu, thiết bị hay mối nguy hiểm nằm phía nào. Nhờ bản đồ này, các cảnh cận kế tiếp không bị mất phương hướng.
2. **Giữ vững trục `180°` & Hướng chuyển động (`Hold the Line`):** Trong chuỗi đối thoại `S-264 ⇄ Doctora`, giữ cố định bên trái/phải của mỗi người (ví dụ `S-264` luôn ở vế trái, `Doctora` luôn ở vế phải) trừ khi có cú máy cầu nối cố ý đổi trục. Tương tự, hạt dòng chảy / xung thần kinh / thanh tiến độ đi nhất quán từ **trái → phải**.
3. **Mọi cảnh lớn phải có thước đo tỷ lệ (`Scale Needs a Ruler`):** Cảnh mô phỏng buồng khổng lồ, phòng cách âm hoặc nội tạng phóng đại cần có vật kích thước quen thuộc (dáng `S-264`, hồng cầu, thước `K.arMeasure`, cột đối chiếu) để người xem cảm nhận được độ lớn.
4. **Dàn cảnh 3 tầng chiều sâu (`Stage in Depth`):** Sắp xếp có chủ ý: *Tiền cảnh* (mép bàn, khung kính, vòng sóng mờ) → *Trung cảnh* (`S-264`/bác sĩ/cơ quan X-Ray) → *Hậu cảnh* (tường nêm xốp, bảng số liệu, đèn). Chiều sâu giúp chuyển động `Truck`/`Orbit` tạo thị sai (*parallax*) sắc nét.
5. **Nhịp điệu & 1 Khoảnh khắc Tĩnh đắt giá (`Rhythm & Held Moment`):** Không dùng cùng 1 nhịp `k` cho mọi cảnh. Khi tiến gần cao trào (chặng 3–4), đẩy nhanh nhịp thay đổi đạo cụ; riêng ở **Điểm gãy sinh tồn (Tầng D)** hoặc giây phút quyết định, giữ **1 cảnh `Static` hoặc dừng hẳn chuyển động máy** để khán giả tập trung tuyệt đối vào sự thay đổi.

---

## 5. Checklist Soát Lỗi Góc Máy Trước Khi Render (`Review Checklist`)

Trước khi chạy GPU render, đối chiếu 6 lỗi cấm trên contact sheet và `shots.js`:
- **Quá tải chuyển động:** Shot có `> 1` chuyển động máy chính hoặc camera bay không rõ điểm dừng? → *Cắt bớt về 1 chuyển động có `smooth(a, b, k)`*.
- **Va chạm cự ly:** Nhân vật bước tới trong khi camera cũng đẩy thẳng tới làm sụp khoảng cách? → *Khóa khoảng cách cố định hoặc chọn lùi nhẹ*.
- **100% cảnh đều di chuyển:** Mọi shot từ `#0..#71` đều trượt không nghỉ? → *Chuyển các shot giải thích bảng số liệu / đối thoại bận rộn về `Static`*.
- **Trộn `Push-in` với đổi `FOV`:** Thay đổi `camera.fov` động gây hiệu ứng *Dolly Zoom* méo không gian nếu không chủ đích? → *Giữ nguyên `FOV` cố định trong suốt shot*.
- **Đảo trục `180°`:** Nhân vật nhảy từ trái sang phải vô cớ giữa hai shot liên tiếp? → *Giữ nhất quán bên đứng trong cùng một phân đoạn*.
- **Cắt đầu / Đè nhãn:** Góc `Close-Up` hoặc `Low angle` khiến đỉnh râu tóc chạm mép trên hoặc bảng `mkDigitalTimer` đè vào chân/vùng `18%` đáy? → *Lùi `z` tối thiểu `0.25m` hoặc nâng bảng lên `y >= 1.68`*.
