# Sujeto 264 3D Knowledge (`@Sujeto264`)

> Gói plugin kiến thức độc lập, siêu nhẹ (`< 200 KB`) chứa trọn bộ quy trình sản xuất 3D, luật Đô-la Xanh, lộ trình 15 tập, lịch sử xuất bản và bộ mã mẫu Tập 01 v5 của kênh **`@Sujeto264`**. Đóng gói thành Git repo riêng (`khanhnn09/sujeto264-3d-knowledge`) để đồng bộ hai chiều giữa máy làm việc và máy chủ chỉ bằng **1 lệnh**.

## 1. Cấu trúc gói kiến thức

- `plugin.json` — khai báo plugin Antigravity độc lập.
- `rules/AGENTS.md` — bộ luật cứng tự động kích hoạt khi plugin bật (thời lượng 8–20 phút / 72 cảnh, EDSA, âm thanh sạch 0 tiếng è, tiếp xúc tay-đạo cụ 1:1, kiểm ảnh tĩnh 1080p).
- `skills/sujeto264-3d-production/SKILL.md` — hướng dẫn vận hành 7 bước và lệnh đồng bộ.
- `references/` — bản sao chuẩn của `QUY-TRINH-SAN-XUAT.md`, `CHANNEL.md` và `roadmap-15-episodes.md`.
- `templates/ep01-v5-reference/` — bộ mã mẫu hoàn chỉnh của Tập 01 v5 (`72` shot, `10:45`).
- `scripts/sync_knowledge.py` — công cụ tự động gom thay đổi, kiểm tra dung lượng/bí mật và đẩy/kéo GitHub.

---

## 2. Cài đặt lần đầu trên máy chủ

Tại thư mục gốc workspace trên máy chủ (hoặc vào thư mục plugin toàn cục `~/.gemini/config/plugins/`):

```powershell
git clone https://github.com/khanhnn09/sujeto264-3d-knowledge.git .agents/plugins/sujeto264-3d-knowledge
```

*(Nếu trên máy chủ chỉ dùng AI để đọc/viết theo quy trình mà chưa có thư mục `kenh-3-sujeto264/`, chỉ cần clone vào `.agents/plugins/sujeto264-3d-knowledge` hoặc `~/.gemini/config/plugins/sujeto264-3d-knowledge` là Antigravity tự nạp rule + skill ngay.)*

---

## 3. Quy trình đồng bộ hằng ngày (1 lệnh mỗi đầu)

### Trên máy làm việc chính (khi có update kiến thức, lịch sử tập mới hoặc mẫu code):
```powershell
python .agents/plugins/sujeto264-3d-knowledge/scripts/sync_knowledge.py push -m "update: mo ta thay doi"
```
Lệnh này tự động:
1. Gom bản mới nhất của quy trình, lịch sử `CHANNEL.md`, lộ trình 15 tập và bộ mẫu Tập 01 v5 vào plugin.
2. Kiểm tra kích thước (`<= 512 KB/file`), chặn lọt API key/file media nặng và cập nhật `MANIFEST.json`.
3. `git commit` + `git push origin main` lên GitHub.

### Trên máy chủ (khi cần nhận bản cập nhật mới nhất):
```powershell
python .agents/plugins/sujeto264-3d-knowledge/scripts/sync_knowledge.py pull --apply-workspace
```
- `pull` kéo commit mới nhất về plugin trên máy chủ.
- Cờ `--apply-workspace` tùy chọn sẽ chép đè an toàn `QUY-TRINH-SAN-XUAT.md` và `CHANNEL.md` vào workspace máy chủ mà **tuyệt đối không chạm** vào các thư mục tập hay file MP4 đang render.
- Hoặc kiểm tra xem có thay đổi chưa đồng bộ bằng:
  ```powershell
  python .agents/plugins/sujeto264-3d-knowledge/scripts/sync_knowledge.py status
  ```
