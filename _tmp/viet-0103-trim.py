# -*- coding: utf-8 -*-
import re
exec(open('_tmp/viet-0103-fix.py',encoding='utf-8').read().split("os.makedirs('_tmp/s0103'")[0])
DEL={
135:["Mọi người đứng thành vòng tròn","Đó là cách khép lại một buổi tối vui","Còn đoạn thứ ba kể chuyện","Nghe nặng nề hơn nhiều","Giai điệu mà chúng ta hát hôm nay","Chính Burns đã đề nghị đổi","Còn chuyện ai viết ra nó thì sao"],
136:["Nhưng biết nó đang diễn ra"],
137:["Mới sống được một ngày","Chưa hết, một nhà báo","Nên khi hỏi tuổi"],
138:["Giờ đến phần thú vị","Trong mười năm đó","Hai nghìn không trăm hai mươi bảy là con số đáng nhớ"],
139:["Bạn thử nghĩ xem","Có thể thấy người ta háo hức","Và đường truyền ngày đó","Các công nghệ tưởng như hiển nhiên"],
140:["Đúng vậy, năm đó","Còn về âm nhạc","Các hãng điện tử Nhật Bản","Xách tay, theo tiêu chuẩn"],
141:["Thật ra tối đa hóa sự ấm cúng","Năm ngoái, từ của Dictionary.com"],
142:["Lướt điện thoại, xem phim","Họ tự ghi lại thói quen ngủ","Không khuyên bạn phải bỏ hẳn"],
145:["Thợ làm việc dưới lòng đất","Chuyện nghe quen đến mức","Nghĩa là người giàu và người lao động","Mùa hè sẽ có cả tem","Vì sao lại thế","Bây giờ đến chuyện hơi buồn","Cả hai nguồn đều nói"],
147:["Nghe lạ không","Bởi lịch âm tính theo Mặt Trăng","Ngày hôm đó là thứ Sáu","Cũng trang này kể nhiều nền văn hóa","Mình cũng không nói trăng này to hơn"],
148:["Mình cũng không kể những chi tiết dọc đường","Họ còn viết rằng nếu thiếu sự táo bạo"],
149:["Họ cũng nói dễ tập trung hơn","Người tham gia thường là nữ","Họ cũng thường tự nhận mình uống nhiều","Những người đăng ký chính thức"],
150:["Trẻ em ở nhà trẻ còn tự làm","Có nhà dùng bánh kẹo gói sẵn","Có vùng dùng đậu phộng còn vỏ","Từ thế kỷ mười bảy trở đi"],
151:["Mình không so với dân số","Reuters cũng nói đợt di chuyển"],
152:["Mình thấy cách này còn có thêm lợi thế","Trẻ con chạy vào nhà thì chẳng ai trách","Một số người thì nói họ quan tâm","Quan trọng là bước vào nhà trong lòng vui vẻ"],
153:["Chuyện là thế này","Thời gian trôi theo nhịp bình thường","Mỗi lần đi nghỉ, ta vẫn ngạc nhiên","Mình đọc phần tóm tắt cuốn sách","Tác giả cũng cho rằng càng hiểu"],
154:["Chảy theo nghĩa rất chậm","Không ai chắc vì sao","Thật ra, đầu năm hai nghìn không trăm mười hai","Nhờ đó người ta có thể thấy nhựa","Nên nếu bạn từng chờ ai đó hai mươi phút"],
}
for k,subs in DEL.items():
    lines=S[k].split('\n')
    for s in subs:
        idx=[i for i,l in enumerate(lines) if s in l]
        assert len(idx)==1,(k,s,len(idx))
        del lines[idx[0]]
    S[k]='\n'.join(lines)
E2=[
(145,"Một trăm năm trước, một bộ phim câm ở Berlin đã vẽ ra một thành phố tương lai chia thành hai tầng lớp.","Một trăm năm trước, một bộ phim câm ở Berlin đã vẽ ra một thành phố tương lai với hai tầng lớp cách biệt."),
(145,"Theo trang của thành phố Wiesbaden, nơi đang giữ phim trong bộ sưu tập của một quỹ điện ảnh, đây được xem là sự ra đời của điện ảnh khoa học viễn tưởng.","Theo trang của thành phố Wiesbaden, nơi có quỹ điện ảnh đang giữ phim trong bộ sưu tập, đây được xem là sự ra đời của điện ảnh khoa học viễn tưởng.\nTrang đó cũng gọi nó là một trong những phim đắt nhất thời đó."),
(145,"Một bộ phim có lúc bị cắt đến mức mất cả một phần tư, vậy mà một thế kỷ sau vẫn được đem ra chiếu lại như báu vật.","Một bộ phim từng mất gần một phần tư độ dài, vậy mà một thế kỷ sau vẫn được đem ra chiếu lại như báu vật."),
(153,"Cách thứ nhất là nhìn khi nó đang diễn ra, gọi là nhìn tiến tới.\nCách thứ hai là nhìn khi nhớ lại, gọi là nhìn lại.","Cách thứ nhất là nhìn khi nó đang diễn ra, gọi là nhìn tiến tới.\nCách thứ hai là nhìn khi nhớ lại, gọi là nhìn lại.\nMình đọc phần tóm tắt cuốn sách, nên đây chưa phải nghiên cứu gốc."),
(154,"Dù vậy, vẫn chưa ai tận mắt thấy một giọt đứt rời ra.","Cho đến lúc đó, vẫn chưa ai tận mắt thấy một giọt đứt rời ra."),
(154,"Giọt thứ chín thậm chí không rơi.","Giọt thứ chín thậm chí còn không rơi theo cách thông thường."),
]
for k,o,n in E2:
    assert S[k].count(o)==1,(k,o[:30]); S[k]=S[k].replace(o,n)
# ensure the 153 'Mình đọc' line not duplicated
for k,v in sorted(S.items()):
    open(f'_tmp/s0103/{k}.txt','w',encoding='utf-8').write(v.strip()+'\n')
    w=len(v.split()); print(k,w,round(w/4.0),'s')
