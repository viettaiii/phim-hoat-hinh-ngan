# -*- coding: utf-8 -*-
import os,re
exec(open('_tmp/viet-0103-a.py',encoding='utf-8').read())
b={}
_s=S; S={}
exec(open('_tmp/viet-0103-b.py',encoding='utf-8').read())
S.update(_s)
R={
135:[("hát một bài chia tay.\nNhưng","hát một bài chia tay.\nNhưng"),("Đêm giao thừa, cả thế giới nắm tay nhau hát","Đêm giao thừa, hàng triệu người nắm tay nhau hát"),
 ("Người ta hát nó đêm giao thừa ở nhiều nước nói tiếng Anh, hát trong Burns Night","Người ta hát nó đêm giao thừa ở rất nhiều nơi, hát trong Burns Night"),
 ("vậy mà cả thế giới dùng nó","vậy mà hàng triệu người dùng nó"),
 ("Người hát bài đó là một kẻ sắp bị đi đày, và có bản còn kể là sắp bị xử tử.","Người nói trong bài đó là một kẻ sắp phải bỏ xứ ra đi, và có bản còn gán cho một người sắp bị xử tử."),
 ("khi cả thế giới đếm ngược","khi hàng triệu người đếm ngược")],
136:[("Quỹ đạo của Trái Đất gần tròn, nên chênh lệch giữa điểm gần nhất và xa nhất quá nhỏ để tạo ra mùa đông hay mùa hè.","Trang này cũng nói chênh lệch giữa điểm gần nhất và xa nhất của các hành tinh khá nhỏ.\nNó không đủ để tạo ra mùa đông hay mùa hè."),
 ("Còn sáng ngày ba tháng Một, nếu bạn lỡ nhìn lên trời, bạn sẽ không thấy gì khác lạ.\nMặt Trời không to hơn mắt thường, trời cũng không nóng hơn.\nKhoảnh khắc đó chỉ có trong bảng số của các nhà thiên văn.","Còn sáng ngày ba tháng Một, khoảnh khắc đó không có gì để nhìn thấy.\nNó chỉ nằm trong bảng số của các nhà thiên văn.")],
140:[("Chúng ra đời trước máy băng Betamax tám năm, và trước máy băng VHS mười năm.\nNhưng","Theo hiệp hội, chúng xuất hiện trước các máy băng gia đình phổ biến sau này từ tám đến mười năm.\nNhưng"),
 ("Công nghệ mới luôn đắt","Công nghệ mới thường đắt")],
142:[("và ông gọi đó là chuyện bình thường của các mối quan hệ","và gọi đó là chuyện bình thường của các mối quan hệ"),("Cũng theo bác sĩ này, có người thức khuya không hẳn để trả thù ai, mà chỉ muốn có không gian riêng, và","Cũng theo bác sĩ này, có người thức khuya không hẳn để trả thù ai, mà chỉ muốn có không gian riêng, và bác sĩ")],
144:[("Bạn ký được hợp đồng vay tiền, nhưng chưa được uống bia.\nMột người lớn có chọn lọc.","Bạn ký được hợp đồng vay tiền, nhưng chưa được uống bia.\nMột kiểu người lớn có chọn lọc.")],
146:[("Nghe giống như lịch âm nhưng thực ra gần với lịch dương hơn, đúng không?\n","")],
147:[("Nếu trời quang, nhìn lên thôi.\nCòn nếu ở thành phố đầy mây, bạn cũng không mất gì.\n","Nếu trời quang, bạn chỉ cần nhìn lên.\n")],
148:[("Hãng sản xuất Benz kể lại như vậy trên trang lịch sử của chính họ.\nNên hãy nhớ đây là nguồn của hãng, và hãng tự nhận chữ \"đầu tiên\".","Tập đoàn mang tên Benz kể lại như vậy trên trang lịch sử của chính họ.\nNên hãy nhớ đây là nguồn của hãng, và hãng tự nhận chữ \"đầu tiên\"."),
 ("Nhưng vấn đề là chẳng ai tin chiếc xe đi được xa.\n",""),
 ("Đây là nguồn của chính hãng, và các tài liệu khác có thể có nhiều chiếc xe chạy bằng xăng ra đời cùng thời.\n","Đây là nguồn của chính hãng.\n")],
149:[("Một tháng không rượu, bạn cảm thấy khỏe hơn.\nNhưng","Nhiều người nói một tháng không rượu khiến họ khỏe hơn.\nNhưng"),("hiện tượng này gọi là phản hồi ngược","hiện tượng này được gọi là hiệu ứng bật lại")],
150:[("Nên một tục lệ xưa nhất cũng có thể được cập nhật bằng một chiến dịch bán hàng.","Nên một tục lệ mới cũng có thể lan nhanh nhờ một chiến dịch bán hàng.")],
153:[("Nhà tâm lý Claudia Hammond gọi đó là nghịch lý kỳ nghỉ, trong cuốn sách Time Warped, tạm dịch là \"thời gian bị bẻ cong\".","Một tác giả gọi đó là nghịch lý kỳ nghỉ, trong cuốn sách Time Warped, tạm dịch là \"thời gian bị bẻ cong\"."),
 ("Bà mô tả nghịch lý như sau","Tác giả mô tả nghịch lý như sau"),
 ("Điều đáng nhớ là bà Hammond nói chúng ta","Điều đáng nhớ là tác giả nói chúng ta"),
 ("Bà cũng cho rằng","Tác giả cũng cho rằng"),
 ("Nên cách đơn giản nhất để làm kỳ nghỉ của bạn dài hơn trong trí nhớ có thể là mang theo một thứ mới.","Nếu suy theo cách đó, một cách làm kỳ nghỉ dài hơn trong trí nhớ có thể là mang theo một thứ mới.")],
154:[("Một thí nghiệm đang chạy hơn chín mươi năm, và đến năm hai nghìn không trăm mười bốn, chưa một người nào được tận mắt thấy giọt nào rơi.","Một thí nghiệm bắt đầu từ năm một nghìn chín trăm hai mươi bảy, và đến năm hai nghìn không trăm mười bốn, chưa một người nào được tận mắt thấy giọt nào rơi.")],
}
for k,L in R.items():
    for o,n in L:
        assert S[k].count(o)==1,(k,o[:40],S[k].count(o))
        S[k]=S[k].replace(o,n)
os.makedirs('_tmp/s0103',exist_ok=True)
for k,v in sorted(S.items()):
    open(f'_tmp/s0103/{k}.txt','w',encoding='utf-8').write(v.strip()+'\n')
    w=len(v.split()); print(k,w,round(w/4.0),'s')
