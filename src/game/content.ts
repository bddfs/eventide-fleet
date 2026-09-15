import catalog from '../../data/decks.v0_2.json';

export type CardId = 'bs_salvo'|'bs_shield'|'bs_breaker'|'bs_em'|'bs_overclock'|'bs_torpedo'|'bs_overcharged'|'bs_barrier';
export type Category = 'assault'|'tactic'|'policy';
export type Destination = 'discard'|'policy'|'expended'|'exhaust';
export type Definition = Readonly<{id:CardId;nameZh:string;count:number;baseCost:number;category:Category;destination:Destination;tags:readonly string[];effectId:CardId;rulesText:string}>;
export const battleship = catalog.decks.find(d=>d.shipClass==='battleship')!;
export const DEFINITIONS = Object.freeze(Object.fromEntries(battleship.cards.map(c=>[c.id,Object.freeze(c)]))) as unknown as Readonly<Record<CardId,Definition>>;
export const EFFECTS: Readonly<Record<CardId,{damage?:number;shield?:number;penetration?:number}>> = {
  bs_salvo:{damage:10},bs_shield:{shield:10},bs_breaker:{},bs_em:{},bs_overclock:{},
  bs_torpedo:{damage:40,penetration:0.5},bs_overcharged:{damage:24},bs_barrier:{shield:20}
};
export const BALANCE = Object.freeze({handSize:6,cp:3,breakerEvery:3,breakerMultiplier:1.2,emMultiplier:0.75,
  playerHull:battleship.prototypeMaxHull,playerArmour:battleship.prototypeArmour,enemyHull:80,enemyShield:20,enemyArmour:0.1});
export type Intent = {actionId:'battery'|'defend'|'charge'|'heavy';label:string;kind:'attack'|'shield'|'charge';damage:number;shield:number;nextDamage?:number;damageType:'direct';timing:'THIS_ENEMY_PHASE'|'CHARGE_FOR_NEXT';targetMode:'shipId'|'self';targetId:string};
export const PATTERN:readonly Omit<Intent,'targetId'>[] = [
  {actionId:'battery',label:'主炮射擊',kind:'attack',damage:18,shield:0,damageType:'direct',timing:'THIS_ENEMY_PHASE',targetMode:'shipId'},
  {actionId:'defend',label:'防禦重整',kind:'shield',damage:0,shield:20,damageType:'direct',timing:'THIS_ENEMY_PHASE',targetMode:'self'},
  {actionId:'charge',label:'主炮蓄力',kind:'charge',damage:0,shield:0,nextDamage:32,damageType:'direct',timing:'CHARGE_FOR_NEXT',targetMode:'shipId'},
  {actionId:'heavy',label:'重炮轟擊',kind:'attack',damage:32,shield:0,damageType:'direct',timing:'THIS_ENEMY_PHASE',targetMode:'shipId'}
];
export const CATEGORY_NAMES:Record<Category,string> = {assault:'突襲',tactic:'戰術',policy:'政策'};
export const ZONE_NAMES = {draw:'抽牌堆',hand:'手牌',discard:'棄牌堆',policy:'政策區',expended:'消耗區',exhaust:'耗盡區'};
export const SHORT_RULES:Record<CardId,string> = {
  bs_salvo:'對敵艦造成 10 傷害。',bs_shield:'自身獲得 10 護盾，保留至敵方行動結束。',
  bs_breaker:'每第 3 張突襲傷害 +20%。計數跨回合保留。',bs_em:'施放護盾戰術後，本回合敵方攻擊傷害 −25%。',
  bs_overclock:'啟用後，高費牌下次抽到時降至 1 CP。每張限一次。',bs_torpedo:'造成 40 傷害，穿透 50% 護甲。發射後消耗。',
  bs_overcharged:'對敵艦造成 24 傷害。',bs_barrier:'自身獲得 20 護盾，保留至敵方行動結束。'
};
