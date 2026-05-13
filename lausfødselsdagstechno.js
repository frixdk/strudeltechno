/*
@title Laus fødselsdagstæggno
@by frix
*/

setCps(138/60/4)

const lausKick = s("sbd!4").distort("3:.3")._scope().duck("2:3:4").duckattack(.2).duckdepth(.8)

const lausTrommesolo = s("sd sd sd [sd sd] [~ sd] [sd ~] [~ sd] [sd sd]").fast(1).bank("RolandTR909").distort("3:.3").gain(0.4)._scope()

const lausSyre = n(irand(10).sub(7).seg(16).fast(1)).scale("f#:minor").rib(46,1).distort("2.2:.3")
  .s("sawtooth").lpf(tri.range(300, 1600).slow(16)).lpq(12).orbit(2)._pianoroll()
const lausRullebas =  note("~ f#1 f#1 f#1").fast(4).sound("sawtooth").lpf(500).decay(0.2).gain(1)._scope()

const lausHihat = s("hh hh hh hh").bank("RolandTR909").fast(4).gain(0.2)._scope()

const lausOpenhat = s("~ oh").bank("RolandTR909").fast(4).gain(0.4).decay(0.2)._scope()
arrange(
  [2, stack(lausKick.hpf(1500), lausRullebas.hpf(500))],
  [7, stack(lausKick, lausHihat, lausRullebas)],
  [1, stack(lausHihat, lausRullebas.hpf(500))],
  [7, stack(lausKick, lausHihat, lausRullebas, lausOpenhat)],
  [1, stack(lausHihat, lausRullebas)],
  [8, stack(lausKick, lausHihat, lausRullebas, lausSyre)],
  [8, stack(lausKick, lausHihat, lausRullebas, lausSyre, lausOpenhat)],
  [7, stack(lausHihat, lausRullebas, lausSyre.delay(0.9))],
  [1, stack(lausKick, lausSyre.delay(0.9), lausTrommesolo.delay(0.1), lausHihat)],
  [7, stack(lausKick, lausHihat, lausRullebas, lausSyre.delay(0.5), lausOpenhat)],
  [2, stack(lausKick, lausHihat, lausRullebas, lausSyre.delay(0.6), lausOpenhat.delay(0.1))],
  [2, stack(lausKick, lausHihat.delay(0.3), lausRullebas, lausSyre.delay(0.9), lausOpenhat.delay(0.9))],
  [2, stack(lausKick, lausHihat, lausRullebas, lausTrommesolo.delay(0.7))],
)
