/** Personal details on the About page. An empty list hides its section, so nothing unfinished goes live. */
export type Entry={dates:string;title:string;place:string;note?:string}
export const yearsInData=5
/** Shown first on the page. */
export const current={label:'Studying now',title:'PGP in Forward Deployed Engineering',place:'FDE Academy, with IIT Madras'}
/** Update by hand from LinkedIn. */
export const linkedInFollowers='1.7K'
export const experience:Entry[]=[
 {dates:'Jun 2025 – Present',title:'Business Analyst II',place:'Amazon, Chennai (joined in Hyderabad)',note:'Funnel and behaviour analysis to improve customer experience and guide product decisions.'},
 {dates:'Jul 2024 – Jun 2025',title:'Product Analytics Consultant',place:'Deloitte, Bengaluru',note:'Found where users drop off, measured new designs before and after launch, and built Tableau dashboards.'},
 {dates:'Dec 2021 – Jul 2024',title:'Senior Data Analyst',place:'Uber (Ext. Consultant by Indium), Bengaluru',note:'Analysed large, complex data sets and built data pipelines with Apache Airflow.'},
 {dates:'2018 – 2019',title:'Data Analyst',place:'Tata Consultancy Services, Chennai',note:'Collected and analysed data, and built reports and visuals in Excel.'}
]
export const education:Entry[]=[
 {dates:'In progress',title:'PGP in Forward Deployed Engineering',place:'FDE Academy, with IIT Madras'},
 {dates:'2024 – 2026',title:'M.Tech. in Artificial Intelligence and Data Science',place:'Indian Institute of Information Technology Kottayam'},
 {dates:'2023',title:'Masters in Big Data Engineering',place:'TrendyTech, certification'},
 {dates:'2014 – 2018',title:'B.Tech. in Information Technology',place:'Sri Manakula Vinayagar Engineering College, Puducherry',note:'University rank holder.'}
]
/** Shown as "Tech skills". */
export const tools:string[]=['SQL (Presto)','Python','Pandas','NumPy','Tableau','Looker Studio','Excel','Hive','Spark SQL','Apache Airflow','Amazon S3','Amazon Athena','Amazon Redshift','A/B testing','Funnel analysis','Product analytics']
export const linkedIn='https://www.linkedin.com/in/radjou-s/'
export const topmate='https://topmate.io/radjou/'
export type Session={title:string;about:string;kind:string;price:string;url:string}
/** Copied from Topmate on 30 December 2026. Topmate always shows the current price. */
export const sessions:Session[]=[
 {title:'Quick chat',about:'A short chat about one question.',kind:'1:1 chat, 30 min',price:'₹299',url:topmate+'2495036'},
 {title:'Resume review',about:'Go through your resume and fit it to the role you want.',kind:'Video consultation, 30 min',price:'₹999',url:topmate+'1756230'},
 {title:'1:1 mentorship',about:'Personal guidance on your goals.',kind:'Video consultation, 30 min',price:'₹1,499',url:topmate+'1754442'},
 {title:'Interview prep and tips',about:'Tips and common questions before your interview.',kind:'Video consultation, 30 min',price:'₹1,499',url:topmate+'1756232'},
 {title:'Mock interview',about:'A practice interview for your industry and role.',kind:'Video consultation, 60 min',price:'₹1,999',url:topmate+'1756233'},
 {title:'Career guidance',about:'Talk through obstacles, next steps and decisions.',kind:'Video consultation, 60 min',price:'₹2,999',url:topmate+'1756228'},
 {title:'Priority DM',about:'Send a question and get a written answer.',kind:'Written reply in under 24 hours',price:'₹499',url:topmate}
]
