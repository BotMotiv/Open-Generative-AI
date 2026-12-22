/** Planning-only orchestration helpers; no model calls or credit spending. */
export const PIPELINE_ORDER=['series-bible','episode-script','character-designs','location-designs','storyboard','shot-assets','animation','dialogue-and-sound','edit-and-render'];
export function getPipelineReadiness(project){
 const stages=project?.production?.stageStatus||project?.stageStatus||{},values=Object.values(stages),completed=values.filter(x=>x==='complete').length;
 return{completedStages:completed,totalStages:values.length,blockedStages:values.filter(x=>x==='blocked').length,percent:values.length?Math.round(completed/values.length*100):0};
}
export function buildEpisodeProductionPlan(project,episode){
 if(!project?.id||!episode?.id)throw new Error('A saved series and episode are required.');
 return{projectId:project.id,projectTitle:project.title,episodeId:episode.id,episodeNumber:episode.number,episodeTitle:episode.title,tasks:PIPELINE_ORDER.map((stage,index)=>({id:episode.id+':'+stage,stage,order:index+1,status:'queued',requiresApproval:['character-designs','storyboard','animation','edit-and-render'].includes(stage)})),executionMode:'plan-only',paidGenerationEnabled:false};
}
