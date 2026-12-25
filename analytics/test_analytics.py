import unittest
from analytics import summarize
class TestAnalytics(unittest.TestCase):
    def test_summary(self):
        txs = [{"type":"income","amount":1000,"category":"Salary"},
               {"type":"expense","amount":200,"category":"Food"},
               {"type":"expense","amount":100,"category":"Food"},
               {"type":"expense","amount":50,"category":"Travel"}]
        s = summarize(txs)
        self.assertEqual(s["balance"], 650); self.assertEqual(s["by_category"]["Food"], 300)
        self.assertEqual(s["top_category"], "Food")
if __name__ == "__main__": unittest.main()
