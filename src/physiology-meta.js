const NAMES = {};
const META = {
  title:"Human Physiology", subtitle:"Physiology review list",
  color:"#0f766e", color2:"#14b8a6", tagbg:"#ccfbf1", selbg:"#f0fdfa",
  types:[
    {key:"single", kind:"single", label:"Single choice", pick:30},
    {key:"multi", kind:"multi", label:"Double choice", hint:"pick 2", pick:10},
    {key:"terms", kind:"self", label:"Term explanation", hint:"write and self-check", pick:10},
    {key:"short", kind:"typed", label:"Short answer", hint:"type it", pick:10}
  ],
  intro:["Term explanations are self-checked against key points."]
};
