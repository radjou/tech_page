import {createHighlighterCore} from 'shiki/core'
import {createOnigurumaEngine} from 'shiki/engine/oniguruma'
import python from 'shiki/langs/python.mjs'
import theme from 'shiki/themes/github-light.mjs'
const highlighter=createHighlighterCore({langs:[python],themes:[theme],engine:createOnigurumaEngine(import('shiki/wasm'))})
export async function highlight(code:string){return (await highlighter).codeToHtml(code,{lang:'python',theme:'github-light'})}
