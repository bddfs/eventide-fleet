import type {Action,Battle} from './game/engine';
import {DEFINITIONS} from './game/content';
type Tool={name:string;title:string;description:string;inputSchema:object;annotations:{readOnlyHint:boolean;untrustedContentHint:boolean};execute:(input:unknown)=>unknown};
type Context={registerTool:(tool:Tool,options:{signal:AbortSignal})=>void|Promise<void>};
const summary=(s:Battle)=>({seed:s.seed,sequence:s.sequence,round:s.round,phase:s.phase,player:s.player,enemy:s.enemy,intent:s.intent,hand:s.zones.hand.map(id=>({...s.cards[id],name:DEFINITIONS[s.cards[id].definitionId].nameZh})),lastEvent:s.log.at(-1)?.text});
export function registerBattleTools(get:()=>Battle,apply:(a:Action)=>{state:Battle;error?:string},restart:(seed:string)=>Battle){
 const context=(document as Document&{modelContext?:Context}).modelContext;if(!context?.registerTool)return;
 const lifecycle=new AbortController();
 const read:Tool={name:'read_fleet_battle',title:'讀取艦隊戰局',description:'Read the battle, exact card IDs and enemy intent. Does not advance turns.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true,untrustedContentHint:false},execute:()=>summary(get())};
 const act:Tool={name:'execute_fleet_action',title:'執行艦隊指令',description:'Play a card, end the fleet round, or restart a seeded battle. Updates the visible game. Invalid or stale actions are rejected.',inputSchema:{type:'object',properties:{action:{type:'string',enum:['play','endRound','restart']},expectedSequence:{type:'integer'},cardInstanceId:{type:'string'},targetId:{type:'string'},seed:{type:'string'}},required:['action'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute:async(input)=>{
 if(!input||typeof input!=='object')throw new Error('指令格式無效');const i=input as Record<string,unknown>;let result:Battle;
 if(i.action==='restart'){if(typeof i.seed!=='string'||i.seed.length>64)throw new Error('請提供 64 字元內的種子碼');result=restart(i.seed);}
 else if((i.action==='play'||i.action==='endRound')&&Number.isInteger(i.expectedSequence)){
 if(i.action==='play'&&(typeof i.cardInstanceId!=='string'||typeof i.targetId!=='string'))throw new Error('缺少卡牌或目標');
 const a:Action=i.action==='play'?{type:'play',expectedSequence:i.expectedSequence as number,ownerShipId:get().player.id,cardInstanceId:i.cardInstanceId as string,targetId:i.targetId as string}:{type:'endRound',expectedSequence:i.expectedSequence as number};const r=apply(a);if(r.error)throw new Error(r.error);result=r.state;
 }else throw new Error('指令或序號無效');
 await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));return summary(result);
 }};
 for(const t of [read,act]){try{void Promise.resolve(context.registerTool(t,{signal:lifecycle.signal})).catch(()=>{});}catch{/* Optional browser API. */}}
 return()=>lifecycle.abort();
}
