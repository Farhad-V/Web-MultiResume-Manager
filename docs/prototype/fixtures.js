'use strict';
// All sample data and portraits are fictional. No personal accounts are represented.
const makeResume=(id,owner,title,position,person,extra={})=>({
  id,owner,title,position,status:'active',protected:false,password:'demo',download:'both',views:0,last:'Not yet viewed',style:'compact',template:'professional_blue',
  full_name:person.name,email:person.email,phone:'+49 000 000000',website:'https://portfolio.example.test',address:'Sample address',postal_code:'00000',city:person.city,country:'Germany',linkedin:'https://linkedin.example.test/profile',github:'https://github.example.test/portfolio',portrait:person.portrait,uploaded:'sample-resume.pdf',summary:person.summary,
  skills:person.skills.map(([name,level])=>({name,level})), education:[{degree:person.degree,school:'Example University of Applied Sciences',start:'2017-09',end:'2021-06',description:'Fictional degree and dates for the prototype.'}],
  experience:[{role:person.role,company:person.company,start:'2022-01',end:'',description:person.work},{role:'Associate '+person.role,company:'Northbridge Example Studio',start:'2020-06',end:'2021-12',description:'Contributed to cross-functional delivery, documentation and quality reviews.'}],
  projects:person.projects.map(([name,description])=>({name,description,repository:'https://repository.example.test/project',demo:'https://demo.example.test/project'})),
  certificates:[{name:'Professional Development Certificate',issuer:'Example Learning Institute',date:'2025-03',file:'sample-certificate.pdf'}],
  languages:[{language:'English',level:'Professional'},{language:'German',level:'Intermediate'}],
  interests:[{name:'Technology and design'},{name:'Hiking and photography'}],...extra
});
function freshDemo(){
 const people=[
 {id:1,name:'Farhad Valizadegan',email:'farhad@example.test',role:'user',status:'active',portrait:0,city:'Erlangen',summary:'A fictional full-stack developer profile demonstrating clear, reliable web applications, thoughtfully designed APIs and a practical approach to software quality.',skills:[['PHP','Advanced'],['Laravel','Advanced'],['SQL','Advanced'],['React','Intermediate'],['Git & CI/CD','Advanced'],['REST APIs','Advanced']],degree:'B.Sc. Software Engineering',roleTitle:'Full-Stack Developer',company:'Example Systems GmbH',work:'Designed structured web applications, integrated APIs, implemented reporting, and introduced repeatable regression tests.',projects:[['Resume Workspace','An illustrative résumé platform with controlled sharing and PDF delivery.'],['Project Board','A fictional task management system with reporting and collaboration.']]},
 {id:2,name:'Maya Fischer',email:'maya@example.test',role:'user',status:'active',portrait:1,city:'Berlin',summary:'Fictional product designer combining accessible interfaces, research and elegant visual systems for clear user journeys.',skills:[['Figma','Advanced'],['Design systems','Advanced'],['Accessibility','Intermediate'],['UX Research','Advanced']],degree:'B.A. Interaction Design',roleTitle:'Product Designer',company:'Example Design Lab',work:'Created accessible design patterns, prototyped workflows and worked with engineers to validate usability.',projects:[['Atlas Design System','A fictional reusable system of components and tokens.'],['Travel Planner','Illustrative booking interface and research case study.']]},
 {id:3,name:'David Mensah',email:'david@example.test',role:'user',status:'inactive',portrait:2,city:'Hamburg',summary:'Fictional data specialist focused on interpretable analytics, data quality and useful reporting for teams.',skills:[['Python','Advanced'],['SQL','Advanced'],['Data modelling','Advanced'],['Dashboards','Intermediate']],degree:'B.Sc. Data Science',roleTitle:'Data Specialist',company:'Example Analytics',work:'Built automated data-quality checks and reporting views with traceable source records.',projects:[['Insight Studio','A fictional reporting and analytics workplace.'],['Quality Monitor','Illustrative data pipeline validation dashboard.']]},
 {id:4,name:'Nina Park',email:'admin@example.test',role:'admin',status:'active',portrait:3,city:'Munich',summary:'Fictional administrator responsible for managing user accounts and resume records.',skills:[],degree:'',roleTitle:'Administrator',company:'Example Workspace',work:'',projects:[]}
 ];
 const person=(n)=>({...people[n],role:people[n].roleTitle});
 const resumes=[
 makeResume(101,1,'Full-Stack Web Developer','PHP · Laravel · React',person(0),{protected:true,download:'generated',views:27,last:'Yesterday'}),
 makeResume(102,1,'Backend Developer','Laravel · SQL · REST APIs',person(0),{views:14,last:'3 days ago',style:'cards',template:'minimal_light',summary:'Fictional backend-focused resume highlighting API development, relational design and automated verification.'}),
 makeResume(103,1,'Software Engineer','Web applications and software quality',person(0),{status:'inactive',download:'none',template:'dark_modern'}),
 makeResume(104,2,'Product Design Portfolio','UX · Design Systems',person(1),{views:19,last:'Today',download:'both',style:'cards',template:'minimal_light'}),
 makeResume(105,3,'Data Analytics Specialist','Python · SQL · Reporting',person(2),{views:8,last:'Last week',download:'uploaded',protected:true})];
 return {people,resumes};
}
