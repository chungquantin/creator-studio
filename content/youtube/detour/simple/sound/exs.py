import struct,sys
def parse(p):
    b=open(p,'rb').read();o=0;Z=[];G=[];S=[]
    while o+84<=len(b):
        sig,size=struct.unpack('<II',b[o:o+8]);t=(sig&0x0f000000)>>24;d=b[o:o+84+size];q=d[84:];nm=d[20:84].split(b'\0')[0].decode('latin1')
        if t==1: Z.append(dict(root=q[1],fine=struct.unpack('b',q[2:3])[0],vol=struct.unpack('b',q[4:5])[0],lo=q[6],hi=q[7],lv=q[9],hv=q[10],st=struct.unpack('<i',q[12:16])[0],en=struct.unpack('<i',q[16:20])[0],opt=q[0],grp=struct.unpack('<i',q[88:92])[0],smp=struct.unpack('<i',q[92:96])[0] if len(q)>=96 else 0))
        if t==2: G.append((nm,q[:40].hex()))
        if t==3: S.append(nm)
        o+=84+size
    return Z,G,S
if __name__=='__main__':
    Z,G,S=parse(sys.argv[1]);print(len(Z),S)
    for i,g in enumerate(G):print(i,g,sum(z['grp']==i for z in Z))
    for z in Z[:4]:print(z)
