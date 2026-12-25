export const BRAND = {name:'Vistar Study', parent:'Build With Vistar',phone:'821 860 11'};
export const boards=[
  {id:'nios',name:'NIOS',full:'National Institute of Open Schooling',symbol:'N',theme:'green',ready:true,desc:'Flexible learning, exam-ready resources.'},
  {id:'cbse',name:'CBSE',full:'Central Board of Secondary Education',symbol:'C',theme:'blue',desc:'School learning and board exam prep.'},
  {id:'ib',name:'IB',full:'International Baccalaureate',symbol:'IB',theme:'peach',desc:'Inquiry-led international learning.'},
  {id:'cambridge',name:'Cambridge',full:'Cambridge International Education',symbol:'CI',theme:'purple',desc:'International curriculum pathways.'},
  {id:'university',name:'Universities',full:'University courses',symbol:'U',theme:'yellow',desc:'Degree, semester and subject-based study.'}
];
export const subject={id:'english-202',code:'202',name:'English',board:'NIOS',level:'Secondary',price:49};
const titles=['Snake Bite','How the Squirrel Got Its Stripes','Kondiba-A Hero','Tall Trees','A Tiger Comes to Town-I','A Tiger Comes to Town-II','The Shoeshine','A Birthday Letter','Nine Gold Medals','Noise: How It Affects Our Lives','My Elder Brother','Indian Weavers','The Last Stone Mason','Stealing and Atonement','My Vision for India','My Only Cry','Caring for Others','The Little Girl','A Prayer for Healing','New Good Things from Rubbish','The Village Pharmacy','The Truth','The Return of the Lion (One Act Play)','Co-operate and Prosper','Once Upon a Time','Ustad Bismillah Khan',"The Parrot Who Wouldn't Talk"];
export const chapters=titles.map((title,i)=>({id:i+1,title,price:29,ready:i===0}));
export const modules=[
{id:'summary',name:'Chapter summary',detail:'Understand the story, ideas and vocabulary.',icon:'BookOpen',color:'green'},
{id:'mindmap',name:'Visual mind map',detail:'Connect the main ideas at a glance.',icon:'Network',color:'purple'},
{id:'mcq',name:'MCQ practice',detail:'Practice and get instant feedback.',icon:'ListChecks',color:'blue'},
{id:'important',name:'Important questions',detail:'Short and long answer preparation.',icon:'Flame',color:'peach'},
{id:'worksheet',name:'Practice worksheet',detail:'Grammar, comprehension and writing.',icon:'FileText',color:'yellow'},
{id:'values',name:'Value-based questions',detail:'Apply learning to everyday situations.',icon:'HeartHandshake',color:'pink'},
{id:'visual',name:'Inclusive visual learning',detail:'Picture cues and an interactive sequence.',icon:'Accessibility',color:'green'},
{id:'sample',name:'Sample chapter test',detail:'Try a practice test with answer key.',icon:'ClipboardCheck',color:'blue'},
{id:'booster',name:'Exam booster',detail:'High-priority revision for this chapter.',icon:'Zap',color:'peach'},
{id:'grammar',name:'Grammar & writing',detail:'Verb forms, adverbs, requests and writing.',icon:'NotebookPen',color:'purple'}
];
