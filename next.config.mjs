import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

export default (phase) => {
    const isDev = phase === PHASE_DEVELOPMENT_SERVER;
    /***
    * @type {import('next').NextConfig}
    */
    const nextConfig = {
        output: 'export',
        distDir: isDev ? '.next-dev' : '.next',
        compiler: {
            styledComponents: true
        },
        images: {
            unoptimized: true,
        },
        trailingSlash: true,
        i18n: undefined,
    };

    return nextConfig;
}
