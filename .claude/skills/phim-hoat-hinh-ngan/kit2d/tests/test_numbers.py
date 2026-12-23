import os, sys, unittest
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from numbers_fix import apply_numbers


class Numbers(unittest.TestCase):
    def test_plain(self):
        rows, merged, unused, left = apply_numbers([[0, 30, 'Năm hai nghìn không trăm hai mươi sáu', True]], {'hai nghìn không trăm hai mươi sáu': '2026'})
        self.assertEqual(rows[0][2], 'Năm 2026'); self.assertEqual((merged, unused, left), ([], [], []))

    def test_case_insensitive_keeps_capital_letter(self):
        rows, *_ = apply_numbers([[0, 30, 'Một nghìn năm trăm tấm phim', True]], {'một nghìn năm trăm tấm phim': '1.500 tấm phim'})
        self.assertEqual(rows[0][2], '1.500 tấm phim')
        rows, *_ = apply_numbers([[0, 30, 'Hơn bảy trăm lời kể', True]], {'hơn bảy trăm': 'hơn 700'})
        self.assertEqual(rows[0][2], 'Hơn 700 lời kể')

    def test_exact_spelling_wins_over_case_insensitive(self):
        ph = [[0, 30, 'tháng một và tháng Một âm lịch', True]]
        rows, *_ = apply_numbers(ph, {'tháng một': 'tháng 1'})
        self.assertEqual(rows[0][2], 'tháng 1 và tháng Một âm lịch')

    def test_key_across_two_phrases_merges_them(self):
        ph = [[0, 30, 'Lãi mười hai', False], [30, 60, 'phẩy năm phần trăm', True]]
        rows, merged, unused, left = apply_numbers(ph, {'mười hai phẩy năm phần trăm': '12,5%'})
        self.assertEqual(rows, [[0, 60, 'Lãi 12,5%', True]]); self.assertEqual(len(merged), 1); self.assertEqual(unused, [])

    def test_merge_refused_when_result_too_long(self):
        ph = [[0, 30, 'x' * 40 + ' mười hai', False], [30, 60, 'phẩy năm phần trăm ' + 'y' * 40, True]]
        rows, merged, unused, left = apply_numbers(ph, {'mười hai phẩy năm phần trăm': '12,5%'})
        self.assertEqual(len(rows), 2); self.assertEqual(unused, ['mười hai phẩy năm phần trăm'])

    def test_unused_key_and_leftover_are_reported(self):
        rows, merged, unused, left = apply_numbers([[0, 30, 'Còn ba mươi ngày', True]], {'bốn mươi ngày': '40 ngày'})
        self.assertEqual(unused, ['bốn mươi ngày']); self.assertEqual(left, [(0, 'Còn ba mươi ngày')])

    def test_no_double_spaces_and_input_not_changed(self):
        src = [[0, 30, 'a  hai nghìn  b', True]]
        rows, *_ = apply_numbers(src, {'hai nghìn': '2000'})
        self.assertEqual(rows[0][2], 'a 2000 b'); self.assertEqual(src[0][2], 'a  hai nghìn  b')

    def test_numbers_with_comma_are_not_flagged(self):
        _, _, _, left = apply_numbers([[0, 30, '24,08 triệu đồng mỗi tháng', True]], {})
        self.assertEqual(left, [])


if __name__ == '__main__':
    unittest.main()
