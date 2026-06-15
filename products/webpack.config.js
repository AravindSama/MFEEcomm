const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
module.exports={
    mode: 'development',
    entry: './src/index.js',
    output: {
        path: __dirname + '/dist',
    },
    devServer: {
        port: 8081,
        headers: {
            'Access-Control-Allow-Origin': '*',
        }
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html'
        }),
        new ModuleFederationPlugin({
            name: 'products',
            filename: 'remoteEntry.js',
            exposes: {
                './ProductsIndex': './src/index.js',
            },
            shared:['faker']
            //shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
        }),
    ] 
};