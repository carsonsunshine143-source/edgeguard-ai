export function complianceCheck(text){
  const banned = ["guarantee","risk-free","you should buy"];
  return banned.every(p => !text.toLowerCase().includes(p));
}
