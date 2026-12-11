// ==========================================================================
// CONFIGURAÇÃO GLOBAL EDITÁVEL (modo administrador)
// --------------------------------------------------------------------------
// Este arquivo define os VALORES PADRÃO do site. O modo admin pode sobrescrever
// estes valores: os ajustes ficam salvos no navegador (localStorage) e podem ser
// exportados em JSON para o repositório de conteúdo no GitHub.
// ==========================================================================

// URL do JSON de conteúdo no repositório do GitHub (padrão GitHub-as-a-CMS).
// Ao preencher, o site passa a ler o conteúdo deste arquivo (sobrepõe os padrões).
// Deixe vazio ("") para usar apenas os valores padrão locais.
// Usamos o CDN jsDelivr (cache curto e purga automática em branches) para que as
// publicações apareçam em segundos, em vez dos ~5 min de cache do raw.githubusercontent.
const REMOTE_CONFIG_URL = "https://cdn.jsdelivr.net/gh/Edblas/ApoioBPO@main/app-config.json";

// Configurações visuais padrão (editáveis pelo modo admin)
const DEFAULT_SITE_CONFIG = {
    siteName: "Insi Apoio",
    accentColor: "#5b2a86",
    defaultTheme: "light"
};

// Senha padrão do modo admin, guardada como hash SHA-256 (nunca em texto puro).
// O hash abaixo corresponde à senha padrão: apoio@2025
const ADMIN_PASSWORD_HASH = "ca13ef72da386749ca88f13297eeafabf27adf173de50f9e6d10e33be172d4b9";
