import { defineConfig, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeSlug from 'rehype-slug'
export default defineConfig({plugins:[mdx({remarkPlugins:[remarkMath],rehypePlugins:[rehypeKatex,rehypeSlug]}) as unknown as PluginOption,react()]})
