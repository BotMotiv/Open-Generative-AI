/** Fail-closed policy shared by all future generation adapters. */
export const DEFAULT_PROVIDER_POLICY=Object.freeze({budgetLimitCad:0,paidProvidersAllowed:false,requireCostEstimate:true,requireExplicitConfirmation:true});
export function canRunProvider(provider,policy=DEFAULT_PROVIDER_POLICY){
 if(!provider)return{allowed:false,reason:'No provider selected.'};
 if(provider.billing==='paid'){
  if(!policy.paidProvidersAllowed)return{allowed:false,reason:'Paid providers are disabled by the $0 CAD policy.'};
  if(typeof provider.estimatedCostCad!=='number')return{allowed:false,reason:'A verified CAD cost estimate is required.'};
  if(provider.estimatedCostCad>policy.budgetLimitCad)return{allowed:false,reason:'The estimated cost exceeds the configured budget.'};
  return{allowed:false,reason:'Paid generation still requires a separate explicit approval flow.'};
 }
 if(provider.billing==='local'){if(provider.hardwareCompatible!==true)return{allowed:false,reason:'Local hardware compatibility has not been verified.'};return{allowed:true,reason:'Local provider passed policy checks.'}}
 return{allowed:false,reason:'Unknown provider billing model; blocked by default.'};
}
export function assertProviderAllowed(provider,policy){const result=canRunProvider(provider,policy);if(!result.allowed)throw new Error(result.reason);return result}
