import {BALANCE, DEFINITIONS, EFFECTS, PATTERN, type CardId, type Intent, ZONE_NAMES} from './content';

export type Zone = keyof typeof ZONE_NAMES;
export type CardInstance = {id:string;definitionId:CardId;ownerShipId:string;overclockUsed:boolean;handCost?:number};
export type Ship = {id:string;ownerId:string;name:string;hull:number;maxHull:number;shield:number;armour:number;cp:number};
export type GameEvent = {id:number;round:number;kind:'system'|'draw'|'play'|'damage'|'shield'|'policy'|'enemy'|'result';text:string;sourceId?:string;targetId?:string;shieldLoss?:number;hullLoss?:number};
export type Battle = {schemaVersion:1;seed:string;rng:number;sequence:number;round:number;phase:'player'|'victory'|'defeat';player:Ship;enemy:Ship;intent:Intent;
  cards:Record<string,CardInstance>;zones:Record<Zone,string[]>;policies:{breaker:boolean;em:boolean;overclock:boolean};breakerCount:number;emActive:boolean;log:GameEvent[];actions:Action[]};
export type Action = {type:'play';expectedSequence:number;ownerShipId:string;cardInstanceId:string;targetId:string}|{type:'endRound';expectedSequence:number};
export type Damage = {raw:number;effectiveArmour:number;shieldLoss:number;hullLoss:number};
export type CardPreview = {cost:number;targetId:string;damage?:Damage;shieldGain:number;boosted:boolean;emWillActivate:boolean;error?:string};
export const round2 = (n:number)=>Math.round((n+Number.EPSILON)*100)/100;

export function calculateDamage(base:number,target:Pick<Ship,'hull'|'shield'|'armour'>,options:{outgoing?:number;incoming?:number;penetration?:number}={}):Damage{
  const raw=base*(options.outgoing??1)*Math.max(.25,options.incoming??1);
  const effectiveArmour=Math.max(0,Math.min(1,target.armour))*(1-Math.max(0,Math.min(1,options.penetration??0)));
  return {raw:round2(raw),effectiveArmour,shieldLoss:round2(Math.min(target.shield,raw)),hullLoss:round2(Math.min(target.hull,Math.max(0,raw-target.shield)*(1-effectiveArmour)))};
}
function seedHash(seed:string){let n=2166136261;for(let i=0;i<seed.length;i++){n^=seed.charCodeAt(i);n=Math.imul(n,16777619);}return n>>>0||1;}
function random(s:Battle){let n=s.rng;n^=n<<13;n^=n>>>17;n^=n<<5;s.rng=n>>>0;return s.rng/4294967296;}
function shuffle(s:Battle,ids:string[]){for(let i=ids.length-1;i>0;i--){const j=Math.floor(random(s)*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}return ids;}
function event(s:Battle,kind:GameEvent['kind'],text:string,extra:Partial<GameEvent>={}){s.log.push({id:s.log.length+1,round:s.round,kind,text,...extra});}
function hasPolicy(s:Battle,id:CardId){return s.zones.policy.some(i=>s.cards[i].definitionId===id);}
function syncPolicies(s:Battle){s.policies={breaker:hasPolicy(s,'bs_breaker'),em:hasPolicy(s,'bs_em'),overclock:hasPolicy(s,'bs_overclock')};}
function draw(s:Battle,count:number){
  let drawn=0;
  while(drawn<count){
    if(!s.zones.draw.length){if(!s.zones.discard.length)break;s.zones.draw=shuffle(s,s.zones.discard.splice(0));event(s,'system','棄牌堆重新洗入抽牌堆。');}
    const id=s.zones.draw.shift()!;const c=s.cards[id];const def=DEFINITIONS[c.definitionId];
    delete c.handCost;
    if(s.policies.overclock&&def.baseCost>=2&&c.definitionId!=='bs_overclock'&&!c.overclockUsed){c.handCost=1;c.overclockUsed=true;event(s,'policy',`超頻供能：${def.nameZh} 本手費用降至 1 CP。`);}
    s.zones.hand.push(id);drawn++;
  }
  event(s,'draw',`抽取 ${drawn} 張牌，指令點 ${s.player.cp} CP。`);
}
function commitIntent(s:Battle){const entry=PATTERN[(s.round-1)%PATTERN.length];s.intent={...entry,targetId:entry.targetMode==='self'?s.enemy.id:s.player.id};}
export function createBattle(seed='EVENTIDE-01'):Battle{
  const s:Battle={schemaVersion:1,seed,rng:seedHash(seed),sequence:0,round:1,phase:'player',
    player:{id:'bb-01',ownerId:'player-01',name:'曙光號',hull:BALANCE.playerHull,maxHull:BALANCE.playerHull,shield:0,armour:BALANCE.playerArmour,cp:BALANCE.cp},
    enemy:{id:'fg-01',ownerId:'enemy-01',name:'攔截者',hull:BALANCE.enemyHull,maxHull:BALANCE.enemyHull,shield:BALANCE.enemyShield,armour:BALANCE.enemyArmour,cp:0},
    intent:{...PATTERN[0],targetId:'bb-01'},cards:{},zones:{draw:[],hand:[],discard:[],policy:[],expended:[],exhaust:[]},
    policies:{breaker:false,em:false,overclock:false},breakerCount:0,emActive:false,log:[],actions:[]};
  for(const def of Object.values(DEFINITIONS))for(let n=1;n<=def.count;n++){
    const id=`bb-01:${def.id}:${n}`;s.cards[id]={id,definitionId:def.id,ownerShipId:s.player.id,overclockUsed:false};s.zones.draw.push(id);
  }
  shuffle(s,s.zones.draw);event(s,'system','躍遷完成。偵測到敵方護衛艦，進入交戰狀態。');draw(s,BALANCE.handSize);return s;
}
export function cardCost(s:Battle,id:string){const c=Object.hasOwn(s.cards,id)?s.cards[id]:undefined;return c?c.handCost??DEFINITIONS[c.definitionId].baseCost:0;}
export function previewCard(s:Battle,id:string,targetId?:string):CardPreview{
  const c=Object.hasOwn(s.cards,id)?s.cards[id]:undefined;const def=c?DEFINITIONS[c.definitionId]:undefined;
  const actualTarget=targetId??(def?.category==='assault'?s.enemy.id:s.player.id);
  const result:CardPreview={cost:cardCost(s,id),targetId:actualTarget,shieldGain:0,boosted:false,emWillActivate:false};
  if(s.phase!=='player')return {...result,error:'戰鬥已結束。'};
  if(!c||!s.zones.hand.includes(id))return {...result,error:'此卡牌已不在手牌中。'};
  if(c.ownerShipId!==s.player.id||s.player.hull<=0)return {...result,error:'此艦無法使用這張卡牌。'};
  if(actualTarget!==(def!.category==='assault'?s.enemy.id:s.player.id)||(def!.category==='assault'&&s.enemy.hull<=0))return {...result,error:'目標無效。'};
  const effect=EFFECTS[c.definitionId];
  result.boosted=def!.category==='assault'&&s.policies.breaker&&s.breakerCount===BALANCE.breakerEvery-1;
  result.shieldGain=effect.shield??0;result.emWillActivate=result.shieldGain>0&&s.policies.em;
  if(effect.damage!==undefined)result.damage=calculateDamage(effect.damage,s.enemy,{outgoing:result.boosted?BALANCE.breakerMultiplier:1,penetration:effect.penetration});
  if(result.cost>s.player.cp)result.error=`需要 ${result.cost} CP，目前剩餘 ${s.player.cp} CP。`;
  return result;
}
export function previewEnemy(s:Battle):Damage|undefined{
  if(s.intent.kind!=='attack')return undefined;
  return calculateDamage(s.intent.damage,s.player,{incoming:s.emActive?BALANCE.emMultiplier:1});
}
function applyDamage(s:Battle,target:Ship,damage:Damage,sourceId:string,label:string){
  target.shield=round2(Math.max(0,target.shield-damage.shieldLoss));target.hull=round2(Math.max(0,target.hull-damage.hullLoss));
  event(s,'damage',`${label} → ${target.name}：護盾 −${damage.shieldLoss}，艦體 −${damage.hullLoss}。`,{sourceId,targetId:target.id,shieldLoss:damage.shieldLoss,hullLoss:damage.hullLoss});
}
function terminal(s:Battle){
  if(s.enemy.hull<=0){s.phase='victory';event(s,'result','敵艦已被擊毀。航線解除封鎖，任務完成。');return true;}
  if(s.player.hull<=0){s.phase='defeat';s.player.shield=0;s.player.cp=0;s.emActive=false;s.breakerCount=0;s.zones.discard.push(...s.zones.policy.splice(0));s.policies={breaker:false,em:false,overclock:false};event(s,'result','曙光號失去作戰能力。任務失敗。');return true;}
  return false;
}
export function transition(original:Battle,action:Action):{state:Battle;events:GameEvent[];error?:string}{
  const reject=(error:string)=>({state:original,events:[],error});
  if(original.phase!=='player')return reject('戰鬥已結束，請重新開始。');
  if(action.expectedSequence!==original.sequence)return reject('這項指令已處理，請使用目前的戰鬥狀態。');
  if(action.type!=='play'&&action.type!=='endRound')return reject('未知指令。');
  let preview:CardPreview|undefined;
  if(action.type==='play'){
    if(action.ownerShipId!==original.player.id)return reject('卡牌擁有者無效。');
    preview=previewCard(original,action.cardInstanceId,action.targetId);if(preview.error)return reject(preview.error);
  }
  const s:Battle=structuredClone(original);const logStart=s.log.length;s.sequence++;s.actions.push({...action});
  if(action.type==='play'){
    const c=s.cards[action.cardInstanceId];const def=DEFINITIONS[c.definitionId];const p=preview!;
    s.player.cp-=p.cost;s.zones.hand.splice(s.zones.hand.indexOf(c.id),1);delete c.handCost;s.zones[def.destination].push(c.id);
    event(s,'play',`打出「${def.nameZh}」，消耗 ${p.cost} CP。`,{sourceId:s.player.id,targetId:p.targetId});
    if(def.category==='policy'){syncPolicies(s);if(c.definitionId==='bs_breaker')s.breakerCount=0;event(s,'policy',`「${def.nameZh}」啟用，持續至戰鬥結束。`);}
    if(def.category==='assault'){
      if(s.policies.breaker){s.breakerCount=(s.breakerCount+1)%BALANCE.breakerEvery;if(p.boosted)event(s,'policy','破甲觸發：本張突襲傷害 +20%。');}
      if(p.damage)applyDamage(s,s.enemy,p.damage,s.player.id,def.nameZh);
    }
    if(p.shieldGain){s.player.shield=round2(s.player.shield+p.shieldGain);event(s,'shield',`${s.player.name} 獲得 ${p.shieldGain} 護盾。`);if(p.emWillActivate){s.emActive=true;event(s,'policy','電磁干擾生效：本回合敵方攻擊傷害 −25%。');}}
    terminal(s);
  }else{
    const count=s.zones.hand.length;for(const id of s.zones.hand)delete s.cards[id].handCost;
    s.zones.discard.push(...s.zones.hand.splice(0));s.player.cp=0;event(s,'system',`全隊結束回合，棄置 ${count} 張未使用手牌。`);
    event(s,'enemy',`敵方行動：${s.intent.label}。`);
    if(s.intent.kind==='attack'&&s.intent.targetId===s.player.id){const d=previewEnemy(s)!;applyDamage(s,s.player,d,s.enemy.id,s.intent.label);}
    if(s.intent.kind==='shield'){s.enemy.shield=round2(s.enemy.shield+s.intent.shield);event(s,'shield',`攔截者獲得 ${s.intent.shield} 持續護盾。`);}
    if(s.intent.kind==='charge')event(s,'enemy',`敵方主炮蓄力，下回合將造成 ${s.intent.nextDamage} 直接傷害。`);
    if(!terminal(s)){
      if(s.player.shield)event(s,'system',`敵方階段結束，清除 ${s.player.shield} 暫時護盾。`);
      s.player.shield=0;s.emActive=false;s.round++;s.player.cp=BALANCE.cp;commitIntent(s);
      event(s,'system',`第 ${s.round} 回合，指揮權交還。`);draw(s,BALANCE.handSize);
    }
  }
  return {state:s,events:s.log.slice(logStart)};
}
export function allZoneIds(s:Battle){return Object.values(s.zones).flat();}
export function replay(seed:string,actions:Action[]){let s=createBattle(seed);for(const a of actions){const r=transition(s,a);if(r.error)throw new Error(r.error);s=r.state;}return s;}
