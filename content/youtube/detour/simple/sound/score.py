import sys;sys.path.insert(0,'.')
from comp import *
C=[]
def cue(*a,**k): c=Cue(*a,**k);C.append(c);return c
# ---- 01 opening
c=cue('01open',0,39.4,lufs=-20,fout=.1,tail=3)
s=Sec(c,1.55,8.36,104,'I:sus V:7 I II:m7/V:7',62,bars=3);s.arp('koto','0213',.5,58,62,86,b1=1);s.arp('pizz','0.2.',.5,60,50,70,b1=1)
s=Sec(c,3.35,8.36,100,'IV:add9 V',62,bars=2);s.pad('str',72,50,81,5,arc=10);s.arp('harp','01234567',.25,62,55,93);s.mel('flL',"5:.5 6:.5 8:1 9:1 10:1 | 12:3 r:1",84,1);s.bass('ubass','1.1.',70);s.hit(['taiko','gongk'],0,80);s.pad('hornL',55,48,66,2)
s=Sec(c,8.36,30.28,112,CITYc+' IV V',62,bars=10)
s.chop('gtr','x.xxx.xx',52,50,70,3,strum=.012,ln=.9);s.bass('ubass','1..1.5..',80);s.rep('mar',"r:.5 5:.5 3:.5 5:.5 r:.5 6:.5 3:.5 5:.5",46);s.dr('shk',70,'xoxoxoxo',60);s.dr('clap',39,'..x...x.',44,b0=2)
s.mel('flS',CITY,78,1,upto=5);s.mel('clS',"r:1 5:.5 3:.5 2:1 r:1 | 3:.5 r:.5 4#:.5 5:1.5 r:1 | r:1 6:.5 5:.5 4:.5 3:.5 2:1 | 5-:.5 r:.5 5-:.5 r:.5 7-:1 r:1 | 1:.5 3:.5 5:1 6:1 5:1",76,0,bar=5);s.pad('str',42,55,74,3,b0=5)
s=Sec(c,30.28,35.95,118,'IV V VI:m V:7',62,bars=3);s.pad('str',70,50,82,5,arc=30);s.pad('hornL',66,50,70,3,arc=25);s.dr('taiko',45,'x.x.x.xx',80);s.dr('orchkit',38,'xoxoxoxoxoxoxoxo',48,b0=2);s.mel('tptL',"5-:1 1:1 2:1 3:1 | 4:2 5:2 | 6:1 7:1 8:2",82)
s.hit(['str','brassL','hornL','timp','crash','gongk','tubaL','glock'],None,112,3.2,40,84,'I')
s.mel('flL',"r:4",1)
s=Sec(c,36.6,39.4,100,'IV I',62,bars=1);s.arp('harp','76543210',.25,60,55,90)
# ---- 02 voyage
c=cue('02sail',39.4,77.0,lufs=-20,fout=.1,seed=2)
s=Sec(c,39.42,53.58,126,SAILc,57,'dor',bars=8);s.chop('str','x.xxx.xx',66,45,64,3,ln=.8);s.bass('tubaS','1...1.5.',74);s.dr('taiko',43,'x..xx.x.',82);s.dr('tamb',54,'..x...x.',55);s.mel('hornL',SAIL,84,1);s.mel('flL',SAIL,70,2,bar=0);s.dr('kit',49,'x...............',60,b1=1)
s=Sec(c,53.58,59.92,112,'I V:7 I V:7',60,bars=4);s.chop('pizz','x.x.x.x.',62,48,70,3);s.bass('bsn','1.5.1.5.',72);s.mel('clS',"3:.5 3:.5 5:1 3:1 r:1 | 2:.5 2:.5 4:1 2:1 r:1 | 3:.5 4:.5 5:.5 6:.5 8:1 r:1 | 7:.5 5:.5 2:1 7-:1 r:1",78)
s=Sec(c,59.92,65.6,152,'I:m bII I:m V:7 I:m bVI V:7',57,'hm',bars=5);s.dr('taiko',40,'XoxoXoxx',104);s.dr('timp',45,'x...x.x.',92);s.arp('str','03142031',.25,86,52,80,ln=1);s.chop('brassS','X..X..X.',90,45,69,4,ln=.8);s.bass('tbnS','1.11..1.',92);s.dr('kit',49,'x.......',85)
s=Sec(c,65.6,77.0,76,'I:m9 IV:9 I:m9 IV:9 bVII V',57,'dor',bars=4);s.pad('str',44,45,62,3);s.arp('koto','0.2.1.3.',.5,62,57,81);s.mel('shaku',"5:1.5 6:.5 5:1 3:1 | 4:3 r:1 | 3:.5 4:.5 5:1 6:.5 5:.5 3:1 | 2:2 4:2",72,1);s.dr('taiko',38,'x...o...',44)
# ---- 03 beach, office
c=cue('03beach',77.0,115.9,lufs=-22,seed=3)
s=Sec(c,77.02,93.9,80,'I VI:m IV I IV V',62,bars=6);s.pad('str',52,50,74,4);s.arp('harp','02143142',.5,52,55,81);s.mel('oca',"5-:1 1:1 2:1 3:1 | 5:2 3:1 2:1 | 1:1.5 2:.5 3:1 1:1 | 3:4 | 6:2 5:1 3:1 | 2:4",76,1);s.dr('taiko',40,'x.....o.',42);s.arp('gtr','0.2.1.2.',.5,46,50,69)
s=Sec(c,93.9,105.78,108,SNKc,57,'hm',bars=5);s.chop('pizz','.x.x.x.x',56,52,70,3);s.bass('ubass','1...5...',74);s.mel('bsn',SNK,80);s.dr('wood',76,'x.x.x.x.',46);s.dr('wood',72,'...x...x',40)
s=Sec(c,105.78,115.9,124,'I V:7 IV V:7 I',60,bars=5);s.chop('pizz','x.xxx.xx',62,52,74,3);s.bass('tubaS','1.5.1.5.',72);s.mel('clS',"1:.5 3:.5 5:.5 8:.5 7:.5 5:.5 6:1 | 5:.5 4:.5 2:.5 7-:.5 2:1 r:1 | 4:.5 6:.5 8:.5 9:.5 8:.5 6:.5 5:1 | 7:.5 6:.5 5:.5 4:.5 3:.5 2:.5 7-:1 | 1:.5 3:.5 5:.5 8:1 r:1.5",80);s.arp('xyl','0213',.25,40,72,96,b0=3);s.dr('shk',70,'xoxoxoxo',62);s.pad('str',50,55,76,4,b0=2,arc=20)
# ---- 03b market
c=cue('03mkt',115.9,139.9,lufs=-20,seed=4,fout=.3)
s=Sec(c,116.02,139.81,116,CITYc+' VI:m IV II:m V:7',65,bars=12);s.chop('gtr','X.xxX.xx',58,50,72,4,strum=.012,ln=.9);s.bass('ubass','1..15.1.',84);s.rep('mar',"3:.5 5:.5 8:.5 5:.5 6:.5 5:.5 3:.5 5:.5",50);s.dr('shk',70,'xoxoxoxo',66);s.dr('clap',39,'..x...xx',52);s.dr('taiko',52,'x..x..x.',58);s.mel('flS',CITY,84,1);s.mel('tptS',CITY,60,0,bar=4,upto=8);s.mel('flS',"8:.5 9:.5 10:1 9:.5 8:.5 6:1 | 5:.5 6:.5 8:1 6:2 | 4:.5 5:.5 6:1 8:1 9:1 | 7:1 5:1 r:2",84,1,bar=8);s.dr('tamb',54,'..x...x.',50,b0=8)
# ---- 04 quest
c=cue('04quest',139.8,217.6,lufs=-22.5,seed=5,fout=.3)
s=Sec(c,139.81,163.48,112,SNKc,57,'hm',bars=11);s.chop('pizz','.x.x.x.x',54,52,70,3);s.walk(v=74,b0=2);s.bass('ubass','1...5...',74,b1=2);s.rep('clS',SNK,78,bar=2,upto=10);s.dr('stick',75,'..x...x.',46);s.dr('brush',42,'x.xxx.xx',44,b0=2);s.arp('vib','0..2..1.',.5,40,60,79,b0=4)
s=Sec(c,163.48,189.6,116,'I:m IV:m V:7 I:m bVI IV:m V:7 V:7',60,'hm',bars=13);s.chop('pizz','x..x..x.',58,55,74,3);s.walk(v=76);s.dr('brush',42,'x.xxx.xx',48);s.dr('brush',38,'..x...x.',46);s.dr('stick',75,'..x...x.',44);s.improv('vib',62,67,86,dens=.5);s.rep('bsn',"r:4|r:4|1:.5 r:.5 3:.5 r:.5 5:.5 4#:.5 5:1|r:4",74)
s=Sec(c,189.6,202.1,120,'I V IV I IV V',65,bars=6);s.arp('harp','01234321',.5,56,53,84);s.pad('str',58,53,79,4,arc=16);s.mel('hornL',"5-:1 1:1 3:1.5 2:.5 | 2:2 5-:2 | 4:1 6:1 5:1.5 4:.5 | 3:3 r:1 | 6:1 8:1 6:1 5:1| 5:4",74,0);s.mel('flL',"r:2 5:.5 6:.5 8:1 | 7:2 r:2 | r:2 6:.5 8:.5 9:1 | 8:3 r:1",68,1);s.bass('ubass','1.5.',66)
s=Sec(c,202.1,217.57,112,'I:m IV:m V:7 I:m bVI V:7 I:m',57,'hm',bars=7);s.chop('pizz','.x.x.x.x',56,52,72,3);s.walk(v=76);s.dr('brush',42,'x.xxx.xx',46);s.mel('clS',SNK,80);s.mel('bsn',SNK,62,-1);s.hit(['pizz','ubass','bsn'],25,92,.4,45,69)
# ---- 05 phones
c=cue('05tech',217.6,271.1,lufs=-22,seed=6,fout=.3)
P='I:M7 VI:m7 II:m7 V:9 III:m7 VI:m7 IV:M7 V:sus'
s=Sec(c,217.57,225.13,104,'IV:add9 V:sus I:add9',65,bars=3);s.pad('str',66,53,84,5,arc=12);s.arp('glock','02413524',.25,46,72,96);s.arp('harp','01234567',.25,54,53,89);s.pad('choir',44,60,76,3)
TT="5:.5 5:.25 6:.25 8:1 r:.5 7:.5 5:1 | r:.5 3:.5 5:.5 6:1.5 r:1 | 4:.5 4:.25 5:.25 6:1 r:.5 8:.5 9:1 | 7:1.5 5:.5 r:2 | 5:.5 7:.5 9:1 8:.5 7:.5 5:1 | r:.5 3:.5 5:.5 6:1.5 r:1 | 6:.5 5:.5 3:.5 2:.5 1:1 3:1 | 2:2 r:2"
s=Sec(c,225.13,271.14,106,P,65,bars=20);s.chop('ep','x..x..x.',58,55,74,4,ln=1);s.bass('ebass','1..1..5.',78);s.dr('kit',36,'x..x..x.',82,b0=2);s.dr('clap',39,'..x...x.',60);s.dr('shk',70,'xoxoxoxoxoxoxoxo',46);s.rep('glock',TT,56,bar=2,oct=1,upto=10);s.rep('pizz',TT,56,bar=10,oct=0,upto=18);s.arp('mar','0214',.5,40,65,84,b0=10);s.pad('str',40,60,79,3,b0=0);s.hit(['ep','ebass','glock'],76,80,2,53,84)
# ---- 06 dumplings
c=cue('06diner',271.1,348.5,lufs=-22.5,seed=7,fout=1.5)
J='I:6 VI:7 II:m7 V:7 I:6 VI:7 II:m7/V:7 I:6 IV:7 IV:m6 III:m7 VI:7 II:m7 V:7 I:6 V:7'.replace('IV:m6','IV:m')
s=Sec(c,271.14,299.49,112,J,65,sw=.14,bars=13);s.walk(v=80);s.dr('brush',51,'x.xx.x.x',50);s.dr('brush',38,'..x...x.',44);s.chop('gtr','.x.x',44,53,69,3,ln=.35);s.improv('vib',72,65,86);s.improv('mtpt',56,62,79,b0=8,dens=.4)
s=Sec(c,299.49,311.6,96,'II:m7 V:7 I:M7 VI:m7 II:m7',65,sw=.14,bars=5);s.walk(v=70);s.dr('brush',51,'x.xx.x.x',42);s.chop('ep','x...',50,55,74,4,ln=.9);s.improv('koto',66,65,84,dens=.5)
s=Sec(c,311.6,334.2,112,J,65,sw=.14,bars=10);s.walk(v=82);s.dr('brush',51,'x.xx.x.x',52);s.dr('brush',38,'..x...x.',48);s.chop('gtr','.x.x',46,53,69,3,ln=.35);s.improv('mtpt',74,62,82);s.improv('vib',56,67,86,b0=6,dens=.4)
s=Sec(c,334.2,348.5,84,'IV:add9 I:add9 VI:m7 V:sus I:add9',65,bars=5);s.pad('str',54,50,77,4);s.arp('piano','0213',.5,48,58,81);s.mel('flL',"6:1.5 5:.5 3:2 | 5:3 r:1 | 3:1 5:1 6:1 8:1 | 9:3 r:1 | 8:4",66,1);s.bass('ubass','1...',60)
# ---- 07 internet
c=cue('07net',348.6,429,lufs=-21.5,seed=8,fout=.3)
NN="1:.25 1:.25 3:.25 5:.25 8:.5 5:.5 6:.25 5:.25 3:.5 5:1 | 2:.25 2:.25 4:.25 6:.25 9:.5 6:.5 5:.25 4:.25 2:.5 7-:1 | 1:.5 5:.5 4:.25 3:.25 2:.5 3:.5 1:.5 5-:1 | 6-:.5 7-:.5 1:.5 2:.5 5-:1 r:1"
s=Sec(c,348.6,373.2,124,'I II:m IV V I II:m IV/V I',60,bars=13);s.chop('pizz','x.x.x.xx',54,55,74,3);s.bass('ebass','1.1.5.1.',74);s.rep('sqr',NN,42,oct=1,bar=1,upto=9);s.dr('clap',39,'..x...x.',56);s.dr('kit',36,'x...x...',76);s.dr('shk',70,'xoxoxoxo',50);s.rep('mar',"3:.5 5:.5 1:.5 5:.5 3:.5 6:.5 5:.5 3:.5",48,bar=5);s.rep('flS',NN,66,oct=1,bar=9)
s=Sec(c,373.2,391.07,126,'VI:m IV I V VI:m II:7 V:7 V:7',60,bars=9);s.chop('gtr','x.xxx.xx',50,52,70,3,ln=.8);s.bass('ebass','1..15.1.',76);s.rep('clS',"8:.5 r:.5 6:.5 5:.5 6:1 r:1 | 5:.25 6:.25 8:.5 6:.5 5:.5 3:1 r:1",74);s.arp('mar','0213',.25,46,60,84);s.dr('clap',39,'..x...x.',56);s.dr('kit',36,'x...x.x.',78);s.dr('kit',42,'x.x.x.x.',52)
s=Sec(c,391.75,398.2,90,'I:m V:7 I:m',57,'hm',bars=2);s.mel('bsn',"1:1 r:1 7-:1 r:1 | 6-:1 5-:1 1:1 r:1",70);s.chop('pizz','.x.x',44,50,66,2)
s=Sec(c,398.2,412.71,128,'I V:7 I IV I/V:7 I',62,bars=8);s.bass('tubaS','1.5.1.5.',80);s.chop('accord','.x.x.x.x',50,55,72,3);s.mel('clS',"5:.5 5:.5 6:.5 5:.5 3:1 1:1 | 2:.5 2:.5 4:.5 2:.5 7-:1 5-:1 | 1:.5 3:.5 5:.5 8:.5 7:.5 6:.5 5:1 | 6:.5 6:.5 8:.5 6:.5 5:1 r:1 | 5:.5 3:.5 2:.5 5:.5 1:1 r:1",80);s.dr('wood',76,'x.x.x.x.',50);s.dr('kit',38,'..x...x.',52);s.dr('tamb',54,'x.x.x.x.',44)
s=Sec(c,412.71,429,100,'I:m IV:m V:7 I:m IV:m V:7 I:m',57,'hm',bars=7);s.chop('pizz','.x.x.x.x',50,52,70,3);s.bass('ubass','1...5...',72);s.mel('bsn',SNK,74);s.dr('stick',75,'..x...x.',44);s.mel('hsolo',"r:8 5-:1 1:1 3:2 | 2:3 r:1",56)
# ---- 09 auntie wu
c=cue('09wu',435.6,472.4,lufs=-20,seed=9,fout=.15)
WU="5-:1 1:.75 1:.25 3:1 1:1 | 5:1.5 4:.5 3:1 2:1 | 4:1 2:.75 2:.25 7-:1 5-:1 | 1:1 3:1 5:2 | 6:1 6:.75 6:.25 8:1 6:1 | 5:1.5 3:.5 1:1 3:1 | 2:.5 3:.5 4:.5 2:.5 7-:1 5-:1 | 1:2 r:2"
s=Sec(c,435.6,456.7,112,'I I V:7 I IV I V:7 I',60,bars=10);s.bass('tubaS','1.5.1.5.',88);s.chop('tbnS','.x.x.x.x',62,50,67,3);s.mel('tptS',WU,84,0);s.mel('flS',WU,60,1,bar=0);s.dr('orchkit',38,'x.xxx.x.',62);s.dr('taiko',38,'x...x...',56);s.mel('bsn',"r:.5 1:.5 r:.5 5-:.5 1:1 r:1|r:1 5:.5 4:.5 3:.5 2:.5 1:1",80,-1,bar=8)
s=Sec(c,456.7,462.2,120,'IV:m V:7 V:7',60,bars=3);s.pad('str',58,48,72,4,arc=34);s.dr('orchkit',38,'xoxoxoxoxoxoxoxo',54);s.arp('clS','0123',.25,60,60,84);s.dr('timp',43,'x.x.x.x.',60)
s=Sec(c,462.2,472.4,112,'I IV I V:7 I',60,bars=5);s.pad('brassL',80,48,76,5);s.mel('tptL',"5:1 8:1.5 7:.5 6:1 | 6:1 8:2 6:1 | 5:1 8:1 10:2 | 9:1 8:1 7:1 5:1| 8:1.5 r:2.5",90);s.arp('str','01234321',.25,68,55,84,ln=1);s.bass('tubaL','1.5.',84);s.dr('orchkit',49,'x...............',80);s.dr('taiko',38,'x.x.x.x.',72);s.hit(['brassS','tubaS','timp'],17.5,110,.4,40,76,'I')
# ---- 10 cards
c=cue('10cards',472.4,539.2,lufs=-21,seed=10,fout=.4)
s=Sec(c,472.4,502.27,148,'I:6 I:6 II:7 II:7 V:7 V:7 I:6 V:7 I:6 I:7 IV:6 IV:m II:7 V:7 I:6 V:7',67,sw=.12,bars=18);s.walk(v=84);s.chop('gtr','X.x.X.x.',58,50,68,4,ln=.45);s.improv('clL',76,62,86,b0=1);s.dr('brush',38,'..x...x.',52);s.dr('brush',42,'x.xxx.xx',46);s.dr('wood',76,'......x.',44)
s=Sec(c,502.27,539.2,148,'I:m I:m IV:m IV:m V:7 V:7 I:m V:7 I:m I:7 IV:m IV:m II:7 V:7 I:m V:7',64,'hm',sw=.12,bars=23);s.walk(v=84);s.chop('gtr','X.x.X.x.',58,50,68,4,ln=.45);s.improv('fiddle',62,64,84,b1=8);s.improv('clL',76,62,86,b0=8,b1=16);s.improv('fiddle',62,67,86,b0=16,b1=22);s.dr('brush',38,'..x...x.',54);s.dr('brush',42,'x.xxx.xx',46);s.hit(['gtr','ubass','clS'],89,104,.3,52,76,'I:m')
# ---- 11 polio
c=cue('11polio',540.4,590,lufs=-25,room=4,seed=11,fin=.5,fout=2.5,tail=3)
s=Sec(c,540.6,552.2,60,'VI:m9 IV:M7 I V:sus',60,bars=3);s.arp('piano','0.1.2.1.',.5,48,48,72);s.pad('str',32,45,60,2);s.mel('piano',"r:2 3:2 | 5:3 3:1 | 2:4",56,1)
s=Sec(c,552.2,561.0,72,'I IV:add9 I/V',60,bars=3);s.arp('piano','02143142',.5,56,52,79);s.pad('str',50,52,76,4,arc=10);s.mel('cello',"5:1 8:2 7:1 | 6:2 8:1 9:1 | 10:2 9:2",68,-1);s.arp('harp','0213',.5,40,64,84)
s=Sec(c,561.0,590,62,'VI:m IV I V VI:m IV II:m',60,bars=7);s.arp('piano','0.1.2.1.',.5,46,48,72);s.pad('str',38,48,64,3);s.mel('cello',"3:3 2:1 | 1:4 | 5:2 3:2 | 2:4 | 3:2 6:2 | 5:2 4:2 | 4:4",62,-1)
# ---- 12 rabbit moon
c=cue('12moon',590,647.1,lufs=-22.5,room=4,seed=12,fout=1.5,tail=3)
RAB="5:.5 5:.5 8:1.5 6:.5 5:1 | 3:.5 5:.5 6:2 r:1 | 5:.5 5:.5 9:1.5 8:.5 6:1 | 5:3 r:1"
s=Sec(c,590,607.2,104,'I IV I V I IV V I',65,bars=7);s.rep('mar',"1:.5 5:.5 3:.5 5:.5 1:.5 6:.5 3:.5 5:.5",50);s.bass('ubass','1...5...',70);s.rep('flS',RAB,72,1);s.dr('shk',70,'xoxoxoxo',44);s.arp('gtr','0213',.5,44,53,72)
s=Sec(c,607.2,622.8,72,'I:add9 IV:M7 I:add9 IV:M7 V:sus',65,bars=5);s.arp('cel','02413524',.5,50,65,89);s.pad('str',46,53,77,4,arc=12);s.arp('harp','0.2.4.2.',.5,44,53,77);s.mel('shaku',RAB,68,1,upto=2);s.mel('oca',RAB,66,1,bar=2)
s=Sec(c,622.8,638.2,76,'IV:add9 I V VI:m IV',65,bars=5);s.arp('cel','02413524',.5,48,65,89);s.pad('str',52,53,79,4);s.mel('shaku',"5:.5 5:.5 8:3 | r:4 | 5:.5 5:.5 9:3 | r:4",66,1);s.mel('oca',"r:4 | 5:.5 5:.5 8:3 | r:4 | 6:.5 6:.5 8:3",66,1);s.arp('harp','0.2.4.2.',.5,44,53,77)
s=Sec(c,638.2,647.1,84,'IV V I',65,bars=3);s.pad('str',58,53,81,5);s.mel('flL',"6:.5 6:.5 8:1.5 6:.5 5:1 | 7:1 8:1 9:2 | 8:4",74,1);s.mel('oca',"4:.5 4:.5 6:1.5 4:.5 3:1 | 5:1 6:1 7:2 | 5:4",62,1);s.arp('harp','01234567',.25,46,53,89)
# ---- 13 lake city
c=cue('13lake',647.1,692.4,lufs=-20,seed=13,fout=.06,tail=.4)
LK="1:1 5:1.5 6:.5 5:1 | 8:2 7:1 5:1 | 6:1.5 5:.5 4:1 3:1 | 5:3 r:1 | 1:1 5:1.5 6:.5 8:1 | 9:2 8:1 6:1 | 5:1 6:1 4:1 2:1 | 1:3 r:1"
s=Sec(c,647.12,661,100,'I bVII IV I I bVII',62,'mix',bars=6);s.hit(['taiko','gongk','brassL'],0,96,2);s.pad('str',64,50,81,5);s.mel('hornL',LK,84,0);s.mel('oca',LK,66,1);s.dr('taiko',41,'x..xx.x.',82);s.dr('taiko',48,'..x..x.x',58);s.dr('shk',70,'xoxoxoxo',58);s.bass('tubaL','1...5...',70)
s=Sec(c,661,692.4,112,'I bVII IV I VI:m IV bVII V',62,'mix',bars=15);s.rep('mar',"1:.5 5:.5 8:.5 5:.5 6:.5 5:.5 3:.5 5:.5",56);s.bass('ubass','1..15.1.',80);s.dr('taiko',45,'x..x..x.',66);s.dr('shk',70,'xoxoxoxo',58);s.dr('clap',39,'..x...x.',50);s.rep('pan',LK,72,1,upto=8);s.rep('hornL',LK,72,0,bar=8);s.pad('str',48,55,76,4,b0=4,arc=12);s.chop('gtr','x.xxx.xx',48,50,70,3,strum=.01,ln=.9)
# ---- 14 smallpox, treaties
c=cue('14loss',699,742.3,lufs=-26,room=4,seed=14,fin=2,fout=2,tail=3)
s=Sec(c,699.2,712.9,50,'I:m bVI IV:m',57,'min',bars=3);s.pad('str',44,40,60,3);s.mel('shaku',"5:3 4:1 | 3:4 | 4:2 5:2",52,1)
s=Sec(c,712.93,728,63,'bVI bIII bVII I:m',57,'min',bars=4);s.pad('str',46,45,67,4);s.arp('harp','0.1.2.1.',.5,40,57,76);s.mel('cello',"3:2 5:2 | 7:3 5:1 | 4:2 2:2 | 1:4",60)
s=Sec(c,728,742.3,50,'I:m bVI IV:m V:sus',57,'min',bars=3);s.pad('str',46,40,60,3);s.mel('cello',"1:2 3:2 | 5:3 3:1 | 4:4",60)
c=cue('14back',742.1,748.7,lufs=-21,seed=15,fin=.8,fout=.5)
s=Sec(c,742.1,748.6,100,'IV V I',62,bars=3);s.pad('str',62,50,81,5,arc=20);s.arp('harp','01234567',.25,56,55,93);s.mel('hornL',"4:1 6:1 8:2 | 7:1 8:1 9:2 | 8:4",76);s.dr('taiko',41,'x...x.x.',66)
# ---- 15 train
c=cue('15train',748.6,858.8,lufs=-21.5,seed=16,fout=1,tail=3)
TR="5-:.5 1:.5 1:.5 2:.5 3:1 1:1 | 6-:.5 1:.5 2:.5 1:.5 5-:2 | 5-:.5 1:.5 1:.5 2:.5 3:1 5:1 | 4:.5 3:.5 2:3 | 5:1 3:.5 2:.5 1:1 6-:1 | 4:.5 5:.5 4:.5 2:.5 1:1 r:1 | 5-:.5 6-:.5 1:.5 2:.5 3:.5 2:.5 7-:1 | 1:3 r:1"; TRc='I IV I V I IV V:7 I'
def train(a,b,bars,lead,oc=1,key=67,v=1,bj=True):
    s=Sec(c,a,b,118,TRc,key,bars=bars);s.bass('ubass','1.5.',84*v);s.dr('brush',38,'xoXoxoXo',48*v);s.dr('brush',42,'..x...x.',44*v);s.chop('gtr','.x.X',56*v,50,67,4,ln=.6,strum=.015)
    if bj:s.arp('banjo','03142314',.25,42*v,55,76,ln=1.2)
    if lead:s.rep(lead,TR,72*v,oct=oc,upto=8 if bars>8 else bars)
    return s
train(748.6,765.4,8,'fiddle')
s=train(765.4,777.15,6,None,key=60);s.mel('whis',TR,56,1);s.pad('str',44,55,76,3)
s=Sec(c,777.15,791.85,66,'VI:m IV VI:m V',60,bars=4);s.pad('str',44,45,64,3);s.mel('fiddle',"3:2 2:1 1:1 | 6-:4 | 3:2 5:2 | 2:4",50);s.arp('gtr','0.1.2.1.',.5,46,48,67)
train(791.85,810.4,9,'harm',0,67)
s=train(810.4,828.45,9,None,key=65);s.rep('clL',TR,70,oct=0,upto=8);s.chop('accord','.x.x',42,55,70,3)
s=train(828.45,840.3,6,'whis',1,key=65)
s=train(840.3,858.85,9,'fiddle',1,key=60,v=.9);s.pad('str',46,55,76,4)
# ---- 16 columbus
c=cue('16colum',863.2,902,lufs=-20.5,seed=17,fout=.4)
CO="1:1 1:.5 2:.5 3:1 1:1 | 5:1 5:.5 4:.5 3:2 | 4:1 4:.5 3:.5 2:1 7b-:1 | 1:3 r:1 | 5:1 5:.5 6:.5 7:1 5:1 | 8:1 7:.5 6:.5 5:2 | 4:.5 3:.5 2:.5 3:.5 4:1 2:1 | 1:3 r:1"
s=Sec(c,863.32,883.8,108,'I I IV I V I IV/V I',62,'mix',bars=9);s.mel('rec',CO,78,1);s.mel('tptL',CO,66,0);s.dr('tamb',54,'x.xxx.x.',56);s.dr('taiko',45,'x..xx...',62);s.chop('gtr','x.x.x.x.',54,50,66,3,ln=.8,strum=.012);s.bass('bsn','1...5...',70);s.dr('orchkit',38,'x.xxx.xx',44,b0=4);s.mel('bsn',"1:1 7b-:1 6-:1 5-:1",80,-1,bar=8)
s=Sec(c,883.8,891.4,112,'I bVII I V',62,'mix',bars=4);s.dr('orchkit',38,'xoxxxoxx',62);s.dr('taiko',40,'x...x...',74);s.mel('tptS',"1:.5 1:.25 1:.25 3:1 1:1 3:1 | 2:.5 2:.25 2:.25 4:1 2:2 | 1:.5 1:.25 1:.25 3:1 5:2 | 5:1 r:3",82);s.bass('tubaS','1.5.',82)
s=Sec(c,891.4,901.95,116,'I V:7 IV V:7 I',62,bars=5);s.chop('pizz','x.xxx.xx',56,52,74,3);s.mel('clS',"5:.5 3:.5 1:.5 3:.5 5:1 6:1 | 4:.5 2:.5 7-:.5 2:.5 4:1 r:1 | 6:.5 5:.5 4:.5 6:.5 8:1 r:1 | 7:.5 5:.5 4:.5 2:.5 5-:1 r:1 | 1:.5 r:3.5",76);s.bass('tubaS','1.5.',70);s.dr('wood',76,'..x...x.',46)
c=cue('16ellis',901.9,924.9,lufs=-25,room=4,seed=18,fin=.8,fout=2,tail=3)
s=Sec(c,902,924.7,66,'I:m bVI bIII bVII IV:m V:7',62,'min',bars=6);s.arp('piano','0.1.2.1.',.5,48,50,74);s.pad('str',42,48,67,3);s.mel('fiddle',"5:2 8:1 7:1 | 6:3 5:1 | 5:2 3:2 | 4:3 2:1 | 4:2 3:1 2:1 | 2:4",56,1);s.pad('accord',34,55,67,2)
# ---- 17 war: no percussion, no swells
c=cue('17war',933.5,1002.5,lufs=-27,room=4,seed=19,fin=3,fout=4,tail=4)
s=Sec(c,933.5,948.4,48,'I:m bVI I:m',55,'min',bars=3);s.pad('str',44,38,58,3);s.mel('cello',"5:3 3:1 | 1:4 | 5:2 4:2",54,-1)
s=Sec(c,964.4,1002.5,48,'I:m bVI IV:m I:m bVI bIII IV:m I:m',55,'min',bars=8);s.pad('str',42,38,58,3);s.mel('piano',"r:2 5:2 | r:4 | 4:2 3:2 | r:4 | r:2 8:2 | 7:4 | r:4 | 5:4",44,1);s.mel('cello',"r:8 | 1:2 4:2 | 3:4 | 1:2 6:2 | 5:4 | 4:2 1:2 | 1:4",52,-1)
c=cue('17treaty',1016,1028.4,lufs=-25,room=4,seed=20,fin=1,fout=2,tail=3)
s=Sec(c,1016,1028.4,60,'IV:add9 I V:sus',62,bars=3);s.arp('piano','02143142',.5,48,50,79);s.pad('str',46,50,74,4,arc=10);s.mel('flL',"6:2 5:2 | 3:2 5:2 | 2:4",56,1)
# ---- 18 revolution
c=cue('18tea',1028.5,1088,lufs=-20.5,seed=21,fout=.3)
FI="5-:.5 1:.5 1:.5 2:.5 3:1 1:1 | 2:.5 3:.5 4:.5 2:.5 5:1 r:1 | 5:.5 6:.5 5:.5 3:.5 4:1 2:1 | 3:.5 2:.5 1:.5 7-:.5 1:1 r:1"
s=Sec(c,1028.51,1045.3,104,'I V I/V I',67,bars=7);s.mel('flS',FI,74,1);s.dr('orchkit',38,'x.xxx.xx',42);s.chop('pizz','x.x.x.x.',50,52,71,3);s.mel('bsn',"1:1 r:1 5-:1 r:1 | 7-:1 5-:1 r:2 | 1:1 r:3",74,-1,bar=4)
s=Sec(c,1045.3,1055.1,120,'I:m bVI IV:m V:7 V:7',64,'hm',bars=5);s.pad('str',58,45,67,4,arc=28);s.chop('tbnS','x...x.x.',74,43,62,3);s.dr('taiko',40,'x.x.x.xx',80);s.bass('tubaS','1.1.1.1.',78);s.mel('hornL',"1:1.5 2:.5 3:2 | 1:1 3:1 6:2 | 5:1 4:1 3:1 1:1 | 2:2 5:2 | 7:4",82)
s=Sec(c,1055.1,1067.9,128,'I:m bVII bVI V:7 I:m bVII V:7',64,'hm',bars=7);s.dr('taiko',38,'X.xXx.X.',100);s.dr('kit',38,'..x...x.',86);s.dr('clap',39,'..x...x.',66);s.chop('brassS','X..X..x.',82,48,71,4,ln=.8);s.bass('tubaS','1..15.1.',88);s.mel('tptL',"8:1.5 7:.5 5:1 3:1 | 4:1.5 5:.5 4:2 | 3:1 4:1 6:1 8:1 | 7:3 r:1 | 8:1.5 7:.5 5:1 8:1 | 9:2 7:2 | 8:3 r:1",90);s.arp('str','01230123',.25,70,52,79,ln=1)
s=Sec(c,1067.9,1088,116,'I IV I V I IV V I',67,bars=10);s.rep('flS',FI,78,1);s.mel('tptS',FI,64,0,bar=4,upto=8);s.dr('orchkit',38,'x.xxx.xx',52);s.dr('tamb',54,'x.x.x.x.',46);s.bass('tubaS','1.5.',78);s.chop('tbnS','.x.x.x.x',54,50,67,3);s.dr('taiko',38,'x...x...',56);s.hit(['tptS','tubaS','timp'],36,94,.4,48,79,'I')
c=cue('19equal',1088.1,1109.8,lufs=-25.5,room=4,seed=22,fin=.5,fout=2.5,tail=3)
s=Sec(c,1088.1,1091.2,70,'IV:add9',62,bars=1);s.arp('piano','0213',.5,48,50,76)
s=Sec(c,1091.2,1109.7,54,'I:m bVI IV:m V:sus',59,'min',bars=4);s.pad('str',46,42,62,3);s.mel('cello',"5:2 3:2 | 1:3 3:1 | 4:2 6:2 | 5:4",60,-1);s.arp('piano','0...1...',.5,42,47,66)
# ---- 21 porch to stage (12/8 blues in A, the solo before it stays alone)
c=cue('21porch',1155.35,1181.6,lufs=-21,seed=23,fin=.4,fout=.5,tail=3)
s=Sec(c,1155.35,1173.5,80,'I:7 IV:7 I:7 V:7/IV:7 I:7 I:7',57,'mix',sw=.17,bars=6)
s.bass('gtr','1.1.1.1.',62,45);s.chop('gtr','..x...x.',50,57,69,3,ln=.6,strum=.02);s.dr('kit',36,'x.x.x.x.',44);HB="r:1 5:.5 7:.5 8:1.5 7:.5 | 5:.5 4:.5 3b:.5 1:2.5 | r:1 5:.5 7:.5 8:.5 9:.5 8:1 | 7:.5 5:.5 4:.5 3b:.5 1:2 | r:1 1:.5 3b:.5 4:.5 5:1.5 | 3b:.5 1:3.5"
s.mel('harm',HB,72,0)
s=Sec(c,1173.5,1181.5,128,'I:7 IV:7 I:7 V:7',57,'mix',sw=.17,bars=4);s.walk(v=94);s.dr('kit',36,'x.x.x.x.',88);s.dr('kit',38,'..x...x.',100);s.dr('kit',51,'xxxxxxxx',66);s.dr('kit',49,'x...............',90,b1=1);s.chop('strat','x.xx.xx.',74,52,69,4,ln=.6);s.chop('brassS','X..x..X.',86,55,74,4,ln=.5);s.mel('sax',"8:.5 8:.5 7:.5 5:.5 7:1 5:1 | 4:.5 5:.5 7:.5 8:1.5 r:1 | 10b:.5 9:.5 8:.5 7:.5 8:1 5:1 | 7:.5 5:.5 4:.5 3b:.5 1:2",84,0);s.hit(['kit','brassS','ubass','strat'],None,100,1.2,50,74,'I:7')
# ---- 22 moon
c=cue('22moon',1225,1278.5,lufs=-22.5,room=4,seed=24,fin=1.5,fout=2.5,tail=4)
s=Sec(c,1225,1247.7,66,'IV:M7 I:add9 IV:M7 V:sus VI:m9 V:sus',62,bars=6);s.arp('cel','02413524',.5,44,69,93);s.arp('harp','0.2.4.2.',.5,46,50,77);s.pad('str',44,62,86,3,arc=14);s.mel('flL',"r:4 | 5:2 8:2 | 7:3 5:1 | 6:2 5:2 | 3:2 5:1 6:1 | 9:4",62,0)
s=Sec(c,1247.7,1256.5,70,'IV:add9 I',62,bars=3);s.pad('str',74,48,86,6);s.pad('hornL',66,50,69,3);s.mel('hornL',"5-:1 1:1 2:1 3:1 | 5:2 3:1 2:1| 1:4",78);s.arp('harp','01234567',.25,56,50,93);s.pad('choir',46,60,77,3);s.dr('timp',38,'x.......',56,b1=1)
s=Sec(c,1256.5,1278.5,76,'I IV I V I IV I',62,bars=7);s.arp('cel','02413524',.5,46,65,89);s.pad('str',48,55,79,4);s.mel('shaku',RAB,66,1,upto=2);s.mel('oca',RAB,66,1,bar=2,upto=4);s.mel('flL',RAB,66,1,bar=4,upto=6);s.mel('oca',"r:4 | r:4",1,bar=4);s.arp('harp','0.2.4.2.',.5,42,50,77)
# ---- 23 reflection
c=cue('23real',1278.5,1340.3,lufs=-24,room=4,seed=25,fin=1,fout=2,tail=3)
s=Sec(c,1278.5,1305,78,'I V VI:m IV I V IV V',60,bars=9);s.arp('piano','02143142',.5,52,50,76);s.pad('str',40,52,72,3,b0=2,arc=8);s.mel('flL',HOME,60,1,bar=1);s.bass('ubass','1...',56,b0=4);s.arp('gtr','0.2.1.2.',.5,42,48,67,b0=4)
s=Sec(c,1305,1317.7,64,'VI:m III:m IV II:m',60,bars=3);s.pad('str',48,48,69,4);s.mel('cello',"3:3 5:1 | 7:2 5:2 | 6:4",62,-1);s.arp('piano','0.1.2.1.',.5,46,48,72)
s=Sec(c,1317.7,1340.2,80,HOMEc,60,bars=8);s.pad('str',52,50,79,5,arc=14);s.arp('piano','02143142',.5,52,50,79);s.mel('hsolo',HOME,72,0);s.mel('vln',HOME,56,1,bar=0);s.arp('harp','0.2.4.2.',.5,42,55,84);s.bass('ubass','1.5.',58)
# ---- 24 tv cartoon
c=cue('24tv',1344.5,1383.4,lufs=-20,seed=26,fin=.05,fout=.15,tail=1.5)
TV="5:.25 6:.25 5:.25 4#:.25 5:.5 8:.5 5:.5 3:.5 1:.5 r:.5 | 2:.25 3:.25 2:.25 1#:.25 2:.5 5:.5 4:.5 2:.5 7-:.5 r:.5 | 1:.25 3:.25 5:.25 8:.25 7:.5 6:.5 5:.5 6:.5 3:.5 r:.5 | 4:.25 3:.25 2:.25 1:.25 7-:.5 2:.5 1:.5 5-:.5 1:.5 r:.5"
s=Sec(c,1344.5,1348.7,138,'I V:7',60,bars=2);s.mel('tptS',"5-:.5 5-:.25 5-:.25 1:1 3:1 5:1 | 5:.5 4:.5 2:.5 7-:.5 5-:1 r:1",90);s.bass('tubaS','1.5.',88);s.dr('orchkit',38,'xoxoxoxoxoxoxoxo',52);s.arp('xyl','01234567',.25,58,65,96)
s=Sec(c,1348.7,1370.2,152,'I V:7 I IV/V:7 IV I II:7 V:7',60,bars=14);s.rep('xyl',TV,74,1);s.bass('tubaS','1.5.1.5.',86);s.chop('pizz','.x.x.x.x',62,55,74,3);s.dr('wood',76,'x.x.x.x.',56);s.rep('clS',"r:4 | r:2 5:.5 4:.5 3:.5 2:.5 | r:4 | 8:.5 r:.5 5:.5 r:.5 1:1 r:1",80,0);s.dr('brush',38,'..x...x.',60);s.rep('tptS',"r:4|r:4|r:3 5:.25 5:.25 5:.5|r:4",74,0)
s=Sec(c,1370.2,1383.0,152,'IV I V:7 I IV I V:7 I',60,bars=8);s.rep('xyl',TV,74,1);s.rep('flS',TV,60,1);s.bass('tubaS','1.5.1.5.',86);s.chop('pizz','.x.x.x.x',62,55,74,3);s.dr('wood',76,'x.x.x.x.',56);s.dr('brush',38,'..x...x.',62);s.hit(['tptS','tubaS','timp','xyl'],None,108,.35,48,84,'I')

# ---- chapter cards
_K='cA cB cC cD cE cF cG cH cI cJ cL cM cN'.split()
for _i,_n in enumerate(_K):
    _a=1428+_i*4;_q=_n in('cL','cM');c=cue('card_'+_n,_a,_a+3.25,lufs=-24 if _q else -20.5,seed=40+_i,fout=.5,tail=.7,fin=.005)
    _k=62+[0,0,1,1,2,2,3,3,4,4,2,0,5][_i]
    s=Sec(c,_a+.03,_a+1.03,120,'V:7',_k,bars=1,bt=2)
    s.mel('pizz',"5-:.5 6-:.5 7-:.5 7-:.5",60 if _q else 84,1);s.arp('koto','0123',.5,56,62,84)
    s=Sec(c,_a+1.03,_a+3.25,108,'VI:m' if _n=='cM' else 'II:m' if _q else 'I',_k,bars=1)
    if _q: s.pad('str',52,50,74,4);s.mel('clS',"3:1.5 2:.5 1:2",70)
    else:
        s.hit(['pizz','harp','glock','ubass'],None,92,.6,40,84);s.dr('taiko',45,'x.......',80)
        s.mel('flS',"5:.5 8:.5 6:.5 5:.5 8:2" if _n!='cN' else "5:.5 6:.5 8:.5 9:.5 10:2",82,1);s.arp('mar','0213',.5,46,60,80)
    if _n=='cN': s.pad('str',60,55,79,4);s.arp('harp','01234567',.25,60,60,96)
# BOOST: bring each melody forward over its backing, lighten the bass
import re as _r
_B=dict(zip('01open 02sail 03beach 03mkt 04quest 05tech 06diner 07net 09wu 10cards 13lake 14loss 15train 16ellis 17war 18tea 19equal 21porch 22moon 23real'.split(),[6,2,3,4,3,7,3,3,4,7,6,4,6,6,6,4,6,6,2,4]))
_L=dict(_r.findall(r"'(\w+)':'([^']*)'",open('lead.py').read().split('LEAD=')[1].split('\n')[0]))
for _c in C:
    for _i in _L.get(_c.name,'').split(): _c.mixv[_i]=_B.get(_c.name,0)
    for _i in('ubass','ebass','tubaS','tubaL'): _c.mixv[_i]=-3
if __name__=='__main__':
    tot=0
    for c in C:
        c.out();bad=c.chk.count(False);print(c.name,round(c.b-c.a,1),'notes',sum(map(len,c.T.values())),'offchord',f"{bad}/{len(c.chk)}")
    json.dump([dict(n=c.name,a=c.a,b=c.b,lufs=c.lufs,fin=c.fin,fout=c.fout,tail=c.tail) for c in C],open('cues.json','w'))
