export const ANIME_PROJECT_SCHEMA_VERSION = 1;
export const PRODUCTION_STAGES = ['story','characters','art','storyboard','animation','audio','edit'];
function makeId(prefix='item'){return globalThis.crypto?.randomUUID?.()||prefix+'-'+Date.now()+'-'+Math.random().toString(16).slice(2)}
export function createEmptySeries({title='Untitled anime series'}={}){
 const now=new Date().toISOString();
 return {schemaVersion:ANIME_PROJECT_SCHEMA_VERSION,id:makeId('series'),title,format:'series',visualStyle:'2d-anime',createdAt:now,updatedAt:now,bible:{logline:'',genres:[],themes:[],worldRules:[],visualDirection:'',targetAudience:''},cast:[],locations:[],seasons:[{id:makeId('season'),number:1,title:'Season 1',episodeTarget:12,episodes:[{id:makeId('episode'),number:1,title:'Episode 1',synopsis:'',scenes:[],status:'planning'}]}],production:{stageStatus:Object.fromEntries(PRODUCTION_STAGES.map(s=>[s,'not-started'])),budgetLimitCad:0,paidProvidersAllowed:false}};
}
export function createScene({number=1,title='New scene'}={}){return{id:makeId('scene'),number,title,locationId:null,timeOfDay:'unspecified',characters:[],action:'',dialogue:[],shots:[],continuityNotes:''}}
export function createShot({number=1}={}){return{id:makeId('shot'),number,shotType:'medium',cameraMovement:'static',durationSeconds:4,visualPrompt:'',characterReferences:[],backgroundReference:null,motionReference:null,generationStatus:'not-generated',selectedTake:null}}
