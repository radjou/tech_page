export type Path = {slug:string; title:string; category:string; description:string; topics:string[]; level:string; minutes:number}
const rows: [string,string,string,string,string,string[]][] = [
['python','Python for AI','Foundations','Write clear Python for data and model workflows.','Beginner',['Python syntax','Functions and modules','Working with data','Build a data script']],
['mathematics','Mathematics for ML','Foundations','Build intuition for vectors, probability and optimization.','Beginner',['Vectors and matrices','Probability','Derivatives','Gradient descent']],
['machine-learning','Machine Learning','Models','Learn how models generalize from examples.','Beginner',['Data and labels','Training and validation','Evaluation','Build a predictor']],
['deep-learning','Deep Learning','Models','Explore neural networks and representation learning.','Intermediate',['Neurons and layers','Forward passes','Backpropagation','Train a network']],
['nlp','Natural Language Processing','Language','Turn text into representations that models can use.','Intermediate',['Text processing','Tokenization','Embeddings','Text classification']],
['llms','Large Language Models','Language','Understand tokens, attention and generation.','Intermediate',['Tokens and embeddings','Attention','Transformers','Evaluate generation']],
['rag','Retrieval-Augmented Generation','Retrieval','Ground model answers in relevant documents.','Intermediate',['Documents and chunks','Vector retrieval','Grounded generation','Evaluate retrieval']],
['agents','Agentic AI','Agents','Explore tool use, state and controlled workflows.','Intermediate',['Tools and schemas','State and memory','Workflow design','Evaluate an agent']],
['system-design','AI System Design','Engineering','Design reliable systems around models and data.','Advanced',['Requirements','Serving architecture','Observability','Reliability']],
['fde','Forward Deployed Engineering','Engineering','Connect technical prototypes to real user needs.','Advanced',['Discovery','Prototype design','Deployment planning','Measure outcomes']]
]
export const paths:Path[]=rows.map(([slug,title,category,description,level,topics])=>({slug,title,category,description,level,topics,minutes:topics.length*15}))
export const articles=[
{slug:'rag-from-first-principles',title:'RAG from first principles',topic:'Retrieval',description:'Follow a question from document search to a grounded answer.',level:'Beginner',time:6,chapter:'rag'},
{slug:'ai-engineering-foundations',title:'AI engineering foundations',topic:'Foundations',description:'Separate data, models, evaluation and applications into a clear mental model.',level:'Beginner',time:5,chapter:'foundations'},
{slug:'attention-scaling',title:'Why does attention divide by √dₖ?',topic:'Transformers',description:'A daily fieldnote on the scale of dot-product attention.',level:'Intermediate',time:3,chapter:'attention',date:'2026-11-30'}
]
export const projects=[
{slug:'knowledge-assistant',title:'Knowledge assistant',description:'A proposed document assistant with cited answers and retrieval evaluation.',steps:['Ingest documents','Retrieve passages','Generate with citations']},
{slug:'agent-workflow',title:'Multi-agent workflow',description:'A proposed workflow that delegates bounded research and review tasks.',steps:['Plan tasks','Use tools','Review results']},
{slug:'document-intelligence',title:'Document intelligence',description:'A proposed pipeline for extracting and reviewing structured document data.',steps:['Extract text','Validate fields','Review exceptions']},
{slug:'llm-evaluation',title:'LLM evaluation',description:'A proposed evaluation harness for measuring answer quality over a test set.',steps:['Prepare cases','Run evaluations','Compare results']},
{slug:'observability',title:'AI observability',description:'A proposed dashboard for tracing latency, errors and model usage.',steps:['Capture traces','Aggregate metrics','Inspect failures']},
{slug:'production-ai',title:'Production AI service',description:'A proposed deployment plan with monitoring and rollback.',steps:['Serve requests','Monitor quality','Roll back safely']},
{slug:'fde-case',title:'Forward deployed case study',description:'A proposed discovery-to-delivery plan for a customer-facing AI pilot.',steps:['Discover needs','Prototype','Measure outcomes']}
]
export const demos=[
{title:'How does RAG work?',steps:['Retrieve relevant passages','Add passages to the prompt','Generate a grounded answer'],answer:'RAG searches a document collection for relevant passages, then gives them to a language model as context for its answer.',code:'passages = search(question, top_k=3)\nanswer = generate(question, context=passages)'},
{title:'What is a vector database?',steps:['Encode text as vectors','Search similar vectors','Return matching records'],answer:'A vector database stores embeddings and supports similarity search. Metadata filters can narrow the search before results are returned.',code:'vector = embed(question)\nresults = index.search(vector, k=3)'},
{title:'How does attention work?',steps:['Compute queries and keys','Normalize similarity scores','Combine value vectors'],answer:'Attention assigns weights to tokens based on learned query and key representations, then combines their values using those weights.',code:'weights = softmax(Q @ K.T / sqrt(d))\noutput = weights @ V'},
{title:'What is an AI agent?',steps:['Observe state','Choose an allowed action','Update state and repeat'],answer:'An agent chooses actions based on its current state and available tools. Boundaries and evaluation help keep the workflow reliable.',code:'while budget > 0 and not done:\n    action = choose(state)\n    state = execute(action)\n    budget -= 1'},
{title:'How do LLMs use tools?',steps:['Describe tool schemas','Validate a requested call','Return tool results'],answer:'A model can request a tool by producing structured arguments. The application validates and executes the request, then supplies the result to the model.',code:'call = model.request_tool(schema)\nargs = validate(call.arguments)\nresult = tools[call.name](**args)'}
]
