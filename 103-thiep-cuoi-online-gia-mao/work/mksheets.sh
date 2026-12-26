cd /Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/103-thiep-cuoi-online-gia-mao/stills
rm -rf g; mkdir g
ls $1/*.jpg | split -l 6 - g/part_
i=0; for p in g/part_*; do i=$((i+1)); mkdir g/s$i; for f in $(cat $p); do cp $f g/s$i/; done; ffmpeg -v error -y -pattern_type glob -i "g/s$i/*.jpg" -vf "scale=480:853,tile=3x2:padding=6:color=white" -frames:v 1 -q:v 3 g/sheet$i.jpg; done
ls g/*.jpg
