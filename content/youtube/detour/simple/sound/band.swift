// band score.json out.wav : plays a score on sampled instruments, offline
import AVFoundation
struct Note:Decodable{let t:Double;let d:Double;let p:Int;let v:Int}
struct Zone:Decodable{let f:Int;let r:Int;let lo:Int;let hi:Int;let lv:Int;let hv:Int;let s:Int;let e:Int;let g:Float}
struct Track:Decodable{let files:[String]?;let zones:[Zone]?;let rel:Double?;let inst:String;let prog:Int?;let bank:Int?;let gain:Float?;let pan:Float?;let verb:Float?;let notes:[Note]}
struct Score:Decodable{let len:Double;let room:Int?;let tracks:[Track]}
let a=CommandLine.arguments
let s=try JSONDecoder().decode(Score.self,from:Data(contentsOf:URL(fileURLWithPath:a[1])))
let sr=48000.0,fmt=AVAudioFormat(standardFormatWithSampleRate:sr,channels:2)!
let e=AVAudioEngine()
try e.enableManualRenderingMode(.offline,format:fmt,maximumFrameCount:512)
let dry=AVAudioMixerNode(),wet=AVAudioMixerNode(),rv=AVAudioUnitReverb()
[dry,wet,rv].forEach{e.attach($0)}
rv.loadFactoryPreset(AVAudioUnitReverbPreset(rawValue:s.room ?? 3)!);rv.wetDryMix=100
e.connect(dry,to:e.mainMixerNode,format:fmt);e.connect(wet,to:rv,format:fmt);e.connect(rv,to:e.mainMixerNode,format:fmt)
var players:[(AVAudioPlayerNode,AVAudioPCMBuffer)]=[]
func zoneTrack(_ t:Track)throws->AVAudioPCMBuffer{
 let N=Int(s.len*sr);let o=AVAudioPCMBuffer(pcmFormat:fmt,frameCapacity:AVAudioFrameCount(N))!;o.frameLength=AVAudioFrameCount(N)
 let L=o.floatChannelData![0],R=o.floatChannelData![1];for i in 0..<N{L[i]=0;R[i]=0}
 let fs=try t.files!.map{try AVAudioFile(forReading:URL(fileURLWithPath:$0))}
 var rr=0
 for n in t.notes{
  let c=t.zones!.filter{$0.lo<=n.p&&n.p<=$0.hi&&$0.lv<=n.v&&n.v<=$0.hv};if c.isEmpty{continue}
  rr+=1;let z=c[rr%c.count],f=fs[z.f],sf=f.processingFormat
  let ratio=pow(2.0,Double(n.p-z.r)/12)*sf.sampleRate/sr
  let rel=t.rel ?? 0.25,need=min(z.e-z.s,Int((n.d+rel)*sr*ratio)+4);if need<8{continue}
  let b=AVAudioPCMBuffer(pcmFormat:sf,frameCapacity:AVAudioFrameCount(need))!;f.framePosition=AVAudioFramePosition(z.s);try f.read(into:b,frameCount:AVAudioFrameCount(need))
  let a0=b.floatChannelData![0],a1=sf.channelCount>1 ? b.floatChannelData![1]:a0,len=Int(b.frameLength)
  let g=z.g*Float(0.35+0.65*Double(n.v)/127),st=Int(n.t*sr),dn=Int(n.d*sr),rn=Int(rel*sr)
  var i=0;while i<dn+rn{let x=Double(i)*ratio,k=Int(x);if k+1>=len||st+i>=N{break};let q=Float(x-Double(k))
   var v=g;if i>dn{v*=pow(1-Float(i-dn)/Float(rn),2)};let left=len-k;if left<200{v*=Float(left)/200}
   L[st+i]+=(a0[k]*(1-q)+a0[k+1]*q)*v;R[st+i]+=(a1[k]*(1-q)+a1[k+1]*q)*v;i+=1}
 };return o}
var ev:[(Int,Int,Int,Int,Int)]=[] // frame,on?,track,pitch,vel
var ss:[AVAudioUnitSampler]=[]
for (i,t) in s.tracks.enumerated(){
 let u=AVAudioUnitSampler();let pn=AVAudioPlayerNode();let z=t.zones != nil;let src:AVAudioNode=z ? pn:u;e.attach(src)
 let m=AVAudioMixerNode();e.attach(m);e.connect(src,to:m,format:fmt)
 e.connect(m,to:[AVAudioConnectionPoint(node:dry,bus:dry.nextAvailableInputBus),AVAudioConnectionPoint(node:wet,bus:wet.nextAvailableInputBus)],fromBus:0,format:fmt)
 do{ if z{players.append((pn,try zoneTrack(t)))} else if t.inst.hasSuffix(".dls"){let b=t.bank ?? 0
   try u.loadSoundBankInstrument(at:URL(fileURLWithPath:t.inst),program:UInt8(t.prog ?? 0),bankMSB:b==128 ? 0x78:0x79,bankLSB:UInt8(b==128 ? 0:b))}
  else{try u.loadInstrument(at:URL(fileURLWithPath:t.inst))} }catch{print("LOADFAIL",t.inst,error.localizedDescription)}
 m.outputVolume=t.gain ?? 1; m.pan=t.pan ?? 0
 if let d=m.destination(forMixer:wet,bus:0){d.volume=t.verb ?? 0.25}
 for c in 0..<16{ if let d=m.destination(forMixer:wet,bus:c){d.volume=t.verb ?? 0.25} }
 ss.append(u)
 if !z{for n in t.notes{ev.append((Int(n.t*sr),1,i,n.p,n.v));ev.append((Int((n.t+n.d)*sr),0,i,n.p,0))}}
}
ev.sort{$0.0==$1.0 ? $0.1<$1.1 : $0.0<$1.0}
try e.start()
for p in players{p.0.scheduleBuffer(p.1,completionHandler:nil);p.0.play()}
var out:AVAudioFile?=try AVAudioFile(forWriting:URL(fileURLWithPath:a[2]),settings:[AVFormatIDKey:kAudioFormatLinearPCM,AVSampleRateKey:sr,AVNumberOfChannelsKey:2,AVLinearPCMBitDepthKey:24,AVLinearPCMIsFloatKey:false])
let buf=AVAudioPCMBuffer(pcmFormat:fmt,frameCapacity:512)!
let total=Int(s.len*sr);var pos=0,k=0
while pos<total{
 while k<ev.count && ev[k].0<=pos{let x=ev[k];if x.1==1{ss[x.2].startNote(UInt8(x.3),withVelocity:UInt8(x.4),onChannel:0)}else{ss[x.2].stopNote(UInt8(x.3),onChannel:0)};k+=1}
 var n=min(512,total-pos);if k<ev.count{n=min(n,max(1,ev[k].0-pos))}
 let st=try e.renderOffline(AVAudioFrameCount(n),to:buf);if st != .success{print("render",st.rawValue);break}
 try out!.write(from:buf);pos+=n}
out=nil
print("ok",a[2])
