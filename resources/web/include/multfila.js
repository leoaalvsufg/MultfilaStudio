// Multfila Studio branding helpers for the bundled web pages (home page, setup wizard).
//
// Multfila Studio is based on OrcaSlicer (SoftFever and contributors), licensed under AGPL-3.0.
// The credit rendered by MultfilaRenderCredit() must stay visible: it is how the app keeps the
// attribution and points to the corresponding source required by the AGPL.
//
// Text lookup order: the host-injected ORCA_UI_STRINGS (translated through the .po catalogs, see
// i18n.js) wins when it has the key, except for Portuguese, where the built-in pt-BR text below is
// used so the Multfila-specific copy is always shown in the brand's primary language.

var MULTFILA_URLS = {
	orca_source: "https://github.com/OrcaSlicer/OrcaSlicer",
	fork_source: "https://github.com/leoaalvsufg/MultfilaStudio",
	shop: "https://shop.multfila.com.br/",
	distributors: "https://www.multfila.com.br/distribuidores",
	site: "https://www.multfila.com.br/"
};

var MULTFILA_STRINGS = {
	en: {
		multfila_welcome: "Welcome to Multfila Studio",
		multfila_setup_intro: "Multfila Studio will be set up in several steps. Let's start!",
		multfila_credit: "Multfila Studio is based on <a>OrcaSlicer</a> by SoftFever and contributors, licensed under AGPL-3.0. <a>Source code</a>",
		multfila_cta_title: "Multfila Filaments",
		multfila_cta_desc: "Profiles for Multfila filaments come ready to use in Multfila Studio.",
		multfila_cta_shop: "Shop online",
		multfila_cta_distributors: "Find a distributor",
		multfila_preselected: "Multfila filaments are pre-selected. You can add or remove any filament."
	},
	pt: {
		multfila_welcome: "Bem-vindo ao Multfila Studio",
		multfila_setup_intro: "O Multfila Studio será configurado em algumas etapas. Vamos começar!",
		multfila_credit: "Multfila Studio é baseado no <a>OrcaSlicer</a> (SoftFever e colaboradores), licença AGPL-3.0. <a>Código-fonte</a>",
		multfila_cta_title: "Filamentos Multfila",
		multfila_cta_desc: "Os perfis dos filamentos Multfila já vêm prontos para usar no Multfila Studio.",
		multfila_cta_shop: "Comprar na loja",
		multfila_cta_distributors: "Encontrar distribuidor",
		multfila_preselected: "Os filamentos Multfila já vêm pré-selecionados. Você pode adicionar ou remover qualquer filamento."
	},
	es: {
		multfila_welcome: "Bienvenido a Multfila Studio",
		multfila_setup_intro: "Multfila Studio se configurará en varios pasos. ¡Empecemos!",
		multfila_credit: "Multfila Studio está basado en <a>OrcaSlicer</a> (SoftFever y colaboradores), licencia AGPL-3.0. <a>Código fuente</a>",
		multfila_cta_title: "Filamentos Multfila",
		multfila_cta_desc: "Los perfiles de los filamentos Multfila vienen listos para usar en Multfila Studio.",
		multfila_cta_shop: "Comprar en la tienda",
		multfila_cta_distributors: "Encontrar distribuidor",
		multfila_preselected: "Los filamentos Multfila vienen preseleccionados. Puede añadir o quitar cualquier filamento."
	}
};

// Language of the app: the "lang" query parameter the host appends (this page or the wizard's
// top frame), else the web view's own language.
function MultfilaLanguage()
{
	let lang = null;
	const read = (w) => { try { return new URLSearchParams(w.location.search).get("lang"); } catch (e) { return null; } };
	lang = read(window);
	if (!lang && window.parent && window.parent !== window) lang = read(window.parent);
	if (!lang && window.top && window.top !== window) lang = read(window.top);
	if (!lang) lang = navigator.language || "en";
	return String(lang).toLowerCase().replace("-", "_");
}

function MultfilaText(key)
{
	const lang = MultfilaLanguage();
	const short = lang.split("_")[0];
	const table = MULTFILA_STRINGS[short] || MULTFILA_STRINGS.en;
	const builtin = table[key] !== undefined ? table[key] : MULTFILA_STRINGS.en[key];
	if (short === "pt" || typeof T !== "function")
		return builtin;
	return T(key, builtin);
}

// Opens `url` in the system browser through the host; outside the app, in a new window.
function MultfilaOpenUrl(url)
{
	const inSlicer = typeof IsInSlicer === "function" && IsInSlicer();
	if (inSlicer && typeof SendWXMessage === "function") {
		SendWXMessage(JSON.stringify({ sequence_id: Math.round(new Date() / 1000), command: "common_openurl", url: url }));
	} else {
		window.open(url, "_blank", "noopener");
	}
}

function MultfilaLink(url)
{
	const a = document.createElement("a");
	a.href = url;
	a.title = url;
	a.className = "MultfilaLink";
	a.addEventListener("click", (e) => { e.preventDefault(); MultfilaOpenUrl(url); });
	return a;
}

// Fills `node` with the OrcaSlicer / AGPL-3.0 credit and its two source links.
function MultfilaRenderCredit(node)
{
	if (!node)
		return;
	node.textContent = "";
	const template = MultfilaText("multfila_credit");
	const links = [MultfilaLink(MULTFILA_URLS.orca_source), MultfilaLink(MULTFILA_URLS.fork_source)];
	if (typeof AppendTemplate === "function") {
		AppendTemplate(node, template, ...links);
	} else {
		node.textContent = template.replace(/<\/?a>/g, "");
	}
}

// Translates every element carrying data-multfila-i18n and wires data-multfila-url links.
function MultfilaTranslate(root)
{
	(root || document).querySelectorAll("[data-multfila-i18n]").forEach((el) => {
		el.textContent = MultfilaText(el.getAttribute("data-multfila-i18n"));
	});
	(root || document).querySelectorAll("[data-multfila-url]").forEach((el) => {
		const url = MULTFILA_URLS[el.getAttribute("data-multfila-url")] || el.getAttribute("data-multfila-url");
		el.onclick = (e) => { e.preventDefault(); MultfilaOpenUrl(url); };
	});
	(root || document).querySelectorAll(".MultfilaCredit").forEach(MultfilaRenderCredit);
}
