cd "$1"; ls f*.jpg | sort -V > ../list.txt; split -l 12 ../list.txt ../grp_
for g in ../grp_*; do n=$(basename $g); ffmpeg -loglevel error -y $(for f in $(cat $g); do echo -n "-i $f "; done) -filter_complex "$(i=0; for f in $(cat $g); do echo -n "[$i:v]scale=640:360[s$i];"; i=$((i+1)); done)$(i=0; for f in $(cat $g); do echo -n "[s$i]"; i=$((i+1)); done)xstack=inputs=$(wc -l < $g | tr -d ' '):layout=$(python3 -c "
n=$(wc -l < $g | tr -d ' ')
print('|'.join(f'{(i%3)*640}_{(i//3)*360}' for i in range(n)))")" ../sh_$n.jpg; done
