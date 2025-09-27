import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react'
import {tanstackRouter} from "@tanstack/router-plugin/rspack";
import {SemiRspackPlugin} from '@douyinfe/semi-rspack-plugin';
import {pluginSass} from "@rsbuild/plugin-sass";
import {pluginBabel} from "@rsbuild/plugin-babel";

const ReactCompilerConfig = {
    target: '18', // '17' | '18' | '19'
};
export default defineConfig({
    html: {
        template: './index.html'
    },
    source: {
        entry: {
            index: './src/main.tsx'
        },
    },
    plugins: [
        pluginReact(),
        pluginSass(),
        pluginBabel({
            include: /\.(?:jsx|tsx)$/,
            babelLoaderOptions(opts) {
                opts.plugins?.unshift([
                    'babel-plugin-react-compiler',
                    ReactCompilerConfig,
                ]);
            },
        }),
    ],
    tools: {
        rspack: {
            plugins: [
                tanstackRouter({
                    target: 'react',
                    autoCodeSplitting: true,
                }),
                new SemiRspackPlugin({
                    cssLayer: true
                })
            ]
        }
    }
});