import {makeAutoObservable, runInAction} from 'mobx';
import {makePersistable} from 'mobx-persist-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type RoutingTag = {label:string; description:string; modelName:string; enabled:boolean; priority:number};
export const DEFAULT_ROUTING_TAGS: RoutingTag[] = [
 {label:'LOCAL_DIRECT',description:'Simple chat, greetings, short answers. Reply directly, no JSON.',modelName:'LFM3 1.7B',enabled:true,priority:0},
 {label:'AGENTIC_LOCAL',description:'Local agentic workflow, tool-style steps, non-hallucination checks. Router handles itself.',modelName:'LFM3 1.7B',enabled:true,priority:1},
 {label:'TRANSLATE_MULTILANG',description:'Explicit translation requests only.',modelName:'PLaMo 3 Translate 2B',enabled:true,priority:2},
 {label:'WRITING_ROLEPLAY',description:'Writing, stories, roleplay.',modelName:'Ternary Bonsai 2 4B',enabled:true,priority:3},
 {label:'RAG_DOC_READER',description:'Documents, research, long-article summary and Q&A.',modelName:'MiniCPM5 2B',enabled:true,priority:4},
 {label:'CODE_ENGINEER',description:'Code, math, reasoning, debugging.',modelName:'Qwen2.5 Coder 3B Instruct',enabled:true,priority:5},
 {label:'GENERALIST_HEAVY',description:'Fallback for complex cross-domain questions.',modelName:'Ternary Bonsai 2 4B',enabled:true,priority:99},
];
export class RoutingTableStore {
  tags: RoutingTag[] = DEFAULT_ROUTING_TAGS;
  constructor(){ makeAutoObservable(this); makePersistable(this,{name:'RoutingTableStore',properties:['tags'],storage:AsyncStorage}); }
  get activeTags(){ return [...this.tags].filter(t=>t.enabled).sort((a,b)=>a.priority-b.priority); }
  toggle(label:string){ runInAction(()=>{const t=this.tags.find(x=>x.label===label); if(t){t.enabled=!t.enabled;}}); }
  setModel(label:string,modelName:string){ runInAction(()=>{const t=this.tags.find(x=>x.label===label); if(t){t.modelName=modelName;}}); }
  addTag(tag:RoutingTag){ runInAction(()=>{ if(!this.tags.some(t=>t.label===tag.label)){this.tags.push(tag);} }); }
  removeTag(label:string){ runInAction(()=>{this.tags=this.tags.filter(t=>t.label!==label);}); }
  reset(){ runInAction(()=>{this.tags=DEFAULT_ROUTING_TAGS;}); }
  modelFor(label:string){ return this.activeTags.find(t=>t.label===label)?.modelName; }
  generateRouterPrompt(){ const lines=this.activeTags.map(t=>`- ${t.label} -> ${t.modelName}: ${t.description}`).join('\n');
    return `You are Pocket-MoE Core Router. Answer simple requests directly. For specialist work output pure JSON only: {"route":"LABEL","confidence":0.95,"reason":"short reason","refined_query":"clear task instruction"}\nActive routing list (use only these labels):\n${lines}`; }
}
export const routingTableStore = new RoutingTableStore();
