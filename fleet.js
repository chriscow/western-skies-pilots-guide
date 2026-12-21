// Purchasable fixed-wing aircraft from pilots.nimblebit.com/wiki/plane-{id}.html.
// The final three pairs are [direct minutes, fuel and maintenance in dollars]
// for the published 25, 50 and 100 nm examples, respectively.
const fleet = [
  ["Sparrow","sparrow","SPL",35000,600,1,50,82,250,"Single piston",[23,49],[42,95],[78,186]],
  ["Teal","a5","PPL+SEA",50000,900,1,80,90,300,"Single piston",[21,54],[39,106],[72,210]],
  ["Skylark","skylark","SPL",60000,1400,3,100,122,550,"Single piston",[18,78],[32,150],[56,296]],
  ["Dragonfly","dragonfly","PPL",65000,900,0,545,90,270,"Single piston",[21,90],[37,172],[71,337]],
  ["Bushmaster","bushmaster","PPL",75000,900,6,600,125,560,"Single piston",[17,111],[30,211],[53,409]],
  ["Swallow","swallow","PPL",95000,1800,4,200,172,860,"Single piston",[14,83],[25,157],[42,306]],
  ["Goshawk","goshawk","PPL",105000,2400,4,300,172,760,"Single piston",[14,77],[24,149],[43,291]],
  ["Bison","bison","PPL",110000,1000,12,1200,105,470,"Single piston",[20,161],[35,296],[64,567]],
  ["Merlin","merlin","PPL",125000,2100,4,140,200,900,"Single piston",[14,90],[22,170],[38,330]],
  ["Seal","goose","ME+SEA",125000,1600,8,700,160,560,"Twin piston",[15,165],[25,305],[43,584]],
  ["Twinhawk","twinhawk","ME",145000,2700,6,400,180,1100,"Twin piston",[14,94],[23,180],[41,352]],
  ["Packhorse","packhorse","CPL",150000,1900,9,1300,180,990,"Single turboprop",[14,161],[24,297],[41,569]],
  ["Tern","tris","ME",180000,1900,17,1400,144,860,"Three pistons",[15,163],[27,304],[48,584]],
  ["Puffin","puffin","ME",220000,1300,19,1800,170,770,"Twin turboprop",[16,216],[26,391],[44,740]],
  ["Jackdaw","pc12","CPL",320000,2400,9,1060,275,1790,"Single turboprop",[13,158],[19,286],[30,541]],
  ["Monarch","monarch","ME",400000,3200,9,900,290,1740,"Twin turboprop",[12,212],[18,377],[29,708]],
  ["Swift","swift","JET",500000,2400,5,200,305,1220,"Single jet",[13,143],[19,255],[31,480]],
  ["Shire","shire","ME",600000,3900,36,3400,215,860,"Twin turboprop",[13,327],[21,583],[35,1096]],
  ["Godwit","f50","ME",1200000,4400,50,5500,282,1270,"Twin turboprop",[11,376],[17,659],[29,1225]],
  ["Stratus","stratus","JET",1200000,3600,8,700,470,3290,"Twin jet",[12,236],[17,383],[26,678]],
  ["Loon","cl415","ME+SEA",1300000,2900,30,2900,180,900,"Twin turboprop",[14,446],[23,789],[41,1474]],
  ["Peregrine","f900","JET",1700000,5200,12,1500,475,4560,"Three jets",[11,357],[17,578],[26,1021]],
  ["Zephyr","zephyr","JET",1900000,5400,50,5500,445,1780,"Twin jet",[10,441],[16,728],[25,1301]],
  ["Heron","heron","ATP",2000000,4200,76,7500,340,1190,"Twin turboprop",[12,461],[18,800],[28,1479]],
  ["Pelican","pelican","ATP",2700000,4400,85,9000,410,1440,"Four jets",[11,792],[16,1293],[25,2297]],
  ["Fire Eagle","be200","JET+SEA",2800000,4200,44,7500,300,1200,"Twin jet",[12,780],[17,1298],[27,2334]],
  ["Gannet","a220","ATP",3200000,4800,120,12000,447,3400,"Twin jet",[10,737],[16,1194],[25,2108]],
  ["Water Dragon","ag600","ATP+SEA",3200000,4900,50,12000,270,1620,"Four turboprops",[13,901],[20,1503],[32,2707]],
  ["Skyliner","skyliner","ATP",4000000,6200,150,15000,450,4050,"Twin jet",[10,932],[16,1490],[24,2605]],
  ["Kestrel","kestrel","HVY",7000000,6800,200,20000,460,3680,"Twin jet",[10,1208],[16,1924],[25,3358]],
  ["Albatross","albatross","HVY",14000000,8800,300,30000,490,7350,"Twin jet",[10,1983],[16,2984],[24,4985]],
  ["Condor","condor","HVY",28000000,9800,400,40000,490,7010,"Four jets",[11,3000],[16,4411],[25,7233]],
].map(([name, id, license, price, runway, seats, cargo, speed, range, engine,
  [minutes25, cost25], [minutes50, cost50], [minutes, cost]]) => ({
  name, id, license, price, runway, seats, cargo, speed, range, engine, minutes, cost,
  trips: {
    25: {minutes: minutes25, cost: cost25},
    50: {minutes: minutes50, cost: cost50},
    100: {minutes, cost}
  }
}));
