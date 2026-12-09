// Função serverless da Vercel: publica o app-config.json no repositório do GitHub.
//
// Variáveis de ambiente (Vercel → Project → Settings → Environment Variables):
//   GITHUB_TOKEN        -> token fine-grained com permissão "Contents: Read and write"
//   ADMIN_PASSWORD_HASH -> (opcional) hash SHA-256 da senha do admin; se definido, exige que o corpo envie o mesmo hash
//   GITHUB_REPO         -> (opcional) "usuario/repositorio"; padrão "Edblas/ApoioBPO"
//   GITHUB_BRANCH       -> (opcional) branch alvo; padrão "main"
//   GITHUB_PATH         -> (opcional) caminho do arquivo; padrão "app-config.json"
//
// O token fica apenas no servidor e nunca é exposto ao navegador.

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        res.status(405).json({ ok: false, error: 'Método não permitido.' });
        return;
    }

    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO || 'Edblas/ApoioBPO';
    const branch = process.env.GITHUB_BRANCH || 'main';
    const filePath = process.env.GITHUB_PATH || 'app-config.json';
    const expectedHash = process.env.ADMIN_PASSWORD_HASH;

    if (!token) {
        res.status(500).json({ ok: false, error: 'GITHUB_TOKEN não configurado no servidor.' });
        return;
    }

    // A Vercel já converte o corpo JSON em objeto; garantimos o formato de qualquer forma.
    let body = req.body;
    if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch (e) { body = null; }
    }
    if (!body || typeof body !== 'object') {
        res.status(400).json({ ok: false, error: 'Corpo da requisição inválido.' });
        return;
    }

    if (expectedHash && body.passwordHash !== expectedHash) {
        res.status(401).json({ ok: false, error: 'Não autorizado.' });
        return;
    }

    const config = body.config;
    if (!config || typeof config !== 'object') {
        res.status(400).json({ ok: false, error: 'Configuração ausente no corpo.' });
        return;
    }

    const apiBase = `https://api.github.com/repos/${repo}/contents/${filePath}`;
    const headers = {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'apoio-bpo-admin'
    };

    try {
        // 1) Descobre o SHA atual (obrigatório para atualizar um arquivo existente).
        let sha;
        const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
        if (getRes.status === 200) {
            const data = await getRes.json();
            sha = data.sha;
        } else if (getRes.status !== 404) {
            const detail = await getRes.text();
            res.status(502).json({ ok: false, error: `Falha ao ler o arquivo no GitHub (${getRes.status}).`, detail: detail.slice(0, 300) });
            return;
        }

        // 2) Grava a nova versão (commit).
        const content = Buffer.from(JSON.stringify(config, null, 2) + '\n', 'utf8').toString('base64');
        const putBody = {
            message: `admin: atualiza ${filePath} (${new Date().toISOString()})`,
            content,
            branch
        };
        if (sha) putBody.sha = sha;

        const putRes = await fetch(apiBase, {
            method: 'PUT',
            headers: Object.assign({}, headers, { 'Content-Type': 'application/json' }),
            body: JSON.stringify(putBody)
        });

        if (!putRes.ok) {
            const detail = await putRes.text();
            res.status(502).json({ ok: false, error: `Falha ao gravar no GitHub (${putRes.status}).`, detail: detail.slice(0, 300) });
            return;
        }

        const out = await putRes.json();
        res.status(200).json({ ok: true, commit: (out.commit && out.commit.sha) || null, when: new Date().toISOString() });
    } catch (e) {
        res.status(502).json({ ok: false, error: 'Erro de rede ao falar com o GitHub.', detail: String((e && e.message) || e) });
    }
};
