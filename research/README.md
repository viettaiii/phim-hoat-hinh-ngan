# Content Research Agent (kênh ỦA, HAY!)

Không phải agent riêng. Là skill `tim-de-tai-video` (`.claude/skills/`, trong git) cộng bộ script này.
Phiên Claude Code lo phần suy luận; script lo phần đo và chấm bằng code, không gọi LLM.

| Việc | Lệnh |
|---|---|
| Xem nguồn bật/tắt | `node research/run.mjs sources` |
| Thu thập dữ liệu thật | `node research/run.mjs collect --request "..."` |
| Chấm điểm, xếp hạng | `node research/run.mjs rank <file.json> [--weights file]` (mẫu: `research/skill/mau-enriched.json`) |
| Xem lịch sử phiên | `node research/run.mjs history` |
| Kiểm thử | `node --test research/tests/` |

- Nguồn thật: Google Trends VN (RSS), VnExpress (RSS), Wikipedia tiếng Việt (lượt xem), YouTube RSS (khi có danh sách kênh), `research/input/*.json` (người dùng đưa).
- Cấu hình: `research/config/` (`sources.json` bật/tắt nguồn, `weights.json` trọng số, `junk-keywords.json` bộ lọc, `channel.json` hồ sơ kênh).
- Lịch sử phiên: `research/history/` (kèm phiên bản và mã băm skill). Skill gốc 1.0: `research/skill/tim-de-tai-video.v1-goc.md`.
- `research/tests/fixtures/` là mẫu tải thật ngày 23/12/2026, chỉ để kiểm thử bộ đọc, không phải kết quả nghiên cứu.
- Script không ghi `QUAN-LY.csv`, `NGHIEN-CUU-Y-TUONG.csv`, `BAI-DANG-FB.csv` (chỉ đọc).
