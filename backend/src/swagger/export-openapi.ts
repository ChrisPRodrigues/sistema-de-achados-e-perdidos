import 'reflect-metadata';
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { gerarDocumentoOpenAPI } from './swagger-document.js';

async function main() {
    const documento = await gerarDocumentoOpenAPI();

    const caminho = resolve(process.cwd(), 'openapi.json');

    const conteudo = JSON.stringify(documento, null, 2) + '\n';

    const verificar = process.argv.includes('--check');

    if (verificar) {
        if (!existsSync(caminho)) {
            console.error('Arquivo openapi.json não encontrado.');
            console.error('Execute npm run openapi:generate.');

            process.exitCode = 1;
            return;
        }

        const atual = readFileSync(caminho, 'utf8')
            .replace(/\r\n/g, '\n');

        if (atual !== conteudo) {
            console.error('O contrato OpenAPI está desatualizado.');
            console.error('Execute npm run openapi:generate.');
            console.error('Versione o arquivo atualizado no Git.');

            process.exitCode = 1;
            return;
        }

        console.log('Contrato OpenAPI atualizado.');
        return;
    }

    writeFileSync(caminho, conteudo, 'utf8');

    console.log(`Contrato OpenAPI gerado em: ${caminho}`);
}

main().catch((erro) => {
    console.error('Erro ao processar o contrato OpenAPI:', erro);
    process.exitCode = 1;
});