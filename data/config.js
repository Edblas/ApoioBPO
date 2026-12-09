// ==========================================================================
// CONFIGURAÇÃO GLOBAL EDITÁVEL (modo administrador)
// --------------------------------------------------------------------------
// Este arquivo define os VALORES PADRÃO do site. O modo admin pode sobrescrever
// estes valores: os ajustes ficam salvos no navegador (localStorage) e podem ser
// exportados em JSON para o repositório de conteúdo no GitHub.
// ==========================================================================

// URL do JSON de conteúdo no novo repositório do GitHub (padrão GitHub-as-a-CMS).
// Ex.: "https://raw.githubusercontent.com/SEU_USUARIO/ApoioBPO-Data/main/app-config.json"
// Deixe vazio ("") para usar apenas os valores padrão locais.
const REMOTE_CONFIG_URL = "";

// Configurações visuais padrão (editáveis pelo modo admin)
const DEFAULT_SITE_CONFIG = {
    siteName: "ApoioBPO",
    accentColor: "#0ea5e9",
    defaultTheme: "light"
};

// Senha padrão do modo admin, guardada como hash SHA-256 (nunca em texto puro).
// O hash abaixo corresponde à senha padrão: apoio@2025
const ADMIN_PASSWORD_HASH = "ca13ef72da386749ca88f13297eeafabf27adf173de50f9e6d10e33be172d4b9";
