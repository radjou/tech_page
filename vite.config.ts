import { defineConfig, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeSlug from 'rehype-slug'
export default defineConfig(({isSsrBuild})=>({
 plugins:[mdx({remarkPlugins:[remarkMath],rehypePlugins:[rehypeKatex,rehypeSlug]}) as unknown as PluginOption,react()],
 // The copy that writes the pages at build time: one file, so each page can start it afresh.
 ssr:{noExternal:['gsap','lenis','lottie-react','recharts','katex']},
 build:isSsrBuild?{copyPublicDir:false,rollupOptions:{output:{inlineDynamicImports:true}}}:{}
}))
